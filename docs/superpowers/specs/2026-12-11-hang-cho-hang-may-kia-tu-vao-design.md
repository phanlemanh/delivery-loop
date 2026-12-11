# Hàng chờ hàng của máy kia tự vào khi hàng đứng trên đã gộp — thiết kế

Hồ sơ: `_acceptance/hang-cho-hang-may-kia-tu-vao/` · hàng NM1 của `docs/plans/lo-trinh-kit.json` · bản phạm vi
`docs/plans/pham-vi-nhieu-may-gop-chung-1012.md` (mục NM1, mã `PT1`) · đợt `nhieu-may-buoc-2-1112`, dãy D1.

## 1. Cơn đau

Một hàng của đợt khai «sau» trỏ tới một hàng KHÔNG thuộc đợt (thường là hàng của đợt chạy trên máy kia) thì hôm nay chờ
mãi: `chonHangKe` (`plugins/dispatch/scripts/lich.mjs`) chỉ tra «sau» trong `hang-viec.json` của đợt; không thấy thì
`duPhuThuoc` trả sai và tệp `tiep/<dãy>.json` mang cờ vàng `sau_khong_co`. Kho đứng sau phải bỏ hàng ấy khỏi đợt và dặn
giám sát thêm tay khi hàng kia gộp — hồ sơ gốc ghi 14 lần thêm tay trong ba ngày, bảy hàng chỉ sống bằng lời dặn.

## 2. Cách làm

**2.1. Một phép đọc cho «đã gộp».** Hàng trong đợt được tính là gộp khi hợp đồng của nó trên `origin/<nhánh chính>` ở
trạng thái đã thông (`daGopTrenNhanhChinh` của `phat-lich.mjs`: `signed-off` · `machine-cleared` · `da-cham-boi-thuc-te`,
hoặc hồ sơ T1). Hàng ngoài đợt dùng ĐÚNG hàm ấy, trên cùng bản kéo — không phép đọc thứ hai. Bộ phát lịch đã tự kéo nhánh
chính mỗi `NHIP.fetchMs` (5 phút) nên «nhịp kế» tính từ lúc bản kéo thấy commit gộp.

**2.2. Tra một tham chiếu ngoài đợt.** Hàm mới `tienDoNgoai(hangViec, cfg, io)` trong `phat-lich.mjs` dựng
`Map<tham chiếu, 'gop' | 'chua'>` cho mọi tham chiếu trong `sau` của các hàng mà KHÔNG khớp mã hay slug của hàng nào trong
đợt. Thứ tự tra, dừng ở bước đầu có kết quả:

1. Tham chiếu không khớp mẫu mã/slug `^[A-Za-z0-9][A-Za-z0-9_.-]*$` → không tra, không đưa vào lệnh git nào (vắng khỏi
   bảng = «không có ở đâu»).
2. Tham chiếu là slug có hồ sơ trên nhánh chính: `git show origin/<nc>:_acceptance/<ref>/contract.md` đọc được →
   `daGopTrenNhanhChinh` ? `gop` : xét ô (bước 5). Không có hợp đồng mà có `opportunity.md` → xét ô.
3. Tham chiếu là mã mà ĐÚNG MỘT ô cơ hội trên nhánh chính mang `lo_trinh_ma: <ref>` (`git grep` trên
   `origin/<nc>` trong `_acceptance/*/opportunity.md`) → slug của ô ấy, tra như bước 2. Ô mở từ một hàng lộ trình luôn
   mang mã của hàng, nên bước này phủ MỌI lộ trình của kho — kể cả lộ trình của đợt máy kia, đúng ca gốc. Hai ô trở lên
   cùng mã (hai lộ trình trùng mã) → không chọn bừa, sang bước 4.
4. Tham chiếu là mã của một hàng trong tệp lộ trình mà nguồn hàng của đợt trỏ tới (`timHangLoTrinh(cfg.goc_kho,
   cfg.nguon_hang, ref)` của `nguon-hang.mjs`, đã có — khớp ở đúng một tệp mới trả) → slug của hàng ấy, tra như bước 2;
   chưa có hồ sơ trên nhánh chính → `chua` (hàng có thật trong kế hoạch, chưa mở).
