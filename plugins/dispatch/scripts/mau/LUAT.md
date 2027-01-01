# Luật đợt <tên>

Phiên giám sát là phiên duy nhất được sửa tệp này. Các phiên thợ đọc nó trước S1.

## Cách xin tài nguyên
Mọi lần ghi vào thư mục đợt đi qua lệnh con của lõi đợt, chạy bằng Bash từ worktree của dãy — không dùng
công cụ ghi tệp (thư mục đợt nằm ngoài worktree). Lệnh con kiểm khuôn trước khi ghi; sai thì thoát 1 và
nói lý do. `<thư mục đợt>` là đường trong lời ghi danh của phiên.
- Ghi danh (việc đầu tiên của phiên thợ, trước S1): `node <thư mục đợt>/loi/dieu-phoi.mjs ghi-danh <dãy>`
  từ worktree của phiên — ghi worktree của phiên vào dãy; chưa ghi danh thì mọi lệnh dưới đây báo «không thuộc
  dãy nào».
- Xin lượt: `node <thư mục đợt>/loi/dieu-phoi.mjs xin <loại> [--uoc-phut <n>] [--mo-merge]`;
  `loại` ∈ `s4`, `ghim-lai`, `duong-nen`, `merge`. Rồi chờ bằng ĐÚNG lệnh chờ mà `xin` in ở dòng «chờ (chạy nền)»,
  chạy nền — không tự ghép đường khoá: lệnh đã giải tên loại thành khoá bộ phát lịch cấp (`ghim-lai` dùng chung khoá
  `s4` với lượt chấm).
- Nhả lượt: `node <thư mục đợt>/loi/dieu-phoi.mjs nha <loại hoặc tài nguyên> [--ma <mã thoát>] [--ha-tang "<lý do>"]`
  — `nha ghim-lai` nhả khoá `s4`; tên lạ thoát 1 và không chạm khoá nào.
  Lượt bị máy làm hỏng (bị giết, mã 137 hay 143, hết bộ nhớ, hết giờ) thì khai mã hoặc lý do — bộ phát lịch ghi nó vào
  sổ đo của máy để hiệu chuẩn chỗ trống mỗi loại lượt cần (`dieu-phoi.mjs hieu-chuan` in số hiệu chuẩn).
- Lượt chạy dưới tải: TRƯỚC khi nhả khoá `s4` hay `duong-nen`, đọc `<thư mục đợt>/do-dang-chay/<tài nguyên>.json`.
  Trường `duoi_tai` khác `null` nghĩa là máy đã nghẹt liền nhiều phút trong lúc lượt này chạy. Lượt mang nhãn ấy mà
  đỏ thì:
  1. nhả kèm lý do hạ tầng: `node <thư mục đợt>/loi/dieu-phoi.mjs nha <tài nguyên> --ha-tang "duoi tai"`;
  2. đọc sự kiện `luot-duoi-tai` của lượt đó trong `<thư mục đợt>/su-kien.jsonl`: `duoc_thu_lai: true` thì xin lại lượt
     và chấm lại ĐÚNG commit vừa chấm một lần — không sửa vật trước lần chấm lại; `duoc_thu_lai: false` (commit này đã
     được chấm lại một lần) thì không chấm lại nữa;
  3. lần chấm lại vẫn đỏ, hoặc không được thử lại, thì đỏ là của vật — sửa vật như mọi lượt đỏ.
  Lượt không mang nhãn thì đỏ là của vật như thường lệ.
