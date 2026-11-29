# Hạt giống — bảng bề mặt lúc cắt lượt: màn nào có từ hai hàng cắm mà chưa có khuôn đứng trước

Gốc: onehub-inventory/_acceptance/khung-luoi-va-ngan-chi-tiet/ — VP10 lát 1, đã ký và gộp; là hàng duy nhất của hàng đợi
khai đích danh tệp hồ sơ căn `src/modules/listings/ui/listing-record-full.tsx`, tệp mà bốn hàng mở sáng 29/11/2026 cùng thêm
giao diện vào. Sổ đợt: `onehub-inventory/.acceptance-runs/dieu-phoi-nen/LUAT.md` (G-2911-39 … G-2911-48), lộ trình
`onehub-inventory/docs/plan/lo-trinh.json` trên nhánh chính `d14549be`.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.
**Cùng họ:** `2026-11-29-hat-giong-khong-co-later-mo-coi.md` (cùng phiên tư vấn, chặng 3) · vòng «Thẻ Cổng Phạm vi nói thật
về thứ tự» (chặng 2 — lưới ở CỔNG; tệp này là lưới ở lúc CẮT, sớm hơn một tầng).

**Trạng thái:** hạt giống (SỔ, chưa là ô). Ghi 29/11/2026 theo kế hoạch ba chặng chủ kho đã duyệt («Duyệt kế hoạch»), chặng
3 «ghi sổ, chưa mở». Món này là CỘNG: chỉ đi khi chủ kho phê đích danh (ADR 0018). Tệp này không mở vòng nào.

## Chỗ đau

Sáng 29/11 bốn hàng tính năng của Inventory (12, 15, 3c, 19b) mở cùng lúc và cả bốn thêm giao diện vào hồ sơ căn — một vùng
lớn trong màn Bảng hàng mà bản đồ khuôn (`design/patterns/`) không có nhóm nào nhận. Không bộ kiểm nào đỏ; chủ kho tự phát hiện
bằng câu hỏi, rồi phải quyết «Chuẩn hoá đi trước» (G-2911-42). Từ 12:42 tới 13:04 là bốn câu về thứ tự và độ đồng nhất của
bề mặt (G-2911-35, 39, 40, 41) và một quyết định (G-2911-42) — 22 phút, ngoài cổng.

Lỗ nằm ở lúc CẮT lộ trình, trước mọi cổng: luật cắt chỉ ĐÒI phụ thuộc theo dữ liệu (luật 2 của khối `CAT-LUOT-SAU-LUAT`,
skill `scope-slice`). `dung_tren` nói được «đứng sau một bề mặt» khi bề mặt ấy có hàng khuôn để đứng sau — như App Shell —
còn hồ sơ căn không có hàng khuôn nào.

| Số đo trên `lo-trinh.json` @ `d14549be` | Giá trị |
|---|---|
| Hàng lộ trình | 70 |
| Hàng có `vung` dưới `src/modules/listings/ui/` | **16 / 70** |
| Hàng có chữ «hồ sơ căn» | **11 / 70** |
| Hàng có `dung_tren` | 65 / 70. Có phụ thuộc theo bề mặt ở nơi có hàng khuôn: 3 hàng đứng sau hàng App Shell `1o` (`1r`, `2a`, `9c`). 8 hàng đứng sau hàng `3` (`3a`–`3f`, `2b`, `9e`) — hàng dựng hồ sơ căn. Hàng `12`, `13` chỉ chờ hàng dữ liệu `10`; `15` chờ `10`, `3b`, `3g` |
| Hàng khuôn cho hồ sơ căn | 0 — hàng `3` đã dựng hồ sơ căn nhưng là hàng tính năng, xong mà không để lại nhóm khuôn; tới G-2911-42 khuôn mới được gán vào VP10 lát 2 |

Hàng đợi của đợt lúc 13:45 ngày 29/11: 23/74 hàng khai vùng dưới `src/modules/listings/ui/`, 19 trong số đó khai cả mô-đun
(`src/modules/listings/ui/**`).

## Điều đã biết trên `678629e5` [đọc mã]

