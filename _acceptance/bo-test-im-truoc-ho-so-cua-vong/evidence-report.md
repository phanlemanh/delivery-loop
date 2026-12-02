---
schema_version: 2
feature_slug: bo-test-im-truoc-ho-so-cua-vong
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 3aad843116ad8c0cf2f4c1890e82235e4e511444
human_signoff:
---

# Evidence Report: bo-test-im-truoc-ho-so-cua-vong

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2 | AC-2 | test | PASS |
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E5 | AC-5 | script | PASS |
| E6 | AC-6 | test | PASS |
| E7 | AC-7 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-bo-test-im-truoc-ho-so-cua-vong-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh
  verified_at: 2026-12-02T14:34:12Z
  output: |
    cmd: bash _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh BT1,BT2,BT3
    Results: 3 passed, 0 failed

- eval: E2
  run_id: minted-bo-test-im-truoc-ho-so-cua-vong-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh
  verified_at: 2026-12-02T14:34:12Z
  output: |
    cmd: bash _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh BT1,BT2,BT3
    Results: 3 passed, 0 failed

- eval: E3
  run_id: minted-bo-test-im-truoc-ho-so-cua-vong-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh
  verified_at: 2026-12-02T14:34:12Z
  output: |
    cmd: bash _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh BT1,BT2,BT3
    Results: 3 passed, 0 failed

- eval: E4
  run_id: minted-bo-test-im-truoc-ho-so-cua-vong-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh
  verified_at: 2026-12-02T14:34:12Z
  output: |
    cmd: bash _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh BT4
    Results: 1 passed, 0 failed

- eval: E5
  run_id: minted-bo-test-im-truoc-ho-so-cua-vong-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh
  verified_at: 2026-12-02T14:34:12Z
  output: |
    cmd: bash _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh BT5
    Results: 1 passed, 0 failed

- eval: E6
  run_id: minted-bo-test-im-truoc-ho-so-cua-vong-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh
  verified_at: 2026-12-02T14:34:12Z
  output: |
    cmd: bash _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh BT6
    Results: 1 passed, 0 failed

- eval: E7
  run_id: minted-bo-test-im-truoc-ho-so-cua-vong-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh
  verified_at: 2026-12-02T14:34:12Z
  output: |
    cmd: bash _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh BT7
    Results: 1 passed, 0 failed

### Lệnh suite (hồi quy)

- cmd: bash tests/scripts/run-tests.sh --manh bash
  run_id: minted-bo-test-im-truoc-ho-so-cua-vong-SUITE-bash_tests_scripts_run_tests_sh_manh_bas-r1
  exit_code: 0
  verified_at: 2026-12-02T14:34:12Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:1/3
  run_id: bamky92h0
  exit_code: 0
  verified_at: 2026-12-02T14:34:12Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:2/3
  run_id: minted-bo-test-im-truoc-ho-so-cua-vong-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__376d1c-r1
  exit_code: 0
  verified_at: 2026-12-02T14:34:12Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:3/3
  run_id: minted-bo-test-im-truoc-ho-so-cua-vong-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__b44527-r1
  exit_code: 0
  verified_at: 2026-12-02T14:34:12Z

- cmd: bash tests/hooks/run-tests.sh
  run_id: minted-bo-test-im-truoc-ho-so-cua-vong-SUITE-bash_tests_hooks_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-12-02T14:34:12Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-bo-test-im-truoc-ho-so-cua-vong-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__d30305-r1
  exit_code: 0
  verified_at: 2026-12-02T14:34:12Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-bo-test-im-truoc-ho-so-cua-vong-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__838f95-r1
  exit_code: 0
  verified_at: 2026-12-02T14:34:12Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-bo-test-im-truoc-ho-so-cua-vong-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__513534-r1
  exit_code: 0
  verified_at: 2026-12-02T14:34:12Z

- cmd: bash tests/workflows/run-tests.sh
  run_id: minted-bo-test-im-truoc-ho-so-cua-vong-SUITE-bash_tests_workflows_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-12-02T14:34:12Z

- cmd: node plugins/acceptance-gate/scripts/product-map.mjs --root . --check
  run_id: minted-bo-test-im-truoc-ho-so-cua-vong-SUITE-node_plugins_acceptance_gate_scripts_pro-r1
  exit_code: 0
  verified_at: 2026-12-02T14:34:12Z

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-bo-test-im-truoc-ho-so-cua-vong-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-02T14:34:12Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — moi eval feature deu red tren baseline (co phan biet)

Baseline khong do:
- bash _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh BT1,BT2,BT3: bo qua baseline: tep _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c91f77cba05194f2f215da9129529ac7f82e08d3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh BT4: bo qua baseline: tep _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c91f77cba05194f2f215da9129529ac7f82e08d3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh BT5: bo qua baseline: tep _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c91f77cba05194f2f215da9129529ac7f82e08d3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh BT6: bo qua baseline: tep _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c91f77cba05194f2f215da9129529ac7f82e08d3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh BT7: bo qua baseline: tep _acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c91f77cba05194f2f215da9129529ac7f82e08d3 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: tat ca eval E1-E7 va cac lenh suite deu xanh; khong co judgment item cho nguoi.
