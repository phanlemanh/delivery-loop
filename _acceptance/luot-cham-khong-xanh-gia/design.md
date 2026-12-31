# Thiết kế: lượt chấm không xanh giả, không chạy lại điều đã xanh

Vòng kit 1 — chủ kho gọi tên 20/12/2026. Gốc: `onehub-inventory/_acceptance/nhan-can-va-doi-nguoi-giu` (đợt studio
20/12, kit 3.10.0). Nguồn: issue 156 mục 1, 3, 4, 5 và issue 138 mục 5 của kho này.

## Ý định

Một lượt chấm chỉ có giá trị khi màu của nó tin được và nó không bắt máy làm lại điều đã biết. Đợt 20/12 ở
onehub-inventory cho thấy sáu chỗ lượt chấm làm sai một trong hai điều ấy; một chỗ (mục 5a của issue 156) đã đốt trọn
một vòng chấm, khoảng ba giờ máy. Người hưởng: phiên Claude Code chạy lượt chấm ở mọi kho tiêu thụ, và qua nó là người
ký ở Cổng Bằng chứng — họ đọc một phán quyết không mang màu xanh mượn từ một commit khác.

Trace: nguyên tố 2 (bằng chứng không tự dối) cho mục 1, 3, 4, 5; thước «giờ máy trên mỗi kết quả gộp» cho mục 2.

## Sáu mục — tái hiện trên 3.10.0 trước khi thiết kế

Ca tái hiện dựng kho git tạm bằng mã, chạy `s4-args.mjs` thật và bộ chấm thật (`acceptance-verify.js` qua
`tests/workflows/harness.mjs`) trên commit `526cad2b1` (nhãn v3.10.0).

| # | Mục | Tái hiện | Điều đo được |
|---|-----|----------|--------------|
| 1 | Đường nền nối `node_modules` bằng liên kết | Có | Worktree đường nền có `node_modules -> <kho>/node_modules`. Lệnh đối chứng chỉ xanh khi `node_modules` là thư mục thật ra đỏ trên code cũ, và eval của nó vắng khỏi danh sách «không phân biệt». |
| 2 | Thử lại cùng lượt không mang eval xanh của lần bị chặn | Có | Lượt 1 bị chặn vì một eval không chạy được; lần thử lại gọi lại cả ba lệnh, kể cả hai lệnh vừa xanh. |
| 3 | Đổi mốc mang sang làm lọt eval có `paths` đã đổi | Có | E2 xanh ở S1, `src/b.js` đổi ở S2, lần chấm ở S2 không chạy được E2; thử lại với `--carry-anchor S2` thì E2 «mang từ vòng 1» và lượt ra PASS mà không chạy E2. |
| 4 | Mục trong hợp đồng của lần bị chặn rơi ở lần chạy lại | Có | Lần bị chặn có một mục trong hợp đồng mức vừa đã qua bác bỏ; lần thử lại làn tìm lỗi im thì lượt ra PASS, mục biến mất. |
| 5 | Eval ui-check không khai `ref` | Có | `s4-args` thoát 0, eval không có `ref`; dòng `verifier:` tác tử tổng hợp tự điền (đường dẫn spec) giữ nguyên trong báo cáo. |
| 6 | Tác tử ui-check ghi tệp chạy vào `evidence/` của hồ sơ | Là giới hạn đã khai | Kit chỉ có lời dặn và nhãn «ghi thẳng» (đọc từ chữ tác tử khai). Hồ sơ `anh-ui-cho-lenh-may-xong` đã khai giới hạn này kèm ngưỡng «≥1 báo cáo ở kho tiêu thụ → mở vòng cho chốt máy»; ca onehub vòng 5 là lần chạm ngưỡng. |

Hai điều đọc mã cho thấy khác với lời issue, ghi ra để không sửa nhầm chỗ:

