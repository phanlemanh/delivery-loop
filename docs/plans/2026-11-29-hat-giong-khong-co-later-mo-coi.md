# Hạt giống — không có «Later» mồ côi: mỗi lát để sau trỏ tới một chỗ đứng

Gốc: onehub-inventory/_acceptance/chuan-hoa-he-design/ (VP11 lát 1, đã ký, PR #136) và
onehub-inventory/_acceptance/khung-luoi-va-ngan-chi-tiet/ (VP10 lát 1, đã ký) — hai hợp đồng có mục «Later» nêu tên lát
sau. Sổ đợt: `onehub-inventory/.acceptance-runs/dieu-phoi-nen/LUAT.md` G-2911-41, G-2911-42, G-2911-46; lộ trình
`onehub-inventory/docs/plan/lo-trinh.json` trên nhánh chính `d14549be`.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.
**Cùng họ:** `2026-11-29-hat-giong-bang-be-mat-luc-cat-luot.md` (cùng phiên tư vấn, chặng 3) · luật «ô chỉ mở khi có neo
ngoài» của `CLAUDE.md` — tệp này KHÔNG đổi luật ấy: «Later» trỏ tới dòng lộ trình của KHO TIÊU THỤ, không mở ô ở kit.

**Trạng thái:** hạt giống (SỔ, chưa là ô). Ghi 29/11/2026 theo kế hoạch ba chặng chủ kho đã duyệt («Duyệt kế hoạch»), chặng
3 «ghi sổ, chưa mở». Món này là CỘNG: chỉ đi khi chủ kho phê đích danh (ADR 0018). Tệp này không mở vòng nào.

## Chỗ đau

Hai hợp đồng đã ký nêu tên bốn lát chuẩn hoá để sau:

| Hợp đồng đã ký | Mục «Later» nêu | Dòng lộ trình |
|---|---|---|
| `khung-luoi-va-ngan-chi-tiet` (VP10 lát 1) | lát 2 `khung-luoi-va-ngan-chi-tiet-2` · VP12 «máy giữ nút» | 0 |
| `chuan-hoa-he-design` (VP11 lát 1) | lát 2 `chuan-hoa-he-design-2` · lát 3 `chuan-hoa-he-design-3` | 0 |

Đếm trên `lo-trinh.json` @ `d14549be`: **0 / 70** dòng nhắc một trong bốn slug hay mã VP12. Bốn lát không có trong hàng đợi của
đợt cho tới G-2911-42 (29/11 13:04). Thứ tự của chúng chỉ còn trong sổ luật của giám sát — mục G-2811-15, khoảng dòng 3 100 của sổ hơn 4 500 dòng — và rơi khỏi trí
nhớ của phiên giám sát sau lần nén: sáng 29/11 bốn hàng tính năng mở trước, các lát chuẩn hoá thành «một dòng nợ PR lộ trình»
(G-2911-41, chính giám sát ghi là lỗi của mình). Hệ quả: bốn hàng vẽ lên một bề mặt chưa có khuôn (xem hạt giống cùng họ).

Lỗ ở tầng kit: «Later» là chữ tự do trong hợp đồng; Cổng Bằng chứng ký được hàng mẹ mà không máy nào hỏi «lát sau ấy đứng ở
đâu?». Luật tay hiện có ở Inventory: G-2911-46 mục (3) — giám sát tự đưa mỗi «Later» vào hàng đợi ngay lượt gộp. Đó là
dặn-bằng-lời, hiến pháp cấm dùng làm nghiệm.

## Hình dạng đề xuất

Mỗi mục «Later» (và mỗi lát nêu tên ở mục ngoài-phạm-vi) của hợp đồng mang đúng MỘT trong ba con trỏ:

1. một dòng lộ trình của kho (`ma` hay `slug` có trong tệp lộ trình);
2. một mục chờ điều kiện — mục cấp tệp `chan_troi` của lộ trình, có `ly_do` và `mo_lai_khi`;
3. «đã bỏ», kèm một dòng lý do.

Thiếu con trỏ → thẻ Cổng Bằng chứng của hàng mẹ in dòng đỏ «Later chưa có chỗ đứng: `<tên lát>`», ở khối đã có, không thêm lượt
gọi người. Lối ra một chạm cho người ký: «ghi vào lộ trình» (máy soạn dòng) hoặc «đã bỏ».

## Cân trên mọi kho

- Kho không khai tệp lộ trình → không có dòng lộ trình lẫn `chan_troi`, nên chỉ còn con trỏ (3) «đã bỏ»; thiếu nó thì thẻ
  cờ vàng, không đỏ — kho chưa có lộ trình không bị chặn vì một chỗ đứng nó không có.
- Hợp đồng không có mục «Later» → không đổi một byte.
- Hồ sơ đã ký trước mốc cài → đường đọc-cũ: cờ vàng, không đỏ ngược (luật đổi schema artifact).

## Ngưỡng mở thành ô

Thêm **≥ 1 «Later» rơi** ở bất kỳ kho tiêu thụ nào sau 29/11/2026: một lát có tên trong mục «Later» của hợp đồng đã ký mà khi
hàng mẹ gộp không có dòng lộ trình, không có trong hàng đợi, và không ai ghi «đã bỏ». Đếm bằng cách đối chiếu mục «Later» của
các hồ sơ `signed-off` với tệp lộ trình của kho ở commit gộp.

Số nền: ≥ 4 (bốn lát trên, Inventory, 29/11). Mục tiêu theo kế hoạch: 0 sau khi Inventory cắt lại lộ trình (chặng 1, mục 1.2).

**Trace:** nguyên tố 1 (thứ tự đã chốt ở cổng không được mất sau chữ ký) và nguyên tố 2 (thẻ «ĐẠT» không giấu việc còn lại).
**Người hưởng:** chủ kho của kho tiêu thụ, và phiên giám sát kế nhiệm — thừa hưởng lát còn lại từ vật, không từ trí nhớ.
