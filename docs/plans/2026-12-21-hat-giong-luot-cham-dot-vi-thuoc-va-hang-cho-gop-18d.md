# Hạt giống — lượt chấm bị đốt vì thước và vì hàng chờ gộp: tám khe đo ở hồ sơ 18d của `onehub-inventory`

Gốc: onehub-inventory/_acceptance/nhan-can-va-doi-nguoi-giu/ — hồ sơ 18d «nhận căn và đổi người giữ» (T3, gói kit
3.10.0, đợt studio 17–21/12/2026): `decisions.jsonl` 63 dòng, `run-log.jsonl`, `so-do-vong.json`, `thu-truoc-s4.md`,
`loi-ra-vong-5.html`, `loi-ra-vong-6.html`, `du-bao.json`. Chủ kho gọi tên việc ghi tệp này ở phiên kit ngày 21/12.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô: mở vòng khi chủ kho gọi tên, hoặc khi một ngưỡng ở mục 4 nổ. Mọi «hướng nghĩ» dưới đây chưa
phải quyết định.

> Chữ trong tệp này là NGUỒN. Số đo ngày 21/12 từ hồ sơ trên (nhánh `claude/18d-pr-tam`, đỉnh `249ae2162`) và từ 97
> tệp `so-do-vong.json` của kho ở `0c9e523af`. Lệnh đếm lại ở mục 6. Kho tiêu thụ gọi lượt chấm là «vòng».

## 1. Ca thật

Vật: 16 tệp `src` + `db` ngoài test, 1.253 dòng thêm. Bài thử của kho: 25 tệp, 3.584 dòng thêm. Bộ đo riêng của hồ sơ
(`rang/` + `evals.yaml`): 10 tệp, 1.351 dòng thêm; `rang/` hiện 1.158 dòng.

| Lượt chấm | Kết cục | Vì sao |
|---|---|---|
| 1 (19/12) | REJECT | E10, E13, E15, E17 đỏ; trong đó tệp lệnh đo ghi sai cổng Postgres của dãy |
| 2 (19/12) | REJECT | E15: 924/925 ca đạt, một ca không thuộc 18d hết hạn 300 giây khi máy tải cao; kèm phát hiện soát |
| 3 (20/12) | REJECT | E15: 930/931 ca đạt; ca đỏ chạy riêng 5/5 xanh ở cả 18d lẫn nhánh chính |
| 4 (20/12) | PASS | mã không đổi so với lượt 3; 2 giờ 36 phút |
| 5 (20/12) | REJECT | lần đầu E15 hết trần 120 phút; lần lại 17/17 eval đạt, `make check` đỏ vì một tệp sổ vòng chưa sinh lại |
| 6 (21/12) | đang chạy lúc ghi | chấm trên nhánh chính + DT-8 + 18d, sau một lượt thử trọn |

- Giờ máy 55,15 · giờ chờ 22,92 (`so-do-vong.json`); dự báo ở Cổng Phạm vi là 1,59–17,99 giờ máy (`du-bao.json`).
- Lượt gọi chủ kho: 7 đã xảy ra (Cổng Đáng chung sáu việc · Cổng Phạm vi · Gate 1.5 · ngoại lệ E17 qua giám sát ·
  «chấm thêm» lượt 4 · «Lối ra vòng 5» · «Lối ra vòng 6»), Cổng Bằng chứng còn chờ. Trần T3 là 4.
- 24 dòng sổ loại «sửa»; khoảng 20 dòng sửa thước hoặc cách chạy thước, không sửa vật.
- Làm xong (19/12 01:29Z) → lúc ghi: hơn 46 giờ, chưa ký. Thiết kế → làm xong: khoảng 20 giờ.

## 2. Số nền: 97 hồ sơ có sổ vòng của cùng kho (11/11–20/12)

| | Số |
|---|---|
| Lượt chấm · REJECT | 369 · 160 |
| REJECT mà mọi tầng nguyên nhân đều là «bài kiểm hạ tầng» | 64 (40%) |
| Lượt chấm đứng ngay sau một lượt PASS (mọi lượt sau một PASS: 75, mục 8) | 61 |
| Hồ sơ vượt trần 3 lượt · số lượt vượt trần | 42 · 120 |
| Giờ máy · trong đó ở hồ sơ vượt trần | 1.869 · 1.091 |
| Hồ sơ có thư mục `rang/` · dòng · tệp `chay.sh` riêng | 152 · 64.455 · 83 |

## 3. Tám khe

**A. Phán quyết đi cả gói.** Lượt 5 đạt 17/17 eval, đỏ một lệnh suite vì sổ. Báo cáo REJECT không ký được, và kit
không có lối chấm lại riêng phần đỏ, nên giá sửa một tệp sổ là một lượt chấm trọn. Hướng nghĩ: lượt mà mọi eval đạt và
chỉ lệnh suite đỏ thì chấm lại riêng lệnh ấy trong cùng lượt (ở đây `make check`, đo được 265 giây).