- Ghim lại ngay trước khi gộp (khi `dieu-phoi.config.json` của đợt có `ghim_lai_chi_dau_hang_gop: true`): hàng đã
  ký KHÔNG xin `ghim-lai` khi nhánh chính dời. Nó xin `merge` để vào hàng gộp và chỉ ghim lại khi đứng đầu hàng ấy:
  1. Ký xong: `xin merge`, chờ khoá `merge` bằng lệnh chờ `xin` in.
  2. Được khoá `merge`: `gop <số PR>`. Thoát 0 là xong. Thoát 4 mà bằng chứng của hồ sơ đã cũ: GIỮ khoá `merge`, `xin
     ghim-lai` — dãy đang giữ `merge` là đầu hàng, đơn ghim của nó được cấp trước mọi đơn `s4`.
  3. Ghim qua lệnh vệ sinh (dòng dưới), đẩy commit ghim, chờ CI, rồi `gop` ngay. Không nhả `merge` giữa lượt ghim
     và lần gộp: khoá `merge` độc quyền nên nhánh chính không dời trong quãng ấy.
  4. Ghim đỏ vì vật mà sửa quá một lượt: `nha merge` (hàng sau được gộp), sửa xong thì `xin merge` lại từ bước 1.
  Dãy không giữ `merge` và không có đơn `merge` mà `xin ghim-lai` thì lệnh thoát 1 kèm một dòng lý do. Có đơn `merge`
  mà chưa tới lượt thì đơn ghim được ghi và chờ; bảng đợt ghi lý do chờ một dòng. Đơn ghim cho hồ sơ đã gộp không bị
  luật này giữ.
- Lệnh ghim luôn bọc qua `ve-sinh-ghim.mjs`, nằm trong lệnh `giu-nhip.mjs`:
  `node <gói dieu-phoi>/scripts/giu-nhip.mjs -- node <gói dieu-phoi>/scripts/ve-sinh-ghim.mjs -- node
  <đường>/repin-lane.mjs --root . --slug <slug> --write`. Trước lệnh ghim nó xoá thư mục `.next` git không theo dõi
  và cất tạm các tệp `.env*` git không theo dõi ra ngoài worktree, để build và start không đọc chúng; xong lệnh ghim
  nó trả các tệp ấy lại. Nếu lượt ghim trước của hồ sơ đỏ (dòng `repin-do` mới nhất trong `run-log.jsonl`), nó chạy lẻ
  từng lệnh đỏ trước. Còn lệnh đỏ thì thoát 1 và không ghim cả bộ: sửa cho xanh rồi chạy lại. Eval khai mã thoát
  khác 0 thì thêm `--bo-chay-le` trước `--`.
- Máy chấm phụ (khi `dieu-phoi.config.json` của đợt có `may_phu`): bộ phát lịch có thể cấp đơn `ghim-lai` hay
  `duong-nen` vào khe `phu` — một máy khác nối qua SSH — thay vì khoá của máy chính. Lệnh chờ mà `xin` in khi ấy chờ
  cả hai khoá; không tự ghép lại. Lệnh nặng của hai loại này luôn bọc thêm `may-phu.mjs` ngay sau `giu-nhip.mjs`:
  `node <gói dieu-phoi>/scripts/giu-nhip.mjs -- node <gói dieu-phoi>/scripts/may-phu.mjs -- node <gói
  dieu-phoi>/scripts/ve-sinh-ghim.mjs -- node <đường>/repin-lane.mjs --root . --slug <slug> --write`.
  1. Được khoá `phu`: lệnh bọc đẩy đúng commit (cộng tệp chưa commit) sang máy phụ, chạy ở đó, rồi đưa phần đổi của
     `_acceptance/` và tạo phẩm `.acceptance-runs/<slug>/` về worktree này. Mã thoát là mã của lệnh nặng. Commit, đẩy
     lên GitHub và gộp vẫn làm ở đây như thường.
  2. Được khoá của máy chính: lệnh bọc chạy thẳng lệnh nặng ở đây.
  3. Máy phụ hỏng giữa chừng: lệnh bọc tự nhả khe `phu`, xếp lại đơn (giữ giờ xin), chờ khoá của máy chính rồi chạy
     ở đây. Không xin lại, không hỏi người — chờ lệnh bọc thoát.
  Nhả như thường: `nha ghim-lai` (hay `nha duong-nen`) nhả khoá `phu` khi lượt ở khe phụ. Đường dẫn trong lệnh nặng
  phải là đường của gói đã cài (`~/.claude/plugins/…`) hay đường trong worktree; đường khác không sang được máy phụ và
  lượt chạy ở máy chính.
  Đợt khai nhiều máy phụ thì khe là `phu`, `phu-2`… — lệnh chờ của `xin` đã liệt kê đủ; `nha <loại>` nhả đúng khe anh
  đang giữ.
