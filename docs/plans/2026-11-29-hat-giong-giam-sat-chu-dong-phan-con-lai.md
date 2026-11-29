# Hạt giống — chế độ «giám sát chủ động»: phần đã thành bản uỷ quyền và phần còn lại

Gốc: delivery-loop/_acceptance/giam-sat-doc-ban-uy-quyen/ — hồ sơ lát 1 của ADR 0030 (DL6): bộ đọc
`governance/delegation.yaml`, vùng cấm cứng, sự kiện `dung-quyen`, `gop --theo-quyen`, `thu-tu-gop`.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.
**Issue gốc:** phanlemanh/delivery-loop#5 (đề xuất từ đợt `nen` của onehub-inventory, dieu-phoi 2.38.0, 10–11/11/2026).
**Cùng họ:** `2026-11-27-hat-giong-uy-quyen-lat-2.md` (lát 2 của chính ADR 0030 — tệp này KHÔNG chép lại nội dung ấy, chỉ
trỏ tới) · `2026-10-17-hat-giong-luat-giao-tiep-giua-cac-phien.md` · lỗi cùng đợt ở phanlemanh/delivery-loop#4.

**Trạng thái:** hạt giống (SỔ, chưa là ô). Ghi 29/11/2026 từ phiên đánh giá 22 issue tồn đọng. Mọi món dưới đây là CỘNG:
chỉ đi khi chủ kho phê đích danh (ADR 0018). Tệp này không mở vòng nào.

## Chỗ đau

Chủ kho giao phiên giám sát toàn quyền điều phối («Tôi chỉ xuất hiện ở các cổng»), nhưng gói coi giám sát là người chuyển
việc, nên mọi bước phải làm tay. Số của issue (2 giờ 45 phút đầu của đợt, chưa hàng nào gộp; phiên ghi không đo lại):
- **10 lần thợ dừng chờ phán** (6 yêu cầu, 4 tin hỏi), trong đó 6 lần cùng một câu hỏi từ ba dãy; giám sát phán cả mười,
  chủ kho không bị gọi lần nào ngoài cổng.
- Ba dãy nghỉ chờ chữ ký trong khi một hàng không phụ thuộc vẫn xếp sau hai hàng khác — không vai nào giữ đường găng.
- Phán quyết chỉ nằm trong `tra-loi/<mã>.json` và hội thoại của giám sát; dãy mở sau hay giám sát kế nhiệm không thừa hưởng.

Chưa đo (issue tự khai): thời gian tiết kiệm của hai lần xếp lịch tay; số lần gọi chủ kho ngoài cổng của cả đợt.

## Điều đã biết trên `ce86ecd7` [đọc mã]

**Đã thành bản uỷ quyền** — phần «quyền ghi một lần, nguyên văn» của issue: ADR 0030 (DL6, lát 1, hồ sơ ở dòng Gốc) và V1
(hồ sơ `doi-ten-ban-uy-quyen`, khoá và tên quyền sang tiếng Anh). Bảng loại sống ở khối `UY-QUYEN-LOAI` của
`plugins/dispatch/scripts/uy-quyen.mjs`:
- Có lệnh: `merge` (`gop --theo-quyen`) · `merge-order` (`thu-tu-gop`).
- **Có tên, chưa có lệnh — bộ đọc in «vẫn hỏi chủ kho»:** `reassign-row`, `open-lane`, `shared-ruling` («chưa có lệnh ở bản
  này») và `roadmap` («chưa có phép so»). Loại `session` một nửa: mở phiên máy đã tự làm, dọn phiên chưa có phép so.
- Vùng cấm cứng giữ đúng «ranh giới giữ nguyên» của issue: chữ ký cổng, cắt bản, xoá nhánh còn commit, đẩy lên kho khác.

**Chưa có trong mã, đối chiếu với tám đề xuất của issue:**

