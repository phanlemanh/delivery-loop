# Lượt PASS cũ có hàng không đạt — bốn kho (đo 29/11/2026)

Số gốc để chủ kho quyết lát B bước 2 (đảo mặc định: hàng lạ hay hàng vắng ra «chờ người»). Mỗi hàng đếm số **hồ sơ** mà
báo cáo bằng chứng hiện hành mang `verdict: PASS` ở ref đã ghi, và trong đó bao nhiêu hồ sơ có ít nhất một hàng của bảng
điều kiện không phải «đạt» — dựng lại từ vật hồ sơ cũ còn đọc được. Chỉ số đếm; không tên hồ sơ nào (Quỹ hàng là kho
riêng tư).

| Kho | Ref | Hồ sơ có báo cáo PASS | Có ≥ 1 hàng không đạt | «Chưa đạt» trừ ngoài hợp đồng vừa/thấp và C6/C7 | mục trong hợp đồng còn mở (vừa/thấp) | mục ngoài hợp đồng mức nặng | mục ngoài hợp đồng vừa/thấp | mục chưa qua phản bác | eval mang sang từ lượt trước | eval khai không chạy | eval chạy mà rỗng (C6/C7) | đối chứng trên code cũ không đo |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| kit | `ce86ecd7` | 254 | 254 (100 %) | 148 (58 %) | 51 | 94 | 218 | 38 | 65 | 1 | 244 | 15 |
| Inventory | `b590fea9` | 90 | 89 (99 %) | 46 (51 %) | 8 | 19 | 83 | 24 | 44 | 0 | 52 | 2 |
| crm | `074c10a18` | 373 | 360 (97 %) | 199 (53 %) | 42 | 104 | 352 | 75 | 114 | 52 | 113 | 13 |
| Quỹ hàng | `f7218b5f` | 173 | 169 (98 %) | 99 (57 %) | 17 | 34 | 159 | 66 | 69 | 4 | 19 | 12 |

**Đọc bảng:**

- Nếu bước 2 đổi mặc định theo đúng bảng này, gần như **mọi** lượt PASS cũ (97–100 %) sẽ ra «chờ người». Hai loại hàng phủ
  gần hết: mục ngoài hợp đồng mức vừa/thấp còn mở (218/254 ở kho kit) và eval có cờ C6/C7 (244/254 ở kho kit — phần lớn là
  mục `paths` trỏ tệp đã dời). Trừ hai loại ấy và nhóm «đã khai», vẫn còn 51–58 % lượt PASS có hàng thuộc nhóm «chưa đạt»
  (mục trong hợp đồng còn mở, mục ngoài hợp đồng mức nặng, mục chưa qua phản bác, đối chứng không đo).
- Mục ngoài hợp đồng **mức nặng** nằm trong 94/254 (kit), 19/90 (Inventory), 104/373 (crm), 34/173 (Quỹ hàng) lượt PASS —
  đó là số lượt mà #45 nói tới.
- Bước 2 vì thế cần chọn **tập hàng được phép** chứ không phải «mọi hàng đạt»; con số dưới là căn cứ cho lựa chọn ấy.

**Giới hạn của phép đo (khai, không giấu):**

- Mỗi hồ sơ chỉ còn báo cáo của lượt chấm **cuối**; lượt PASS ở các vòng trước bị ghi đè nên không đếm được.
- Hồ sơ cũ không ghi làn tìm lỗi nào đã chạy và có `reviewSkillPath` hay không → hàng «bước tìm lỗi» và «quy trình soát của
  kho» **không đo được từ hồ sơ cũ** (không có cột). Kho kit chưa từng truyền `reviewSkillPath`, nên mọi thẻ của kho kit sẽ
  có dòng xám «quy trình soát của kho: không chạy».
- Cờ C7 (tệp lệnh tự tính điểm rẽ) đọc tệp lệnh ở cây làm việc hiện tại của kho, không ở ref; cờ C6 đọc danh sách tệp ở ref.
- «Mục ngoài hợp đồng» đọc khuôn OOC-ITEM-TEMPLATE; hồ sơ viết khác khuôn không đếm được mục nào (đếm thiếu, không thừa).
- «Eval chạy mà rỗng» ở đây là cờ C6/C7 tính lại trên hồ sơ cũ; bảng thật của lượt chấm chỉ có từ mốc mang vòng này.

**Chạy lại** (chỉ đọc; số không trôi vì đọc ở ref cố định):

```
node _acceptance/xanh-phai-duoc-chung/do/pass-cu.mjs --kho "kit=<kho kit>@ce86ecd7" --kho "Inventory=<kho>@b590fea9" --kho "crm=<kho>@074c10a18" --kho "Quỹ hàng=<kho>@f7218b5f"
```
