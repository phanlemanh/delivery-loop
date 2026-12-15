# Review findings: co-diem-re-nhanh-doc-vai (vòng 3)

## Trong hợp đồng

- **Ngả 4: một hàm mũi tên một dòng không dấu chấm phẩy giữ quyền chủ trên mọi dòng cấp module sau nó, nên lời gọi merge-base ở cấp module bị bỏ sót hoặc gán nhầm** — `plugins/acceptance-gate/lib/tep-lenh.cjs:422` · medium · AC: AC-3
  Trong `loiGoiTheoChu`, `chu` chỉ được xoá khi độ sâu ngoặc về 0 sau khi đã >0, khi dòng có `{`, hoặc khi `cho` còn bật và dòng kết thúc bằng `;`. Một khai báo kiểu `const run = (...a) => execFileSync('git', a).toString().trim()` (thân không ngoặc nhọn, không `;`, đúng kiểu viết không chấm phẩy) để `chu='run'` sống qua mọi dòng cấp module kế tiếp. Các dòng đó không khớp KHAI_HAM/KHAI_BIEN_HAM vì không chứa `=>` hay `function`. Đã chạy thử: kit6.mjs = `const run = (...a) => execFileSync('git', a).toString().trim()` rồi `export const BASE = run('merge-base', 'HEAD', 'origin/main')`. Tệp lệnh `import { BASE } from './kit6.mjs'` cho `doMergeBaseTep` → null, tức bỏ sót không báo gì, dù lời gọi chạy ở cấp module và AC-3 nói «gọi ở cấp module thì mọi lần nhập đều lên cờ». Ngược lại, tệp lệnh chỉ nhập `run` để gọi `run('status')` lại lên cờ sai «qua hàm run của kit6.mjs». Ca đo chỉ dùng tệp nhập có chấm phẩy hoặc thân có ngoặc nhọn, nên không bắt được ca này.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Thẻ người ký hứa thôi cảnh báo với «từ khoá tìm kiếm», nhưng bộ dò vẫn lên cờ ở `.includes('merge-base')` và giới hạn này không có trên thẻ**
  Người dùng thấy gì: Thẻ nói sẽ hết báo oan với chữ dùng làm từ khoá tìm kiếm, nhưng một số kiểu kiểm tra chuỗi vẫn bị báo oan. Người ký có thể tưởng loại báo oan này đã hết hẳn.
  Căn cứ: Hậu quả nhẹ: chỉ là một cảnh báo thừa, không mất dữ liệu, và ghi thêm một dòng giới hạn lên thẻ là rẻ.
  file: `_acceptance/co-diem-re-nhanh-doc-vai/card-plain.json`
  severity: medium
  Đề xuất: known-limits

- **Tài liệu tham chiếu khẳng định chữ trong thông điệp không bao giờ lên cờ, rộng hơn hành vi thật**
  Người dùng thấy gì: Tài liệu nói chữ trong thông điệp không bao giờ bị báo, nhưng thông điệp bắt đầu bằng lệnh git vẫn bị báo. Người viết bài kiểm tra có thể không hiểu vì sao cảnh báo vẫn hiện.
  Căn cứ: Hậu quả nhẹ: chỉ gây khó hiểu cho người viết bài kiểm tra, tự đọc lại được, và sửa một câu tài liệu là rẻ.
  file: `plugins/acceptance-gate/skills/acceptance/references/eval-executors.md`
  severity: low
  Đề xuất: known-limits

- **Chú thích `//` ở đầu dòng trong tệp có đuôi ngoài họ JS (.mts, .cts, .jsx, .tsx, .go…) giờ lên cờ, trong khi gốc vòng bỏ qua**
  Người dùng thấy gì: Với vài loại tệp ít gặp, một dòng ghi chú có chữ về điểm rẽ nhánh giờ bị báo oan, trong khi trước đây thì không. Người dùng thấy thêm vài cảnh báo thừa ở các tệp đó.
  Căn cứ: Hậu quả nhẹ và hiếm vì chỉ gặp ở vài loại tệp ít dùng; chỉ là cảnh báo thừa, không mất dữ liệu.
  file: `plugins/acceptance-gate/lib/tep-lenh.cjs`
  severity: low
  Đề xuất: known-limits

