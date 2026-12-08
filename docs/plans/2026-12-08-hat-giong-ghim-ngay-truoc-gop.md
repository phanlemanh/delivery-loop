# Hạt giống — hàng đã ký chỉ ghim lại một lần, ngay trước khi gộp

Gốc: `_acceptance/ky-den-gop/` — hồ sơ đặt chủ máy cho quãng ký → gộp (lệnh `gop` dưới khoá merge, thước `ky_den_gop` và
`ghim_lai_sau_ky` của `dieu-phoi.mjs dem`). Tệp này đo lại quãng ấy trên đợt `dieu-phoi-studio` của onehub-inventory
(bảy hàng, 06–08/12/2026).
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô. Chủ kho chọn đề xuất này (đề xuất 2 và 3 của bản chẩn đoán S4 ngày 08/12) để làm trước; bản làm
đi kèm tệp này trong cùng PR, chờ chủ kho duyệt (CỘNG: một khoá cấu hình mới và một script mới).

## 1. Số đo — đợt studio

Nguồn: sổ khoá nặng của máy (`~/.claude/dieu-phoi/may/do-lan.jsonl`, dòng `loai: ghim-lai` của kho onehub-inventory từ
06/12) và sổ sự kiện của đợt (`su-kien.jsonl`, dòng `cap` có `don: ghim-lai` hay `merge`). Chỉ đọc.

| Hàng | Lượt ghim lại | Phút từng lượt | Tổng phút |
|---|---:|---|---:|
| pyyaml-tuy-chon | 1 | 92 | 92 |
| chuan-hoa-he-design-3 | 2 | 72 · 61 | 133 |
| lich-su-muc-thue-phi | 5 | 79 · 45 · 32 (mã 2) · 8 · 87 (mã 1) | 251 |
| them-can | 2 | 48 (mã 1) · 28 | 76 |
| migrate-doc-so-duoi-tai | 3 | 38 · 60 · 43 | 141 |
| **Cộng** | **13** | | **693** |

Bảy hàng gộp theo thứ tự pyyaml (07/12 04:56) → chuan-hoa (09:26) → them-can (19:45) → lich-su-muc-thue-phi (08/12
04:45) → sua-nhanh (10:01); migrate-doc chưa gộp lúc đọc. lich-su-muc-thue-phi ghim lại năm lần trong 18 giờ chờ, vì
nhánh chính dời ba lần trong lúc đó và hai lượt đỏ vì rác môi trường (`.env.local` của worktree lọt vào `next start`).

## 2. Ước tính khi áp luật này

Mỗi hàng ghim lại nhiều nhất một lần, lúc nó đứng đầu hàng gộp. Năm hàng có ghim lại → nhiều nhất **5 lượt**. Giữ lượt
cuối của mỗi hàng (lượt dẫn tới gộp): **311′**. Tránh được **8 lượt, 382′ (≈ 6,4 giờ)**, tức 55 % số phút ghim lại của
đợt và khoảng 19 % trong 33 giờ khoá nặng.

Giới hạn của ước tính:
- Là cận trên phần tiết kiệm. Lượt ghim ở đầu hàng vẫn có thể đỏ và phải chạy lại; luật chỉ bỏ các lượt ghim vì nhánh
  chính dời trong lúc chờ. Bước vệ sinh (mục 3c) nhắm vào phần đỏ vì rác môi trường, chưa có số đo riêng.
- Không tính các lượt ghim chạy dưới khoá `s4` thường (bản chẩn đoán xếp hai lượt của sua-nhanh vào nhóm «main dời»).
- Giá phải trả: hàng đầu giữ khoá `merge` suốt lượt ghim (30–90′), các hàng sau đứng chờ gộp. Ở đợt studio quãng giữa
  hai lần gộp luôn dài hơn một lượt ghim, nên khoảng chờ thêm này không chặn hàng nào.

## 3. Thiết kế

a. **Luật cấp lượt** (`lich.mjs`, khoá cấu hình `ghim_lai_chi_dau_hang_gop`, vắng = tắt): đơn `ghim-lai` chỉ được cấp
   cho dãy đứng đầu hàng gộp. Đầu hàng gộp là dãy đang giữ khoá `merge`; không ai giữ thì là dãy có đơn `merge` đứng
   trước theo đúng thứ tự cấp (thứ tự giám sát xếp bằng `thu-tu-gop`, rồi mốc, rồi giờ xin). Đơn ghim của hồ sơ đã gộp
   không bị chặn (ghim lại hồ sơ đã gộp là cố ý). Đơn bị giữ nằm trong `hang_cho` với lý do một dòng, và sổ sự kiện có
   một dòng `thieu-cho` khi đơn bắt đầu chờ. Đơn ghim của dãy đầu hàng đứng trước mọi đơn `s4`, như đơn `--mo-merge`.
b. **Lệnh `xin ghim-lai`**: dãy không giữ khoá `merge` và không có đơn `merge` thì bị từ chối ngay (thoát 1, một dòng lý
   do) — đơn ấy sẽ không bao giờ được cấp. Có đơn `merge` mà chưa tới lượt thì đơn được ghi, lệnh in thêm một dòng «chờ
   tới khi đứng đầu hàng gộp».
c. **Vệ sinh trước khi ghim** (`ve-sinh-ghim.mjs`, bọc lệnh ghim): xoá thư mục sinh `.next`; cất tạm các tệp `.env*`
   không do git theo dõi ra khỏi worktree trong lúc ghim rồi trả lại; lượt ghim trước của hồ sơ đỏ (dòng `repin-do` mới
   nhất trong `run-log.jsonl`) thì chạy lẻ từng lệnh đỏ của dòng ấy trước, còn lệnh nào đỏ thì dừng, không ghim cả bộ.
d. **Gộp nối liền**: luật mẫu dặn giữ khoá `merge` suốt lượt ghim và gọi `gop` ngay khi CI của commit ghim xanh. Khoá
   `merge` là độc quyền trong đợt nên nhánh chính không dời trong quãng ấy (trừ gộp tay ngoài đợt).

## 4. Điều chủ kho quyết

1. Duyệt CỘNG: khoá `ghim_lai_chi_dau_hang_gop` và script `ve-sinh-ghim.mjs`.
2. Bật mặc định ở bản cấu hình mẫu (`mau/dieu-phoi.config.json`) hay để từng kho tự bật trong gói đợt. Bản làm để vắng
   (= tắt) ở bản mẫu, theo thứ tự nghiệm «bật thêm theo lựa chọn» trước «đổi mặc định»: kho muốn dùng thêm một dòng vào
   `dieu-phoi.config.json` của gói đợt. Lưu ý: gói đợt khai khoá này mà bản dispatch đang cài cũ hơn thì mở đợt báo
   «khoá lạ» — nâng dispatch trước, rồi mới thêm khoá.
3. Cất tạm `.env*` không do git theo dõi có thể làm đỏ lượt ghim ở kho mà bộ đo CẦN tệp ấy (kho dựa vào `.env.local`
   cho chuỗi kết nối). Chấp nhận, hay thêm cờ tắt riêng cho bước này.
