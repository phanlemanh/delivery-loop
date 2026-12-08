---
schema_version: 2
feature_slug: lenh-gop-di-tron-duong
verdict: REJECT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: d9ffe0dd3991e8c8633f4e707869ec3926466024
human_signoff:
ci_run: 48087175640 d9ffe0dd3991e8c8633f4e707869ec3926466024
---

# Evidence Report: lenh-gop-di-tron-duong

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

## Evidence

- eval: E1
  run_id: minted-lenh-gop-di-tron-duong-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T14:58:49Z
  output: |
    chay.sh AC-1: đạt (2 ca)

- eval: E2
  run_id: minted-lenh-gop-di-tron-duong-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T14:58:49Z
  output: |
    chay.sh AC-2: đạt (3 ca)

- eval: E3
  run_id: minted-lenh-gop-di-tron-duong-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T14:58:49Z
  output: |
    chay.sh AC-3: đạt (2 ca)

- eval: E4
  run_id: minted-lenh-gop-di-tron-duong-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T14:58:49Z
  output: |
    chay.sh AC-4: đạt (4 ca)

- eval: E5
  run_id: minted-lenh-gop-di-tron-duong-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T14:58:49Z
  output: |
    chay.sh AC-5: đạt (7 ca)

- eval: E6
  run_id: minted-lenh-gop-di-tron-duong-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T14:58:49Z
  output: |
    chay.sh AC-6: đạt (5 ca)

- eval: E7
  run_id: minted-lenh-gop-di-tron-duong-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T14:58:49Z
  output: |
    chay.sh AC-7: đạt (6 ca)

- eval: E8
  run_id: minted-lenh-gop-di-tron-duong-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T14:58:49Z
  output: |
    chay.sh AC-8: đạt (3 ca)

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-lenh-gop-di-tron-duong-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-08T14:58:49Z

### Bộ test đọc từ CI

Lượt CI 48087175640 trên d9ffe0dd3991e8c8633f4e707869ec3926466024 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48087175640-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-08T15:08:42.396Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 5/7)
  run_id: ci-48087175640-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-08T15:08:42.396Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 5/7)
  run_id: ci-48087175640-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-08T15:08:42.396Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 5/7)
  run_id: ci-48087175640-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-08T15:08:42.396Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48087175640-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-08T15:08:42.396Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48087175640-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-08T15:08:42.396Z
- khoá executors.test.plugins_vung_2: đỏ — «tests · plugins vung 2» failure
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48087175640-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-08T15:08:42.396Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48087175640-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-08T15:08:42.396Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48087175640-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-08T15:08:42.396Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — mọi eval feature đều không đo được trên baseline (n-a), không có eval nào xanh ở cả hai phía.

### Baseline khong do

- bash _acceptance/lenh-gop-di-tron-duong/rang/chay.sh AC-1: bo qua baseline: tep _acceptance/lenh-gop-di-tron-duong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 9de81fdc557efb0ffe1a5b75c8abde16bcdc1ee3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-di-tron-duong/rang/chay.sh AC-2: bo qua baseline: tep _acceptance/lenh-gop-di-tron-duong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 9de81fdc557efb0ffe1a5b75c8abde16bcdc1ee3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-di-tron-duong/rang/chay.sh AC-3: bo qua baseline: tep _acceptance/lenh-gop-di-tron-duong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 9de81fdc557efb0ffe1a5b75c8abde16bcdc1ee3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-di-tron-duong/rang/chay.sh AC-4: bo qua baseline: tep _acceptance/lenh-gop-di-tron-duong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 9de81fdc557efb0ffe1a5b75c8abde16bcdc1ee3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-di-tron-duong/rang/chay.sh AC-5: bo qua baseline: tep _acceptance/lenh-gop-di-tron-duong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 9de81fdc557efb0ffe1a5b75c8abde16bcdc1ee3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-di-tron-duong/rang/chay.sh AC-6: bo qua baseline: tep _acceptance/lenh-gop-di-tron-duong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 9de81fdc557efb0ffe1a5b75c8abde16bcdc1ee3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-di-tron-duong/rang/chay.sh AC-7: bo qua baseline: tep _acceptance/lenh-gop-di-tron-duong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 9de81fdc557efb0ffe1a5b75c8abde16bcdc1ee3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-di-tron-duong/rang/chay.sh AC-8: bo qua baseline: tep _acceptance/lenh-gop-di-tron-duong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 9de81fdc557efb0ffe1a5b75c8abde16bcdc1ee3 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: E1–E8 đạt, không eval nào đỏ.
