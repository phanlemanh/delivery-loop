---
slug: bo-bai-chung-khai-duoc-lenh-dai
at: 2026-12-11T12:40:00Z
verdict: findings
p0: 0
p1: 2
p2: 3
---

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P1 | design, contract | Bên đọc đòi mỗi `cmd` của `suitesLongRunning` thuộc `suiteCommands`, nhưng design không nói cmd lấy từ đâu khi bộ bài bị mang sang, đọc từ CI hay hai khoá chung một lệnh; AC-8 chỉ chạy một cấu hình tầm thường. | Kho khai cả `suite_paths` lẫn `suite_long_running` cho `e2e`; bên viết ghi một cmd lệch `suiteCommands` → workflow BLOCKED `(args)` ở mọi lượt — đúng kho hưởng của vòng. | Ma trận viết trước ở AC-8 phối các khoá, chạy s4-args thật rồi workflow thật, đòi không BLOCKED `(args)`; mutant bỏ lọc ở bên viết. | Sửa: design nêu cmd lấy từ chính `suiteCommands`; AC-8 thành ma trận 4 hàng (chỉ khai · mang sang · đọc từ CI · hai khoá một lệnh) + mutant bỏ lọc CI ghim «lệnh dài không có trong đề bài». |
| P1 | contract, evals | Prompt lệnh dài chép luật TOOL-KILL có câu «vắng thì 30 phút»; không AC nào có ca số phút trên 30. | Kho khai `e2e 40`; tác tử đọc luật dừng ở 30 phút, lượt BLOCKED vì hạ tầng. | Ca 40 phút ở E4 + ghim. | Sửa một phần: AC-4 đổi sang 40 phút, đòi câu mở nêu «40 phut» và lệnh chờ mang `HAN_PHUT=40`. Phản biện phần còn lại: hạn chờ do vòng chờ của máy giữ (`HAN_PHUT` trong lệnh chờ dừng lệnh khi quá hạn), tác tử chỉ chép lại lệnh; tệp luật nằm ngoài vùng hàng. Giới hạn đã khai ở design, ngưỡng: một lượt chấm thật dừng bộ bài dài trước số phút khai. |
| P2 | design, contract (sổ S1) | Dòng d-3 (khoá lạ dừng mã 2) trích câu không quyết lựa chọn và trái thứ tự nghiệm luật 26/09; dòng d-2 gọi «một lối» khi lối danh sách object vẫn sống. | Thẻ trình như luật đã chốt; kho bỏ bộ bài khỏi `suite_keys` mà quên dòng khai bị chặn mọi lượt. | Thay hai dòng sổ. | Sửa: d-12 thay d-3 — khoá lạ cảnh báo rồi bỏ qua (cùng lệ `suite_paths`, trích luật 26/09); d-11 thay d-2 bằng nguồn mục tiêu trích chú thích bộ đọc. |
| P2 | evals | Ca đọc-từ-CI đo chuỗi có mặt, không so với cấu hình không khai, không mutant. | Bản quên in dòng bỏ qua vẫn khớp; người viết cấu hình không được báo. | So stderr với đối chứng không khai; mutant bỏ dòng thông báo. | Sửa: AC-3 so stderr của mỗi ca với chính cấu hình bỏ dòng khai, đòi thêm đúng một dòng nêu tên khoá mới; mutant bỏ cảnh báo ghim «bỏ qua im lặng». |
| P2 | contract, evals | Bảng AC-6 thiếu ca không nguyên và không phải mảng; mutant bỏ trọn bước kiểm. | Bản chỉ kiểm kiểu số và khoảng để lọt `phut: 2.5`; `{}` không bị chặn. | Bảng 7 ca + hai mutant riêng. | Sửa: AC-6 thành 7 ca, hai mutant bỏ kiểm nguyên và bỏ kiểm mảng, mỗi mutant làm đỏ đúng ca của nó. |