- Lượt chấm ở máy phụ (khi một máy trong `may_phu` khai `loai` có `s4`): lệnh chờ của `xin s4` chờ cả khoá `s4` lẫn khe
  phụ của máy ấy. Được khe phụ thì chạy lượt chấm Y NHƯ thường — `s4-args` rồi Workflow chấm, ở phiên này. Kit tự bọc
  bộ suite qua `may-phu.mjs` (args mang `mayPhuS4`); không tự bọc gì, không sửa args. Xong thì `nha s4` như thường.
- Việc nền dài khi đang giữ khoá: chạy qua lệnh bọc. Chép đúng dòng lệnh bọc mà hook in sẵn khi
  chặn — nó mang đường tuyệt đối tới `giu-nhip.mjs` của bản gói đang cài, ví dụ
  `node <gói dieu-phoi>/scripts/giu-nhip.mjs -- node <đường>/repin-lane.mjs --root . --slug <slug> --write`.
  Lệnh bọc chạm tín hiệu sống của khoá mỗi phút tới khi lệnh con thoát, rồi trả đúng mã thoát của
  nó. Không bọc thì trong lúc anh chờ không có lời gọi công cụ nào, tín hiệu sống cũ dần, và khoá bị
  thu hồi giữa chừng. Hook chặn lệnh nặng chạy nền chưa bọc và in sẵn dòng lệnh đã bọc để chép.
- Lượt nặng dùng một lane DB (khi `dieu-phoi.config.json` của đợt có `lan_db`): thêm `--db <lane>:<cổng>` ngay sau
  `giu-nhip.mjs` — hoặc ngay sau `may-phu.mjs` khi lệnh có lớp ấy, không đặt cả hai chỗ:
  `node <gói dieu-phoi>/scripts/giu-nhip.mjs --db <lane>:<cổng> -- make ci-db`. Lệnh bọc tự dựng lane đó trước khi chạy
  và hạ nó khi lượt xong hay bị dừng, ở máy chạy lượt. Đừng dựng lane bằng tay trước lệnh, và đừng tin lane mà một bước
  trước để lại: mỗi lượt nặng tự dựng lane nó dùng. Thoát 96 = dựng lane hỏng, lệnh nặng chưa chạy.
- Dừng một lượt nặng: dừng lệnh bọc (dừng tác vụ nền), không giết từng tiến trình con. Lệnh bọc dừng cả cây — TERM, chờ
  10″, KILL phần còn lại, kiểm — rồi hạ lane, và in một dòng `giu-nhip: đã dừng cây lệnh con — …`. Dòng ấy nói `CÒN
  SỐNG <pid>` thì báo giám sát, đừng chạy lượt kế trên cùng lane. Bộ phát lịch thu hồi khoá của dãy giữa lượt thì lệnh
  bọc tự dừng lượt theo cách ấy.
- Yêu cầu: `node <thư mục đợt>/loi/dieu-phoi.mjs yeu-cau <loại> [--chan] [--hang <slug>] [--tep a,b]
  [--noi-dung '<json>']` — lệnh in mã yêu cầu `<dãy>-<số>`; trả lời ở `tra-loi/<mã>.json`, trừ
  `can-nguoi`: `can-nguoi` không có tệp trả lời — chủ kho trả lời trong phiên của dãy, nên đừng giăng lệnh chờ cho nó.
  Chủ kho trả lời xong thì chính dãy này đóng câu: `node <thư mục đợt>/loi/dieu-phoi.mjs yeu-cau-xong <mã>` (lệnh
  `yeu-cau` in sẵn). Quên đóng thì bảng của chủ kho còn câu đã trả lời.
  Loại: `cham-tep` (đòi `--tep`), `viec-phu`, `hang-moi`, `chuyen-hang`, `s4-gom`, `gia-han`, `can-nguoi`, `khac`.
