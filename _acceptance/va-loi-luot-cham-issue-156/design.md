# Vá bốn lỗi của lượt chấm — issue 156

Ngày 21/12/2026 · hạng T2 · mặt chạm: `cli`, `docs` · hồ sơ `_acceptance/va-loi-luot-cham-issue-156/`.

## Ý định và vì sao

Kho tiêu thụ onehub-inventory gửi issue 156 sau đợt chạy 20/12: sáu chỗ lượt chấm của kit tự làm hỏng mình. Phiên
phân tích 21/12 đếm trên 97 hồ sơ (`docs/plans/2026-12-21-hat-giong-luot-cham-dot-vi-thuoc-va-hang-cho-gop-18d.md`,
PR 159) kết luận: chưa dựng cơ chế mới, sửa các lỗi đã có ca thật. Vòng này sửa bốn lỗi thuần. Người hưởng: phiên chấm
của mọi kho tiêu thụ — bớt lượt chấm đốt vì chính kit (dòng 3 của năm dòng số), bớt giờ máy chạy lại điều đã biết
(dòng 4–5). Nguyên tố: «bằng chứng không tự dối» — nhãn đỏ của lượt đối chứng phải nói về mã, không nói về cách kit
dựng thư mục.

«Lượt đối chứng» = làn chạy lại lệnh eval trên commit gốc trong một worktree riêng (`agk-baseline.*`) để biết eval có
phân biệt mã cũ với mã mới không. «Mang sang» = dùng lại kết quả xanh của một lần chấm trước thay vì chạy lại. «Lần
chấm» = một lần gọi workflow chấm; một lượt (round) có thể gồm nhiều lần chấm khi lần đầu bị chặn vì hạ tầng.

## Mục tiêu · không làm · điều sẽ là thất bại

Mục tiêu: bốn lỗi dưới đây hết tái diễn, mỗi lỗi có ca thử đỏ trên mã trước vòng và xanh sau vòng.

Không làm: mục 2 của issue (chuyển `diffBase` cho eval qua biến môi trường) và mục 6 (khe máy phụ nằm không) — thêm
hành vi, cần chủ kho duyệt đích danh; mọi thứ trong `plugins/dispatch`; cơ chế «chạy lại riêng một lần»; «đỏ sẵn trên
nền»; cách đếm trần lượt.

Thất bại dù ca thử xanh: một kho không gặp sự cố bị đổi phán quyết; đường phán quyết của lượt chấm (tìm lỗi → phản bác
→ REJECT) đổi thành phần; thêm một lượt gọi người.

## Ràng buộc

- Sửa vì sự cố của một kho phải cân trên mọi kho: mỗi bản sửa nêu kho không gặp sự cố được gì, mất gì (bảng cuối).
- Đổi khuôn vật máy-đọc phải có đường đọc-cũ: sổ chạy (`run-log.jsonl`) và đầu ra lượt đối chứng của bản trước vẫn đọc
  được như cũ.
- Kịch bản lượt đối chứng không dùng `rm`/`rmdir` (bộ canh của công cụ từ chối); lời gọi Bash của tác tử có trần 600
  giây, trần tổng của lệnh là 480 giây.
- Ca âm tính có đối chứng dương và ghim đúng thông điệp; fixture do mã sinh; khuôn bên viết → bên đọc đo khứ hồi.

## Bốn lỗi: mã hôm nay, cách sửa, lối đã bỏ

### L1 — Lượt đối chứng đỏ giả vì phụ thuộc là liên kết (mục 3)

Hôm nay (`plugins/feature-loop/workflows/acceptance-verify.js:1208`): mọi `node_modules` của cây đang kiểm được nối
vào worktree đối chứng bằng `ln -s`; lỗi của `ln` bị nuốt. Trình đóng gói không theo liên kết ra ngoài gốc (Turbopack)
dừng ngay, lệnh thoát khác 0, và `baselineStatus` (dòng 2215–2220) đọc mã thoát ấy thành `red` — thẻ Cổng Bằng chứng
đếm nó là «eval phân biệt».

