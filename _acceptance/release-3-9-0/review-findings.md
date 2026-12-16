# Review findings: release-3-9-0

## Trong hợp đồng

- **Nhóm cua-so (E3) đỏ giả ngẫu nhiên: grep -m1 thoát sớm, git show nhận SIGPIPE (141), pipefail biến nó thành «chưa ký»** — `_acceptance/release-3-9-0/chay.sh:38` · medium · AC: AC-3
  Tệp mới bật `set -o pipefail` (dòng 15). Trong rut(), hai pipeline `git show "$DINH:$f" | grep -m1 '^status:' | awk ... | grep -qxE "$DA_KY" || continue` và `git show "$MOC:$f" 2>/dev/null | grep -m1 ... && continue` lấy mã thoát của cả pipeline. Dòng status nằm ở khoảng dòng 8 của hợp đồng, nên grep -m1 thoát ngay. Hợp đồng nào lớn hơn bộ đệm ống thì git show bị SIGPIPE và trả 141, pipefail báo cả pipeline thất bại. Hậu quả: hồ sơ đã ký bị bỏ qua lặng lẽ (vế DINH sinh dòng «ĐỎ: mốc kể hồ sơ KHÔNG được ký…»), hoặc hồ sơ đã ký từ trước mốc bị đếm thừa (vế MOC sinh dòng «ĐỎ: hồ sơ ĐƯỢC KÝ trong cửa sổ mà mốc KHÔNG kể…»). Tôi đã thấy lỗi này thật. Một lượt `release-3-8-0/chay.sh cua-so` (cùng mã) đỏ với «mốc kể hồ sơ KHÔNG được ký trong cửa sổ: lenh-gop-khong-chan-vi-do-san», năm lượt chạy lại thì xanh. Tái hiện cô lập bằng bash với pipefail trên hợp đồng 23 KB ấy: 17/300 lượt thất bại, PIPESTATUS=141 0. Lỗi chỉ ra đỏ giả, không ra xanh giả. Dù vậy E3 không còn tất định: lượt chấm hoặc lượt ghim lại có thể đỏ không vì vật, và nhóm này cũng đi qua ghim-lai của các mốc sau. Mã ấy chép nguyên sang 3-7-0 và 3-8-0 (vốn đã có từ trước). Cách sửa: đọc hết đầu vào thay vì thoát sớm (ví dụ `awk '/^status:/{print $2; exit}'` vẫn gây SIGPIPE, nên dùng `sed -n '/^status:/{s/^status: *//p;q}'` trên biến đã đọc), hoặc lấy nội dung vào biến trước: `st=$(git show "$DINH:$f" | grep '^status:' | head -1)` không có -m1.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Phần đầu tệp chay.sh của release-3-7-0 và release-3-8-0 vẫn ghi «mọi nhóm đo ở HEAD», «logic không đổi» dù nhóm lop-chep đã đổi**
  Người dùng thấy gì: Người đọc hồ sơ hai mốc cũ có thể hiểu sai là kiểm tra của chúng vẫn chỉ dùng tệp riêng của mốc đó. Thực tế chúng đã dựa vào một tệp của mốc mới. Kết quả kiểm tra không sai, chỉ là lời giải thích đầu tệp lỗi thời.
  Căn cứ: Chỉ làm người đọc hiểu nhầm lời ghi chú, không làm mất dữ liệu hay đổi kết quả. Sửa sau rẻ, còn sửa ngay đòi chạm hồ sơ đã ký.
  file: `_acceptance/release-3-7-0/chay.sh`
  severity: low
  Đề xuất: known-limits

- **Phần đầu evals.yaml của release-3-9-0 kể E3/E4/E5 đo tới thẻ và nói các eval khác đo HEAD, nhưng E6 (lop-chep) cũng đo tới thẻ**
  Người dùng thấy gì: Lời mô tả trong hồ sơ mốc nói thiếu một kiểm tra cũng đo tới thẻ. Người ghim lại sau này có thể mất công hiểu vì sao kiểm tra ấy xanh, nhưng kết quả đo không sai.
  Căn cứ: Chỉ là chú thích lệch nhẹ, không ảnh hưởng người dùng cuối hay kết quả kiểm tra. Người ghim lại tự tra được, sửa sau rẻ.
  file: `_acceptance/release-3-9-0/evals.yaml`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 6 (đo bản đang mở thay vì cây đang kiểm): lop-chep-doi.sh có tham số đỉnh vẫn đọc ghi chú CHANGELOG ở bản đang mở**
  Người dùng thấy gì: Sau khi gắn thẻ, nếu ai sửa ghi chú phát hành của mốc cũ thì kiểm tra lớp chép của mốc ấy có thể đổi kết quả dù sản phẩm ở thẻ không đổi. Hiện chưa ai sửa nên chưa có kiểm tra nào sai.
  Căn cứ: Chỉ xảy ra nếu ai đó sửa ghi chú cũ sau thẻ, hậu quả là một kiểm tra đỏ hoặc xanh nhầm, người ghim lại phát hiện và chạy lại được. Sửa sau không đắt.
  file: `_acceptance/release-3-9-0/lop-chep-doi.sh`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 (assert «chuỗi có mặt» thay cho QUAN HỆ cùng câu): thước AC-8 (3) của va-loi-dot-nen chỉ nới cửa sổ dòng**
  Người dùng thấy gì: Kiểm tra về câu cảnh báo cờ vàng trong tài liệu chỉ nhìn xem chữ cờ có nằm gần một chỗ nhất định không. Nó có thể xanh nhầm hoặc đỏ nhầm khi tài liệu xuống dòng khác, dù nghĩa tài liệu không đổi.
  Căn cứ: Sai lệch chỉ ở một kiểm tra tài liệu, không ảnh hưởng dữ liệu hay hành vi sản phẩm, và giới hạn này đã được khai trong sổ quyết định. Gặp đỏ nhầm thì chạy lại và chỉnh được.
  file: `_acceptance/va-loi-dot-nen/rang/tai-lieu.sh`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
