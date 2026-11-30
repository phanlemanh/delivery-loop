# Hạt giống — lát C: phần máy đọc của báo cáo bằng chứng do mã dựng

Gốc: `_acceptance/xanh-phai-duoc-chung/contract.md` (Out of scope, dòng lát C) · bản truy nguyên
`migration/truy-nguyen-goc-re-tu-issue.md` §2 G3 và §5 (nhánh `chuyen-nha`).

## Người dùng gặp gì

Bước tổng hợp của lượt chấm giao một tác tử «điền khuôn từ JSON đã tính sẵn»
(`plugins/feature-loop/workflows/acceptance-verify.js`, `label: 'synthesize:report'`). Mỗi sự cố thêm một chốt máy sửa lại
đúng một trường sau khi tác tử viết (trường của người, khung mang sang, xuất xứ, mục ngoài hợp đồng, dòng `verifier:`, ô
mang sang, mục trong hợp đồng) — bảy lần cùng một khe.

## Hướng

Phần máy đọc của `evidence-report.md` (đầu tệp, bảng eval, khối từng eval, mục mang sang, mục trong và ngoài hợp đồng) do
MÃ dựng từ dữ liệu lượt chấm — nguồn là bảng điều kiện của lát B; tác tử chỉ viết đoạn văn cho người đọc. Thước: số trường
máy đọc do tác tử viết = 0, và một ca khứ hồi viết–đọc cho cả báo cáo. Báo cáo cũ vẫn đọc được. CỘNG — cần lời phê.

## Ngưỡng mở ô

Sau lát B bước 2 (hoặc khi chủ kho gọi tên), và khi có ≥ 1 sự cố mới cùng khe «tác tử viết sai một trường máy đọc» sau mốc
mang bảng điều kiện.
