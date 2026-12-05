---
schema_version: 1
feature: Bộ test đọc từ CI — kho khai khoá thì lượt chấm S4 không chạy các khoá bộ test đã khai tại máy, một bước sau lượt chấm đọc kết quả từng job CI trên đúng commit; thẻ Cổng Bằng chứng chỉ dựng khi đã đọc; kho không khai chạy như bản trước từng byte
slug: bo-test-doc-tu-ci
owner: phanlemanh@gmail.com
risk_tier: T2      # s4-args.mjs + pr-san-sang.mjs + doc-ci.mjs (mới) + acceptance-verify.js + gate-card.js + khong-can-nguoi.mjs + skill + tài liệu + test — không chạm lib/**, hooks/**, pre-merge-check.sh, recheck-evidence.cjs
surfaces: [cli]
status: signed-off
design_doc: _acceptance/bo-test-doc-tu-ci/design.md
approved_by: Phan Le Manh
approved_at: 2026-12-05
---

# Acceptance Contract: bo-test-doc-tu-ci

## Context

Hàng TC10 của lộ trình kit (nhập DL3 phần một của đề xuất 28/11); Cổng Đáng ký build 05/12, (b) tách ra hạt giống, T2. Số
đo nền và đánh đổi chủ kho đã nhận ở `opportunity.md`; thiết kế, lối đã loại và giới hạn ở `design_doc`.

«Kho mẫu» trong mọi tiêu chí = kho git do mã sinh trong thư mục tạm, có `_acceptance/config.yaml` với ba khoá bộ test
`a`, `b`, `c`, một hồ sơ mẫu, và một `gh` GIẢ đặt đầu `PATH` trả JSON lượt CI theo kịch bản của từng ca và ghi nhật ký lời
gọi. «Gốc vòng» = merge-base của nhánh với nhánh chính. «Ô» = một job của lượt CI.

## Criteria

