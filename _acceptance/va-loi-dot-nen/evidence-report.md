---
schema_version: 2
feature_slug: va-loi-dot-nen
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: abac53ef5b828f7e61e125949a818915a3c3441c
human_signoff:
---

# Evidence Report: va-loi-dot-nen

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2 | AC-2 | test | PASS |
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E5 | AC-5 | test | PASS |
| E6 | AC-6 | test | PASS |
| E7 | AC-7 | test | PASS |
| E8 | AC-8 | script | PASS |
| E9 | AC-9 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-va-loi-dot-nen-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-loi-dot-nen/rang/chay.sh
  verified_at: 2026-11-28T16:07:10Z
  output: |
    chay.sh AC-1: đạt (9 ca)

- eval: E2
  run_id: minted-va-loi-dot-nen-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-loi-dot-nen/rang/chay.sh
  verified_at: 2026-11-28T16:07:10Z
  output: |
    chay.sh AC-2: đạt (4 ca)

- eval: E3
  run_id: minted-va-loi-dot-nen-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-loi-dot-nen/rang/chay.sh
  verified_at: 2026-11-28T16:07:10Z
  output: |
    chay.sh AC-3: đạt (5 ca)

- eval: E4
  run_id: minted-va-loi-dot-nen-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-loi-dot-nen/rang/chay.sh
  verified_at: 2026-11-28T16:07:10Z
  output: |
    chay.sh AC-4: đạt (4 ca)

- eval: E5
  run_id: minted-va-loi-dot-nen-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-loi-dot-nen/rang/chay.sh
  verified_at: 2026-11-28T16:07:10Z
  output: |
    chay.sh AC-5: đạt (7 ca)

- eval: E6
  run_id: minted-va-loi-dot-nen-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-loi-dot-nen/rang/chay.sh
  verified_at: 2026-11-28T16:07:10Z
  output: |
    chay.sh AC-6: đạt (3 ca)

- eval: E7
  run_id: minted-va-loi-dot-nen-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-loi-dot-nen/rang/chay.sh
  verified_at: 2026-11-28T16:07:10Z
  output: |
    chay.sh AC-7: đạt (5 ca)

- eval: E8
  run_id: minted-va-loi-dot-nen-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-loi-dot-nen/rang/chay.sh
  verified_at: 2026-11-28T16:07:10Z
  output: |
    AC-8: đạt (3 điều, 3 bản tiêm đỏ đúng thông điệp)

- eval: E9
  run_id: minted-va-loi-dot-nen-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-loi-dot-nen/rang/chay.sh
  verified_at: 2026-11-28T16:07:10Z
  output: |
    chay.sh AC-9: đạt (3 ca)

### Lệnh suite (hồi quy)

- cmd: bash tests/scripts/run-tests.sh --manh bash
  run_id: minted-va-loi-dot-nen-SUITE-bash_tests_scripts_run_tests_sh_manh_bas-r1
  exit_code: 0
  verified_at: 2026-11-28T16:07:10Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:1/3
  run_id: minted-va-loi-dot-nen-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__c1a79c-r1
  exit_code: 0
  verified_at: 2026-11-28T16:07:10Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:2/3
  run_id: minted-va-loi-dot-nen-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__376d1c-r1
  exit_code: 0
  verified_at: 2026-11-28T16:07:10Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:3/3
  run_id: minted-va-loi-dot-nen-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__b44527-r1
  exit_code: 0
  verified_at: 2026-11-28T16:07:10Z

- cmd: bash tests/hooks/run-tests.sh
  run_id: minted-va-loi-dot-nen-SUITE-bash_tests_hooks_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-11-28T16:07:10Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-va-loi-dot-nen-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__d30305-r1
  exit_code: 0
  verified_at: 2026-11-28T16:07:10Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-va-loi-dot-nen-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__838f95-r1
  exit_code: 0
  verified_at: 2026-11-28T16:07:10Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-va-loi-dot-nen-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__513534-r1
  exit_code: 0
  verified_at: 2026-11-28T16:07:10Z

- cmd: bash tests/workflows/run-tests.sh
  run_id: minted-va-loi-dot-nen-SUITE-bash_tests_workflows_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-11-28T16:07:10Z

- cmd: node plugins/acceptance-gate/scripts/product-map.mjs --root . --check
  run_id: minted-va-loi-dot-nen-SUITE-node_plugins_acceptance_gate_scripts_pro-r1
  exit_code: 0
  verified_at: 2026-11-28T16:07:10Z

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-va-loi-dot-nen-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-11-28T16:07:10Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — moi eval feature deu red tren baseline (co phan biet)

### Baseline khong do

- bash _acceptance/va-loi-dot-nen/rang/chay.sh AC-1: bo qua baseline: tep _acceptance/va-loi-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c3ecef50ae97333db4f2375304869371d5987b5c — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/va-loi-dot-nen/rang/chay.sh AC-2: bo qua baseline: tep _acceptance/va-loi-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c3ecef50ae97333db4f2375304869371d5987b5c — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/va-loi-dot-nen/rang/chay.sh AC-3: bo qua baseline: tep _acceptance/va-loi-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c3ecef50ae97333db4f2375304869371d5987b5c — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/va-loi-dot-nen/rang/chay.sh AC-4: bo qua baseline: tep _acceptance/va-loi-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c3ecef50ae97333db4f2375304869371d5987b5c — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/va-loi-dot-nen/rang/chay.sh AC-5: bo qua baseline: tep _acceptance/va-loi-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c3ecef50ae97333db4f2375304869371d5987b5c — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/va-loi-dot-nen/rang/chay.sh AC-6: bo qua baseline: tep _acceptance/va-loi-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c3ecef50ae97333db4f2375304869371d5987b5c — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/va-loi-dot-nen/rang/chay.sh AC-7: bo qua baseline: tep _acceptance/va-loi-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c3ecef50ae97333db4f2375304869371d5987b5c — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/va-loi-dot-nen/rang/chay.sh AC-8: bo qua baseline: tep _acceptance/va-loi-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c3ecef50ae97333db4f2375304869371d5987b5c — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/va-loi-dot-nen/rang/chay.sh AC-9: bo qua baseline: tep _acceptance/va-loi-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c3ecef50ae97333db4f2375304869371d5987b5c — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: E1…E9 đều đạt, ba suite xanh. Không có eval nào cần quay lại sửa.
