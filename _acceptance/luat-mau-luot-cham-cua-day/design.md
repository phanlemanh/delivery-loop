# Thiết kế: luật mẫu cho lượt chấm của dãy

Ô: `_acceptance/luat-mau-luot-cham-cua-day/opportunity.md`. Hợp đồng: `contract.md` cùng thư mục.

## Vấn đề, đọc lại trên mã và số

Khuôn luật đợt của gói Điều phối (`plugins/dispatch/scripts/mau/LUAT.md`) dặn dãy cách xin và nhả khoá `s4`, nhưng
không nói gì về hai quãng quanh một lượt chấm: trước khi xin khoá, và sau khi lượt đã đạt. Hai quãng ấy là nơi lượt bị
đốt (ô, bảng năm kho): 15–40 % lượt 1 có eval máy đỏ ở lần chạy đầu; 15–20 % lượt chấm chạy sau một lượt đã đạt, phần
lớn không có người định tuyến ở giữa.

Ba điều đọc được trên mã ở `origin/main` (526cad2b):

- Bản luật của một đợt là `ghepLuat(khuôn, luật riêng)` (`plugins/dispatch/scripts/goi-dot.mjs:105`), chép một lần lúc
  mở đợt. Sửa khuôn chỉ chạm đợt mở sau.
- Bộ chặn `chan-s4` của gói chặn theo cấu trúc: Workflow chấm, và lệnh chạy `s4-args`, `repin-lane`, `duong-nen`
  (`plugins/dispatch/scripts/phan-loai-s4.mjs`). Lệnh của một eval chạy trực tiếp không bị chặn — lời dặn chạy thử không
  dặn việc bộ chặn cấm. Eval nào mà lệnh của nó gọi một trong ba script ấy thì bị chặn khi chưa giữ khoá; lời dặn nói rõ
  bỏ qua lệnh ấy.
- Sách vòng (`plugins/feature-loop/skills/feature-loop/SKILL.md`, cuối S3) viết «KHÔNG tự chạy evals trong main loop».
  Câu ấy giữ nguyên tắc người làm không tự chấm: bằng chứng phải do tác tử chấm tươi của Workflow S4 sinh. Nó không nói
  về chạy thử, nên một phiên thợ đọc cả hai tệp sẽ thấy hai lời trái nhau.

## Chữ sẽ vào khuôn

Mục mới đặt ngay trước mục «Mời người ở cuối lượt»:

```markdown
## Lượt chấm của dãy

<!-- <<<LUAT-LUOT-CHAM -->
Ba điều dưới là lời dặn: gói chưa có phép kiểm nào giữ chúng. Số để biết chúng có được giữ: số lượt chấm chạy sau một
lượt đã đạt, đọc từ dòng `round-tally` trong `run-log.jsonl` của hồ sơ. Điều 1 thì luật riêng của đợt bỏ được; điều 2
và điều 3 thì không — chỉ lời chủ kho đổi được.

1. **Chạy thử trước khi xin khoá `s4`.** Trước `xin s4`, dãy chạy từng eval loại `test` và `script` của hồ sơ, đúng
   nguyên văn lệnh trong `evals.yaml` (lệnh dạng `config:<khoá>` là lệnh của khoá ấy trong `_acceptance/config.yaml`),
   lần lượt từng lệnh, trên đúng commit sẽ chấm. Còn lệnh đỏ thì sửa, chạy lại lệnh ấy, chưa xin khoá. Eval loại
   `ui-check` và `judgment` không chạy thử; eval khai `long_running` không chạy thử trừ khi giám sát bảo. Lệnh bị lời
   chặn `chan-s4` chặn thì bỏ qua lệnh ấy, không tìm đường khác.
   <!-- <<<CHAY-THU-KHONG-CHAM -->
   Chạy thử không phải lượt chấm và không phải bằng chứng: không ghi vào `run-log.jsonl`, không ghi vào `evidence/`,
   thẻ không trích nó; lượt chấm vẫn do tác tử chấm làm sau khi dãy giữ khoá `s4`.
   <!-- CHAY-THU-KHONG-CHAM>>> -->
   Khi xin khoá, dãy báo giám sát một dòng bằng `tin BÁO`: commit, số lệnh đã chạy thử, số đạt.
2. **Sau một lượt chấm đạt, mục ngoài hợp đồng lên thẻ trước.** Dãy và giám sát không sửa vật, không sửa bộ đo, không
   xin lượt chấm mới cho tới khi chủ kho định tuyến từng mục trên thẻ Cổng Bằng chứng. Chỉ mục chủ kho trả lời «nâng
   phạm vi sửa ngay» mới sinh lượt chấm mới; mục «ghi Known limits» và «mở hợp đồng mới» không sinh lượt. Mục chạm mất
   dữ liệu hay dữ liệu cá nhân thì dãy nêu nó đầu tiên trong lời mời cổng, kèm khuyến nghị «nâng phạm vi sửa ngay».
3. **Giám sát không đổi một giới hạn thành việc.** Lượt chấm đề xuất «ghi Known limits» cho một mục thì đề xuất ấy lên
   thẻ nguyên văn. Giám sát không bác nó thay chủ kho và không giao việc siết bộ đo sau một lượt đạt.
<!-- LUAT-LUOT-CHAM>>> -->
```

