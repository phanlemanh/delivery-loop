---
schema_version: 2
feature_slug: va-dieu-phoi-sau-dot-nen
verdict: REJECT
failed_evals: ["E10"]
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 5ec5b7e03e5ca3e64bae9406c7417021eb0f8c1f
human_signoff:
---

# Evidence Report: va-dieu-phoi-sau-dot-nen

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
| E10 | AC-10 | script | FAIL |

## Evidence

- eval: E1
  run_id: minted-va-dieu-phoi-sau-dot-nen-E1-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T11:17:24Z
  output: |
    VD-1: 1 ca xanh

- eval: E2
  run_id: minted-va-dieu-phoi-sau-dot-nen-E2-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T11:17:24Z
  output: |
    VD-2: 1 ca xanh

- eval: E3
  run_id: minted-va-dieu-phoi-sau-dot-nen-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T11:17:24Z
  output: |
    VD-3: 1 ca xanh

- eval: E4
  run_id: minted-va-dieu-phoi-sau-dot-nen-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T11:17:24Z
  output: |
    VD-4: 1 ca xanh

- eval: E5
  run_id: minted-va-dieu-phoi-sau-dot-nen-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T11:17:24Z
  output: |
    VD-5: 1 ca xanh

- eval: E6
  run_id: minted-va-dieu-phoi-sau-dot-nen-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T11:17:24Z
  output: |
    VD-6: 1 ca xanh

- eval: E7
  run_id: minted-va-dieu-phoi-sau-dot-nen-E7-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T11:17:24Z
  output: |
    VD-7: 1 ca xanh

- eval: E8
  run_id: minted-va-dieu-phoi-sau-dot-nen-E8-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T11:17:24Z
  output: |
    VD-8: 1 ca xanh

- eval: E9
  run_id: minted-va-dieu-phoi-sau-dot-nen-E9-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T11:17:24Z
  output: |
    VD-9: 1 ca xanh

- eval: E10
  run_id: minted-va-dieu-phoi-sau-dot-nen-E10-r2
  exit_code: 1
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/suite.sh
  verified_at: 2026-11-30T11:17:24Z
  output: |
    not ok 662 - GT-07 tin-tu-den
    # tests 800
    # pass 799
    # fail 1

### Lệnh suite (hồi quy)

- cmd: bash tests/scripts/run-tests.sh --manh bash
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-bash_tests_scripts_run_tests_sh_manh_bas-r2
  exit_code: 0
  verified_at: 2026-11-30T11:17:24Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:1/3
  run_id: b1iwq7bs3
  exit_code: 0
  verified_at: 2026-11-30T11:17:24Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:2/3
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__376d1c-r2
  exit_code: 0
  verified_at: 2026-11-30T11:17:24Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:3/3
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__b44527-r2
  exit_code: 0
  verified_at: 2026-11-30T11:17:24Z

- cmd: bash tests/hooks/run-tests.sh
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-bash_tests_hooks_run_tests_sh-r2
  exit_code: 0
  verified_at: 2026-11-30T11:17:24Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__d30305-r2
  exit_code: 0
  verified_at: 2026-11-30T11:17:24Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__838f95-r2
  exit_code: 0
  verified_at: 2026-11-30T11:17:24Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__513534-r2
  exit_code: 1
  verified_at: 2026-11-30T11:17:24Z
  ghi chú: lệnh này không gắn eval nào; ca P179 [MBC] E6 ledger known-limits đỏ (nhánh vung:3), còn lại xanh.

- cmd: bash tests/workflows/run-tests.sh
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-bash_tests_workflows_run_tests_sh-r2
  exit_code: 0
  verified_at: 2026-11-30T11:17:24Z

- cmd: node plugins/acceptance-gate/scripts/product-map.mjs --root . --check
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-node_plugins_acceptance_gate_scripts_pro-r2
  exit_code: 0
  verified_at: 2026-11-30T11:17:24Z

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r2
  exit_code: 0
  verified_at: 2026-11-30T11:17:24Z

## Judge

Không có hội đồng nào được đề xuất ở vòng này (không eval judgment). human_override: để trống.

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay

Baseline khong do: round này không đo lại (evals.yaml không đổi từ lần baseline cuối ở round 1); mọi eval ghi baseline n-a.

Eval không-phân-biệt: none.

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: BLOCKED — lượt chấm 1 bị chặn (xem hồ sơ lượt 1); sổ sửa đã ghi.
Round 2: E10 failed — suite.sh có một ca đỏ (GT-07 tin-tu-den, 799/800 qua); ngoài ra lệnh suite vung:3 đỏ ở ca P179 (không gắn eval). E1–E9 xanh. Returned to implementation.
