---
schema_version: 1
slug: muc-trong-hop-dong-chan-pass
feature: Mục trong hợp đồng chưa định đoạt, ở mọi mức, không để lượt chấm ghi PASS sạch và không để lối máy thông đi qua — kể cả mục của lần chạy bị chặn và lượt chấm chạy thiếu quy trình soát của kho
owner: phanlemanh@gmail.com
stage: decided                # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-14T07:35:05Z     # ISO UTC — chủ kho gõ «Theo khuyến nghị» cho phiếu Cổng Đáng năm ô ở phiên mở ô 14/12, máy chép
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
---

# Cơ hội: mục trong hợp đồng chặn PASS

**Mở:** 2026-12-14, chủ kho gọi tên «mở ô cho việc 1» sau bản đối chiếu 12 issue mở với v3.8.0 (việc 1 trong năm việc
xếp theo ký→gộp và lượt gọi người). Ô gom ba issue vì cả ba là MỘT lớp — *bằng chứng tự dối*: lượt chấm ghi xanh trong
khi một mục mà chính hợp đồng đòi vẫn chưa ai định đoạt.

## Vấn đề & ai gặp

Gốc: onehub-inventory/_acceptance/nhap-excel/

Vì sao: hàng 11 «Nhập Excel» của đợt nền 27–28/11 (kit 3.x): máy ghi PASS 10/12 vòng, **4 lần không dùng được** (vòng 3,
7, 10, 11) — giám sát phải áp luật tay «lỗi trong hợp đồng còn mở thì vòng không đạt» (quyết định
`d-20261128T050401Z-98`). Ca thứ hai, cùng lớp, ở `onehub-inventory/_acceptance/e2e-main-het-gio/` (PR #217, đợt studio
12/12, kit 3.7.0): lượt 1 PASS kèm 2 mục trong hợp đồng mức vừa ở AC-4, hồ sơ đi lối máy thông sang `machine-cleared` và
thẻ Cổng Bằng chứng không còn khối «trong hợp đồng». Hạt giống cùng lớp đã có: KY3 —
`docs/plans/2026-10-20-hat-giong-the-pass-giau-muc-trong-hop-dong.md`; ngưỡng mở ô của nó («≥1 lần một vòng được ký khi
lượt chấm cuối còn mục trong hợp đồng mức vừa mà thẻ không hiện») đã chạm ở ca thứ hai.

**Người trả giá: người ký Cổng Bằng chứng, và qua họ là người dùng của kho tiêu thụ.** Lỗ này là lối duy nhất đưa được
một PR còn lỗi trong hợp đồng tới bước gộp mà không người nào quyết. Hôm nay nó không thành sự cố chỉ vì dãy hoặc giám sát
tự để ý — tức một bất biến đang sống ở đầu người, đúng thứ hiến pháp kit đòi chuyển sang vật máy giữ.

