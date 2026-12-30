---
schema_version: 1
feature: "Trong một đợt Điều phối – Thợ, danh sách việc chờ của giám sát chỉ còn việc chưa xong mà giám sát làm được: việc đã tự hết, câu đã trả lời, và câu hay nút chỉ người xử được thì không gọi giám sát dậy; còn đợt đứng thật, tức là nhiều phút liền máy tự báo nặng, có đơn nằm chờ mà không lượt nặng nào chạy, thì gọi và còn nằm đó tới khi hết"
slug: viec-cho-bao-dung
owner: Phan Le Manh
risk_tier: T2
surfaces: [cli, docs]
status: signed-off
design_doc: docs/superpowers/specs/2026-12-29-viec-cho-bao-dung-design.md
approved_by: Manh Phan
approved_at: 2026-12-29T23:53:23Z
---

# Acceptance Contract: viec-cho-bao-dung

## Context

Ô `_acceptance/viec-cho-bao-dung/opportunity.md` (Cổng Đáng `build`, chủ kho 29/12/2026, hàng `DP12`). Danh sách việc chờ là
căn cứ để gọi phiên giám sát dậy. Ở một đợt đang chạy, 81 trong 129 lần gọi là gọi thừa; ngày 01/12 cả đợt đứng 3 giờ 36
phút mà không ai được gọi (sổ của đợt ấy không còn trên máy này, nên ca đó chỉ được dựng lại theo bảng giờ đã chép, không diễn
lại được từ sổ). Vòng này chữa cả hai chiều. Căn cứ từng lựa chọn: design doc ở frontmatter và sổ quyết định.

Source input: hàng `DP12` của `docs/plans/lo-trinh-kit.json`, mã `CH1`–`CH8` của `docs/plans/pham-vi-giam-sat-va-khung-viec-2912.md`.

Thuật ngữ:
- **đợt thử**: thư mục đợt do mã của tệp ca `tests/dieu-phoi/viec-cho-bao-dung.test.mjs` dựng trong lượt: kho git tạm, dãy
  P1 và P2 là worktree thật, khoá cấp máy ở một thư mục tạm riêng.
- **nhịp**: một lần `motNhip` thật của bộ phát lịch, với số đo máy và đồng hồ do ca cấp.
- **máy báo nặng**: bộ phát lịch đang giảm tải, hoặc giữ một đơn nặng lại vì «thiếu chỗ».
- **đơn nặng**: đơn xin lượt chấm, ghim lại hay đường nền; đơn gộp không phải.
- **đường gọi**: hai chỗ gọi giám sát — dòng sổ mang `can_phan: true` (lệnh nghe sổ đọc) và lệnh `danh-thuc` (lịch 30 phút đọc).
- **việc chờ**: một mục trong danh sách mà `danh-thuc` và chẩn đoán đợt cùng đọc.

## Criteria

