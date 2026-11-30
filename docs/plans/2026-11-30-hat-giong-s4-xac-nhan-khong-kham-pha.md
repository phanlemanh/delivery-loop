# Hạt giống — S4 là nơi xác nhận, không phải nơi vật gặp thước lần đầu (số đo tháng 11/2026, ba kho)

Gốc: crm-onehub/_acceptance/nang-kit-3-3-0/ (vòng nâng kit 30/11, nhánh `chore/nang-kit-3-3-0`, PR #625 — ba lượt chấm
BLOCKED → REJECT → PASS; một lệnh đo của chính hồ sơ chạy 46–63 phút mỗi lượt; phần sửa giữa các lượt chạm 0 dòng vật và 46
dòng thước theo dòng `thuoc-vat` của hồ sơ).
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.
**Nguồn (chỉ đọc):** `run-log.jsonl`, `usage-report.md`, `decisions.jsonl` của mọi hồ sơ có dòng tổng kết lượt từ 01/11 ở ba
kho (kho kit, onehub-inventory, crm-onehub — gồm cả các cây làm việc trên máy); nhật ký tác tử của lượt chấm 3 vòng crm;
sổ sự kiện đợt `moc-b-2911` của kho kit. Cách đo ở mục 7.

**Trạng thái:** hạt giống (SỔ, chưa là ô). Ghi 30/11/2026 ở phiên giữ đợt theo lời chủ kho: «Ghi hạt giống», sau bốn câu hỏi
cùng ngày về thời gian của S4. Tệp này không sửa mã kit và không mở vòng nào — việc-kit vẫn đóng băng tới khi chủ kho gọi tên.
**Cập nhật 30/11, sau khi ghi:** chủ kho gõ «Đưa vào kế hoạch để thực hiện cho kit». Hướng ② thành hàng `TC7`, hướng ① thành
hàng `TC8` (đứng trên `TC7`) của `docs/plans/lo-trinh-kit.json`; hướng ③ và ④ thành hai mục chờ điều kiện `TC-C3`, `TC-C4`.
**Đính chính cùng ngày:** đòn chính về THỜI GIAN là hướng ② (ước bớt khoảng 30 % thời gian S4). Hướng ① chủ yếu bớt token
(ước 25–35 % token ra của S4) và lượt bị hạ tầng đốt; nó bớt ít thời gian vì chạy bộ test ở S3 tốn đúng số phút như trong S4.
Các ước tính này suy từ số đo ở mục 3–4, chưa chạy thử.
**Cập nhật lần hai 30/11:** sau bản đánh giá dãy D1 của đợt `moc-b-2911`, chủ kho gõ «Đưa vào». Mục 9 ghi ca ấy và sáu bổ sung:
`TC7` mang sang theo từng khoá của bộ test và đứng trên hàng mới `TC9`; `TC-C4` thành hàng `TC10`; hàng mới `NV2`; `TC-C3` viết
lại; mục chờ mới `TC-C5`.
**Bộ kit:** mã đọc trên `main` `cb0306df`; plugin đang cài ở máy là 3.3.0. Giờ trong tệp ghi UTC.

## 1. Kết luận

S4 chậm vì nó đang làm sai vai. Luật S3 cấm phiên làm chạy thước («KHÔNG tự chạy evals trong main loop»), nên lần đầu vật gặp
trọn bộ thước là S4 lượt 1 — chỗ đắt nhất của vòng: khoảng 20 tác tử cộng trọn bộ test của kho. Chỉ 26 % hồ sơ PASS lượt đầu.
Chi phí S4 = số lượt × giá một lượt; cả hai thừa số đều đang cao:

- **Số lượt:** trung vị 2 lượt mỗi hồ sơ, p75 là 3. Lượt đỏ chiếm 42 % thời gian S4, và hai phần ba số đó không dẫn tới một
  dòng sửa vật nào.
- **Giá một lượt:** bộ test của kho chiếm khoảng 77 % thời gian S4. Nó chạy lại ở mọi lượt, kể cả sau lần sửa không chạm vật,
  và CI của cả ba kho chạy đúng bộ ấy thêm một lần nữa.

