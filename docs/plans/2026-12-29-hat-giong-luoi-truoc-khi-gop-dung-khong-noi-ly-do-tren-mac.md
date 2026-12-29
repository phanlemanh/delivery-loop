# Hạt giống — trên máy Mac, lưới trước khi gộp dừng giữa chừng mà không nói lý do

**Ngày:** 2026-12-29 · **Gốc:** gặp khi chạy bộ kiểm cho hai ô `viec-cho-bao-dung` và `dong-trang-thai-mot-viec` ·
**Trạng thái:** SỔ, không phải ô. Chỉ thành ô khi có neo ngoài (luật 18/09) hoặc chủ kho gọi tên.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

## 1. Người dùng gặp gì

Người chạy lưới trước khi gộp trên máy Mac đặt `LANG=en_US.UTF-8`, với một hồ sơ còn mục cần người đọc, chỉ thấy một dòng
lỗi `unbound variable`. Lưới vẫn thoát mã 1 nên không cho gộp nhầm, nhưng không nói hồ sơ nào thiếu gì, và các phép kiểm phía
sau không chạy. Chưa ai báo gặp ca này.

## 2. Số đo

- Bash 3.2 của macOS, khi `LANG` hay `LC_ALL` là `en_US.UTF-8`, đọc byte đầu của ký tự ngoài ASCII dính liền sau tên biến
  thành một phần của tên biến. `«$_sec»` vì thế thành một biến khác, chưa ai gán. Terminal mặc định đặt `LANG` theo vùng
  của máy; với `vi_VN.UTF-8` và `C` thì không gặp (đã thử).
- Bốn chỗ trong `plugins/acceptance-gate/scripts/pre-merge-check.sh`: ba dòng `«$_sec»` ở đoạn xét hai mục «Known limits»
  và «Ngoài hợp đồng», một dòng `$DIFF_GATED_FIRST…` ở câu nhắc hồ sơ chưa arm.
- Cùng một cây mã, chỉ đổi `LANG` hoặc `LC_ALL`: `RT2` của `tests/plugins/ra-co-ten.test.mjs` và `LV5` của `tests/plugins/lan-v.test.mjs`
  đỏ khi là `en_US.UTF-8`; `RT2` xanh khi là `C`, và cả hai xanh khi không đặt.
- CI chạy trên Linux và xanh, nên không thấy. Vỏ lệnh của app Claude trên máy này không đặt `LANG` nên cũng không thấy.

## 3. Hướng nghĩ (chưa phải quyết)

- Viết `${_sec}` và `${DIFF_GATED_FIRST}` ở bốn chỗ ấy.
- Một phép kiểm đọc mọi script bash của kit, đỏ khi tên biến dính liền một ký tự ngoài ASCII. Phép này bắt cả lớp, không chỉ
  bốn chỗ đã thấy.

Tệp này thuộc vùng T3 của kit. Đi kèm vòng kế chạm vào nó thì rẻ hơn mở riêng một vòng.

## 4. Ngưỡng mở lại

≥1 người dùng kit báo lưới dừng với `unbound variable`, hoặc một vòng khác chạm `pre-merge-check.sh`.

## 5. Giá nếu để nguyên

Người chạy lưới trên máy ấy phải tự đoán lý do bị chặn. Phiên chạy bộ kiểm trên máy ấy thấy ít nhất hai phép đỏ mà vật
không đổi.