**B. Một tệp lệnh chung làm mất quyền dùng lại.** 15 dòng lệnh trong `evals.yaml` gọi chung `rang/chay.sh`. Bản nháp
đầu vào lượt 6 còn dùng lại E3–E6 từ lượt 5; bản cuối chạy mới cả 17. SUY ĐOÁN, chưa xác nhận: sửa nhánh E15 trong tệp
chung làm bảng dùng lại coi mọi eval là đã đổi lệnh. Hướng nghĩ: xét dùng lại theo nhánh lệnh, hoặc mỗi eval một tệp.

**C. Lượt chấm không có «chạy lại riêng một lần» và «đỏ sẵn trên nền».** Làn ghim lại có cả hai (`repin-lane.mjs`,
`lib/chay-lai.mjs`, `lib/do-san-tren-nen.cjs`; kho bật `repin_retry: 1`, `red_on_base: true`). `acceptance-verify.js`
không chạy lại lệnh eval máy đỏ. K8 «thử lại MỘT lần» hiện chỉ áp cho lượt BLOCKED mang nhãn hạ tầng, không áp cho
eval thoát 1 vì một ca ngoài vùng vật. Lượt 3 chắc chắn rơi vào khe này; lượt 2 còn kèm phát hiện soát. Hướng nghĩ:
đưa hai cơ chế ấy vào lượt chấm, bật theo lựa chọn của kho, ca chập chờn được gọi tên trên thẻ. Chốt phải giữ: «đỏ hạ
tầng không bao giờ làm nền» (`2026-10-18-hat-giong-nen-do-xet-theo-tung-eval.md`). Nối
`2026-12-12-hat-giong-khe-kit-tu-dot-nhieu-may-buoc-2-1112.md` mục F.

**D. Trần 3 lượt đếm cả lượt hạ tầng, và dự báo giờ máy không ai đọc lại.** Ba thẻ «Lối ra» của 18d đều chỉ có một lối
sống: ký ngay bị kit cấm, thu phạm vi không áp vì không tiêu chí nào trượt, dừng là bỏ một tính năng đã đo đạt. Theo
luật 01/09 đó là trạm thu phí. Quyết định thật — giờ máy đã gấp ba trần dự báo, có đi tiếp không — chưa được hỏi lần
nào. Hướng nghĩ: trần chỉ đếm lượt có lỗi ở vật hay hợp đồng; lượt hạ tầng do ngân sách giờ máy đã khai ở Cổng Phạm vi
quản, người được hỏi MỘT lần khi vượt. Nối `2026-10-03-hat-giong-loi-moi-tran-luot-loi-song-co-gia.md`: ở 18d chủ kho
chọn lối khuyến nghị ở trần lượt rồi lượt 5 vẫn chặn ở E15 — chủ kho đọc xem ngưỡng của hạt giống ấy đã nổ chưa.

**E. Đạt rồi không giữ được chỗ trong hàng gộp.** Lượt 4 đạt nhưng 18d phải vào nhánh chính sau DT-7, #344, #378; cây
gộp đổi chính các tệp E16 kiểm nên bằng chứng lượt 4 hết đúng. Trong lúc lượt 5 trượt vì sổ, DT-8 lại đi trước. Lượt 5
và 6 sinh từ hàng chờ, không từ vật. CHƯA BIẾT: thứ tự gộp được chốt lúc nào và vì sao DT-8 đi trước. Hướng nghĩ: thứ
tự gộp chốt trước khi chấm và chấm một lần trên cây đã xếp; dãy đã đạt được vào trước. Nối hạt giống 12/12 mục B.

**F. Một eval là cả bộ thử của kho.** E15 chạy trọn `tests/db` và `tests/e2e-db` (2.770 ca, 112 phút ở lượt 4) kèm một
bước soát «chỉ một kỳ vọng cũ đổi». Nó đỏ ở lượt 1, 2, 3, hết trần ở lượt 5, và cả bốn dòng sửa trước lượt 6 đều sửa
cách chạy nó. Hướng nghĩ: thẻ Cổng Phạm vi in số phút dự kiến mỗi lượt và gắn cờ eval có `paths` phủ cả một bộ thử;
phần «không vỡ gì khác» thuộc lệnh suite, eval giữ bước soát.

**G. Mỗi hồ sơ tự viết lại bộ đo.** Đếm ca theo tên, khoá Postgres của dãy, chụp cây commit, gộp mảnh — hồ sơ nào cũng
tự dựng trong `rang/`. Ở 18d tệp lệnh đo sai cổng (lượt 1) và giấu hai lỗi tới trước lượt 6 (dừng im lặng dưới
`set -euo pipefail`; gốc so cũ tính nhầm 14 ca của dãy khác). Đây là nguyên tử «một trí tưởng tượng viết cả vật lẫn
thước». Hướng nghĩ: một bộ chạy chung có test cho phần lặp; eval trỏ tên bài thử của kho (khối ĐỊNH VỊ: tên test = tên
AC). Khe lớn nhất và đắt nhất. CHƯA PHÂN: phần nào thuộc engine, phần nào thuộc công cụ chung của kho tiêu thụ.

