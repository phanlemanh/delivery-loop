---
schema_version: 1
feature: Lưới chạy trước mỗi lần đẩy — kho bật khoá feature_loop.pre_push_premerge thì mỗi lần đẩy nhánh ở phiên (và lệnh đẩy của máy) chạy lưới trước-gộp tại máy trên cây đã gộp nhánh chính; lớp tránh được thì chặn và gọi tên hồ sơ, lớp dở theo thiết kế thì in ra mà để đi; kho không bật thì như bản trước
slug: premerge-nhu-ci-truoc-khi-mo-pr
owner: phanlemanh@gmail.com
risk_tier: T2      # truoc-khi-day.mjs (mới) + hooks/hooks.json mới của feature-loop + pr-san-sang.mjs + so-khoa.cjs + GUIDE + config kit + test — không chạm acceptance-gate/hooks/**, lib/**, pre-merge-check.sh, recheck-evidence.cjs
surfaces: [cli]
status: signed-off
approved_by: Phan Le Manh
approved_at: 2026-12-06
design_doc: _acceptance/premerge-nhu-ci-truoc-khi-mo-pr/design.md
---

# Acceptance Contract: premerge-nhu-ci-truoc-khi-mo-pr

## Context

Hàng C2 của lộ trình kit; Cổng Đáng ký build 06/12, T2, kho tự bật bằng khoá. Số đo nền, ngưỡng sống/chết và ca
Inventory ở `opportunity.md`; hình dạng, bảng lớp, lối đã loại và giới hạn ở `design_doc`.

«Kho mẫu» trong mọi tiêu chí = kho git do mã sinh trong thư mục tạm, có remote trần làm `origin`, nhánh chính `main`, một
nhánh việc, `_acceptance/config.yaml` và các hồ sơ mẫu dựng bằng chính các bộ viết của kit khi có (báo cáo, run-log).
«Móc» = lõi `truoc-khi-day.mjs` gọi như móc phiên, đầu vào JSON có lệnh `git push`. «Lưới» = `pre-merge-check.sh`.
«Cây gộp» = cây của commit gộp đỉnh nhánh việc vào nhánh chính, như CI checkout. «Sổ chạy» = tệp
`<git-common-dir>/truoc-khi-day.jsonl`.

## Criteria