- **Mục 1.** Bộ chấm không có khái niệm «đỏ có sẵn từ gốc»: eval đỏ ở cây đang kiểm luôn kéo REJECT, đường nền đỏ hay
  không. Xanh giả thật nằm ở chiều ngược: đường nền đỏ vì hạ tầng được đọc là «eval có phân biệt», nên eval xanh cả trên
  code cũ lẫn code mới không bị gọi tên. Đường nền là tín hiệu phụ — nó không đổi phán quyết, nó đổi một nhãn trên thẻ.
- **Mục 5.** Eval ui-check thường không có `cmd`, nên gần như mọi eval ui-check ở mọi kho đều «không khai ref». Dừng ở
  `s4-args` là chặn mọi hồ sơ như vậy.

## Các ngả đã cân

### Mục 1 — `node_modules` của worktree đường nền

Hai phép đo 20/12 trên máy làm vòng quyết hình dạng của ngả này:

- `cp -cR` của macOS KHÔNG thất bại khi không clone được: trang man nói nó rơi về sao đầy đủ, và đo thật (sao sang
  một ổ HFS+ tạm) thoát 0 với bản sao đầy đủ. Nên «thử `cp -c`, hỏng thì liên kết» không bao giờ tới nhánh liên kết —
  phản biện context sạch bắt chỗ này (`gap-probe.md`, P1 thứ nhất).
- Cùng ổ APFS: 1,4 GB, 54 945 tệp sao kiểu clone trong 6,7 giây.

- **(khuyến nghị, Hỏi-2) Sao kiểu clone CHỈ khi máy chắc rẻ; không thì liên kết như cũ, và đỏ trên nền liên kết đọc
  «không so được».** Kịch bản dò trước khi sao: trên macOS, `node_modules` của kho và worktree tạm phải cùng thiết
  bị (`stat -f %d`) — ổ dữ liệu của macOS là APFS nên cùng thiết bị là clone được; trên hệ khác dùng
  `cp -R --reflink=always`, lệnh này thoát khác 0 khi hệ tệp không clone được. Dò không qua hay sao hỏng → liên kết
  như bản 3.10.0. Bản sao đi vào tên tạm rồi đổi tên, nên sao dở không để lại thư mục nửa vời. Mỗi thư mục in một dòng
  dấu `__BL_NOI ban-sao|lien-ket <đường>`. Không bao giờ sao đầy đủ, nên giá mọi kho trả có trần: thời gian clone.
- Khoá cấu hình bật theo lựa chọn (lối khác của Hỏi-2) — theo đúng thứ tự nghiệm của `CLAUDE.md` nó đứng trước «đổi
  mặc định». Giá: kho dính sự cố phải biết khoá mới gỡ được; kho không bật giữ nguyên hành vi 3.10.0 từng byte, kể cả
  việc đọc đỏ trên nền liên kết là «đỏ trên code cũ».
- Bản sao đầy đủ khi không clone được — loại: không có trần thời gian cho bước sao (macOS không có `timeout`).

Khi rơi về liên kết, kit biết worktree không trung thực với một checkout thật. Lệnh đối chứng **đỏ** trên worktree ấy
đọc là «không so được với mốc» (cùng đường với «không đo được trên code cũ» đã có: `n-a` kèm lý do, lên báo cáo và
bảng điều kiện); lệnh **xanh** vẫn là xanh. Kho không có `node_modules` không in dòng dấu nào và không đổi gì. Ở lối
khoá bật theo lựa chọn, nhãn «không so được» chỉ áp khi khoá bật mà dò không qua.

### Mục 2, 3 — nguồn dòng eval để mang sang

Hôm nay `carry-plan` đọc «lượt trước = số lượt trừ một» và chỉ xét tệp đổi từ mốc `--carry-anchor` tới HEAD.

