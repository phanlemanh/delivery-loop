# Hạt giống — bộ test mang sang theo băm đầu vào, và nguồn xanh cho lần chạy đầu của một hồ sơ

**Ngày:** 2026-12-16 · **Gốc:** `_acceptance/luot-cham-khong-chay-lai-dieu-da-biet/` (hàng TC7: H2a `suite_paths`, H2c
`carry_inputs`) · **Trạng thái:** SỔ, không phải ô. Chỉ thành ô khi có neo ngoài (luật 18/09) hoặc chủ kho gọi tên.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Ca thật nằm ở kho tiêu thụ `onehub-inventory`: sổ chạy của 30 hồ sơ từ 09/12 tới 15/12/2026, 79 lần chạy bộ test trình
duyệt chung (28 lần đầu của một hồ sơ, 51 lần chạy lại). Chủ kho nói «Gửi đề nghị các hạng mục Đ2, Đ3» ngày 16/12. Mã
đọc ở nhánh chính, commit `0d9e9bb62` (gói 3.8.0). Kho ấy đang ghim 3.7.0 và chưa khai `suite_paths`: **mọi con số dưới
đây là mô phỏng trên sổ chạy và git, chưa lượt chấm nào chạy theo luật mới, và chưa mục nào được tái hiện ở kho kit.**

Đã có đường, không ghi lại ở đây:

- Họ lớn nhất của tuần ấy là 17 lần bộ test không ra phán quyết (quá mốc 30 phút). Khoá `suite_long_running` của 3.8.0
  chữa đúng họ này; kho ấy chưa nhận 3.8.0.
- Khoá `suites_from_ci` (3.6.0) đưa cả bộ test ra khỏi lượt chấm. Kho ấy chưa dùng được: CI của nó chỉ chạy bộ test ấy
  khi đẩy lên nhánh chính, và năm lượt đã xong gần nhất tính tới 16/12 không lượt nào xanh: hai đỏ (98 và 103 phút),
  ba bị huỷ.

## A. Bộ test chỉ mang sang được từ lượt liền trước

**Người dùng gặp gì.** Lượt sửa không đổi tệp nào bộ test đọc, mà bộ test vẫn chạy lại, khoảng 28 phút giữ khoá chấm.

**Đọc mã.** `plugins/feature-loop/scripts/carry-plan.mjs`, hàm `planSuites` (dòng 345–384), có một nguồn duy nhất: lượt
`round − 1`. Nó đòi mọi dòng của lượt ấy cùng một sha (dòng 348–350, 358), lượt có `--carry-anchor` (dòng 357), và dòng
`SUITE-…` của lượt ấy xanh (dòng 359–362). Eval khai `carry_inputs` đi lối khác, hàm `planInputs` (dòng 402–422): nguồn
là dòng mới nhất của chính hồ sơ đã chạy thật với cùng băm đầu vào, hạn 7 ngày; không cần mốc, không cần lượt liền
trước xanh. Bộ test không đi được lối ấy: glob của `suite_paths` chỉ được đem so với danh sách tệp của lần sửa.

**Vì sao luật hôm nay đòi một sha** (lời chú dòng 13–15 và 269–273): lần sửa được tính từ MỘT mốc, `anchor..HEAD`. Lượt
trước có hai sha thì một phép so không nói thay được cho mọi dòng, nên chạy lại hết là mặc định an toàn. Băm đầu vào
không cần mốc, nên không vướng điều này.

**Mô phỏng trên 51 lần chạy lại** (danh sách 24 glob kho ấy đề nghị cho khoá bộ test trình duyệt):

| Luật | Mang được | Ghi chú |
|---|---|---|
| `planSuites` hôm nay | 7 | |
| Băm: nguồn là lần chạy thật, xanh, gần nhất của chính hồ sơ, trong 7 ngày, mọi tệp khớp glob cùng nội dung | 11 | gồm đủ 7 lần trên |

