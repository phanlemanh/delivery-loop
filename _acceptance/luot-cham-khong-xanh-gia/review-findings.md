# Review findings: luot-cham-khong-xanh-gia (round 1)

## Trong hợp đồng

- **tepDoiTuGit bỏ sót tệp đổi tên và tệp có tên ngoài ASCII, nên eval có paths đã đổi vẫn được mang xanh** — `plugins/feature-loop/scripts/carry-plan.mjs:217` · high · AC: AC-4
  Hàm mới gọi `git diff --name-only <sha>..HEAD` rồi tách theo dòng. Nó không dùng `--no-renames`, không dùng `GIT_TEN_THAT` (`-c core.quotepath=off`) và không dùng `-z`. Kho đã có khuôn cho đúng phép này: `lib/vat-doi-sau-pin.mjs` xuất `GIT_TEN_THAT` là «một nguồn cho mọi bên gọi», `repin-lane.mjs:364` dùng cả hai cờ, `lib/cay-doi.mjs` dùng `-z`. Hệ quả: (1) `git mv src/c.js src/zz.js` chỉ in tên mới, nên `paths: [src/c.js]` không khớp; (2) `src/tệp.js` in ra dạng bọc nháy octal, nên không khớp glob. Đã chạy lại bằng s4-args thật ở lượt 1 thử lại: cả hai ca đều ra `carriedEvals = [E1, E3]` dù tệp của E3 đã đổi. Ở ca đổi tên, bản trước vòng không mang eval nào. Đây là xanh giả, trái AC-3 và AC-4, và là lỗ mới mở ở lượt 1. `planSuites` dùng chung hàm này nên cũng dính.
- **Lượt 1 thử lại không truyền theoBam, nên eval khai carry_inputs được mang theo paths dù băm đầu vào đã đổi** — `plugins/feature-loop/scripts/s4-args.mjs:744` · high · AC: AC-3
  Luật của kho (chú thích H2c trong s4-args, GUIDE «carry_inputs») là eval khai `carry_inputs` mang theo băm đầu vào, «không theo `paths`». Nhánh `--carry-anchor` giữ luật này bằng `--theo-bam`. Khối mới ở lượt 1 gọi `lapKeHoachMang({...})` mà không truyền `theoBam`. Khối H2c phía dưới, nơi loại các eval này khỏi carriedEvals, chỉ chạy khi `round >= 2`. Đã chạy lại: E3 có `paths: [src/c.js]` và `carry_inputs: [src/s.js, git:main]`; lượt 1 bị chặn, commit đổi src/s.js, thử lại thì `carryInputsHash` khác lần trước mà E3 vẫn nằm trong carriedEvals. Kết quả là xanh cũ trên đầu vào đã đổi. Chiều ngược ở lượt ≥ 2 thử lại: `planInputs` chỉ nhận dòng có `round < round này`, nên eval carry_inputs vừa xanh ở lần bị chặn bị chạy lại («không lượt nào trước đã chạy thật với cùng băm»), trái vế «mọi eval xanh» của AC-3.
- **Eval được mang ở lần thử lại dù tệp trong paths có thay đổi chưa commit** — `plugins/feature-loop/scripts/s4-args.mjs:744` · medium · AC: AC-3
  Phép «tệp đổi kể từ lượt gốc» chỉ so `<sha>..HEAD`, không nhìn cây làm việc, trong khi lệnh của lượt chấm chạy trên cây làm việc. Trong cùng tệp, nhánh khoá bộ test đã có điều kiện này: `tepBan` đọc từ `git status --porcelain -z` và từ chối mang khi cây bẩn. Nhánh eval mới ở lượt 1 không áp dụng và cũng không cảnh báo. Đã chạy lại: lượt 1 bị chặn, sửa `src/c.js` không commit, chạy s4-args thì thoát 0 và E3 (`paths: [src/c.js]`) vẫn được mang. AC-3 đòi «không tệp nào trong `paths` của chúng đổi từ lần ấy». Trước vòng, lượt 1 thử lại chạy lại mọi eval nên không có lỗ này.
