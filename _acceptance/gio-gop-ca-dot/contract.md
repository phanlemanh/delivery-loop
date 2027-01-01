---
schema_version: 1
feature: "Chủ kho hỏi giám sát «tiến độ» một câu là đủ để lập kế hoạch: mọi việc chưa gộp đều có tên; việc đang chạy thì giám sát ước gộp khoảng lúc nào và muộn là lúc nào; việc đang đứng thì chờ điều gì, ai gỡ được, từ lúc nào; việc nào chạy kế; vì sao máy trống; việc đứng chưa ai khai lý do thì nói đúng như thế"
slug: gio-gop-ca-dot
owner: phanlemanh@gmail.com
risk_tier: T2
surfaces: [cli, docs]
status: signed-off
design_doc: docs/superpowers/specs/2027-01-01-gio-gop-ca-dot-design.md
approved_by: Manh Phan
approved_at: 2027-01-01T07:54:05Z
---

# Acceptance Contract: gio-gop-ca-dot

## Context

Ô `_acceptance/gio-gop-ca-dot/opportunity.md` (Cổng Đáng `build`, bản nhỏ, chủ kho 31/12/2026, hàng `DP15`). Chủ kho hỏi «tiến
độ» chừng bốn lần mỗi ngày để lập kế hoạch. Mẫu trả lời viết tay đã thử hai ngày và giữ được trong cả 11 câu, nhưng nó chỉ nằm
trong lời ghi của một phiên giám sát, và hai câu thiếu hẳn một việc của máy kia. Vòng này đưa mẫu vào gói: máy giữ phần sự
thật, giám sát giữ phần phán đoán. Căn cứ từng lựa chọn: bản thiết kế ở frontmatter và sổ quyết định.

Source input: hàng `DP15` của `docs/plans/lo-trinh-kit.json`, mã `GG2`, `GG3`, `GG4`, `GG5`, `GG7`, `GG8` của
`docs/plans/pham-vi-giam-sat-va-khung-viec-2912.md`.

Thuật ngữ:
- **đợt thử**: thư mục đợt do mã của tệp ca `tests/dieu-phoi/gio-gop-ca-dot.test.mjs` dựng trong lượt bằng lệnh mở đợt thật: kho
  git tạm có origin trần, mỗi dãy một worktree thật, GitHub giả chỉ trả danh sách nhánh của PR đang mở.
- **khối «tiến độ»**: đầu ra của lệnh `tien-do`. **Điền**: chạy lệnh ấy với `--dien -`, phần giám sát ước đi trong heredoc.
- **việc chưa gộp**: hàng trong sổ của đợt chưa gộp và không bị quyết bỏ, hoặc hồ sơ có hợp đồng trên nhánh của một PR đang mở mà
  chưa thông trên nhánh chính. **Việc ngoài sổ**: loại thứ hai, không do dãy nào của đợt làm.
- **đang chạy**: dãy giữ khoá cho đúng việc ấy; hoặc dãy đang làm việc ấy có nhịp sống mới hơn 10 phút và hồ sơ không chờ duyệt, chờ
  ký. Dãy kẹt ở hộp xin quyền thì luôn là đứng. Việc ngoài sổ: nhánh có bản ghi trong bốn giờ trước lần tải cuối và hồ sơ chưa chờ
  ký. **Đang đứng**: còn lại.

## Criteria