- **(chọn) Nguồn là lần chấm, và tệp đổi tính từ commit của dòng gốc.**
  1. Khi `s4-args` quyết «thử lại cùng lượt» vì bị chặn hạ tầng, nó trao `ts` của lần bị chặn cho `plan()`; nguồn dòng
     eval là đúng các dòng của lần ấy (lần ấy ghi một dòng cho mọi eval: xanh, đỏ, mang sang, không chạy được). Thử lại
     vì «cây đổi trong lượt chấm» không dùng nguồn này — lần chấm ấy không tin được.
  2. Với từng eval, tệp đổi = hợp của danh sách từ mốc và danh sách `git diff <commit dòng gốc>..HEAD` (cùng bộ lọc
     ngoài-vật của `s4-args`). Commit gốc không đọc được → chạy lại, nói lý do. Luật mới không bao giờ mang nhiều hơn
     luật cũ vì lý do tệp đổi.
  3. Lượt 1 thử lại không cần cờ nào (hôm nay lượt 1 không có đường mang eval); lượt ≥ 2 vẫn đòi `--carry-anchor` hoặc
     `--no-carry` như cũ. `--no-carry` thắng mọi thứ.
- Chỉ sửa `prevRound` thành «lượt ≤ lượt này, dòng cuối thắng» — loại: trộn dòng của nhiều lần chấm ở nhiều commit, vấp
  luật «sha thuần nhất» và nhận cả dòng của lần chấm cây-đổi.
- Bắt phiên truyền thêm cờ ở lần thử lại — loại: phiên quên cờ là đúng lớp lỗi «quên carry đốt round» đã đo.

  4. *(thêm 21/12, AC-10)* Lệnh của eval cũng phải còn đúng. Eval trỏ `config:<khoá>` thì phép so định nghĩa không thấy
     lệnh đổi, vì chữ trong `evals.yaml` giữ nguyên. So lệnh khoá giải ra hôm nay với lệnh dòng sổ lượt gốc ghi; khác,
     hay dòng ấy không ghi lệnh, thì chạy lại và nói lý do. Áp cho mọi đường mang eval, vì lỗ này có sẵn ở lượt thường
     từ trước vòng (đã tái hiện trên bản gốc). Đo 21/12 trong kho này: 0/11 631 dòng eval thiếu lệnh.
     Loại lối «cấu hình đổi thì không mang eval nào»: một dòng ghi chú trong cấu hình đủ bắt chạy lại trọn lượt.

Khoá bộ test (kho khai `feature_loop.suite_paths`) đi cùng hai luật ấy trong `planSuites`: thử lại cùng lượt lấy dòng
`SUITE-…` của lần bị chặn, và «lần sửa» tính từ commit của dòng gốc.

### Mục 4 — mục trong hợp đồng của lần bị chặn

- **(chọn) Chỉ khi thử lại cùng lượt sau khi bị chặn hạ tầng**, `plan()` mang cả mục trong hợp đồng của lần bị chặn
  (đã qua bác bỏ, đã phân loại), giữ `inContract`, AC và mức. Bộ chấm đưa chúng vào đúng tập kéo phán quyết «chờ người
  quyết» và vào mục «Trong hợp đồng» của bản findings; không phân loại, không bác bỏ lại; làn tìm lỗi thấy lại đúng mục
  ấy thì vẫn là một mục. Lượt sửa sau REJECT không mang mục trong hợp đồng — máy vừa sửa chúng.
- Mang mục trong hợp đồng ở mọi lượt — loại: phá điều hồ sơ `muc-trong-hop-dong-chan-pass` đã chốt («trong hợp đồng thì
  không carry: máy sửa chúng trong lượt này»).

Mục mức nặng *(sửa 21/12, AC-11)*: bản đầu của thiết kế viết rằng chúng không tới đây, vì lần bị chặn có mục nặng
trong hợp đồng thì `s4-args` không cho thử lại cùng lượt. Sai ở một ca: bước phân loại trả thiếu mục thì `s4-args` coi cả
bước là hỏng và vẫn cho thử lại, trong khi mục nặng đã gắn AC và đã qua bác bỏ nằm sẵn trong sổ. Nay mục ấy được mang
sang và lần thử lại ra `REJECT`: máy sửa rồi chấm lượt kế, cùng kết cục với một mục nặng vừa tìm thấy.

