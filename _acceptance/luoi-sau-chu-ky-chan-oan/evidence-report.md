---
schema_version: 2
feature_slug: luoi-sau-chu-ky-chan-oan
verdict: PENDING-JUDGMENT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 5a6041be390e7efe5c63062f8d9d3769e99908e5
human_signoff:
ci_run: 49379548392 5a6041be390e7efe5c63062f8d9d3769e99908e5
---

# Evidence Report: luoi-sau-chu-ky-chan-oan

còn 1 mục trong hợp đồng chưa định đoạt — người quyết ở Cổng Bằng chứng

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2 | AC-2 | test | PASS |
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E5 | AC-5 | test | PASS |
| E6 | AC-6 | test | PASS |
| E7 | AC-7 | test | PASS |
| E8 | AC-8 | judgment | PASS (hội đồng đề xuất, chờ người điền human_override) |

## Evidence

- eval: E1
  run_id: minted-luoi-sau-chu-ky-chan-oan-E1-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luoi-sau-chu-ky-chan-oan/rang/chay.sh
  verified_at: 2026-12-14T20:00:56Z
  output: |
    LS-1: 1 ca xanh

- eval: E2
  run_id: minted-luoi-sau-chu-ky-chan-oan-E2-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luoi-sau-chu-ky-chan-oan/rang/chay.sh
  verified_at: 2026-12-14T20:00:56Z
  output: |
    LS-2: 1 ca xanh

- eval: E3
  run_id: minted-luoi-sau-chu-ky-chan-oan-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luoi-sau-chu-ky-chan-oan/rang/chay.sh
  verified_at: 2026-12-14T20:00:56Z
  output: |
    LS-3: 1 ca xanh

- eval: E4
  run_id: minted-luoi-sau-chu-ky-chan-oan-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luoi-sau-chu-ky-chan-oan/rang/chay.sh
  verified_at: 2026-12-14T20:00:56Z
  output: |
    LS-4: 1 ca xanh

- eval: E5
  run_id: minted-luoi-sau-chu-ky-chan-oan-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luoi-sau-chu-ky-chan-oan/rang/chay.sh
  verified_at: 2026-12-14T20:00:56Z
  output: |
    LS-5: 1 ca xanh

- eval: E6
  run_id: minted-luoi-sau-chu-ky-chan-oan-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luoi-sau-chu-ky-chan-oan/rang/chay.sh
  verified_at: 2026-12-14T20:00:56Z
  output: |
    LS-6: 1 ca xanh

- eval: E7
  run_id: minted-luoi-sau-chu-ky-chan-oan-E7-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luoi-sau-chu-ky-chan-oan/rang/chay.sh
  verified_at: 2026-12-14T20:00:56Z
  output: |
    LS-7: 1 ca xanh

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-luoi-sau-chu-ky-chan-oan-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r2
  exit_code: 0
  verified_at: 2026-12-14T20:00:56Z

### Phán quyết hội đồng (E8, judgment)

Đề xuất của hội đồng: PASS. Mục này chưa có người chốt nên chờ human_override.