- AC-1 (không khai, từng byte): Given kho mẫu KHÔNG khai `feature_loop.suites_from_ci`, và một kho mẫu khai nó là danh sách rỗng, When sinh tệp args S4, chạy lượt chấm giả (`dryRun`), dựng thẻ Cổng Bằng chứng và chạy bước máy đã thông (`khong-can-nguoi.mjs`) cho hồ sơ mẫu, Then tệp args (bỏ hai trường giờ `generated_at`, `invokedAt`), danh sách lệnh của `dryRun`, HTML thẻ, cùng mã thoát và chữ in của bước máy đã thông giống từng byte bản do mã ở gốc vòng sinh trên cùng kho mẫu.
- AC-2 (khai: không chạy tại máy): Given kho mẫu khai `a` và `b` đọc từ CI, When sinh tệp args và chạy lượt chấm giả, Then `suiteCommands` chỉ còn lệnh của `c`, `suitesFromCi` mang đúng `a`, `b` kèm mẫu job, và lượt chấm không gọi tác tử nào chạy lệnh của `a` hay `b`; khai sai khuôn (dòng thiếu mẫu, khoá ngoài `suite_keys`) thì lệnh sinh args thoát 2 gọi tên dòng sai và không ghi tệp.
- AC-3 (đẩy cuối S3, PR nháp): Given kho mẫu chưa có PR cho nhánh, When chạy `pr-san-sang.mjs --cuoi-s3`, Then nhánh được đẩy và một PR NHÁP được mở; khi đã có PR thì `--cuoi-s3` chỉ đẩy nhánh, không tạo PR và không đổi trạng thái nháp; bước PR sẵn sàng ở Cổng 2 chạy như bản trước (lối nháp — câu chỉ chủ kho trả lời ở sổ, máy khuyên nháp).
- AC-4 (CI xanh): Given lượt CI đã xong trên đúng sha lượt chấm, mọi ô khớp các khoá đã khai `success` (kể cả khi ô `gate` không khai đỏ và kết luận cả lượt là `failure`), When chạy `doc-ci.mjs --write`, Then thoát 0, run-log có đúng một dòng `SUITE-` mỗi khoá đã khai mang mã thoát 0, mã lượt CI và sha, báo cáo có `ci_run` cùng khối bộ test mà `run_id` khớp run-log (bộ đối chiếu bằng chứng xanh), và thẻ in dòng bộ test xanh kèm mã lượt CI — chữ «xanh» suy từ mã thoát các dòng `SUITE-` mang mã lượt ấy trong run-log, không từ sự có mặt của `ci_run`.
- AC-5 (CI đỏ): Given một ô khớp khoá `b` kết luận `failure` trên đúng sha, When chạy `doc-ci.mjs --write` rồi dựng thẻ Cổng Bằng chứng, Then thoát 1, dòng in và báo cáo gọi tên ô đỏ và khoá `b`, dòng `SUITE-b` mang mã thoát 1, `verdict` của báo cáo thành REJECT dù lượt chấm trả PASS, và thẻ in dòng bộ test đỏ gọi tên khoá `b`, không chứa chữ «xanh».
- AC-6 (chưa xong, không đọc commit khác): Given trên đúng sha chỉ có lượt CI đang chạy, còn một lượt đã xong xanh trên sha KHÁC, When chạy `doc-ci.mjs --write`, dựng thẻ Cổng Bằng chứng và chạy bước máy đã thông (`khong-can-nguoi.mjs`), Then `doc-ci` thoát 3 với một dòng nói đang chờ lượt CI trên sha nào và không ghi byte nào, thẻ thoát 2 với thông điệp `gate-card: chờ lượt CI` gọi tên sha, bước máy đã thông thoát 2; đối chứng: thêm lượt đã xong xanh trên đúng sha thì cả ba đi tiếp.
- AC-7 (hai lượt cùng commit): Given hai lượt CI trên cùng sha, When chạy `doc-ci.mjs`, Then đọc lượt đã xong mới nhất — cũ đỏ mới xanh cho xanh với mã lượt mới, cũ xanh mới đỏ cho đỏ, lượt mới nhất còn đang chạy thì đọc lượt đã xong trước nó.
- AC-8 (ô không đọc được thì không xanh): Given ô khớp một khoá đã khai bị `skipped` hoặc `cancelled`, hoặc mẫu của khoá không khớp ô nào trong lượt, When chạy `doc-ci.mjs --write`, Then thoát 4 gọi tên khoá và mẫu, không có dòng `SUITE-` mã 0 cho khoá ấy, `verdict` thành BLOCKED (`doc-ci` chỉ hạ phán quyết, không bao giờ nâng), và thẻ in dòng bộ test «chưa đọc được» gọi tên khoá, không chứa chữ «xanh».
- AC-9 (chiều đỏ của phép đo): Given bản sao của vật, When phá lần lượt: bỏ lọc sha · chọn lượt đầu thay vì lượt xong mới nhất · đọc kết luận cả lượt thay vì từng ô · gỡ chốt của thẻ · gỡ chốt của bước máy đã thông (`khong-can-nguoi.mjs`) · thẻ suy «xanh» từ `ci_run` thay vì run-log · gỡ bước rút lệnh ở bộ sinh args, Then ca tương ứng (AC-6 · AC-7 · AC-4 · AC-6 · AC-6 · AC-5 · AC-2) đỏ với đúng thông điệp ghim của ca, và bản nguyên vẹn xanh trước mỗi nhát.
- AC-10 (kho kit là kho mẫu thật): Given `_acceptance/config.yaml` của kho kit, When đối chiếu `feature_loop.suites_from_ci` với ô của lượt CI `gate` sự kiện PR xanh gần nhất, Then mỗi khoá đã khai khớp ≥ 1 ô, mọi khoá trong `suite_keys` trừ `kiem_ban_cai_moc` đã khai, và skill feature-loop mang khối `DOC-CI` chỉ đúng lệnh đẩy cuối S3, lệnh `doc-ci.mjs --write` đặt trước bước đặt `verified`, và trần chờ (hết `--cho` hai lần liền → BLOCKED hạ tầng, gọi người).
- AC-11 (commit chưa lên PR thì không chờ mãi): Given trên sha lượt chấm không có lượt CI nào (kể cả đang chạy), When chạy `doc-ci.mjs --write`, Then nếu sha KHÔNG phải đầu nhánh của PR (hoặc nhánh chưa có PR) thì thoát 4 với một dòng «sha <sha7> chưa lên PR» và không ghi byte nào; đối chứng: sha là đầu nhánh của PR mà chưa có lượt nào → thoát 3 (chờ).
- AC-12 (đọc CI ngoài khoá s4): Given phiên là thợ của một đợt và tệp khoá `s4` của đợt ghi tên dãy của chính phiên, When chạy `doc-ci.mjs`, Then thoát 2 với một dòng «đang giữ khoá s4 — nhả trước khi đọc CI», không gọi `gh` và không ghi byte nào; đối chứng: khoá trống hoặc ghi dãy khác → đi tiếp tới lời gọi `gh`; phiên không trong đợt → như trên, không đọc gì của đợt.

