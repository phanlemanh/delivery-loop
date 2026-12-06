---
slug: premerge-nhu-ci-truoc-khi-mo-pr
at: 2026-12-06T06:10:00Z
verdict: findings
p0: 2
p1: 3
p2: 0
---

# Phản biện context sạch — premerge-nhu-ci-truoc-khi-mo-pr

Một tác tử mới, chỉ đọc năm tệp: design, contract, evals, decisions, ô cơ hội. Một lượt, không phản biện lại sau khi sửa.

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | decisions | Dòng d-…-8 «không fetch nhánh chính» ghi căn cứ từ sổ (0/12 lượt do nhánh chính đổi), nhưng mẫu đếm đó lấy trước khi có móc; móc dựng cây gộp trên ref tại máy cũ thì xanh mà CI đỏ — chính lớp vế CHẾT đếm. Đổi 30 giây mỗi lần đẩy lấy độ khớp là khẩu vị chỉ người có | Nhánh chính tiến hai PR từ lần fetch trước; móc gộp trên ref cũ, xanh; CI gộp trên đỉnh mới, đỏ — một lượt CHẾT mà móc «đã chạy xanh», ngưỡng chết bị kích vì một quyết định máy tự đi | Thay d-8 bằng dòng chỉ-người có khuyến nghị và giá từng lối; sổ chạy ghi `base_sha` để tách «base trôi» | human-gate1: dòng sổ chi-nguoi d-…-14 thay d-8 (Hỏi-3 trên thẻ, máy khuyên fetch trần 30 giây, lỗi thì dùng ref tại máy); design bước 2 thêm fetch; AC-9 thêm trường `fetch` và vế «fetch thấy commit mới»; Đường đo thêm dòng «base trôi» không tính vào vế CHẾT |
| P0 | decisions | Dòng d-…-11 bỏ quét độ phủ với căn cứ «bảng lớp đã đủ», nhưng bảng lớp là danh sách đóng chưa đối chiếu với không gian trạng thái hồ sơ × dạng dòng lưới — căn cứ một-lối không đứng | Hồ sơ `machine-cleared` thiếu báo cáo rơi vào hàng «đi» vì bảng chỉ xét chuỗi dòng; push qua, CI chặn — đúng lớp vòng này sinh ra để chặn | Ma trận toàn phần viết trước trong design; căn cứ bỏ quét trỏ ma trận | fixed: design §Lớp thêm ma trận sáu trạng thái × bảy dạng khối, ô «—» vẫn chặn khi gặp; dòng sổ d-…-15 thay d-11 với căn cứ trỏ ma trận; Coverage trục B dẫn ma trận |
| P1 | design | Không có phép phát lại 52 lượt đỏ đo 04/12 qua bộ phân lớp, nên không biết bảng có chặn oan lượt nào trong số đó | Bảng xếp một dạng dòng hay gặp vào «chặn» trong khi hồ sơ ấy đang dở theo thiết kế; sau mốc, móc chặn oan, người phải đẩy tay bằng `--no-verify` — lượt gọi người tăng | Phát lại 52 lượt qua bộ phân lớp, đếm chặn oan | deferred: cần log CI từng lượt, không có ở máy; sổ chạy (AC-9 trường `chan_boi`) đo cùng câu hỏi trên lượt thật sau mốc — design «Giới hạn đã biết» ghi rõ |
| P1 | design | Một hồ sơ verified chờ ký mà vật đổi sau `verified_commit` in HAI khối lưới; design không nói đơn vị phân lớp là khối hay hồ sơ | Bộ phân lớp gom theo hồ sơ, thấy «chờ ký» thì xếp cả hồ sơ vào «đi»; khối «evidence is stale» bị nuốt, push qua, CI đỏ | Chốt đơn vị = khối; chặn khi ≥1 khối tránh được; ca cùng hồ sơ chờ ký + cũ | fixed: design thêm §Đơn vị phân lớp; AC-4 thêm vế «cùng một hồ sơ verified chờ ký mà vật đổi → thoát 2, dòng bằng chứng cũ dưới «chặn»»; E4 thêm «cung-ho-so cho-ky+stale 2» |
| P1 | contract | Vế CHẾT «móc làm tăng lượt gọi người» không có thước: không trường nào cho biết một lần chặn là đúng hay oan | Móc chặn oan ba lần trong cửa sổ, chủ kho đẩy tay; lúc cắt mốc không ai đếm được, vế CHẾT im mãi | Sổ chạy ghi dòng đầu của mỗi khối gây chặn; Đường đo đọc nó đối chiếu dòng 2 luật (c) | fixed: AC-9 thêm trường `chan_boi`; E9 thêm «chan_boi khop»; Đường đo thêm dòng đọc `ket_qua: chan` × `chan_boi` × trạng thái hồ sơ lúc cắt mốc |
