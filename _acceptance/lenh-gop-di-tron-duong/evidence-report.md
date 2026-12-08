---
schema_version: 2
feature_slug: lenh-gop-di-tron-duong
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 44797860346514f538f1b01f41329cbab1f25540
human_signoff:
ci_run: 48098869144 44797860346514f538f1b01f41329cbab1f25540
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
  run_id: minted-lenh-gop-di-tron-duong-E1-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T17:47:29Z
  output: |
    chay.sh AC-1: đạt (2 ca)

- eval: E2
  run_id: minted-lenh-gop-di-tron-duong-E2-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T17:47:29Z
  output: |
    chay.sh AC-2: đạt (3 ca)

- eval: E3
  run_id: minted-lenh-gop-di-tron-duong-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T17:47:29Z
  output: |
    chay.sh AC-3: đạt (2 ca)

- eval: E4
  run_id: minted-lenh-gop-di-tron-duong-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T17:47:29Z
  output: |
    chay.sh AC-4: đạt (4 ca)

- eval: E5
  run_id: minted-lenh-gop-di-tron-duong-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T17:47:29Z
  output: |
    chay.sh AC-5: đạt (8 ca)

- eval: E6
  run_id: minted-lenh-gop-di-tron-duong-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T17:47:29Z
  output: |
    chay.sh AC-6: đạt (5 ca)

- eval: E7
  run_id: minted-lenh-gop-di-tron-duong-E7-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T17:47:29Z
  output: |
    chay.sh AC-7: đạt (6 ca)

- eval: E8
  run_id: minted-lenh-gop-di-tron-duong-E8-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T17:47:29Z
  output: |
    chay.sh AC-8: đạt (3 ca)

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-lenh-gop-di-tron-duong-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r2
  exit_code: 0
  verified_at: 2026-12-08T17:47:29Z

### Bộ test đọc từ CI

Lượt CI 48098869144 trên 44797860346514f538f1b01f41329cbab1f25540 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48098869144-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-08T17:56:57.706Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 1/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7)
  run_id: ci-48098869144-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-08T17:56:57.706Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 1/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7)
  run_id: ci-48098869144-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-08T17:56:57.706Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 1/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7)
  run_id: ci-48098869144-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-08T17:56:57.706Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48098869144-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-08T17:56:57.706Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48098869144-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-08T17:56:57.706Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-48098869144-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-08T17:56:57.706Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48098869144-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-08T17:56:57.706Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48098869144-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-08T17:56:57.706Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48098869144-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-08T17:56:57.706Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay (evals.yaml khong doi tu lan baseline cuoi). Moi eval ghi baseline n-a vi round nay khong do.

Eval khong-phan-biet: none

## Variance

none — moi eval deu deterministic (runs 1), khong eval nao co phuong sai.

## Iterations

Round 1: chi tiet nam trong lich su round truoc (khong dung lai o day).
Round 2: E1-E8 deu dat, lenh suite dat; khong eval nao hong.