**H. Phiên giám sát đổi giới hạn thành việc.** Sau lượt 4 đạt, lượt chấm đề xuất ghi một lỗ đo vào hạn chế; phiên giám
sát không cho và siết thước (`loi-ra-vong-5.html`). Theo K8, giới hạn là nhãn lên thẻ cho người. Mới một ca.

Loại: C, D, G là CỘNG và đổi hành vi chấm — cần chủ kho duyệt đích danh, và theo luật 26/09 nên bật theo lựa chọn
từng kho. A, B, F gần TRỪ hơn. E thuộc gói điều phối.

## 4. Ngưỡng mở lại

| Khe | Ngưỡng (≥1 ca nữa, ở bất kỳ kho nào) |
|---|---|
| A | một lượt chấm mà mọi eval đạt, REJECT chỉ vì lệnh suite đỏ do hồ sơ hay sổ |
| B | một lượt chấm mà bảng dùng lại về 0 trong khi phần đổi chỉ chạm một nhánh của tệp lệnh chung |
| C | một lượt REJECT mà ca đỏ chạy riêng thì xanh ở cả nhánh làm việc lẫn nhánh chính |
| D | một thẻ «Lối ra» ở trần lượt mà chỉ một lối sống |
| E | một hồ sơ đã PASS phải chấm thêm vì dãy khác gộp trước |
| F | một eval có `long_running` ≥ 60 phút đỏ hay hết trần ở ≥ 2 lượt của cùng hồ sơ |
| G | một lượt REJECT mà nguyên nhân nằm trong tệp lệnh đo của chính hồ sơ |
| H | một dòng sổ của phiên giám sát bác đề xuất ghi hạn chế rồi mở việc siết thước |

## 5. Giá nếu để nguyên

Theo số nền: khoảng hai trong năm lượt REJECT không nói gì về vật; cứ năm lượt chấm thì một lượt diễn ra sau khi hồ
sơ đã đạt (mục 8: ở 46 trên 75 lượt ấy chính dãy đã đổi vật, nên không phải lượt nào cũng thừa); 120 lượt vượt trần,
mỗi lượt tối đa một lượt gọi chủ kho. Cỡ đã đếm của từng khe: mới có khe C, ở mục 8.

## 6. Lệnh đếm lại

- 18d: `node -e` đọc `_acceptance/nhan-can-va-doi-nguoi-giu/decisions.jsonl` đếm theo `type`, `stage`, `decided_by`;
  `run-log.jsonl` lọc `exit_code` khác 0 theo `round`; `git diff --shortstat 4383634d2 HEAD -- <vùng>`.
- 97 hồ sơ: đọc mọi `_acceptance/*/so-do-vong.json`; «chỉ hạ tầng» = `luot[].verdict` là REJECT và mọi phần tử của
  `luot[].tang` là `bai-kiem-ha-tang`; «sau PASS» = lượt đứng ngay sau một lượt PASS; «vượt trần» = `vong_cham` > 3.
- `rang/`: `ls -d _acceptance/*/rang | wc -l`, `cat _acceptance/*/rang/* | wc -l`.

## 7. Giới hạn của số đo

- Số nền là tương quan, không phải số tiết kiệm. Tầng «bài kiểm hạ tầng» do công cụ của kho phân
  (`tools/round_metrics`), gộp cả lỗi tệp lệnh đo lẫn ca chập chờn.
- Một kho, một máy chấm dùng chung nhiều dãy. Kho không có tải như vậy có thể không gặp C và F.
- Định nghĩa «giờ chờ» của kho chưa được đọc ở phiên này. Lượt gọi chủ kho mới đếm cho 18d, chưa đếm cho 97 hồ sơ.
- Lượt 6 chưa có kết cục lúc ghi.
- Mã kit ở mục 3 đọc trên bản 3.8.0 của máy phiên kit. Khe C và mục 10 đã đối chiếu lại với 3.10.0 (bản kho tiêu thụ
  đang cài): lượt chấm vẫn không chạy lại một lệnh máy đỏ. 3.10.0 có khoá `runs` cho eval khai là ngẫu nhiên; chưa đọc
  kỹ nó phủ tới đâu. Các khe khác chưa đối chiếu lại.

## 8. Đếm cỡ khe C (21/12, chủ kho gọi «Đếm cỡ trước»)

