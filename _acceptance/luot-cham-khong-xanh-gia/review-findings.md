## Trong hợp đồng

- **Phép so lệnh của AC-10 bị bỏ qua lặng khi thân khối `expected: >` có dòng bắt đầu bằng `cmd:`: eval có lệnh đã đổi vẫn được mang, lượt ra PASS** — `plugins/feature-loop/scripts/carry-plan.mjs:159` · medium · AC: AC-10
  `parseEvals` của carry-plan quét từng dòng và không bỏ qua thân khối. Một dòng `cmd: …` nằm trong thân `expected: >` (hay `steps`) ghi đè `cur.cmd`. Phần sửa của vòng này chỉ đọc lại bằng `lib/eval-yaml.cjs` khi `cmd` chính nó là dấu khối. Vì vậy `e.cmd` không còn khớp `/^config:/`, và cả nhánh so lệnh bị bỏ qua mà không in lý do. s4-args đọc cùng tệp bằng eval-yaml.cjs, bộ đọc này nuốt đúng thân khối, nên hai bên hiểu khác nhau về cùng một eval.  Tái hiện: E3 có `cmd: config:executors.test.k3` và `expected: >` với dòng thân `cmd: echo 3`. Lần 1 BLOCKED vì E2. Đổi khoá k3 từ «echo 3» sang «echo 9», commit, rồi thử lại với --carry-anchor. Kết quả: carriedEvals = [E1, E3], lượt chấm chỉ gọi «echo 2», verdict PASS. «echo 9» không bao giờ chạy, dù args.evals của E3 ghi cmd là «echo 9».  Hướng sửa: luôn lấy `cmd` và `executor` từ `docTruongEval` (eval-yaml.cjs), không chỉ khi `cmd` là khối.
- **docTepBanGit đọc sai đường gốc khi đổi tên nằm ở cột cây làm việc («` R`»): eval có paths khớp tệp cũ vẫn được mang** — `plugins/feature-loop/scripts/carry-plan.mjs:280` · low · AC: AC-4
  Hàm chỉ xét cột chỉ mục (`muc[i][0]`) để biết mục kế là đường gốc. Với đổi tên chưa vào chỉ mục (`mv a b; git add -N b`), `git status --porcelain -z` in ` R b\0a\0`: chữ R ở cột thứ hai. Đường gốc `src/c.js` bị coi là một mục riêng và bị `.slice(3)` cắt thành `/c.js`, nên không khớp paths nào.  Tái hiện: sau lần bị chặn, `mv src/c.js src/zz.js` rồi `git add -N src/zz.js`, chạy s4-args với --carry-anchor. E3 (paths: [src/c.js]) vẫn nằm trong carriedEvals và không có dòng lý do, dù tệp nó đo không còn trong cây. AC-4 đòi tệp chưa commit khớp paths phải làm eval chạy lại. Đoạn này chuyển từ s4-args sang; ở đó nó vô hại vì chỉ dùng để hỏi cây có tệp dở hay không, nay nó quyết việc mang từng eval.  Hướng sửa: xét cả hai cột, `/[RC]/.test(muc[i].slice(0, 2))`.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Thử lại cùng lượt vì «cây đổi» vẫn đánh rơi mục trong hợp đồng: REJECT mức nặng thành PASS mà không ai sửa**
  Người dùng thấy gì: Khi lượt chấm bị chấm lại chỉ vì cây tệp đổi, một lỗi nặng đã tìm ra ở lần trước có thể biến mất và lượt ra kết quả đạt. Người dùng có thể nhận một sản phẩm còn lỗi nặng mà báo cáo vẫn xanh.
  Căn cứ: Hậu quả nặng vì lỗi thật có thể lọt qua mà không ai biết, nhưng chỉ xảy ra ở tổ hợp hẹp (lần trước không bị chặn, rồi cây đổi) và người dùng không tự gỡ được; nên đăng thành việc riêng.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: high
  Đề xuất: new-contract

- **E3, E4, E10 chạy acceptance-verify.js thật nhưng không khai tệp ấy trong `paths`, nên sửa bộ chấm vẫn mang được màu xanh cũ**
  Người dùng thấy gì: Nếu sau này ai sửa bộ chấm rồi chấm lại theo kiểu mang kết quả cũ, vài phép kiểm của hồ sơ này có thể giữ màu xanh cũ dù vật đã đổi. Người dùng cuối không bị ảnh hưởng trực tiếp, chỉ độ tin của lưới kiểm giảm.
  Căn cứ: Hậu quả nhẹ và chỉ ảnh hưởng người bảo trì kit; tự lộ ra khi chấm không mang kết quả cũ, và sửa sau rẻ.
  file: `_acceptance/luot-cham-khong-xanh-gia/evals.yaml`
  severity: medium
  Đề xuất: known-limits

- **Hai hình của Cổng Phạm vi không vẽ lại sau khi rút gọn phạm vi, nay nói trái hợp đồng đã duyệt**
  Người dùng thấy gì: Người mở hồ sơ để quyết có thể đọc một hình mô tả hành vi cũ, đã bị rút khỏi hợp đồng, và hiểu sai việc vòng này làm.
  Căn cứ: Không mất dữ liệu hay lỗi cho người dùng cuối, chỉ gây hiểu nhầm khi đọc hồ sơ; đọc lại chữ hợp đồng là gỡ được và vẽ lại rẻ.
  file: `_acceptance/luot-cham-khong-xanh-gia/figures/mang-sang-theo-lan-cham.html`
  severity: medium
  Đề xuất: known-limits

