## Trong hợp đồng

- **Bản sửa «một mục một bản» chỉ vá nhánh phân loại trả thiếu: mục thấy lại nặng hơn mà bị xếp ngoài hợp đồng, hay chưa bác bỏ được, vẫn có hai bản trong sổ và bảng** — `plugins/feature-loop/workflows/acceptance-verify.js:2206` · medium · AC: AC-6
  `thayBoi` chỉ gom mục tươi `f.inContract && !f.unverified`. `nangHonMang` lại cho mọi mục tươi nặng hơn đi qua phân loại. Khi bản tươi không rơi vào đúng nhánh ấy, cả hai bản cùng khoá tệp::tiêu đề ở lại trong sổ và bảng điều kiện. Chú thích ngay trên khối (dòng 2201-2202) lại hứa «sổ, bảng điều kiện và khối có đúng một bản của mỗi mục và lần chấm lại kế không mang hai». AC-6 cũng ghi «làn tìm lỗi thấy lại đúng mục ấy thì vẫn chỉ một mục».  Đã dựng lại bằng harness và s4-args thật của kho. Lần 1 BLOCKED, có mục mức vừa trong hợp đồng (AC-1).  1. Bản tươi mức nặng, phân loại trả đủ nhưng xếp ngoài hợp đồng: - Sổ có hai dòng `finding` cùng khoá: high `inContract:false` và medium `inContract:true`. - Bảng điều kiện có cả `muc:trong:medium` lẫn `muc:ngoai:high` cho cùng một mục. - Lần chấm lại kế (nhãn cây đổi) nhận cả hai bản trong `args.carriedFindings`. - review-findings.md của lần ấy in cùng một lỗi ở «Trong hợp đồng» (medium, AC-1) và ở «Ngoài hợp đồng» (high, đề xuất known-limits). Người ký đọc hai phân loại trái nhau của một lỗi.  2. Bản tươi mức nặng, tác tử phản bác chết: - Sổ có hai dòng `inContract:true` của cùng mục: high chưa bác bỏ và medium. - Bảng đếm mục ấy ở `muc:trong:medium` và `muc:chua-bac-bo`. Lần kế chỉ mang bản medium.  Phán quyết ở cả hai ca vẫn là PENDING-JUDGMENT, không có xanh giả; phần sai là số bản và phân loại mà người ký đọc.  Quy ước của kho (CLAUDE.md) đòi sửa theo LỚP, không chỉ vá ca bị nêu tên. Ca mới ở tests/workflows/luot-cham-khong-xanh-gia.test.mjs:569 chỉ đo nhánh trả thiếu. Ca XG-6 ở dòng 412 có hàng phản bác chết nhưng chỉ đo khối in ra, không đo sổ hay bảng. Không ca nào trong tệp ấy có hàng «nặng hơn nhưng xếp ngoài hợp đồng».