Sửa, hai vế:

**L1a — dựng phụ thuộc bằng bản sao chép-khi-ghi.** Với mỗi `node_modules`, kịch bản thử theo thứ tự: (1)
`cp -R --reflink=always` — GNU: chép-khi-ghi hoặc lỗi ngay; BSD: cờ lạ, lỗi ngay; (2) chỉ khi `uname -s` là `Darwin`
và nguồn với đích cùng ổ đĩa (`stat -f %d`): `cp -cR` — trên GNU `cp -c` là cờ khác (sao thường), nên ngoài Darwin
không bao giờ gọi; (3) không được thì `ln -s` như hôm nay. Bước sao có trần riêng 60 giây cho cả lượt, tính TRONG trần
tổng 480 giây (thời gian tường tối đa của làn không đổi); quá trần thì dừng `cp`, đổi tên bản sao dở sang
`.agk-mt-hong.<k>` trong chính worktree (không `rm`), rồi nối liên kết. Mỗi thư mục in một dòng dấu
`__BL_MT <sao|lien-ket|vang> <đường>`. Bản sao nằm trong worktree đối chứng nên bước dọn sẵn có
(`git worktree remove --force`) xoá luôn nó. Số đo 21/12 trên máy này (APFS): 61 223 tệp · 1,0 GB → 11 giây; 155 142
tệp · 2,7 GB → 32 giây, không chiếm thêm đĩa.

**L1b — bên đọc biết môi trường.** `docBaseline` đọc dấu `__BL_MT`. Lệnh thoát khác kỳ vọng trên lượt đối chứng mà
phụ thuộc **không dựng được** (`vang`) → «không so được» (`baseline: n-a`, lý do có tên ở mục «Baseline khong do» và
dòng `baseline-khong-do` của sổ chạy). Phụ thuộc **nối liên kết** (`lien-ket`) mà lệnh thoát khác kỳ vọng → câu Hỏi-1
dưới đây. Xanh thì vẫn xanh ở mọi trường hợp; phụ thuộc là bản sao thì đỏ vẫn là đỏ; đầu ra không có dòng `__BL_MT`
nào (kịch bản bản trước, hoặc kho không có `node_modules`) đọc như cũ.

Đầu ra có nhiều dòng dấu (kho nhiều gói: `node_modules` gốc sao xong, hết trần, gói con nối liên kết): **dấu xấu nhất
thắng** cho cả lượt — `vang` trên `lien-ket` trên `sao`. Bộ đọc không đoán lệnh nào dùng thư mục nào.

**Hỏi-2 (chỉ chủ kho quyết — phản biện context sạch nêu).** Bản sao chép-khi-ghi bật cho **mọi kho** ngay từ bản này
(A, khuyến nghị), hay chỉ khi kho bật một khoá trong `_acceptance/config.yaml` (B)? A: lượt đối chứng sinh ra để so
trên môi trường giống cây thật, không kho nào phải biết mà bật; giá: mọi kho có `node_modules` trên máy chép-khi-ghi
được trả thêm 11 giây (61 nghìn tệp) tới 32 giây (155 nghìn tệp) mỗi lượt đối chứng, và kho trên khoảng 290 nghìn tệp
(suy từ số đo) đốt đủ trần 60 giây rồi vẫn về liên kết. B: kho không bật trả 0 giây; giá: kho dùng trình đóng gói
không theo liên kết chỉ nhận «không so được» tới khi biết mà bật, và kit thêm một khoá cấu hình phải nuôi. Hợp đồng
nháp theo A; chọn B thì AC-1 và AC-2 chỉ áp khi kho khai khoá, kho không khai giữ kịch bản như trước vòng.