Các khối tốn token (tìm lỗi, hội đồng) gần như không tốn thời gian chờ: chúng chạy song song và xong trong vài phút.

## 2. S4 so với từng vế của North Star

| North Star nói | S4 hôm nay | Số đo 01–30/11 |
|---|---|---|
| «Nhanh hơn»: đo từ làm-xong tới gộp-được | S4 là phần lớn giờ máy của vòng ở kho kit | S4 trên giờ máy mỗi hồ sơ, trung vị: kit 85 % (42 hồ sơ) · crm 50 % (3) · Inventory 13 % (65) |
| Chiều đỏ nằm trong lịch sử (test trước, vật sau) | S3 bị cấm chạy thước; lần chạy đầu là S4 lượt 1 | 38/146 hồ sơ PASS lượt đầu; lượt mỗi hồ sơ trung vị 2, p75 3, nhiều nhất 12 |
| Việc chỉ tự sinh từ *sai hợp đồng* và *hệ thống chết* (K8) | Lượt đỏ vì thước hay hạ tầng vẫn trả trọn giá một lượt | Lượt đỏ 56,7 giờ (42 %); 37,2 giờ trong đó không dẫn tới sửa vật |
| Vật tạo ra bàn giao, kit render, không soạn; đích là gộp được | Bộ test chạy trong S4 mọi lượt, rồi CI chạy lại; lưới trước-gộp tin CI | Tác tử chạy bộ test: 103 trên 135 giờ (77 %) |
| Token giảm mà lượt gọi người tăng là thất bại; thẻ đọc trong một phút | Ba tác tử tìm lỗi chạy ở mọi lượt, kể cả lượt đằng nào cũng đỏ vì lệnh máy | 37 % token ra của S4; 87 % finding ngoài hợp đồng; 9 lượt dẫn tới sửa vật |
| Reality là đồng hồ cuối (dòng hiệu chuẩn `k / N`, ADR 0020) | N gần như chưa có | 8 hồ sơ `da-cham-boi-thuc-te` (crm 7, kit 1, Inventory 0) cạnh 717 hồ sơ `signed-off` hay `machine-cleared` |

## 3. Từng hạng mục của S4 — vai trò, lợi ích đo được, giá

Mẫu: 393 lượt chấm của 146 hồ sơ (kit 90 lượt, Inventory 280, crm 23): PASS 161 · REJECT 145 · PENDING-JUDGMENT 64 · BLOCKED 23.
Bảng thời gian theo vai có ở 284 lượt (kit 87, Inventory 189, crm 8), tổng 135 giờ; một lượt trung vị 16 phút, p75 55 phút;
riêng kho kit trung vị 60 phút, Inventory 13, crm 26.

| Hạng mục | Vai trò | Lợi ích đo được | Thời gian (trung vị) | Token ra |
|---|---|---|---|--:|
| Bộ test của kho (`feature_loop.suite_keys`, chạy tuần tự) | Chặn hồi quy | 69 lượt REJECT chỉ do bộ test; 68 lượt có lượt kế, trong đó 28 lượt kế có sửa vật | kit 45 phút/lượt (bốn mảnh nối nhau) · crm 33 · Inventory 11 | trong làn máy |
| Lệnh eval của AC | Chứng minh từng criterion | 5 636 lần chạy mới, 395 đỏ; 58 lượt REJECT có lệnh eval đỏ và có lượt kế, 20 lượt kế có sửa vật | song song, ngắn — trừ thước riêng nặng: 11 lượt là lệnh chậm nhất, trung vị 46 phút | làn máy: 29,8 % |
| Mang kết quả sang (carry P1) | Không chạy lại eval mà lần sửa không chạm | 1 063 lần chạy được bỏ (16 %) | tiết kiệm | – |
| Baseline trên nhánh gốc | Bắt eval xanh-cả-hai-phía | 226/312 lần có ít nhất một eval như vậy (413 eval); không đo được ai hành động theo | 165 giây; là làn dài nhất ở 8/284 lượt | 6,7 % |
| ui-check | Chấm trên bản đang chạy | 652 lần, 83 đỏ (13 %) | 120 giây | 2,3 % |
| Hội đồng ba giám khảo mù | Phán criterion cần đọc hiểu | 117 hội đồng, 26 đề xuất khác PASS | 22 giây | 6,9 % |
| Ba tác tử tìm lỗi | Tìm lỗi trong diff | 2 102 finding mới ở 363 lượt; 1 833 ngoài hợp đồng (87 %), 269 trong (70 nặng); 17 lượt REJECT chỉ do finding, 9 lượt kế có sửa vật; 2 740 dòng finding mang sang | 140 giây; là làn dài nhất ở 25/284 lượt | **37,0 %** |
| Phân loại phạm vi, rồi bác bỏ | Chặn vòng xoáy sửa ngoài hợp đồng | Bác bỏ đã rẻ từ khi đứng sau phân loại (hồ sơ `khoi-tim-loi-tra-phi-theo-vat`) | 19 + 14 giây | 3,7 % + 1,4 % |
| Tổng hợp báo cáo, ghi xuất xứ | Viết evidence report và dòng tổng kết lượt | bắt buộc | 44 + 5 giây | 11,7 % + 0,6 % |

