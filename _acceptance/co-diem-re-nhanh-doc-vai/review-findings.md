## Trong hợp đồng

- **Ngả 4 đếm ngoặc nhọn bên trong regex literal và chuỗi mẫu nhiều dòng, nên một lời gọi merge-base bị gán sai hàm** — `plugins/acceptance-gate/lib/tep-lenh.cjs:218` · medium · AC: AC-3
  `demNgoacNhon` chỉ bỏ qua chuỗi nằm trọn trên một dòng. Nó không nhận ra regex literal (`/^\s*\{/`) và cũng không nhận ra dòng thân của chuỗi mẫu kéo qua nhiều dòng. `loiGoiTheoChu` dựa vào độ sâu này để biết hàm nào sở hữu dòng nào. Khi độ sâu lệch, hàm khai báo trước cứ giữ quyền sở hữu, hàm `mergeBase` khai báo sau không bao giờ được nhận ra, và lời gọi của nó bị ghi cho hàm trước. Đã chạy lại được hai ca. (1) `rang/kit.mjs` có `export function laMo(l){ return /^\s*\{/.test(l); }` rồi tới `export function mergeBase(root){ return execFileSync('git',['-C',root,'merge-base','HEAD','origin/main']) }`. Khi đó `doMergeBaseTep(root,'rang/do.mjs')` với `import { mergeBase } from './kit.mjs'` trả về null, tức bỏ lọt. Còn tệp chỉ nhập `laMo` thì lên cờ `qua rang/kit.mjs#laMo`, tức báo oan, và chữ «qua hàm laMo» in ra trên thẻ, ở s4-args và trong bảng điều kiện. (2) Hàm trả về một chuỗi mẫu nhiều dòng có dòng `{`, đặt trước `mergeBase`: tệp nhập `mergeBase` cũng ra null. Cả hai đều đi ngược AC-3: nhập đúng tên hàm mà thân có lời gọi thì phải lên cờ.
- **Hình A vẫn nhận chữ «git merge-base» trong chuỗi thông điệp, trái với câu tài liệu vừa thêm** — `plugins/acceptance-gate/skills/acceptance/references/eval-executors.md:330` · low · AC: AC-2
  Tài liệu mới khẳng định chữ trong thông điệp hay chú thích không làm lên cờ ("Text in a message or a comment does not raise the flag"). Nhưng `hinhA` (tep-lenh.cjs:157) chạy regex `\bgit…\s+merge-base` trên cả dòng mã, kể cả phần nằm trong nháy. Đã chạy: `echo "lỗi: git merge-base thất bại"` (.sh) và `console.error('không chạy được git merge-base');` (.mjs) đều cho `tuTinhMergeBase` = true. Như vậy câu khẳng định chỉ đúng khi thông điệp không có chữ `git` đứng trước, như «(merge-base)» hay «so với merge-base». Người viết eval đọc tài liệu sẽ tin cờ là không thể báo oan trên thông điệp.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Tài liệu tham chiếu tả hẹp hơn hành vi thật của cờ «tự tính điểm rẽ nhánh» qua hàm nhập**
  Người dùng thấy gì: Người viết eval ở kho tiêu thụ có thể thấy dòng vàng cảnh báo ở những chỗ tài liệu nói là không xảy ra (tệp ở thư mục con, hoặc cờ chỉ nêu tên tệp). Họ có thể hiểu lầm nhưng cờ vẫn đúng và không đổi kết quả chấm.
  Căn cứ: Chỉ là lời tả thiếu, không làm mất dữ liệu hay đổi phán quyết, và người dùng tự đối chiếu được ngay trên thẻ; sửa sau rất rẻ.
  file: `plugins/acceptance-gate/skills/acceptance/references/eval-executors.md`
  severity: low
  Đề xuất: known-limits