5. Xét ô của hồ sơ chưa thông: ô ghi `decision: kill` hay `park`, hoặc `stage: archived` → vắng khỏi bảng (hàng trên đã
   đóng, sẽ không gộp — giữ cờ vàng để giám sát thấy); còn lại → `chua`.
6. Còn lại → vắng khỏi bảng.

Chỉ tra tham chiếu của hàng chưa xong (tiến độ khác `gop`) — hàng đã gộp không cần biết «sau» của nó.

**2.3. Bộ chọn hàng.** `chonHangKe(hangViec, phien, tienDo, quyet, trung, ngoai = null)`:

- `duPhuThuoc`: tham chiếu khớp hàng trong đợt → như cũ (hàng trong đợt THẮNG khi trùng tên); không khớp → `ngoai?.get(ref)
  === 'gop'`.
- `sauKhongCo`: chỉ tham chiếu không khớp hàng trong đợt VÀ không có trong `ngoai`. Hàng ngoài đợt có thật mà chưa gộp làm
  hàng sau chờ `phu-thuoc` không kèm cờ vàng — cờ vàng giữ đúng nghĩa «không có ở đâu».
- `ngoai` vắng (`null`, mọi lời gọi cũ) → kết quả y như bản trước.

`capNhatHangKe` nhận thêm `ngoai` và chuyển tiếp; `motNhip` dựng `ngoai` ngay sau `tienDoCua`.

**2.4. Không đổi byte ở đợt không khai «sau» ra ngoài.** Không tham chiếu ngoài nào → `tienDoNgoai` không gọi lệnh nào, bảng
rỗng, `chonHangKe` trả đúng đối tượng cũ. Không khoá cấu hình, không cờ lệnh, không khoá mới trong `tiep/`, `trang-thai.json`
hay sổ sự kiện. Đường đảo: bỏ «sau» khỏi hàng và thêm tay như hôm nay, hoặc quay lại bản gói trước.

**2.5. Thư mục đợt của bản gói cũ.** Đợt cũ không có `nguon_hang` (hay `goc_kho`) → bỏ bước 3, các bước còn lại như trên.
Không dữ liệu nào đổi dạng nên thư mục đợt đang chạy bản cũ đọc được bằng bản mới từ nhịp kế.

## 3. Cân trên mọi kho (luật 26/09)

Kho không có sự cố này (không khai «sau» ra ngoài đợt): không lệnh git thêm, không byte nào đổi (AC-4). Kho có: hàng sau
được giao ở nhịp kế sau khi bản kéo thấy hàng trên gộp, thay vì chờ mãi; điều duy nhất đổi là một trạng thái hôm nay là ngõ
cụt. Hành vi cũ có ai dựa: cờ vàng `sau_khong_co` cho «sau» ra ngoài — nay chỉ còn cho tham chiếu không có ở đâu; người đọc
cờ để biết phải thêm tay thì thôi phải thêm.

## 4. Giới hạn đã khai

- Mã của một hàng ở lộ trình mà nguồn hàng của đợt không trỏ tới, khi hàng ấy CHƯA có ô trên nhánh chính, không phân biệt
  được với mã không có ở đâu → chờ kèm cờ vàng tới khi ô lên nhánh chính (hàng vẫn chờ đúng, chỉ cờ sai nghĩa). Mã trùng ở
  hai ô trên nhánh chính mà nguồn hàng không gỡ được → chờ kèm cờ vàng. Khai «sau» bằng slug thì tránh được cả hai. Ngưỡng
  mở lại: ≥1 lần giám sát phải đổi mã thành slug ở một đợt thật.
- «Nhịp kế» tính từ bản kéo: chậm tối đa một chu kỳ kéo (5 phút), dài hơn khi khoá chấm đang giữ (bộ phát lịch bỏ lượt kéo).
- Mỗi nhịp đọc lại trên nhánh chính — mỗi tham chiếu ngoài tốn 1–3 lệnh `git show` cục bộ; không lưu đệm.

## 5. Ngoài phạm vi

Chữ «đang chờ hàng ngoài đợt» trên bảng đợt (`bang.mjs` là vùng NM8) · lệnh đếm phút gộp→giao · tra mọi lộ trình của kho ·
hàng ngoài đợt ở một KHO khác · hợp đồng tự khai «park» ngoài ô cơ hội.

## Đặc tả UX

Bỏ — vòng không có màn hình (sổ quyết định, dòng «bỏ đặc-tả-UX»).
