# Hình tại điểm quyết định — xanh-phai-duoc-chung (Cổng Phạm vi)

| Điểm | Đếm | Hình |
|---|---|---|
| Hỏi-1 — bảng điều kiện sống ở dòng run-log hay tệp mới; khối mới trên thẻ | 4 bước nối tiếp (lượt chấm tính → dòng run-log → bên đọc lib → khối thẻ) + 2 nhánh rẽ (có/không dòng bảng; hàng đạt/không đạt) | `bang-dieu-kien.html` |
| Hỏi-4 — máy tự định tuyến mục ngoài hợp đồng mức nặng (#45) | 3 bước nối tiếp (lượt chấm đề xuất → chín vế điều kiện → máy ghi giới hạn) + 2 nhánh rẽ (mức nặng → người / còn lại → máy) | `dinh-tuyen-muc-nang.html` |
| Lát A — ba trạng thái của bên đọc và một khối | 3 bước (read → docTep → danh sách) + 3 nhánh (có · vắng · không đọc được) | `ba-trang-thai.html` |
| Hỏi-2 — gộp bốn cờ rời vào bảng | dưới ngưỡng: 2 lối, 1 bước | — |
| Hỏi-1d, Hỏi-5, Hỏi-6 — hạt giống hay làm kèm | dưới ngưỡng: mỗi câu 2 lối | — |
| Hỏi-3 — hạng, lượt đo dài, đường nền | dưới ngưỡng: con số | — |
| Hỏi-7 — ngoại lệ luật chiều rộng (b) | dưới ngưỡng: 1 bước, 2 lối | — |
| Sổ S1 máy đã quyết (5 dòng) | dưới ngưỡng: mỗi dòng 1 lựa chọn | — |

## Đề bài hình

### bang-dieu-kien — bên viết và bên đọc của bảng điều kiện của PASS (data flow)

- Nút: «lượt chấm tính xong verdict» (chuỗi phán quyết KHÔNG đổi — tô xám, khoá) · «khối dựng bảng (đọc biến đã tính,
  không gán lại)» (mới, tô nổi) · «run-log.jsonl: một dòng kind bang-dieu-kien» · «lib/bang-dieu-kien.cjs (bản chép khuôn
  BANG-DIEU-KIEN, ca so từng ký tự)» · «gate-card.js: hồ sơ đang trình ký?» · «khối Điều kiện của PASS chưa đạt (ngoài hợp
  đồng mức nặng đứng đầu)» · «không có dòng bảng → bốn cờ C2/C3/C6/C7 như cũ» · «dòng hỏng → khối Thẻ không đọc được».
- Cạnh phụ: «s4-args: cờ C6/C7 → args» vào khối dựng bảng; «tác tử tổng hợp» KHÔNG có cạnh tới dòng bảng (ghi chú «không
  qua tay tác tử»).
- Sáu trạng thái liệt ở chú thích: đạt · đỏ · mang sang từ vòng N · không chạy · chạy mà rỗng · không đọc được.
- AC liên quan: AC-5, AC-6, AC-7, AC-8.

### dinh-tuyen-muc-nang — #45 (flowchart)

- Nút: «mục ngoài hợp đồng, máy đề xuất known-limits» · «chín vế hôm nay: verified · PASS · không bypass · enforcement ·
  T2 · không UNCERTAIN · triage · khuôn · đã phân loại» · «vế MỚI: mức nặng?» (tô nổi) · «máy ghi giới hạn (dòng máy + lệnh
  đảo)» · «Cần anh quyết».
- Ghi chú: «4/4 kho bật ngoai_n_tu_dinh_tuyen; đo ở gốc nhánh: không vế nào đọc severity».
- AC liên quan: AC-9.

### ba-trang-thai — lát A (flowchart)

- Nút: «51 chỗ gọi read(p)» · «docTep(p): ENOENT/ENOTDIR → vắng · quá trần (1 MB chữ / 16 MB *.jsonl) hoặc lỗi khác →
  không đọc được · còn lại → có» · «vắng: chuỗi rỗng, không dòng nào (thẻ như cũ)» · «không đọc được: chuỗi rỗng + ghi vào
  danh sách» · «32 chỗ bắt lỗi: nối khối → ghiLoi(mã) / im đúng (bảng rà)» · «MỘT khối Thẻ không đọc được ở cuối thẻ,
  cả hai cổng».
- AC liên quan: AC-1, AC-2, AC-3.
