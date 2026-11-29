# Hạt giống — ghi chú phát hành nói rộng hơn thước: thẻ hồ sơ ĐÃ KÝ có đổi ở mốc 3.3.0

Gốc: onehub-inventory/_acceptance/english-query-words/ (hồ sơ đã ký 23/11, cây `7e620f0b`) — thẻ Cổng Bằng chứng của nó
đổi khi dựng bằng kit `v3.3.0`. Ca do vòng nâng kit `nang-kit-3-3-0` của Inventory tìm ra ở Cổng Phạm vi 30/11 (câu Hỏi-9
của vòng ấy; hồ sơ vòng chưa lên nhánh chính lúc ghi tệp này).
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.
**Cùng họ:** issue #49 (ô PASS mang sang được đếm) · tiêu chí AC-9 của `_acceptance/va-loi-dot-nen/` · tiêu chí AC-10,
AC-11 của `_acceptance/xanh-phai-duoc-chung/` · luật «sửa kit vì sự cố của MỘT kho phải cân trên MỌI kho» của `CLAUDE.md`.

**Trạng thái:** hạt giống (SỔ, chưa là ô). Ghi 30/11/2026 theo lời chủ kho ở phiên giữ đợt: «Ghi hạt giống». Tệp này
không mở vòng nào và không sửa ghi chú phát hành.

## Chỗ đau

Mục 3.3.0 của `CHANGELOG.md`, phần «Kho tiêu thụ làm gì khi nhận», viết:

> hồ sơ ĐÃ KÝ giữ thẻ như cũ từng byte — các khoá mới vắng ở mọi hồ sơ `signed-off`/`machine-cleared` (tiêu chí AC-9 của
> vòng vá, AC-10 của vòng gốc)

và xếp việc «số phép đạt trên thẻ có thể TĂNG» vào riêng nhóm «hồ sơ đang GIỮA VÒNG».

Câu ấy rộng hơn chính hai tiêu chí nó dẫn:

- AC-9 của vòng vá chỉ đòi ba khoá của C3, C6, C7 vắng ở hồ sơ đã ký, và nói thẳng «khoá mang sang của C2 chỉ có ở hồ sơ
  mà báo cáo có hàng mang sang» — tức hồ sơ đã ký CÓ hàng mang sang thì thẻ được phép mang khoá ấy.
- AC-10 của vòng gốc chỉ đòi ba khoá `bang_dieu_kien`, `bi_thay`, `khong_doc` vắng ở hồ sơ đã ký của KHO KIT.
- Bộ đọc ô mang sang (AC-11 của vòng gốc, #49) không xét trạng thái hồ sơ.

Hệ quả ở một kho tiêu thụ, đo 30/11: dựng `gate-card.js --gate 2 --extract` cho `english-query-words` bằng kit `v3.1.1`
rồi `v3.3.0` trên cùng cây — hai bản khác nhau đúng một chỗ, bản 3.3.0 thêm khoá `mang_sang` với 12 eval (E2, E4–E9, E11,
E13–E16). Vòng nâng kit của Inventory báo phần chữ của thẻ vì thế đổi từ «5/17 · 12 CHƯA đạt» sang «17/17 đều đạt», thêm
một dòng «12 eval mang kết quả từ lượt trước» (phần chữ này phiên ghi tệp chưa tự dựng).

Chiều đổi là ĐÚNG — thẻ cũ đếm thiếu ô mang sang — và phán quyết không đổi. Chỗ sai là LỜI: kho đọc ghi chú phát hành
được bảo rằng chữ trên hồ sơ đã ký không đổi, rồi thấy nó đổi trên một hồ sơ chủ kho đã ký.

## Vì sao thước của kit không bắt

Phép đo «hồ sơ đã ký» của cả hai vòng quét hồ sơ của CHÍNH kho kit, và đo sự vắng mặt của một danh sách khoá đóng. Câu
trong ghi chú phát hành thì nói về mọi kho và về «từng byte». Không phép đo nào đứng giữa câu ấy và hồ sơ đã ký của một
kho tiêu thụ. Đây là lớp «một trí tưởng tượng viết cả VẬT lẫn THƯỚC lẫn LỜI»: thước hẹp đúng, lời viết rộng ra.

## Số chưa có

- Bao nhiêu hồ sơ đã ký ở bốn kho đổi thẻ dưới `v3.3.0`. Số nền của #49 (333 ô mang sang, bộ đọc cũ nhận 46) đếm Ô, không
  đếm hồ sơ, và không tách theo trạng thái.
- Ở Inventory: vòng nâng kit báo đúng MỘT hồ sơ đã ký đổi thẻ; phiên ghi tệp chưa đếm lại.

## Hướng (chưa quyết, không mở vòng)

1. **Sửa lời** — ghi chú phát hành kế (và bản phát hành GitHub của 3.3.0 nếu chủ kho bảo) nói đúng phạm vi: «ba nhóm khoá
   mới vắng ở hồ sơ đã ký; dòng đếm phép đạt có thể tăng ở MỌI hồ sơ có ô mang sang ghi theo dạng cũ, kể cả đã ký».
2. **Răng cho lời** — câu «từng byte» trong ghi chú phát hành chỉ được viết khi có một phép so trước→sau trên hồ sơ đã ký
   của ít nhất một kho tiêu thụ ở ref cố định, in số hồ sơ đã so và số hồ sơ lệch. Đây là CỘNG: chỉ đi khi chủ kho phê
   đích danh (ADR 0018).

Ngưỡng của luật 26/09 («≥1 mốc đổi hành vi làm một kho đổi PHÁN QUYẾT mà vật của kho không đổi») CHƯA chạm: ở đây đổi chữ
trên thẻ, không đổi phán quyết. Ca này là một lần đếm cho lớp nhẹ hơn: «thẻ của hồ sơ đã ký đổi chữ mà ghi chú nói không».

## Lệnh tái hiện (chạy 30/11, Node 24)

```bash
git -C <kho kit> archive v3.1.1 plugins/acceptance-gate | tar -x -C <tạm>/kit311
git -C <kho kit> archive v3.3.0 plugins/acceptance-gate | tar -x -C <tạm>/kit330
git -C <onehub-inventory> archive 7e620f0b _acceptance/english-query-words _acceptance/config.yaml | tar -x -C <tạm>/inv
node <tạm>/kit311/plugins/acceptance-gate/scripts/gate-card.js --root <tạm>/inv --slug english-query-words --gate 2 --extract
node <tạm>/kit330/plugins/acceptance-gate/scripts/gate-card.js --root <tạm>/inv --slug english-query-words --gate 2 --extract
```

So hai JSON: khác đúng khoá `mang_sang` (vắng ở 3.1.1; `{"n":12,…}` ở 3.3.0).