Câu hỏi: trong 64 lượt REJECT chỉ-hạ-tầng của mục 2, cơ chế «chạy lại riêng một lần + đỏ sẵn trên nền» xoá được bao
nhiêu lượt. Cách đếm: với từng lượt, đọc lệnh đỏ và lý do trong `run-log.jsonl`, mã thoát của chính lệnh ấy ở lượt kế,
phần đổi của CHÍNH dãy giữa hai lượt (`git log --first-parent --no-merges`, bỏ commit gộp nhánh chính), và dòng sổ
chặng `S4-r<N>`. Mọi sha đều đọc được. Cả 64 lượt được đọc, không lấy mẫu.

| Lớp | Nghĩa | Số | % của 64 |
|---|---|---|---|
| P1 chắc | lệnh đỏ chạy lại riêng thì xanh, hoặc sổ ghi đỏ sẵn trên nhánh chính; dãy không sửa gì cho lệnh ấy | 13 | 20% |
| P1 có thể | lượt kế xanh mà không đổi gì ngoài hồ sơ, sổ không nêu lý do; hoặc sổ gọi là chập chờn nhưng có sửa kèm | 8 | 13% |
| P2-A | mọi eval đạt, lệnh suite đỏ vì một tệp sổ hay hồ sơ (cùng hình với lượt 5 của 18d) | 2 | 3% |
| P2 | đỏ tất định ngoài vật: tệp lệnh đo, bài thử, cấu hình hay môi trường chấm sai, phải sửa mới xanh | 25 | 39% |
| P3 | không lệnh nào đỏ vì vật; REJECT do phát hiện trong hợp đồng về phép đo | 13 | 20% |
| P4 | vật đổi thật giữa hai lượt (xếp tầng lệch) | 3 | 5% |

- **Cỡ của khe C: 13–21 lượt trên 369 (3,5–5,7%).** Trong 120 lượt vượt trần, nó bớt 10–17 lượt. Con số «64» ở mục 2
  là trần, lớn gấp ba tới năm lần cỡ thật.
- Lớp lớn nhất là P2 (25 lượt); 12 lượt trong đó là lượt chấm đầu của hồ sơ — lệnh máy đỏ ngay lần chạy đầu ở môi
  trường chấm. Một bước «lệnh máy xanh một lần ở đúng đỉnh và đúng môi trường chấm trước khi tiêu lượt» chạm đúng lớp
  này; kho đã tự dựng nó bằng lời (luật «thử trước s4» của đợt studio).
- Trong P1, 7 trên 21 lượt có lệnh đỏ là lệnh suite, không phải eval.
- Bỏ hết 64 lượt cũng chỉ bớt 39 trên 120 lượt vượt trần. Phần còn lại nằm ngoài lớp chỉ-hạ-tầng:

| 120 lượt vượt trần, theo kết cục | Số |
|---|---|
| PASS | 59 |
| REJECT có tầng thuộc vật | 21 |
| REJECT chỉ hạ tầng | 18 |
| PENDING-JUDGMENT | 17 |
| BLOCKED | 5 |

- 56 trên 120 lượt vượt trần diễn ra sau khi hồ sơ đã có một lượt PASS. Trần đếm theo đời hồ sơ, không theo từng đợt
  sửa. Cả kho có 75 lượt chấm sau một lượt PASS: ở 46 lượt chính dãy đổi vật giữa hai lượt, 13 lượt chỉ đổi bộ đo của
  hồ sơ, 7 lượt đổi bài thử, 9 lượt chỉ đổi hồ sơ; 61 trên 75 lượt lại PASS. CHƯA BIẾT vì sao vật đổi sau PASS (lời
  chủ kho ở Cổng Bằng chứng, sửa sau ký, hay đợt làm kế trong cùng hồ sơ).
- Lượt vượt trần không bằng lượt gọi chủ kho: quét thô sổ quyết định thấy 51 dòng cấp thêm lượt ở 22 hồ sơ, khoảng
  30 dòng nêu chủ kho, 16 dòng do phiên giám sát cấp. Phép quét bằng mẫu chữ, chỉ để biết cỡ.

Danh sách P1 chắc: app-shell-chon-tu-reui r4 · ho-so-du-thong-tin r2 · hoi-dau-chu-bao-sai r1, r2, r4 ·
lich-su-muc-thue-phi r5, r6 · nhap-tep-khi-may-chu-loi r2 · lich-su-cua-can r3 · nap-tep-doc-dung-hinh-dang r2 ·
thanh-ben-nhieu-vai r2 · khung-luoi-va-ngan-chi-tiet-2 r6 · adopt-app-frame-and-plugs r1.
Danh sách P1 có thể: khung-luoi-va-ngan-chi-tiet r6 · nhap-tep-khi-may-chu-loi r6 · so-chu-nha r3 ·
adopt-app-frame-and-plugs r2 · chuan-hoa-he-design-2 r2 · chuan-hoa-he-design r3 · sua-tren-o r3 ·
tin-rao-giu-gia-tri-rieng r2.

