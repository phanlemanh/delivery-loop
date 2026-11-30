---
schema_version: 1
feature: Trong một đợt Điều phối – Thợ, tin gửi giám sát chỉ tới phiên giám sát thật; dãy đang chờ khoá hay chờ người ở cổng không bị báo giăng lại hay mời mở chip; lệnh mở đợt đưa ô Cổng Đáng đã quyết tới worktree của dãy, ghi dung_tren thành sau và từ chối mã dãy G; giám sát gộp được PR ngoài hàng, dãy rút được đơn đã xếp
slug: va-dieu-phoi-sau-dot-nen
owner: phanlemanh@gmail.com
risk_tier: T2
surfaces: [cli, docs]
status: signed-off
design_doc: docs/superpowers/specs/2026-11-30-va-dieu-phoi-sau-dot-nen-design.md
approved_by: Phan Le Manh
approved_at: 2026-11-30T09:31:19Z
---

# Acceptance Contract: va-dieu-phoi-sau-dot-nen

## Context

Gốc: ô `_acceptance/va-dieu-phoi-sau-dot-nen/opportunity.md` (Cổng Đáng `build`, chủ kho 30/11, hàng `DP9`). Phạm vi
là tám mã của `docs/plans/pham-vi-moc-b-2911.md`: `#4-1`, `#4-2`, `#4-3`, `#4-4`, `#4-6`, `#4-16`, `#9`, `#53`. Thiết kế
và căn cứ từng chỗ sửa: design doc ở frontmatter. `#4-6` và `#4-16` thêm cờ hay lệnh — luật đợt mục 5: CỘNG, chủ kho
phê ở Cổng Phạm vi, không phê thì cắt sang hạt giống.

Thuật ngữ:
- **kho thử**: kho git tạm do mã của ca dựng, có worktree liên kết thật cho dãy `P1`, `P2`, gói đợt và đợt `thu` mở bằng
  CLI thật (`dieu-phoi.mjs mo`), như DP3.
- **hành động của dãy**: giá trị `hanh_dong` mà `keHoachDay` (`tiep-tuc.mjs`) trả.
- **lệnh chờ khoá**: đúng chuỗi mà `xin` in sau «chờ (chạy nền):», chạy bằng `sh -c`.
- **hook tin**: lệnh hook `PostToolUse` của gói rút từ `hooks/hooks.json`, chạy bằng tiến trình con với đầu vào JSON.

## Criteria

- AC-1: Given kho thử có vai do bộ ghi thật sinh trong app (`mo --phien local_…` với biến `CLAUDE_CODE_SESSION_ID`
  → `phien` là mã app, `phien_cli` là mã CLI của giám sát) và một tin HỎI «P1 → G» gửi bằng `tin.mjs` thật từ worktree
  P1, When hook tin chạy ở gốc kho với `session_id` khác `phien_cli`, Then đầu ra không chứa thân tin, không dòng
  `may: da-den` nào cho mã tin ấy, và không tệp `da-dua` nào mang tin ấy; When hook chạy tiếp ở gốc kho, cùng nhịp đồng
  hồ, với `session_id` bằng `phien_cli` (đối chứng, cùng kho), Then đầu ra chứa thân tin và có đúng một dòng `da-den`.
  Given vai ngoài app (một mã, không `phien_cli`), Then hành vi cũ: phiên ở gốc kho vẫn nhận tin «→ G» (giới hạn đã khai).
- AC-2: Given kho thử, dãy `P1` có đơn `xin/P1-s4.json` (ghi bằng `xin s4` thật chạy ở worktree P1), không giữ khoá,
  có phiên sống, When lệnh chờ khoá của đơn đang chạy (`sh -c` trên đúng chuỗi `xin` in, cwd là worktree P1) và
  `chan-doan --json --chi-tiet` thật chạy ở gốc kho, Then hành động của `day:P1` là `khong`; When giết tiến trình ấy rồi
  chạy lại cùng lệnh trên cùng kho (đối chứng), Then hành động là `nhan-giang-lai`. Chuỗi lệnh chờ `xin` in bằng
  `lenhChoKhoa`, và ca KN-5 (`tests/dieu-phoi/lenh-cho-khoa-nhay-duong-dan.test.mjs`, ghim lệnh chờ từng byte) giữ xanh.
