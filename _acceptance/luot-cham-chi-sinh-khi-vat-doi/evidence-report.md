---
schema_version: 2
feature_slug: luot-cham-chi-sinh-khi-vat-doi
verdict: REJECT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 94d13765fc63630d44f2fd44f8f4378be845919e
human_signoff:
ci_run: 50867495394 94d13765fc63630d44f2fd44f8f4378be845919e
---

# Evidence Report: luot-cham-chi-sinh-khi-vat-doi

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
| E10 | AC-10 | script | PASS |
| E11 | AC-6 | test | PASS |
| E12 | AC-11 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-luot-cham-chi-sinh-khi-vat-doi-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh
  verified_at: 2026-12-21T18:18:00Z
  output: |
    PASS: [CM1]

- eval: E2
  run_id: minted-luot-cham-chi-sinh-khi-vat-doi-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh
  verified_at: 2026-12-21T18:18:00Z
  output: |
    PASS: [CM2]

- eval: E3
  run_id: minted-luot-cham-chi-sinh-khi-vat-doi-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh
  verified_at: 2026-12-21T18:18:00Z
  output: |
    PASS: [CM3]

- eval: E4
  run_id: minted-luot-cham-chi-sinh-khi-vat-doi-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh
  verified_at: 2026-12-21T18:18:00Z
  output: |
    PASS: [CM4]

- eval: E5
  run_id: minted-luot-cham-chi-sinh-khi-vat-doi-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh
  verified_at: 2026-12-21T18:18:00Z
  output: |
    PASS: [CM5]

- eval: E6
  run_id: minted-luot-cham-chi-sinh-khi-vat-doi-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh
  verified_at: 2026-12-21T18:18:00Z
  output: |
    PASS: [CM6]

- eval: E7
  run_id: minted-luot-cham-chi-sinh-khi-vat-doi-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh
  verified_at: 2026-12-21T18:18:00Z
  output: |
    PASS: [CM7]

- eval: E8
  run_id: minted-luot-cham-chi-sinh-khi-vat-doi-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh
  verified_at: 2026-12-21T18:18:00Z
  output: |
    PASS: [CM8]

- eval: E9
  run_id: minted-luot-cham-chi-sinh-khi-vat-doi-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh
  verified_at: 2026-12-21T18:18:00Z
  output: |
    PASS: [CM9]

- eval: E10
  run_id: minted-luot-cham-chi-sinh-khi-vat-doi-E10-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh
  verified_at: 2026-12-21T18:18:00Z
  output: |
    PASS: [CM10]

- eval: E11
  run_id: minted-luot-cham-chi-sinh-khi-vat-doi-E11-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh
  verified_at: 2026-12-21T18:18:00Z
  output: |
    PASS: [CM-DOT]

- eval: E12
  run_id: minted-luot-cham-chi-sinh-khi-vat-doi-E12-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh
  verified_at: 2026-12-21T18:18:00Z
  output: |
    PASS: [CM11]

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-luot-cham-chi-sinh-khi-vat-doi-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-21T18:18:00Z

### Bộ test đọc từ CI

Lượt CI 50867495394 trên 94d13765fc63630d44f2fd44f8f4378be845919e — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-50867495394-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-21T18:28:34.885Z
- khoá executors.test.scripts_mjs_1: đỏ — «tests · scripts mjs 4/7» failure
- khoá executors.test.scripts_mjs_2: đỏ — «tests · scripts mjs 4/7» failure
- khoá executors.test.scripts_mjs_3: đỏ — «tests · scripts mjs 4/7» failure
- khoá executors.test.hooks: đỏ — «tests · hooks + workflows + ban do» failure
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-50867495394-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-21T18:28:34.885Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-50867495394-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-21T18:28:34.885Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-50867495394-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-21T18:28:34.885Z
- khoá executors.test.workflows: đỏ — «tests · hooks + workflows + ban do» failure
- khoá executors.script.product_map: đỏ — «tests · hooks + workflows + ban do» failure

## Known limits

## Ngoài hợp đồng

## Analyst

none — không eval nào được ghi là xanh trên cả baseline lẫn HEAD (mọi eval của feature đều là eval mới, baseline không đo được, lý do ở mục dưới).

Baseline khong do
- bash _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh CM1: bo qua baseline: tep _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh CM2: bo qua baseline: tep _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh CM3: bo qua baseline: tep _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh CM4: bo qua baseline: tep _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh CM5: bo qua baseline: tep _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh CM6: bo qua baseline: tep _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh CM7: bo qua baseline: tep _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh CM8: bo qua baseline: tep _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh CM9: bo qua baseline: tep _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh CM10: bo qua baseline: tep _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh CM-DOT: bo qua baseline: tep _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh CM11: bo qua baseline: tep _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: E1–E12 đều đạt, không eval nào hỏng; không có mục cần người chốt.
