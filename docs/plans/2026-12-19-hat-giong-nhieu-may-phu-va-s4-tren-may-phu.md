# Hạt giống — nhiều máy phụ, và phần nặng của lượt chấm trên máy phụ

Gốc: `_acceptance/ky-den-gop/` — hồ sơ đặt chủ máy cho quãng ký → gộp; ở đợt `dieu-phoi-studio` của onehub-inventory
(18–19/12/2026) quãng ấy đứng chờ khoá `s4` của máy chính trong khi máy phụ có sẵn.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô. Chủ kho hỏi «Sao không chấm nguyên bộ cho 2 máy mini?» rồi giao «Soạn đề xuất sửa kit, làm cả
hai». Bản làm đi kèm tệp này trong cùng PR, chờ chủ kho duyệt — CỘNG: khoá `may_phu` nhận danh sách, khoá con `loai`,
ba tên khe mới, cờ `--xuat-xu` của `may-phu.mjs`, khoá `mayPhuS4` của args lượt chấm và trường `may_chay` của run-log.

## 1. Số đo

- Máy: Mac Studio là máy chính. Mac mini M6 (`ssh mini`) là máy phụ duy nhất được khai. Mac mini M6-01 (`ssh m6-01`)
  chỉ dùng tay — `may_phu` nhận đúng một object nên không khai được máy thứ hai.
- Mọi lượt S4 xếp hàng ở Studio dưới khoá `s4`, mỗi lượt 30–50 phút chạy trọn `make e2e`. Lúc soạn có 4 lượt chờ
  (CM-5, DT-7, 18d, NT-C2).
- Cửa sổ 18/12 00:42Z → 19/12 01:00Z: mini bận việc ưu tiên 1–2 tổng 11,0 giờ/ngày; **0** lượt e2e của S4 chạy trên mini
  (luật cũ: `s4` chỉ ở máy chính); 3 lần chờ khoá quá 30 phút, lâu nhất 77 phút.
- Hạt giống `2026-12-08-hat-giong-may-cham-phu` §3 đã gạt «phần chạy-máy của S4 trên máy phụ» với ngưỡng mở lại «sổ
  đo cho thấy khe `s4` của máy chính vẫn là nút thắt». Ba lần chờ quá 30 phút trong một ngày trong khi một máy phụ
  rảnh 13 giờ là ngưỡng ấy.
- Hạt giống `2026-12-14-hat-giong-do-cho-ton-cua-lan-va-ba-khe-may-phu` mục C: «một máy phụ thứ hai vào cụm» mở lại
  việc mở rộng `may_phu`; chủ kho quyết 14/12 hướng là mở rộng `may_phu`, không dựng cụm riêng.
- **Phần dời sang máy phụ là phần lớn của lượt chấm.** Đo trên 109 lượt S4 của onehub-inventory có `usage-report.md`
  sửa từ 08/12 tới 19/12 (cột giây của tác tử `machine:` từng lệnh): ba lệnh suite (`make check`, `npm run build`,
  `DATABASE_URL= make e2e`) chiếm **86,8 %** tổng thời gian của các lượt (3 314 trên 3 816 phút); trên 104 lượt có chạy
  suite, trung vị **91,8 %** — 33,2 trên 36,9 phút. Ba lệnh ấy **không cần lane DB**: `make e2e` chạy với
  `DATABASE_URL` trống như CI. Lệnh dùng lane DB đều là lệnh eval (82 trong 109 lượt có ít nhất một), và lệnh eval ở
  lại máy chính.

## 2. Hình dạng

**(b) Nhiều máy phụ.**
- `may_phu` nhận object như cũ HOẶC danh sách 1–4 object cùng khoá, cộng `loai` tuỳ chọn. Máy thứ i giữ khe
  `phu`, `phu-2`, `phu-3`, `phu-4` (`CAC_KHE_PHU` ở `cau-hinh.mjs`, `lich.mjs` xuất lại — một nguồn cho bộ kiểm cấu hình, bộ phát lịch, hook, `tho`).
  `ten` phải khác nhau (khoá máy đặt theo tên).
