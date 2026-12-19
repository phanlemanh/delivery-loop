# Hạt giống — lệnh chờ bọc lại trong `bash -c` bị chẩn đoán báo «giăng lại»

**Ngày:** 2026-12-19 · **Gốc:** `_acceptance/va-dieu-phoi-sau-dot-nen/` — hồ sơ dựng bên đọc «lệnh chờ khoá còn sống»
(`lenhChoSong` của `tiep-tuc.mjs`, #53) · **Trạng thái:** SỔ, không phải ô. Bản sửa nhỏ đi cùng tệp này (dưới).
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

## 1. Người dùng gặp gì

Đợt `dieu-phoi-studio` của onehub-inventory, 19/12 khoảng 04:0xZ: dãy U đang chờ khoá đúng cách, nhưng chẩn đoán báo dãy
mất nhịp và giám sát được mời nhắn «giăng lại lệnh chờ». Trước đó đã gặp ở dãy L và A. Thợ làm theo thì ghi đơn mới chồng
lên đơn đang chờ — một lượt gọi oan, và có nguy cơ mất cờ của đơn cũ (cùng hậu quả với Ngoài-1 của hạt giống
`2026-12-09-hat-giong-may-cham-phu-khi-hong-va-khi-ap-ket-qua`).

## 2. Vì sao

`xin` in lệnh chờ `until jq -e '.phien=="U"' '<đợt>/khoa/<tn>/chu.json' …; do sleep 15; done`. Thợ bọc nó trong
`giu-nhip.mjs -- bash -c '…'` theo cách thường; vì cả lệnh đã nằm trong nháy đơn, thợ viết lại bộ lọc bằng nháy kép
đã thoát: `".phien==\"U\""`. jq vẫn chờ đúng. Nhưng dòng lệnh của tiến trình bash (cái `ps` thấy) mang `.phien==\"U\"`,
còn `lenhChoSong` tìm chuỗi con `.phien=="U"` nguyên văn — nên «không có lệnh chờ sống».

Cùng LỚP với Ngoài-1 của hạt giống 09/12: bên đọc nhận ra lệnh chờ bằng chữ trên dòng lệnh, nên mỗi cách viết khác của
cùng một lệnh là một ca trượt. Đây là hình dạng thứ hai.

## 3. Đã làm (cùng tệp này)

- `lenhChoSong` bỏ `\` khỏi dòng lệnh trước khi so. Không đổi lệnh chờ `xin` in (ca KN-5 ghim nó từng byte).
- Ca VD-2b (`tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`): lệnh chờ thật từ `xin`, bọc như ca thật, chạy bằng
  bash; ca kiểm bảng tiến trình mang đúng dạng đã thoát, rồi chẩn đoán phải báo `khong`. Commit ca đứng trước commit vật
  (đỏ trong lịch sử). Đối chứng dương: VD-2 (lệnh nguyên văn). Chiều im: bộ lọc của dãy `P10` (đã thoát hay không) không
  tính là lệnh chờ của `P1`.

## 4. Đã gạt

- **`xin` in sẵn dòng chờ đã bọc `giu-nhip`.** Lệnh chờ là vòng `sleep`, không giữ khoá nào để chạm nhịp; bọc nó là thói
  quen của thợ, không phải luật. In thêm một dòng nữa thì thợ vẫn có thể viết lại theo cách khác.

## 5. Ngưỡng mở lại (sửa đúng tầng)

Nghiệm đúng tầng là bên đọc không đọc CHỮ của lệnh: lệnh chờ tự ghi một dấu sống (tệp mang pid) mà chẩn đoán đọc. Mở khi
có **≥1 hình dạng thứ ba** của lớp này ở đợt thật (một cách viết lệnh chờ nữa mà `lenhChoSong` trượt), hoặc khi Ngoài-1
của hạt giống 09/12 đạt ngưỡng của nó.