- Cho mục nặng ra «chờ người quyết» — loại: thêm một lượt gọi người cho việc máy tự sửa được.
- Không cho thử lại khi có mục nặng dù phân loại thiếu — loại: đổi luật «phân loại hỏng là hạ tầng hỏng» mà hồ sơ
  `ha-tang-khong-dot-luot` đã chốt và có ca kiểm giữ.

### Mục 5 — dòng `verifier:` của eval ui-check

- **(chọn) Máy chốt mặc định theo chính tài liệu của kit.** `eval-executors.md` đã định: giá trị verifier của ui-check
  là script kiểm nếu có, không thì `config:dev_server.start`. `s4-args` đặt `ref: config:dev_server.start` cho eval
  ui-check không tự khai `ref` khi khoá ấy giải được trong `_acceptance/config.yaml`; bước chốt verifier sẵn có ghi đè
  điều tác tử tổng hợp tự điền. Khoá không giải được → tham số như cũ, `s4-args` in một dòng cảnh báo gọi tên eval và
  cách khai `ref:`. Eval tự khai `ref:` giữ nguyên.
- `s4-args` dừng khi thiếu `ref` — loại: chặn mọi hồ sơ có eval ui-check thường ở mọi kho, giữa vòng.
- Chốt «không có nguồn» — loại: lưới L2 không nhận chữ ấy, mọi hồ sơ ui-check sẽ bị chặn ở lưới.

### Mục 6 — tệp tác tử chấm ghi vào `evidence/` của hồ sơ

- **(khuyến nghị — phần CỘNG, chờ chủ kho ở Cổng Phạm vi, Hỏi-1) Máy gọi tên ở hai đầu tất định của lượt.**
  `s4-args` chụp danh sách tệp dưới `_acceptance/<slug>/evidence/` trước lượt (cùng chỗ chụp cây); `thuoc-vat --write`
  so sau lượt: tệp mới không phải bản chép từng byte của một tệp trong chỗ tạm của kit
  (`.acceptance-runs/<slug>/s4-ui/`) là «tệp lạ» — in tên từng tệp kèm việc phải làm và ghi một dòng sổ
  `kind: "tep-la-ho-so"`. Không khoá lượt, không tự dời tệp (lệnh máy của kho có thể ghi vào đó theo lệ riêng).
- Không làm gì, giữ giới hạn đã khai và đếm tiếp — lối khác của Hỏi-1.
- Khoá ghi thư mục `evidence/` trong lúc chấm — loại: bước chép khung của chính kit ghi vào đó trong lượt.

## Cân trên mọi kho

| Thay đổi | Kho không dính sự cố được gì | Mất gì | Bậc nghiệm |
|----------|------------------------------|--------|-----------|
| Bản sao `node_modules` (chỉ khi clone được) | Đường nền chạy trên cây giống checkout thật; lệnh đối chứng thôi ghi vào `node_modules` của cây đang kiểm | Vài giây mỗi lượt có đường nền (6,7 giây cho 55 nghìn tệp), tính vào trần 480 giây của làn | Đổi mặc định có trần giá — hay bật theo lựa chọn: Hỏi-2 |
| Đỏ trên nền liên kết → «không so được» | Không đọc nhầm đỏ hạ tầng thành «có phân biệt» | Máy không clone được (Linux ext4, kho khác ổ) mất nhãn «đỏ trên code cũ» cho lệnh đỏ thật | Bộ đọc khoan dung, nói lý do — theo cùng lối của Hỏi-2 |
| Thử lại cùng lượt tự mang eval/bộ test xanh | Lần thử lại không chạy lại điều vừa xanh | Eval khai `paths` thiếu có thể được mang khi cây đổi giữa hai lần — cùng rủi ro đã nhận của mang sang theo `paths`; `--no-carry` vẫn có | Đổi mặc định ở lượt 1 thử lại — theo lời đề nghị của issue |
| Tệp đổi tính từ commit dòng gốc | Không eval nào mang màu xanh của commit cũ hơn mốc | Có thể chạy lại nhiều hơn khi mốc bị dời | Siết, an toàn hơn |
| Lệnh của eval đổi trong cấu hình thì chạy lại (AC-10) | Không eval nào mang màu xanh của một lệnh khác | Chạy lại đúng eval có lệnh đổi, ở cả lượt thường | Siết, an toàn hơn; cấu hình đổi chỗ khác không ảnh hưởng |
| Mục nặng theo lần thử lại (AC-11) | Lần thử lại không ra PASS trên một lỗi nặng đã biết | Một lượt sửa thay vì một PASS sai | Đóng lỗ của chính vòng |
| Mục trong hợp đồng theo lần thử lại | Lần thử lại không «mất» mục người phải quyết | Phán quyết thử lại là «chờ người quyết» thay vì PASS khi làn tìm lỗi không thấy lại | Đóng giới hạn đã khai |
| Verifier mặc định của ui-check | Báo cáo qua lưới L2 không phụ thuộc chữ tác tử | Dòng `verifier:` thôi mang tên script tác tử tự chọn (kho muốn tên riêng thì khai `ref:`) | Mặc định theo tài liệu sẵn có; kho thiếu khoá: như cũ + cờ vàng |
| Gọi tên tệp lạ | Biết ngay sau lượt chấm, trước khi commit hồ sơ | Một dòng sổ và vài dòng in khi lệnh máy của kho tự ghi vào `evidence/` | Phần CỘNG — chờ duyệt |