- AC-1: Given đợt thử có một việc đang giữ lượt chấm, một việc mà dãy vừa có nhịp sống, hai việc đang đứng và một việc đã gộp, When chạy `tien-do`, Then mỗi việc chưa gộp có đúng một dòng, việc đã gộp không có dòng nào, số ở dòng đầu bằng số dòng việc, hai việc đang chạy ghi «chưa ước» và không dòng nào mang giờ gộp; When giám sát điền giờ cho hai việc đang chạy và số giờ còn lại cho một việc đang đứng, Then dòng đang chạy mang đúng hai mốc «gộp khoảng …, muộn là …» đã điền, dòng đang đứng mang điều đang chờ kèm «xong còn khoảng …, muộn là …»; When giám sát điền giờ gộp cho việc đang đứng, điền số giờ còn lại cho việc đang chạy, thiếu mốc muộn, hoặc nêu một việc không có trong danh sách, Then lệnh thoát 2, nêu tên việc, không in khối và sổ không thêm dòng nào.
- AC-2: Given đợt thử có mười hai việc đang đứng, mỗi việc vì một nguồn đã được ghi — đợi việc khác gộp; ô chưa có chữ dựng; dãy còn việc trước đang dở; dãy đang nghỉ; hồ sơ chờ duyệt phạm vi; hồ sơ chờ ký; câu giám sát hỏi mang tên hồ sơ; câu cần-người của dãy; hộp xin quyền; nút gộp chờ người bấm; đơn xin lượt; đơn gộp — When chạy `tien-do`, Then dòng của từng việc nêu đúng điều đang chờ, đúng người hay việc gỡ được, và giờ bắt đầu chờ bằng giờ của dòng đã ghi điều ấy, không có giờ thì ghi «không rõ từ lúc nào»; Given một việc mà phiên chỉ đứng rảnh, không nguồn nào khác (đối chứng), Then dòng ghi «chưa rõ vì sao» kèm giờ nhịp sống cuối; Given một việc có hai nguồn cùng lúc, Then dòng nêu cả hai; Given dãy giữ khoá mà kẹt ở hộp xin quyền, hoặc vừa có nhịp mà hồ sơ chờ ký, Then dòng là đang đứng; Given việc đang chạy mà còn một điều chờ chủ kho, Then dòng đang chạy nêu cả điều ấy.
- AC-3: Given một việc đang đứng mà giám sát khai chờ hai điều, một điều máy tự biết lúc xong và một câu bằng chữ kèm người gỡ, When chưa điều nào xong, Then dòng nêu cả hai; When điều máy tự biết đã xong, lần lượt với từng loại việc kia đã gộp, hồ sơ kia đã ký, hồ sơ kia đã duyệt phạm vi, Then dòng chỉ còn nêu câu bằng chữ (đối chứng); When câu ấy cũng được đóng bằng lệnh, Then dòng ghi «đã xong từ <giờ điều cuối xong>, chưa chạy»; When việc chạy lại, Then dòng là dòng đang chạy; Given hàng chưa bắt đầu mà mọi việc nó đợi đã gộp và dãy đang rảnh, Then dòng cũng ghi «đã xong từ …, chưa chạy»; When khai cho một việc không có trong danh sách, câu rỗng, thiếu người gỡ, hay đóng một mã không mở, Then lệnh thoát 2, nêu chỗ sai, và sổ giữ nguyên từng byte.
- AC-4: Given đợt thử có hai việc đứng «chưa rõ vì sao», một việc đứng đã khai và một việc đang chạy, When giám sát thức (`tiep-tuc --nhe`) hoặc nhận vai (`tiep-tuc`), Then kết quả liệt đúng hai việc ấy, mỗi việc kèm giờ bắt đầu đứng và lệnh khai điền sẵn tên việc; When chạy đúng một lệnh trong đó, chỉ thay ô câu và ô người gỡ, rồi giám sát thức lại, Then chỉ còn một việc; When việc nào cũng đã có điều đang chờ (đối chứng), Then kết quả bỏ hẳn khoá ấy; và ở mọi lần chạy trên, danh sách việc chờ cùng câu trả của `danh-thuc --json` giống hệt trước và sau, sổ không thêm dòng nào mang `can_phan: true`.
- AC-5: Given năm PR đang mở — một PR mang một hồ sơ chưa xong mà không có trong sổ, một PR mang hai hồ sơ như thế, một PR khác cùng mang một trong các hồ sơ ấy, một PR chỉ có tài liệu, một PR chạm hồ sơ đã thông trên nhánh chính — When chạy `tien-do`, Then khối có đúng ba dòng ngoài sổ, mỗi dòng kèm giờ bộ phát lịch tải bản mới thành công lần cuối, hồ sơ đã thông và PR tài liệu không có dòng (đối chứng); When hồ sơ của một dòng được gộp vào nhánh chính bằng PR khác rồi tải về, Then dòng ấy hết; Given một hàng có trong sổ mà hồ sơ nằm trên nhánh PR của nơi khác, Then việc ấy vẫn một dòng, theo nhánh kia; Given hồ sơ ngoài sổ đã chấm xong, hoặc nhánh không có bản ghi nào trong bốn giờ trước lần tải, Then dòng là đang đứng; When GitHub không trả lời, hoặc một nhánh chưa được tải về, Then khối vẫn in phần đọc được, kèm một dòng nói danh sách có thể thiếu và vì sao.
- AC-6: Given khuôn luật đợt, lời lệnh mở đợt và lời lệnh nối lại đợt, When rút đoạn dặn về «tiến độ» từ cả ba, Then ba đoạn giống nhau từng chữ; When một phiên vừa nhận vai giám sát chạy đúng các lệnh trong đoạn ấy trên đợt thử, Then nó nhận cùng một khối như phiên giám sát cũ, và khối có dòng «Việc kế» và dòng «Máy»: chưa điền thì ghi «chưa ghi», máy trống thì ghi «trống, chưa ghi vì sao», có lượt nặng đang chạy thì nêu việc ấy; điền rồi thì in nguyên văn câu đã điền; When in khối có điền, Then sổ thêm đúng một dòng đếm số việc, số đang đứng, số chưa rõ vì sao, số chưa ước, khớp với khối vừa in; When in không điền, Then sổ giữ nguyên từng byte.
- AC-7: Given một thư mục đợt do gói ở gốc vòng mở và chạy, When gói đang kiểm chạy `xem`, `xem --json`, khung đợt, chẩn đoán, `danh-thuc --json` và `tiep-tuc --nhe` trên đó, Then đầu ra giống từng byte đầu ra của gói ở gốc vòng trên cùng thư mục và cùng giờ, `tien-do` và `cho` in một dòng nói đợt này chưa có khối, thoát 0, không ghi gì; Given kho không có đợt nào, Then `tien-do` và `cho` thoát 1 kèm câu nói không có đợt đang chạy, các lệnh còn lại như ở gốc vòng; và When gói ở gốc vòng chạy một nhịp và `xem --json` trên thư mục gói đang kiểm vừa ghi, có dòng khai, dòng đếm và giờ tải (đường đảo), Then mã thoát 0, không sự kiện lỗi nhịp; Given một đợt do gói đang kiểm mở, When khai rồi đóng một điều đang chờ và in khối có điền, Then `xem`, `xem --json`, khung, bảng và chẩn đoán giống từng byte trước và sau.

