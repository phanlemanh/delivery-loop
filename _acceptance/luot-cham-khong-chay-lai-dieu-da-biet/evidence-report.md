---
schema_version: 2
feature_slug: luot-cham-khong-chay-lai-dieu-da-biet
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: bb894245a1a72725689f08c82de1cf3f2c091ea9
human_signoff: Phan Le Manh 2026-12-03
---

# Evidence Report: luot-cham-khong-chay-lai-dieu-da-biet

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
| E9 | AC-9 | script | PASS |
| E10 | AC-10 | script | PASS |

## Evidence

- eval: E1
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh
  verified_at: 2026-12-03T04:24:55Z
  output: |
    Lenh chung voi E2, E3 (chay.sh LC1,LC2,LC3); duoi dau ra cua lenh:
    PASS: [LC3]

- eval: E2
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh
  verified_at: 2026-12-03T04:24:55Z
  output: |
    Lenh chung voi E1, E3 (chay.sh LC1,LC2,LC3); duoi dau ra cua lenh:
    PASS: [LC3]

- eval: E3
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh
  verified_at: 2026-12-03T04:24:55Z
  output: |
    PASS: [LC3]

- eval: E4
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh
  verified_at: 2026-12-03T04:24:55Z
  output: |
    Lenh chung voi E5 (chay.sh LC4,LC5); duoi dau ra cua lenh:
    PASS: [LC5]

- eval: E5
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh
  verified_at: 2026-12-03T04:24:55Z
  output: |
    PASS: [LC5]

- eval: E6
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh
  verified_at: 2026-12-03T04:24:55Z
  output: |
    PASS: [LC6]

- eval: E7
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh
  verified_at: 2026-12-03T04:24:55Z
  output: |
    PASS: [LC7]

- eval: E8
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh
  verified_at: 2026-12-03T04:24:55Z
  output: |
    PASS: [LC8]

- eval: E9
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh
  verified_at: 2026-12-03T04:24:55Z
  output: |
    PASS: [LC9]

- eval: E10
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-E10-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh
  verified_at: 2026-12-03T04:24:55Z
  output: |
    PASS: [LC10]

### Lệnh suite (hồi quy)

- cmd: bash tests/scripts/run-tests.sh --manh bash
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-SUITE-bash_tests_scripts_run_tests_sh_manh_bas-r1
  exit_code: 0
  verified_at: 2026-12-03T04:24:55Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:1/3
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__c1a79c-r1
  exit_code: 0
  verified_at: 2026-12-03T04:24:55Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:2/3
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__376d1c-r1
  exit_code: 0
  verified_at: 2026-12-03T04:24:55Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:3/3
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__b44527-r1
  exit_code: 0
  verified_at: 2026-12-03T04:24:55Z

- cmd: bash tests/hooks/run-tests.sh
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-SUITE-bash_tests_hooks_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-12-03T04:24:55Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__d30305-r1
  exit_code: 0
  verified_at: 2026-12-03T04:24:55Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__838f95-r1
  exit_code: 0
  verified_at: 2026-12-03T04:24:55Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__513534-r1
  exit_code: 0
  verified_at: 2026-12-03T04:24:55Z

- cmd: bash tests/workflows/run-tests.sh
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-SUITE-bash_tests_workflows_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-12-03T04:24:55Z

- cmd: node plugins/acceptance-gate/scripts/product-map.mjs --root . --check
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-SUITE-node_plugins_acceptance_gate_scripts_pro-r1
  exit_code: 0
  verified_at: 2026-12-03T04:24:55Z

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-luot-cham-khong-chay-lai-dieu-da-biet-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-03T04:24:55Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — mọi eval feature đều red trên baseline (có phân biệt) không áp dụng được: baseline của cả mười eval là n-a (xem "Baseline khong do" bên dưới), nên không eval nào được xác nhận là phân biệt hay không phân biệt bằng A/B.

Baseline khong do:
- bash _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh LC1,LC2,LC3: bo qua baseline: tep _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ae30772f7e673bc3d1df6b5af36bdfc60944870c — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh LC4,LC5: bo qua baseline: tep _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ae30772f7e673bc3d1df6b5af36bdfc60944870c — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh LC6: bo qua baseline: tep _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ae30772f7e673bc3d1df6b5af36bdfc60944870c — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh LC7: bo qua baseline: tep _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ae30772f7e673bc3d1df6b5af36bdfc60944870c — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh LC8: bo qua baseline: tep _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ae30772f7e673bc3d1df6b5af36bdfc60944870c — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh LC9: bo qua baseline: tep _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ae30772f7e673bc3d1df6b5af36bdfc60944870c — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh LC10: bo qua baseline: tep _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ae30772f7e673bc3d1df6b5af36bdfc60944870c — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform (mọi eval chạy một lần, deterministic, đều đạt)

## Iterations

Round 1: E1–E10 đều đạt, không eval nào thất bại; verdict PASS.