Giới hạn của phép đếm: một người đọc, một lượt, dựa trên lời của chính các phiên đã chấm; ranh P1/P2 ở các lượt «bài
thử chập chờn được sửa bằng một câu chờ» là phán đoán. 18d không nằm trong 97 hồ sơ (chưa vào nhánh chính).

## 9. Đếm tiếp: vì sao 75 lượt chấm diễn ra sau một lượt PASS (21/12, chủ kho gọi «Đếm tiếp»)

Câu hỏi mục 8 để lại: hồ sơ đã đạt, vì sao còn chấm. Cách đếm: với từng lượt trong 75, đọc các dòng sổ quyết định
nằm giữa lượt trước và lượt ấy, phần đổi của chính dãy, và số phát hiện của lượt trước. Cả 75 lượt được đọc.

| Lớp | Vì sao chấm lại | Lượt | Vượt trần | Lại PASS |
|---|---|---|---|---|
| F-vật | lượt trước PASS; dãy sửa VẬT theo phát hiện của khối tìm lỗi rồi chấm lại | 33 | 27 | 27 |
| F-thước | lượt trước PASS; dãy siết bộ đo hay bài thử theo phát hiện, vật không đổi | 12 | 3 | 11 |
| H | hạ tầng hay sổ: suite đỏ vì tệp sổ, ảnh bằng chứng chụp lại, chạy lại không mang sang | 9 | 9 | 6 |
| O | chủ kho yêu cầu ở cổng («trả: sửa AC-6 rồi chấm thêm», «lối 1», đổi chữ tiêu chí) | 6 | 4 | 5 |
| M | cây đổi vì nhánh chính: chấm lại trên bản đã gộp, sửa chỗ nhánh chính làm vỡ | 6 | 4 | 5 |
| R | sửa tiếp sau một REJECT nằm trong chuỗi sau PASS | 5 | 5 | 4 |
| G | phiên giám sát trả gói trước Cổng Bằng chứng | 3 | 3 | 2 |
| không rõ | sổ không nói | 1 | 1 | 1 |

- **45 trên 75 lượt (60%) là «đạt rồi, sửa theo phát hiện, chấm lại».** Chúng chiếm 30 trên 120 lượt vượt trần — gấp
  hai tới ba lần cỡ của khe C (10–17).
- Ở 29 trên 45 lượt ấy, lượt PASS đứng trước không có phát hiện nào trong hợp đồng: mọi thứ được sửa là mục ngoài
  hợp đồng. Trung bình lượt PASS đứng trước mang 6,6 phát hiện ngoài hợp đồng và 0,5 trong hợp đồng.
- Chỉ 2 trên 45 lượt có dòng sổ ghi chủ kho cấp lượt. Phần còn lại do phiên của vòng hoặc phiên giám sát tự quyết
  sửa và chấm lại; sổ viện «luật 44 đường 3», «luật 0056», «sửa trong hàng». Đây là cỡ đo được của khe H.
- Cũng trong các quãng ấy, khi mục ngoài hợp đồng lên tới thẻ Cổng Bằng chứng thì 145 trên 154 dòng định tuyến là
  «ghi Known limits» hoặc «chấp nhận, không sửa»; 9 dòng là «mở hợp đồng mới».
- Tập trung: nhap-excel 8 lượt và sua-go-xoa-du-lieu 7 lượt, tức 15 trên 45. Ngoài hai hồ sơ ấy còn 30 lượt ở 22
  hồ sơ, 15 lượt vượt trần.
- Phát hiện được sửa không phải đều vặt. Sổ của nhap-excel ghi các lượt 7–10 chữa những chỗ «màn xem trước nhận một
  ô rồi bước ghi bỏ mất, không báo»; hai lượt PASS của nó được chính phiên ghi là «không tính là đạt» vì còn một lỗi
  trong hợp đồng. Phép đếm này không chấm giá trị của từng bản sửa.
- Mỗi lượt lớp F chạy lại gần trọn bộ: lệnh chạy mới so với mang sang là 697 trên 178.

Điều số nói về cơ chế: bước dừng sau PASS của kit là thẻ Cổng Bằng chứng, nơi chủ kho định tuyến mục ngoài hợp đồng
một lần. Ở kho này vòng thường không dừng ở đó: nó sửa trước rồi chấm lại, lượt mới sinh thêm chừng sáu phát hiện
ngoài hợp đồng, và chuỗi lặp cho tới khi có ai dừng. Trần ba lượt là thứ duy nhất chặn chuỗi, và nó chặn bằng một
lượt gọi chủ kho. CHƯA BIẾT: bao nhiêu trong 45 lượt chữa một lỗi mà chủ kho sẽ trả lại nếu thấy ở thẻ.

Giới hạn: xếp lớp do một người đọc, dựa trên lời sổ; ranh F-vật với O và G mờ ở các lượt sổ không ghi ai ra lệnh.
`so-do-vong.json` không ghi giờ máy theo từng lượt nên không quy được ra giờ.

