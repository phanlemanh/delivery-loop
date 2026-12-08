## Trong hợp đồng

- **PR nháp có hồ sơ machine-cleared, chạy ngoài đợt: lệnh kế in ra là «gh pr merge», lệnh này không chạy được trên PR nháp** — `plugins/dispatch/scripts/gop.mjs:384` · medium · AC: AC-5
  Theo AC-5, câu từ chối phải nối đúng một lệnh kế và «Lệnh kế phải chạy được». Nhưng khi PR còn nháp mà hồ sơ ở `machine-cleared`, ta đi qua `xetGop` (nhap=true, GOP_DUOC, cờ chuyen_san_sang), rồi `xetLoiKy` từ chối kèm may_thong, rồi tới dòng 510. Ở đó `lenhKeMayThong` chạy ngoài đợt và trả về «gh pr merge <n> --merge --match-head-commit <sha>». GitHub và gh từ chối gộp PR còn nháp. Chính gh giả của ca đo cũng tái hiện điều này (tests/dieu-phoi/lenh-gop-di-tron-duong.test.mjs:199, «PR #7 còn nháp — không gộp được»). Vậy người làm theo đúng câu in ra sẽ gặp thêm một lần chặn nữa, đúng thứ lối cụt mà vòng này sinh ra để gỡ (hàng TC9/NV2). Ca «AC-5 nhap-may-thong» (`kiemNhapMayThong`) chỉ dùng `loiTuChoi`, tức chỉ đo mã 1, không merge/ready và còn vế cũ; nó không kiểm lệnh kế ở hàng nháp chạy được. Nhánh trong đợt không mắc lỗi này, vì lệnh của dãy tự chuyển sẵn sàng. Cách sửa đúng tầng: khi `kqLoi.chuyen_san_sang` có mặt, câu cho người phải có cả «gh pr ready <n>» trước lệnh gộp. Cũng có thể giữ một lệnh duy nhất nhưng ghi đúng thứ tự. Thêm vào hàng nháp của AC-5 phép chạy lệnh kế trên gh giả.
- **Lệnh kế cho người (ngoài đợt) không chạy được khi PR còn nháp: gh pr merge trên PR nháp bị GitHub từ chối** — `plugins/dispatch/scripts/gop.mjs:384` · medium · AC: AC-5
  Đi lối theo lời (`--theo-loi`), PR nháp, hồ sơ `machine-cleared`, dòng thời gian không có `convert_to_draft`. Khi đó `xetGop` đặt `chuyen_san_sang: true`. Sau đó `xetLoiKy` trả `may_thong`, và `gop()` nối vào câu từ chối chuỗi của `lenhKeMayThong`. Ngoài đợt, chuỗi ấy là «gh pr merge N --merge --match-head-commit <sha>». Hàm này bỏ qua `kq.chuyen_san_sang`, nên không thêm bước `gh pr ready N`, mà GitHub không gộp PR nháp («still a draft»). Ca này xảy ra thật: PR nháp do máy mở cuối S3 (`pr-san-sang --cuoi-s3`), hồ sơ máy thông. Lệnh kế duy nhất được in ra vì thế hỏng, đi ngược lời hứa của AC-5 («chạy lệnh ấy thì gộp được»). Chính gh giả của ca đo cũng mô phỏng `pr merge` ném lỗi khi `io.nhap`. Ca `AC-5 nhap-may-thong` chỉ kiểm không có lời gọi ready/merge, không chạy thử lệnh kế trên PR nháp, nên lỗi lọt qua.
- **Hình dạng 3 (assert chuỗi thay vì QUAN HỆ): AC-5 lenh-ke-chay bỏ phần đường dẫn của lệnh kế và chạy gop() trong tiến trình thay vì chạy đúng lệnh in ra** — `tests/dieu-phoi/lenh-gop-di-tron-duong.test.mjs:478` · medium · AC: AC-5
  evals.yaml E5 hứa quan hệ «lệnh in ra đi tiếp được», nhưng ca chỉ đo phần đối số. Regex `/dieu-phoi\.mjs ([^»]+)»/` (dòng 478) vứt hết những gì đứng trước `dieu-phoi.mjs`, tức đường dẫn `path.join(thuMuc, 'loi', 'dieu-phoi.mjs')` mà gop.mjs:383 in ra. Sau đó ca gọi `chay(GOI, r.k, io, o)` (dòng 489), tức `gop()` của bản gói đang kiểm nạp trong tiến trình, không spawn `node <thuMuc>/loi/dieu-phoi.mjs gop 7 --slug s`. Hằng LENH_DAY (dòng 443) cũng chỉ ghim `dieu-phoi\.mjs (gop 7 --slug s)»`. Đợt dựng ở dungDot không có thư mục `loi/`, nên lệnh in ra nếu chạy nguyên văn sẽ không chạy được. Hệ quả: nếu lenhKeMayThong in sai đường dẫn script (chẳng hạn bỏ `'loi'`), hoặc phép phân tích cờ `--slug` ở CLI hỏng, thì cả AC-5 may-thong-trong-dot lẫn AC-5 lenh-ke-chay vẫn xanh. Quan hệ «chạy đúng lệnh in ra thì đi tiếp» mới được đo trên vế đối số, chưa đo trên lệnh thật.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **README của dispatch vẫn ghi lệnh gộp «chặn PR nháp», sai với hành vi mới (tự chuyển sẵn sàng PR nháp máy mở khi hồ sơ đã thông)**
  Người dùng thấy gì: Tài liệu vận hành vẫn nói lệnh gộp chặn mọi PR nháp, nên người đọc có thể tưởng lệnh không tự chuyển sẵn sàng và làm tay thừa, hoặc không biết lối ngoài hàng nay đòi bản uỷ quyền.
  Căn cứ: Chỉ gây hiểu lầm khi đọc tài liệu, không làm mất hay sai dữ liệu, người dùng thử lệnh là thấy hành vi thật, và sửa chữ rất rẻ.
  file: `plugins/dispatch/README.md`
  severity: low
  Đề xuất: known-limits

- **lenhKeMayThong coi «có đợt trong kho» là «trong đợt»: in lệnh của dãy mà lệnh ấy sẽ ném lỗi**
  Người dùng thấy gì: Khi kho có đợt đang chạy nhưng người gõ lệnh đứng ngoài dãy hoặc đợt không cho tự gộp, câu từ chối chỉ một lệnh mà lệnh ấy sẽ báo lỗi, nên người phải tự đoán lối gộp đúng.
  Căn cứ: Chỉ gặp ở tình huống biên, người dùng không mất dữ liệu và tự gộp tay được sau một lần thử, còn sửa cần phân biệt thêm trạng thái đợt.
  file: `plugins/dispatch/scripts/gop.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 (fixture viết tay đúng khuôn bên đọc): gh giả trả sẵn tên sự kiện dòng thời gian mỗi dòng một tên, bỏ qua đối số --paginate và --jq của lời gọi**
  Người dùng thấy gì: Nếu lời gọi lấy lịch sử PR bị sai cách, công cụ có thể không thấy việc người đã chuyển PR về nháp và tự chuyển sẵn sàng một PR người đang giữ, mà bộ kiểm thử vẫn báo xanh.
  Căn cứ: Hậu quả nhẹ và chỉ xảy ra với PR có lịch sử dài; người dùng còn thấy và đảo được việc chuyển trạng thái PR, còn sửa bộ đo thì để vòng sau.
  file: `tests/dieu-phoi/lenh-gop-di-tron-duong.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 (chiều đỏ không phân biệt bắt-đúng-lỗi với hỏng-đường): điều kiện đỏ của AC-1-do và AC-2-do cũng nổ khi bản tiêm không gộp hoặc ném lỗi**
  Người dùng thấy gì: Khi kiểm thử cố ý phá lệnh, nó có thể báo đỏ vì lệnh hỏng chứ không phải vì đúng lỗi thiếu ghi sổ dùng quyền, nên người đọc khó biết bộ kiểm có thật bắt đúng lỗi không.
  Căn cứ: Không ảnh hưởng người dùng cuối, chỉ làm bằng chứng kiểm thử kém sắc; khai thành giới hạn là đủ và sửa sau rẻ.
  file: `tests/dieu-phoi/lenh-gop-di-tron-duong.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
