# Review findings: luot-cham-khong-xanh-gia (round 2)

## Trong hợp đồng

- **Thử lại cùng lượt ở lượt ≥ 2: khoá bộ test vừa xanh ở lần bị chặn vẫn chạy lại vì planSuites còn so với --carry-anchor** — `plugins/feature-loop/scripts/carry-plan.mjs:432` · medium · AC: AC-5
  AC-5(a), design.md («thử lại cùng lượt lấy dòng SUITE-… của lần bị chặn, và «lần sửa» tính từ commit của dòng gốc») và chú thích ngay trên planSuites đều nói: có `nguonTs` thì lần sửa tính từ commit dòng gốc. `plan()` làm đúng điều đó (dòng 343: `const hit = nguonTs ? null : deltaFiles.find(...)`). `planSuites` thì không: dòng 432 `const cham = lanSua.find(...)` và phép `lanSua.includes(CAU_HINH)` ngay dưới chạy vô điều kiện, mà s4-args vẫn tính `lanSua` từ `--carry-anchor`, tức commit của lượt TRƯỚC.  Đã chạy lại bằng s4-args và workflow thật trên kho dựng của chính tệp ca kiểm: - Lượt 1 REJECT. - Sửa src/a.js và src/s.js (tệp của khoá bộ test), commit. - Lượt 2 chạy thật bộ test, xanh, rồi BLOCKED vì E1 không chạy được. - Thử lại lượt 2 với `--carry-anchor <sha lượt 1>`, cây sạch, không tệp nào đổi từ lần bị chặn. - Kết quả: carriedSuites rỗng, stderr in «executors.test.ks không mang sang — lần sửa chạm src/s.js».  Kho này khai `suite_paths` là `**` cho cả 11 khoá, nên mọi lần thử lại ở lượt ≥ 2 sau một lần sửa đều chạy lại các khoá ấy. Đó là phần đắt nhất mà mục này sinh ra để bỏ. Ca XG-5 hàng (a) chỉ đo lượt 1 (không có anchor) nên không thấy. Hướng sửa: khi có `nguonTs` thì bỏ hai phép so `lanSua`; `tepDoiTu(shaGoc)` và `tepBan` đã canh phần còn lại.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Lần thử lại không trừ hai tệp lượt chấm tự ghi (TEP_LAN_GHI) khi xét eval, nên eval có paths phủ thư mục hồ sơ không bao giờ được mang**
  Người dùng thấy gì: Với hồ sơ khai vùng theo dõi phủ cả thư mục hồ sơ, lần thử lại sẽ chạy lại những phép kiểm đã xanh và nêu lý do khó hiểu. Kết quả vẫn đúng, chỉ chậm và tốn hơn.
  Căn cứ: Chỉ tốn thêm thời gian chạy, không làm ra kết quả xanh giả, người dùng cứ thử lại là xong, và số hồ sơ dính còn ít.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: low
  Đề xuất: known-limits

- **Lượt 1 thử lại mang eval xanh dù lệnh của nó đã đổi trong _acceptance/config.yaml, sổ ghi lệnh mới là đã xanh**
  Người dùng thấy gì: Nếu người dùng sửa lệnh kiểm trong tệp cấu hình để gỡ một lần bị chặn rồi thử lại, hệ thống vẫn coi phép kiểm là đã xanh và ghi lệnh mới như đã chạy thật. Báo cáo có thể báo đạt khi lệnh mới chưa từng chạy.
  Căn cứ: Đây là kết quả xanh giả, đúng thứ người dùng tin vào nhất, và dễ gặp vì sửa cấu hình là cách gỡ chặn thường dùng, nên cần một việc riêng có hợp đồng.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: high
  Đề xuất: new-contract

- **Mục trong hợp đồng mức NẶNG rơi im lặng ở lần thử lại khi lần bị chặn phân loại không trọn, lượt ra PASS**
  Người dùng thấy gì: Khi bước phân loại lần trước hỏng một phần, một lỗi nặng thuộc phạm vi hợp đồng có thể biến mất ở lần thử lại và lượt được báo đạt. Lỗi nặng hơn lại cho kết cục nhẹ hơn lỗi vừa.
  Căn cứ: Người dùng có thể nhận bản báo đạt trong khi còn một lỗi nặng chưa ai xử lý, và không có cảnh báo nào để họ tự phát hiện.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: medium
  Đề xuất: new-contract

- **Mục trong hợp đồng mang sang mất phần mô tả lỗi và số dòng trong bản findings**
  Người dùng thấy gì: Ở lần thử lại, mục lỗi được mang sang chỉ còn tiêu đề, mất phần mô tả và số dòng. Người quyết và phiên sửa khó biết lỗi cụ thể là gì.
  Căn cứ: Không mất mục hay đổi phán quyết, và người dùng vẫn lần được mô tả ở bản của lần chạy trước, nên chỉ tốn công đọc lại.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: low
  Đề xuất: known-limits

