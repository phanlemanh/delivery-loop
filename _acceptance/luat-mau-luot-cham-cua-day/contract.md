---
schema_version: 1
feature: Luật mẫu của gói Điều phối dặn dãy và giám sát cách đi quanh một lượt chấm — chạy thử trước khi xin khoá, sau một lượt đạt thì mục ngoài hợp đồng lên thẻ trước, giám sát không đổi giới hạn thành việc — và sách vòng nói khớp với nó
slug: luat-mau-luot-cham-cua-day
owner: phanlemanh@gmail.com
risk_tier: T2
surfaces: [cli, docs]
status: machine-cleared
design_doc: _acceptance/luat-mau-luot-cham-cua-day/design.md
approved_by: Phan Le Manh
approved_at: 2026-12-21T03:18:28Z
---

# Acceptance Contract: luat-mau-luot-cham-cua-day

## Context

Gốc: ô `_acceptance/luat-mau-luot-cham-cua-day/opportunity.md` (Cổng Đáng `build`, chủ kho 21/12 — «Đưa vào luật mẫu»).
Ca thật: `onehub-inventory/_acceptance/nhan-can-va-doi-nguoi-giu/` (hàng 18d, mười hai lượt chấm trong hai ngày). Thiết
kế, nguyên văn chữ vào khuôn và căn cứ từng lựa chọn: design doc ở frontmatter.

Vòng sửa hai tệp chữ của kit — khuôn luật đợt `plugins/dispatch/scripts/mau/LUAT.md` và một gạch đầu dòng của sách vòng
`plugins/feature-loop/skills/feature-loop/SKILL.md` — và thêm bộ đo. Không lệnh, hook, workflow hay khoá cấu hình nào
đổi hành vi.

«Bản luật đợt» = văn bản lõi của gói phát ra khi ghép khuôn với luật riêng của một đợt (`ghepLuat`). «Sách vòng» = tệp
`SKILL.md` của gói feature-loop. «Chạy thử» = dãy tự chạy lệnh của một eval trước khi xin khoá `s4`.

## Criteria

- **AC-1:** Given khuôn luật của gói và một luật riêng bất kỳ, When lõi của gói ghép bản luật đợt, Then bản luật có
  đúng một mục «Lượt chấm của dãy», đứng trước mục «Mời người ở cuối lượt»; trong mục có đúng một khối
  `LUAT-LUOT-CHAM` mang đúng ba điều đánh số 1, 2, 3, mỗi điều mở bằng một tên in đậm; và khối nói ra rằng các điều là
  lời dặn, kèm tên số đếm (`round-tally`, `run-log.jsonl`), và nói rõ ai bỏ được điều nào: điều 1 thì luật riêng của
  đợt bỏ được, điều 2 và điều 3 chỉ lời chủ kho đổi được.
- **AC-2:** Given khuôn luật và sách vòng của cùng một bản kit, When so khối `CHAY-THU-KHONG-CHAM` ở hai tệp, Then
  khối có đúng một lần ở khuôn luật, nằm trong điều 1; có đúng một lần ở sách vòng, nằm trong khối `TRONG-DOT`, ở gạch
  đầu dòng về lượt `s4`; hai thân giống nhau sau khi gộp khoảng trắng; và gạch đầu dòng ấy của sách vòng nói câu
  «KHÔNG tự chạy evals» không cấm chạy thử.
- **AC-3:** Given điều 1 của khối và mã của kit, When so tên điều 1 nêu với mã, Then tập loại eval điều 1 bảo chạy thử
  bằng đúng tập loại eval làn máy của kit chạy; mỗi loại điều 1 bảo không chạy thử là một loại bộ đọc `evals.yaml` của
  kit nhận và không thuộc tập làn máy; và tên lời chặn điều 1 nêu là tên bộ chặn của gói tự xưng trong lời chặn nó in
  khi chặn một lệnh giữ khoá `s4` ngoài lượt.
- **AC-4:** Given điều 2 và điều 3 của khối, When so mỗi câu trả lời định tuyến nêu trong «…» với thẻ Cổng Bằng chứng,
  Then «ghi Known limits» và «mở hợp đồng mới» bằng đúng chữ người của nguồn một chỗ các đề xuất ngoài hợp đồng, và «nâng
  phạm vi sửa ngay» có trong dòng thẻ dạy người trả lời; khối không nêu câu trả lời định tuyến nào khác ba câu ấy; và
  trong điều 2, câu được nói là sinh lượt chấm mới là «nâng phạm vi sửa ngay», hai câu được nói là không sinh lượt là
  hai câu còn lại.
