## Trong hợp đồng

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Dòng «còn N mục trong hợp đồng chưa định đoạt» vẫn đếm theo rejectFindings, trong khi khối «Trong hợp đồng» nay in mucTrongHopDongIn. Hai mặt người ký đọc lệch nhau khi bước phân loại trả thiếu (AC-12)**
  Người dùng thấy gì: Khi bước phân loại trả thiếu, báo cáo bằng chứng có thể ghi ít mục chưa định đoạt hơn số mục thật sự được liệt trong danh sách lỗi. Người ký có thể đọc hai con số khác nhau cho cùng một lượt, nhưng danh sách đầy đủ vẫn hiện nên không mục nào bị giấu.
  Căn cứ: Hậu quả nhẹ: chỉ lệch một con số hiển thị, danh sách mục vẫn đủ, không mất dữ liệu và người ký tự đối chiếu được; sửa sau vẫn rẻ.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: medium
  Đề xuất: known-limits

- **Dòng «còn N mục trong hợp đồng chưa định đoạt» của báo cáo đếm ít hơn số mục khối «Trong hợp đồng» in ra khi bước phân loại trả thiếu**
  Người dùng thấy gì: Báo cáo bằng chứng và bản danh sách lỗi có thể nêu hai số mục khác nhau trong ca bước phân loại trả thiếu. Người ký thấy số lệch nhưng không mất mục nào.
  Căn cứ: Chỉ lệch số hiển thị ở ca hiếm (phân loại trả thiếu), không làm mất hay giấu lỗi, và người dùng đọc danh sách là thấy đủ.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 (assertion âm-tính-một-mình): chiều đỏ của XG-12 trên bản trước vòng chỉ là `!includes`, không có đối chứng dương**
  Người dùng thấy gì: Ca kiểm chứng rằng lỗi cũ từng xảy ra có thể xanh vì lý do khác chứ không đúng vì lỗi ấy. Người dùng không thấy ảnh hưởng, chỉ là độ tin cậy của bằng chứng thấp hơn mong muốn.
  Căn cứ: Không tác động trực tiếp tới người dùng, chỉ làm bằng chứng kiểm thử kém chặt; có thể bổ sung sau mà không rủi ro dữ liệu.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (assertion âm-tính-một-mình): XG-13 «không phân loại hay bác bỏ lại mục» đếm bằng 0 mà không đối chứng rằng bộ lọc thấy được lời gọi**
  Người dùng thấy gì: Một khẳng định trong bộ kiểm có thể vẫn xanh dù tên nhãn lời gọi đổi sau này. Người dùng không bị ảnh hưởng, chỉ là cảnh báo sẽ im nếu có thay đổi.
  Căn cứ: Hậu quả nhẹ và chỉ xảy ra khi có người đổi nhãn sau này; không gây mất dữ liệu, sửa rẻ khi cần.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên ma trận nhưng thước chỉ ghim ≥1 ca): E4 và E10 nay mỗi eval ba ca, `rang/chay.sh` chỉ đòi SO_OK ≥ 1**
  Người dùng thấy gì: Nếu một ca mới bị xoá hay đổi tên, bộ kiểm vẫn báo xanh vì còn ca cũ. Người dùng không thấy ngay, nhưng bằng chứng có thể che mất một ca bị mất.
  Căn cứ: Hậu quả nhẹ và gián tiếp, chỉ ảnh hưởng độ chặt của bằng chứng; sửa đòi dựng thêm thước ở tầng thước nên chi phí vượt lợi ích.
  file: `_acceptance/luot-cham-khong-xanh-gia/evals.yaml`
  severity: low
  Đề xuất: wont-fix

- **Thử lại cùng lượt vì «cây đổi» vẫn đánh rơi mục trong hợp đồng: REJECT mức nặng thành PASS mà không ai sửa (r3 · tệp đã đổi)**
  Người dùng thấy gì: Khi lượt chấm bị chấm lại chỉ vì cây tệp đổi, một lỗi nặng đã tìm ra ở lần trước có thể biến mất và lượt ra kết quả đạt. Người dùng có thể nhận một sản phẩm còn lỗi nặng mà báo cáo vẫn xanh.
  Căn cứ: Hậu quả nặng vì lỗi thật có thể lọt qua mà không ai biết, nhưng chỉ xảy ra ở tổ hợp hẹp (lần trước không bị chặn, rồi cây đổi) và người dùng không tự gỡ được; nên đăng thành việc riêng.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: high
  Đề xuất: new-contract

- **E3, E4, E10 chạy acceptance-verify.js thật nhưng không khai tệp ấy trong `paths`, nên sửa bộ chấm vẫn mang được màu xanh cũ (r3 · tệp đã đổi)**
  Người dùng thấy gì: Nếu sau này ai sửa bộ chấm rồi chấm lại theo kiểu mang kết quả cũ, vài phép kiểm của hồ sơ này có thể giữ màu xanh cũ dù vật đã đổi. Người dùng cuối không bị ảnh hưởng trực tiếp, chỉ độ tin của lưới kiểm giảm.
  Căn cứ: Hậu quả nhẹ và chỉ ảnh hưởng người bảo trì kit; tự lộ ra khi chấm không mang kết quả cũ, và sửa sau rẻ.
  file: `_acceptance/luot-cham-khong-xanh-gia/evals.yaml`
  severity: medium
  Đề xuất: known-limits