- **Mục trong hợp đồng thấy lại ở mức nặng hơn mà bước phân loại xếp ra ngoài hợp đồng vẫn thành hai bản trái nhau trong sổ, bảng điều kiện và lần chấm lại kế** — `plugins/feature-loop/workflows/acceptance-verify.js:2206` · medium · AC: AC-6
  Bản sửa mới chỉ khử trùng một chiều. `thayBoi` chỉ gom bản tươi có `f.inContract && !f.unverified`, nên chỉ bỏ bản mang sang khi bản tươi cũng được xếp trong hợp đồng.  `nangHonMang` (dòng 2014-2015) cho MỌI bản tươi nặng hơn đi qua phân loại lại. Khi bước phân loại trả đủ nhưng xếp bản tươi ấy là `inContract=false`, không chỗ nào bỏ bản nào. Prompt phân loại dặn không chắc thì chọn false, nên ca này có thể xảy ra. Khi đó `triaged` giữ bản tươi mức nặng (ngoài hợp đồng, không qua bác bỏ), còn `carriedTrong` giữ bản cũ mức vừa (trong hợp đồng, AC-1).  Đã tái hiện bằng s4-args và acceptance-verify thật, dùng các hàm dựng kho của `luot-cham-khong-xanh-gia.test.mjs`: 1. Lần 1 BLOCKED, có một mục mức vừa thuộc AC-1. 2. Lần 2 cùng lượt, làn tìm lỗi thấy lại đúng tệp và tiêu đề ấy ở mức nặng, phân loại trả `inContract=false`, `triageFailed=false`. Sổ có hai dòng `finding` cùng khoá: [high, inContract:false] và [medium, inContract:true]. Bảng điều kiện có cả `muc:trong:medium` lẫn `muc:ngoai:high` cho cùng một lỗi. 3. Gắn nhãn cây đổi rồi chấm lại cùng lượt. `carry-plan` mang cả hai bản (`args.carriedFindings` có hai phần tử cùng tệp và tiêu đề). Bản findings in lỗi ấy dưới «Trong hợp đồng» (medium, AC-1) và lần nữa dưới «Ngoài hợp đồng» (high, đề xuất known-limits).  Hậu quả: trái AC-6 («làn tìm lỗi thấy lại đúng mục ấy thì vẫn chỉ một mục»). Người ký đọc hai phán định trái nhau về cùng một lỗi. Mức nặng chỉ hiện ở khối ngoài hợp đồng và không kéo phán quyết; lượt vẫn ra PENDING-JUDGMENT nhờ bản mức vừa, nên không phải xanh giả.  Ca XG-6 mới không bắt được: hàm đếm `so()` lọc `inContract === true`, và mọi hàng thấy lại nặng hơn đều cho bước phân loại gán AC-1.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Hình dạng 3 (đếm chuỗi có mặt thay cho quan hệ): ca XG-6 mới đếm tiêu đề trong bảng điều kiện nhưng không đo mức của mục, nên bảng lệch mức với sổ mà vẫn xanh**
  Người dùng thấy gì: Hiện chưa thấy người dùng gặp sai gì. Nhưng nếu sau này bảng điều kiện ghi mức nặng nhẹ của một lỗi khác với sổ, bộ kiểm sẽ không báo.
  Căn cứ: Đây là chỗ kiểm còn mỏng chứ không phải lỗi đang xảy ra, không làm mất hay lộ dữ liệu, và có thể bổ sung sau với chi phí thấp nên ghi thành hạn chế đã biết.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên lớp «mỗi mục đúng một bản», chỉ có điểm-case ở nhánh phân loại trả thiếu): nhánh phân loại chạy trọn của `mangKeo` không ca nào canh**
  Người dùng thấy gì: Hiện chưa thấy người dùng gặp sai gì. Nhưng nếu sau này một lỗi bị đưa hai lần vào danh sách việc máy phải sửa, bộ kiểm sẽ không báo.
  Căn cứ: Đây là chỗ kiểm còn thiếu chứ không phải lỗi đang xảy ra, hậu quả nếu tái phát chỉ là danh sách việc sửa bị lặp, và bổ sung sau không tốn nhiều.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Mục trong hợp đồng mang sang mất số dòng và phần mô tả: người ký và bước sửa chỉ còn tiêu đề (r5)**
  Người dùng thấy gì: Khi chấm lại, lỗi được giữ từ lần trước chỉ còn tiêu đề, mức và tiêu chí; phần giải thích và vị trí lỗi biến mất. Người ký phải quyết trên một dòng tên, và bước sửa không biết phải sửa chỗ nào.
  Căn cứ: Lỗi vẫn được giữ và vẫn chặn đúng nên không có kết quả đạt giả, nhưng mất nội dung làm người quyết và bước sửa khó làm việc, đáng làm thành một việc riêng.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: medium
  Đề xuất: new-contract