- AC-1 (khoá tắt — như bản trước): Given kho mẫu không khai `feature_loop.pre_push_premerge`, và một kho mẫu khai nó là `false`, When gọi móc với lệnh `git push` và chạy `pr-san-sang.mjs` cho một hồ sơ verified, Then móc thoát 0, không in byte nào, không tạo worktree tạm, không ghi sổ chạy; nhật ký `git push` và `gh` của `pr-san-sang.mjs` giống từng byte bản do mã ở gốc vòng sinh trên cùng kho mẫu; đối chứng: khai `true` trên cùng kho thì sổ chạy có đúng một dòng.
- AC-2 (bằng chứng cũ — chặn và gọi tên): Given khoá bật, một hồ sơ `signed-off` có `verified_commit` mà vật của nó đổi sau commit ấy, When gọi móc, Then móc thoát 2, stderr mở đầu bằng dòng chặn, gọi tên hồ sơ và in nguyên văn dòng lưới `evidence is stale`; đối chứng: hoàn lại thay đổi vật thì móc thoát 0.
- AC-3 (lớp chưa kê cũng chặn): Given khoá bật, When gọi móc lần lượt trên bốn kho mẫu — báo cáo PASS chờ ký không qua bộ kiểm lại bằng chứng (`recheck: strict`) · hồ sơ `implemented` có `approved_by` trống · nhánh đổi tệp ngoài `t1_skip_globs` mà không mang hồ sơ · `_acceptance/config.yaml` sai khuôn — Then cả bốn thoát 2 và stderr in nguyên văn dòng lưới của ca (gọi tên hồ sơ khi dòng có tên); đối chứng: mỗi kho sửa đúng lỗi ấy thì thoát 0.
- AC-4 (dở theo thiết kế — in ra mà đi): Given khoá bật, When gọi móc lần lượt trên bốn kho mẫu — hồ sơ `implemented` chưa có báo cáo · hồ sơ `implemented` có báo cáo REJECT · hồ sơ `verified` PASS chờ ký · hồ sơ T2 chạm `t3_paths` chờ ký (dòng `[PR]`) — Then cả bốn thoát 0 và in mỗi dòng lưới kèm tên lớp (`vong-chua-cham` · `cho-ky` · `cho-ky-t3`) và tên hồ sơ; và kho trộn (một hồ sơ chờ ký cùng một hồ sơ bằng chứng cũ) thoát 2, chữ in tách hai nhóm «chặn» và «dở theo thiết kế»; và CÙNG một hồ sơ verified chờ ký mà vật đổi sau `verified_commit` thì thoát 2, dòng bằng chứng cũ nằm dưới «chặn».
- AC-5 (trùng CI trên cây gộp): Given kho mẫu mà nhánh chính đã tiến thêm một commit làm bằng chứng của một hồ sơ hoá cũ chỉ trên cây gộp, When gọi móc, và chạy lưới như `gate.yml` (bước `PRE_MERGE_BASE` rồi bước `--base`) trong một bản clone đã `git merge --no-ff` đỉnh nhánh vào nhánh chính, Then tập dòng `VIOLATION` của móc bằng hợp hai bước CI; đối chứng: chạy lưới trên cây nhánh (không gộp) cho tập khác — dòng hoá cũ không có.
- AC-6 (mã thoát là của lưới): Given kho tự host có lưới giả trong cây, When lưới giả (a) in một dòng `cho-ky` và thoát 1 · (b) không in gì và thoát 1 · (c) in một dòng `VIOLATION` và thoát 0, Then móc (a) thoát 0 · (b) thoát 2 với dòng «lưới đỏ mà không đọc được dòng vi phạm» · (c) thoát 0 với một dòng cảnh báo lưới thoát 0 mà có chữ VIOLATION; móc gọi lưới trực tiếp (không ống lệnh, không `sh -c`).
- AC-7 (không chạy được — một dòng, đẩy đi): Given khoá bật, When gọi móc khi đỉnh nhánh xung đột với nhánh chính · kho không có nhánh chính nào tìm được · đang đứng trên nhánh chính · không tìm được lưới, Then móc thoát 0, in đúng một dòng `lưới trước khi đẩy không chạy: <nguyên nhân>` gọi tên đúng nguyên nhân của ca, sổ chạy ghi `khong-chay`, và không còn worktree tạm nào sau khi xong.
- AC-8 (lệnh đẩy của máy): Given khoá bật và một hồ sơ KHÁC có bằng chứng cũ, When chạy `pr-san-sang.mjs` ở cả hai lối đẩy của nó — bước Cổng Bằng chứng (hồ sơ của vòng verified PASS) và `--cuoi-s3` — Then mỗi lối thoát 2, không đẩy (remote trần không có nhánh), không gọi `gh pr`, và chữ in gọi tên hồ sơ cũ; đối chứng: kho chỉ có hồ sơ của vòng (chờ ký, hay chưa chấm ở `--cuoi-s3`) thì lệnh đẩy và mở/chuyển PR như bản trước.
- AC-9 (sổ chạy): Given khoá bật, When móc chạy ba lần — chặn, đi, không chạy — trong đó một lần từ một worktree của kho, Then sổ chạy ở `<git-common-dir>` có đúng ba dòng JSON, mỗi dòng có `sha`, `base_sha`, `fetch` (`ok` · `loi`), `ket_qua` (`chan` · `di` · `khong-chay`), `lop` (danh sách tên lớp hay nguyên nhân), `chan_boi` (dòng đầu nguyên văn của mỗi khối gây chặn, rỗng khi không chặn), `giay`; dòng từ worktree nằm cùng tệp với kho chính; và móc đã fetch: commit mới đẩy lên nhánh chính của remote sau lần chạy trước có mặt trong `base_sha` của lần sau.
- AC-10 (móc phiên): Given `plugins/feature-loop/hooks/hooks.json`, When chạy đúng lệnh móc khai trong tệp với JSON đầu vào của lệnh Bash `git status`, `git log --grep push`, rồi `git push origin HEAD`, Then hai lệnh đầu không gọi lõi (đếm bằng sổ chạy của kho mẫu khoá bật), lệnh thứ ba gọi lõi đúng một lần; mục móc có matcher `Bash` và `timeout` ≥ 600.

