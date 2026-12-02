---
slug: bo-test-im-truoc-ho-so-cua-vong
at: 2026-12-02T13:28:00Z
verdict: findings
p0: 3
p1: 1
p2: 1
---

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | evals | Đối chứng của E1/E2 ghim «bo-qua 0» tuyệt đối, quên rằng chính hồ sơ của vòng này cũng ở `implemented` và từ lượt 2 mang báo cáo lượt 1; L05 quét hai lần nên có thể in hai dòng | Lượt 2 chạy trên cây có báo cáo lượt 1 của chính vòng → đối chứng in «bo-qua 1», E1 và E2 đỏ khi vật không đổi — tái tạo đúng lớp không hội tụ | Tập bỏ qua kỳ vọng = `baoCaoCuCuaVong(bản sao chưa đưa về)` cộng hồ sơ neo, so tập theo slug; một dòng mỗi hồ sơ mỗi tiến trình | fixed: AC-1, AC-2, E1, E2 so tập tương đối với đối chứng; vị từ in một dòng mỗi hồ sơ mỗi tiến trình (L05 quét hai lần vẫn một dòng) |
| P0 | design | Dòng d-2 «bỏ coverage-scan» ghi căn cứ mục-tiêu nhưng câu trích không quyết cách dựng độ phủ; trạng thái `machine-cleared` không có ca đầu-cuối | Thẻ trình như máy đã quyết; chủ kho không thấy mình đổi bằng chứng độ phủ lấy ba trục tay | Ghi lại thành câu chỉ-người kèm giá; mỗi trạng thái báo cáo hiện hành có ca đầu-cuối trên JR11b và L05 | fixed: dòng `d-20261202T132057Z-8` thay d-2 thành câu chỉ-người (Hỏi về độ phủ); AC-2 thêm `machine-cleared` trên JR11b và L05 |
| P0 | design | Dòng d-5 ghi một-lối nhưng lối CỘNG «khoá chỉ trước khi gộp» còn sống khi chủ kho phê; đường bắt trước chữ ký là có điều kiện | Ngoài đợt, vòng ký trước khi CI chạy → lỗi báo cáo lộ sau chữ ký mà chủ kho không được hỏi | Thay bằng câu chỉ-người kèm khuyến nghị, lối khác, giá | fixed: dòng `d-20261202T132057Z-10` thay d-5 thành câu chỉ-người; d-4 thay bằng `d-20261202T132057Z-9` căn cứ một-lối (lối nhánh git chết vì bỏ qua hồ sơ đã verified); giới hạn đường có điều kiện khai ở Notes của hợp đồng |
| P1 | contract | Vế «mọi khoá của bộ test» thu hẹp thành bốn ca chọn bằng tên hàm; không đường đo nào chạy trọn bộ test | Một ca khác đọc báo cáo mà không qua ba hàm vẫn đổi màu ở lượt 2; BT1 xanh mà lượt chấm thật không hội tụ | Ca vi phân trọn bộ test trước/sau | human-gate1: gộp vào câu hỏi độ phủ (dòng `d-20261202T132057Z-8`) — vi phân trọn bộ ≈3 giờ máy mỗi lượt; khuyến nghị khai giới hạn kèm ngưỡng mở lại |
| P2 | evals | Luật chọn nạn nhân của E3 không loại danh sách grandfather, không kiểm xanh trước tiêm, không đếm chỗ thay | Nạn nhân nằm trong danh sách grandfather → JR11b im dù đã tiêm; E3 đỏ vì fixture | Loại grandfather và hồ sơ đang đỏ; in «truoc-tiem xanh» và đếm chỗ thay | fixed: AC-3 và E3 thêm ba điều ấy |