Đường đọc-cũ: sổ không có dòng `round-tally` hay thiếu `sha` đọc như trước vòng; tệp tham số đời cũ không có ảnh chụp
`evidence/` thì bước so tệp lạ bỏ qua; khoá mới trên `carriedFindings` (`inContract`, `acRef`) chỉ có ở mục trong hợp
đồng.

## Phép đo

Ca sống ở `tests/workflows/luot-cham-khong-xanh-gia.test.mjs` (tên ca «XG-<n> », n = số AC), cùng khuôn với
`tests/scripts/cham-lai-khong-tu-doi.test.mjs`: kho git do mã dựng, tham số do `s4-args` thật sinh, dòng sổ do bộ chấm
thật ghi, kịch bản đường nền chạy thật bằng `bash`. Bản «trước vòng» lấy bằng `git archive <gốc vòng>` trọn các thư mục
của kit; mỗi ca chiều đỏ chứng trên bản ấy rằng fixture tái hiện lỗi, mỗi ca chiều im so bằng nhau với bản ấy. Mỗi khẳng
định âm tính có đối chứng dương trên cùng fixture và ghim thông điệp. Commit ca đứng trước commit vật.

Phản biện context sạch đòi thêm ba loại hàng, đã đưa vào evals: hồ sơ do lần thử lại thật sinh đi qua bộ đọc thật
(bộ kiểm bằng chứng, nhãn cạnh gãy, thẻ); luật «tính từ commit dòng gốc» có hàng nó là nguyên nhân duy nhất (mốc mang
sang bị dời ở một lượt thường); và chiều im của tệp lạ đo trên bước chép khung thật của kit.

Đường phán quyết đổi thành phần ở hai chỗ (mục mang sang trong hợp đồng vào tập kéo «chờ người quyết»; kế hoạch mang
eval) — cả hai có răng hai chiều: XG-3/XG-4/XG-6 (đỏ) và XG-9 (im).

## Dự báo năm dòng số

| Dòng | Dự báo | Vì sao |
|------|--------|--------|
| 1. làm-xong → gộp | ↓ | Lần thử lại sau khi bị chặn hạ tầng ngắn lại; bớt sửa tay dòng verifier và dời tệp |
| 2. lượt gọi người / vòng | = trong thiết kế · ↓ ngoài thiết kế | Bớt các lượt «lưới L2 chặn báo cáo», «lint đỏ vì tệp lạ» |
| 3. vòng bị hạ tầng kit đốt lượt chấm | ↓ | Mục 5a từng đốt một vòng |
| 4. token máy / vòng | ↓ ở vòng có thử lại · = ở vòng khác | Eval đã xanh không gọi tác tử lần hai |
| 5. phút máy / lượt chấm | ↓ ở lần thử lại · +vài giây ở làn đường nền | Bản sao `node_modules` |