- **AC-5:** Given khối `LUAT-LUOT-CHAM`, When soát mọi định danh viết trong dấu backtick của khối, Then mỗi định danh
  có mặt trong cây `plugins/` của kit ở commit gốc vòng (trước khi vòng thêm chữ nào) — khuôn không mang định danh của
  riêng một kho, và không định danh nào tự chứng bằng bản chép của chính vòng.
- **AC-6:** Given cây sau khi sửa, When chạy các bộ ca đang đọc khuôn luật — trọn `tests/dieu-phoi/**/*.test.mjs`,
  `tests/scripts/moi-cong-khong-qua-nut.test.mjs`, `tests/scripts/cua-tin-hieu-giua-chien-dich.test.mjs` — Then mọi ca
  đạt, không ca nào đỏ, và số ca bị bỏ qua không lớn hơn số ở commit gốc vòng.
- **AC-7:** Given một kho có hồ sơ mang `run-log.jsonl`, `decisions.jsonl` và `evals.yaml`, When chạy lệnh đếm của hồ sơ
  với `--root <kho>`, Then lệnh in một dòng JSON gồm: số hồ sơ, số lượt chấm, số lượt chạy sau một lượt đã đạt, trong đó
  số lượt không có dòng sổ Cổng Bằng chứng nằm giữa; số lượt 1 được xét (mười lượt 1 sớm nhất theo giờ), trong đó số
  lượt có eval `test`/`script` không khai `long_running` đỏ, số lượt chỉ đỏ ở eval khai `long_running` in ở ô riêng, và
  `du_mau` là `false` khi chưa đủ mười lượt 1; cờ `--tu <ngày>` chỉ tính hồ sơ có lượt chấm đầu từ ngày ấy, cờ `--ho-so
  <slug,slug>` chỉ tính các hồ sơ được nêu; dòng `round-tally` sai khuôn được đếm ở `dong_hong` và lệnh thoát 2 mà vẫn in
  số của dòng lành; kho không có hồ sơ nào thì mọi số là 0, `du_mau` là `false`, và lệnh thoát 0.
- **AC-8:** (judgment) Given chỉ tệp khuôn luật, When một phiên thợ và một phiên giám sát chưa từng thấy ca gốc đọc mục
  «Lượt chấm của dãy», Then mỗi điều nói được ai làm gì, khi nào, và điều gì không làm; không điều nào giao cho giám sát
  một việc mà mục «Quyền của giám sát» của chính tệp xếp vào vùng cấm; và mục không mang tên kho, tên đợt, tên hàng hay
  tên máy của một kho cụ thể.

## Coverage

Bỏ quét không gian tiêu chí — dòng `descope` «bỏ coverage-scan» trong sổ: ba điều và chữ của chúng đã chốt ở hạt giống
và design doc, không phải bài toán liệt kê cho đủ.

## Đường đo

- Ngưỡng «trong mười lượt 1 đầu tiên của các đợt mở bằng khuôn mới, dưới ba lượt có eval máy đỏ» — số từ: lệnh đếm của
  hồ sơ (`rang/dem-luot-sau-dat.mjs --root <kho> --tu <ngày kho cài mốc> --ho-so <các hàng của đợt>`), ô «lượt 1 có eval
  máy đỏ» trên mười lượt 1 sớm nhất; `du_mau: false` thì chưa đọc · AC-7 bảo đảm lệnh đếm đúng. Ai chạy, khi nào: phiên
  cắt mốc phát hành kế, trên mỗi kho đã cài mốc mang vòng này, ghi số vào hồ sơ mốc; hạn đọc đầu 31/01/2027.
- Ngưỡng «dưới năm lượt chạy sau một lượt đã đạt mà không có dòng sổ Cổng Bằng chứng ở giữa» — số từ: cùng lệnh, cùng
  cờ, ô «không có dòng sổ ở giữa», đọc trong cùng cửa sổ (từ ngày cài mốc tới mốc phát hành kế) · AC-7. Giới hạn khai:
  `run-log.jsonl` không mang dấu đợt nên danh sách hàng do người chạy đưa; ô này gộp cả lượt chạy lại vì bằng chứng cũ,
  nên là trần trên — chạm ngưỡng thì đọc từng lượt trước khi kết luận.
