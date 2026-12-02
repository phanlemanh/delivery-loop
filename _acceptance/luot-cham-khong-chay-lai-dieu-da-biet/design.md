# Thiết kế — lượt chấm không chạy lại điều đã biết (`luot-cham-khong-chay-lai-dieu-da-biet`, hàng TC7)

## Vấn đề, đo lại 03/12 trên `main` (`ae30772f`)

Ba chỗ trong lượt chấm S4 chạy lại việc mà kết quả đã biết:

| Mã | Chỗ trong mã | Hệ quả |
|---|---|---|
| H2a | `s4-args.mjs:255–257` giải `feature_loop.suite_keys` thành danh sách lệnh phẳng; đầu `carry-plan.mjs` ghi «Suite commands KHÔNG thuộc phạm vi file này»; `acceptance-verify.js:813` đưa mọi lệnh bộ test vào lượt | lượt sau một lần sửa không chạm gì của bộ test vẫn chạy trọn bộ test |
| H2b | `acceptance-verify.js:1372`: nhánh lệnh eval song song và chuỗi lệnh bộ test chạy ĐỒNG THỜI | lệnh eval đỏ không dừng được bộ test; lượt trả REJECT sau khi bộ test chạy xong |
| H2c | eval máy không có chỗ khai đầu vào; `carry-plan.mjs` chỉ mang sang theo `paths` so với tệp lần sửa chạm, và chỉ từ lượt liền trước | phép đo có đầu vào đóng cứng chạy lại khi một tệp khác trong `paths` của nó đổi, hay khi lượt liền trước không chạy nó xanh |

Hai neo:

- **crm, hồ sơ `nang-kit-3-3-0`** (nhánh `onehub`): ba lượt 30/11 BLOCKED → REJECT → PASS. Sổ lượt chấm ghi bảy lệnh bộ test
  chạy ở cả ba lượt; lượt 2 có E6 mã 1 và hai lệnh bộ test mã 1 — bộ test chạy trọn dù lượt đã chắc REJECT. E6 (phép đo
  trên cây cố định, `long_running: 90`) chạy ở cả ba lượt.
- **Kho kit, hồ sơ `anh-ui-check-tren-the-ky`**: lượt 2 sửa chín dòng của một tệp test mà chạy lại đủ 11 lệnh bộ test.

Số của ô cơ hội: tác tử chạy bộ test chiếm khoảng 77 % thời gian S4 trên 284 lượt tháng 11; 79 lượt chạy sau một lần sửa
không chạm vật vẫn chạy trọn bộ test (29,9 giờ); lượt có lệnh eval đỏ vẫn chạy bộ test trước khi trả REJECT (15,7 giờ).

## Lựa chọn

Ba nhánh, mỗi nhánh bật bằng một khai báo của kho. Kho không khai gì: tệp args và lượt chấm giống bản trước từng byte.

### H2a — khoá bộ test mang sang theo `paths` của chính nó

Khoá cấu hình mới `feature_loop.suite_paths`: danh sách chuỗi `"<khoá bộ test> <glob>"`, mỗi chuỗi một glob. Một khoá có
bao nhiêu glob thì bấy nhiêu dòng. Dạng danh sách chuỗi vì bộ đọc cấu hình của kit (`resolveConfigList`) chỉ nhận tên
khoá `[\w-]+` — tên khoá bộ test có dấu chấm nên không làm khoá con được, và bộ đọc nằm ở `lib/` (đường T3, ngoài vùng).

`carry-plan.mjs` thêm phần mang sang khoá bộ test. Một khoá được mang sang khi đủ mọi điều kiện:

1. Khoá có ít nhất một dòng trong `suite_paths`.
2. Lượt có `--carry-anchor`. Lượt 1 và `--no-carry` thì không.
3. Lượt trước có dòng `SUITE-…` của đúng lệnh ấy (so chuỗi lệnh đã giải), mã 0, không `cannot_run`, `run_id` đúng hình
   dạng. Các dòng của lượt trước cùng một sha (luật sẵn có của carry-plan).
4. Không tệp nào của lần sửa khớp một glob của khoá. «Lần sửa» = `git diff --name-only <anchor>..HEAD` trừ đúng hai tệp lượt
   chấm tự ghi của hồ sơ đang chấm: `_acceptance/<slug>/run-log.jsonl` và `_acceptance/<slug>/evidence-report.md` — hằng
   `TEP_LAN_GHI` của `scripts/lib/dung-lai-model.mjs`, nhập chứ không chép. Delta này KHÔNG qua bộ lọc `laNgoaiVat` của
   eval: bộ test của kho kit đọc hồ sơ thật, nên mọi tệp hồ sơ khác vẫn tính.