Bốn lần thêm: một lần lượt trước bỏ bộ test vì có eval đỏ (`suites_after_evals`); một lần lượt trước đỏ còn lượt trước
nữa xanh với cùng đầu vào; hai lần phép so theo mốc nói «có chạm» mà nội dung so với một lần xanh trước đó thì bằng
nhau (hai lần này chưa được lần lại từng ca). Hai họ mà đề nghị này nhắm lúc đầu, «lượt trước nhiều sha» (4 lần) và
«chấm lại vòng 1» (3 lần), băm không cứu được lần nào: đầu vào của chúng khác thật so với mọi lần xanh trước đó.

**Hướng nghiệm, chưa chọn.** (a) Khoá bộ test có khai `suite_paths` được mang theo băm của các tệp khớp glob, cùng luật
nguồn và hạn với `planInputs`. (b) Giữ luật lượt liền trước, chỉ đổi «cả lượt một sha» thành «sha của chính dòng
`SUITE-…`». Hướng (b) chưa được mô phỏng riêng.

## B. Lần chạy đầu của một hồ sơ không có nguồn nào để mang

**Người dùng gặp gì.** 28 lần chạy đầu trong tuần, lần nào cũng chạy trọn bộ test. Đếm ngày 15/12: nhiều nhất 6 trong
28 nhánh không đổi tệp nào khớp glob so với nền của nó.

**Đọc mã.** Lượt 1 không có `round − 1` nên `planSuites` không mang gì; `s4-args.mjs` chỉ đòi khai mốc từ lượt 2 (dòng
683–684). Nguồn của `planInputs` là dòng «của chính hồ sơ», nên hồ sơ mới cũng không có.

**Mô phỏng nguồn ngoài hồ sơ.** Với mỗi lần chạy đầu, tìm một dòng bộ test xanh, chạy thật, của hồ sơ KHÁC trong 7 ngày
trước đó mà mọi tệp khớp glob cùng nội dung: **0 trong 28.** Ứng viên gần nhất (xét 12 dòng gần nhất, bỏ hai glob trỏ
hợp đồng và lộ trình) khác từ một tới hai tệp ở 7 hồ sơ, từ ba tệp trở lên ở 21 hồ sơ. Lý do đọc được: nhánh chính đổi
`src/**` gần như sau mỗi lần gộp, còn hồ sơ được chấm ở đầu nhánh của nó chứ không ở commit gộp. Nguồn từ CI của nền
cũng không có: xem mục «Đã có đường».

Vậy ở kho đã đo, hôm nay một khoá «bỏ lần chạy đầu» không có lần xanh nào để dựa vào. Số 6 là trần; số thật là 0.

## Ngưỡng mở lại

- A: một kho tiêu thụ đã khai `suite_paths` chạy đủ một tuần, và đếm lại vẫn thấy từ bốn lần chạy lại trở lên thuộc đúng
  họ «có lần xanh cùng đầu vào mà không phải lượt liền trước»; hoặc một kho thứ hai đo thấy cùng họ.
- B: một kho tiêu thụ có lượt bộ test xanh trên từng commit của nhánh chính (từ CI hay từ một sổ kit đọc được), và đếm
  lại thấy từ một phần năm số lần chạy đầu trở lên không đổi tệp nào khớp glob.

## Giá nếu để nguyên

A: khoảng 2 giờ khoá chấm một tuần ở kho đã đo (4 lần, ước 28 phút một lần). B: 0 hôm nay; nhiều nhất khoảng 3 giờ một
tuần nếu nền có nguồn xanh. Để so: họ «không ra phán quyết» là khoảng 8 giờ một tuần, và đã có khoá.

## Giới hạn của số đo

Một kho, một tuần, 30 hồ sơ. «Cùng nội dung» được tính bằng `git diff --name-only` giữa sha của hai dòng sổ chạy: cây
chưa commit không thấy được, và băm thật của kit còn gồm phiên bản Node và chuỗi lệnh. Danh sách glob là bản kho ấy đề
nghị, chưa qua cổng nào. Sổ chạy không ghi thời lượng từng lệnh (hạt giống
`2026-12-14-hat-giong-do-cho-ton-cua-lan-va-ba-khe-may-phu.md`, mục A), nên 28 phút là ước từ số lượt đã bấm giờ.