- Gia hạn: yêu cầu `gia-han` với `--noi-dung '{"uoc_phut":<n>,"tai_nguyen":"<tài nguyên>"}'`. `uoc_phut` là số phút xin thêm;
  `tai_nguyen` (`s4`, `duong-nen`, `merge`) bắt buộc khi đang giữ nhiều khoá. Máy duyệt khi phiên đang
  giữ đúng khoá đó và ước trong trần; được duyệt (bởi máy hay giám sát) thì hạn thuê kéo dài đúng số
  phút đó, tính từ hạn còn lại (hạn đã qua thì tính từ lúc áp).
- Hàng kế: đọc `tiep/<phiên>.json`. `cho: trung-tep` = mọi hàng sẵn sàng của dãy đang trùng tệp với việc dở ở chỗ khác
  — máy đã ghi phụ thuộc `sau`, chờ nhịp sau; không tự mở hàng.
- Gộp (khi đợt cho tự gộp): giữ khoá `merge` rồi `node <thư mục đợt>/loi/dieu-phoi.mjs gop <số PR>`. Thoát 0 = đã gộp
  và khoá `merge` đã tự nhả (không cần `nha merge`) ·
  4 = làm theo mục «Thứ tự gộp khi tranh chấp» dưới (giữ khoá `merge`), rồi chạy lại · 1 = chặn, báo giám sát. Khoá
  `gop_khong_chay_lai_ci` của `dieu-phoi.config.json` (vắng = tắt): bật thì PR không trùng tệp với commit vào nhánh
  chính từ base của CI được gộp ngay, không chạy lại CI — lưới là CI trên nhánh chính sau gộp; CI ấy đỏ thì báo giám
  sát ngay.
- Không tự gọi `spawn_task`: việc phụ đi qua yêu cầu `viec-phu`.

<!-- <<<LUAT-CHAN -->
Việc phụ (`viec-phu`) hay việc mới (`hang-moi`) KHÔNG chặn việc anh đang làm → máy trả ngay «đã ghi, xử ở mốc khép»
và ghi ý vào cửa tín hiệu của kho; anh làm tiếp việc đang làm, không chờ ai. Chỉ khai `--chan` khi không đi tiếp được
nếu thiếu nó — yêu cầu ấy mới lên giám sát phán ngay:
`node <thư mục đợt>/loi/dieu-phoi.mjs yeu-cau viec-phu --chan --noi-dung '{"tieu_de":"<việc>"}'`
Lỡ gửi không `--chan` mà thật ra đang bị chặn → gửi lại cùng ý kèm `--chan`. Kho chưa khai cửa tín hiệu thì mọi việc
phụ, việc mới vẫn lên giám sát như cũ.
<!-- LUAT-CHAN>>> -->

## Lượt chấm của dãy

<!-- <<<LUAT-LUOT-CHAM -->
Điều 1 có răng `vat-khong-doi`: lượt chấm REJECT mà bước sửa sau đó không chạm vật thì `s4-args` chấm lại CÙNG lượt,
một lần, không đếm vào trần (khoá `feature_loop.cung_luot_khi_vat_khong_doi`, bật mặc định) — một eval đỏ mà chạy thử
đã bỏ sót không còn đốt lượt. Chỉ điều 2 và điều 3 còn là lời dặn: gói chưa có phép kiểm nào giữ chúng. Số để biết
chúng có được giữ: số lượt chấm chạy sau một lượt đã đạt, đọc từ dòng `round-tally` trong `run-log.jsonl` của hồ sơ.
Điều 1 thì luật riêng của đợt bỏ được; điều 2 và điều 3 thì không — chỉ lời chủ kho đổi được.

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

