# Review findings: release-3-3-0 (round 1)

## Trong hợp đồng

(không có)

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Hình dạng 5 (tuyên quét LỚP, chỉ có điểm-case): E7 «mọi hồ sơ làn ghim lại đã ghim» đo trên danh sách chép tay, không rút từ commit ghim lại**
  Người dùng thấy gì: Bước kiểm tra bảy hồ sơ đã ghim lại dùng một danh sách gõ tay. Nếu sau này chiến dịch ghim thêm hoặc bớt hồ sơ mà danh sách không đổi theo, kiểm tra vẫn báo xanh. Hiện bảy hồ sơ khớp đúng nên người dùng chưa thấy kết quả sai nào.
  Căn cứ: Hiện chưa có hồ sơ nào bị bỏ sót và bảy tên khớp với lần ghim thật, nên không mất hay lộ dữ liệu của người dùng; chỉ là phép kiểm này có thể bỏ sót lỗi trong tương lai. Ghi giới hạn là đủ, vì sửa sâu sẽ lại mở thêm một vòng đo-thước-của-thước.
  file: `_acceptance/release-3-3-0/chay.sh`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