**Hỏi-1 (chỉ chủ kho quyết).** Trên máy không chép-khi-ghi được (Linux ext4, CI), lượt đối chứng vẫn nối liên kết.
Lệnh đỏ ở đó: (A, khuyến nghị) ghi «không so được» kèm lý do — kit không khai «eval phân biệt» trên một môi trường nó
biết là khác cây thật; giá: kho có `node_modules` chạy ở máy ấy mất nhãn đỏ dù phần lớn là đỏ thật. (B) giữ `red`, thêm
một dòng cờ «phụ thuộc nối liên kết»; giá: kho dùng trình đóng gói không theo liên kết ở máy ấy vẫn nhận đỏ giả. Nhãn
này không vào phán quyết ở cả hai lối. Hợp đồng nháp theo A.

Lối đã bỏ: sao thường (`cp -R`) khi không chép-khi-ghi được — 2,7 GB mỗi lượt, vượt trần; cài lại phụ thuộc trong
worktree — phút, cần mạng; nhận diện câu lỗi của Turbopack trong nhật ký — neo vào từ vựng của một công cụ, trái luật
«neo vào khuôn kit định nghĩa»; khoá cấu hình bật theo lựa chọn — kho gặp sự cố phải biết mà bật, còn mặc định vẫn dối.

### L2 — Thử lại cùng lượt không mang được eval xanh của chính lần bị chặn (mục 5a)

Hôm nay (`plugins/feature-loop/scripts/carry-plan.mjs`): `plan()`, `planSuites()` lấy nguồn là các dòng có
`round === round − 1`; `planInputs()` lấy `round < round`; CLI từ chối `--round` nhỏ hơn 2. Lần chấm của lượt N bị
chặn vì hạ tầng sau khi đã chạy xanh phần lớn eval thì lần thử lại của lượt N chạy lại tất cả.

Sửa: nguồn là **lần chấm gần nhất** — dòng `round-tally` cuối cùng có lượt ≤ lượt đang lập kế hoạch, các dòng eval và
bộ test khớp `ts` của nó. Lần chấm ấy đã chứa cả dòng mang từ lượt trước nên không mất gì so với cách cũ. Sổ đời cũ
không có `round-tally` hay `ts` → đọc theo `round − 1` như trước. `planInputs` nhận cả lượt hiện tại. CLI nhận
`--round` từ 1. `s4-args.mjs`: dòng «thử lại CÙNG round» in thêm sha của lần bị chặn; lần thử lại — kể cả ở lượt 1 —
nhận `--carry-anchor <sha ấy>`. Không khai `--carry-anchor` ở lượt 1 thì như hôm nay (chạy lại hết, thoát 0). SKILL.md
thêm một câu ở đoạn BLOCKED. Dòng mang trong cùng lượt ghi `carried_from_round` bằng chính số lượt; đã soát các bên
đọc, không bên nào đòi số ấy nhỏ hơn lượt.

Lối đã bỏ: ghi một tệp trạng thái riêng cho lần bị chặn — nguồn thứ hai cạnh sổ chạy; để tác tử tự nhớ kết quả — dặn
bằng lời.

### L3 — Mang sang chỉ xét tệp đổi từ neo, không từ sha của dòng gốc (mục 5b)

Hôm nay: `s4-args.mjs:692` tính `deltaFiles = git diff --name-only <neo>..HEAD`; `plan()` so `paths` của eval với
đúng danh sách ấy. Sha của dòng gốc (`shaGoc`, dòng 296–300) mới chỉ dùng để soát định nghĩa eval có đổi không. Khi
neo khác sha gốc — hồ sơ đã ghim lại rồi mở lượt delta, hoặc neo gõ tay — một eval có tệp trong `paths` đổi giữa sha
gốc và neo vẫn được mang: xanh không còn chứng cho cây hiện tại.