- AC-3: Given ma trận viết trước trên kho thử — dãy `P1` đã ghi danh, không phiên sống, có nhịp sống của đợt, hàng kế
  `hang-a` — với hợp đồng `_acceptance/hang-a/contract.md` trong worktree `P1` ở (a) `draft` · (b) `verified` ·
  (c) `implemented` · (d) không có hợp đồng, When gọi `keHoachDay`, Then hành động lần lượt `cho-nguoi` · `cho-nguoi` ·
  `mo-chip` · `mo-chip`; hai hàng `cho-nguoi` mang `ly_do` nêu trạng thái hồ sơ. Ca in số hàng bằng độ dài ma trận.
- AC-4: Given gói đợt có dãy `G`, When chạy `dieu-phoi.mjs mo`, Then thoát 1, stderr chứa «G» và «đích giám sát», và
  không tạo `.acceptance-runs/dieu-phoi-<tên>` hay liên kết đợt hiện tại; Given cùng gói đổi `G` thành `Q` (đối chứng),
  Then `mo` thoát 0. Given một đợt đã mở có `hang-viec.json` mang dãy `G` (đợt của bản gói cũ), When `docHangViec` và
  `keHoachDay` đọc nó, Then không ném lỗi.
- AC-5: Given gói đợt khai `nguon_hang` trỏ một lộ trình có hàng `A`, `B` (`dung_tren: ["A", "Z"]`), `C`
  (`dung_tren: ["A"]`, hàng thi công khai tay `sau: ["B"]`), và `Z` không thuộc đợt, When `mo`, Then `hang-viec.json`
  của đợt có `B.sau == ["A"]`, `C.sau` chứa đúng `A` và `B` (không lặp), `A` không có `sau`; `Z` không xuất hiện ở
  `sau` nào.
- AC-6: Given kho thử có ô `_acceptance/hang-a/opportunity.md` ở gốc kho (`stage: decided`, `decision: build`) cho hàng
  của `P1`, ô `hang-b` ở gốc kho `stage: discovery` cho hàng thứ hai của `P1`, và worktree mới chưa có hai ô, When
  phiên chạy `ghi-danh P1` từ worktree mới, Then worktree có ô `hang-a` byte-bằng ô ở gốc, không có ô `hang-b`, và lời
  ghi danh nêu `hang-a`; When worktree đã có ô `hang-a` khác nội dung và ghi danh chạy lại, Then ô trong worktree giữ
  nguyên. `commands/open.md` bước 4 nêu ô đã quyết tới worktree của dãy qua `ghi-danh`.
- AC-7: Given đợt cho tự gộp và một `gh` giả trả PR mở, CI xanh, nhánh chứa đỉnh nhánh chính, không hồ sơ nào, When
  giám sát chạy `gop <số> --ngoai-hang --phien <mã giám sát>`, Then thoát 0, `gh pr merge` được gọi, sự kiện `gop`
  mang `ngoai_hang: true`, và khoá `merge` không còn sau lệnh; `gh pr merge` lỗi sau khi đã giữ khoá → lệnh báo lỗi
  và khoá `merge` không còn. Cùng lệnh với `--phien` khác giám sát → thoát 1, không
  gọi `gh pr merge`; đợt không cho tự gộp → thoát 1; PR chạm `.github/workflows/` → thoát 1 nêu «vùng cấm»; khoá
  `merge` đang do dãy khác giữ → thoát 1, khoá của dãy ấy còn nguyên.
- AC-8: Given dãy `P1` có đơn `xin/P1-s4.json`, When chạy `rut s4` từ worktree `P1`, Then đơn biến mất, sự kiện `rut`
  được ghi, thoát 0; chạy lại → thoát 0 với «không có đơn»; đơn `xin/P2-s4.json` của dãy khác còn nguyên; khoá `s4` đã
  cấp cho `P1` → `rut s4` thoát 1 nêu `nha`; `rut la` → thoát 1.