- AC-1: Given đợt thử mà giám sát thức lần cuối 60 phút trước, When 36 lần giảm tải dài 15 giây xảy ra rồi đều hết, Then danh sách việc chờ rỗng, không dòng sổ `giam-tai` nào mang `can_phan: true`, và `danh-thuc --json` trả `khong`; Given cùng đợt thử thêm một yêu cầu loại `khac` chưa trả lời (đối chứng), Then danh sách có đúng một việc, `danh-thuc --json` trả `nhan-giam-sat` và khoá `viec` của câu trả là đúng danh sách loại `["yeu-cau:khac"]`.
- AC-2: Given đợt thử không khai ngưỡng, P1 có đơn chấm nằm chờ và không lượt nặng nào chạy, When máy báo nặng ở mọi nhịp suốt 20 phút (vì giảm tải, vì thiếu chỗ, hay đổi từ lý do này sang lý do kia giữa chừng), Then từ mốc 20 phút, và không sớm hơn, có đúng một việc chờ loại `dot-dung` nêu lý do máy, tên dãy và loại đơn, sổ có đúng một dòng `dot-dung` mang `can_phan: true` dù thêm bao nhiêu nhịp, và việc ấy còn đó sau khi giám sát thức và sau khi bộ phát lịch nghỉ 3 phút rồi chạy lại; Given các nhịp cách nhau 3 phút vì máy chậm, Then vẫn có việc chờ, muộn nhất sau 30 phút; When máy thôi báo nặng, hoặc đơn được cấp, hoặc đơn được rút, Then việc chờ hết ở nhịp kế; Given ngưỡng khai bằng 0 hay chuỗi, Then cấu hình bị từ chối kèm tên khoá; Given đợt khai ngưỡng 10 phút, Then mốc là 10 phút.
- AC-3: Given cảnh của AC-2 kéo dài 40 phút không kèm lý do nào dưới đây (đối chứng, chạy lại cho từng ca), hoặc khoá ở (a) thuộc một đợt đã đóng, Then có đúng một việc chờ `dot-dung`; Given cùng cảnh ấy thêm một trong bảy lý do — (a) một đợt khác còn sống trên cùng máy đang giữ lượt chấm; (b) đơn duy nhất là ghim lại chưa tới lượt gộp; (c) đợt đang bàn giao; (d) đợt đang chờ đặt lại hạn mức; (e) không có đơn nào, dãy chờ chữ ký; (f) dãy P2 đang chạy một lượt nặng; (g) máy ngủ giữa hai nhịp cách nhau 40 phút — When các nhịp chạy, Then không có việc chờ `dot-dung` nào và không có dòng sổ `dot-dung` nào, ở cả bảy.
- AC-4: Given giám sát ghi một câu hỏi mang tên hồ sơ chưa ký ở Cổng Bằng chứng, When hồ sơ ấy được ký, Then câu rời bảng của chủ kho mà không cần lệnh đóng; When hồ sơ mới chỉ được duyệt phạm vi, Then câu còn; Given câu hỏi được ghi lúc hồ sơ đã ký (đối chứng), hoặc câu không mang tên hồ sơ, Then câu còn tới khi có lệnh đóng; Given hai worktree giữ hai bản hợp đồng khác nhau, Then một bản đã ký là đủ tính đã ký, cả lúc hỏi lẫn lúc đọc.
- AC-5: Given P1 gửi một yêu cầu `can-nguoi`, When giám sát chưa thức từ lúc câu tới, Then câu là một việc chờ và sổ có đúng một dòng của câu ấy mang `can_phan: true`; When giám sát đã thức mà câu chưa được trả lời, Then câu không còn là việc chờ nhưng còn trên bảng của chủ kho; `danh-thuc --json` lúc câu còn là việc chờ ghi loại `yeu-cau:can-nguoi`, khác loại của yêu cầu máy hay giám sát trả lời; When P1 chạy lệnh đóng câu của chính mình, Then câu rời cả hai, tệp ghi ra chỉ có ba khoá `ket_qua`, `boi` (mã dãy P1) và `luc`, không chứa lời nào của chủ kho; When P2 đóng câu của P1, hoặc P1 đóng một yêu cầu loại khác, Then lệnh thoát 1, mọi tệp giữ nguyên.
- AC-6: Given một PR đang chờ người bấm gộp do bộ phát lịch ghi mục, When nhịp chạy xong, Then mục hiện trong hộp quyết định của chủ kho, danh sách việc chờ không có nó và dòng sổ của nó mang `can_phan: false`; Given P2 có hộp xin quyền, hoặc phiên rảnh chờ người (đối chứng), Then mỗi thứ vẫn là một việc chờ và dòng sổ mang `can_phan: true`.
- AC-7: Given ba vòng tin quá hạn mức 2 — gửi tới giám sát, do giám sát gửi, và giữa hai dãy — When chạy `xem`, Then mỗi dòng «tin quá hạn» kèm một lệnh đóng đầy đủ đường dẫn và mã tin, dòng giữa hai dãy nêu dãy phải chạy; When chạy đúng lệnh vừa in ở phiên được nêu, chỉ thay ô nội dung, Then lệnh thoát 0, và dòng ấy rời đầu ra của `xem`.
- AC-8: Given lời hai lệnh mở và nối lại đợt, khuôn luật đợt, README của gói và câu việc của lệnh tiếp tục, When đọc chúng, Then bước mở phiên dặn dùng công cụ mở phiên của app cho đúng các dãy mang hành động `mo-chip`, kèm nguyên văn lời ghi danh; đường lùi khi app không mở được phiên có mặt và nêu số dãy còn chờ; và kế hoạch máy đọc của lệnh tiếp tục vẫn mang tên hành động `mo-chip`; không chỗ nào dặn chủ kho bấm nút từng dãy ở đường thường.
- AC-9: Given P1 xin lượt, When lệnh xin chạy xong, Then sổ có đúng một dòng `xin-luot` với dãy, loại đơn, hồ sơ và giờ xin bằng giờ trong đơn, và dòng ấy còn sau khi đơn được cấp; When lượt hỏng ở máy phụ được xếp lại, Then thêm một dòng `xin-luot` mang giờ xin gốc và dấu xếp lại; When lệnh xin bị từ chối, Then không dòng nào; và When dòng trùng tệp ở Cổng Phạm vi, hay bất kỳ dòng nào có nhãn giờ không phải mốc thời gian, được ghi vào sổ, Then `luc` của dòng là mốc thời gian thật lúc ghi.
- AC-10: Given một thư mục đợt do gói ở gốc vòng dựng và chạy (dòng giảm tải mang `can_phan: true`, dòng trùng tệp mất giờ, câu hỏi không tên hồ sơ, yêu cầu cần-người, đơn đang chờ, không khoá nào mới), When gói đang kiểm chạy một nhịp, `xem --json`, chẩn đoán và `danh-thuc` trên thư mục ấy, Then không lệnh nào lỗi, câu hỏi và yêu cầu cũ vẫn hiện trên bảng của chủ kho, đơn đang chờ còn nguyên, và các dòng giảm tải cũ không thành việc chờ; và When gói ở gốc vòng đọc lại thư mục mà gói đang kiểm vừa ghi, có khai ngưỡng đợt đứng (đường đảo), Then nhịp và `xem --json` chạy xong với mã 0, sổ không thêm sự kiện lỗi nhịp.
- AC-11: Given đợt thử có bốn việc chỉ chủ kho xử được (câu `can-nguoi` của P1 chưa trả lời, một PR chờ người bấm gộp, hộp xin quyền của P2, một câu giám sát đã ghi), và giám sát đã thức sau cả bốn, When chẩn đoán đợt chạy, Then nó có mục `viec-chu-kho` liệt đủ bốn, cũ nhất trước, câu của P1 giữ nguyên văn, số việc bằng số «cần anh» của khung đợt, và mục mang trạng thái `vang` chứ không `thieu`; When câu của P1 được đóng, Then nó rời mục; Given không có việc nào chờ chủ kho (đối chứng), Then chẩn đoán không có mục ấy; và lời lệnh nối lại đợt lấy «việc chờ anh» từ mục `viec-chu-kho`.
- AC-12: Given P1 có câu `can-nguoi` chưa đóng, When P1 đứng rảnh mà chưa ai gõ vào phiên của nó từ lúc câu tới, Then không có việc chờ mới và không dòng gọi mới; When có người gõ vào phiên P1 mà câu vẫn chưa đóng, rồi P1 đứng rảnh, Then P1 là một việc chờ loại `cho-nguoi:idle_prompt` và sổ có đúng một dòng gọi của lần rảnh ấy; When giám sát đã thức sau đó, Then việc ấy rời danh sách nhưng còn trên bảng của chủ kho; Given câu đã đóng trước khi P1 đứng rảnh (đối chứng), Then việc chờ còn cả sau khi giám sát thức; Given P1 còn thêm một câu mới chưa ai gõ trả lời, hoặc một yêu cầu máy hay giám sát trả lời, Then lần rảnh không ghi gì.