- **E6 chạy gate-card.js thật nhưng `paths` không khai tệp ấy, nên sửa thẻ thì E6 vẫn được mang màu xanh cũ (r5)**
  Người dùng thấy gì: Nếu sau này phần hiển thị thẻ hoặc công cụ kiểm bị đổi, một số phép kiểm của hồ sơ này có thể vẫn báo đạt theo kết quả cũ mà không chạy lại.
  Căn cứ: Chỉ ảnh hưởng khi chấm lại đúng hồ sơ này sau một thay đổi ở các phần chưa khai, sản phẩm giao đi không sai, nên ghi thành hạn chế đã biết.
  file: `_acceptance/luot-cham-khong-xanh-gia/evals.yaml`
  severity: low
  Đề xuất: known-limits

- **carry-plan đòi `BLOCK_RE` từ acceptance-gate rồi thoát mã 2 khi thiếu, dù không chỗ nào dùng nó (r5)**
  Người dùng thấy gì: Người cài phiên bản không khớp giữa hai phần của bộ công cụ có thể bị dừng vì thiếu một thứ mà thực ra không được dùng tới.
  Căn cứ: Hiếm gặp, dừng có thông báo chứ không cho kết quả sai, người dùng tự gỡ bằng cách cập nhật.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: low
  Đề xuất: known-limits

- **Chú thích trong mã vẫn nói mục trong hợp đồng chỉ mang từ «lần bị chặn», trái luật AC-13 và AC-14 vừa cài (r5 · tệp đã đổi)**
  Người dùng thấy gì: Người dùng không thấy gì khác; chỉ người bảo trì sau này có thể đọc phải lời giải thích cũ và hiểu sai luật.
  Căn cứ: Không ảnh hưởng kết quả chấm hay dữ liệu, trong khi mở riêng một việc cho vài dòng ghi chú không đáng.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: low
  Đề xuất: wont-fix

- **Tệp thước của hồ sơ sửa mà chưa commit: eval vẫn mang màu xanh cũ khi chấm lại cùng lượt (r5)**
  Người dùng thấy gì: Nếu sửa một tệp kiểm của hồ sơ mà chưa lưu vào lịch sử rồi chấm lại, phép kiểm có thể vẫn báo đạt theo kết quả cũ dù chạy thật sẽ hỏng, và không có lời nhắc nào.
  Căn cứ: Đây là một đường cho kết quả đạt giả mà người dùng không tự nhận ra, nên đáng mở việc riêng thay vì chỉ ghi nhớ.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: medium
  Đề xuất: new-contract

- **E12 chạy s4-args.mjs và carry-plan.mjs thật nhưng không khai hai tệp ấy trong `paths` (r5)**
  Người dùng thấy gì: Nếu phần quyết định mang kết quả cũ bị sửa hỏng sau này, một phép kiểm của hồ sơ có thể vẫn báo đạt mà không chạy lại.
  Căn cứ: Các phép kiểm khác cùng vùng vẫn khai đủ và sẽ chạy lại, sản phẩm hôm nay không sai, nên ghi thành hạn chế đã biết.
  file: `_acceptance/luot-cham-khong-xanh-gia/evals.yaml`
  severity: medium
  Đề xuất: known-limits

- **Mục trong hợp đồng mang sang mất `detail` và số dòng, kể cả khi nó kéo REJECT (r5)**
  Người dùng thấy gì: Khi chấm lại ra không đạt vì một lỗi giữ từ lần trước, danh sách cần sửa chỉ còn tiêu đề và tên tệp, không có gì báo rằng phần mô tả đã mất.
  Căn cứ: Không cho kết quả đạt giả nhưng làm việc sửa lỗi khó hơn và bản ghi cũ bị thay, nên đáng làm cùng một việc riêng về giữ nội dung lỗi.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: low
  Đề xuất: new-contract