## Coverage

Quét bằng skill `morphological-scan`, preset test-matrix. Chân sản phẩm: mã của gói Điều phối, sổ một đợt thật, 14 lý do chờ đã
chép ở bản phạm vi. Chân ngành: cách bảng Kanban đánh dấu việc bị chặn (lý do, từ ngày nào, ai gỡ) [NGÀNH: blocker ticket của Kanban Method].

- Trục A, việc đến từ đâu: hàng trong sổ | hàng trong sổ nhưng nơi khác làm | hồ sơ ngoài sổ | không phải việc (PR tài liệu, hồ sơ đã
  thông, hàng bị quyết bỏ) — AC-1, AC-5 [CE: đủ các hình PR đang mở gặp trên một đợt thật sáng 01/01].
- Trục B, trạng thái: đang chạy vì khoá | đang chạy vì nhịp | đứng, biết lý do | đứng, mọi lý do đã xong | đứng, chưa rõ — AC-1, AC-2,
  AC-3 [CE: hình rẽ nhánh trong bản thiết kế, mỗi lá một ca].
- Trục C, lý do đến từ đâu: mười hai nguồn đã ghi | khai tay bốn dạng — AC-2, AC-3 [CE: mọi chỗ gói ghi một điều đang chờ; 14 lý do đã chép xếp đủ vào đây].
- Trục D, đời của đợt: mới | do gói cũ mở | đảo về gói cũ | không có đợt — AC-7 [CE: đường đảo của hàng lộ trình].
- Đi kèm, không nhân chéo: máy nhắc việc chưa khai (AC-4) · hai dòng giám sát viết và dòng đếm (AC-6) · GitHub không trả lời (AC-5).
- Ô bỏ: việc ở máy kia chưa mở PR (không có gì để đọc); phiên ngoài đợt trên cùng máy chưa mở PR (mục chờ GS-C7).

## Đường đo

- Thước: ít nhất 9 trong 10 việc đang đứng nêu được điều đang chờ (CHẾT: quá 1 trong 3 «chưa rõ vì sao»), đếm trên 20 việc gộp hoặc 14
  ngày ở đợt đầu · số từ: dòng đếm `tien-do` trong sổ của đợt, cộng dồn số chưa rõ trên số đang đứng · bảo đảm bởi: AC-6.
- Thước: mọi câu trả lời «tiến độ» có tên mọi việc chưa gộp, và mọi việc đang chạy có khoảng giờ (CHẾT: từ hai câu thiếu hẳn một
  việc). Việc đang đứng thì thước trên lo: ô đòi cả mười việc đều nêu điều đang chờ ở câu này, trái với «9 trong 10» của chính nó,
  nên tách ra, chủ kho chốt ở cổng này · số từ: số chưa ước và số việc ở dòng đếm; việc thiếu hẳn thì đối chiếu tay với danh sách PR của giờ ấy; câu trả lời không qua
  lệnh đếm bằng số câu hỏi trong phiên trừ số dòng đếm · bảo đảm bởi: AC-1, AC-5, AC-6.
- Thước: mỗi ngày chủ kho hỏi mấy lần, nền 4,5, đếm kèm, không làm ngưỡng · số từ: đã có sẵn: bản ghi của phiên giám sát.

## Out of scope