| Đề xuất của issue | Hôm nay | Ở sổ nào |
|---|---|---|
| Ô «giám sát chủ động» trên thẻ khởi tạo | thay bằng khối uỷ quyền trên thẻ khởi tạo (lát 1) | ADR 0030 |
| `phan-quyet "<câu>"` + mục «Phán quyết của giám sát» trong `LUAT.md`; `tiep-tuc` in lại | chưa có lệnh | hạt giống lát 2 |
| `tra-loi … --thanh-luat` | chưa có | chưa ở sổ nào — cùng đích với `phan-quyet` |
| `hang chuyen`, `day them` | chưa có lệnh | hạt giống lát 2 (`reassign-row`, `open-lane`) |
| `gop --ngoai-hang`; `mo` suy `sau` từ `dung_tren` | chưa có | chưa ở sổ nào (issue trỏ mục 3, 6, 7 của một issue kho) |
| `xem --duong-gang` | chưa có | chưa ở sổ nào |
| `chuyen-chu <dãy> "<nguyên văn>"` | chưa có | chưa ở sổ nào |
| `xem --cong` (gom cổng) | chưa có | chưa ở sổ nào; phụ thuộc dấu `cho-nguoi` đầy đủ (#4 mục 4) |

Dò bằng tên lệnh trong `plugins/dispatch/scripts` và `commands`: không có `duong-gang`, `chuyen-chu`, `thanh-luat`,
`--cong`, `ngoai-hang`; `dung_tren` chỉ có ở `nguon-hang.mjs`.

**Số đo 29/11/2026 cho vế «phán quyết phải ghim ở đầu sổ luật»** (đợt `nen` của onehub-inventory, sổ
`.acceptance-runs/dieu-phoi-nen/LUAT.md`): thứ tự các lát chuẩn hoá giám sát đã phán 27–28/11 («… VP11 lọc → VP10 lát 2 → VP12
→ 15», mục G-2811-15) chỉ còn ở khoảng dòng 3 100 của một sổ hơn 4 500 dòng (~1,08 MB) và vẫn dài ra. Sau lần nén ngữ cảnh, giám sát mở bốn hàng tính năng trước và
bốn lát ấy rơi khỏi hàng đợi — giám sát tự ghi là lỗi của mình (G-2911-41); chủ kho phải hỏi hai câu về các lát bị rơi (G-2911-40, G-2911-41) và quyết lại «Chuẩn hoá đi
trước» (G-2911-42). Cách vá tạm của đợt là ghim tay ba dòng ở ĐẦU sổ (mục «GHIM — thứ tự và khuôn», G-2911-48), tự khai «dặn
bằng lời, hết hạn khi kit có lối mở sớm». Đây là ca thứ nhất đo được cho đích của `phan-quyet`: phán quyết về THỨ TỰ phải sống ở
chỗ phiên kế nhiệm đọc trước tiên, không ở vị trí thời gian trong sổ; hàng đợi tự nó cũng là chỗ ấy (hạt giống
`2026-11-29-hat-giong-khong-co-later-mo-coi.md`). Đếm vào ngưỡng dưới: lần chủ kho bị hỏi lại vì phán quyết thứ tự bị mất.

## Ngưỡng mở thành hàng lộ trình

- Phần đã có hạt giống lát 2: theo ngưỡng của hạt giống ấy (đợt đầu chạy bản lát 1 mà chủ kho vẫn phải trả lời ≥ 1 câu
  thuộc `reassign-row`, `open-lane`, `shared-ruling`).
- Bốn món «chưa ở sổ nào» (`--thanh-luat` gộp vào `phan-quyet` · `xem --duong-gang` · `chuyen-chu` · `xem --cong`): một
  đợt Điều phối – Thợ đã cài bản có lát 1 mà báo cáo đợt đếm được **≥ 3 lần giám sát phán lại cùng một câu cho dãy khác**,
  hoặc **≥ 1 lần chủ kho bị gọi ngoài cổng vì giám sát không gom được cổng**. Đếm bằng `yeu-cau/` + `tra-loi/` và dòng
  `hoi-chu-kho`/`can-nguoi` trong sổ sự kiện của đợt.

**Người hưởng:** chủ kho (ít lượt gọi ngoài cổng — nguyên tố 3) và giám sát kế nhiệm (thừa hưởng phán quyết từ vật, không từ
hội thoại).