- «Lượt gọi người mỗi vòng» — số từ: hồ sơ mốc phát hành kế (luật (c) dòng 2); vòng này không thêm cổng nào · không AC.

## Out of scope

- Mọi hành vi máy: `s4-args.mjs`, `acceptance-verify.js`, các hook, lõi đợt, thẻ — không sửa, không thêm khoá, không
  thêm cờ. Bước máy chạy thử trong lượt chấm ở lại hạt giống 15/12.
- Điều 4 «chỉ trình lại Cổng Phạm vi khi nghĩa đổi» — theo khuyến nghị của Hỏi-2: ghi hạt giống, không vào khuôn.
- Răng chặn lượt chấm mới sau một lượt đạt — thay đổi CỘNG, chỉ mở khi ngưỡng chạm.
- Câu «KHÔNG tự chạy evals trong main loop» ở cuối S3 của sách vòng — giữ nguyên chữ; vòng chạy ngoài đợt không đổi gì.
- Bản luật của đợt đang chạy và luật riêng của các kho — giữ nguyên; chỉ đợt mở sau mốc nhận khuôn mới.
- Đổi số phiên bản, đầu mục `CHANGELOG.md`, ghim lại hồ sơ cũ — việc của mốc phát hành.
- Sửa bốn lỗi lượt chấm của issue 156.

## Notes

- **CỘNG, chờ duyệt đích danh (Hỏi-1).** Ba điều là thêm vào khuôn giao đi. Hợp đồng soạn theo khuyến nghị: mặc định có
  trong khuôn; điều 1 luật riêng của đợt bỏ được, điều 2 và 3 chỉ lời chủ kho đổi được. Chủ kho chọn «đoạn mẫu»: ba điều
  vào `plugins/dispatch/README.md` như đoạn mẫu thay vì vào khuôn, AC-1 đo khối ở tệp ấy; chọn «cả ba bỏ được bằng luật
  riêng»: câu phạm vi trong khối đổi theo, AC-1 đổi vế tương ứng. Các lối ấy đã nằm trên thẻ nên không trình lại thẻ. Trace: điều 1 → nguyên tố 2 «bằng chứng
  không tự dối», người hưởng là các dãy chờ khoá `s4`; điều 2 và 3 → nguyên tố 3 «khoảnh khắc quyết thật», người hưởng
  là chủ kho — việc sau một lượt đạt chỉ sinh khi người chọn. Không cổng nào thêm; lượt gọi người mỗi vòng không đổi
  thiết kế.
- **Điều 4 (Hỏi-2).** Hợp đồng soạn theo khuyến nghị «để sau». Chủ kho chọn «đưa vào»: máy ghi dòng lật, AC-1 đổi «ba»
  thành «bốn», điều 4 vào khối với nguyên văn ở design doc, thêm ngưỡng «hồ sơ có từ hai dấu duyệt Cổng Phạm vi». Chủ
  kho chọn «bật theo lựa chọn»: nguyên văn ấy vào `plugins/dispatch/README.md` như đoạn mẫu, khuôn giữ ba điều. Cả hai
  lối đã nằm trên thẻ này nên không trình lại thẻ.
- **Cân trên mọi kho.** Kho không mở đợt: không gì đổi. Kho mở đợt bằng khuôn mới: bản luật dài thêm một mục, mỗi lệnh
  eval máy của hồ sơ chạy thêm một lần trước lượt chấm; giám sát bỏ được điều 1 bằng luật riêng. Không lệnh, khoá
  hay khuôn dòng nào đổi; đợt đang chạy giữ bản luật cũ.
- **Lời dặn, không phải điều gói tự kiểm.** Bộ đo của vòng giữ chữ của khuôn khớp với mã của kit; không phép đo nào
  thấy một dãy có làm theo. Giới hạn và ngưỡng từng điều: bảng ở design doc mục «Lời dặn: giới hạn và ngưỡng»; số đọc
  bằng lệnh của AC-7.