- **Lần thử lại có mục mang sang mà bước phân loại trả thiếu: lỗi trong hợp đồng mới tìm ra, mức nặng, đã qua bác bỏ, bị xoá khỏi review-findings.md**
  Người dùng thấy gì: Ở một lần chấm lại, người ký có thể không thấy một lỗi nặng mới tìm ra trong bản báo cáo lỗi, dù nó vẫn nằm trong nhật ký. Họ có thể ký mà không biết lỗi ấy.
  Căn cứ: Là hồi quy do chính vòng này và che lỗi nặng khỏi người ký, nhưng chỉ khi phân loại trả thiếu ở lần chấm lại; người đọc tinh mới tìm được trong nhật ký, nên nên sửa trong một việc riêng.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: high
  Đề xuất: new-contract

- **Thử lại cùng lượt vì «cây đổi trong lượt chấm» vẫn đánh rơi mục trong hợp đồng khi lần trước không phải BLOCKED: PENDING-JUDGMENT thành PASS**
  Người dùng thấy gì: Sau một lần chấm đang chờ người quyết, nếu cây đổi và chấm lại, một lỗi mức vừa đã tìm ra có thể biến mất và lượt ra đạt. Người dùng có thể nhận bản còn lỗi vừa mà không được báo.
  Căn cứ: Lỗi mức vừa, tổ hợp hẹp, đã có từ trước vòng và không tệ hơn trước; ghi giới hạn kèm ngưỡng là đủ.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên lớp, chỉ có điểm-case): ca XG-6 «nhãn cây đổi không làm rơi mục trong hợp đồng» chỉ có hàng BLOCKED + cây đổi; hàng thiếu (PENDING-JUDGMENT + cây đổi) đang ra PASS**
  Người dùng thấy gì: Một kiểu lỗi khi chấm lại sau thay đổi cây tệp không có phép kiểm nào canh, nên có thể quay lại mà không ai thấy.
  Căn cứ: Chỉ ảnh hưởng độ tin của lưới kiểm; người dùng không bị mất gì trực tiếp và thêm ca kiểm sau rẻ.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: high
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên ma trận toàn phần, bộ ghim chỉ đòi ≥1 ca): chay.sh vẫn xanh khi ca ma trận chính của AC biến mất**
  Người dùng thấy gì: Bộ chạy kiểm có thể báo xanh dù một phép kiểm chính đã bị mất, nên người bảo trì tin lưới hơn mức nó xứng.
  Căn cứ: Chỉ ảnh hưởng người bảo trì, không chạm người dùng cuối; lỗi lộ ra khi đọc kỹ đầu ra và sửa rẻ.
  file: `_acceptance/luot-cham-khong-xanh-gia/rang/chay.sh`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 (fixture viết tay đúng khuôn bên đọc): ghiCayDoi tự gõ dòng sổ cay-doi thay vì rút từ bên viết dongCayDoi**
  Người dùng thấy gì: Nếu bên ghi nhãn cây đổi đổi định dạng, bên đọc có thể mù ở kho thật mà các phép kiểm vẫn xanh, khiến mang kết quả cũ sai.
  Căn cứ: Rủi ro chỉ xuất hiện khi định dạng đổi sau này; sửa rẻ và chưa có hậu quả cho người dùng hiện tại.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên lớp, chỉ có điểm-case): «bước phân loại hỏng ở lần thử lại không làm mất mục mang sang» chỉ đo dạng hỏng trọn, bỏ dạng trả thiếu**
  Người dùng thấy gì: Một nhánh xử lý khi bước phân loại trả thiếu không có phép kiểm canh, nên lỗi ở đó có thể quay lại âm thầm.
  Căn cứ: Chỉ giảm độ tin của lưới kiểm; người dùng không mất gì trực tiếp, thêm ca kiểm sau rẻ.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (âm-tính-một-mình): XG-9 hàng (c) chỉ khẳng định carriedEvals rỗng, không đối chứng dương cùng fixture, không ghim lý do**
  Người dùng thấy gì: Phép kiểm sổ đời cũ có thể xanh vì lý do khác với lý do nó khai, nên người đọc tin nhầm nó.
  Căn cứ: Hậu quả nhẹ, chỉ làm lưới kiểm kém tin; sửa rẻ và không chạm người dùng cuối.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên lớp, chỉ có điểm-case): phép so lệnh khai cho eval test VÀ script, XG-10 chỉ đo executor test**
  Người dùng thấy gì: Một loại phép kiểm kiểu script có thể lại mang màu xanh của lệnh cũ mà không phép kiểm nào đỏ, nếu mã bị sửa nhầm sau này.
  Căn cứ: Chỉ là rủi ro tiềm tàng, hiện hành vi vẫn đúng; thêm một ca kiểm sau là rẻ.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: low
  Đề xuất: known-limits

⚠ Cụm ngoài vùng phủ: 3/13 lỗi rơi vào file không bộ đo nào phủ (_acceptance/luot-cham-khong-xanh-gia/evals.yaml, _acceptance/luot-cham-khong-xanh-gia/figures/mang-sang-theo-lan-cham.html, _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh) — dừng và quyết: mở rộng hợp đồng hay rút phạm vi.