Xếp lớp từng lượt (hồ sơ: lượt), để đếm lại:

- F-vật: bang-hang-ma-can-tron r4 · bang-hang-theo-dia-ly r3, r4, r5 · bo-truong-theo-loai-hinh r5 · dan-tu-excel r4,
  r5 · ghep-cot-noi-ro-ly-do-chan r4 · ho-so-can r3 · hom-nay r3 · khoa-nguoi-ban-giao r4 · luoi-va-o-theo-kieu r3 ·
  nap-tep-doc-dung-hinh-dang r5 · ngan-chi-tiet-ghim-thanh-cot r4 · nhap-excel r5, r6, r7, r8, r9, r10, r11, r12 ·
  sua-go-xoa-du-lieu r5, r6, r7, r8, r9, r11, r12 · sua-tin-rao-cat-gia-1024 r2 · ten-du-an-can-cho-ra-mat r2 ·
  them-can-tren-luoi r4 · tin-rao-giu-gia-tri-rieng r4.
- F-thước: bang-hang-theo-dia-ly r7 · ci-db-chia-phan-tren-may r2, r3, r4 · cot-trai-mot-kieu r2, r3 ·
  dang-nhap-bao-thieu-ma-lan-sau r2, r3 · dung-he-theo-figma r3 · english-route-names r3 ·
  loi-dua-ban-noi-dung-loi-goc r2 · nhap-tep-khi-may-chu-loi r4.
- H: dung-he-theo-figma r5, r6 · khung-luoi-va-ngan-chi-tiet r6, r7 · khung-luoi-va-ngan-chi-tiet-3 r6, r7 ·
  ngan-chi-tiet-ghim-thanh-cot r5 · nhap-tep-khi-may-chu-loi r5, r7.
- O: dang-nhap-giu-du-bo-loc r2 · dung-he-theo-figma r4 · khung-luoi-va-ngan-chi-tiet-3 r5 ·
  nap-tep-doc-dung-hinh-dang r4 · nhap-excel r4 · thap-tang-danh-muc-bang-hang r3.
- M: cot-trai-mot-kieu r4 · ho-so-can r4 · nap-tep-ghep-cot-theo-chuan r3 · nhap-tep-khi-may-chu-loi r6 ·
  thap-tang-danh-muc-bang-hang r4 · them-can-tren-luoi r3.
- R: bang-hang-theo-dia-ly r6 · bo-truong-theo-loai-hinh r6 · khoa-nguoi-ban-giao r5, r6 · sua-go-xoa-du-lieu r10.
- G: bang-hang-du-lieu-that r4 · dan-tu-excel r6 · khung-luoi-va-ngan-chi-tiet r5.
- không rõ: khung-luoi-va-ngan-chi-tiet r8.

## 10. Quyết định của chủ kho về lớp F (21/12)

Câu hỏi đặt cho chủ kho ở phiên kit: «Sửa mục ngoài hợp đồng trước khi lên thẻ Cổng Bằng chứng có phải chủ ý của
anh?» Chủ kho gõ: «Không, lên thẻ trước».

- **Kit đã đúng với quyết định này, không cần sửa kit.** `plugins/feature-loop/skills/feature-loop/SKILL.md` khối «Máy
  tự định tuyến mục ngoài hợp đồng» và khối «Ngoài hợp đồng» của Cổng Bằng chứng: sau lượt đạt, máy đưa mục nó đề xuất
  `known-limits` hay `wont-fix` vào sổ, phần còn lại lên thẻ với ba lối; lối «nâng phạm vi sửa ngay» là của người và
  thẻ ghi sẵn rằng nó đắt.
- **Chỗ lệch nằm ở luật của đợt điều phối bên kho tiêu thụ**, tệp
  `onehub-inventory/.acceptance-runs/dieu-phoi-studio/LUAT.md` (git bỏ qua, phiên giám sát giữ): luật 44 gạch «không
  hỏi, không trình lại» mục (c) cho dãy siết bài đo mà không hỏi, và phiên giám sát quen lệnh «sửa trong hàng» sau
  lượt đạt. Luật 44 viết cho việc trước Cổng Phạm vi lần đầu; nó không nói gì về lúc hồ sơ đã đạt, nên được áp cả ở
  đó.
- Phiên giám sát đã tự ghi một nửa ngày 21/12 (bộ nhớ của kho tiêu thụ, `passed-round-limits-go-on-card`): nhận đề
  xuất ghi hạn chế của lượt chấm. Nửa còn lại — không sửa VẬT theo mục ngoài hợp đồng trước thẻ — chưa có chữ.
