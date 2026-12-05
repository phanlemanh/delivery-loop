---
slug: bo-test-doc-tu-ci
at: 2026-12-05T05:05:00Z
verdict: findings
p0: 1
p1: 4
p2: 0
---

# Phản biện context sạch — bo-test-doc-tu-ci

Một tác tử mới, chỉ đọc sáu tệp: design, contract, evals, decisions, bài học từ feature trước (claim-scan), ô cơ hội.
Một lượt, không phản biện lại sau khi sửa.

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | decisions | Dòng d-…-4 «PR sẵn sàng ngay cuối S3» ghi căn cứ một-lối, nhưng lối PR nháp còn sống ở chính kho bật khoá: CI kit chạy trên PR nháp, chuyển sẵn sàng không mở thêm lượt (0/139). Lộ PR sớm cho người duyệt và bot là khẩu vị chỉ người có — cùng hình [bo-test-im-truoc-ho-so-cua-vong#F3] | Thẻ Cổng Phạm vi trình d-4 như máy đã quyết; chủ kho không thấy mình đổi «PR lộ từ cuối S3, qua cả các lượt REJECT, và bước Cổng 2 đổi cho mọi kho» lấy một lượt CI không tồn tại ở kit | Thay d-4 bằng dòng chỉ-người có khuyến nghị và giá từng lối | human-gate1: dòng sổ chi-nguoi mới thay d-4 (Hỏi-3 trên thẻ, máy khuyên nháp); design §3, AC-3, E3 viết theo lối nháp, Cổng 2 giữ như bản trước |
| P1 | design | Thẻ in «Bộ test đọc từ CI: xanh» chỉ vì có `ci_run`, trong khi doc-ci ghi `ci_run` cả khi đỏ và khi thiếu ô; E4 đo chuỗi có mặt, E5 và E8 không đo thẻ | Vòng hết trần dừng ở Cổng Bằng chứng: báo cáo REJECT vì ô b đỏ mà thẻ vẫn in «xanh · lượt …» — người ký đọc một thẻ tự mâu thuẫn | Thẻ suy màu từ mã thoát các dòng SUITE- mang ci_run_id trong run-log; E5, E8 đòi thẻ không chứa «: xanh» | fixed: design §5 màu suy từ run-log (xanh · đỏ gọi tên khoá · chưa đọc được); AC-4, AC-5, AC-8 thêm vế thẻ; E5, E8 thêm vế thẻ; AC-9 và E9 thêm nhát «thẻ suy xanh từ ci_run» |
| P1 | contract | Lời hứa lõi «chờ CI ngoài khoá s4, trong đợt nhả khoá trước» không có AC; E10 chỉ đo chỗ đặt chữ trong SKILL | Khối DOC-CI đặt đúng trước verified nhưng bước nhả khoá của đợt nằm sau; doc-ci --cho 30 chạy khi còn giữ khoá, hàng chờ sau khoá không giảm mà E1–E10 vẫn xanh | doc-ci từ chối khi chính phiên còn giữ khoá s4 của đợt, có đối chứng | fixed: AC-12 + E12 mới — doc-ci đọc khoa/s4/chu.json của đợt qua trong-dot.mjs, giữ khoá thì thoát 2 không gọi gh, đối chứng khoá trống / dãy khác / ngoài đợt; design §4 chốt (a), §6 nhả khoá ngay khi Workflow ghi verdict |
| P1 | contract | Trục B khai «chưa có lượt» mà không AC nào phủ; không có bất biến «sha lượt chấm đã lên PR»; lối chờ không có trần | Vòng commit thêm sau --cuoi-s3 rồi mới chấm: sha lượt chấm không bao giờ có lượt CI, doc-ci thoát 3 mãi, máy chờ không gọi người | sha không là đầu PR và không lượt nào → thoát 4 có tên; đối chứng đầu PR → 3; skill ghi trần chờ | fixed: AC-11 + E11 mới (sha chưa lên PR → 4, đầu PR chưa có lượt → 3); design §4 chốt (b); §6 và AC-10 trần chờ — hai lần thoát 3 liền → BLOCKED gọi người; E10 thêm vế «tran 2» |
| P1 | evals | AC-1 không so làn V; E1 không đo khong-can-nguoi.mjs dù có trong paths; AC-9 không có nhát cho chốt làn V; ca khoá rỗng không có | Vị từ chung coi `suites_from_ci: []` là bật: làn V của mọi kho không khai từ chối «còn cần đọc CI», lượt gọi người tăng ở bốn kho mà E1 vẫn xanh | E1 thêm vế máy-thông giống gốc vòng và ca khoá rỗng; AC-9 thêm nhát gỡ chốt làn V | fixed: AC-1 thêm làn V và kho khai rỗng; E1 thêm «may-thong giong · rong 4/4 giong»; design §5 «bật = có ≥ 1 dòng»; AC-9, E9 thêm nhát gỡ chốt làn V (bảy nhát) |