- Máy không đoán giờ gộp và không nói máy còn chỗ hay không (mục chờ GS-C9).
- Không đề xuất nước đi, không đổi thứ tự, không báo mốc sắp trễ (mục chờ GS-C3).
- Không mặt nhìn mới: bảng, khung, dải và lệnh xem đợt giữ nguyên.
- Không thêm lần gọi giám sát hay chủ kho nào.
- Không đọc sổ của máy kia; việc ở đó chỉ thấy khi có PR và tới lần tải cuối (mục chờ GS-C6).
- Không giữ giờ giám sát ước, nên sổ không nói được mốc muộn đúng mấy lần; muốn biết thì đếm tay như lúc thử.
- Không có khoá tắt, khác với lời trong ô: bản nhỏ không đổi bảng; đường đảo là bản gói trước. Chủ kho quyết ở cổng này.

## Notes

- **Phần CỘNG chờ chủ kho phê đích danh (ADR 0018):** `GG2`, `GG3`, `GG4`, `GG5`, và phần máy thêm để `GG7` đo được: lệnh in sẵn khối cùng dòng đếm
  trong sổ. Người hưởng: chủ kho và giám sát của đợt. Trace: nguyên tố 3, người quyết trên điều đọc được trong một phút.
- **Vòng kit sửa kit:** chủ kho gọi tên bằng chữ dựng tối 31/12. Mỗi khoảng giữa hai mốc được một kho nhận chỉ có một suất; hàng
  trước dùng suất của nó và đã vào mốc 3.12.0.
- **Đường đảo:** quay về bản gói trước. Không dữ liệu đổi dạng; dòng khai và dòng đếm nằm lại trong sổ, bản trước bỏ qua.
- **Cân trên mọi kho:** kho không chạy đợt và đợt mở bằng bản trước không đổi gì; đợt mới tốn một lần hỏi GitHub mỗi lần giám sát thức.
- **Giới hạn đã biết:** dãy chạy một bước dài hơn 10 phút mà không giữ khoá, không gọi công cụ nào thì bị coi là đứng. Việc ngoài
  sổ chạy hơn bốn giờ không ghi bản nào cũng vậy; vừa dừng thì còn hiện là đang chạy tới bốn giờ. Máy không
  bắt được giám sát trả lời bằng lời thay vì chạy lệnh. Điều khai bằng chữ mà quên đóng thì còn trên dòng, kèm giờ bắt đầu.
- **Dự báo năm dòng số:** thời gian làm-xong tới gộp = · lượt gọi người mỗi vòng ↓ (ít câu hỏi tiếp) · vòng bị hạ tầng kit đốt lượt = · token
  máy mỗi vòng ↑ nhẹ (giám sát chạy thêm lệnh khai) · phút máy mỗi lượt chấm =. Điều kiện tin cậy: đường phán quyết của lượt chấm
  không đổi thành phần.
- Known limits — chọn ở Cổng Bằng chứng 2027-01-01:
  - Trong hợp đồng, AC-3: việc đợi một hồ sơ hạng T1 đã gộp thì dòng mất giờ xong hoặc mang giờ của việc khác; lời khai chờ hồ sơ ấy không tự hết, nên che lý do của lần dừng sau.
  - Trong hợp đồng, AC-3: khai chờ duyệt hay ký một hồ sơ từng duyệt, bị rút rồi duyệt lại thì dòng ghi «chưa rõ vì sao» thay vì «đã xong từ …, chưa chạy».
  - Ngoài-1: chưa có bài kiểm cho đường nhận việc chỉ có mã trong lộ trình; hỏng thì giờ xong mất hoặc lấy của việc khác.
  - Ngoài-2: chưa có bài kiểm cho ca đóng ngược thứ tự khai; hỏng thì «đã xong từ» có thể ghi giờ sớm hơn thực tế.
  - Ngoài-3: phép đếm trọn bộ vẫn xanh khi tới 8 bài kiểm cũ bị xoá, vì bài mới của vòng được đếm chung.
  - Ngoài-4: gõ lệnh in có điền mà thiếu phần điền thì vẫn ra khối chưa điền và bị đếm là một lần trả lời.
  - Ngoài-5: mốc số bài kiểm không bắt được khi tới 8 bài cũ biến mất (cùng gốc với Ngoài-3).
  - Ngoài-6: chưa có bài kiểm giữ cho hàng đã quyết bỏ không hiện lại trong danh sách chưa gộp.
  - Ngoài-7: giờ bắt đầu chờ của việc đợi việc khác gộp chưa có bài kiểm giữ; mất thì khối ghi «không rõ từ lúc nào».
  - Ngoài-8: chưa có bài kiểm giữ cho hồ sơ hạng T1 khỏi bị báo là đang chờ duyệt phạm vi.
  - Ngoài-9: ba lệnh khai trong đoạn dặn giám sát mới được so chữ, chưa được chạy thử tự động.
  - Ngoài-10: bài kiểm bị bỏ qua vẫn được đếm là xanh trong phép đếm trọn bộ.