- **boChuThichJs không biết regex literal: lớp ký tự chứa `/*` mở khối chú thích và nuốt hết phần còn lại của tệp, làm mất lời gọi merge-base thật**
  Người dùng thấy gì: Khi tệp có một mẫu tìm kiếm chứa ký tự đặc biệt, hệ thống có thể bỏ sót lệnh lấy điểm rẽ thật nằm sau đó và không báo gì. Trường hợp này hiếm.
  Căn cứ: Hậu quả nhẹ vì cần một mẫu viết rất đặc thù mới gặp; chỉ bỏ sót một cảnh báo, không mất dữ liệu. Sửa cần nhận diện mẫu tìm kiếm, tốn công hơn mức hậu quả.
  file: `plugins/acceptance-gate/lib/tep-lenh.cjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 (và 1): CD-7 có đối chứng dương nhưng đối chứng không đi qua vật được giao, nên phép đo không thể đỏ khi thư viện đổi**
  Người dùng thấy gì: Phép kiểm tra rằng các hồ sơ đã ký không đổi kết luận chưa thật sự chạm tới phần mã vừa sửa, nên nó xanh dù mã đổi thế nào. Nếu sau này mã hỏng, phép kiểm này sẽ không báo.
  Căn cứ: Hậu quả vừa: không làm sai kết quả hôm nay nhưng làm mất một lớp bảo vệ về sau; ghi rõ giới hạn là rẻ, dựng lại phép đo thì tốn công hơn.
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: high
  Đề xuất: known-limits

- **Hình dạng 3: phép đo dem-co chỉ khớp chuỗi «trước 1 · sau 1» trên fixture có trước = sau, nên không ràng được «sau M» với số đếm của thư viện mới**
  Người dùng thấy gì: Công cụ đếm số cảnh báo trước và sau chưa có bài kiểm tra đủ chặt, nên nếu nó đếm sai số sau thì chưa chắc bị phát hiện. Con số người đọc ở báo cáo có thể lệch mà không ai hay.
  Căn cứ: Hậu quả nhẹ đến vừa: chỉ ảnh hưởng độ tin của một con số báo cáo, không ảnh hưởng kết luận ký; bổ sung bài kiểm tra sau này là rẻ.
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Mặt nạ Hình A làm mất cờ ở lệnh git ghép từ nhiều chuỗi (lượt 1 bắt được, nay bỏ lọt) (r2)**
  Người dùng thấy gì: Nếu một tệp lệnh tự tính điểm rẽ nhánh bằng cách ghép lệnh từ nhiều đoạn chữ thì thẻ và bảng điều kiện không hiện cảnh báo vàng. Người dùng có thể tưởng phép đo đang đo từ điểm rẽ thật trong khi sau khi gộp nó sẽ rỗng.
  Căn cứ: Dạng ghép chuỗi hiếm và chỉ làm thiếu một dòng cảnh báo, không đổi phán quyết hay làm mất dữ liệu. Người đọc vẫn thấy được ở hồ sơ, và sửa sau không đắt.
  file: `plugins/acceptance-gate/lib/tep-lenh.cjs`
  severity: medium
  Đề xuất: known-limits

- **Bản vá lượt 2 làm mất cờ (âm tính im) với chuỗi lệnh mà git không đứng đầu: có tiền tố biến môi trường hoặc lệnh bọc (r2)**
  Người dùng thấy gì: Khi tệp lệnh gọi lệnh lấy điểm rẽ nhánh kèm tiền tố như đặt biến hay bọc timeout, cảnh báo vàng không hiện. Phép đo có thể rỗng sau khi gộp mà người ký không được báo trước.
  Căn cứ: Chỉ làm thiếu một dòng cảnh báo ở các dạng gọi ít gặp, không mất dữ liệu và không đổi phán quyết. Ghi thành giới hạn đã biết là đủ cho tới khi có ca thật.
  file: `plugins/acceptance-gate/lib/tep-lenh.cjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5: bản vá tuyên cả LỚP «chữ trong thông điệp không lên cờ», nhưng ma trận chỉ có hai ca một dòng, nên chuỗi nhiều dòng vẫn lọt (r2)**
  Người dùng thấy gì: Thông điệp lỗi trải nhiều dòng có nhắc tên lệnh vẫn có thể làm hiện cảnh báo vàng oan trên thẻ. Người ký có thể bị nhắc về một vấn đề không có thật.
  Căn cứ: Báo oan chỉ thêm một dòng vàng, người đọc bỏ qua được và không mất gì. Dạng thông điệp nhiều dòng chứa tên lệnh hiếm gặp nên sửa sau cũng không muộn.
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Tài liệu tham chiếu tả hẹp hơn hành vi thật của cờ «tự tính điểm rẽ nhánh» qua hàm nhập (r1)**
  Người dùng thấy gì: Người viết eval ở kho tiêu thụ có thể thấy dòng vàng cảnh báo ở những chỗ tài liệu nói là không xảy ra (tệp ở thư mục con, hoặc cờ chỉ nêu tên tệp). Họ có thể hiểu lầm nhưng cờ vẫn đúng và không đổi kết quả chấm.
  Căn cứ: Chỉ là lời tả thiếu, không làm mất dữ liệu hay đổi phán quyết, và người dùng tự đối chiếu được ngay trên thẻ; sửa sau rất rẻ.
  file: `plugins/acceptance-gate/skills/acceptance/references/eval-executors.md`
  severity: low
  Đề xuất: known-limits