- **Đã vào luật đợt 21/12, 00:26Z.** Chủ kho gõ ở phiên giám sát; phiên ấy ghi thành luật 47 của `LUAT.md` («Sau lượt
  chấm ĐẠT, chủ kho định tuyến trên thẻ», kèm nguyên văn) và sửa luật 44: vế (c) chỉ áp trước lượt chấm ĐẠT đầu tiên
  của hồ sơ. Phiên kit đọc lại tệp sau khi ghi; dãy K báo nhận 00:27Z. Phiên kit không sửa luật đợt.
- Luật 47 là luật của MỘT đợt, ở tệp git bỏ qua: đợt kế không tự thừa hưởng nó. CHƯA BIẾT luật mẫu của kit cho đợt
  mới (`plugins/dispatch`) có cần câu tương đương không; chưa đo đợt nào khác.

Số để đếm sau khi luật đợt đổi: lượt lớp F (mục 9) ở các hồ sơ mở sau 21/12. Ngưỡng nghĩ tới một răng trong kit
(lượt chấm mới sau một lượt đạt đòi một dòng sổ `gate2` chọn sửa): từ 5 lượt lớp F trở lên ở các hồ sơ ấy. Răng ấy là
CỘNG, cần chủ kho duyệt đích danh.

## 11. Trước và sau luật «thử trước s4» của kho (đếm 21/12)

Kho tiêu thụ tự đặt luật 42 của đợt ngày 11/12 (chạy thử eval máy trước khi xin khoá chấm). Tách 370 lượt chấm theo
mốc 11/12 15:00Z, dùng lại bảng xếp lớp của mục 8 và 9:

| | Trước (260 lượt) | Sau (110 lượt) |
|---|---|---|
| REJECT chỉ hạ tầng, cả sáu lớp | 51 (19,6%) | 13 (11,8%) |
| trong đó chạy lại là xanh (P1 chắc + có thể) | 18 | 3 |
| trong đó đỏ tất định ngoài vật (P2) | 21 | 4 |
| Lớp F «đạt rồi, sửa theo phát hiện, chấm lại» | 27 (10,4%) | 18 (16,4%) |

Đọc: phần hạ tầng đã giảm nhờ luật của chính kho, không nhờ kit; lớp F thì tăng. Vì thế khe C và bước «thử trước
lượt» chưa có cỡ để dựng trong kit, và lớp F là chỗ phải theo dõi sau luật 47. Giới hạn: một kho, một mốc thời gian,
nhiều thứ khác cũng đổi trong cùng quãng (kit 3.7.0 → 3.10.0, thêm máy chấm).

## 12. Các kho khác có cùng hình dạng không (đếm thô 21/12)

Đếm từ dòng `round-tally` của `run-log.jsonl` ở mọi kho có `_acceptance/config.yaml` trên máy phiên kit. Không cần
công cụ riêng của kho nào.

| Kho | Hồ sơ có lượt chấm | Lượt | Lượt sau một lượt PASS | Hồ sơ quá ba lượt (lượt vượt) |
|---|---|---|---|---|
| crm | 354 | 812 | 122 (15%) | 51 (91) |
| delivery-loop (kho kit) | 229 | 543 | 112 (21%) | 27 (61) |
| onehub-inventory | 199 | 595 | 105 (18%) | 52 (151) |
| onehub-quy-hang | 172 | 350 | 70 (20%) | 11 (17) |
| inventory-plug-run | 135 | 397 | 60 (15%) | 32 (92) |

Đọc: «chấm lại sau khi đã đạt» chiếm 15–21% số lượt ở mọi kho, không riêng kho đã đo. Giới hạn: phép đếm này chỉ thấy
HÌNH DẠNG; nguyên nhân từng lượt mới đọc ở một kho (mục 9). Vài kho chép lịch sử của nhau (kho kit và kho kit tên cũ;
`inventory-plug-run` và `onehub-inventory`), nên không cộng các dòng lại. Cách đếm khác mục 2 (ở đó chỉ 97 hồ sơ có sổ
vòng), nên số của `onehub-inventory` ở hai mục không so trực tiếp được.

Nơi lớp bảo vệ đang sống, lúc ghi: luật 42, 44, 47 và các lệnh 21/12 nằm ở tệp luật của MỘT đợt ở MỘT kho, git bỏ
qua. Luật mẫu của gói điều phối (`plugins/dispatch/scripts/mau/LUAT.md`) không có câu nào về chạy thử trước lượt chấm,
về việc sau lượt đạt, hay về siết bộ đo. `s4-args.mjs` không chặn lượt thứ tư; trần ba lượt là chữ trong SKILL và một
khối trên thẻ.

## 13. Bản nháp bốn điều cho luật mẫu của gói điều phối (chủ kho quyết 21/12: «Đưa vào luật mẫu»)

Đây là ĐẦU VÀO cho một vòng, chưa phải vật. Tệp `plugins/dispatch/scripts/mau/LUAT.md` nằm ngoài vùng tài liệu của
`risk_tiers.t1_skip_globs`, nên cổng CI đòi PR mang một hồ sơ `_acceptance/<slug>/`. Tiền lệ: vòng
`khuon-luat-dot-khop-goi` (11/12) cũng chỉ sửa chữ của tệp này và đi trọn một vòng.