- `plugins/acceptance-gate/scripts/cat-luot.mjs` đã đọc `vung` của từng lượt cắt (hồ sơ `vung-giao-viec-tu-cat-luot`) và có
  cờ «từ ba hàng mà mọi cặp chồng». Cờ ấy so CHỒNG GLOB, không biết tệp nào là giao diện, không đọc bản đồ khuôn — 16 hàng cùng
  `src/modules/listings/ui/**` cho nó cùng một màu với 16 hàng chạm 16 màn khác nhau trong cùng mô-đun.
- `plugins/acceptance-gate/scripts/ban-do-khuon.cjs` đọc `nhan_dien` của các nhóm khuôn; `design-floor-khuon.mjs` đã có phép
  «tệp giao diện ngoài bản đồ» (`ngoai_ban_do`), nhưng chỉ ĐẾM và chỉ chạy trên diff của MỘT hồ sơ ở lúc chấm khuôn.
- Không có chỗ nào ghép hai thứ ấy: «nhiều hàng lộ trình cùng nhắm một tệp giao diện» × «tệp ấy không thuộc nhóm khuôn nào».

## Hình dạng đề xuất

`cat-luot.mjs` (và bước kiểm của skill `scope-slice`) in thêm MỘT bảng chỉ đọc, chỉ ở kho khai bản đồ khuôn:

> **Bề mặt chưa có khuôn:** `<tệp hay thư mục màn>` — `<n>` hàng cắm (`<mã…>`); không nhóm khuôn nào nhận, không hàng khuôn
> nào đứng trước.

Ngưỡng một dòng: từ hai hàng cùng nhắm một bề mặt mà bề mặt ấy (a) ngoài `nhan_dien` mọi nhóm và (b) không hàng nào đứng
trước chúng (`dung_tren`) khai `vung` chạm `design/patterns/`. Cả hai vế neo vào khuôn kit định nghĩa (bản đồ khuôn, trường
`vung`, `dung_tren`), không vào chữ của `bat_khi` — từ vựng ấy là của từng kho. Đi làn cờ (`cảnh báo:`), không đổi mã thoát ở lần đầu —
theo thứ tự chọn nghiệm của luật cân trên mọi kho: bộ đọc khoan dung + cờ vàng trước, đổi mặc định sau.

Giới hạn khai sẵn: bảng chỉ sắc khi `vung` khai ở cấp tệp hay thư mục màn; với `src/modules/listings/ui/**` nó chỉ nói được
«16 hàng cùng một mô-đun giao diện ngoài bản đồ», không tách được màn. Cùng giới hạn với dòng (b) của vòng chặng 2.

## Cân trên mọi kho

- Kho không khai bản đồ khuôn → không bảng, không byte nào đổi.
- Kho có bản đồ khuôn mà mọi tệp giao diện đã thuộc một nhóm → bảng rỗng, im.
- Hành vi cũ có ai dựa: mã thoát và các cờ đang có của `cat-luot.mjs` giữ nguyên; bảng là dòng thêm.

## Ngưỡng mở thành ô

- Lần cắt lại tay 16 hàng còn lại của Inventory theo bề mặt (kế hoạch chặng 1, mục 1.2) bắt được **≥ 1 bề mặt chưa ai nêu
  trước** — tức ngoài hồ sơ căn và bề mặt Liên hệ đã có tên trong kế hoạch; hoặc
- **một kho tiêu thụ thứ hai** gặp cùng ca: từ hai hàng cùng thêm giao diện vào một tệp ngoài bản đồ khuôn mà không bộ kiểm nào
  đỏ trước khi người hỏi.

Đếm ca thứ nhất bằng bảng bề mặt trong PR cắt lại lộ trình của Inventory; ca thứ hai bằng phán quyết của giám sát đợt kho ấy.

**Trace:** nguyên tố 3 (chủ kho không phải hỏi về thứ tự ngoài cổng — 29/11: bốn câu về thứ tự và độ đồng nhất, một quyết định) và nguyên tố 1 (khuôn
của bề mặt chốt trước khi hàng vẽ lên nó). **Người hưởng:** chủ kho của kho tiêu thụ có bản đồ khuôn, và phiên cắt lộ trình.