Sửa: `plan()` nhận thêm hàm `tepDoiTu(sha)` (CLI dựng bằng `git diff --name-only <sha> HEAD`, lọc bằng cùng bộ lọc
vật-ngoài-hồ-sơ với `deltaFiles`). Eval chỉ mang khi `paths` không chạm **cả** tệp đổi từ neo **lẫn** tệp đổi từ sha
gốc. Sha gốc không đọc được → chạy lại, lý do có tên (cùng nếp với khối `DINH-NGHIA-DOI`). Dòng gốc không có `sha`
(sổ đời cũ) → chỉ xét từ neo như trước. Bộ test (`planSuites`) theo cùng luật: chỉ mang khi `suite_paths` của nó
không chạm cả tệp đổi từ neo lẫn tệp đổi từ sha của dòng gốc. `s4-args` là nơi dựng `tepDoiTu` cho lượt chấm thật —
ca đo đi qua chính `s4-args`, không chỉ qua CLI của `carry-plan`.

Lối đã bỏ: bắt neo phải bằng sha gốc — chặn đúng ca hợp lệ (lượt delta sau ghim lại); bỏ neo, chỉ dùng sha gốc — đổi
nghĩa của `--carry-anchor` mà SKILL và kho tiêu thụ đang dùng.

### L4 — Eval giao diện không khai `ref`, và tệp chạy của tác tử chấm giao diện (mục 1 và 4)

**L4a.** Hôm nay (`s4-args.mjs:229–244`): chỉ eval có `cmd` nhận `ref` (hoặc `refKhongNguon`). Eval `ui-check` không
có `cmd` nên không có gì; bước chốt `chotVerifier` (`acceptance-verify.js:484–504`) bỏ qua nó, tác tử tổng hợp tự điền
`verifier:` và lưới L2 (`isAuthenticVerifier`, `evidence-core.cjs:1163–1211`) có thể chặn. Đo 21/12 trên các kho
(chỉ đọc): eval `ui-check` không khai `ref` là thường lệ — crm 363/363, onehub-quy-hang 262/262, onehub-inventory
85/124, inventory-plug-run 65/81; giá trị `verifier:` các báo cáo đang mang: `config:executors.ui-check`,
`config:executors.design.ui_check`, `config:capture.ui`. Lưới L2 chỉ nhận `config:<khoá>` giải được trong cấu hình
của kho, hoặc đường tệp lệnh có thật.

Sửa: với eval `ui-check` không khai `ref`, `s4-args` đặt `ref` bằng khoá **đầu tiên** trong thứ tự
`config:executors.ui-check` → `config:executors.design.ui_check` → `config:capture.ui` mà **chính bên đọc L2 nhận**
(gọi `isAuthenticVerifier`, không chép luật). Không khoá nào giải được → để nguyên như hôm nay (không `ref`, không
`refKhongNguon`) và in đúng một dòng cảnh báo gọi tên eval và cách sửa (khai `ref:`); thoát 0. Eval tự khai `ref`:
giữ. `chotVerifier` không đổi — nó đã chép `ref` vào `verifier:`.

Lối đã bỏ: `s4-args` dừng khi thiếu `ref` — gãy gần như mọi hồ sơ có eval giao diện ở mọi kho; ghi «không có nguồn» —
lưới L2 không nhận chữ ấy.