Làn máy là làn dài nhất ở 249/284 lượt; thời gian làn máy trên thời gian cả lượt có trung vị 0,93. Phần đuôi sau chỗ chờ chung
(phân loại, bác bỏ, ghi xuất xứ, tổng hợp) trung vị 75 giây.

## 4. Thời gian đi đâu

| Loại lượt (284 lượt có bảng thời gian) | Số lượt | Giờ | Tỷ lệ |
|---|--:|--:|--:|
| Lượt cuối: PASS hay PENDING-JUDGMENT | 166 | 78,0 | 58 % |
| Lượt đỏ, lượt kế **không** sửa vật (chỉ thước, chỉ hồ sơ, hay chấm lại nguyên cây) | 78 | 37,2 | 28 % |
| Lượt đỏ, lượt kế **có** sửa vật | 40 | 19,5 | 14 % |

Lượt đỏ có lượt kế, chia theo nguyên nhân rồi theo thứ lượt kế sửa (so cây hai lượt, bỏ commit gộp):

| Nguyên nhân | Số lượt | Có sửa vật | Chỉ sửa thước | Chỉ hồ sơ hay chấm lại |
|---|--:|--:|--:|--:|
| REJECT chỉ do bộ test của kho | 68 | 28 | 13 | 27 |
| REJECT có lệnh eval đỏ | 58 | 20 | 28 | 10 |
| REJECT chỉ do finding trong hợp đồng | 17 | 9 | 6 | 2 |
| BLOCKED | 23 | 11 | 6 | 6 |

Dòng `thuoc-vat` kit tự ghi nói cùng điều: trong 109 hồ sơ có từ hai lượt, 34 hồ sơ không sửa dòng vật nào sau lượt đầu.

Đọc ghi chú `fix` của các lượt đỏ chỉ do bộ test, những hình dạng lặp lại (không đếm kín): bản chép kịch bản chấm đặt trong
thư mục kho bị bộ soát mã quét (ít nhất năm lần ở Inventory) · sai cổng máy dev · bài kiểm có hạn giờ đỏ khi máy tải nặng ·
máy ngủ giữa lượt · chấm lại nguyên commit không sửa gì.

Bộ test theo kho (giờ tác tử chạy bộ test trên giờ S4): kit 65,8 / 85,3 · Inventory 33,2 / 44,4 · crm 4,4 / 5,0. CI của cả ba
kho chạy đúng bộ ấy (`gate.yml` của kit chạy `run-tests.sh`; `ci.yml` của Inventory chạy `make e2e`; `ci.yml` của crm chạy ma
trận `bun run test`). Luật hiện hành ở mục S4 của SKILL: carry «đủ ma trận … suite LUÔN chạy lại».

## 5. Ca làm gốc — lệnh E6 của vòng nâng kit crm