- **Hình dạng 5 (tuyên quét lớp, thước chỉ đòi ≥1 ca): hai-ho-so.sh của E15 vẫn xanh khi gần hết ca của hai hồ sơ đã ký biến mất (r5)**
  Người dùng thấy gì: Nếu sau này phần lớn phép kiểm của hai hồ sơ đã ký bị xoá mất, bước kiểm này vẫn báo đạt.
  Căn cứ: Hôm nay các phép kiểm vẫn còn và xanh, rủi ro chỉ đến khi có người xoá bớt, nên ghi thành hạn chế đã biết.
  file: `_acceptance/luot-cham-khong-xanh-gia/rang/hai-ho-so.sh`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên đủ ca, thước chỉ đòi ≥1 ca): E14 khai «hai dòng ok … XG-14» nhưng lệnh của nó xanh khi ca ma trận sáu hàng biến mất (r5)**
  Người dùng thấy gì: Nếu ca kiểm chính cho việc giữ lỗi khi chấm lại bị đổi tên hay mất, bước kiểm vẫn báo đạt nhờ ca còn lại.
  Căn cứ: Hôm nay ca chính vẫn có mặt nên kết quả không sai, rủi ro chỉ xuất hiện khi bộ kiểm bị sửa về sau.
  file: `_acceptance/luot-cham-khong-xanh-gia/evals.yaml`
  severity: medium
  Đề xuất: known-limits

- **Dòng «còn N mục trong hợp đồng chưa định đoạt» vẫn đếm theo rejectFindings, trong khi khối «Trong hợp đồng» nay in mucTrongHopDongIn. Hai mặt người ký đọc lệch nhau khi bước phân loại trả thiếu (AC-12) (r4 · tệp đã đổi)**
  Người dùng thấy gì: Khi bước phân loại trả thiếu, báo cáo bằng chứng có thể ghi ít mục chưa định đoạt hơn số mục thật sự được liệt trong danh sách lỗi. Người ký có thể đọc hai con số khác nhau cho cùng một lượt, nhưng danh sách đầy đủ vẫn hiện nên không mục nào bị giấu.
  Căn cứ: Hậu quả nhẹ: chỉ lệch một con số hiển thị, danh sách mục vẫn đủ, không mất dữ liệu và người ký tự đối chiếu được; sửa sau vẫn rẻ.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: medium
  Đề xuất: known-limits

- **Dòng «còn N mục trong hợp đồng chưa định đoạt» của báo cáo đếm ít hơn số mục khối «Trong hợp đồng» in ra khi bước phân loại trả thiếu (r4 · tệp đã đổi)**
  Người dùng thấy gì: Báo cáo bằng chứng và bản danh sách lỗi có thể nêu hai số mục khác nhau trong ca bước phân loại trả thiếu. Người ký thấy số lệch nhưng không mất mục nào.
  Căn cứ: Chỉ lệch số hiển thị ở ca hiếm (phân loại trả thiếu), không làm mất hay giấu lỗi, và người dùng đọc danh sách là thấy đủ.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 (assertion âm-tính-một-mình): chiều đỏ của XG-12 trên bản trước vòng chỉ là `!includes`, không có đối chứng dương (r4 · tệp đã đổi)**
  Người dùng thấy gì: Ca kiểm chứng rằng lỗi cũ từng xảy ra có thể xanh vì lý do khác chứ không đúng vì lỗi ấy. Người dùng không thấy ảnh hưởng, chỉ là độ tin cậy của bằng chứng thấp hơn mong muốn.
  Căn cứ: Không tác động trực tiếp tới người dùng, chỉ làm bằng chứng kiểm thử kém chặt; có thể bổ sung sau mà không rủi ro dữ liệu.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (assertion âm-tính-một-mình): XG-13 «không phân loại hay bác bỏ lại mục» đếm bằng 0 mà không đối chứng rằng bộ lọc thấy được lời gọi (r4 · tệp đã đổi)**
  Người dùng thấy gì: Một khẳng định trong bộ kiểm có thể vẫn xanh dù tên nhãn lời gọi đổi sau này. Người dùng không bị ảnh hưởng, chỉ là cảnh báo sẽ im nếu có thay đổi.
  Căn cứ: Hậu quả nhẹ và chỉ xảy ra khi có người đổi nhãn sau này; không gây mất dữ liệu, sửa rẻ khi cần.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên ma trận nhưng thước chỉ ghim ≥1 ca): E4 và E10 nay mỗi eval ba ca, `rang/chay.sh` chỉ đòi SO_OK ≥ 1 (r4)**
  Người dùng thấy gì: Nếu một ca mới bị xoá hay đổi tên, bộ kiểm vẫn báo xanh vì còn ca cũ. Người dùng không thấy ngay, nhưng bằng chứng có thể che mất một ca bị mất.
  Căn cứ: Hậu quả nhẹ và gián tiếp, chỉ ảnh hưởng độ chặt của bằng chứng; sửa đòi dựng thêm thước ở tầng thước nên chi phí vượt lợi ích.
  file: `_acceptance/luot-cham-khong-xanh-gia/evals.yaml`
  severity: low
  Đề xuất: wont-fix