- **Tệp lệnh có đuôi ngoài .js/.mjs/.cjs/.ts mà mang chú thích `//` nay lên cờ oan, trong khi gốc vòng im (r1)**
  Người dùng thấy gì: Với vài loại tệp lệnh ít gặp, một dòng chú thích có chữ merge-base có thể làm hiện dòng vàng cảnh báo oan trên thẻ và hàng «chạy mà rỗng» trong bảng điều kiện. Kết quả duyệt không đổi.
  Căn cứ: Chỉ gây cảnh báo thừa, không chặn và không đổi phán quyết ký; người đọc thẻ thấy ngay lý do là chú thích và bỏ qua được.
  file: `plugins/acceptance-gate/lib/tep-lenh.cjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 1 (đo chỗ bên đọc không đọc thư viện) và 4 (đối chứng dương đặt sai vật): CD-7 không thể thấy thay đổi của tep-lenh.cjs trên hồ sơ đã ký (r1)**
  Người dùng thấy gì: Phép kiểm «hồ sơ đã ký không đổi phán quyết» có thể vẫn xanh dù thư viện dò cờ hỏng, nên màu xanh ấy chưa chứng minh đủ rằng hồ sơ cũ an toàn.
  Căn cứ: Không ảnh hưởng trực tiếp người dùng cuối vì cờ vốn không chạm phán quyết, nhưng làm giảm độ tin của bằng chứng; nên khai thành giới hạn đo lường.
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: high
  Đề xuất: known-limits

- **Hình dạng 3 (assert chuỗi có mặt trong khi lời hứa là quan hệ): dòng thẻ HTML và lý do ở bảng của E2 trong CD-5 (r1)**
  Người dùng thấy gì: Phép kiểm dòng cảnh báo trên thẻ và bảng điều kiện còn lỏng: nếu chữ «qua hàm» gắn nhầm vào eval khác hay nêu sai tệp, kiểm tra vẫn có thể xanh.
  Căn cứ: Rủi ro chỉ là cảnh báo hiển thị sai chỗ mà test không bắt; người đọc thẻ thấy được và sửa bằng sửa test rẻ về sau.
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 (assert khuôn trong khi lời hứa là quan hệ giữa các số): CD-9 không kiểm «sau M» và không kiểm danh sách đổi trạng thái có đủ (r1)**
  Người dùng thấy gì: Bộ đếm số cờ trước và sau vòng có thể đếm sai hoặc sót vài dòng đổi trạng thái mà kiểm tra vẫn xanh, nên con số đưa vào báo cáo chưa được ghim chặt.
  Căn cứ: Con số chỉ để đọc tham khảo, không đổi phán quyết; sai số nếu có sẽ lộ khi đối chiếu tay, nên chấp nhận và khai giới hạn.
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (ma trận không ghim số phần tử): CD-2 tự tính «n/n ô» từ chính mảng, không có assert số ô viết trước (r1)**
  Người dùng thấy gì: Nếu ai đó bớt một ca khỏi bộ kiểm hình thức cờ thì kiểm tra vẫn xanh mà không báo thiếu ca.
  Căn cứ: Hậu quả nhẹ, chỉ làm bộ kiểm co lại âm thầm; không ảnh hưởng người dùng và dễ thấy khi đọc diff, không đáng mở việc riêng.
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 2 (fixture rút gọn theo đúng khoá của bên đọc): ca thật CD-8 chỉ giữ những dòng có chữ merge-base/mergeBase cùng khối nhập (r1)**
  Người dùng thấy gì: Con số «13/13 ca thật» đo trên bản rút gọn của tệp thật, nên những lỗi phụ thuộc ngữ cảnh quanh dòng (khối chú thích, chuỗi nhiều dòng) chưa được thử trên tệp nguyên vẹn.
  Căn cứ: Là giới hạn của cách đo đã được hợp đồng chọn; người dùng không mất gì, nhưng cần ghi rõ để không đọc thành «đã kiểm trên tệp thật».
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: low
  Đề xuất: known-limits

⚠ Cụm ngoài vùng phủ: 2/7 lỗi rơi vào file không bộ đo nào phủ (_acceptance/co-diem-re-nhanh-doc-vai/card-plain.json, plugins/acceptance-gate/skills/acceptance/references/eval-executors.md) — dừng và quyết: mở rộng hợp đồng hay rút phạm vi.