- **Vòng sửa kit có neo ngoài.** Chủ kho gọi tên vòng này ngày 21/12; ca gốc ở một kho tiêu thụ; số nền đếm trên năm
  kho.
- **Dự báo năm dòng số** (luật (c)): làm-xong→gộp ↓ ở đợt (ít lượt đỏ vì bộ đo, ít lượt sau đạt) · lượt gọi người/vòng
  = (điều 2 dời câu hỏi về thẻ đã có, không thêm lượt) · vòng bị hạ tầng kit đốt lượt = · token máy/vòng ↓ (ít lượt
  chấm) · phút máy/lượt chấm = (chạy thử nằm ngoài lượt; phút máy ngoài lượt ↑ một lần chạy mỗi lệnh eval máy). Điều
  kiện tin cậy: đường phán quyết không đổi thành phần — vòng không chạm lượt chấm.
- Đường đảo: hoàn commit sửa khuôn và sách vòng; đợt đã mở bằng khuôn mới thì giám sát xoá mục khỏi bản luật của đợt.
- Ngoài-1 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Ở những kho bật lối máy tự định tuyến, bản luật đợt có thể làm giám sát tưởng mục ngoài hợp đồng vẫn phải chờ chủ kho định tuyến. Khi đó có thể phát sinh một lượt gọi người thừa dù máy đã định tuyến xong. — `plugins/dispatch/scripts/mau/LUAT.md`
- Ngoài-2 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Nếu người chạy lệnh đếm gõ sai đường dẫn kho, họ nhận kết quả toàn số 0 như một kho trống và có thể đọc nhầm thành chưa đủ mẫu. — `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
- Ngoài-3 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Khi đếm theo ngày, một hồ sơ mà toàn bộ dòng ghi lượt chấm đều hỏng sẽ không được báo, lệnh vẫn báo sạch. Người đọc số có thể tưởng không có dòng hỏng nào. — `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
- Ngoài-4 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Bộ đo có thể vẫn xanh dù thẻ Cổng Bằng chứng một ngày nào đó không còn dạy câu nâng phạm vi sửa ngay. Khi đó bản luật có thể dặn người một câu thẻ không còn nói. — `tests/dieu-phoi/luat-mau-luot-cham-cua-day.test.mjs`
- Ngoài-5 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Nếu người chạy lệnh đếm gõ sai đường dẫn kho, lệnh vẫn báo toàn số 0 như thể kho không có lượt vi phạm nào, và không báo lỗi. Người đọc số có thể tin nhầm là mọi thứ đều ổn. — `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
- Ngoài-6 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Nếu sau này kit thêm một loại kiểm tra chạy bằng máy, số liệu của lệnh đếm sẽ lặng lẽ tính theo danh sách cũ và đọc lệch. Hiện chưa có sai lệch nào xảy ra. — `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
- Ngoài-7 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Ở kho bật tự định tuyến, con số «lượt chạy sau một lượt đã đạt» có thể thấp hơn thực tế vì dòng máy ghi cũng bị tính là đã có người xem. Người đọc số có thể thấy ít vi phạm hơn thật. — `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
- Ngoài-8 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Gõ nhầm đường dẫn kho thì lệnh vẫn báo toàn số 0 như thể kho sạch, không cảnh báo. Người đọc có thể hiểu nhầm là không có vi phạm nào. — `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
- Ngoài-9 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Một số dòng sổ viết hoa khác kiểu bị bỏ sót nên số lượt vi phạm có thể cao hơn thực tế vài đơn vị. Có thể làm một kho chạm ngưỡng sớm hơn đáng lẽ. — `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
- Ngoài-10 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Nếu sau này ai đó làm hỏng phần đếm lượt 1 có eval máy đỏ thì bộ kiểm không báo, và con số ngưỡng đọc ở mốc phát hành có thể sai mà không ai biết. — `tests/dieu-phoi/luat-mau-luot-cham-cua-day.test.mjs`
- Ngoài-11 (máy định tuyến 2026-12-21, đề xuất S4 known-limits): Nếu thẻ ngừng in dòng dạy người trả lời «nâng phạm vi sửa ngay» thì bộ kiểm vẫn báo xanh. Người ký có thể không còn thấy lời dạy đó trên thẻ. — `tests/dieu-phoi/luat-mau-luot-cham-cua-day.test.mjs`