- AC-9: Given một kho git không có đợt nào, When hook tin, hook nhịp và hook chờ người chạy với đầu vào hợp lệ, Then
  stdout rỗng, thoát 0, và cây `.acceptance-runs/` không được tạo. Given đợt có `vai.json` không mang `phien_cli` lẫn
  `phien` (đợt dựng tay), When hook tin chạy ở gốc kho với một `session_id` bất kỳ, Then tin «→ G» vẫn được đưa như cũ.
- AC-10: Given cây sau thay đổi, When chạy mọi tệp `tests/dieu-phoi/**/*.test.mjs`, Then mọi ca xanh, số ca lớn hơn 0,
  và ca KN-5 có mặt trong số ca xanh.

## Coverage

Bỏ quét bằng skill `morphological-scan` — dòng sổ `descope` «bỏ coverage-scan — …». Phạm vi là tám mã đã chốt và đo
lại ở `docs/plans/pham-vi-moc-b-2911.md`, không phải một không gian phải liệt kê cho đủ. Mỗi mã một AC (AC-1…AC-8);
AC-9 phủ đường đọc-cũ và kho không đợt (ngưỡng «đợt mở bằng bản gói cũ vẫn đọc được; kho không có đợt → mọi hook im
từng byte» của ô); AC-10 phủ các hồ sơ đã ký của gói.

## Đường đo

- Tin «→ G» chỉ tới giám sát thật: số từ ca VD-1 trên kho thử do mã sinh · AC-1.
- Không báo giăng lại khi lệnh chờ còn sống, vẫn báo khi đã chết: ca VD-2 · AC-2.
- Dãy dừng ở cổng không bị mời chip: ca VD-3 (ma trận bốn trạng thái) · AC-3.
- Gói có dãy G bị từ chối, đợt cũ vẫn đọc được: ca VD-4 · AC-4.
- dung_tren thành sau: ca VD-5 · AC-5.
- Worktree của dãy thấy ô đã quyết: ca VD-6 · AC-6.
- Kho không đợt im từng byte, đợt mở bằng bản gói cũ vẫn đọc: ca VD-9 · AC-9 (cùng VD-4).
- Số lượt giám sát lách tay ngoài đời: dòng `BAO-CAO.md` của đợt kế (luật 12 của đợt `moc-b-2911`) — đo sau giao, không AC nào bảo đảm.

## Out of scope

- Mục 5, 7–15, 17 của issue #4 (tệp sinh, chuyển hàng, cảnh báo vùng ∩ bảo vệ, hạng máy trên thẻ, đóng `can-nguoi`,
  `fetch-loi`, ảnh tương đối, eslint quét lõi đợt) — mục CỘNG hay chưa đối chiếu; issue #4 để mở làm sổ.
- Khối S0 của feature-loop đọc ô ở gốc kho — ngoài ranh giới của hàng; `ghi-danh` chép ô thay.
- Đổi đích giám sát của tin sang mã khác `G`.
- Đọc hay ghi khoá `ngoai_hang_merge` của `hang-viec.json`.

## Notes

- Giới hạn đã khai: ngoài app (vai một mã, không `phien_cli`), phiên khác đứng ở gốc kho vẫn nhận tin «→ G» — không có
  mã CLI nào để đối chiếu; các ca đã ký của gói dùng nhãn tuỳ ý làm `phien`. Ngưỡng mở lại: một lần tin «→ G» rơi nhầm
  phiên ở một đợt chạy ngoài app.
- Giới hạn đã khai: `gop --ngoai-hang` không đọc khoá `ngoai_hang_merge` của `hang-viec.json` (khoá chưa có nghĩa nào
  được khai; mọi gói hôm nay để nó rỗng) và dựa vào CI của kho làm lưới cho PR chạm đường cần hồ sơ — ở kho kit là
  `pre-merge-check.sh` trong `.github/workflows/gate.yml`; kho có CI không chạy bộ kiểm ấy thì lưới chỉ còn CI của kho.
  Ngưỡng mở lại: một gói đợt khai `ngoai_hang_merge` khác rỗng, hay một PR ngoài hàng gộp qua lệnh này mà chạm đường cần hồ sơ.
- Giới hạn đã khai: lệnh chờ chạy ở máy khác không thấy được (AC-2 rơi về hành vi cũ); Gate 1.5 và lối ra sau trần
  lượt không suy được từ trạng thái hồ sơ (AC-3 vẫn `mo-chip`). Ngưỡng mở lại: một lần giám sát mở chip trùng ở hai
  trạng thái ấy.