E6 (`rang/the-ky.mjs`) đo AC-6: thẻ Cổng Bằng chứng của mọi hồ sơ `signed-off` hay `machine-cleared` trên một cây cố định phải
giống từng byte giữa kit `v3.1.1` và `v3.3.0`, trừ các dòng ghim trước. Lần đo ở S1 đã ra đáp án: 368/369 giống, một ngoại lệ
đã ghim. Ba lượt chấm sau đó đo lại đúng điều ấy.

- **Giá:** 62,7 · 58,5 · 46,1 phút trên lượt dài 64,0 · 59,7 · 47,0 phút; token ra của riêng tác tử E6 là 40,5k/122k, 37,9k/96k,
  29,8k/72k.
- **Vì sao lâu:** 369 hồ sơ × hai bản kit = 738 lần gọi `gate-card.js --gate 2`. Mỗi lần dựng một thẻ, `gate-card.js` chạy bộ
  quét cả kho (`quetHoSo`, `gate-card.js:490-505` → `start-scan.mjs`) để tìm trạng thái của một hồ sơ. Đo trên crm (392 hồ sơ):
  bộ quét một mình 17,8–18,7 giây, dựng trọn một thẻ 18,5 giây, khoảng 16,8 giây CPU. Kết quả quét giống nhau cho mọi hồ sơ của
  cùng một bản kit — cần 2 lần, đang chạy 738 lần, khoảng 3,4 giờ CPU.
- **Đầu vào đóng cứng:** cây ghim theo sha, hai bản kit ghim theo sha, phần PR đổi không nằm trong đầu vào. Với cùng script,
  kết quả không thể đổi giữa các lượt; thứ duy nhất đổi được kết quả là tải máy. Lượt 2 đỏ đúng vì thế: bộ quét hết hạn sau
  58,65 giây, một thẻ mang cờ «bộ quét hết hạn». Carry P1 không cứu được vì mỗi lần sửa đều chạm chính `rang/**`.
- **Chồng lượt chấm:** dãy D2 của đợt `moc-b-2911` giữ khoá `s4` 09:32–11:11 và 11:16–12:53; ba lượt của crm chạy 09:19–10:22,
  10:51–11:49, 12:05–12:51. Khoá cấp máy có (`giuMay`, `phat-lich.mjs:153-160`), nhưng chỉ gói Điều phối xin nó — lượt chấm của
  một vòng ngoài đợt không xin khoá nào. 12:30 sổ đợt ghi «áp lực bộ nhớ mức 2».

Hai quan sát nhỏ, cùng ca:
- Chỗ chờ chung của bốn làn (`acceptance-verify.js:1365`) làm bước phân loại phạm vi đứng chờ lệnh máy chậm nhất dù nó chỉ đọc
  kết quả của làn tìm lỗi. Thiệt hại thật nhỏ: 13–29 giây mỗi lượt ở ca này, vì bước tổng hợp đằng nào cũng chờ làn máy.
- Dựng một thẻ ở kho gần 400 hồ sơ tốn 18 giây ở mọi lần dựng, không riêng E6 (hồ sơ `quet-het-han-khong-moi-ky` đã nới hạn quét, chưa hạ giá quét).

## 6. Bốn hướng nghiệm, chưa chọn

**① «Làm-xong» nghĩa là thước đã xanh.** Trước khi sang `implemented`, S3 chạy trực tiếp các lệnh eval và bộ test bằng một
script — không tác tử, không phán xét, chỉ ghi mã thoát. S4 vẫn chạy lại tất cả bằng tác tử tươi, nên doer ≠ grader giữ nguyên
ở phần phán xét. Nhắm vào thừa số «số lượt» (26 % PASS lượt đầu; 42 % thời gian ở lượt đỏ). Rủi ro: máy nới thước cho qua —
lưới đã có: cặp phá-thử bắt buộc ở S3 (`MEASURE-BIRTH-CLAUSE`) và dòng thước–vật trên thẻ. Việc phải làm trước khi chọn: đọc hồ
sơ gốc của câu cấm ở S3 bước 3 để biết nó chặn lớp lỗi nào.

