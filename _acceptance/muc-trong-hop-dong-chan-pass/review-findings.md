## Trong hợp đồng

Không có.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Commit tệp args lượt 2 vào hồ sơ làm nó bị tính là phần sản phẩm được giao, nên toàn bộ phần đổi của lượt 3 chỉ là chính tệp ghi chép này**
  Người dùng thấy gì: Lượt chấm kế tiếp có thể đọc một tệp ghi chép do máy sinh như thể đó là phần sản phẩm vừa đổi, nên tốn công đọc thừa và không thấy rõ là lượt đó thực ra không đổi gì ở sản phẩm. Kết quả chấm vẫn đúng, chỉ chậm và nhiễu hơn.
  Căn cứ: Hậu quả nhẹ: không mất dữ liệu và không làm sai phán quyết, chỉ tốn thêm công máy ở các lượt chấm sau, và lỗi đã tồn tại từ trước vòng này nên ghi lại làm giới hạn đã biết là đủ.
  file: `_acceptance/muc-trong-hop-dong-chan-pass/s4-args-r2.json`
  severity: low
  Đề xuất: known-limits

- **Khối «Trong hợp đồng» giờ in cả mục mức NẶNG khi có bảng: mục nặng hiện hai lần và được mời «ghi giới hạn rồi ký» (r2)**
  Người dùng thấy gì: Ở điểm dừng khi lượt chấm đã hết lượt mà còn lỗi nặng, thẻ có thể liệt cùng một lỗi nặng hai lần và còn mời người «ghi giới hạn rồi ký» cho lỗi lẽ ra phải trả lại. Người ký có thể bị rối hoặc ký nhầm lối.
  Căn cứ: Hậu quả nhẹ đến vừa: không mất dữ liệu, người đọc thẻ thấy lỗi lặp và có thể tự bỏ qua lời mời sai, nhưng có nguy cơ chọn nhầm lối ký; chỉ xảy ra ở một điểm dừng hiếm và sửa sau không đắt.
  file: `plugins/acceptance-gate/scripts/gate-card.js`
  severity: medium
  Đề xuất: known-limits

- **Tiêu đề khối bảng điều kiện vẫn đếm các hàng đã bị ẩn (r2)**
  Người dùng thấy gì: Thẻ có thể ghi «1 điều chưa đạt» mà ngay bên dưới không có dòng nào, vì dòng ấy đã chuyển sang khối «Trong hợp đồng». Người đọc thấy số không khớp với danh sách.
  Căn cứ: Chỉ là lệch số trên thẻ, không mất dữ liệu và không đổi phán quyết; người đọc hiểu được sau khi nhìn khối bên cạnh, sửa sau rẻ.
  file: `plugins/acceptance-gate/scripts/gate-card.js`
  severity: low
  Đề xuất: known-limits

- **Mục trong hợp đồng mức vừa/thấp của lần BLOCKED bị rơi im khi thử lại cùng lượt: không sửa, không mang sang (r2)**
  Người dùng thấy gì: Khi một lượt chấm bị chặn vì hạ tầng rồi chạy lại, các lỗi vừa/thấp trong hợp đồng đã tìm ra có thể biến mất nếu lần chạy lại không tìm thấy chúng nữa, và hồ sơ ra kết quả đạt sạch. Người ký sẽ không được báo về những lỗi ấy.
  Căn cứ: Lỗi bị im lặng bỏ sót có thể làm người ký tin hồ sơ sạch hơn thực tế, nhưng chỉ xảy ra khi lượt bị chặn rồi chạy lại và lỗi ở mức vừa/thấp; lỗi vẫn có thể được tìm lại ở lượt sau nên sửa sau chấp nhận được.
  file: `plugins/feature-loop/scripts/s4-args.mjs`
  severity: medium
  Đề xuất: known-limits

- **Lượt 1 chạy lại mang mục với deltaFiles rỗng nên `tepDoi` luôn sai (r2)**
  Người dùng thấy gì: Ở lần chạy lại của lượt đầu, mục được mang sang không có nhãn báo tệp của nó đã được sửa, nên người phải tự xem mục nào đã hết. Chỉ mất một gợi ý, không mất mục.
  Căn cứ: Chỉ mất một dấu gợi ý trên thẻ, mục vẫn được mang đủ và người có thể tự kiểm lại; sửa sau rẻ.
  file: `plugins/feature-loop/scripts/s4-args.mjs`
  severity: low
  Đề xuất: known-limits

