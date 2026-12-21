---
schema_version: 2
feature_slug: luot-cham-khong-xanh-gia
verdict: PENDING-JUDGMENT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 24e71318cef33fbf924bb692ca6d09ccbd405998
human_signoff:
ci_run: 50717116220 24e71318cef33fbf924bb692ca6d09ccbd405998
---

# Evidence Report: luot-cham-khong-xanh-gia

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
| E8 | AC-8 | test | PASS |
| E9 | AC-9 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-luot-cham-khong-xanh-gia-E1-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:51:21Z
  output: |
    XG-1: 1 ca xanh

- eval: E2
  run_id: minted-luot-cham-khong-xanh-gia-E2-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:51:21Z
  output: |
    XG-2: 1 ca xanh

- eval: E3
  run_id: minted-luot-cham-khong-xanh-gia-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:51:21Z
  output: |
    XG-3: 2 ca xanh

- eval: E4
  run_id: minted-luot-cham-khong-xanh-gia-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:51:21Z
  output: |
    XG-4: 2 ca xanh

- eval: E5
  run_id: minted-luot-cham-khong-xanh-gia-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:51:21Z
  output: |
    XG-5: 1 ca xanh

- eval: E6
  run_id: minted-luot-cham-khong-xanh-gia-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:51:21Z
  output: |
    XG-6: 2 ca xanh

- eval: E7
  run_id: minted-luot-cham-khong-xanh-gia-E7-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:51:21Z
  output: |
    XG-7: 1 ca xanh

- eval: E8
  run_id: minted-luot-cham-khong-xanh-gia-E8-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:51:21Z
  output: |
    XG-8: 1 ca xanh

- eval: E9
  run_id: minted-luot-cham-khong-xanh-gia-E9-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:51:21Z
  output: |
    XG-9: 1 ca xanh

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-luot-cham-khong-xanh-gia-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r2
  exit_code: 0
  verified_at: 2026-12-21T02:51:21Z

### Bộ test đọc từ CI

Lượt CI 50717116220 trên 24e71318cef33fbf924bb692ca6d09ccbd405998 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-50717116220-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-21T03:13:40.492Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 1/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 4/7)
  run_id: ci-50717116220-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-21T03:13:40.492Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 1/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 4/7)
  run_id: ci-50717116220-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-21T03:13:40.492Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 1/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 4/7)
  run_id: ci-50717116220-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-21T03:13:40.492Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-50717116220-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-21T03:13:40.492Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-50717116220-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-21T03:13:40.492Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-50717116220-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-21T03:13:40.492Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-50717116220-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-21T03:13:40.492Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-50717116220-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-21T03:13:40.492Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-50717116220-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-21T03:13:40.492Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay.

Baseline không đo: evals.yaml không đổi kể từ lần đo baseline cuối (round 1), nên mọi eval ghi n-a.

Eval không phân biệt (xanh cả bản HEAD lẫn baseline): không có.

## Variance

none — mọi eval đều deterministic (runs 1), không eval nào có pass_rate lẫn.

## Iterations

Round 1: lượt chấm REJECT, sáu cụm lỗi trong hợp đồng. Trả về sửa; thêm ca đỏ, siết năm ca đo lỏng.
Round 2: chín eval xanh, lệnh suite xanh; còn một mục trong hợp đồng (AC-5, khoá bộ test ở lần thử lại lượt ≥ 2) và các mục ngoài hợp đồng chờ người quyết ở Cổng 2, nên phán quyết là PENDING-JUDGMENT.