| Ngả | Đo được | Chỗ trong mã ở v3.8.0 (`5c653064`) | Issue |
|---|---|---|---|
| **PASS khi còn mục trong hợp đồng mức vừa hoặc thấp** | vòng 3 (2 mục mức vừa, 12 phút chờ chủ kho — một lượt gọi người ngoài thiết kế) và vòng 11 (1 mục mức thấp) của `nhap-excel` | `plugins/feature-loop/workflows/acceptance-verify.js:2146` — `triageHighInContract` chỉ lọc `severity === 'high'`; `:2271` chỉ đặt REJECT từ danh sách ấy | #43 |
| **Lối máy thông bỏ qua mục trong hợp đồng** | `e2e-main-het-gio` 12/12: `khong-can-nguoi` thoát 0, hồ sơ sang `machine-cleared` | `plugins/acceptance-gate/scripts/khong-can-nguoi.mjs:72` — `xanhSach` không đọc mục «Trong hợp đồng»; `plugins/acceptance-gate/scripts/gate-card.js:1247` — `dangTrinhKy` không tính `machine-cleared` nên khối trong hợp đồng rỗng | #43 (bình luận 12/12) |
| **Mục trong hợp đồng của lần chạy bị chặn rơi ở lần chạy lại** | lượt 2 của hàng 14a, đợt studio 12/12: ba mục trong hợp đồng của lần BLOCKED không tới thẻ; dãy tự đặt lên đầu Known limits | `plugins/feature-loop/scripts/carry-plan.mjs:238` — mang theo số lượt (`round - 1`), mà lần chạy lại sau BLOCKED dùng CÙNG số lượt; `:255` chỉ mang `inContract === false` | #138 mục 5 |
| **Lượt chấm thiếu quy trình soát của kho vẫn PASS** | vòng 7 của `nhap-excel`: chạy lại đủ tham số thì bắt một lỗi mất dữ liệu trong hợp đồng (AC-6); ~15 phút | đã chặn KHI kho khai `feature_loop.review_skill` (`acceptance-verify.js:230`, `pre-merge-check.sh:1452`); kho chưa khai thì vẫn PASS im lặng — onehub-inventory chưa khai, và lượt chấm 1 của `nang-kit-3-8-0` (13/12) ghi hàng soát của kho «không chạy» | #44 |

Ô đang chờ có lớp gần: `_acceptance/phat-hien-den-duoc-nguoi-ky/` (ngả 2 — thẻ không có làn cho lỗi trong hợp đồng chưa
sửa). Ô ấy sửa bên **ĐỌC** (thẻ, luật xanh-sạch đọc đúng nguồn); ô này sửa **PHÁN QUYẾT** (PASS và lối máy thông). Gộp
hay tách là việc của Cổng Đáng khi một trong hai được gọi tên.

## Giả định chốt sinh tử

| # | Giả định | Nếu sai thì | Phép thử rẻ nhất | Trạng thái |
|---|---|---|---|---|
| 1 | Đổi được phán quyết theo đường đọc-cũ + cờ vàng trước, đổi mặc định sau, mà không kho nào đổi phán quyết khi vật không đổi | đổi mặc định là mọi kho trả giá cùng lúc — luật «sửa vì sự cố của một kho phải cân trên mọi kho» | chạy bộ đọc mới trên bộ hồ sơ đã ký của các kho đang cài 3.8.0, đếm số hồ sơ đổi phán quyết | Chưa thử |
| 2 | Mục trong hợp đồng mức thấp chặn PASS không đẻ thêm vòng chấm mà không ai cần | thêm lượt chấm và giờ máy, đúng dòng «chi phí máy trên mỗi kết quả GỘP» | đếm trên sổ của các đợt đã chạy: bao nhiêu mục trong hợp đồng mức thấp người đã quyết «sửa» và bao nhiêu «chấp nhận» | Chưa thử |
| 3 | Mang mục theo `run_id` (không theo số lượt) đủ để lần chạy lại không rơi mục | carry hỏng ở ca khác: hai lần chạy cùng lượt mà lần sau không do BLOCKED | dựng lại ca 14a lượt 2 trong kho thử, cả ca đối chứng lượt thường | Chưa thử |
| 4 | Ngả #44 trả lời đủ bằng cờ vàng trên thẻ khi kho không khai `review_skill`, không cần đổi mặc định | PASS vẫn im khi không ai đọc hàng «không chạy» | dựng thẻ trên `nhap-excel` vòng 7 lượt đầu, xem hàng soát của kho có lên phần người đọc không | Chưa thử |

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: một lượt chấm còn mục trong hợp đồng chưa định đoạt, ở bất kỳ mức nào và ở bất kỳ lần chạy nào của lượt, có còn ra PASS sạch hoặc đi qua lối máy thông không?
- Kết quả nào là SỐNG: dựng lại ba ca thật (`nhap-excel` vòng 3 và 11, `e2e-main-het-gio` lượt 1, hàng 14a lượt 2) → không ca nào ra PASS sạch hay `machine-cleared`, và mọi mục trong hợp đồng hiện trên thẻ; ca đối chứng không có mục trong hợp đồng → phán quyết giống từng byte bản trước vòng; 0 lượt gọi người thêm
- Kết quả nào là CHẾT: phải đổi mặc định trên mọi kho ngay mới đóng được lỗ, hoặc một ca đối chứng sạch đổi phán quyết
- Timebox: 2026-12-28 — ba ngả cùng một khối phán quyết, hai tuần; quá hạn thì xếp lại phần chưa xong vào hạt giống