- **Phân loại phạm vi hỏng ở lần thử lại thì mục trong hợp đồng mang sang biến mất khỏi review-findings.md** — `plugins/feature-loop/workflows/acceptance-verify.js:2263` · medium · AC: AC-6
  `rejectFindings = triageFailed ? [] : [..., ...carriedTrongMoi]` bỏ luôn mục mang sang khi bước phân loại của lần này hỏng, dù mục ấy đã được phân loại và qua bác bỏ ở lần bị chặn. `chenMucCarry` nay cũng lọc bỏ mục `inContract: true`, và đề bài tác tử tổng hợp chỉ liệt `carriedNgoai`, nên không đường nào in mục ra. Đã chạy lại (lần thử lại có một finding mới, triage trả null): verdict là PENDING-JUDGMENT, run-log có dòng finding mang `inContract: true`, nhưng `result.findings` không có mục đó. SKILL.md nói người ký ở ca này dựa vào việc đọc hết review-findings.md, nên mục rơi im lặng, trái AC-6 («bản findings liệt nó dưới Trong hợp đồng»).
- **Thử lại sau BLOCKED mang eval phương sai (4/5) như eval xanh: PENDING-JUDGMENT thành PASS** — `plugins/feature-loop/scripts/carry-plan.mjs:330` · high · AC: AC-3
  Với eval `runs: N` đạt hỗn hợp, gopMotLenh ghi exit_code = mã mong đợi (0) kèm `runs: 5, passes: 4`. plan() chỉ kiểm `prev.exit_code !== 0`, không đọc `passes`/`runs`, nên đường thử lại mới (nguonTs) coi eval ấy là xanh. Dòng mang sang ghi exit_code 0 và bỏ runs/passes; varianceCmds của lần thử lại rỗng.  Đã tái hiện bằng s4-args và workflow thật: E1 `runs: 5` đạt 4/5, E2 không chạy được nên lượt BLOCKED. - Bản sau vòng: carriedEvals = E1, E3; lần thử lại ra PASS, variance []. - Bản trước vòng (526cad2b): không mang gì, E1 chạy lại, ra PENDING-JUDGMENT với variance 4/5.  Tín hiệu «người quyết ngưỡng» mất im lặng và lượt thành PASS. Eval 4/5 cũng không phải «eval xanh» theo AC-3. Cách sửa: không mang dòng có `passes < runs`.
- **Lượt 1 thử lại bỏ qua thay đổi chưa commit: tệp trong paths đã sửa mà eval vẫn được mang** — `plugins/feature-loop/scripts/s4-args.mjs:746` · high · AC: AC-3
  Khối «lượt 1 thử lại» gọi plan() với `deltaFiles: []` và chỉ dựa vào tepDoiTuGit, tức `git diff <sha>..HEAD`. Phép này không thấy tệp đang bẩn trên cây, trong khi lệnh eval chạy trên cây làm việc. Khối bộ test cùng tệp có chặn bằng `tepBan`; khối eval thì không, và không cảnh báo gì.  Đã tái hiện: lượt 1 BLOCKED vì E2, sau đó sửa src/c.js (đúng `paths` của E3) mà chưa commit, rồi chạy s4-args. Kết quả: round 1, carriedEvals = E1, E3; stderr chỉ in «mang 2 eval đã xanh». E3 giữ màu xanh cũ trên nội dung chưa từng được đo. Trước vòng này lượt 1 thử lại không mang eval nào nên E3 chạy lại. Trái điều kiện của AC-3 «không tệp nào trong paths của chúng đổi từ lần ấy».
- **tepDoiTuGit bỏ sót tệp đổi tên và tệp tên có dấu nên mang nhầm eval có tệp đã đổi** — `plugins/feature-loop/scripts/carry-plan.mjs:217` · medium · AC: AC-4
  Hàm chạy `git diff --name-only <sha>..HEAD` không có `--no-renames` và không có `-z`. 1. Khi git nhận ra đổi tên, chỉ đường MỚI được in, nên đường cũ nằm trong `paths` không khớp. 2. Đường có ký tự ngoài ASCII bị git bọc nháy và mã hoá bát phân (core.quotepath mặc định), nên không khớp glob nào.  Ở lần thử lại, `deltaFiles` bị bỏ qua (`nguonTs ? null : …`), nên đây là phép canh DUY NHẤT; planSuites cũng dùng nó.  Đã tái hiện cả hai ca ở lượt 1 thử lại: - `git mv src/c.js src/zz.js` rồi commit: E3 (paths src/c.js) vẫn được mang. - Sửa và commit `src/đơn.js` với E3 paths `src/**`: E3 vẫn được mang.  Không có dòng lý do nào. lib/cay-doi.mjs của cùng gói đã dùng `-z` cho đúng việc này.