Điều kiện tin cậy: (i) đường verdict đổi thành phần kèm răng cả hai chiều như trên; (ii) số lượt chấm sai giữa hai mốc
không tăng — đọc ở ngưỡng (a) của luật chiều rộng, không dựng phép đo mới.

## Giới hạn khai ngay lúc thiết kế

1. Turbopack thật chưa chạy ở đây (onehub-inventory không có trên máy này); ca kiểm dùng một lệnh từ chối
   `node_modules` là liên kết làm vật thế. Reality đọc: lượt đường nền đầu tiên của onehub-inventory sau khi cài mốc có
   vòng này.
2. Máy không sao kiểu clone được (Linux ext4 như CI của kho này, kho nằm khác ổ với thư mục tạm) vẫn dùng liên kết;
   ở đó lệnh đối chứng đỏ đọc «không so được». Ngưỡng dựng bản sao đầy đủ có trần: ≥ 1 kho báo nhãn ấy trên lượt thật.
   Phép dò macOS tin «cùng thiết bị = APFS»; người đặt thư mục tạm lên một ổ không phải APFS mà kho cũng nằm đó thì
   bước sao thành sao đầy đủ — ngưỡng: ≥ 1 lượt đường nền quá trần sau mốc có vòng này.
3. Đỏ hạ tầng trên đường nền ngoài các dấu máy nhận được (mã 97, 127, quá trần, nền liên kết) vẫn đọc là đỏ.
4. Mục 6 chỉ gọi tên; dời tệp là việc của phiên theo lời trong SKILL. Ngưỡng dựng khoá: ≥ 1 hồ sơ ở kho tiêu thụ có
   dòng `tep-la-ho-so` mà tệp ấy vẫn nằm trong commit của hồ sơ.
5. Bước sao `node_modules` không có trần riêng; nó ăn vào trần tổng 480 giây của làn đường nền.

## Việc để lại cho người làm

Tên hàm, chỗ đặt khối marker, hình dạng chính xác của dòng in — theo nếp của tệp đang sửa. Chữ người đọc
(`CHANGELOG.md` mục chưa phát hành, mục S4 của SKILL, GUIDE §7.1 nếu chạm) đi cùng commit của vật nó tả.

## Rút gọn 21/12 — PR 164 đã làm bốn trong sáu mục

Hồ sơ `va-loi-luot-cham-issue-156` vào `main` ngày 21/12, sửa cùng bốn tệp vật với vòng này. Mười bốn tình huống được chạy
lại bằng mã của `main` tại `b51865e5a`:

| Tình huống | `main` cho ra | Giữ ở vòng này? |
|---|---|---|
| Đường nền dựng `node_modules`; nền liên kết đọc «không so được» | đã đúng | Rút AC-1, AC-2 |
| Thử lại lượt 1 với `--carry-anchor` | mang E1, E3; chạy lại E2 | Rút phần này của AC-3 |
| Tệp đổi giữa commit gốc và mốc | E2 chạy lại | Rút phần này của AC-4 |
| Bộ test chung ở lần thử lại, tệp của khoá đổi | đã đúng | Rút AC-5 |
| `ref` của eval giao diện · tệp chạy lạc | đã có cách làm riêng | Rút AC-7, AC-8 |
| Eval đạt 4/5 ở lần bị chặn | vẫn mang | Giữ — AC-3 |
| Lần chấm có nhãn cây đổi | vẫn mang cả ba eval | Giữ — AC-3 (Hỏi-1) |
| Tệp trong `paths` sửa mà chưa commit | vẫn mang | Giữ — AC-4 |
| Tệp tên có dấu đã đổi, mốc nằm ở commit đổi | vẫn mang | Giữ — AC-4 |
| Mục vừa trong hợp đồng của lần bị chặn | mất, lượt ra `PASS` | Giữ — AC-6 |
| Mục nặng trong hợp đồng, phân loại trả thiếu | mất, lượt ra `PASS` | Giữ — AC-11 |
| Lệnh eval đổi trong cấu hình (lượt thường và thử lại) | vẫn mang, lệnh mới không chạy | Giữ — AC-10 |