## Mời người ở cuối lượt
Kết lượt chờ người bằng chữ thường, không qua nút: lượt có trang thẻ (`card.html`; Cổng Bằng chứng thêm `evidence-page.html`) thì gửi trang ấy bằng công cụ gửi tệp của phiên (`SendUserFile`), phiên không có công cụ ấy thì in đường dẫn trang; dòng lệnh hay dòng trả lời mẫu nằm trong một khối `` ```text ``, chép đúng như thẻ in — ô thẻ để `___` thì giữ `___`, máy không tự điền chữ quyết; hộp «bước kế» của app (`wrap_up`) ở lượt này chỉ mang phần tóm tắt, không câu hỏi và không nút, vì app bỏ nút mở đầu «/» hay «!» hoặc chứa «@», cắt tin của nút ở 300 ký tự, và bỏ nút khuyến nghị thì mất luôn câu hỏi.

<!-- <<<LUAT-TIN -->
## Giao tiếp — khẩu lệnh và vòng mở

Mỗi yêu cầu giữa các phiên là một vòng mở; máy giữ vòng, không ai phải nhớ. Ở đây `tin` nghĩa là
`node <thư mục đợt>/loi/tin.mjs`, chạy bằng Bash từ worktree của mình. Anh chỉ nói điều chỉ anh biết; máy điền phần còn lại.

Khẩu lệnh: `GIAO` · `HỎI` · `BÁO` · `NHẬN` · `XONG` · `KẸT` · `TRẢ` · `HUỶ` · `MỞ LẠI`

| Nấc | Nghĩa | Ai làm | Máy giữ bằng |
|---|---|---|---|
| 0 · Đã nói | lời có mã, được ghi | người gửi, một câu | `tin GIAO`, `tin HỎI`, `tin BÁO` sinh mã |
| 1 · Đã tới | lời nằm trong hộp người nhận | máy | dòng trong hộp tin của đợt |
| 2 · Đã nghe | lời đã vào phiên người nhận | máy | hook đưa tin vào phiên, ghi «đã đến» |
| 3 · Đã hiểu | người nhận nói lại điều sẽ giao bằng lời mình | người nhận, một câu | câu «sẽ giao» đặt cạnh ý định, đưa về người giao |
| 4 · Đã đáp | người nhận lên tiếng | người nhận | `tin NHẬN`; hook dừng chặn một lần nếu quên |
| 5 · Đã hứa | nhận kèm hạn xong | máy điền hạn | hạn xong từ giờ máy của hàng; quá hạn lên bảng |
| 6 · Đang làm / kẹt | tiến độ hoặc chỗ vướng | người nhận khi kẹt | `tin KẸT` |
| 7 · Đã giao | báo xong kèm sản phẩm thật | người nhận, không gõ thêm | `tin XONG` tự đính sha, nhánh, PR khi chắc |
| 8 · Chấp nhận | người giao thấy sản phẩm đạt ý định | máy | im lặng sau khi lời xong đã đến phiên người giao; `tin MỞ LẠI` khi không đạt |

| Khi | Anh gõ | Máy làm thay |
|---|---|---|
| giao việc | `tin GIAO <dãy hoặc G> "<một câu ý định>"` | điền Kết quả, Ranh giới, Quyền, Điểm phải hỏi, Báo về, Hạn xong |
| hỏi | `tin HỎI <dãy hoặc G> "<câu hỏi>" --chan` (bỏ `--chan` khi không chặn) | sinh mã, đánh dấu chặn |
| đặt hạn riêng | `tin GIAO <dãy hoặc G> "<một câu ý định>" --han-xong <phút>` · `tin HỎI <dãy hoặc G> "<câu hỏi>" --han <phút>` (lời giao cũng nhận `--han`) — số phút nguyên dương | từ chối giá trị khác kèm câu báo, không ghi gì |
| nhận việc | `tin NHẬN <mã> "sẽ giao <một câu bằng lời của mình>"` | đưa câu ấy về người giao, chép hạn xong |
| xong việc | `tin XONG <mã>` (câu hỏi thì kèm câu trả lời) | đính sha, nhánh, PR; không chắc thì đòi `--vat` |
| vướng | `tin KẸT <mã> "<cần gì, từ ai>"` | giữ vòng mở, báo người giao |
| không phải việc mình | `tin TRẢ <mã> "<lý do>" --chuyen <ai>` | đóng vòng phía mình |
| đáp yêu cầu kiểu cũ (mã `<dãy>-<số>`, giám sát) | `tin XONG <mã> "<câu trả lời>"` (duyệt thì thêm `--ket-qua duyet`) hay `tin TRẢ <mã> "<câu vì sao trả>" --chuyen <ai>` | ghi câu trả lời vào hộp người hỏi, đóng vòng; khẩu lệnh khác bị từ chối |
| sản phẩm chưa đạt (người giao) | `tin MỞ LẠI <mã> "<vì sao>"` trong 24 giờ | kéo vòng về người nhận, hạn mới |
| xem vòng đang mở | `tin so` | sổ theo tuổi, nấc, mức quá hạn |
| cần im một lúc | `tin tat`, rồi `tin bat` | tắt tin tự đến và chặn kết lượt cho worktree này |

Luật vòng mở:
- Máy chỉ đọc dòng đầu của tin; thân tin không bao giờ quyết loại tin.
- Vòng đóng khi người giao chấp nhận (im lặng sau khi lời báo xong đã đến phiên người giao), hoặc bằng `TRẢ`, `HUỶ`.
  `NHẬN` và `KẸT` không đóng vòng.
- `BÁO` không mở vòng; không ai phải đáp.
- Biên nhận trong một nhịp: quá hạn 30′ máy nhắc một lần, quá hạn lần hai thì vòng lên bảng đợt.
- Không kết lượt khi còn việc giao cho mình chưa nhận: hook dừng chặn MỘT lần, lần sau cho qua và ghi lên sổ.

Phải HỎI (khai `--chan`): sắp chạm ngoài ranh giới · đổi lời một tiêu chí đã ký · việc khó đảo (gộp, cắt bản, xoá,
đẩy lên kho khác) · hai nguồn nói trái nhau · lệnh giai đoạn trái với trạng thái git. Câu hỏi gửi giám sát trước.

Không hỏi: mọi thứ suy được từ ý định cộng luật đã khai cộng chính sách chủ kho — đặt tên, thứ tự việc trong vùng của
mình, chọn giữa hai cách đều đảo được. Tự quyết và ghi sổ.
<!-- LUAT-TIN>>> -->

## Quyền của giám sát

Kho có `governance/delegation.yaml` ở nhánh chính thì giám sát làm một số việc không hỏi chủ kho — bản uỷ quyền chủ kho
viết một lần; máy đọc nó ở đỉnh nhánh chính mỗi lần dùng, không đọc cây làm việc hay nhánh PR. Mỗi lần dùng quyền máy ghi
TRƯỚC một dòng `dung-quyen` (tên quyền, việc, đường đảo) vào sổ sự kiện của đợt. Tên quyền trong tệp và trong sổ là tiếng
Anh (`delegated: [merge, merge-order]`); nói với chủ kho bằng nghĩa tiếng Việt, tên trong ngoặc.
<!-- <<<LUAT-LOI-GOP -->
Mỗi lối gộp của gói có đúng một hàng trong bảng dưới; đây là chỗ duy nhất của bản luật nêu cờ của lệnh gộp. `gop` trong
cột «Lệnh» là `node <thư mục đợt>/loi/dieu-phoi.mjs gop`.

| Lối | Ai gọi | Lệnh | Kho chưa có bản uỷ quyền |
|---|---|---|---|
| Hàng của dãy | dãy đang giữ khoá `merge` | `gop <số PR>` | chạy |
| Hàng đã qua cổng, giám sát gộp thay dãy (`merge`) | giám sát | `gop <số PR> --slug <slug> --theo-quyen --phien <mã giám sát>` | chặn |
| PR ngoài hàng (gói đợt, hạt giống, ô Cổng Đáng) | giám sát | `gop <số PR> --ngoai-hang --phien <mã giám sát>` | chạy |
| Vòng chạy ngoài đợt, theo lời gộp trong câu ký | phiên của vòng | `gop <số PR> --theo-loi --slug <slug>` | không dùng trong đợt |
| Xem quyết định, không gộp | ai cũng được | `gop <số PR> --slug <slug> --xet` | chạy |

- Gộp thay dãy chỉ khi chủ kho bật ô tự gộp ở thẻ khởi tạo và bản uỷ quyền nhận `merge`; lối này qua đúng các phép kiểm
  gộp của dãy (chữ ký, CI xanh trên đúng commit).
- Gộp PR ngoài hàng: kho có bản uỷ quyền thì bản ấy phải nhận `merge`; kho chưa có thì ô tự gộp là lời cho phép, máy ghi
  dòng `dung-quyen` với căn cứ `o-tu-gop`.
- Hai lối của giám sát: PR chạm `.github/workflows/`, `governance/` hay luật sản phẩm thì bấm gộp là của người.
- Xếp lại thứ tự gộp (`merge-order`): `node <thư mục đợt>/loi/dieu-phoi.mjs thu-tu-gop <dãy,dãy,…> --phien <mã giám
  sát>` — danh sách phải gồm đúng các dãy đang chờ gộp.

**Kho chưa có bản uỷ quyền** (không có `governance/delegation.yaml` ở nhánh chính):
- hàng do dãy gộp bằng lối của dãy; PR ngoài hàng do giám sát gộp bằng lối ngoài hàng — cả hai đòi chủ kho bật ô tự gộp
  ở thẻ khởi tạo; ô tắt thì bấm gộp là của người;
- lối gộp thay dãy và lệnh `thu-tu-gop` chặn, vì hai việc ấy cần bản uỷ quyền nhận quyền tương ứng;
- thứ tự gộp theo mặc định ở mục «Thứ tự gộp khi tranh chấp»;
- chủ kho muốn giao thêm thì viết `governance/delegation.yaml` ở nhánh chính; máy không viết tệp ấy.

Giám sát không gộp hay xếp thứ tự bằng cách nào khác các lệnh của mục này.
<!-- LUAT-LOI-GOP>>> -->
- Vẫn hỏi chủ kho: chuyển hàng (`reassign-row`), mở dãy (`open-lane`), phán quyết chung (`shared-ruling`), lộ trình
  (`roadmap`), dọn phiên (`session`). Không bao giờ thuộc quyền nào (vùng cấm):
  chữ ký ở cổng, cắt bản, xoá nhánh còn commit chưa gộp, đẩy lên kho khác, đổi cài đặt GitHub, `.github/workflows/`,
  `governance/`, luật sản phẩm, phạm vi, luật và bản uỷ quyền của chính đợt.

## Trả lời «tiến độ»

<!-- <<<TIEN-DO -->
**Chủ kho hỏi «tiến độ»** (hay hỏi bao giờ gộp, còn việc gì): trả lời bằng khối máy in, không tự viết danh sách. Máy liệt đủ
việc chưa gộp, việc nào đang chạy, việc nào đứng và đứng vì gì; giờ là phần của bạn, máy không bao giờ tự điền.

1. Xem khối: `node <thư mục đợt>/loi/dieu-phoi.mjs tien-do`.
2. Dòng nào ghi «chưa rõ vì sao» mà bạn biết lý do thì khai trước. Điều máy tự biết lúc xong:
   `node <thư mục đợt>/loi/dieu-phoi.mjs cho <việc> --toi gop:<hồ sơ>` (hoặc `ky:`, `duyet:`). Điều khác:
   `node <thư mục đợt>/loi/dieu-phoi.mjs cho <việc> --cau '<điều đang chờ>' --ai '<ai gỡ>'`, xong thì `node <thư mục đợt>/loi/dieu-phoi.mjs cho-xong <mã>`.
   Không biết thì để nguyên chữ ấy; không hỏi chủ kho chỉ để khai. Câu chủ kho phải trả lời vẫn ghi bằng `hoi`, không bằng `cho`.
3. Điền rồi in lại. Việc đang chạy dùng `gop`, việc đang đứng dùng `con`; việc không ước được thì bỏ dòng ấy. Gần đúng là được:

```
node <thư mục đợt>/loi/dieu-phoi.mjs tien-do --dien - <<'DIEN_HET'
gop | <việc đang chạy> | <gộp khoảng mấy giờ> | <muộn là mấy giờ>
con | <việc đang đứng> | <số giờ còn lại sau khi gỡ> | <số giờ muộn nhất>
ke | <việc kế và điều kiện để nó bắt đầu>
may | <vì sao máy trống, hoặc máy đang nhường ai>
DIEN_HET
```

4. Trong câu trả lời, dán nguyên khối vừa in. Chủ kho hỏi thêm điều khác thì trả lời bên dưới khối.

Mỗi lần được hỏi thì ước lại từ đầu: giờ của câu trước không được máy giữ. Lệnh báo đợt chưa có khối này thì trả lời theo luật của đợt.
<!-- TIEN-DO>>> -->

## Thứ tự gộp khi tranh chấp

- Thứ tự mặc định: bộ phát lịch cấp khoá `merge` cho từng dãy một; đơn xếp theo mốc của hàng, cùng mốc thì theo giờ
  xin. Giám sát xếp lại bằng `thu-tu-gop` khi kho có bản uỷ quyền nhận `merge-order`. Luật riêng của đợt ghi khác thì
  theo luật riêng.
- Lệnh gộp thoát 4: dòng lệnh in nói vì sao (nhánh chính đã tiến và trùng tệp, PR xung đột, CI chưa xong). Làm đúng điều
  dòng ấy bảo — thường là gộp nhánh chính vào nhánh, đẩy, chờ CI xanh trên đầu nhánh mới — rồi chạy lại lệnh gộp. Khoá
  `merge` vẫn của dãy trong lúc ấy: thoát 4 không nhả khoá, đừng nhả rồi xin lại; chờ lâu quá hạn thuê thì xin `gia-han`.

## Thêm khoá của bản gói mới vào đợt đang chạy

<!-- <<<BAT-KHOA-BA-BUOC -->
Thêm khoá cấu hình của một bản gói mới vào `dieu-phoi.config.json` của đợt đang chạy — làm đủ ba bước, đúng thứ tự:

1. Nâng lõi của đợt: nâng gói, dừng bộ phát lịch (`dung`), rồi chạy lại `chay` — lệnh chép lõi của gói đang cài vào
   `loi/` của đợt.
2. Mở lại mọi phiên dãy và dựng lại lịch 30 phút trên gói mới; dãy đang dở lượt chấm thì chờ lượt ấy xong rồi mới mở.
3. Rồi mới thêm khoá của bản mới vào `dieu-phoi.config.json` của đợt.

Làm ngược — thêm khoá trước khi nâng lõi — thì lõi cũ gặp khoá lạ: nhịp không cấp lượt, không duyệt yêu cầu nào, cho tới
khi khoá được gỡ hoặc lõi được nâng. Khoá mà bản cũ đã biết thì thêm lúc nào cũng được. Bước 2 là lời dặn: phiên mở từ
trước được báo là vẫn chạy bộ chặn của gói cũ (giám sát một đợt ở kho tiêu thụ, 10/12); gói chưa có phép kiểm nào tự thấy
điều ấy.
<!-- BAT-KHOA-BA-BUOC>>> -->

## Nhật ký
