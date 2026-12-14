# Hạt giống — bộ phát lịch chết giữa hai lần thức thì máy tự thấy

Gốc: `_acceptance/phat-lich-chet-co-nguoi-thay/` — ô park ở Cổng Đáng ngày 2026-12-14 (chủ kho chọn «Theo khuyến nghị»).
Ca thật nằm trong ô: kho `onehub-inventory`, hồ sơ `_acceptance/e2e-main-het-gio/`, đợt studio 12/12 (#138 mục 11).

Đây là SỔ, không phải ô: mở lại khi đạt ngưỡng dưới, hoặc khi chủ kho gọi tên.

## 1. Người dùng gặp gì

Bộ phát lịch của đợt Điều phối chết khi app dọn tiến trình con của phiên giám sát (nén ngữ cảnh). Lệnh đánh thức 30′
(`plugins/dispatch/scripts/danh-thuc.mjs`) không kiểm bộ phát lịch còn sống, nên đơn xin khoá nằm chờ tới khi giám sát
tình cờ chạy `tiep-tuc`. Ca 12/12: 19′ không bộ cấp khoá nào sống, một đơn `s4` chờ ~3′. Nghiệm tạm hôm ấy là một luật
bằng lời trong sổ của giám sát.

## 2. Hướng nghĩ (chưa phải quyết)

Lệnh đánh thức đọc `pidSong` một lần; bộ phát lịch chết mà còn đơn chờ thì dựng lại MỘT lần (đường dựng lại đã có ở
`tiep-tuc`). Ba giả định cần thử ở ô: lệnh đánh thức sống qua cú dọn, dựng lại không đẻ hai bộ phát lịch, lớp này lặp.

## 3. Ngưỡng mở lại

≥1 ca nữa: một sự kiện `chay` của bộ phát lịch không đi kèm `dung` hay lệnh mở đợt, trên sổ sự kiện của bất kỳ đợt nào,
mà có đơn chờ cấp trong khoảng chết.

## 4. Giá nếu để nguyên

Vài phút trên đường găng mỗi lần app dọn tiến trình; luật bằng lời trong sổ giám sát vẫn là nghiệm duy nhất.