- **Tệp lệnh có đuôi ngoài .js/.mjs/.cjs/.ts mà mang chú thích `//` nay lên cờ oan, trong khi gốc vòng im**
  Người dùng thấy gì: Với vài loại tệp lệnh ít gặp, một dòng chú thích có chữ merge-base có thể làm hiện dòng vàng cảnh báo oan trên thẻ và hàng «chạy mà rỗng» trong bảng điều kiện. Kết quả duyệt không đổi.
  Căn cứ: Chỉ gây cảnh báo thừa, không chặn và không đổi phán quyết ký; người đọc thẻ thấy ngay lý do là chú thích và bỏ qua được.
  file: `plugins/acceptance-gate/lib/tep-lenh.cjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 1 (đo chỗ bên đọc không đọc thư viện) và 4 (đối chứng dương đặt sai vật): CD-7 không thể thấy thay đổi của tep-lenh.cjs trên hồ sơ đã ký**
  Người dùng thấy gì: Phép kiểm «hồ sơ đã ký không đổi phán quyết» có thể vẫn xanh dù thư viện dò cờ hỏng, nên màu xanh ấy chưa chứng minh đủ rằng hồ sơ cũ an toàn.
  Căn cứ: Không ảnh hưởng trực tiếp người dùng cuối vì cờ vốn không chạm phán quyết, nhưng làm giảm độ tin của bằng chứng; nên khai thành giới hạn đo lường.
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: high
  Đề xuất: known-limits

- **Hình dạng 3 (assert chuỗi có mặt trong khi lời hứa là quan hệ): dòng thẻ HTML và lý do ở bảng của E2 trong CD-5**
  Người dùng thấy gì: Phép kiểm dòng cảnh báo trên thẻ và bảng điều kiện còn lỏng: nếu chữ «qua hàm» gắn nhầm vào eval khác hay nêu sai tệp, kiểm tra vẫn có thể xanh.
  Căn cứ: Rủi ro chỉ là cảnh báo hiển thị sai chỗ mà test không bắt; người đọc thẻ thấy được và sửa bằng sửa test rẻ về sau.
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 (assert khuôn trong khi lời hứa là quan hệ giữa các số): CD-9 không kiểm «sau M» và không kiểm danh sách đổi trạng thái có đủ**
  Người dùng thấy gì: Bộ đếm số cờ trước và sau vòng có thể đếm sai hoặc sót vài dòng đổi trạng thái mà kiểm tra vẫn xanh, nên con số đưa vào báo cáo chưa được ghim chặt.
  Căn cứ: Con số chỉ để đọc tham khảo, không đổi phán quyết; sai số nếu có sẽ lộ khi đối chiếu tay, nên chấp nhận và khai giới hạn.
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (ma trận không ghim số phần tử): CD-2 tự tính «n/n ô» từ chính mảng, không có assert số ô viết trước**
  Người dùng thấy gì: Nếu ai đó bớt một ca khỏi bộ kiểm hình thức cờ thì kiểm tra vẫn xanh mà không báo thiếu ca.
  Căn cứ: Hậu quả nhẹ, chỉ làm bộ kiểm co lại âm thầm; không ảnh hưởng người dùng và dễ thấy khi đọc diff, không đáng mở việc riêng.
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 2 (fixture rút gọn theo đúng khoá của bên đọc): ca thật CD-8 chỉ giữ những dòng có chữ merge-base/mergeBase cùng khối nhập**
  Người dùng thấy gì: Con số «13/13 ca thật» đo trên bản rút gọn của tệp thật, nên những lỗi phụ thuộc ngữ cảnh quanh dòng (khối chú thích, chuỗi nhiều dòng) chưa được thử trên tệp nguyên vẹn.
  Căn cứ: Là giới hạn của cách đo đã được hợp đồng chọn; người dùng không mất gì, nhưng cần ghi rõ để không đọc thành «đã kiểm trên tệp thật».
  file: `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs`
  severity: low
  Đề xuất: known-limits

⚠ Cụm ngoài vùng phủ: 2/9 lỗi rơi vào file không bộ đo nào phủ (plugins/acceptance-gate/skills/acceptance/references/eval-executors.md) — dừng và quyết: mở rộng hợp đồng hay rút phạm vi.