## Coverage

Quét dựng tại chỗ từ ba vế của ngưỡng ở ô cơ hội và các trạng thái của một lượt CI (không nạp skill quét hình thái — dòng descope ở sổ).

- Trục A — khoá: vắng · rỗng · khai đúng · khai sai khuôn · khai một phần [thước CE: luật «kho không bật thì như bản trước» của câu giao; crm và kit có khoá ngoài CI] → AC-1, AC-2, AC-10
- Trục B — lượt CI trên sha: chưa có và sha chưa lên PR · chưa có và sha là đầu PR · đang chạy · xong xanh · xong đỏ · chỉ ô không khai đỏ · hai lượt · lượt trên sha khác [thước CE: sáu vế `bat_khi` của hàng + số đo 11/25 lượt chỉ đỏ ô `gate`] → AC-4, AC-5, AC-6, AC-7, AC-11
- Trục C — ô: success · failure · skipped · cancelled · không khớp mẫu → AC-4, AC-5, AC-8
- Trục D — điểm của vòng: cuối S3 · sinh args · lượt chấm · sau lượt chấm (trong đợt: khoá s4 còn giữ / đã nhả) · thẻ · bước máy đã thông (`khong-can-nguoi.mjs`) → AC-1, AC-2, AC-3, AC-4, AC-6, AC-12
- Trục E — chiều đỏ [thước CE: luật khai sinh phép đo] → AC-9

- Later: làn ghim lại (`repin-lane.mjs`) đọc CI; bật khoá ở crm, Quỹ hàng, Inventory. Never: tự rơi về chạy tại máy khi GitHub hỏng.

## Đường đo

- Phút giữ khoá `s4` mỗi lượt chấm: dòng `gio-may` của run-log (khối `S4-DO-VONG`) — trước: ~73′ ở kho kit; AC-2 bảo đảm phần bộ test đã khai không còn trong lượt, AC-12 bảo đảm chờ CI không nằm trong khoá.
- Phút chờ lượt CI sau lượt chấm: `doc-ci.mjs` in số phút đã chờ ở dòng kết luận — AC-4, AC-6.

## Out of scope

- Ô bằng chứng đổi tên khỏi `gate` và luật bảo vệ nhánh từng kho — hạt giống `docs/plans/2026-12-05-hat-giong-o-bang-chung-doi-ten-khoi-gate.md` (chủ kho quyết ở Cổng Đáng).
- Bật khoá ở crm, Quỹ hàng, Inventory — vòng nâng kit của từng kho.
- Tự rơi về chạy bộ test tại máy khi GitHub hỏng — đường đảo là tắt khoá.
- Làn ghim lại (`repin-lane.mjs`) và đường nền hạ tầng đọc CI — vẫn chạy tại máy.

## Notes

