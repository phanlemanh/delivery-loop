# Hình tại điểm quyết định — lenh-gop-di-tron-duong

| Điểm | Đếm | Hình |
|---|---|---|
| Hỏi-1 — lối gộp ngoài hàng đòi quyền, chỉ ghi, hay bỏ cờ (chỉ chủ kho) | 4 nhánh rẽ × 3 trạng thái kho | `hoi-1-loi-ngoai-hang.html` |
| Hỏi-2 — PR còn nháp lúc gộp: chỉ tự chuyển PR máy mở, luôn tự chuyển, hay không bao giờ (chỉ chủ kho) | 3 nhánh rẽ + 4 bước nối tiếp | `go3-pr-nhap.html` |
| GO2 — lời gộp gặp hồ sơ máy đã thông | dưới ngưỡng: 1 bước (từ chối + in lệnh kế) | — |
| Xếp hạng T2 · không sửa pr-san-sang · tra tri thức | dưới ngưỡng: 0 nhánh | — |

## Đề bài

### hoi-1-loi-ngoai-hang
- Loại: ma trận quyết định (hàng = 4 lối của Hỏi-1; cột = 3 trạng thái kho: có bản uỷ quyền nhận merge · có bản mà không nhận merge (hoặc đọc lỗi) · chưa có tệp governance/delegation.yaml).
- Ô: kết cục «gộp + dòng dung-quyen» · «chặn» · «gộp, không dấu». Lối khuyến nghị (đòi khi có, ghi khi chưa) đánh dấu nổi.
- Nhãn chữ: kho kit nay ở cột 1 (PR #101); kho chưa có tệp ở cột 3.
- AC liên quan: AC-1, AC-2, AC-3, AC-4.

### go3-pr-nhap
- Loại: lưu đồ (design §2.3, bản sau phản biện) + dải nhỏ ba lối của Hỏi-2.
- Nút: PR còn nháp? → có hồ sơ để xét? (không: ngoài hàng → chặn, in `gh pr ready <n>`) → hồ sơ trên đầu PR đã thông? (không: chặn, nói trạng thái hồ sơ) → dòng thời gian PR có «chuyển về nháp»? (có: chặn — cái giữ của người, in `gh pr ready <n>`; đọc lỗi: chặn, nêu lỗi) → mọi phép xét khác của lối qua (lối theo lời: lời ký; lối theo quyền: dòng dung-quyen) → `--xet`? (có: chỉ báo) → chuyển sẵn sàng ngay trước gộp → gộp.
- Dải Hỏi-2: khuyến nghị «chỉ PR máy mở nháp» (đánh dấu nổi) · «luôn tự chuyển» (người mất cách giữ) · «không bao giờ» (mỗi PR nháp thêm một lượt chạy lại).
- AC liên quan: AC-5, AC-6, AC-7.