- eval: E8
  judged_by: hội đồng judge (fresh context), ba góc nhìn
  proposal: PASS
  panel:
    - domain-correctness: PASS — CHANGELOG (mục «Chưa phát hành», dòng 16-39) và GUIDE (dòng 1751-1779) nói đủ bốn điều. (1) Lớp `[da-ky-cho-ghim-lai]` chỉ áp khi mọi tệp cũ có nội dung ở cây gộp trùng đỉnh nhánh chính, và «CI vẫn chặn gộp» tới khi ghim lại. (2) Lời chặn thêm đúng một dòng bảo tách commit và đẩy thành hai lệnh. (3) Khoá `tep_chu_ho_so` có dạng mục (tên tệp trơn, không `/`, không glob, không trùng tệp khuôn vật), mục sai bị bỏ kèm dòng NOTE, và kho không khai thì không đổi từng byte. (4) Luật cross-layer đọc mọi mã trong `criterion`. Không câu nào nói hồ sơ đã ký gộp được khi bằng chứng còn cũ: «không còn bị chặn đẩy» chỉ nói về móc đẩy, còn CI vẫn chặn gộp.
    - operational-feasibility: PASS — CHANGELOG (mục chưa phát hành) và GUIDE nói đủ bốn điều. (1) Lớp «đã ký, chờ ghim lại» chỉ cho qua khi mọi tệp cũ có nội dung ở cây gộp trùng đỉnh nhánh chính, và «CI vẫn chặn gộp» tới khi ghim lại. (2) Lời chặn thêm một dòng bảo tách commit và đẩy thành hai lệnh. (3) `tep_chu_ho_so` có dạng mục (tên tệp trơn, không trùng tệp khuôn vật), mục sai bị bỏ kèm NOTE, kho không khai thì không đổi byte nào. (4) Luật cross-layer đọc mọi mã trong danh sách. Không câu nào nói hồ sơ đã ký gộp được khi bằng chứng còn cũ.
    - spec-alignment: PASS — CHANGELOG (mục «Lưới sau chữ ký không chặn oan») và GUIDE (khối «Sau chữ ký — lưới không chặn oan») nói đủ bốn điều của AC-8. (1) Móc chỉ cho đẩy khi mọi tệp cũ có nội dung ở cây gộp trùng đỉnh nhánh chính, và «CI vẫn chặn gộp» tới khi ghim lại. (2) Có dòng gợi ý tách commit và đẩy thành hai lệnh, lệnh đẩy đơn giữ nguyên. (3) Khoá `tep_chu_ho_so` có dạng mục, mục sai bị bỏ kèm NOTE, kho không khai thì không đổi byte nào. (4) Luật cross-layer phủ mọi mã trong `criterion`. Không câu nào nói hồ sơ đã ký gộp được khi bằng chứng còn cũ: sự nới lỏng chỉ áp cho lần đẩy.
  human_override:  # chi nguoi ghi

### Bộ test đọc từ CI

Lượt CI 49379548392 trên 5a6041be390e7efe5c63062f8d9d3769e99908e5 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-49379548392-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-14T20:12:53.198Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 3/7, tests · scripts mjs 6/7, tests · scripts mjs 5/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7)
  run_id: ci-49379548392-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-14T20:12:53.198Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 3/7, tests · scripts mjs 6/7, tests · scripts mjs 5/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7)
  run_id: ci-49379548392-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-14T20:12:53.198Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 3/7, tests · scripts mjs 6/7, tests · scripts mjs 5/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7)
  run_id: ci-49379548392-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-14T20:12:53.198Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-49379548392-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-14T20:12:53.198Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-49379548392-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-14T20:12:53.198Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-49379548392-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-14T20:12:53.198Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-49379548392-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-14T20:12:53.198Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-49379548392-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-14T20:12:53.198Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-49379548392-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-14T20:12:53.198Z

## Known limits

## Ngoài hợp đồng

Có mục ngoài hợp đồng đang chờ người quyết ở Cổng Bằng chứng, xem review-findings.md (mục «Ngoài hợp đồng — người quyết ở Gate 2»).

## Analyst

carried tu round 1 — baseline khong do lai round nay

Eval không-phân-biệt: không có. Bảy eval máy ghi baseline n-a vì round này không đo lại baseline (evals.yaml không đổi từ lần đo cuối ở round 1). Lệnh suite xanh cả hai phía là regression-guard bình thường, không liệt kê.

## Variance

none — every multi-run eval is uniform (mọi eval chạy một lần, xác định)

## Iterations

Round 1: lượt chấm REJECT — cờ paths chỉ bật ở kho bật bộ lọc, ca MT-3 neo lượt chấm cuối. Đã sửa, bù sổ giới hạn, đọc lượt CI và ghim lại hai hồ sơ phụ thuộc.
Round 2: bảy eval máy xanh, lệnh suite xanh; E8 do hội đồng đề xuất PASS, chờ người chốt. Verdict PENDING-JUDGMENT.
