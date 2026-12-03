# Hạt giống — các khe của kit đo được ở đợt `moc-c-0212`

Gốc: `_acceptance/luot-cham-khong-chay-lai-dieu-da-biet/`, `_acceptance/duong-nen-mot-lan-cho-mot-commit/` và
`_acceptance/bo-test-im-truoc-ho-so-cua-vong/` — ba hồ sơ đã gộp của đợt (PR #81, PR #79, PR #80); số đo lấy từ sổ lách
tay của giám sát đợt (`BAO-CAO.md` trong thư mục đợt) và lệnh đếm của gói điều phối, ngày 02–03/12/2026.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô: mở vòng khi chủ kho gọi tên. Đợt chạy trên gói `v3.4.0`. Mục ghi «chưa đọc mã» là mới thấy ở
hành vi; bước đầu của vòng là tìm chỗ trong mã. Hai phát hiện của đợt đã có hạt giống riêng, không ghi lại ở đây:
`docs/plans/2026-12-03-hat-giong-duong-nen-chet-van-bao-dang-do.md` (Ngoài-4, Ngoài-6 của NV2) và hạt giống cho mục
Ngoài-1 của TC7 (eval mang sang theo băm mất mã mong đợi và dòng giới hạn), đang ở PR #82 lúc viết tệp này.

Số nền của đợt, để đọc các mục dưới: ba hàng gộp trong 26 giờ; ký→gộp trung vị 12 phút, không hàng nào ghim lại sau chữ
ký; 8 lượt gọi chủ kho (TC9 1 · NV2 2 · TC7 5), trần vòng T2 là 3.

## A. Lượt gọi người ngoài thiết kế

1. **Tiêu chí phạm-vi-tệp viết thành danh sách đóng đẻ lượt gọi chủ kho — nặng nhất.** AC-10 của TC7 liệt tên từng tệp
   vòng được chạm. Ba lần trong một vòng, nhánh chạm một tệp ngoài danh sách vì lý do hợp lệ và mỗi lần thành một yêu cầu
   chờ người sửa tiêu chí đã ký (D1-6, D1-8, D1-10): tệp hạt giống mà luật đợt mục 17 đòi; tệp ma trận
   `tests/scripts/xanh-phai-duoc-chung.test.mjs` mà máy đã tự duyệt yêu cầu chạm tệp (D1-7); và
   `docs/research/known-limits-ledger.tsv` do bước sổ giới hạn sau lượt chấm tự thêm 6 hàng. Ca thứ ba chỉ có một lối ra
   sống: không commit thì P179 đỏ («sổ 1535 hàng < 1541 mục»), commit thì phép đo của AC-10 đỏ. Đo: 3 trong 5 lượt gọi
   của TC7; vòng vượt trần 2 lượt. Đường đúng tầng: tệp do chính nghi thức kit sinh (sổ giới hạn, bản đồ, trang lộ
   trình, hạt giống theo luật đợt) và tệp đã qua yêu cầu chạm tệp chỉ-thêm-dòng nằm sẵn trong mọi tiêu chí phạm-vi-tệp,
   rút từ một nguồn. Chưa đọc chỗ S1 sinh tiêu chí này.
2. **Thợ giăng lệnh chờ giám sát trả lời sau khi xin chữ ký người.** Yêu cầu loại cần-người (chữ ký cổng) không bao giờ
   được giám sát trả lời, nhưng thợ vẫn giăng lệnh chờ 60 phút cho tệp trả lời và giăng lại khi hết hạn. Đo: ba lượt chờ
   ở NV2 trong gần bốn giờ chờ chữ ký Cổng Bằng chứng, mỗi lượt thức dậy một lần không để làm gì. Lách: giám sát nhắn thợ
   dừng chờ; phiên TC7 được dặn trước trong lời giao nên không tái diễn. Chưa đọc lời dẫn nào bảo thợ chờ.
3. **Chẩn đoán vẫn xếp dãy đang chờ người ký vào «giăng lại lệnh chờ».** Tái diễn mục 3 của
   `docs/plans/2026-12-01-hat-giong-khe-kit-tu-dot-moc-b-2911.md` trên gói 3.4.0: nhãn `nhan-giang-lai` của
   `plugins/dispatch/scripts/tiep-tuc.mjs` áp cho mọi yêu cầu chưa có trả lời. Đo: ít nhất 5 lần trong đợt; nhắn theo
   đúng hành động thì cắt ngang thợ đang viết mã hoặc đánh thức thợ đang đứng ở cổng.

## B. Đường ký → gộp

4. **`gop --theo-loi` từ chối hồ sơ máy đã thông.** `plugins/dispatch/scripts/gop.mjs:250` trả «lời gộp chỉ có ở hồ sơ
   đã ký» cho hồ sơ `machine-cleared`, dù đợt cho tự gộp và làn V đã thông. Đo: TC9 (PR #80). Lách: gọi `gop` thường sau
   khi CI xanh.
5. **`gop` chặn PR còn ở dạng nháp sau khi hồ sơ đã ký.** `gop.mjs:57` trả `duong: chan`, «PR còn nháp». Đo: NV2
   (PR #79), một lần chặn trong số đếm của đợt; thợ tự chuyển PR sang sẵn-sàng rồi gọi lại. Câu cho vòng sau: lệnh tự
   chuyển PR sang sẵn-sàng khi hồ sơ đã ký, hay thợ mở PR sẵn-sàng từ đầu.
6. **Lưới trước-gộp không kiểm lại bằng chứng của hồ sơ chưa ký.** `plugins/acceptance-gate/scripts/pre-merge-check.sh`
   in «verdict PASS but human_signoff is empty» rồi `continue` (dòng 1519–1520), bỏ qua phần kiểm lại bằng chứng, nên lỗi báo
   cáo của một hồ sơ đang chờ ký chỉ lộ sau chữ ký. Đo: thợ D1 dựng lại trên `1b38a2ca` với hồ sơ
   `anh-ui-check-tren-the-ky` (việc phụ D1-1). Đường T3. Liên quan ghi chú của bản phạm vi đợt: thiết kế TC9 phải giữ
   một đường bắt lỗi ấy trước chữ ký.
7. **Một dòng sổ Cổng Bằng chứng có chữ tự do «Ngoài-2…Ngoài-9» làm bộ đọc định tuyến kéo nhầm hai mục về nhóm
   «hỏi».** Đo: TC7 lúc ký — Ngoài-2 và Ngoài-9 đổi nhóm, tệp `routing-baseline` đổi theo; thợ viết lại dòng trước khi
   commit nên không rò vào `main`. Chưa đọc mã bộ đọc.

## C. Đổi phiên và mở ô

8. **Không có lệnh cho giám sát chuyển một dãy sang worktree mới.** Phiên D1 cũ đứng yên sau khi app khởi động lại;
   chủ kho mở phiên mới cho TC7. `ghi-danh` từ chối («dãy D1 còn phiên … — không đè; hỏi giám sát»,
   `plugins/dispatch/scripts/hang.mjs:217`) vì hai lẽ: tin «thôi việc» giám sát gửi phiên cũ làm mới nhịp sống của nó,
   và khoá `duong-nen` của tiến trình đã chết còn đứng tên worktree cũ. Lách: phiên cũ tự nhả khoá, giám sát thôi nhắn
   nó, chờ nhịp cũ quá `nhip_cu_phut` (10 phút) rồi ghi danh lại. Đo: khoảng 15 phút đứng, bốn tin liên phiên.
9. **Bộ mở ô không nhắc vẽ lại bản đồ.** Mở ba ô Cổng Đáng bằng bộ mở ô của gói lộ trình xong, PR #78 đỏ ba check vì
   `PRODUCT-MAP.md` và `LO-TRINH.html` chưa vẽ lại. Lách: chạy `product-map.mjs --root .` trên nhánh PR, commit, đẩy
   lại. Đo: khoảng 10 phút, một vòng CI. Chưa đọc mã.

## D. Ghi nhận, không phải khe của kit

- **Hạn mức 7 ngày làm đợt đứng 7 giờ 20 phút** (02/12 05:39Z → 13:02Z): bộ phát lịch tự bàn giao ở 92 %, đúng thiết kế
  (`han_muc.ban_giao_pct: 90`); đợt nối lại bằng một lệnh khi cửa sổ sang vòng mới.
- **GitHub «Incident with Webhooks and Actions»** (02/12 16:26Z → 20:51Z, mức critical): PR #79 không có lượt CI cho
  hai lần đẩy; tính là hạ tầng chết, không phải lượt đỏ của vật.
- **Vòng TC7 không hưởng phần sửa của chính nó:** kho kit khai `suite_paths` rộng cho cả 11 khoá nên bộ test vẫn chạy
  trọn (khoảng 70 phút trước lượt chấm, lượt chấm khoảng 90 phút). Đã có hạt giống:
  `docs/plans/2026-12-03-hat-giong-kho-kit-khai-paths-tung-khoa-bo-test.md`.

## Ngưỡng mở ô

Mục 1: ≥1 vòng nữa ở bất kỳ kho nào có ≥2 lượt gọi chủ kho chỉ để thêm tệp vào một tiêu chí phạm-vi-tệp, đếm ở sổ yêu
cầu của đợt hoặc ở `decisions.jsonl` của hồ sơ (dòng «thêm vào AC-…»). Các mục còn lại: mở khi chủ kho gọi tên, hoặc khi
cùng một mục xuất hiện ở sổ lách tay của hai đợt liên tiếp (mục 3 đã đạt ngưỡng này ở đợt `moc-b-2911` và đợt này).