## Coverage

Quét dựng tại chỗ từ sáu vế `bat_khi` của hàng C2 và bảng lớp đỏ của ô (không nạp skill quét hình thái — dòng descope ở sổ).

- Trục A — khoá: vắng · false · true [thước CE: câu giao «kho không bật thì lần đẩy như bản trước»] → AC-1, AC-9
- Trục B — dạng khối lưới × trạng thái hồ sơ: ma trận toàn phần ở design §Lớp (sáu trạng thái × bảy dạng); đại diện có ca: tránh được đã kê (bằng chứng cũ, approved_by trống, PR thiếu hồ sơ) · tránh được chưa kê (kiểm lại bằng chứng, cấu hình) · dở theo thiết kế (chưa chấm, còn đỏ, chờ ký, chờ ký t3) · trộn hai hồ sơ · cùng hồ sơ chờ ký + cũ [thước CE: 52 lượt đỏ đo 04/12 + ca Inventory PR #185] → AC-2, AC-3, AC-4
- Trục C — cây: cây gộp khi nhánh chính đứng yên · khi nhánh chính tiến · cây nhánh (đối chứng) · xung đột [thước CE: giả định 1 của ô] → AC-5, AC-7
- Trục D — lưới: thoát 0 · thoát ≠ 0 có dòng · thoát ≠ 0 không dòng · không tìm được [thước CE: vế «mã thoát là của chính script lưới»] → AC-6, AC-7
- Trục E — đường đẩy: lệnh Bash của phiên · lệnh không phải push · lệnh đẩy của máy · đứng trên nhánh chính [thước CE: giả định 3 của ô — bốn đường mở PR] → AC-8, AC-10, AC-7
- Trục F — đường đo: sổ chạy từ kho chính và từ worktree → AC-9

- Later: móc pre-push của git (nếu Hỏi-1 chọn nó thì nó thay trục E); bật khoá ở crm, Quỹ hàng, Inventory; bộ đếm tự động lượt đỏ CI theo lớp. Never: chạy bộ test trong móc.

## Đường đo

- Ngưỡng sống/chết của ô (lượt đỏ tránh được ở `gate` trên PR kit sau mốc chứa móc; có hay không lượt như vậy mà móc đã chạy xanh): số lượt đỏ ở `gate` đếm tay từ lịch sử check của PR lúc cắt mốc kế; «móc đã chạy xanh trên sha ấy» đọc từ sổ chạy — AC-9 bảo đảm sổ có `sha`, `base_sha`, `ket_qua`.
- Giá mỗi lần đẩy: trường `giay` của sổ chạy — AC-9.
- Lượt đỏ «base trôi» (base CI đã gộp khác `base_sha` trong sổ) ghi riêng, không tính vào vế CHẾT — theo Hỏi-3; AC-9 bảo đảm sổ có `base_sha` và `fetch`.
- Vế CHẾT «móc làm tăng lượt gọi người»: lúc cắt mốc kế, đọc mọi dòng sổ `ket_qua: chan` — `chan_boi` cho biết dòng lưới nào gây chặn; dòng chặn mà hồ sơ tên trong nó đang dở theo thiết kế là chặn oan; đối chiếu dòng số 2 của luật (c) (lượt gọi người ngoài thiết kế) của cùng cửa sổ — AC-9.

## Out of scope

- Đổi `gate.yml` hay luật của `pre-merge-check.sh` — lưới đã đúng, cái thiếu là chạy nó sớm.
- Chạy bộ test của kho trong móc (giả định 2 của ô: ~54 phút).
- Lần đẩy ngoài phiên Claude (terminal) và móc pre-push của git — trừ khi Hỏi-1 chọn lối ấy.
- Bật khoá ở crm, Quỹ hàng, Inventory — vòng nâng kit của từng kho.
- Bộ đếm tự động lượt đỏ CI theo lớp — đếm tay ở mốc kế (sổ).

## Notes

- Thêm khoá `feature_loop.pre_push_premerge` và một móc phiên mới là CỘNG — chủ kho đã phê ở Cổng Đáng (ADR 0018); Cổng Phạm vi xác nhận hình dạng (Hỏi-1) và việc bật cho chính kho kit (Hỏi-2).
- Lượt chấm của chính vòng này chạy bằng bản kit đã cài theo thẻ, nên móc chưa chạy ở kho kit cho tới khi mốc chứa nó được cài lại.
- Ngoài-1 (máy định tuyến 2026-12-06, đề xuất S4 known-limits): Lưới chạy trước khi đẩy vẫn được gọi đúng cách như hứa. Chỉ có bài kiểm tra canh chừng điều đó chưa bắt được một kiểu sửa sai hiếm, nên nếu sau này ai đó đổi cách gọi lưới thì bài kiểm tra có thể không báo đỏ. — `tests/workflows/truoc-khi-day.test.mjs`
- Ngoài-2 (máy định tuyến 2026-12-06, đề xuất S4 known-limits): Khi lưới chặn lần đẩy, phiên làm việc có thể chỉ báo lại dòng đầu và làm rơi tên hồ sơ bị chặn. Người dùng thấy bị chặn mà không biết hồ sơ nào cần xử lý. — `plugins/feature-loop/skills/feature-loop/SKILL.md`
- Ngoài-3 (máy định tuyến 2026-12-06, đề xuất S4 known-limits): Nếu đẩy một nhánh khác với nhánh đang đứng, lưới có thể kiểm nhầm nhánh: chặn oan một lần đẩy hợp lệ hoặc cho qua nhánh sẽ đỏ trên CI. — `plugins/feature-loop/scripts/truoc-khi-day.mjs`
- Ngoài-4 (máy định tuyến 2026-12-06, đề xuất S4 known-limits): Với PR nhắm vào nhánh không phải nhánh chính, lưới kiểm trên nền khác với CI, nên có thể chặn oan hoặc bỏ sót lỗi. — `plugins/feature-loop/scripts/pr-san-sang.mjs`
- Ngoài-6 (máy định tuyến 2026-12-06, đề xuất S4 known-limits): Khi bước kiểm bằng chứng cũ của hồ sơ chờ ký gặp lỗi lạ, lần đẩy vẫn đi qua mà không báo gì, nên người dùng tưởng bằng chứng còn mới. — `plugins/feature-loop/scripts/truoc-khi-day.mjs`
- Ngoài-7 (máy định tuyến 2026-12-06, đề xuất S4 known-limits): Nếu cấu hình ghi giá trị kiểm lại theo dạng có ngoặc kép hoặc thụt lề, lần đẩy có thể bị chặn dù CI sẽ không làm đỏ. — `plugins/feature-loop/scripts/truoc-khi-day.mjs`
- Ngoài-9 (máy định tuyến 2026-12-06, đề xuất S4 known-limits): Dòng cảnh báo bằng chứng cũ cho hồ sơ chờ ký có thể khác chữ với dòng CI sẽ in sau khi ký, nên người dùng có thể thấy hai thông báo không khớp nhau. — `tests/workflows/truoc-khi-day.test.mjs`
- Known limits — chọn ở Cổng Bằng chứng 2026-12-06:
  - Ngoài-8: Bảng xếp lớp mới được thử ở các ca đại diện, chưa thử đủ mọi tổ hợp lớp × trạng thái hồ sơ; một ô hiếm bị xếp sai thì chưa ca nào báo, gỡ bằng thêm ca ma trận số phép kiểm bằng số ô.