- **Phân loại phạm vi hỏng ở lần thử lại làm mục trong hợp đồng mang sang biến khỏi bản findings** — `plugins/feature-loop/workflows/acceptance-verify.js:2263` · medium · AC: AC-6
  `rejectFindings = triageFailed ? [] : [...triaged…, ...carriedTrongMoi]` bỏ luôn carriedTrongMoi khi bước phân loại của lần này hỏng. Các mục ấy đã được phân loại và qua bác bỏ ở lần bị chặn, nên không phụ thuộc bước phân loại lần này. `dungMucTrongHopDong(…, rejectFindings)` và dòng «còn N mục trong hợp đồng chưa định đoạt» đều đọc rejectFindings. chenMucCarry thì cố ý lọc bỏ mục `inContract: true`, còn lời nhắc tổng hợp chỉ liệt carriedNgoai, nên không đường nào in mục ấy ra.  Đã tái hiện: lần 1 BLOCKED kèm mục vừa «loi A» (AC-1). Thử lại: có một finding mới và tác tử phân loại chết. carriedFindings có «loi A», nhưng result.rejectFindings = [] và bản findings không có «loi A» lẫn khối «## Trong hợp đồng». Phán quyết vẫn là PENDING-JUDGMENT, nhưng người ký không thấy một lỗi trong hợp đồng đã xác nhận ở bản findings, trái AC-6 («bản findings liệt nó dưới «Trong hợp đồng»»).
- **Hình dạng 4 (âm-tính, không đối chứng dương): phép so carriedFindings của XG-9 và XG-6(d) luôn là undefined so với undefined** — `tests/workflows/luot-cham-khong-xanh-gia.test.mjs:699` · high · AC: AC-9
  AC-9 hứa hai bản cho cùng danh sách mang sang «eval, mục, khoá bộ test». KHOA_SO (dòng 693) có carriedFindings, nhưng không kho nào trong ba kho của XG-9 có finding. In giá trị ra khi chạy thật: cả (a), (b), (c) đều undefined ở hai bản. Dòng 720 chỉ kiểm có eval và suite để mang («phép so không mù»), bỏ sót mục.  XG-6(d) dòng 523-524 cùng bệnh. timLoi(fa) chỉ sinh mục TRONG hợp đồng, nên JSON.stringify(undefined) === JSON.stringify(undefined), và `!(… || []).some(…)` đúng một cách rỗng.  Phá thử trên bản sao: sửa carry-plan.mjs để lượt thường không mang finding nào (`nguonTs ? lines : []`). Cả 14 ca vẫn xanh, gồm XG-6 và XG-9. Vế «mục» của chiều im không được đo; cần một mục ngoài hợp đồng trong fixture và một khẳng định danh sách không rỗng.
- **Hình dạng 4 (thông điệp ghim lỏng): XG-4 hàng (c) xanh nhờ khối cũ, không chạm luật «commit dòng gốc» của vòng** — `tests/workflows/luot-cham-khong-xanh-gia.test.mjs:377` · medium · AC: AC-4
  Assert chỉ ghim /không đọc được/. Lý do thật in ra là «không đọc được định nghĩa ở lượt gốc r1», do khối DINH-NGHIA-DOI có từ trước vòng sinh ra. Chạy cùng fixture trên bản trước vòng cho đúng chuỗi ấy với cả E2 và E3. Nhánh mới LY_DO_KHONG_DOC_GOC («không đọc được commit lượt gốc») không bao giờ được chạm.  Phá thử: đổi nhánh ấy trong plan() thành MANG SANG khi commit không đọc được. Cả 14 ca vẫn xanh. evals.yaml E4 lại tuyên mỗi hàng có luật «tính từ commit dòng gốc» là nguyên nhân DUY NHẤT; điều đó sai với hàng (c), và khối chiều đỏ của ca cũng không có hàng (c).
- **Hình dạng 1 (đo vật trung gian thay vì đầu ra): XG-4 đọc plan.reason, không đo lý do mà s4-args in ra** — `tests/workflows/luot-cham-khong-xanh-gia.test.mjs:355` · medium · AC: AC-4
  AC-4 hứa «lý do in ra nêu tệp đã đổi kể từ lượt gốc». Người dùng thấy lý do qua inLyDoKhongMang của s4-args.mjs, một regex lọc theo tiền tố mà vòng này mở rộng. Ca lại gọi riêng carry-plan.mjs qua keHoachCli rồi so plan.reason.E2; không assert nào đọc sa.stderr hay sb.stderr của eval.  Phá thử: gỡ «tệp .* đổi kể từ lượt gốc|không đọc được commit lượt gốc» khỏi regex, tức s4-args im lặng khi không mang eval. Cả 14 ca vẫn xanh. XG-5(b) có đo stderr, nhưng đó là đường in khác, dành cho khoá bộ test.
