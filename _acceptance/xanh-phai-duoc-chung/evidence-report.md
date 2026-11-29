---
schema_version: 2
feature_slug: xanh-phai-duoc-chung
verdict: REJECT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: ee21e6e4bee8eddeac7c9dc9987c691c0a91d85d
human_signoff:
---

# Evidence Report: xanh-phai-duoc-chung

Verdict REJECT vì một lệnh suite hồi quy không gắn eval nào (`tests/plugins/run-tests.sh --manh vung:3`) đỏ ở ca P179; cả 11 eval của hợp đồng đều đạt. Chi tiết ở mục «Lệnh suite (hồi quy)».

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
| E10 | AC-10 | test | PASS |
| E11 | AC-11 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-xanh-phai-duoc-chung-E1-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T04:46:51Z
  output: |
    chay.sh AC-1: đạt (11 ca)

- eval: E2
  run_id: minted-xanh-phai-duoc-chung-E2-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T04:46:51Z
  output: |
    chay.sh AC-2: đạt (5 ca)

- eval: E3
  run_id: minted-xanh-phai-duoc-chung-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T04:46:51Z
  output: |
    chay.sh AC-3: đạt (4 ca)

- eval: E4
  run_id: minted-xanh-phai-duoc-chung-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T04:46:51Z
  output: |
    chay.sh AC-4: đạt (5 ca)

- eval: E5
  run_id: minted-xanh-phai-duoc-chung-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T04:46:51Z
  output: |
    chay.sh AC-5: đạt (12 ca)

- eval: E6
  run_id: minted-xanh-phai-duoc-chung-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T04:46:51Z
  output: |
    chay.sh AC-6: đạt (3 ca)

- eval: E7
  run_id: minted-xanh-phai-duoc-chung-E7-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T04:46:51Z
  output: |
    chay.sh AC-7: đạt (8 ca)

- eval: E8
  run_id: minted-xanh-phai-duoc-chung-E8-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T04:46:51Z
  output: |
    chay.sh AC-8: đạt (4 ca)

- eval: E9
  run_id: minted-xanh-phai-duoc-chung-E9-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T04:46:51Z
  output: |
    chay.sh AC-9: đạt (3 ca)

- eval: E10
  run_id: minted-xanh-phai-duoc-chung-E10-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T04:46:51Z
  output: |
    chay.sh AC-10: đạt (6 ca)

- eval: E11
  run_id: minted-xanh-phai-duoc-chung-E11-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T04:46:51Z
  output: |
    chay.sh AC-11: đạt (5 ca)

### Lệnh suite (hồi quy)

- cmd: bash tests/scripts/run-tests.sh --manh bash
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_scripts_run_tests_sh_manh_bas-r2
  exit_code: 0
  verified_at: 2026-11-29T04:46:51Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:1/3
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__c1a79c-r2
  exit_code: 0
  verified_at: 2026-11-29T04:46:51Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:2/3
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__376d1c-r2
  exit_code: 0
  verified_at: 2026-11-29T04:46:51Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:3/3
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__b44527-r2
  exit_code: 0
  verified_at: 2026-11-29T04:46:51Z

- cmd: bash tests/hooks/run-tests.sh
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_hooks_run_tests_sh-r2
  exit_code: 0
  verified_at: 2026-11-29T04:46:51Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__d30305-r2
  exit_code: 0
  verified_at: 2026-11-29T04:46:51Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__838f95-r2
  exit_code: 0
  verified_at: 2026-11-29T04:46:51Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__513534-r2
  exit_code: 1
  verified_at: 2026-11-29T04:46:51Z
  output: |
    FAIL: P179 [MBC] E6 ledger known-limits: dem tu corpus + bat bien hang + quan he >=
    Results: 1 failed

- cmd: bash tests/workflows/run-tests.sh
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_workflows_run_tests_sh-r2
  exit_code: 0
  verified_at: 2026-11-29T04:46:51Z

- cmd: node plugins/acceptance-gate/scripts/product-map.mjs --root . --check
  run_id: minted-xanh-phai-duoc-chung-SUITE-node_plugins_acceptance_gate_scripts_pro-r2
  exit_code: 0
  verified_at: 2026-11-29T04:46:51Z

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-xanh-phai-duoc-chung-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r2
  exit_code: 0
  verified_at: 2026-11-29T04:46:51Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay

Không có eval không-phân-biệt cần liệt kê. Baseline không đo lại ở round này (evals.yaml không đổi từ lần đo cuối ở round 1); field baseline của từng eval ghi n-a.

Lệnh suite không gắn eval: một lệnh đỏ, `tests/plugins/run-tests.sh --manh vung:3` (ca P179, ledger known-limits). Lệnh này không thuộc eval nào nên `failed_evals` để trống, nhưng nó đủ để verdict là REJECT.

Panel hội đồng: không có judgment item nào trong hợp đồng này; không có panel nào được đề xuất.

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: lượt chấm 1 trả về hai mục sai trong hợp đồng (AC-5); đã sửa ở commit ee21e6e4. Returned to implementation.
Round 2: 11/11 eval đạt, nhưng lệnh suite vung:3 đỏ ở ca P179 (không gắn eval). REJECT.