**② Mỗi bằng chứng chạy một lần cho một cây.** Ba việc, không đổi cổng nào: (a) bộ test khai `paths` và được mang sang khi lần
sửa không chạm chúng — trần 29,9 giờ (79 lượt chạy sau một lần sửa không chạm vật); kho kit phải khai cả `_acceptance/` vì bộ
test của nó đọc hồ sơ. (b) Lệnh eval đỏ thì trả REJECT ngay, không chạy bộ test — khoảng 15,7 giờ (kit 10,2 · Inventory 5,5).
(c) Phép đo có đầu vào đóng cứng đo một lần, giữ kèm sha đầu vào — 11 lượt, khoảng 10 giờ.

**③ Rẻ trước, đắt sau.** Tác tử tìm lỗi và hội đồng chỉ chạy khi lệnh máy đã xanh. 128/393 lượt REJECT có lệnh máy đỏ mà vẫn
trả đủ phần tìm lỗi; ước tính 12 % token ra của S4. Không rút ngắn thời gian. Không cắt hẳn làn nào khi dòng hiệu chuẩn còn
N = 8.

**④ Bộ test thuộc CI, thẻ chỉ đọc kết quả** (đánh đổi của chủ kho). Đẩy nhánh cuối S3 để CI chạy song song với S4; thẻ chỉ dựng
khi cả hai xong, nên lỗi vẫn lộ trước chữ ký. Không rút ngắn một lượt đơn lẻ ở kho kit (CI của kit mất 53–62 phút, ngang bộ
test chạy tại máy); cái được là máy hết bị giành CPU khi nhiều lượt chạy cùng lúc và bỏ một lần chạy trùng; cái mất là phút CI
và phụ thuộc GitHub. Bẫy đã biết: chuyển PR sang sẵn sàng mở thêm một lượt CI trên cùng commit.

Kèm ②: lượt chấm ngoài đợt xin cùng khoá cấp máy mà gói Điều phối đang giữ (hạt giống
`2026-11-30-hat-giong-sau-loi-dieu-phoi-inventory-3011.md`, lỗi 2, nói chiều ngược: khoá ấy đang quá thô cho việc ngắn).

Dự báo năm dòng số của luật (c):

| Hướng | làm-xong→gộp | lượt gọi người | lượt bị hạ tầng đốt | token mỗi vòng | phút máy mỗi lượt |
|---|---|---|---|---|---|
| ① | ↓ | = | ↓ | ↓ | = |
| ② | ↓ | = | = | ↓ | ↓ |
| ③ | = | = | = | ↓ | = |
| ④ | = | = | ↓ | ↓ | ↓ |

Điều kiện tin cậy: đường verdict (tìm lỗi → phân loại → bác bỏ trong hợp đồng → REJECT) không đổi thành phần ở cả bốn hướng;
③ chỉ đổi thời điểm chạy, nên cần răng cả hai chiều cho ca «lệnh máy xanh mà finder không chạy».

## 7. Cách đo và giới hạn

- **Lượt và verdict:** dòng `kind: round-tally` của `run-log.jsonl`, `ts` từ `2026-11-01`. Một hồ sơ có nhiều bản (cây làm việc)
  thì lấy bản `run-log.jsonl` dài nhất.
- **Thời gian và token:** mục «S4 round N» của `usage-report.md` (`wf-usage --md`), khử trùng theo mã lượt chạy; chỉ tính mục
  có bảng theo vai và khớp một lượt trong mẫu. crm chỉ có 8 lượt như vậy.
- **Nguyên nhân REJECT:** dòng eval của đúng lượt và sha ấy có `exit_code` khác 0 (không tính dòng mang sang); dòng `finding`
  `inContract: true` mức nặng. Lệnh thuộc bộ test nhận theo mẫu chữ của từng kho — xấp xỉ, không đọc `suite_keys`.