## Coverage

Quét bằng skill `morphological-scan`, preset test-matrix. Hai chân: chân sản phẩm là sổ của mười đợt từng chạy và mã hiện có;
chân ngành là cách các hệ báo động tách «báo theo biến cố» với «báo theo trạng thái».

- Trục A, nguồn sinh việc chờ: giảm tải (AC-1) | đợt đứng (AC-2, AC-3) | yêu cầu máy hay giám sát trả lời (AC-1) | yêu cầu cần
  chủ kho (AC-5, AC-12) | nút gộp (AC-6) | hộp xin quyền, phiên rảnh (AC-6) | sự kiện khác cần giám sát (không đổi, giữ bằng bộ kiểm
  sẵn có) [CE: đủ ba nguồn đọc trong `viec-cho.mjs` và mọi chỗ ghi `can_phan: true` trong gói].
- Trục B, vòng đời một việc: vừa tới | giám sát đã thức | tự hết | được đóng | đóng sai người [CE: các bước chuyển của tệp yêu
  cầu, tệp chờ người và khoá trạng thái].
- Trục C, ai xử được: giám sát | chỉ chủ kho | không ai, chờ là đúng (AC-3) [CE: hai cột «người chịu» và «lý do chờ» của ô].
- Trục D, đời thư mục đợt: mới | do gói cũ ghi | đảo về gói cũ (AC-10) [CE: đường đảo đã khai ở hàng lộ trình].
- Bề mặt đi kèm, không nhân chéo: lời báo việc chờ chủ kho khi nối lại đợt (AC-11) · câu giám sát hỏi (AC-4) · dòng tin quá hạn (AC-7) · lời hai lệnh (AC-8) · giờ trong sổ (AC-9).
- Ô bỏ: đợt đứng vì đường nền của đợt khác — máy không có dấu nào để đọc (Out of scope).