Ba lối đã cân: **rút gọn về phần còn hở** (khuyến nghị); **giữ cả hai bản** (hai cách dựng đường nền, hai cách chốt
verifier cho cùng một lỗi — bác); **đóng PR 160, ghi hạt giống** (rẻ nhất hôm nay, nhưng `main` còn báo `PASS` khi lỗi
trong hợp đồng đã rơi mất).

Dự báo năm dòng số của phần còn lại: 1 (làm-xong → gộp) = · 2 (lượt gọi người) = trong thiết kế · 3 (vòng bị hạ tầng đốt
lượt chấm) = · 4 (token) = , tăng nhẹ ở lần thử lại có eval không chắc · 5 (phút máy) = , cùng lý do. Kho không gặp các tình
huống trên không đổi gì (AC-9). Điều kiện tin cậy: đường phán quyết đổi thành phần ở AC-6 và AC-11, kèm răng cả chiều đỏ lẫn
chiều im.

## Mở lại 22/12 — trả lại sau lượt chấm 3

Lượt chấm 3 ra `PENDING-JUDGMENT` với hai mục trong hợp đồng và mười một mục ngoài. Chủ kho trả lại bốn mục; cả bốn đã
tái hiện bằng ca đỏ trên cây của vòng, commit trước vật (`c07a90b9b`):

| Mục | Tình huống | Cây lượt 3 · `main` | Cách sửa (một chỗ) |
|---|---|---|---|
| AC-10 | Thân khối chữ của eval có dòng bắt đầu bằng «cmd:» | lệnh đổi mà vẫn mang · cũng mang | `carry-plan.mjs` lấy `cmd`, `executor` từ bộ đọc eval chung, không từ dòng quét |
| AC-4 | `mv` rồi `git add -N`: git báo đổi tên ở cột cây làm việc | đường gốc không được tính · cũng mang | `docTepBanGit` xét chữ đổi tên ở cả hai cột |
| AC-12 (Ngoài-4) | Thử lại có mục mang sang, phân loại trả thiếu, thêm mục mới gắn hợp đồng | mục mới mất khỏi bản findings · mục mang sang mất | khối «Trong hợp đồng» dựng từ mục mang sang cộng mục tươi đã gắn hợp đồng, tách khỏi tập kéo phán quyết |
| AC-13 (Ngoài-1) | Lần chấm REJECT/PENDING có nhãn cây đổi, chấm lại cùng lượt | mục rơi, ra `PASS` · như nhau | `carry-plan.mjs` coi lần nguồn cùng lượt có nhãn cây đổi là lần thử lại |

Lối đã cân cho AC-12: **cho mục mới kéo phán quyết khi bước phân loại trả thiếu** — bác, vì luật «phân loại hỏng thì không
tin nhãn của nó» là của kit, đổi nó nằm ngoài lời trả lại; vòng chỉ sửa chỗ mục biến khỏi mắt người ký. Lối đã cân cho
AC-13: **mang mục từ mọi lần chấm có nhãn cây đổi, kể cả lượt trước** — bác, vì lượt sửa sau `REJECT` đã có luật riêng.

Dự báo năm dòng số không đổi so với mục trên, trừ dòng 2: thêm một lượt gọi người trong thiết kế (duyệt lại phạm vi), tổng
vòng này vượt trần T3 = 4 — ghi vào hồ sơ mốc như lượt ngoài mục tiêu do chủ kho chọn. Lượt chấm 4 vượt trần ba lượt.
Điều kiện tin cậy: đường phán quyết đổi thành phần ở AC-13 (thêm một nguồn mang sang), kèm răng đỏ (bản trước vòng ra
`PASS`) và im (lần chấm không nhãn: lượt kế không mang).