Gốc cho ô của vòng: `onehub-inventory/_acceptance/nhan-can-va-doi-nguoi-giu/` (ca 18d).

### Chữ nháp (đã bỏ số luật, tên máy và tên hồ sơ của kho đã đo)

Mục mới `## Lượt chấm của dãy`, đặt trước «Mời người ở cuối lượt», trong một khối marker riêng:

1. **Chạy thử trước khi xin khoá `s4`.** Dãy chạy mọi eval loại `test` và `script` của hồ sơ, đúng nguyên văn lệnh
   trong `evals.yaml`, trên đúng đỉnh sẽ chấm. Còn lệnh đỏ thì chưa xin khoá. Lượt chạy thử không phải bằng chứng: không
   ghi vào `run-log.jsonl`, không ghi vào `evidence/`, thẻ không trích nó. Eval gọi mô hình, eval `ui-check` và
   `judgment` không chạy thử. Khi xin khoá, dãy báo giám sát một dòng: đỉnh, số lệnh đã chạy thử, số đạt.
2. **Sau một lượt chấm đạt, mục ngoài hợp đồng lên thẻ trước.** Dãy và giám sát không sửa vật, không sửa bộ đo, không
   xin lượt chấm mới cho tới khi chủ kho định tuyến từng mục trên thẻ Cổng Bằng chứng. Chỉ mục chủ kho chọn «sửa» mới
   sinh lượt. Mục chạm mất dữ liệu hay dữ liệu cá nhân đứng đầu thẻ với khuyến nghị «sửa».
3. **Giám sát không đổi một hạn chế thành việc.** Người chấm đề xuất ghi hạn chế thì đề xuất ấy lên thẻ nguyên văn.
   Giám sát không bác nó thay chủ kho và không giao việc siết bộ đo sau lượt đạt.
4. **Chỉ trình lại Cổng Phạm vi khi nghĩa của điều đã duyệt đổi.** Trình lại: hành vi hay phạm vi mới, thu hẹp phạm
   vi, quyền hay dữ liệu cá nhân đổi, bỏ tiêu chí hay eval, mọi thay đổi làm một phép đo dễ qua hơn. Không trình lại,
   ghi một dòng vào `decisions.jsonl` và báo chủ kho một dòng: chỉ sửa cách chạy một lệnh mà lệnh vẫn đo đúng điều cũ.
   Không chắc thuộc đường nào thì hỏi chủ kho một câu.

### Bốn điều vòng phải giải, đọc từ mã và sách 3.10.0

- **Điều 1 ngược một câu của sách vòng.** SKILL của feature-loop, bước cuối S3: «KHÔNG tự chạy evals trong main loop».
  Câu ấy giữ cho người làm khác người chấm. Lượt chạy thử không chấm và không để lại bằng chứng, nên điều ấy vẫn giữ;
  nhưng hai tệp của kit phải nói khớp nhau, không để dãy đọc thấy hai lời trái.
- **Điều 1 thêm giờ máy cho mọi lượt của mọi kho.** Hạt giống 15/12
  (`2026-12-15-hat-giong-chay-thu-lenh-eval-truoc-luot.md`) đã cân một bước máy tương tự và xếp nó sau «vật của kho
  tự lo». Ở đây là một điều luật của đợt, không phải bước máy của lượt chấm; vòng phải nói rõ khác biệt ấy.
- **Điều 4 chạm nghĩa của chữ ký.** Sách vòng viết: bỏ một tiêu chí là sửa hợp đồng rồi duyệt lại; gói có móc chặn
  quanh bằng chứng. Luật mẫu không được dặn một việc mà móc chặn. Điều này ở kho đã đo bị sửa hai lần trong sáu ngày
  (16/12, 21/12).
- **Cả bốn là lời.** Hiến pháp cấm lấy lời dặn làm nghiệm: mỗi điều vào luật mẫu phải khai giới hạn kèm một ngưỡng
  đang đếm. Số đếm sẵn có: «lượt sau một lượt đạt» đọc được từ `round-tally` của mọi kho (mục 12).

### Sửa một câu đã nói với chủ kho

Lời «cả bốn đều có số trước và sau» là sai. Chỉ điều 1 có (mục 11: lệnh máy đỏ ngay lượt đầu 21 → 4). Điều 2 và 3
vào luật của đợt hôm nay, chưa có lượt nào sau nó. Điều 4 chỉ có một chuỗi ca (bốn lần trình lại trong hai ngày) và
không có số sau. Điều 2 và 3 khớp sẵn với thiết kế của kit (khối «Ngoài hợp đồng» của sách vòng), nên rủi ro thấp dù
chưa có số. Điều 4 là điều ít căn cứ nhất.
