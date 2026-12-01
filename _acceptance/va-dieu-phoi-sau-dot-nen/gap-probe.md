---
slug: va-dieu-phoi-sau-dot-nen
at: 2026-11-30T09:25:00Z
verdict: findings
p0: 0
p1: 4
p2: 1
claims_input: ok
---

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P1 | evals | Vế «vai không có phien_cli thì so với phien» của AC-1 không có eval; vai trong ca viết tay | Đợt mở ngoài app chỉ mang phien: hook so session_id với mã app thì bỏ vai G ở mọi phiên, giám sát mất mọi tin | VD-1 thêm hàng vai chỉ mang phien, vai sinh bằng bộ ghi thật | fixed: VD-1 thành ma trận hai hàng (app: local_ + phien_cli · ngoài app: phien là mã CLI), vai do mo thật ghi; vai chỉ mang mã app local_ không đối chiếu (maCliGiamSat), giữ hành vi cũ |
| P1 | design | Dòng sổ #4-4 ghi muc-tieu mà câu trích không chọn giữa lối trạng thái và lối hook | Thợ chết giữa S1 với draft bị xếp chờ người, dãy treo | Đổi dòng thành câu hỏi hoặc ghim ly_do | fixed: dòng mới supersedes d-…-4 với nguồn mot-loi — hook Notification đã có chỉ bắt 1/7 lần dừng ở cổng (issue #4 mục 4); ly_do nhắc kiểm thanh bên; dãy vẫn hiện ở việc chờ giám sát |
| P1 | design | #4-6 không đọc ngoai_hang_merge mà không nêu lý do; lưới CI không nêu rõ | Kho không chạy pre-merge-check.sh trong CI gộp PR chạm đường cần hồ sơ | Ghi giới hạn vào Notes kèm ngưỡng; nêu đánh đổi ở lời khuyên | fixed: Notes thêm giới hạn + ngưỡng mở lại; dòng sổ chi-nguoi mới supersedes d-…-7 nêu lưới gate.yml và ngoai_hang_merge để nguyên |
| P1 | evals | VD-2 có thể đo cùng một thư mục; vế lệnh chờ không đổi tự so với chính nó; E10 xanh rỗng | ps thấy đường dạng khác, #53 vẫn báo oan mà VD-2 xanh | Chạy xin ở worktree, chan-doan thật ở gốc kho; E10 ghim số ca và KN-5 | fixed: VD-2 gọi chan-doan --json --chi-tiet thật ở gốc kho, xin và lệnh chờ ở worktree P1; E10 qua rang/suite.sh ghim số ca > 0, «# fail 0» và dòng ok KN-5 |
| P2 | evals | Nhả khoá merge trong finally chỉ đo đường thành công | gh pr merge lỗi để khoá merge treo | Ca gh giả ném lỗi ở pr merge | fixed: VD-7 thêm ca gh pr merge ném lỗi → lỗi lan ra, khoa/merge vắng |