- **Tiêu đề khối bảng điều kiện vẫn đếm các hàng đã ẩn: «N điều chưa đạt» nhưng có thể không in hàng nào (r2)**
  Người dùng thấy gì: Thẻ có thể ghi «2 điều chưa đạt» rồi không liệt dòng nào, vì cả hai đã nằm ở khối «Trong hợp đồng». Người đọc thấy số mà không thấy danh sách.
  Căn cứ: Chỉ là lệch số trên thẻ, không đổi phán quyết và không mất dữ liệu; sửa sau rẻ.
  file: `plugins/acceptance-gate/scripts/gate-card.js`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 2 — Fixture VIẾT TAY đúng khuôn bên đọc: ma trận MT-5 s4-args tự gõ dòng run-log thay vì khứ hồi từ lượt chấm mã sinh (r2)**
  Người dùng thấy gì: Bài kiểm tra cho đường chạy lại dùng dữ liệu tự gõ nên có thể vẫn xanh dù dữ liệu thật do máy ghi có dạng khác. Một lỗi ở chỗ này có thể lọt qua mà không ai biết.
  Căn cứ: Không ảnh hưởng trực tiếp người dùng cuối mà chỉ làm bằng chứng kiểm thử yếu hơn; lỗi lọt qua sẽ lộ ở lần chạy thật và sửa sau rẻ.
  file: `tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 — Assertion âm-tính-một-mình: XC-08 i43 đo «hàng của bảng nhường chỗ» mà không chứng bảng có mặt (r2)**
  Người dùng thấy gì: Bài kiểm tra về việc bảng nhường chỗ cho khối mới có thể vẫn xanh kể cả khi bảng điều kiện biến mất hoàn toàn khỏi thẻ. Một hồi quy kiểu đó sẽ không bị bắt.
  Căn cứ: Chỉ làm lưới kiểm thử yếu hơn ở một ca, không ảnh hưởng người dùng ngay; tự thấy được khi thẻ hỏng thật và sửa test rẻ.
  file: `tests/scripts/xanh-phai-duoc-chung.test.mjs`
  severity: low
  Đề xuất: known-limits

- **MT-3 so cây đang chạy với sha gốc vòng, nên lần sửa hợp lệ kế tiếp của khong-can-nguoi.mjs hoặc pre-merge-check.sh sẽ làm CI đỏ mãi (r1)**
  Người dùng thấy gì: Về sau, khi ai đó sửa hợp lệ hai công cụ thông máy, bộ kiểm tra thường trực sẽ báo đỏ dù sản phẩm đúng, làm đội mất thời gian tìm lỗi không có thật.
  Căn cứ: Không ảnh hưởng người dùng cuối, chỉ gây báo đỏ giả cho người bảo trì; ghi lại để người sửa sau biết, sửa lúc đó vẫn rẻ.
  file: `tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Thẻ mời người chọn từng mục giữa «trả lại để máy sửa» và «ghi giới hạn rồi ký», nhưng lệnh ký không nhận được lựa chọn ấy và không ghi nó vào đâu (r1)**
  Người dùng thấy gì: Người ký được mời chọn «ghi giới hạn rồi ký» nhưng chữ ký không ghi lại lựa chọn đó, nên mục có thể được nâng lên đạt mà không để lại dấu vết là đã chấp nhận giới hạn.
  Căn cứ: Mất dấu vết quyết định của người ký, khó tra lại về sau; sửa cần đổi cả lệnh ký nên nên làm thành một việc riêng.
  file: `plugins/acceptance-gate/scripts/gate-card.js`
  severity: medium
  Đề xuất: new-contract

- **Fixture chép nguyên văn sổ _acceptance/ của kho sản phẩm onehub-inventory vào kho kit (r1)**
  Người dùng thấy gì: Kho công cụ chung đang chứa nội dung hồ sơ thật của một sản phẩm khác, nên người dùng kho khác có thể thấy dữ liệu không thuộc về họ.
  Căn cứ: Là rò thông tin sản phẩm vào kho dùng chung và trái nguyên tắc của kho, nhưng không mất dữ liệu; ẩn danh lại sau vẫn làm được.
  file: `tests/fixtures/muc-trong-hop-dong-chan-pass/nhap-excel-r3.jsonl`
  severity: medium
  Đề xuất: new-contract

- **Chú thích cũ còn nói ngược luật mới ở gate-card và carry-plan (r1)**
  Người dùng thấy gì: Người bảo trì sau này đọc ghi chú cũ có thể hiểu sai cách công cụ hoạt động, còn người dùng cuối không bị ảnh hưởng.
  Căn cứ: Hậu quả nhẹ, chỉ gây hiểu nhầm cho người sửa mã; sửa rẻ nhưng lúc nào làm cũng được.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: low
  Đề xuất: wont-fix

- **Hình dạng 3: assert «chuỗi có mặt» trong khi lời hứa là quan hệ giữa mục, mục «Trong hợp đồng» và AC của nó (MT-1) (r1)**
  Người dùng thấy gì: Bộ kiểm tra có thể không phát hiện nếu một mục bị mất mã tiêu chí hoặc nằm sai chỗ trong báo cáo lỗi.
  Căn cứ: Rủi ro thấp và chỉ khi mã đổi về sau; người dùng vẫn thấy báo cáo đúng hôm nay.
  file: `tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5: dòng đếm ma trận «N/N hàng» tự xưng, không đếm assert thật (r1)**
  Người dùng thấy gì: Dòng báo «đủ N/N hàng» của bộ kiểm tra luôn hiện đủ dù có hàng không được kiểm thật, nên người đọc có thể tin quá mức.
  Căn cứ: Chỉ làm người bảo trì tin hơi quá về độ phủ; không ảnh hưởng người dùng, ghi nhận là giới hạn là đủ.
  file: `tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs`
  severity: low
  Đề xuất: known-limits

## Chưa adversarial-verify (refuter chết)

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