## Đường đo

- Thước: không quá 1 trong 10 lần lịch gọi chỉ vì giảm tải hay vì một câu chỉ chủ kho trả lời được (CHẾT: quá 1 trong 4), trên 30
  lần gọi hoặc 14 ngày ở đợt đầu · số từ: khoá `viec` trong câu trả của `danh-thuc --json`, nằm trong bản ghi của lịch 30 phút;
  tử số là lần có mọi mục đều là `yeu-cau:can-nguoi` hay `su-kien:giam-tai` · bảo đảm bởi: AC-1, AC-5.
- Thước: đợt đứng thật thì giám sát được gọi trong 30 phút sau khi quá ngưỡng, không gặp thì ghi «chưa gặp» · số từ: giờ dòng
  `dot-dung` trong sổ so với lần thức kế của giám sát · bảo đảm bởi: AC-2, AC-3.
- Thước: không lần nào đợt đứng mà chủ kho thấy trước · số từ: lời chủ kho trong báo cáo đợt, đối chiếu dòng `xin-luot` và `cap`
  để biết đơn đã chờ bao lâu · bảo đảm bởi: AC-9.

## Out of scope

- Không có đồng hồ trần kiểu «N phút không ai làm gì thì gọi»: nó gọi 26 lần cho một lần đứng thật.
- Không đổi cách máy đo tải và tự giảm tải; chỉ đổi việc ấy có gọi giám sát hay không.
- Không cho giám sát thêm quyền nào khi đợt đứng.
- Lần lấy nhánh chính hỏng rồi tự thông, và khoá được thu hồi, vẫn gọi như hôm nay (14 trong 129 lần).
- Câu hỏi không thuộc hồ sơ nào vẫn đóng bằng lệnh.
- Đợt đứng vì đường nền của một đợt khác trên cùng máy: luật không thấy, có thể gọi oan.
- Giờ gộp, việc kế và lý do máy trống của cả đợt là hàng kế; vòng này chỉ để lại danh sách việc chờ và giờ xin ở khuôn máy đọc.

## Notes

- **CH2 là CỘNG**, chủ kho phê ở Cổng Phạm vi 29/12/2026 bằng câu «duyệt cả gói» (ADR 0018). Người hưởng: chủ kho và giám sát của đợt. Trace: nguyên
  tố 3, người chỉ xuất hiện ở nơi có quyết định thật.
- **Điều phải biết khi phê CH2:** nó là lưới. Bốn lần gọi trên sổ cũ đều có trước cách đo tải mới; 22 ngày gần nhất không có quãng
  đứng nào từ 10 phút. Ca 01/12 chỉ chắc được bắt nếu đơn đã nằm chờ ít nhất 20 phút, mà giờ ấy sổ cũ không ghi.
- **Mở rộng phạm vi 30/12/2026:** lượt chấm 1 tìm ra hai lỗi do chính vòng này gây ra; chủ kho chọn «sửa ngay», thành AC-11 và
  AC-12. Giới hạn: giám sát chỉ được gọi một lần cho mỗi lần rảnh ở AC-12, vì máy không phân biệt được lời chủ kho với tin của phiên khác.
- **Đường đảo:** quay lại bản gói trước. Không dữ liệu đổi dạng; đợt nào đã đặt ngưỡng riêng thì gỡ khoá ấy.
- **Kho không chạy đợt:** không đổi gì.
- **Bài kiểm cũ đổi có chủ đích**, vì chúng giữ đúng hành vi vòng này sửa: `SK-02` và ca giảm tải của `loi/phat-lich` (dòng giảm
  tải đang mang `can_phan: true`), `VG-8` (nhãn đè giờ), `CD-7` và `TC1-06` (so từng byte với gói cũ: thêm phép bỏ đúng khoá
  mới), ca giữ chữ «mở chip» ở `sua-truoc-dot-thu` và `tiep-tuc`. Sửa bài nào thì nêu tên ở mô tả PR.
- **Dự báo năm dòng số:** thời gian làm-xong tới gộp = · lượt gọi người mỗi vòng ↓ · vòng bị hạ tầng kit đốt lượt = · token máy
  mỗi vòng ↓ (giám sát thức ít hơn) · phút máy mỗi lượt chấm =. Điều kiện tin cậy: đường phán quyết của lượt chấm không đổi thành phần.