## Kết quả prototype

Chưa dựng.

## Nguồn ngoài & phạm vi kế thừa

| Món vật liệu | Nguồn (đường dẫn/tên gói) | Phân loại | Kế thừa? | Người ký |
|---|---|---|---|---|
| Ca thật hàng 11, đợt nền 27–28/11 | kho `onehub-inventory`, hồ sơ `_acceptance/nhap-excel/` (`run-log.jsonl`, `decisions.jsonl`, `review-findings.md`) | bằng chứng thực địa | có | — |
| Ca thật PR #217, đợt studio 12/12 | kho `onehub-inventory`, hồ sơ `_acceptance/e2e-main-het-gio/` | bằng chứng thực địa | có | — |
| Ba issue | `phanlemanh/delivery-loop` #43, #44, #138 mục 5 | đề bài + đo | có | — |
| Bản đối chiếu 12 issue với v3.8.0 (14/12) | ghi chú của phiên phân tích, ngoài git | đo | có, phần căn cứ tệp:dòng | — |

## Cổng 0

- **decision = build** Căn cứ: chủ kho gõ «Theo khuyến nghị» cho phiếu Cổng Đáng năm ô ở phiên mở ô 14/12, máy chép — khuyến nghị «làm»: ba ngả đều đóng một lỗ của nguyên tố 2 trên mã đã có, ba ca thật.
- **disposition** — không áp: chưa dựng prototype.
- **Ngưỡng chốt cùng lúc ký:** đã gỡ tiền tố `[đề xuất]`, giữ nguyên chữ và số ở section Ngưỡng.

## Thước đo thành công → ứng viên criterion

- Ca dựng lại của mỗi ngả đỏ trên bản trước vòng và xanh trên bản sau vòng (chiều đỏ nằm trong lịch sử).
- Bộ hồ sơ đã ký của các kho: số hồ sơ đổi phán quyết khi vật không đổi = 0 ở bước cờ vàng.
- Thẻ Cổng Bằng chứng ở `machine-cleared` vẫn in khối trong hợp đồng.

## Out of scope từ khám phá

- Không đổi cách xếp mức nặng/vừa/thấp của làn tìm lỗi — ô này chỉ đổi việc mục đã xếp có chặn PASS hay không.
- Không bật `feature_loop.review_skill` thay kho — khai hay không là quyết định của từng kho tiêu thụ.
- Không sửa bên đọc của thẻ ngoài khối trong hợp đồng — phần còn lại thuộc ô `phat-hien-den-duoc-nguoi-ky`.

## Hạt giống ghi sau vòng

Ghi 14/12, ngoài phạm vi vòng — bài học tổng kết; trích ở đây chứ không ở hợp đồng đã ký, để PR ghi chúng không kéo
hồ sơ vào xét bằng chứng cũ:

- đường nền gọi đỏ của vòng là đỏ sẵn → `docs/plans/2026-12-14-hat-giong-duong-nen-goi-do-cua-vong-la-do-san.md`
- một mảnh CI đỏ làm đỏ cả ba khoá mjs → `docs/plans/2026-12-14-hat-giong-doc-ci-mot-manh-do-ca-ba-khoa.md`
- tệp args lượt chấm tính là vật (Ngoài-1) → `docs/plans/2026-12-14-hat-giong-tep-args-luot-cham-tinh-la-vat.md`
- lệnh ký không nhắc hợp đồng trích hạt giống → `docs/plans/2026-12-14-hat-giong-lenh-ky-nhac-hop-dong-trich-hat-giong.md`