**L4b.** Hôm nay: lời giao tác tử chấm giao diện (dòng 1662) cấm ghi «file evidence (frame, html, network)» dưới
`_acceptance/` nhưng không nêu tệp chạy (kịch bản, cấu hình, tệp spec), và không có gì do máy giữ: ca onehub-inventory
20/12 tác tử ghi tệp chạy vào `_acceptance/<slug>/evidence/runner/`. Sửa: (1) lời giao nêu đích danh tệp chạy → chỗ
tạm của lượt (`UI_TAM`); (2) lệnh chép khung do kit sinh in thêm một dòng dấu cho mỗi tệp **chưa theo dõi** dưới
`_acceptance/<slug>/evidence/`, ghi sau lúc lượt bắt đầu, không phải khung vừa chép → nhãn tự xưng trên kết quả giao
diện, một dòng log, và **một dòng do máy chèn vào báo cáo bằng chứng** nêu đường tệp (báo cáo là nơi người đọc thấy;
cùng nếp với dòng máy chèn của hồ sơ eval-chay-dung-moi-truong). Không chặn, cùng nếp với nhãn `NHAN_GHI_THANG` đã có. Lối đã bỏ: để phán quyết REJECT khi có
tệp lạ — đổi đường phán quyết; tự dời tệp — máy đụng vật tác tử viết mà không ai xem.

## Kho không gặp sự cố: được gì, mất gì

| Bản sửa | Được | Mất |
|---|---|---|
| L1a | Lượt đối chứng chạy trên thư mục thật, lệnh ghi vào `node_modules/.cache` không chạm cây đang kiểm | Trên máy chép-khi-ghi được: thêm khoảng 10–30 giây cho làn đối chứng (làn phụ, chạy song song), tính trong trần 480 giây |
| L1a, kho rất lớn | Như trên khi sao kịp | Kho trên khoảng 290 nghìn tệp: đốt đủ trần 60 giây mỗi lượt đối chứng rồi vẫn về liên kết — tệ hơn hôm nay 60 giây |
| L1b | Nhãn đỏ chỉ còn khi môi trường đối chứng đáng tin | Theo Hỏi-1 lối A: kho có `node_modules` ở máy không chép-khi-ghi được mất nhãn đỏ của lượt đối chứng |
| L2 | Thử lại sau khi bị chặn vì hạ tầng không chạy lại eval đã xanh | Không — không khai `--carry-anchor` thì như cũ |
| L3 | Xanh mang sang luôn chứng cho cây hiện tại | Lượt delta sau ghim lại chạy lại eval máy có `paths` đổi giữa sha gốc và neo |
| L4a | Báo cáo mang `verifier:` do máy chốt cho eval giao diện | Không — eval tự khai `ref` giữ nguyên; kho không có khoá nào nhận một dòng cảnh báo |
| L4b | Tệp chạy lạc vào hồ sơ được gọi tên trên kết quả | Không — nhãn không chặn |

## Đo

Một tệp ca mới `tests/scripts/va-loi-luot-cham-issue-156.test.mjs` (node:test), tên ca mang mã tiêu chí («VL-01 …» đo
AC-1); `rang/chay.sh AC-n` của hồ sơ chạy đúng các ca của tiêu chí và đòi từng tên ca có dòng TAP «ok». Kịch bản lượt
đối chứng và lệnh chép khung rút từ lời gọi thật của workflow (qua `tests/workflows/harness.mjs`) rồi chạy bằng bash
thật trên kho git tạm do mã sinh. Máy CI (Linux ext4) không chép-khi-ghi được, nên các ca của L1 dùng một `cp` thế
trong PATH để đi cả hai nhánh ở mọi máy, và một ca «tự xưng» dò khả năng thật của máy rồi đòi đúng kết cục tương ứng
(`sao` trên máy chấm APFS). Mỗi ca «-do» chạy chính phép đo trên bản sao gói bị tiêm lỗi, sau khi bản lành xanh trên
cùng fixture, kiểm bước tiêm đã đổi tệp và ghim thông điệp. Đường phán quyết: AC-8 so phán quyết và danh sách mục giữa
các biến thể nhãn.

## Phần để người dựng quyết

Tên biến trong kịch bản, chỗ đặt hàm, cách `s4-args` nạp `isAuthenticVerifier` (đã có tiền lệ ở bước đặt `ref` cho
lệnh chữ), chỗ chèn dòng máy vào báo cáo cho tệp lạ; `baselineTron` (kết quả đối chứng có được mang sang lượt sau) giữ như hôm nay.