- **Hình dạng 3 (chuỗi có mặt thay cho lời hứa): XG-7(b) ghim «ref:» trong khi cảnh báo không nêu cách khai** — `tests/workflows/luot-cham-khong-xanh-gia.test.mjs:570` · medium · AC: AC-7
  AC-7(b) hứa một dòng cảnh báo «gọi tên eval kèm cách khai `ref:`». Assert chỉ đếm dòng chứa «E4» và «ref:». Dòng thật là «eval E4 (ui-check) không có ref: và kho không khai dev_server.start — dòng verifier sẽ do bước tổng hợp điền». Chuỗi «ref:» khớp nhờ cụm «không có ref:»; dòng này không chỉ cách khai nào. Ca xanh dù vế «kèm cách khai» của tiêu chí chưa được giao.
- **Hình dạng 3 (thiếu quan hệ giữa giá trị): XG-6 không kiểm mức của mục mang sang bằng mức gốc** — `tests/workflows/luot-cham-khong-xanh-gia.test.mjs:494` · medium · AC: AC-6
  AC-6 hứa mục có mặt ở lần thử lại «với AC và mức của nó». kiemThuLai chỉ assert title, inContract, acRef, carried_from_round; hàng (e) chỉ so title và ac. Không chỗ nào so severity với f.severity. Hàng (c) «mức thấp» chỉ khác hàng (a) ở đầu vào, không khác ở khẳng định.  Phá thử: cho carry-plan.mjs đặt severity: '' cho mục trong hợp đồng mang sang. Cả 14 ca vẫn xanh. Mức bị mất hay bị đổi khi mang sang sẽ không ai thấy.
- **Hình dạng 4 (âm-tính-một-mình): XG-2 hàng (d) kết luận từ 0 dòng __BL_NOI mà không chứng kịch bản đã chạy trọn** — `tests/workflows/luot-cham-khong-xanh-gia.test.mjs:205` · low · AC: AC-2
  Hàng (d) dựng một kho khác (`tron`) và chỉ assert dongNoi(r.nen.dauRa) bằng []. chayNen (dòng 135-136) không kiểm mã thoát của bash, và hàng (d) không kiểm dòng __BL_XONG, trạng thái đường nền của lệnh hay E1 trong nonDiscriminating. Nếu kịch bản chết trước khi dựng worktree trên kho này thì đầu ra cũng có 0 dòng __BL_NOI và hàng vẫn xanh. Cần một khẳng định dương trên cùng kho, ví dụ sh xanh.sh ra green trên đường nền.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **SKILL.md và GUIDE.md vẫn mô tả hành vi cũ của lần thử lại sau BLOCKED**
  Người dùng thấy gì: Hướng dẫn cho người dùng vẫn nói lần thử lại sẽ chạy lại hết các bài kiểm tra, trong khi thực tế một số được mang sang. Người đọc có thể hiểu sai điều sẽ xảy ra khi chấm lại.
  Căn cứ: Chỉ gây hiểu nhầm khi đọc hướng dẫn, không làm sai kết quả chấm, và sửa chữ sau rất rẻ.
  file: `plugins/feature-loop/skills/feature-loop/SKILL.md`
  severity: medium
  Đề xuất: known-limits

- **Mục mang sang mức vừa nuốt bản tìm lại mức nặng của cùng mục, đổi REJECT thành PENDING-JUDGMENT**
  Người dùng thấy gì: Khi lỗi vừa được báo mức vừa rồi lần chấm lại thấy nó nặng hơn, hệ thống chỉ chờ người quyết thay vì từ chối thẳng. Lỗi nặng có thể đến tay người ký với vẻ nhẹ hơn thực tế.
  Căn cứ: Vẫn có người đọc và quyết nên không lọt thẳng ra ngoài, nhưng mức cảnh báo bị hạ đi; cần một tiêu chí riêng để sửa đúng.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: medium
  Đề xuất: new-contract