Và ở sách vòng, gạch đầu dòng «S4, ghim lại, đường nền» của khối `TRONG-DOT` nhận thêm một đoạn: tệp `luat` dặn chạy
thử lệnh eval trước `xin s4` thì làm đúng điều ấy trước khi xin; rồi chính khối `CHAY-THU-KHONG-CHAM` ở trên (cùng
thân); rồi một câu: câu «KHÔNG tự chạy evals trong main loop» ở cuối S3 cấm phiên chính tự chấm thay Workflow S4, không
cấm chạy thử. Câu cuối S3 giữ nguyên — khối `TRONG-DOT` đã có luật «thắng luật cùng chỗ ở các mục sau, chỉ trong vòng
này», và ngoài đợt không có lời dặn chạy thử nào để khớp.

Ba chỗ chữ khác bản nháp của hạt giống, và vì sao:

| Bản nháp | Chữ vào khuôn | Vì sao |
|---|---|---|
| «hạn chế», «người chấm» | «giới hạn», «lượt chấm» / «tác tử chấm» | bảng từ của kho (`CONTEXT.md`) |
| «chọn sửa» | «nâng phạm vi sửa ngay», «ghi Known limits», «mở hợp đồng mới» | đó là ba câu thẻ Cổng Bằng chứng dạy người gõ; khuôn dùng đúng chữ ấy để dãy khớp câu trả lời với việc phải làm |
| «đứng đầu thẻ với khuyến nghị sửa» | «dãy nêu nó đầu tiên trong lời mời cổng, kèm khuyến nghị» | thẻ do máy dựng; vòng này không sửa hành vi máy, và lời mời cổng là thứ dãy tự viết |

Thêm hai câu bản nháp chưa có: eval khai `long_running` không chạy thử (chạy nặng ngoài khoá là thứ khoá `s4` sinh ra
để ngăn), và lệnh bị `chan-s4` chặn thì bỏ qua.

## Lựa chọn

**B. Bước máy trong lượt chấm — máy đã loại.** Hạt giống 15/12 đã cân: thêm giờ máy cho mọi lượt của mọi kho, kể cả
vòng chạy ngoài đợt, và kho không từ chối được nếu không thêm khoá cấu hình. Đề bài cũng cấm sửa hành vi máy trong vòng
này.

Giữa hai lối còn lại là lựa chọn của chủ kho (Hỏi-1), vì nó cân giờ máy của mọi kho với việc lời dặn có tới nơi không:

**A. Lời dặn trong khuôn luật đợt, mặc định có (khuyên).** Không lệnh nào đổi hành vi. Chỉ đợt mở sau mốc nhận. Giá:
mọi đợt mở bằng khuôn mới chạy mỗi lệnh eval máy hai lần, kể cả ở kho chưa từng có sự cố. Căn cứ của lối này là lời chủ
kho «Đưa vào luật mẫu», không phải một luật đã khai — nên nó là câu hỏi, không phải máy quyết.

**C. Đoạn mẫu trong sách hướng dẫn của gói, đợt nào muốn thì chép vào luật riêng.** Đúng thứ tự «bật theo lựa chọn
trước khi đổi mặc định» của luật 26/09; không kho nào trả giá khi không chọn. Giá: lời dặn không tới phiên thợ nào nếu
giám sát không chép — mà giám sát là bên điều 2 và 3 ràng.

**Ai bỏ được điều nào.** Điều 1 là chuyện giờ máy của đợt: giám sát bỏ được bằng một dòng luật riêng (kho có eval máy
nặng, hay máy đang nghẹt). Điều 2 và điều 3 giữ quyền định tuyến của chủ kho ở Cổng Bằng chứng; để giám sát bỏ được
chúng bằng luật riêng là để chính bên bị ràng tự tháo ràng — một luật riêng «mục mức thấp thì sửa ngay rồi chấm lại» sẽ
hợp lệ và là đúng hành vi của ca gốc. Nên khuôn nói thẳng: hai điều ấy chỉ lời chủ kho đổi được. Vế này nằm trong câu
Hỏi-1 để chủ kho thấy và đổi được.

### Vì sao điều 1 là luật của đợt chứ không phải bước máy của lượt chấm

Hạt giống 15/12 xếp bước máy sau «vật của kho tự lo». Điều 1 chính là vế «vật của kho tự lo»: dãy chạy lệnh của chính
hồ sơ mình trước khi xin người khác chấm; kit không chạy gì thay kho. Ba khác biệt đo được:

- **Chỗ áp:** chỉ trong đợt — nơi một lượt đỏ ở lần chạy đầu giữ khoá `s4` độc quyền và cả hàng chờ trả giá. Vòng chạy
  ngoài đợt không đọc tệp luật đợt.
- **Thứ chạy:** chỉ eval `test` và `script` của chính hồ sơ, không bộ suite của kho; không eval gọi mô hình hay giao
  diện; không eval khai `long_running`.
- **Ai từ chối được:** giám sát của đợt, bằng một dòng luật riêng. Bước máy thì không ai trong đợt tắt được.

Giá: mỗi lệnh eval máy chạy hai lần (chạy thử, rồi trong lượt chấm). Được: lượt 1 không giữ khoá để phát hiện điều một
lệnh không khoá đã thấy. Số ở kho đã thử: lượt trả lại chỉ vì hạ tầng 19,6 % → 11,8 %.

### Điều 4 — lựa chọn của chủ kho (Hỏi-2)

Bản nháp có điều thứ tư: «Chỉ trình lại Cổng Phạm vi khi nghĩa của điều đã duyệt đổi». Ba lối:

1. **Để sau — ghi hạt giống kèm ngưỡng (khuyên).** Khuôn mang ba điều. Điều 4 vào
   `docs/plans/2026-12-21-hat-giong-trinh-lai-cong-pham-vi-khi-nghia-doi.md` với nguyên văn dưới và ngưỡng mở.
2. **Đưa vào khuôn.** Khuôn mang bốn điều; AC-1 đổi «ba» thành «bốn»; thêm một ngưỡng (số hồ sơ có từ hai dấu duyệt
   Cổng Phạm vi).
3. **Bật theo lựa chọn.** Nguyên văn dưới vào sách hướng dẫn của gói (`plugins/dispatch/README.md`) như một đoạn mẫu;
   giám sát của đợt nào muốn thì chép vào luật riêng. Khuôn mang ba điều.

