# Hạt giống — các khe của kit đo được ở đợt `moc-b-2911`

Gốc: `_acceptance/va-dieu-phoi-sau-dot-nen/` và `_acceptance/anh-ui-check-tren-the-ky/` — hai hồ sơ đã gộp của đợt (PR #71,
PR #69); số đo lấy từ sổ lách tay của giám sát đợt (`BAO-CAO.md` trong thư mục đợt, luật đợt mục 12) ngày 30/11–01/12/2026.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô: mở vòng khi chủ kho gọi tên. Đợt chạy trên gói `v3.3.0`. Mục nào ghi «chưa đọc mã» là mới thấy ở
hành vi, bước đầu của vòng là tìm chỗ trong mã. P179 (sổ giới hạn thiếu dòng) không ghi ở đây: nó là hàng DL5 của chính đợt.

## A. Đợt đứng mà không ai được báo

1. **Giảm tải chỉ dựa vào một cờ của hệ điều hành — nặng nhất.** Bộ phát lịch giảm tải khi
   `kern.memorystatus_vm_pressure_level` ≥ ngưỡng (`suc-khoe.mjs`, `danhGiaSucKhoe`). Ngày 01/12 cờ này đứng ở mức 2 từ 03:39Z
   tới 07:15Z trong khi máy trống 49 %, chỗ trống khoảng 17 GB, tốc độ đọc lại từ swap 0 MB/phút. Đợt đứng 3 giờ 38 phút, một
   hàng không được cấp lượt chấm, và người phát hiện là chủ kho. Lách: nâng `suc_khoe.ap_luc_muc` của đợt từ 2 lên 4; lớp chặn
   theo chỗ trống (`vuaLan`) vẫn giữ. Đường đúng tầng: giảm tải dựa vào số đo (chỗ trống so nhu cầu, tốc độ swap-in), cờ hệ điều
   hành chỉ là một tín hiệu; giảm tải quá N phút mà có đơn đang xếp hàng thì thành việc cần người.
2. **PR ngoài hàng không có lối «chờ CI rồi gộp» cho thợ.** Thợ không được tự canh CI và kho tắt gộp tự động, nên PR hạt giống
   #72 xanh rồi vẫn nằm chờ tới lần giám sát thức kế mới được gộp tay. Cùng gốc với mục 1 của
   `docs/plans/2026-12-01-hat-giong-ba-cho-ho-sau-dp9.md` (lối gộp ngoài hàng).

## B. Chẩn đoán báo động oan (cùng lớp issue #53, DP9 chưa phủ)

3. **Dãy đang chờ người ký luôn bị xếp «giăng lại lệnh chờ».** `tiep-tuc.mjs`, `xetDay`: mọi yêu cầu chưa có `tra-loi` đều tính
   là còn chờ; ngoại lệ «lệnh chờ còn sống» của DP9 chỉ áp cho đơn khoá ở `xin/`. Đo: ít nhất 3 lần trong đợt, mỗi lần giám sát
   phải tự phân biệt. Trả lời giả cho yêu cầu để tắt báo động là sai: lệnh chờ của thợ thức trên chính tệp trả lời ấy.
4. **Dãy sống bị báo «không còn phiên sống → mở chip».** Khi thợ để bộ kiểm chạy nền hơn `nhip_cu_phut`, nhịp sống của phiên
   cũ đi và chẩn đoán mời mở chip mới. Đo: ít nhất 6 lần ở hai dãy; mở chip thật sẽ sinh hai phiên trên một worktree.

## C. Tin và số đo đi lạc

5. **Móc tin đưa tin gửi giám sát theo thư mục kho, không theo phiên ở `vai.json`** (cùng lớp issue #9). Hai tin, một có chặn,
   bị đánh dấu `da-den` ở một phiên khác đang mở cùng thư mục; chủ kho phải bảo phiên ấy chuyển tay. Chưa đọc mã.
6. **Thước ký→gộp ghi rỗng ở cả hai làn.** Sự kiện `hang-gop` của PR #69 (máy thông) và PR #71 (người ký, commit chữ ký
   `ae9e1c6b`) đều mang `ky_luc`, `gop_luc`, `ky_den_gop_phut` rỗng. Nửa ký→gộp của dòng 1 luật (c) phải đếm tay cho cả đợt.
7. **`do-vong` cộng lẫn bản ghi hội thoại của phiên khác** vào số của một vòng (D1 thấy bản ghi của worktree D2). Chưa đọc mã.
8. **Sự kiện `trung-tep` ở Cổng Phạm vi ghi `luc` là chữ `cong-pham-vi`**, không phải mốc giờ; bộ đọc theo giờ xếp sai nó.

## D. Lượt chấm và cổng

9. **Workflow tự điền verifier trỏ khoá cấu hình không có.** Eval ui-check không khai `ref` thì báo cáo mang
   `config:executors.ui-check`; kho không có khoá ấy nên lần kiểm lại của kho đỏ. Lượt chấm không bắt được vì bộ kiểm chạy
   trước khi báo cáo được commit. Đo: đốt một lượt chấm của PR #69.
10. **Máy thông hồ sơ khi còn phát hiện mức vừa trong hợp đồng.** Workflow chỉ ép REJECT ở mức nặng; mức vừa ra PASS rồi
    `khong-can-nguoi` thông luôn. Một tiêu chí hứa điều phép đo chưa kiểm vẫn qua mà không người nào đọc. Câu cần người quyết:
    mức vừa trong hợp đồng có phải lên thẻ không.
11. **Làn máy thông không mở được PR.** `pr-san-sang` đòi `verified` trong khi hợp đồng đã `machine-cleared`; thợ tự đẩy nhánh.
12. **Hạng T3 không có gì chặn viết mã khi hồ sơ chưa có dòng duyệt Gate 1.5.** Ở một hàng của đợt, chữ duyệt của chủ kho chỉ
    vào `decisions.jsonl` sau khi giám sát hỏi. Bất biến đang ở đầu người; đường đúng tầng là bước thi công đọc dòng ấy.
13. **Ca kiểm cần kho tiêu thụ nằm trên máy thì đỏ trên CI sau chữ ký.** Sửa thành ô bỏ qua có tên là đúng, nhưng sửa sau chữ ký
    kéo thêm một lượt ghim lại (khoảng 80 phút). Đường đúng tầng: lượt chấm chạy ca ở chế độ CI một lần trước Cổng Bằng chứng.

## E. Giờ máy của một vòng

14. **Bộ kiểm toàn kho chạy hai lần ở bước thi công.** Một hàng T3 mất 6 giờ từ lúc mở tới lượt chấm; khoảng 3 giờ là hai lần
    chạy bộ kiểm toàn kho (mỗi lần khoảng 1,5 giờ), rồi lượt chấm chạy lại 11 lệnh kiểm. Hướng chưa chọn: thi công chạy bộ kiểm
    theo vùng đã khai, toàn kho chạy một lần ở lượt chấm. Cùng lớp với
    `docs/plans/2026-11-30-hat-giong-s4-xac-nhan-khong-kham-pha.md`.
15. **Lượt chấm bị hạ tầng đốt.** Ba hàng đầu của đợt chạy 10 lượt chấm: 3 BLOCKED vì hạ tầng (tác tử chấm chết, bộ kiểm quá
    600 giây, ca đo giờ đỏ khi máy tải) và 3 REJECT, cả ba có P179 (một kèm mục 9, một kèm ca đo giờ). Không lượt nào REJECT vì
    mã của hàng.
