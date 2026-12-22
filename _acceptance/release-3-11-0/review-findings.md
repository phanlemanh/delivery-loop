# Review findings — release-3-11-0, lượt 1

## Trong hợp đồng

Không có finding nào được xếp vào đây. Các chỗ hội đồng E8 nêu về AC-8 nằm ở khối E8 của evidence-report.md.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **E8 không soi khối «Điều kiện tin cậy» và không nhận hồ sơ #164 làm đầu vào, nên lời khai sai trên đi qua xanh**
  Người dùng thấy gì: Phần ghi chú phát hành về điều kiện tin cậy không được bước kiểm nào đối chiếu, nên một câu sai ở đó vẫn có thể lọt tới người đọc dù mọi kiểm tra đều báo đạt.
  Căn cứ: Hậu quả nằm ở độ đúng của lời ghi chú chứ không làm hỏng hay mất dữ liệu của kho nhận, và người ký có thể tự đọc đối chiếu đoạn ấy trước khi gắn thẻ.
  file: `_acceptance/release-3-11-0/evals.yaml`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (chỉ dựa mã thoát, không ghim thông điệp): E1 không ghim dòng P200 nên không phân biệt «P200 xanh» với «P200 không chạy»**
  Người dùng thấy gì: Kết quả đạt của bước kiểm số phiên bản không tự chứng tỏ bài kiểm đó đã thật sự chạy; nếu nó bị bỏ qua thì một số phiên bản lệch giữa các gói có thể không bị phát hiện.
  Căn cứ: Giới hạn này đã được khai sẵn trong hồ sơ, rủi ro thấp, không đụng dữ liệu người dùng và siết thêm sau này rất rẻ.
  file: `_acceptance/release-3-11-0/evals.yaml`
  severity: low
  Đề xuất: known-limits

## Ghi chú của bước tổng hợp (không phải finding đã phân loại)

«Lời khai sai trên» trong tiêu đề mục đầu không kèm theo một finding riêng trong đầu vào. Câu được nhắc tới là điều kiện tin cậy (i) ở `CHANGELOG.md` dòng 198: «không vòng nào của cửa sổ sửa `acceptance-verify.js`».

Bước tổng hợp đã đọc hồ sơ `_acceptance/va-loi-luot-cham-issue-156/` (#164, thuộc cửa sổ). `design.md` và `paths` trong `evals.yaml` của hồ sơ ấy đều trỏ `plugins/feature-loop/workflows/acceptance-verify.js` làm vật được sửa, nên câu trên nhiều khả năng sai. Chưa đối chiếu bằng git.

Nên đọc lại câu này trước khi ký: điều kiện tin cậy (i) là ràng buộc của luật (c), và không eval nào của vòng kiểm nó.

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