Nguyên văn điều 4 dùng cho cả ba lối:

> **Chỉ trình lại Cổng Phạm vi khi nghĩa của điều đã duyệt đổi.** Trình lại: thêm hay bớt hành vi hoặc phạm vi, quyền
> hay dữ liệu cá nhân đổi, bỏ một tiêu chí hay một eval, mọi thay đổi làm một phép đo dễ đạt hơn. Không trình lại: chỉ
> sửa cách chạy một lệnh mà lệnh vẫn đo đúng điều cũ — dãy ghi một dòng vào `decisions.jsonl` và báo chủ kho một dòng;
> dòng ấy lên thẻ Cổng Bằng chứng ở khối quyết định chưa duyệt. Không chắc thuộc đường nào thì hỏi chủ kho một câu.

Vì sao khuyên để sau:

- **Ít căn cứ nhất.** Một chuỗi ca (hàng 18b trình Cổng Phạm vi bốn lần trong hai ngày), không có số sau; chữ của nó ở
  kho duy nhất đang dùng bị sửa hai lần trong sáu ngày. Đưa chữ còn đang đổi vào khuôn thì mỗi lần sửa là một mốc phát
  hành mà mọi kho phải nhận.
- **Sai tầng.** Điều này nói về nghĩa chữ ký Cổng Phạm vi của mọi vòng, kể cả vòng ngoài đợt. Tệp luật đợt là tệp giám
  sát được sửa, mà chính khuôn xếp «chữ ký ở cổng» và «phạm vi» vào vùng giám sát không bao giờ có quyền. Chỗ đúng của
  nó, nếu đưa vào kit, là sách vòng — một vòng khác, có ADR.
- **Người làm tự xếp loại phép đo của mình.** Vế «lệnh vẫn đo đúng điều cũ» do chính dãy phán. Lưới hiện có: dòng sổ ghi
  sau dấu duyệt đã tự lên thẻ Cổng Bằng chứng ở khối chưa duyệt — tức kit hôm nay đã có đường «không trình lại» mà
  không cần lời dặn này.

Ngược lại, điều đáng cân cho lối «đưa vào»: trình lại Cổng Phạm vi có ở mọi kho (8–22 % hồ sơ có từ hai dấu duyệt), mỗi
lần là một lượt gọi người, và móc `acceptance-evidence-gate.js` không chặn gì điều này dặn — «trình lại» là hợp đồng về
`draft` rồi duyệt lại, «không trình lại» là một dòng sổ.

## Cân trên mọi kho

- **Kho không có sự cố này:** không mở đợt thì không gì đổi. Mở đợt bằng khuôn mới thì bản luật dài thêm một mục; dãy
  chạy mỗi lệnh eval máy thêm một lần trước lượt chấm. Giám sát thấy giá ấy không đáng thì bỏ điều 1 bằng luật riêng.
- **Hành vi cũ có ai đang dựa:** không lệnh nào, không khoá cấu hình nào, không khuôn dòng nào đổi. Đợt đang chạy giữ
  bản luật cũ. Kho đã có luật riêng nói cùng ý (onehub-inventory) thì luật riêng vẫn thắng.
- **Neo vào khuôn kit định nghĩa:** mục chỉ dùng tên của kit — loại eval, tên khoá, tên tệp hồ sơ, tên bộ chặn, ba câu
  định tuyến của thẻ. Bộ đo giữ điều ấy (AC-3, AC-4, AC-5).

## Lời dặn: giới hạn và ngưỡng

Cả ba điều là lời; kit không giữ chúng bằng máy. Khuôn nói thẳng điều ấy và gọi tên số đếm. Ngưỡng đếm bằng lệnh của
hồ sơ (AC-7), trên đúng các hồ sơ của đợt mở bằng khuôn mới: người chạy đưa danh sách hàng của đợt qua `--ho-so` và ngày
kho cài mốc qua `--tu`. Phiên cắt mốc phát hành kế chạy lệnh trên mỗi kho đã cài mốc và ghi số vào hồ sơ mốc; hạn đọc
đầu tiên 31/01/2027 (ô). Lệnh in `du_mau: false` khi chưa đủ mười lượt 1 — chưa đủ mẫu thì không đọc thành đạt.