- Bộ phát lịch cấp đơn vào khe phụ rảnh đầu tiên nhận loại ấy; mỗi khe giữ khoá máy của máy nó và nhả riêng. Chủ khoá
  của mọi khe phụ mang `khe: "phu"` (LOẠI khe) để sổ đo phân máy chính / máy phụ như trước; tên khoá ở `tai_nguyen` của
  sự kiện. Máy chết đánh dấu riêng: `may-phu.json` cho khe `phu` (đường cũ), `may-<khe>.json` cho khe khác.
- `xin` in lệnh chờ đủ các khe phụ nhận loại đơn; `nha`/`rut` tìm đúng khe dãy đang giữ; hook nhận lệnh bọc ở mọi khe.
- Soát máy phụ lúc mở đợt: một mục mỗi máy (`may-<khe>` ở chẩn đoán, một cảnh báo mỗi máy thiếu ở thẻ khởi tạo).

**(a) Phần nặng của lượt chấm trên máy phụ.**
- `loai` của một máy có `s4` (bật theo lựa chọn) → đơn chấm có thể vào khe phụ ấy (không khi giảm tải). Khoá `s4` của
  máy chính để trống, nên Studio chấm được lượt thứ hai cùng lúc.
- Lượt chấm KHÔNG dời đi: phiên của dãy trên máy chính vẫn chạy `s4-args` và Workflow chấm (tác tử, giám khảo, soi giao
  diện). Hook cho phép hai lời gọi ấy khi dãy giữ khe phụ mang đơn `s4`.
- Chỉ phần nặng đi máy phụ, và do KIT tự bọc: `tho --json` báo `khe_s4 {khe, may, may_phu_mjs}` (đường `may-phu.mjs` của
  gói ĐÃ CÀI, đọc từ `loi/PHIEN-BAN.json`, vì bản lõi không có trên máy phụ) → `s4-args` sinh `args.mayPhuS4 = {boc,
  may, khe}` → `acceptance-verify.js` bọc bộ suite và lệnh chạy-riêng (vốn đã tuần tự) thành
  `cd <kho> || exit 97 && node '<gói>/may-phu.mjs' --xuat-xu -- sh -c '<lệnh>'`. Chuỗi `cmd` — khoá dedupe, mang sang,
  run_id — không đổi. Lệnh eval song song ở lại máy chính.
- Xuất xứ do VẬT ghi: `--xuat-xu` in dòng stderr cuối `may-phu-xuat-xu: <máy> <khe>` (`chinh` khi chạy ở máy chính);
  lượt chấm đọc nó vào `may_chay` của dòng run-log SUITE-/eval chạy-riêng; vắng dòng → `{khong_ro: true}`, không đoán.
- Lượt `s4` trên máy phụ không áp `_acceptance/` của máy phụ về — run-log và báo cáo do lượt chấm ở máy chính viết;
  tạo phẩm `.acceptance-runs/<slug>/` vẫn về.
- Máy phụ hỏng giữa lượt: đánh dấu chết, nhả khe, xếp lại đơn `khong_phu`, lệnh bọc chờ khoá `s4` của máy chính rồi chạy
  bộ suite ở đây. Lượt chấm không phải chạy lại: cùng args, cùng lệnh, chỉ khác máy, và `may_chay` nói máy nào.
- Vắng `mayPhuS4` (đợt không khai, máy không nhận `s4`, ngoài đợt) → lời gọi tác tử và run-log trùng từng byte bản trước
  (ca MP-1). `mayPhuS4` sai khuôn (không đúng `node '<…>/may-phu.mjs' --xuat-xu --`) → bị bỏ qua, chạy ở máy chính.

## 3. Rủi ro và giới hạn đã khai

- **Bộ suite không cô lập theo máy.** Bộ test của kho có thể dựa vào thứ chỉ máy chính có (Postgres đang chạy, tệp
  `.env.local` không theo dõi, cổng dev server). Lệnh bọc đẩy tệp chưa commit nhưng KHÔNG đẩy tệp git bỏ qua. Kho chạy
  `make e2e` cần `.env.local` thì phải dựng nó trên máy phụ (`lenh_chuan_bi`) — `soat-may-phu` chưa soát điều này.
  Ngưỡng dựng soát: ≥1 lượt chấm trên máy phụ đỏ vì môi trường mà máy chính xanh.
