---
slug: luoi-sau-chu-ky-chan-oan
at: 2026-12-14T14:40:00Z
verdict: findings
p0: 0
p1: 3
p2: 2
---
## Findings
| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P1 | evals | paths của E1–E3, E5–E7 không phủ hết mã mà ca chạy (pr-san-sang.mjs, pre-merge-check.sh, evidence-core.cjs) | Lượt sửa nới chiXet trong pr-san-sang.mjs làm đối chứng AC-2(a) xanh mà bộ lọc theo paths coi E2 còn tươi | paths phủ trọn tệp kit ca nạp hay chạy | fixed: E1–E3 thêm pr-san-sang.mjs, pre-merge-check.sh, plugins/acceptance-gate/lib/**; E4–E7 thay tệp lib lẻ bằng plugins/acceptance-gate/lib/** |
| P1 | evals | E7 đo có-mặt dòng cảnh báo cho ba dạng chọn tay, không đo quan hệ «cờ ⇔ bộ lọc lùi về luật cũ» | coVangEval dùng regex riêng lệch dang-khai-la, dạng khoảng trắng hay ui-check thiếu paths im lặng, CI đỏ sau ký như 14a | ma trận sinh bằng mã, staleByPaths thật làm sự thật nền, số ô = số assert | fixed: AC-7 viết lại thành quan hệ khi-và-chỉ-khi; E7 ma trận tám ô gồm khoảng trắng, glob khớp thư mục, ui-check thiếu paths, judgment not-run, ô lành |
| P1 | design | Khoá tep_chu_ho_so chỉ đặc tả dạng [a, b]; không chốt đọc config ở base hay đỉnh PR | Kho khai dạng danh sách khối → bộ đọc rỗng, im lặng; PR vừa thêm khoá vừa sửa tệp tự miễn xét | hàng dạng khối ở LS-4; hàng PR thêm khoá ở LS-5 | fixed: design đọc bằng resolveConfigList (hai dạng), đọc config ở nhánh chính; AC-5 thêm ô (d); E4 thêm hàng dạng khối |
| P2 | evals | Danh sách tên cấm chép tay, E5 chỉ thử hai tên | Bản dựng quên run-log.jsonl trong danh sách cấm mà E5 vẫn xanh | rút từ khối marker, round-trip mỗi tên, một mutant | fixed: khối marker TEP-KHUON-VAT trong evidence-core.cjs; E5 rút mọi tên từ khối, mutant gỡ run-log.jsonl |
| P2 | contract | Đường đo «0 hồ sơ đã ký đổi phán quyết ở ngả 2, 3» trỏ AC-4 mà AC-4 không đo bộ hồ sơ thật, ngả 3 không có đường đo | Bộ awk mới đổi phán quyết một hồ sơ đã ký thật, không ai thấy | lưới trước/sau trên bộ hồ sơ thật | fixed: Đường đo đổi thành một lần đo lưới --recheck-all trước/sau cuối S3, không AC, số ghi vào báo cáo |
