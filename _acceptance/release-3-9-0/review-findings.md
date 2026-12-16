# Review findings — release-3-9-0 (round 2)

## Trong hợp đồng

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Lỗi đỏ giả do SIGPIPE ở nhóm cua-so chỉ được sửa trong bản 3.9.0; release-3-8-0 và release-3-7-0 vẫn mắc, và đã tái hiện được ở 3-8-0**
  Người dùng thấy gì: Lúc kiểm lại hồ sơ của hai bản phát hành cũ, thỉnh thoảng hệ thống báo đỏ dù hồ sơ đã ký đúng. Người dùng có thể gặp báo lỗi giả và phải chạy lại mới qua.
  Căn cứ: Lỗi chỉ gây báo đỏ giả, không làm mất dữ liệu và không cho xanh giả, chạy lại là qua; sửa nó phải đụng hồ sơ đã ký của các bản cũ mà hợp đồng này đã loại ra.
  file: `_acceptance/release-3-8-0/chay.sh`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 — tuyên lớp «đo tới HEAD là lối hỏng» nhưng chỉ sửa điểm-case `lop-chep`; `dd-giu`/`goi-doi` cùng tệp vẫn đo tới HEAD**
  Người dùng thấy gì: Hai phép kiểm của bản phát hành cũ vẫn so với trạng thái mới nhất, nên đến lần sau có thay đổi ở vài gói phụ thì chúng sẽ báo đỏ dù bản cũ không lỗi. Hiện giờ chưa ảnh hưởng ai.
  Căn cứ: Chưa gây lỗi nào cho người dùng hôm nay, chỉ có thể báo đỏ giả ở các lần phát hành sau; ghi lại để lần đó biết nguyên nhân là đủ.
  file: `_acceptance/release-3-8-0/chay.sh`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 3 — kiểm «hai chuỗi cách nhau ≤4 dòng» trong khi lời hứa là «một câu chứa cả merge-base lẫn cờ vàng»**
  Người dùng thấy gì: Phép kiểm một câu trong tài liệu hơi lỏng: nó xanh khi hai chữ đứng gần nhau chứ không đòi cùng một câu. Người dùng không bị ảnh hưởng gì.
  Căn cứ: Mức nhẹ, chỉ làm phép kiểm lỏng hơn lời hứa chứ không gây lỗi cho người dùng, và sửa phải chạm hồ sơ đã ký nên chi phí vượt xa hậu quả.
  file: `_acceptance/va-loi-dot-nen/rang/tai-lieu.sh`
  severity: low
  Đề xuất: wont-fix

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