- **Lệnh suite mang đường tuyệt đối của worktree máy chính trong một đối số** bị `dichLenh` từ chối (lượt về máy chính,
  không đánh dấu máy chết). Đường tương đối đi qua.
- **Bộ suite cần lane DB thì chưa chạy được ở máy phụ:** lệnh bọc chạy bộ suite qua `sh -c`, không mang `--db`, nên máy
  phụ không tự dựng lane. Ở onehub-inventory điều này không chặn — ba lệnh suite không cần lane (§1); lệnh eval dùng lane
  ở lại máy chính như cũ. Kho có lệnh suite cần lane thì để `s4` khỏi `loai`. Ngưỡng nối `--db` cho bộ suite: kho đầu
  tiên khai `s4` trên máy phụ mà bộ suite cần lane.
- **Hai lượt chấm song song trên máy chính có thể dùng chung một lane DB.** Khoá `s4` từng xếp hàng mọi lượt chấm, nên
  lệnh eval của hai lượt không bao giờ chạy cùng lúc. Có khe phụ nhận `s4` thì hai lượt cùng chạy, và lệnh eval của cả
  hai đều ở máy chính. Ở onehub-inventory, 47 lệnh eval dùng 7 lane (lane `r` có 11 lệnh, 7 lệnh ghim cứng lane); kit
  không chia lane cho lượt chấm. Ngưỡng dựng phần chia lane: ≥1 lượt chấm đỏ vì hai lượt chạy cùng một lane.
- **Đã sửa trong PR này — lệnh bọc chạy từ bản lõi `loi/`** (ca thật 19/12 01:41Z ở đợt studio, kit 3.9.0): `may-phu.mjs`
  gửi sang máy phụ đường `dung-cay.mjs` cạnh chính nó. Chạy từ `<đợt>/loi/` thì đó là đường của máy chính, không có
  trên máy phụ (HOME khác, không có thư mục đợt), nên mọi lượt trên khe phụ hỏng «thiếu …/loi/dung-cay.mjs trên máy
  phụ» và về máy chính — kể cả ghim lại. Nay đường lấy từ `loi/PHIEN-BAN.json` (`tu`, nơi bản lõi được chép từ — gói
  đã cài), theo `$HOME` của máy phụ; một hàm `thuMucGoi` cho cả `may-phu.mjs` và `tho.mjs` (ca MPL-1, MPL-2).
- **Lượt chấm ở máy chính và bộ suite ở máy phụ cùng đọc một commit** nhờ lệnh bọc đẩy đúng sha (cộng tệp chưa commit)
  — cùng bất biến với lượt ghim.
- **Bên viết/bên đọc của dòng xuất xứ** neo bằng ca round-trip MP-3: khung suite rút từ lời gọi tác tử, chạy bằng bash
  với `may-phu.mjs` thật, đầu ra đưa lại workflow.

## 4. Đã gạt

- **Dời cả lượt chấm (Workflow) sang máy phụ.** Workflow chạy trong phiên Claude; mở phiên trên máy phụ theo lượt là một
  lượt gọi người mỗi lần (ứng dụng chỉ mở phiên ở lượt người gõ — đã vấp 28–29/11). Bộ suite là phần nặng (30–50 phút);
  tác tử và giám khảo nhẹ.
- **Tách khoá `s4` thành «phán» + «e2e».** Đổi luật khoá cho mọi kho, kể cả kho không có máy phụ. Khe phụ mang đơn `s4`
  cho cùng kết quả (khoá `s4` của máy chính để trống) mà kho không khai thấy y như cũ.
- **Danh sách khe tự do (`phu-<tên máy>`).** Tên khe đi vào lệnh chờ của LUAT, hook và sổ đo; bốn tên cố định giữ mọi
  bảng là danh sách đóng kiểm được, và bốn máy phụ đã gấp đôi số máy chủ kho có.