- **Lượt kế sửa gì:** `git diff --name-only` giữa sha hai lượt liền nhau, chỉ giữ tệp mà commit không-gộp trên nhánh chạm. Vật
  = tệp ngoài `tests/`, tệp `*.test.*`, `evals.yaml`, `_acceptance/`, `docs/`. Thước riêng của hồ sơ nằm trong `_acceptance/`
  nên rơi vào cột «chỉ hồ sơ». **«Có sửa vật» không chứng minh lượt đỏ ấy bắt được lỗi thật**, và ngược lại.
- **Giờ bộ test:** cột giây của từng tác tử máy, gồm cả nhịp chờ của tác tử. **Giờ máy mỗi hồ sơ:** dòng `gio-may` lớn nhất
  của hồ sơ (`do-vong`).
- Mức tiết kiệm ở mục 6 là trần trên: ① phải trả phút chạy thước ở S3; ②(a) phụ thuộc bộ test đọc những tệp nào.
- Các script đo là script một lần của phiên giữ đợt, không nằm trong git.

## 8. Ngưỡng mở thành ô

- **① và ②** là lõi. Ngưỡng: chủ kho gọi tên sau khi đợt `moc-b-2911` đóng — theo luật chiều rộng (b), tối đa một vòng giữa hai
  mốc một kho nhận. Neo đã có: hồ sơ ở dòng `Gốc:`.
- **③** đi cùng vòng ấy nếu cỡ hợp đồng còn dưới trần 12; vượt thì ở lại sổ.
- **④** chỉ mở khi chủ kho quyết đánh đổi, sau khi ① và ② đã có số đo trước–sau.
- **Hạ giá quét khi dựng một thẻ** (mục 5): ngưỡng là một lần nữa một phép đo hay một lượt vẽ phải dựng thẻ hàng loạt ở kho
  trên 300 hồ sơ.

## 9. Bổ sung từ ca dãy D1 — đợt nhiều dãy tốn vì hàng chờ, không vì một lượt

Gốc thứ hai: kit/_acceptance/anh-ui-check-tren-the-ky/ (hàng AN1, dãy D1 của đợt `moc-b-2911`, 30/11). Nguồn: báo cáo của một
phiên chỉ đọc mở theo lời chủ kho (không trong git), sổ sự kiện đợt, sổ lượt chấm và sổ quyết định của hồ sơ trong worktree
của dãy. Phiên giữ đợt đối chiếu lại bốn điểm với nguồn: lượt 1 PASS trên `38cd5ec8`; finding trong hợp đồng ở
`tests/plugins/lop-nhin-thay.test.mjs`; commit sửa chỉ chạm test; giờ cấp và nhả khoá `s4`. Các điểm còn lại là lời của báo cáo.

**Số đo.** Dãy mở 08:53Z; tới 16:30Z (7 giờ 37 phút) tự làm việc khoảng 37 phút, chờ chủ kho 2 phút.

| Thời gian đi đâu | Phút |
|---|--:|
| Chờ khoá: `duong-nen` 35, `s4` 87 và 68 | 190 |
| Chạy đường nền (chậm thêm khoảng 29 phút vì chồng lượt chấm khác) | 106 |
| S4 lượt 1 — PASS 17/17, một finding mức vừa trong hợp đồng | 73 |
| S4 lượt 2 — chưa xong lúc đo, ba mảnh mjs đang đỏ | ≥ 67 |

- Mỗi lượt: 61–62 phút (84 %) là bốn mảnh `run-tests.sh --manh` chạy nối tiếp; tìm lỗi, bác bỏ, tổng hợp cộng lại dưới 4 phút.
  Hai lượt của D1 đều chạy một mình trên máy.
- Lượt 1: làn tìm lỗi báo finding lúc 12:57Z, phút thứ 2; lượt chạy tới 14:08Z. Finding là thật: ca LNT7 chỉ so từng ảnh,
  nên khung lặp, thiếu hay thừa vẫn qua. Phiên chọn sửa thước (9 dòng test, không đổi vật) rồi chấm lượt 2 với đủ 11 lệnh của
  bộ test (sổ quyết định `d-20261130T141252Z-14`).
