# Hạt giống — lệnh tự thông bỏ qua việc khó đảo, nên thẻ mời sai câu ký

**Ngày:** 2026-12-16 · **Gốc:** `_acceptance/release-3-9-0/` — dòng sổ `revisit` S4-r2 (máy đưa hồ sơ về `verified`) và
hai lần chủ kho gõ lệnh ký ngày 16/12 · **Trạng thái:** SỔ, không phải ô. Chỉ thành ô khi có neo ngoài (luật 18/09) hoặc
chủ kho gọi tên.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

## 1. Người dùng gặp gì

Ở Cổng Bằng chứng của mốc 3.9.0, chủ kho bị gọi ba lần thay vì một:

1. Thẻ in câu ký của làn V, đuôi «đi tiếp hay kéo lại: đi tiếp», không có ô «ký hay trả». Chủ kho dán đúng câu ấy. Máy
   không được tự viết chữ ký, nên phải hỏi lại.
2. Chủ kho gõ lại với «ký». Câu thiếu vế «gộp: khi CI xanh», dù kho bật `feature_loop.gop_theo_loi_ky`: thẻ làn V không
   in vế ấy, và máy chép câu của thẻ mà không thêm. Sổ ghi đúng câu người gõ, «chưa gộp».
3. Máy hỏi riêng một câu để được gộp và gắn thẻ.

Lượt 2 và 3 là gọi người ngoài thiết kế. Một phần là lỗi phiên chép câu, nhưng gốc nằm ở bước trước.

## 2. Vì sao

`plugins/acceptance-gate/scripts/khong-can-nguoi.mjs --write` xét sáu điều kiện xanh-sạch và đưa hồ sơ sang
`machine-cleared`. Nó không có điều kiện nào về khó đảo: không đọc `can_cu.kho_dao` của sổ, không nhận ra hồ sơ mốc (gắn
thẻ, đưa tới kho tiêu thụ). Điều kiện «không chạm KHÓ-ĐẢO» chỉ sống ở lời của SKILL feature-loop. Phiên phải tự nhớ, tự
đưa hồ sơ về `verified`, rồi ghi sổ. Sau đó thẻ vẫn dựng theo `veto_state: mo` và in câu làn V.

Sổ S1 của release-3-9-0 không có dòng nào mang `"kho_dao":true`, dù cắt mốc là khó đảo theo định nghĩa của chính kit.
Bên viết cũng không ghi.

## 3. Hướng nghĩ (chưa phải quyết)

Biến bất biến từ đầu người sang vật máy giữ:

- `khong-can-nguoi.mjs` thoát 2 («còn cần người») khi sổ có một dòng `kho_dao: true` còn hiệu lực, hoặc khi hồ sơ là hồ
  sơ mốc.
- Thẻ in ô «ký hay trả» và vế lời gộp cho mọi hồ sơ chưa `machine-cleared`, kể cả khi `veto_state: mo`.

Cần đếm trước: bao nhiêu hồ sơ đã `machine-cleared` mà sổ có `kho_dao: true`.

## 4. Ngưỡng mở lại

≥1 hồ sơ nữa được lệnh tự thông đưa sang `machine-cleared` mà việc của nó khó đảo, hoặc ≥1 Cổng Bằng chứng nữa phải gõ
lại câu ký vì thẻ làn V thiếu ô ký hay vế gộp.

## 5. Giá nếu để nguyên

Mỗi mốc ≈ hai lượt gọi người ngoài thiết kế. Nếu phiên quên đưa về `verified`, mốc được gắn thẻ và đưa tới kho tiêu thụ
mà không có chữ ký người, trái luật «khó đảo LUÔN là câu hỏi cho người».