- **Eval xanh khai expected_exit khác 0 không được mang ở lần thử lại, và không in lý do**
  Người dùng thấy gì: Phép kiểm được khai là phải thoát với mã khác 0 sẽ luôn bị chạy lại ở lần thử lại, và hệ thống không nói vì sao. Chỉ tốn thêm thời gian.
  Căn cứ: Chỉ làm chậm, không gây xanh giả hay mất dữ liệu, và kiểu phép kiểm này hiếm.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên lớp, chỉ có điểm-case): XG-5 không có hàng «thử lại mà tệp của khoá bộ test đã đổi»**
  Người dùng thấy gì: Bộ kiểm chưa bắt được trường hợp sau này ai đó làm hỏng luật không mang khoá bộ test khi tệp của nó đã đổi lúc thử lại. Hôm nay hành vi vẫn đúng.
  Căn cứ: Hôm nay người dùng chưa bị ảnh hưởng, nhưng lần sửa sau có thể âm thầm làm hỏng mà không có gì báo đỏ, có thể bổ sung ca đo rẻ về sau.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: high
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên lớp, chỉ có điểm-case): XG-6 chỉ đo lần thử lại ở lượt 1, trong khi hợp đồng khai trục «lượt ≥ 2 thử lại» do AC-6 phủ**
  Người dùng thấy gì: Bộ kiểm chưa đo việc giữ lại lỗi trong hợp đồng khi thử lại ở lượt thứ hai trở đi. Hôm nay hành vi này đúng nhưng sửa sai về sau sẽ không bị bắt.
  Căn cứ: Không ảnh hưởng người dùng hôm nay, chỉ là lưới an toàn còn hở, và thêm ca đo sau này rẻ.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên lớp, chỉ có điểm-case): không hàng nào của XG-6 đo bộ lọc «đã qua bác bỏ» của mục mang sang**
  Người dùng thấy gì: Bộ kiểm chưa bắt được trường hợp một lỗi chưa ai xác nhận lại được mang sang như thể đã xác nhận. Hôm nay hệ thống xử lý đúng.
  Căn cứ: Hôm nay không có hại cho người dùng, rủi ro nằm ở lần sửa sau không bị báo đỏ, và thêm ca đo rẻ.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên lớp, chỉ có điểm-case): XG-3 hàng (k) chỉ đo eval đạt 4/5 ở nhánh paths, bỏ nhánh carry_inputs**
  Người dùng thấy gì: Bộ kiểm chưa phủ trường hợp phép kiểm chập chờn có khai đầu vào mang theo. Hôm nay hệ thống xử lý đúng, nhưng nếu ai làm hỏng thì sẽ không bị bắt.
  Căn cứ: Không có hại hôm nay, nhưng nếu hỏng sẽ cho kết quả xanh giả từ phép kiểm chập chờn, nên đáng ghi lại để bổ sung ca đo.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên lớp, chỉ có điểm-case): XG-3 hàng (i) tuyên «tệp chưa commit» nhưng chỉ sửa tệp đã theo dõi, không có tệp mới chưa theo dõi**
  Người dùng thấy gì: Bộ kiểm chưa phủ trường hợp thêm tệp mới chưa được git theo dõi vào vùng đang theo dõi. Hôm nay hệ thống vẫn xử lý đúng.
  Căn cứ: Không ảnh hưởng người dùng hôm nay, chỉ là một đường chưa có lưới bảo vệ, và bổ sung ca đo rẻ.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên lớp, chỉ có điểm-case): bảng điều kiện đổi để nhận mục mang sang nhưng không ca nào đo hàng ấy**
  Người dùng thấy gì: Phần bảng điều kiện trên thẻ duyệt có thể không còn nêu mục đang giữ lượt ở trạng thái chờ người quyết mà không có gì báo đỏ. Phán quyết vẫn đúng.
  Căn cứ: Người đọc thẻ có thể thiếu một dòng giải thích, nhưng phán quyết và bản findings vẫn đúng, nên hậu quả nhẹ.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: low
  Đề xuất: known-limits

- **SKILL.md và GUIDE.md vẫn mô tả hành vi cũ của lần thử lại sau BLOCKED (r1)**
  Người dùng thấy gì: Hướng dẫn cho người dùng vẫn nói lần thử lại sẽ chạy lại hết các bài kiểm tra, trong khi thực tế một số được mang sang. Người đọc có thể hiểu sai điều sẽ xảy ra khi chấm lại.
  Căn cứ: Chỉ gây hiểu nhầm khi đọc hướng dẫn, không làm sai kết quả chấm, và sửa chữ sau rất rẻ.
  file: `plugins/feature-loop/skills/feature-loop/SKILL.md`
  severity: medium
  Đề xuất: known-limits