- Lượt 2: một ca đỏ gọi thẳng hồ sơ đang chấm là «hồ sơ ĐÃ KÝ» sau khi bằng chứng lượt 1 vào cây (đo được); hai ca đỏ còn lại
  cùng dáng, chưa đo.
- Hồ sơ đủ để trình Cổng Phạm vi từ 09:12Z; thẻ trình 11:17Z vì chờ đường nền. D2 đã chạy đường nền 35 phút ngay trước đó.
- Cùng commit `cb0306df`: đường nền tại máy đỏ ba khoá của bộ test (`scripts_mjs_1`, `plugins_vung_1`, `product_map`), lượt
  `gate` của CI trên `main` xanh. Nguyên nhân chưa tìm.
- Cả đợt hôm ấy: D2 chấm ba lượt (BLOCKED, REJECT, BLOCKED), D1 hai lượt; khoá `s4` gần như không lúc nào trống từ 09:32Z.

**Đọc theo North Star.** Vòng đơn lẻ tốn vì số lượt và bộ test lặp lại (mục 1–6). Đợt nhiều dãy tốn vì hàng chờ sau khoá:
thứ nằm trong khoá dài bao nhiêu thì mọi dãy sau chờ bấy nhiêu. Thứ tự đúng trong một lượt là nhanh trước, chậm sau — tác tử
tìm lỗi đắt token nhưng xong trong 2 phút, bộ test rẻ token nhưng mất 61 phút. Và một bộ test đổi kết quả theo hồ sơ của chính
vòng thì không lượt nào mang sang được, số lượt không hội tụ.

**Sáu bổ sung và chỗ đứng trên lộ trình:**

| # | Bổ sung | Ca D1 mất vì thiếu nó | Chỗ đứng |
|---|---|---|---|
| B1 | Lượt chấm chia hai chặng theo thời gian, có lối ra sớm: bộ test chỉ chạy khi chặng nhanh không để lại gì phải sửa | 71 phút ở lượt 1 | `TC-C3` viết lại — vẫn chờ điều kiện, vì đổi luật verdict |
| B2 | Mang bộ test sang theo từng khoá, không theo cả bộ | lượt 2 chạy lại cả 11 lệnh, hơn 60 phút | `TC7` (đã sửa câu giao) |
| B3 | Bộ test im trước hồ sơ của chính vòng | lượt 2 đỏ; có thể thêm lượt 3, khoảng 70 phút cộng chờ khoá | hàng mới `TC9`, đứng trước `TC7` |
| B4 | Đường nền tính một lần cho một commit, dùng chung; thẻ Cổng Phạm vi không chờ nền | 141 phút; thẻ trình muộn 125 phút | hàng mới `NV2` |
| B5 | Bộ test đọc từ CI, khoá `s4` chỉ giữ chặng nhanh | phần lớn 155 phút chờ `s4` | `TC-C4` nâng thành hàng `TC10`, đứng trên `TC7` |
| B6 | Giờ máy đo theo từng dãy | dòng `gio-may` của AN1 lẫn 59/89 tệp nhật ký của D2 | mục chờ mới `TC-C5` |

Đính chính mục 6, hướng ③: «tìm lỗi chỉ chạy khi lệnh máy đã xanh» xếp sai chiều khi thước đo là thời gian; B1 thay nó. Đính
chính hướng ④: «không rút ngắn một lượt đơn lẻ ở kho kit» vẫn đúng, nhưng trong đợt nhiều dãy nó gỡ hàng chờ.

**Ước tính thô cho riêng ca này, chưa chạy thử:** có B1–B4 thì thẻ Cổng Phạm vi trình sớm hơn khoảng 2 giờ, lượt 1 dừng ở phút
thứ 5, lượt 2 chỉ chạy một mảnh (15–20 phút) — khoảng 2 giờ tới kết quả ký được thay cho hơn 7 giờ rưỡi.

**Giới hạn:** một ca; lượt 2 chưa có verdict lúc ghi; hai trong ba ca đỏ của lượt 2 chưa dựng lại; nguyên nhân nền đỏ tại máy mà
CI xanh chưa tìm.