| Điều | Giới hạn | Ngưỡng đang đếm | Chạm ngưỡng thì |
|---|---|---|---|
| 1 | Không máy nào thấy dãy có chạy thử; dấu duy nhất là dòng `tin BÁO` | trong mười lượt 1 đầu tiên, từ ba lượt có eval máy đỏ | mở lại hạt giống bước máy 15/12 |
| 2 và 3 | Không máy nào chặn lượt mới sau một lượt đạt | từ năm lượt chạy sau một lượt đã đạt mà không có dòng sổ Cổng Bằng chứng ở giữa | dựng răng «lượt mới sau lượt đạt đòi dòng sổ chọn sửa» — thay đổi CỘNG, chủ kho duyệt |

Điều 3 không có số riêng: nó là nửa của giám sát trong cùng hành vi điều 2 đếm.

Ba giới hạn của chính lệnh đếm, khai ngay:

- `run-log.jsonl` không mang dấu «hồ sơ này chạy trong đợt»; vì thế lệnh nhận danh sách hàng từ người chạy, không tự lọc.
- Lệnh không phân biệt lượt chạy sau một lượt đã đạt vì sửa theo một mục ngoài hợp đồng với lượt chạy lại vì bằng chứng
  cũ (nhánh chính dời) — cả hai là dòng `round-tally`. Số «không có dòng sổ ở giữa» vì thế là trần trên của hành vi điều
  2 cấm; chạm ngưỡng thì đọc từng lượt trước khi kết luận.
- Ô «lượt 1 có eval máy đỏ» chỉ tính eval `test`/`script` không khai `long_running` (thứ điều 1 bảo chạy thử); đỏ của
  eval khai `long_running` in ở ô riêng và không vào ngưỡng.

## Đo

Một tệp ca mới `tests/dieu-phoi/luat-mau-luot-cham-cua-day.test.mjs`, theo đúng khuôn của
`tests/dieu-phoi/khuon-luat-dot-khop-goi.test.mjs`: vật đo là bản luật do `ghepLuat` của gói phát ra trong lượt chạy;
mỗi ca đỏ chạy chính hàm kiểm trên một bản sao trọn thư mục bị tiêm, sau khi bản lành xanh, kiểm bước tiêm đã đổi tệp,
và ghim thông điệp. Tập loại eval rút từ `REPIN_MACHINE_EXECUTORS` của `plugins/acceptance-gate/lib/evidence-core.cjs`;
chữ định tuyến rút từ `OOC_GLOSS_NGUOI` của `plugins/acceptance-gate/lib/out-of-contract.cjs`; tên bộ chặn rút từ lời
chặn mà bộ chặn thật in. Lệnh đếm ngưỡng `rang/dem-luot-sau-dat.mjs` đọc dòng `round-tally` qua bộ đọc của kit
(`plugins/feature-loop/scripts/round-tally-read.mjs`); ca của nó chạy trên trọn `_acceptance/` thật của kho kit lấy từ
lịch sử git ở commit gốc vòng (`git archive <sha> _acceptance`), không run-log viết tay. Số kỳ vọng của ca là hàng
delivery-loop trong bảng của ô — đếm bằng một kịch bản khác, trước khi lệnh này tồn tại — nên lệnh không tự chấm mình.
Tập định danh của AC-5 tra trên cây `plugins/` ở commit gốc vòng, trước khi vòng chép khối nào sang sách vòng.

Điều bộ đo không thấy, khai ngay: bộ đo giữ CHỮ của khuôn khớp với mã của kit; nó không thấy một dãy có làm theo lời dặn
hay không — việc ấy là của hai ngưỡng ở trên.