- **Mục mang sang mức vừa nuốt bản tìm lại mức nặng của cùng mục, đổi REJECT thành PENDING-JUDGMENT (r1 · tệp đã đổi)**
  Người dùng thấy gì: Khi lỗi vừa được báo mức vừa rồi lần chấm lại thấy nó nặng hơn, hệ thống chỉ chờ người quyết thay vì từ chối thẳng. Lỗi nặng có thể đến tay người ký với vẻ nhẹ hơn thực tế.
  Căn cứ: Vẫn có người đọc và quyết nên không lọt thẳng ra ngoài, nhưng mức cảnh báo bị hạ đi; cần một tiêu chí riêng để sửa đúng.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: medium
  Đề xuất: new-contract

- **carry-plan --nguon-ts bỏ qua --delta-files không báo, và mang sang không kiểm paths khi evals.yaml ngoài kho git (r1 · tệp đã đổi)**
  Người dùng thấy gì: Nếu chạy công cụ mang kết quả trực tiếp bằng tay với tệp cấu hình nằm ngoài kho, nó có thể mang kết quả cũ mà không kiểm tra gì và vẫn báo thành công. Luồng chấm thông thường không gặp ca này.
  Căn cứ: Chỉ xảy ra khi người dùng gọi tay ở cấu hình bất thường, tự phát hiện được qua dòng lý do in ra, và sửa sau rẻ.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: low
  Đề xuất: known-limits

- **Danh sách «đổi đã duyệt» của harness nuốt trọn dòng sao(), trái luật nó tự khai (r1)**
  Người dùng thấy gì: Bộ kiểm thử có thể không phát hiện nếu ai đó sau này thêm lệnh lạ vào bước sao chép của đường nền. Người dùng cuối không thấy ảnh hưởng trực tiếp.
  Căn cứ: Chỉ làm bài kiểm thử lỏng hơn một chút ở một dòng, không ảnh hưởng kết quả chấm của người dùng.
  file: `tests/workflows/harness.mjs`
  severity: low
  Đề xuất: wont-fix

- **Lượt 1 thử lại không truyền theoBam: eval khai carry_inputs được mang dù băm đầu vào đã đổi (r1 · tệp đã đổi)**
  Người dùng thấy gì: Một bài kiểm tra khai phụ thuộc vào tệp khác có thể được coi là đã xanh dù tệp đó vừa đổi. Người ký có thể thấy kết quả xanh trên dữ liệu chưa được kiểm lại.
  Căn cứ: Có thể cho kết quả xanh giả nhưng chỉ ở ca hiếm (bị chặn rồi đổi đúng tệp phụ thuộc), người dùng chạy lại được; cần tiêu chí riêng để định nghĩa đúng.
  file: `plugins/feature-loop/scripts/s4-args.mjs`
  severity: high
  Đề xuất: new-contract

- **Hình dạng 2 (fixture viết tay): XG-8 hàng bảy tự gõ dòng tep-la-ho-so thay vì lấy từ dongTepLa (r1 · tệp đã đổi)**
  Người dùng thấy gì: Nếu định dạng dòng ghi tệp lạ đổi đi, bộ kiểm thử có thể không phát hiện sớm rằng phần đọc sổ bị ảnh hưởng. Người dùng sẽ thấy lỗi muộn hơn.
  Căn cứ: Rủi ro chỉ xuất hiện khi ai đó sửa khuôn dòng sau này, và lỗi lộ ra khi chạy thật; sửa test sau rẻ.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 (fixture viết tay): XG-3 hàng (d) tự gõ dòng cay-doi thay vì lấy từ dongCayDoi (r1 · tệp đã đổi)**
  Người dùng thấy gì: Nếu cách ghi sổ khi cây đổi bị đổi tên trường, hệ thống có thể không còn nhận ra lần chấm đó mà bộ kiểm thử vẫn xanh. Khi đó lần thử lại có thể mang kết quả không nên mang.
  Căn cứ: Chỉ xảy ra khi có sửa khuôn ghi sổ trong tương lai, ca hiếm và ghi nhận được ở lần chạy thật.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 (âm-tính với đầu dò mù): XG-RF-2 tuyên «không để thư mục dở» nhưng đầu dò không thấy tên tạm .agk-tam (r1 · tệp đã đổi)**
  Người dùng thấy gì: Nếu bước sao chép thư mục thư viện dừng giữa chừng, có thể còn sót thư mục tạm dở trên máy mà bộ kiểm thử không báo. Người dùng chỉ thấy tốn chút dung lượng.
  Căn cứ: Hậu quả nhẹ (rác tạm trên đĩa, xoá tay được) và không làm sai kết quả chấm.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (âm-tính-một-mình): XG-4 hàng (b) chỉ kiểm E3 vắng, không ghim lý do và không kiểm E2 còn được mang (r1 · tệp đã đổi)**
  Người dùng thấy gì: Bộ kiểm thử có thể xanh ngay cả khi lần thử lại không mang gì cả, che mất một lỗi làm chạy lại thừa mọi thứ. Người dùng sẽ thấy chấm lâu hơn.
  Căn cứ: Chỉ làm tốn thêm thời gian chạy, không mất dữ liệu hay cho kết quả sai, và sửa test rất rẻ.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