- Thêm khoá cấu hình `feature_loop.suites_from_ci` (và `suites_from_ci_workflow`) là CỘNG — chủ kho phê đích danh ở Cổng Phạm vi (ADR 0018).
- Bật khoá cho chính kho kit cũng là CỘNG; bật thì lượt chấm của chính vòng này chạy theo cách mới.
- Ngoài-2 (máy định tuyến 2026-12-05, đề xuất S4 known-limits): Khi CI chờ quá lâu hai lần liền, người được gọi nhưng không có thẻ để đọc và ký, nên phải tự xem tình hình CI. — `plugins/acceptance-gate/scripts/gate-card.js`
- Ngoài-3 (máy định tuyến 2026-12-05, đề xuất S4 known-limits): Khi một ô CI bị bỏ qua, thẻ khuyên chạy lại vòng chấm dù chạy lại trên cùng bản mã không giúp được, và người không có ô ký đúng chỗ. — `plugins/feature-loop/scripts/doc-ci.mjs`
- Ngoài-5 (máy định tuyến 2026-12-05, đề xuất S4 known-limits): Phép kiểm kho không khai khoá chạy như bản cũ có thể vẫn xanh trong một số lỗi hiếm, nên bảo đảm này yếu hơn vẻ ngoài. — `tests/workflows/doc-ci.test.mjs`
- Ngoài-6 (máy định tuyến 2026-12-05, đề xuất S4 known-limits): Phép kiểm hồ sơ chấm từ trước có thể xanh dù bước máy đã thông bị hỏng, nên lỗi ở đường này có thể lọt. — `tests/workflows/doc-ci.test.mjs`
- Ngoài-7 (máy định tuyến 2026-12-05, đề xuất S4 known-limits): Phép kiểm xác nhận hệ thống không nâng phán quyết có thể xanh dù bước đọc CI chưa chạy tới nơi. — `tests/workflows/doc-ci.test.mjs`
- Ngoài-8 (máy định tuyến 2026-12-05, đề xuất S4 known-limits): Hướng dẫn trong quy trình vẫn nhắc đọc kết quả CI trước khi đánh dấu đã kiểm. Chỉ có phép kiểm thứ tự của bộ test hơi lỏng: nếu sau này ai dời khối hướng dẫn sang chỗ quá sớm trong quy trình, bộ test vẫn báo qua và có thể không ai phát hiện. — `_acceptance/bo-test-doc-tu-ci/rang/kho-kit.mjs`
- Ngoài-9 (máy định tuyến 2026-12-05, đề xuất S4 known-limits): Khi khai sai khuôn, phép kiểm chỉ chắc chắn thông báo nhắc tên khoá chứ chưa chắc nêu đúng dòng sai. — `tests/workflows/doc-ci.test.mjs`
- Known limits — chọn ở Cổng Bằng chứng 2026-12-05:
  - Ngoài-1: Kho có nhiều quy trình CI mà chưa khai quy trình nào chạy bộ test có thể bị hạ nhầm thành bị chặn và mất một lượt chấm; khai `suites_from_ci_workflow` để tránh.
  - Ngoài-2: Khi CI chờ quá lâu hai lần liền, người được gọi mà không có thẻ để đọc và ký, nên phải tự xem tình hình CI.
  - Ngoài-3: Khi lượt chấm bị hạ thành bị chặn, dòng bộ test đọc từ CI không lên ô cạnh gãy của thẻ.
  - Ngoài-5: Phép kiểm kho không khai khoá chạy như bản cũ thiếu đối chứng dương, nên có thể xanh trong vài lỗi hiếm.
  - Ngoài-6: Phép kiểm làn máy-đã-thông chấp nhận quá rộng mã thoát, nên lỗi ở đường này có thể lọt.
  - Ngoài-7: Phép kiểm «không nâng phán quyết» không ghim mã thoát của bước đọc CI.
  - Ngoài-8: Phép kiểm thứ tự khối hướng dẫn đọc CI trong quy trình còn lỏng, dời khối sang chỗ quá sớm vẫn qua.
  - Ngoài-9: Khi khai sai khuôn, phép kiểm chỉ chắc thông báo nhắc tên khoá, chưa chắc nêu đúng dòng sai.
- Ngoài-4 (chọn ở Cổng Bằng chứng 2026-12-05: mở hợp đồng mới) — ghi hạt giống `docs/plans/2026-12-05-hat-giong-doc-ci-chay-lai-cung-luot.md`, không tạo ô.
- Sau chữ ký, bước gộp PR #86 vấp lệnh gộp đọc CI của đầu nhánh cũ ngay sau khi đẩy — ghi hạt giống `docs/plans/2026-12-05-hat-giong-gop-doc-ci-cu-ngay-sau-day.md`, không tạo ô.