- Known limits — chọn ở Cổng Bằng chứng 2026-12-01:
  - Ngoài-4: Một dãy việc nhỏ hoặc dãy mà phiên làm việc tắt giữa chừng có thể bị báo là đang chờ người, nên giám sát không mở lại phiên cho nó và dãy đứng yên.
  - Ngoài-5: Nếu hai lộ trình trong cùng một đợt có hàng trùng mã, thứ tự chờ nhau có thể nối nhầm sang hàng của lộ trình kia, làm một hàng chờ sai hoặc chạy sớm.
  - Ngoài-6: Phép kiểm tự động chưa phủ hồ sơ việc nhỏ và vài trạng thái hồ sơ khác, nên một lỗi ở những trường hợp đó có thể lọt qua mà không bị phát hiện.
  - Ngoài-7: Hai đường đưa tin khác chưa có phép kiểm riêng, nên nếu sau này ai đó hoàn lại bản sửa ở đó thì tin gửi giám sát có thể rơi nhầm phiên mà không bị báo.
  - Ngoài-8: Chưa có phép kiểm tự động cho trường hợp PR chưa qua kiểm tra mà giám sát vẫn gộp được, nên nếu cửa này bị hỏng thì không ai biết.
  - Ngoài-9: Ca kiểm tự dựng trạng thái đã cấp khoá nên nếu bộ phát lịch đổi cách ghi thì ca vẫn xanh, che mất một lỗi thật.
  - Ngoài-10: Một số ca kiểm chỉ kiểm lệnh bị từ chối mà không kiểm lý do, nên lệnh có thể hỏng vì lý do khác mà vẫn cho kết quả xanh.
  - Ngoài-12: Với ô ghi quyết định theo cách hơi khác thường (có nháy, viết hoa, thiếu trạng thái), thợ có thể không thấy ô ở worktree dù lịch đã giao hàng đó.
  - Ngoài-13: Một dãy việc rủi ro thấp đang làm dở mà phiên đã tắt sẽ bị báo là đang chờ người mãi, không được mời mở phiên mới.
  - Ngoài-14: Thợ và giám sát đọc luật của đợt sẽ không biết hai lệnh mới có tồn tại, nên có thể vẫn lách tay như trước.
  - Ngoài-17: Hiếm khi, dãy rút đơn đúng lúc hệ thống đang cấp khoá thì vẫn bị cấp và khoá treo cho đến hết hạn thuê.
  - Ngoài-18: Khi hai lộ trình có hàng cùng mã, một dãy có thể chờ nhầm hàng, bị giữ sai hoặc giao quá sớm.
  - Ngoài-19: Phép kiểm cho việc chép ô đã quyết chưa chứng minh nó chạy đúng với ô do chính lệnh mở ô tạo ra, nên có thể bỏ sót ô thật.
  - Ngoài-20: Phép kiểm chưa phủ dãy rủi ro thấp, nên lỗi dãy T1 bị báo chờ người sẽ không bị bắt tự động.
  - Ngoài-21: Hai đường đưa tin khác chưa có phép kiểm, nên nếu chúng gửi nhầm tin cho phiên không phải giám sát thì sẽ không bị phát hiện tự động.
  - Ngoài-24: Bộ kiểm có thể báo xanh dù lệnh bị chặn vì lý do khác với lý do đã hứa. Người dùng cuối không thấy ảnh hưởng, chỉ là khó phát hiện sớm nếu lý do chặn bị lệch.
  - Ngoài-25: Hai hook giữ hai bản chép giống nhau; nếu sau này sửa một nơi mà quên nơi kia, giám sát có thể bỏ lỡ tin. Hiện tại hai bản khớp nhau nên chưa ai thấy lỗi.
  - Ngoài-27: Nếu hai lộ trình trong cùng một đợt có hàng trùng mã, một hàng có thể chờ nhầm hàng của lộ trình kia, giao sớm hoặc chờ mãi. Chỉ gặp khi đợt dùng nhiều lộ trình có mã trùng.
  - Ngoài-28: Bộ kiểm «kho không đợt thì hook im» vẫn xanh kể cả khi hook bị xoá mất, nên không chứng minh hook chạy thật. Người dùng không thấy lỗi ngay nhưng có thể mất cảnh báo nếu hook hỏng.
  - Ngoài-29: Nếu ai đó làm hỏng đường đưa tin ở hook khác, tin gửi giám sát có thể rơi nhầm phiên mà bộ kiểm không báo. Hiện đường chính đã được đo.
  - Ngoài-30: Bộ kiểm dùng ô viết tay nên có thể bỏ lọt trường hợp ô thật còn chữ «build» trong chú thích mà chưa quyết. Khi đó dãy có thể nhận nhầm một ô chưa được quyết.
  - Ngoài-31: Bộ kiểm có thể xanh dù lệnh bị chặn vì lý do khác lý do đã hứa. Người dùng cuối không bị ảnh hưởng trực tiếp.
  - Ngoài-32: Nếu hình dạng khoá do bộ cấp ghi ra đổi đi, bộ kiểm vẫn xanh trong khi lệnh rút đơn có thể đọc sai. Hiện hai bên khớp nhau.
  - Ngoài-33: Khi một dãy đang chạy lượt s4 mà người dùng rút đơn ghim-lai, hệ thống báo sai là có khoá cần nhả. Nếu làm theo lời khuyên thì lượt s4 đang chạy bị nhả mất.
  - Ngoài-34: Hiếm khi, lệnh rút báo đã rút thành công đúng lúc hệ thống cấp khoá cho đơn đó. Khoá bị giữ không ai dùng cho tới khi hết hạn thuê.
  - Ngoài-35: Một nhánh bảo vệ phụ của lệnh rút chưa có phép thử riêng, nên nếu ai gỡ nhầm nó thì bộ kiểm vẫn xanh. Người dùng không thấy ngay, chỉ có rủi ro sau này.
  - Ngoài-36: Hiếm khi, lệnh rút báo thành công trong khi hệ thống vẫn cấp khoá cho đơn vừa rút. Khoá treo cho tới khi hết hạn thuê.
  - Ngoài-37: Phép thử cho loại lượt lạ chỉ kiểm lệnh báo lỗi mà không kiểm đúng lý do, nên có thể xanh dù lệnh gãy vì chuyện khác. Người dùng không thấy ảnh hưởng trực tiếp.
  - Ngoài-38: Phép thử giả lập khoá đã cấp bằng tệp viết tay, nên nếu bộ cấp khoá thật đổi định dạng thì phép thử vẫn xanh còn lệnh rút thật có thể sai. Người dùng chỉ thấy khi định dạng đó đổi.
  - Ngoài-40: Một số ca kiểm tra từ chối có thể vẫn báo xanh dù lệnh bị chặn vì lý do khác với lý do mong đợi. Người dùng không thấy ngay, nhưng lưới kiểm kém tin hơn.
  - Ngoài-41: Nếu sau này một bên đổi cách đặt tên dấu mà bên kia không đổi theo, hai hook sẽ không còn nhận ra nhau và có thể báo trùng. Hiện chưa gây lỗi gì.
  - Ngoài-42: Hiếm khi, một lệnh rút đơn đúng lúc hệ thống đang cấp khoá sẽ báo đã rút trong khi khoá vẫn bị giữ, chặn các dãy khác cho đến khi hết hạn.
  - Ngoài-43: Khi một đợt gồm hai lộ trình có hàng trùng mã, một hàng có thể chờ nhầm hàng của lộ trình kia, bị giao sớm hoặc bị giữ vô cớ.
  - Ngoài-45: Hai ca từ chối gộp có thể báo xanh dù lệnh bị chặn vì một lý do khác lý do mong đợi, làm lưới kiểm kém chắc chắn hơn.
  - Ngoài-46: Ca kiểm từ chối loại lượt lạ không phân biệt được lỗi đúng với một lỗi bất kỳ khác, dù người dùng vẫn thấy lệnh bị từ chối.
  - Ngoài-47: Không có bằng chứng rằng hai hook thông báo và dừng thật sự chạy khi có đợt, nên việc chúng im ở kho không đợt có thể chỉ vì chúng chưa bao giờ chạy.