- **Thử lại cùng lượt vì «cây đổi» vẫn đánh rơi mục trong hợp đồng: REJECT mức nặng thành PASS mà không ai sửa (r3)**
  Người dùng thấy gì: Khi lượt chấm bị chấm lại chỉ vì cây tệp đổi, một lỗi nặng đã tìm ra ở lần trước có thể biến mất và lượt ra kết quả đạt. Người dùng có thể nhận một sản phẩm còn lỗi nặng mà báo cáo vẫn xanh.
  Căn cứ: Hậu quả nặng vì lỗi thật có thể lọt qua mà không ai biết, nhưng chỉ xảy ra ở tổ hợp hẹp (lần trước không bị chặn, rồi cây đổi) và người dùng không tự gỡ được; nên đăng thành việc riêng.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: high
  Đề xuất: new-contract

- **E3, E4, E10 chạy acceptance-verify.js thật nhưng không khai tệp ấy trong `paths`, nên sửa bộ chấm vẫn mang được màu xanh cũ (r3)**
  Người dùng thấy gì: Nếu sau này ai sửa bộ chấm rồi chấm lại theo kiểu mang kết quả cũ, vài phép kiểm của hồ sơ này có thể giữ màu xanh cũ dù vật đã đổi. Người dùng cuối không bị ảnh hưởng trực tiếp, chỉ độ tin của lưới kiểm giảm.
  Căn cứ: Hậu quả nhẹ và chỉ ảnh hưởng người bảo trì kit; tự lộ ra khi chấm không mang kết quả cũ, và sửa sau rẻ.
  file: `_acceptance/luot-cham-khong-xanh-gia/evals.yaml`
  severity: medium
  Đề xuất: known-limits

- **Hai hình của Cổng Phạm vi không vẽ lại sau khi rút gọn phạm vi, nay nói trái hợp đồng đã duyệt (r3)**
  Người dùng thấy gì: Người mở hồ sơ để quyết có thể đọc một hình mô tả hành vi cũ, đã bị rút khỏi hợp đồng, và hiểu sai việc vòng này làm.
  Căn cứ: Không mất dữ liệu hay lỗi cho người dùng cuối, chỉ gây hiểu nhầm khi đọc hồ sơ; đọc lại chữ hợp đồng là gỡ được và vẽ lại rẻ.
  file: `_acceptance/luot-cham-khong-xanh-gia/figures/mang-sang-theo-lan-cham.html`
  severity: medium
  Đề xuất: known-limits

- **Lần thử lại có mục mang sang mà bước phân loại trả thiếu: lỗi trong hợp đồng mới tìm ra, mức nặng, đã qua bác bỏ, bị xoá khỏi review-findings.md (r3 · tệp đã đổi)**
  Người dùng thấy gì: Ở một lần chấm lại, người ký có thể không thấy một lỗi nặng mới tìm ra trong bản báo cáo lỗi, dù nó vẫn nằm trong nhật ký. Họ có thể ký mà không biết lỗi ấy.
  Căn cứ: Là hồi quy do chính vòng này và che lỗi nặng khỏi người ký, nhưng chỉ khi phân loại trả thiếu ở lần chấm lại; người đọc tinh mới tìm được trong nhật ký, nên nên sửa trong một việc riêng.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: high
  Đề xuất: new-contract