## Thu về 22/12 — phần `main` 3.11.0 chưa có, kèm một lỗ mới

Mốc 3.11.0 (PR 165) sửa cùng vùng mang sang. Chủ kho chọn thu PR 160 về phần còn riêng. Đo lại trên `cf27e6075`:

| Tình huống | 3.11.0 cho ra | Giữ ở vòng này? |
|---|---|---|
| Lần chấm có nhãn cây đổi, eval và bộ test | lùi về lần sạch trước đó | Rút |
| Lệnh `config:` viết một dòng đổi | chạy lại | Rút |
| Eval đạt 4/5, chấm lại cùng lượt | vẫn mang | Giữ — AC-3 |
| Tệp chưa commit · tên có dấu · đổi tên khai `git add -N` | vẫn mang | Giữ — AC-4 |
| Lệnh dạng khối · dòng «cmd:» trong thân khối chữ | vẫn mang | Giữ — AC-10 |
| Mục trong hợp đồng sau lần bị chặn hay lần có nhãn cây đổi | mất, ra `PASS` | Giữ — AC-6, 11, 12, 13 |
| Mục vừa/thấp, `REJECT`, chỉ sửa thước, chấm lại cùng lượt | mất, ra `PASS` | Thêm — AC-14 |

**Vì sao có lỗ mới.** Trước 3.11.0, `REJECT` luôn sang lượt kế, nên hai lối chấm lại cùng lượt chỉ là «bị chặn» và «cây đổi».
3.11.0 thêm lối thứ ba, còn điều kiện mang mục của nhánh này liệt đúng hai lối cũ.

**Cách sửa:** điều kiện mang mục trong hợp đồng ở `carry-plan.mjs` thành «lần chấm gần nhất có bảng điều kiện (`lanMuc`) cùng lượt với lần
đang chuẩn bị», không liệt từng lối. Nguồn của MỤC tách khỏi nguồn của EVAL: khi lần gần nhất có nhãn cây đổi, eval lùi về lần
sạch trước đó (AC-2 đã ký của hồ sơ `luot-cham-chi-sinh-khi-vat-doi`), còn mục vẫn lấy từ chính lần có nhãn. Ca XG-13 ở lượt 2 đo
đúng chỗ giao ấy. Bất biến: chấm lại cùng lượt nghĩa là vật không đổi, nên lỗi của vật chưa thể hết.

Lối đã cân:
- **Thêm riêng lối thứ ba vào danh sách** — bác: lối thứ tư xuất hiện thì hở lại đúng lớp này.
- **Có mục vừa/thấp thì không cho chấm lại cùng lượt** — bác: trái AC-6 đã ký của hồ sơ `luot-cham-chi-sinh-khi-vat-doi`.
- **Mang mục sang cả lượt kế** — bác: trái vế «lượt sửa sau `REJECT` không mang» đã duyệt ở AC-6, AC-11, AC-13.

**Cân trên mọi kho.** Kho không có mục trong hợp đồng ở lần `REJECT`: không đổi gì (AC-9, chiều im của AC-14). Kho có mục: mất một
`PASS` tự động, được một câu hỏi ở Cổng Bằng chứng về đúng mục ấy. Kho tắt `cung_luot_khi_vat_khong_doi`: không đổi gì.

**Dự báo năm dòng số:** 1 (làm-xong → gộp) = · 2 (lượt gọi người) ↑ nhẹ ở lượt có mục vừa/thấp, vì trước đó lượt ấy ra xanh
giả · 3 (lượt bị hạ tầng đốt) = · 4 (token) = · 5 (phút máy) = , thêm một eval chạy lại ở ca 4/5. Riêng vòng này vượt trần T3
bốn lượt gọi người, và lượt chấm 5 vượt trần ba lượt.

**Điều kiện tin cậy:** đường phán quyết đổi thành phần ở AC-6, 11, 12, 13, 14; mỗi chỗ có răng đỏ (v3.11.0 ra `PASS`) và răng im.