- **Hai hình của Cổng Phạm vi không vẽ lại sau khi rút gọn phạm vi, nay nói trái hợp đồng đã duyệt (r3)**
  Người dùng thấy gì: Người mở hồ sơ để quyết có thể đọc một hình mô tả hành vi cũ, đã bị rút khỏi hợp đồng, và hiểu sai việc vòng này làm.
  Căn cứ: Không mất dữ liệu hay lỗi cho người dùng cuối, chỉ gây hiểu nhầm khi đọc hồ sơ; đọc lại chữ hợp đồng là gỡ được và vẽ lại rẻ.
  file: `_acceptance/luot-cham-khong-xanh-gia/figures/mang-sang-theo-lan-cham.html`
  severity: medium
  Đề xuất: known-limits

- **Lần thử lại có mục mang sang mà bước phân loại trả thiếu: lỗi trong hợp đồng mới tìm ra, mức nặng, đã qua bác bỏ, bị xoá khỏi review-findings.md (r3 · tệp đã đổi)**
  Người dùng thấy gì: Ở một lần chấm lại, người ký có thể không thấy một lỗi nặng mới tìm ra trong bản báo cáo lỗi, dù nó vẫn nằm trong nhật ký. Họ có thể ký mà không biết lỗi ấy.
  Căn cứ: Là hồi quy do chính vòng này và che lỗi nặng khỏi người ký, nhưng chỉ khi phân loại trả thiếu ở lần chấm lại; người đọc tinh mới tìm được trong nhật ký, nên nên sửa trong một việc riêng.
  file: `plugins/feature-loop/workflows/acceptance-verify.js`
  severity: high
  Đề xuất: new-contract

- **Thử lại cùng lượt vì «cây đổi trong lượt chấm» vẫn đánh rơi mục trong hợp đồng khi lần trước không phải BLOCKED: PENDING-JUDGMENT thành PASS (r3 · tệp đã đổi)**
  Người dùng thấy gì: Sau một lần chấm đang chờ người quyết, nếu cây đổi và chấm lại, một lỗi mức vừa đã tìm ra có thể biến mất và lượt ra đạt. Người dùng có thể nhận bản còn lỗi vừa mà không được báo.
  Căn cứ: Lỗi mức vừa, tổ hợp hẹp, đã có từ trước vòng và không tệ hơn trước; ghi giới hạn kèm ngưỡng là đủ.
  file: `plugins/feature-loop/scripts/carry-plan.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên lớp, chỉ có điểm-case): ca XG-6 «nhãn cây đổi không làm rơi mục trong hợp đồng» chỉ có hàng BLOCKED + cây đổi; hàng thiếu (PENDING-JUDGMENT + cây đổi) đang ra PASS (r3 · tệp đã đổi)**
  Người dùng thấy gì: Một kiểu lỗi khi chấm lại sau thay đổi cây tệp không có phép kiểm nào canh, nên có thể quay lại mà không ai thấy.
  Căn cứ: Chỉ ảnh hưởng độ tin của lưới kiểm; người dùng không bị mất gì trực tiếp và thêm ca kiểm sau rẻ.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: high
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên ma trận toàn phần, bộ ghim chỉ đòi ≥1 ca): chay.sh vẫn xanh khi ca ma trận chính của AC biến mất (r3)**
  Người dùng thấy gì: Bộ chạy kiểm có thể báo xanh dù một phép kiểm chính đã bị mất, nên người bảo trì tin lưới hơn mức nó xứng.
  Căn cứ: Chỉ ảnh hưởng người bảo trì, không chạm người dùng cuối; lỗi lộ ra khi đọc kỹ đầu ra và sửa rẻ.
  file: `_acceptance/luot-cham-khong-xanh-gia/rang/chay.sh`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 (fixture viết tay đúng khuôn bên đọc): ghiCayDoi tự gõ dòng sổ cay-doi thay vì rút từ bên viết dongCayDoi (r3 · tệp đã đổi)**
  Người dùng thấy gì: Nếu bên ghi nhãn cây đổi đổi định dạng, bên đọc có thể mù ở kho thật mà các phép kiểm vẫn xanh, khiến mang kết quả cũ sai.
  Căn cứ: Rủi ro chỉ xuất hiện khi định dạng đổi sau này; sửa rẻ và chưa có hậu quả cho người dùng hiện tại.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên lớp, chỉ có điểm-case): «bước phân loại hỏng ở lần thử lại không làm mất mục mang sang» chỉ đo dạng hỏng trọn, bỏ dạng trả thiếu (r3 · tệp đã đổi)**
  Người dùng thấy gì: Một nhánh xử lý khi bước phân loại trả thiếu không có phép kiểm canh, nên lỗi ở đó có thể quay lại âm thầm.
  Căn cứ: Chỉ giảm độ tin của lưới kiểm; người dùng không mất gì trực tiếp, thêm ca kiểm sau rẻ.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (âm-tính-một-mình): XG-9 hàng (c) chỉ khẳng định carriedEvals rỗng, không đối chứng dương cùng fixture, không ghim lý do (r3 · tệp đã đổi)**
  Người dùng thấy gì: Phép kiểm sổ đời cũ có thể xanh vì lý do khác với lý do nó khai, nên người đọc tin nhầm nó.
  Căn cứ: Hậu quả nhẹ, chỉ làm lưới kiểm kém tin; sửa rẻ và không chạm người dùng cuối.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên lớp, chỉ có điểm-case): phép so lệnh khai cho eval test VÀ script, XG-10 chỉ đo executor test (r3 · tệp đã đổi)**
  Người dùng thấy gì: Một loại phép kiểm kiểu script có thể lại mang màu xanh của lệnh cũ mà không phép kiểm nào đỏ, nếu mã bị sửa nhầm sau này.
  Căn cứ: Chỉ là rủi ro tiềm tàng, hiện hành vi vẫn đúng; thêm một ca kiểm sau là rẻ.
  file: `tests/workflows/luot-cham-khong-xanh-gia.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