5. `_acceptance/config.yaml` không nằm trong lần sửa — tệp cấu hình đổi thì không khoá nào được mang sang.
6. Cây không có thay đổi chưa commit nào ngoài đúng hai tệp lượt chấm tự ghi ở điều kiện 4 (`git status --porcelain`, gồm
   tệp chưa theo dõi) — diff giữa hai commit không thấy chúng, và bộ test của kho kit đọc cả tệp hồ sơ chưa commit.

Nguồn của khoá mang sang là dòng `SUITE-…` của lượt trước. Dòng ấy tự nó là dòng mang sang (`carried_from_round: N`) thì
lượt này chép tiếp `run_id` gốc và `fromRound` = N — báo cáo luôn trỏ lượt nơi bộ test THẬT SỰ chạy, không trỏ lượt
chỉ mang sang. Chuỗi BLOCKED → REJECT → PASS của neo crm vì thế mang được qua ba lượt.

Khoá không đủ điều kiện chạy như cũ, và `s4-args` in một dòng `<khoá> không mang sang — <lý do>` cho khoá CÓ khai `paths`
(khoá không khai im lặng, như bản trước).

Args nhận `carriedSuites: [{ key, cmd, runId, fromRound, verifiedAt }]` — khoá vắng khi không mang khoá nào. Workflow bỏ
lệnh của khoá mang sang khỏi danh sách chạy (trừ khi một eval chưa mang sang cũng dùng đúng lệnh ấy — lệnh vẫn chạy và
khoá không tính là mang sang), ghi dòng `SUITE-…` với `run_id` gốc và `carried_from_round`, thêm hàng `lenh` trạng thái
`mang-sang` vào bảng điều kiện, và nói trong báo cáo khoá nào mang từ lượt nào. Lượt không còn lệnh nào chạy thật và
không eval nào chạy mới vẫn là BLOCKED (chặn sẵn có «không có gì FRESH»).

Kho kit khai cả `_acceptance/` (luật đợt mục 8): mỗi khoá trong 11 khoá một dòng `"<khoá> **"`. Bộ test của kit đọc gần
như mọi thư mục cấp đầu (đếm tham chiếu chéo 03/12: `tests/plugins` trỏ `tests/scripts` 9 lần, `tests/workflows` trỏ cả
bốn thư mục; ba tệp dùng `git ls-files`/`git grep`), nên khai hẹp hơn mà đúng cần đo đường đọc tệp của từng khoá —
hạt giống, không phải vòng này. Với khai `**`, khoá của kit được mang sang khi lần sửa chỉ là hai tệp lượt chấm tự ghi: lượt
chấm lại sau một lượt BLOCKED vì hạ tầng chỉ chạy lại lệnh đã hỏng.

### H2b — lệnh eval đỏ thì bộ test không chạy

Khoá cấu hình mới `feature_loop.suites_after_evals: true`. Bật thì chuỗi lệnh bộ test chỉ bắt đầu sau khi nhánh lệnh eval
song song xong. Có lệnh eval đỏ (không `cannot_run`, mã khác mong đợi, không phải mã hết hạn đã khai) → không lệnh bộ test
nào chạy; lượt ghi một dòng `{"kind":"suite-bo-qua","ly_do":"eval-do","evals_do":[…],"lenh":[…]}`, bảng điều kiện có hàng
`lenh` trạng thái `khong-chay` lý do «eval đỏ: E…», verdict REJECT như đã chắc. Eval `cannot_run` không phải đỏ: bộ test vẫn
chạy (lượt BLOCKED như cũ). Nhóm chạy-riêng (`model_evals`) giữ chỗ cũ: sau cả hai nhánh.

Giá: lượt mà mọi eval xanh dài thêm thời gian của nhánh eval (hai nhánh không còn chồng nhau). Vì thế là khoá bật theo kho,
không đổi mặc định (luật cân trên mọi kho 26/09). Kho kit không bật ở vòng này: chưa ai đo thời gian nhánh eval của kit, nên bật bây giờ là đổi thời lượng lượt chấm
không có số trước/sau để so (hạt giống mở khi có số). Một dòng cấu hình, đảo rẻ.

### H2c — eval khai đầu vào thì mang sang theo băm đầu vào

Trường mới trên eval máy (`test`/`script`) trong `evals.yaml`: `carry_inputs: [<glob> | git:<ref>]`. Glob = tệp phép đo đọc
(khớp trên `git ls-files -co --exclude-standard`, băm NỘI DUNG trên đĩa bằng `git hash-object`); `git:<ref>` = một commit
phép đo đọc (giải thành sha lúc sinh args; ref không giải được → không mang sang, lý do có tên). Phép đo đọc một cây cố
định khai `git:<sha>`; phép đo đọc nhánh di động khai `git:<nhánh>` — nhánh đi thì băm đổi.

Băm = sha256 của: phiên bản Node · chuỗi lệnh đã giải · khối định nghĩa eval trong `evals.yaml` (`khoiEval`, sẵn có) · chữ tiêu chí trong hợp
đồng (`chuTieuChi`, sẵn có) · danh sách `<tệp>\t<blob>` đã sắp · danh sách `git:<ref>\t<sha>`. Workflow ghi băm vào dòng
run-log của eval (`carry_inputs_hash`); khoá vắng thì không có trường.