- Ngoài-2 (máy định tuyến 2026-12-29, đề xuất S4 known-limits): Ở nơi không có đủ lịch sử để so với bản cũ, phép đo vẫn có thể báo đạt dù một số bài kiểm không hề chạy. — `_acceptance/viec-cho-bao-dung/rang/bo-dieu-phoi.sh`
- Ngoài-4 (máy định tuyến 2026-12-29, đề xuất S4 known-limits): Hiện chưa có bài kiểm riêng cho trường hợp máy hết nặng trong khi đơn vẫn chờ. Nếu sau này ai làm hỏng chỗ đó, giám sát có thể bị gọi oan mà bộ kiểm không báo rõ. — `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
- Ngoài-5 (máy định tuyến 2026-12-29, đề xuất S4 known-limits): Bài kiểm bị bỏ qua vẫn được tính là đạt trong con số tổng, nên báo cáo có thể trông đầy đủ hơn thực tế. — `_acceptance/viec-cho-bao-dung/rang/bo-dieu-phoi.sh`
- Ngoài-6 (máy định tuyến 2026-12-29, đề xuất S4 known-limits): Nếu một vài bài kiểm cũ bị xoá, phép đo tổng số vẫn có thể báo đạt vì bài mới bù vào. — `_acceptance/viec-cho-bao-dung/rang/bo-dieu-phoi.sh`
- Ngoài-7 (máy định tuyến 2026-12-29, đề xuất S4 known-limits): Bài kiểm chưa phát hiện được nếu bản mới lỡ đổi giờ xin hay thông tin khác của đơn đang chờ, việc có thể làm lệch thứ tự cấp lượt. — `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
- Ngoài-8 (máy định tuyến 2026-12-29, đề xuất S4 known-limits): Bài kiểm chưa phân biệt được lệnh đóng câu bị từ chối đúng lý do với bị hỏng vì lý do khác. — `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
- Ngoài-1 (máy định tuyến 2026-12-30, đề xuất S4 known-limits): Chưa có bài kiểm thật sự giữ quy tắc: khi một dãy còn chờ máy hay giám sát trả lời thì lúc nó đứng rảnh không gọi thêm. Nếu sau này ai làm hỏng quy tắc này, giám sát có thể bị gọi thừa mà bộ kiểm vẫn báo đạt. — `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
- Ngoài-2 (máy định tuyến 2026-12-30, đề xuất S4 known-limits): Bài kiểm chưa phát hiện được nếu bản mới lỡ đổi giờ xin hay thông tin khác của đơn đang chờ, việc có thể làm lệch thứ tự cấp lượt. — `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
- Ngoài-3 (máy định tuyến 2026-12-30, đề xuất S4 known-limits): Danh sách việc chờ anh hiện vẫn gồm cả lời báo máy cần người xem, nhưng chưa bài kiểm nào giữ điều đó. Nếu sau này chỗ ấy hỏng, khi nối lại đợt anh có thể không được nhắc về lời báo máy mà không ai hay. — `plugins/dispatch/scripts/viec-cho.mjs`
- Ngoài-4 (máy định tuyến 2026-12-30, đề xuất S4 known-limits): Khi một dãy đang chờ máy hay giám sát trả lời mà anh gõ vào phiên của nó, việc không gọi oan giám sát chưa được bài kiểm nào giữ chắc. Nếu sau này chỗ ấy hỏng, giám sát có thể bị gọi thừa mà bộ kiểm vẫn báo đạt. — `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
- Ngoài-5 (máy định tuyến 2026-12-30, đề xuất S4 known-limits): Bài kiểm chưa thật sự xác nhận rằng sau khi giám sát đã thức, việc đang chờ anh vẫn còn trên bảng của anh. Nếu sau này việc ấy bị rơi khỏi bảng, bộ kiểm vẫn báo đạt và anh có thể không biết có phiên đang chờ mình. — `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
- Ngoài-6 (máy định tuyến 2026-12-30, đề xuất S4 known-limits): Lời báo máy cần người xem trong danh sách việc chờ anh chưa có bài kiểm nào giữ. Nếu nó hỏng, lời nhắc khi nối lại đợt sẽ thiếu mục này mà bộ kiểm không báo. — `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`
- Known limits — chọn ở Cổng Bằng chứng 2026-12-30:
  - Ngoài-7: đã sửa ở lượt chấm 2 (AC-11), ghi để đóng mục; lời báo khi nối lại đợt liệt đủ việc chờ chủ kho.
  - Ngoài-9: đã sửa ở lượt chấm 2 (AC-12), ghi để đóng mục; giới hạn còn lại là giám sát chỉ được gọi một lần cho mỗi lần rảnh.