- **Thử lại cùng lượt vì «cây đổi trong lượt chấm» vẫn đánh rơi mục trong hợp đồng khi lần trước không phải BLOCKED: PENDING-JUDGMENT thành PASS (r3)**
  Người dùng thấy gì: Sau một lần chấm đang chờ người quyết, nếu cây đổi và chấm lại, một lỗi mức vừa đã tìm ra có thể biến mất và lượt ra đạt. Người dùng có thể nhận bản còn lỗi vừa mà không được báo.
  Căn cứ: Lỗi mức vừa, tổ hợp hẹp, đã có từ trước vòng và không tệ hơn trước; ghi giới hạn kèm ngưỡng là đủ.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên lớp, chỉ có điểm-case): ca XG-6 «nhãn cây đổi không làm rơi mục trong hợp đồng» chỉ có hàng BLOCKED + cây đổi; hàng thiếu (PENDING-JUDGMENT + cây đổi) đang ra PASS (r3 · tệp đã đổi)**
  Người dùng thấy gì: Một kiểu lỗi khi chấm lại sau thay đổi cây tệp không có phép kiểm nào canh, nên có thể quay lại mà không ai thấy.
  Căn cứ: Chỉ ảnh hưởng độ tin của lưới kiểm; người dùng không bị mất gì trực tiếp và thêm ca kiểm sau rẻ.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: high
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên ma trận toàn phần, bộ ghim chỉ đòi ≥1 ca): chay.sh vẫn xanh khi ca ma trận chính của AC biến mất (r3)**
  Người dùng thấy gì: Bộ chạy kiểm có thể báo xanh dù một phép kiểm chính đã bị mất, nên người bảo trì tin lưới hơn mức nó xứng.
  Căn cứ: Chỉ ảnh hưởng người bảo trì, không chạm người dùng cuối; lỗi lộ ra khi đọc kỹ đầu ra và sửa rẻ.
  file: `_acceptance/luot-cham-khong-xanh-gia/rang/chay.sh`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 (fixture viết tay đúng khuôn bên đọc): ghiCayDoi tự gõ dòng sổ cay-doi thay vì rút từ bên viết dongCayDoi (r3 · tệp đã đổi)**
  Người dùng thấy gì: Nếu bên ghi nhãn cây đổi đổi định dạng, bên đọc có thể mù ở kho thật mà các phép kiểm vẫn xanh, khiến mang kết quả cũ sai.
  Căn cứ: Rủi ro chỉ xuất hiện khi định dạng đổi sau này; sửa rẻ và chưa có hậu quả cho người dùng hiện tại.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên lớp, chỉ có điểm-case): «bước phân loại hỏng ở lần thử lại không làm mất mục mang sang» chỉ đo dạng hỏng trọn, bỏ dạng trả thiếu (r3 · tệp đã đổi)**
  Người dùng thấy gì: Một nhánh xử lý khi bước phân loại trả thiếu không có phép kiểm canh, nên lỗi ở đó có thể quay lại âm thầm.
  Căn cứ: Chỉ giảm độ tin của lưới kiểm; người dùng không mất gì trực tiếp, thêm ca kiểm sau rẻ.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (âm-tính-một-mình): XG-9 hàng (c) chỉ khẳng định carriedEvals rỗng, không đối chứng dương cùng fixture, không ghim lý do (r3 · tệp đã đổi)**
  Người dùng thấy gì: Phép kiểm sổ đời cũ có thể xanh vì lý do khác với lý do nó khai, nên người đọc tin nhầm nó.
  Căn cứ: Hậu quả nhẹ, chỉ làm lưới kiểm kém tin; sửa rẻ và không chạm người dùng cuối.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên lớp, chỉ có điểm-case): phép so lệnh khai cho eval test VÀ script, XG-10 chỉ đo executor test (r3 · tệp đã đổi)**
  Người dùng thấy gì: Một loại phép kiểm kiểu script có thể lại mang màu xanh của lệnh cũ mà không phép kiểm nào đỏ, nếu mã bị sửa nhầm sau này.
  Căn cứ: Chỉ là rủi ro tiềm tàng, hiện hành vi vẫn đúng; thêm một ca kiểm sau là rẻ.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