Nguồn mang sang = dòng mới nhất của CHÍNH hồ sơ nơi eval thật sự chạy (không mang `carried_from_round`), cùng băm, mã đúng
mong đợi, không `cannot_run`, `run_id` đúng hình dạng, lượt nhỏ hơn lượt này, `ts` không quá 7 ngày trước lượt này. Không cần lượt liền trước xanh và không cần
anchor — nhưng `--no-carry` (cố ý chạy lại trọn) tắt cả nhánh này. Eval khai `carry_inputs` thì mang sang theo băm, không
theo `paths` (`paths` vẫn phục vụ việc khác của nó). Luật cặp nguyên tử `(cross-layer)` của carry-plan áp trên hợp của cả hai
nhánh mang sang.

**Khẩu vị rủi ro — câu hỏi cho chủ kho (Hỏi-2 ở thẻ).** `carry_inputs` mang xanh cũ sang dựa trên lời kho tự khai đầu vào là
ĐÓNG; thứ ngoài tệp (phiên bản Node, công cụ, bản kit đã cài mà phép đo gọi) không nằm trong băm. Máy khuyên đi cùng nếp
`model_carry_cmd` của làn ghim lại: thêm phiên bản Node (`process.version`) vào băm và hạn 7 ngày tính từ lượt nguồn —
phép đo dài chạy lại tối đa một lần mỗi tuần, đổi Node thì chạy lại. Lối khác sống: không hạn, không lớp môi trường —
tiết kiệm thêm ở hồ sơ kéo dài quá một tuần, giá là đổi công cụ giữa các lượt không ai thấy. Thiết kế viết theo lối máy
khuyên; chủ kho chọn lối kia thì bỏ hai lớp ấy, không đổi gì khác. Khai thiếu một tệp phép đo đọc vẫn là kho tự dối;
giới hạn khai ở hợp đồng.

## Lối đã loại

- **Khai `paths` cạnh lệnh bộ test** (khoá anh em `executors.test.<tên>_paths`). Rải luật mang sang ra khắp khối
  `executors`, và một khoá executor có thể là lệnh của eval chứ không phải bộ test.
- **Đọc `paths` bằng khoá con lồng** (`feature_loop.suite_paths.<khoá>`). Bộ đọc cấu hình của kit không nhận khoá có dấu
  chấm; sửa bộ đọc là chạm `plugins/acceptance-gate/lib/` (T3, ngoài vùng).
- **Mang sang khoá bộ test khi delta qua bộ lọc `laNgoaiVat`** (cùng bộ lọc với eval). Bộ lọc ấy bỏ chữ của hồ sơ; bộ test
  của kho kit đọc hồ sơ thật (ca gốc của TC9), nên một hồ sơ đổi mà khoá vẫn mang sang là xanh cũ trên cây mới.
- **Không trừ hai tệp lượt chấm tự ghi.** Mỗi lượt sửa đều commit sổ và báo cáo của lượt trước, nên khoá khai `_acceptance/`
  không bao giờ mang sang. Hai tệp ấy là vật của làn, không phải lần sửa; bộ test của kit im trước báo cáo cũ của hồ sơ
  `implemented` từ TC9 (`bo-test-im-truoc-ho-so-cua-vong`); làn ghim lại đã loại đúng hai tệp ấy khỏi băm đầu vào.
- **H2b dừng giữa chừng bộ test đang chạy khi eval đỏ.** Workflow không giết được tác tử đang chạy; chờ nhánh eval rồi mới
  mở chuỗi bộ test là đường duy nhất cho «không tác tử nào chạy bộ test».
- **H2b đổi mặc định cho mọi kho.** Kho có eval chậm trả thêm thời gian ở mọi lượt xanh mà không chọn.
- **H2c dùng lại trường `inputs`.** `inputs` là đầu vào của hội đồng (eval phán xét); một kho đã ghi `inputs` trên eval máy
  sẽ đổi hành vi mà không khai gì.

## Cân trên mọi kho (luật 26/09)

Kho không khai `suite_paths`, `suites_after_evals`, `carry_inputs`: không được gì, không mất gì — tệp args và lượt chấm
giống bản trước từng byte (tiêu chí AC-7 đo bằng bản dựng từ commit gốc vòng). Kho khai `suite_paths` nhận rủi ro khai
thiếu glob: khoá xanh cũ mang sang khi tệp nó đọc đổi; lưới là CI chạy trọn bộ test trên PR (luật đợt mục 25) và lượt chấm
ghi rõ khoá nào mang từ lượt nào. Kho bật `suites_after_evals` trả thêm thời gian nhánh eval ở lượt xanh.

## Đặc tả UX

Bỏ — vòng không chạm mặt người nhìn (dòng `descope` ở sổ).
