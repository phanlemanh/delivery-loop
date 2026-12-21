# Hạt giống — luật lượt chấm của dãy khớp với lối máy tự định tuyến mục ngoài hợp đồng

Gốc: `_acceptance/luat-mau-luot-cham-cua-day/` — mục Ngoài-1 của `review-findings.md` (lượt chấm 3, mức vừa). Máy đề
xuất «ghi Known limits» và đã tự định tuyến như thế; chủ kho chọn lại «mở hợp đồng mới» trong phiên của vòng, ngày
21/12/2026, sau khi PR 161 đã gộp.

Đây là SỔ, không phải ô: mở lại khi đạt ngưỡng ở mục 5, hoặc khi chủ kho gọi tên.

## 1. Người dùng gặp gì

Ở kho bật `feature_loop.ngoai_n_tu_dinh_tuyen`, một hồ sơ T2 đạt sạch thì máy tự ghi «Known limits» cho các mục ngoài
hợp đồng do chính máy đề xuất, rồi hồ sơ qua Cổng Bằng chứng mà không cần chữ ký. Bản luật đợt mới (mục «Lượt chấm của
dãy») lại dặn dãy và giám sát chờ «cho tới khi chủ kho định tuyến từng mục trên thẻ». Giám sát đọc đúng chữ thì sẽ đứng
chờ chủ kho ở một chỗ không có cổng, tức thêm một lượt gọi người mà câu trả lời hợp lý duy nhất là «ừ».

Chính vòng `luat-mau-luot-cham-cua-day` là ví dụ: máy định tuyến 11 mục và hồ sơ sang `machine-cleared` không chờ ai.

## 2. Chỗ hai luật lệch nhau

- Khuôn luật đợt (`plugins/dispatch/scripts/mau/LUAT.md`, khối `LUAT-LUOT-CHAM`):
  - Điều 2: không sửa, không xin lượt mới «cho tới khi chủ kho định tuyến từng mục trên thẻ Cổng Bằng chứng».
  - Điều 3: đề xuất «ghi Known limits» thì «lên thẻ nguyên văn».
- Sách vòng (`plugins/feature-loop/skills/feature-loop/SKILL.md`, khối `DINH-TUYEN-MAY`): máy ghi định tuyến cho mục
  máy đề xuất `known-limits` hoặc `wont-fix`; người đảo một mục bằng lệnh ký ở khoá `dao` của dòng sổ máy.
- Điều 3 chỉ nhắc «ghi Known limits». Đề xuất `wont-fix` («chấp nhận, không sửa») cũng là một giới hạn được chấp nhận,
  nhưng chữ hiện tại không che nó.
- Không phép đo nào thấy chỗ lệch này: hội đồng AC-8 chỉ đọc tệp luật đợt, còn AC-4 chỉ so với dòng dạy ba câu trả lời
  của thẻ.

## 3. Hướng nghĩ (chưa phải quyết)

- **Sửa chữ điều 2 và điều 3** cho «chờ định tuyến» bao cả định tuyến của máy ở kho bật khoá: mục máy đã định tuyến thì
  không chờ ai; mục máy chưa định tuyến (đề xuất `new-contract`, T3, UNCERTAIN) vẫn chờ chủ kho. Điều 3 nêu thêm
  `wont-fix`. Đây là đổi chữ một khuôn giao đi — đổi hành vi của mọi đợt mở sau mốc, nên vẫn đi Cổng Phạm vi.
- **Răng**: một ca đọc hai khối cùng lúc — khuôn luật và `DINH-TUYEN-MAY` — để chữ hai bên không trôi khỏi nhau, cùng
  khuôn với khối `CHAY-THU-KHONG-CHAM` đang được AC-2 giữ một nguồn.
- Lối rẻ hơn, nếu chưa có kho vấp: để nguyên chữ, thêm một dòng vào sách hướng dẫn của gói nói rằng kho bật tự định
  tuyến thì định tuyến của máy tính là đã định tuyến.

## 4. Neo

Vòng mở từ hạt giống này cần một hồ sơ để trỏ dòng `Gốc:`; hồ sơ `luat-mau-luot-cham-cua-day` (Ngoài-1) là neo hiện có.

## 5. Ngưỡng mở lại

Trong một đợt mở sau mốc phát hành mang luật mẫu ba điều, ở một kho bật `feature_loop.ngoai_n_tu_dinh_tuyen`: từ một
lần trở lên giám sát hoặc dãy hỏi chủ kho định tuyến một mục mà dòng sổ máy (`may: dinh-tuyen-ngoai-n`) đã định tuyến
rồi — đếm trong `decisions.jsonl` của hồ sơ và tin `can-nguoi` của đợt.

## 6. Giá nếu để nguyên

Mỗi lần gặp: một lượt gọi người thừa ở một hồ sơ đã qua máy, và quãng chờ của nó; không phán quyết nào sai, không mất
dữ liệu.
