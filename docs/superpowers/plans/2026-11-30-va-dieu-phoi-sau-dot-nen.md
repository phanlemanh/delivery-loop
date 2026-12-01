# Kế hoạch thi công — va-dieu-phoi-sau-dot-nen (DP9)

Hồ sơ `_acceptance/va-dieu-phoi-sau-dot-nen/` (Cổng Phạm vi duyệt 30/11). Ca đo `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
đã commit trước vật (đỏ trên `main`). Thực thi tuần tự trong phiên chính; verify mỗi việc = ca VD tương ứng qua
`bash _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh VD-<n>`.

| Thay đổi người dùng nhận | Đụng đâu | Phục vụ tiêu chí |
|---|---|---|
| Tin gửi giám sát chỉ tới phiên giám sát thật | `tin-dua.mjs`, `hook-tin.mjs`, `hook-nhip.mjs`, `hook-cho-nguoi.mjs` | AC-1 (E1), AC-9 (E9) |
| Dãy đang chờ lượt không bị báo giăng lại | `tiep-tuc.mjs` | AC-2 (E2) |
| Dãy dừng ở cổng không bị mời chip | `tiep-tuc.mjs` | AC-3 (E3) |
| Gói có dãy G không mở được, nói rõ lý do | `goi-dot.mjs` | AC-4 (E4) |
| Hàng sau không được giao trước hàng nó đứng trên | `nguon-hang.mjs`, `goi-dot.mjs` | AC-5 (E5) |
| Thợ thấy ô đã quyết khi ghi danh | `hang.mjs`, `dieu-phoi.mjs`, `commands/open.md` | AC-6 (E6) |
| Giám sát gộp được PR việc chung | `gop.mjs`, `dieu-phoi.mjs` | AC-7 (E7) |
| Dãy rút được đơn đã xếp | `ghi.mjs`, `dieu-phoi.mjs` | AC-8 (E8) |
| Ca cũ của gói vẫn xanh | `tests/dieu-phoi/tin-kho-thu.mjs` (kho thử bỏ mã phiên app) | AC-10 (E10) |

Các việc đều `independent: false` (chung `dieu-phoi.mjs`, `tiep-tuc.mjs`) — một commit vật, rồi S4 một lượt.