- **carry-plan --nguon-ts bỏ qua --delta-files không báo, và mang sang không kiểm paths khi evals.yaml ngoài kho git**
  Người dùng thấy gì: Nếu chạy công cụ mang kết quả trực tiếp bằng tay với tệp cấu hình nằm ngoài kho, nó có thể mang kết quả cũ mà không kiểm tra gì và vẫn báo thành công. Luồng chấm thông thường không gặp ca này.
  Căn cứ: Chỉ xảy ra khi người dùng gọi tay ở cấu hình bất thường, tự phát hiện được qua dòng lý do in ra, và sửa sau rẻ.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: low
  Đề xuất: known-limits

- **Danh sách «đổi đã duyệt» của harness nuốt trọn dòng sao(), trái luật nó tự khai**
  Người dùng thấy gì: Bộ kiểm thử có thể không phát hiện nếu ai đó sau này thêm lệnh lạ vào bước sao chép của đường nền. Người dùng cuối không thấy ảnh hưởng trực tiếp.
  Căn cứ: Chỉ làm bài kiểm thử lỏng hơn một chút ở một dòng, không ảnh hưởng kết quả chấm của người dùng.
  file: `tests/workflows/harness.mjs`
  severity: low
  Đề xuất: wont-fix

- **Lượt 1 thử lại không truyền theoBam: eval khai carry_inputs được mang dù băm đầu vào đã đổi**
  Người dùng thấy gì: Một bài kiểm tra khai phụ thuộc vào tệp khác có thể được coi là đã xanh dù tệp đó vừa đổi. Người ký có thể thấy kết quả xanh trên dữ liệu chưa được kiểm lại.
  Căn cứ: Có thể cho kết quả xanh giả nhưng chỉ ở ca hiếm (bị chặn rồi đổi đúng tệp phụ thuộc), người dùng chạy lại được; cần tiêu chí riêng để định nghĩa đúng.
  file: `plugins/feature-loop/scripts/s4-args.mjs`
  severity: high
  Đề xuất: new-contract

- **Hình dạng 2 (fixture viết tay): XG-8 hàng bảy tự gõ dòng tep-la-ho-so thay vì lấy từ dongTepLa**
  Người dùng thấy gì: Nếu định dạng dòng ghi tệp lạ đổi đi, bộ kiểm thử có thể không phát hiện sớm rằng phần đọc sổ bị ảnh hưởng. Người dùng sẽ thấy lỗi muộn hơn.
  Căn cứ: Rủi ro chỉ xuất hiện khi ai đó sửa khuôn dòng sau này, và lỗi lộ ra khi chạy thật; sửa test sau rẻ.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 (fixture viết tay): XG-3 hàng (d) tự gõ dòng cay-doi thay vì lấy từ dongCayDoi**
  Người dùng thấy gì: Nếu cách ghi sổ khi cây đổi bị đổi tên trường, hệ thống có thể không còn nhận ra lần chấm đó mà bộ kiểm thử vẫn xanh. Khi đó lần thử lại có thể mang kết quả không nên mang.
  Căn cứ: Chỉ xảy ra khi có sửa khuôn ghi sổ trong tương lai, ca hiếm và ghi nhận được ở lần chạy thật.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 (âm-tính với đầu dò mù): XG-RF-2 tuyên «không để thư mục dở» nhưng đầu dò không thấy tên tạm .agk-tam**
  Người dùng thấy gì: Nếu bước sao chép thư mục thư viện dừng giữa chừng, có thể còn sót thư mục tạm dở trên máy mà bộ kiểm thử không báo. Người dùng chỉ thấy tốn chút dung lượng.
  Căn cứ: Hậu quả nhẹ (rác tạm trên đĩa, xoá tay được) và không làm sai kết quả chấm.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (âm-tính-một-mình): XG-4 hàng (b) chỉ kiểm E3 vắng, không ghim lý do và không kiểm E2 còn được mang**
  Người dùng thấy gì: Bộ kiểm thử có thể xanh ngay cả khi lần thử lại không mang gì cả, che mất một lỗi làm chạy lại thừa mọi thứ. Người dùng sẽ thấy chấm lâu hơn.
  Căn cứ: Chỉ làm tốn thêm thời gian chạy, không mất dữ liệu hay cho kết quả sai, và sửa test rất rẻ.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: low
  Đề xuất: known-limits

## Chưa adversarial-verify (refuter chết)

Không có.

⚠ Cụm ngoài vùng phủ: 2/23 lỗi rơi vào file không bộ đo nào phủ (plugins/feature-loop/skills/feature-loop/SKILL.md, tests/workflows/harness.mjs) — dừng và quyết: mở rộng hợp đồng hay rút phạm vi.
