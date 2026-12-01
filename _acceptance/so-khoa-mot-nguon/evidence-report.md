---
schema_version: 2
feature_slug: so-khoa-mot-nguon
verdict: REJECT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 1bceb7864bf7f466f053e4715d46fc953ed614f1
human_signoff:
---

# Evidence Report: so-khoa-mot-nguon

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

Verdict tổng REJECT do bước tìm lỗi: hai phát hiện trong hợp đồng (AC-10 mức high, AC-4 mức medium) chỉ ra phép đo chưa đo đúng lời hứa của tiêu chí. Chi tiết ở `review-findings.md`. Mọi eval máy đều chạy xanh.

## Evidence

- eval: E1
  run_id: minted-so-khoa-mot-nguon-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-khoa-mot-nguon/rang/chay.sh
  verified_at: 2026-12-01T09:14:41Z
  output: |
    chay.sh AC-1: đạt (3 ca)

- eval: E2
  run_id: minted-so-khoa-mot-nguon-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-khoa-mot-nguon/rang/chay.sh
  verified_at: 2026-12-01T09:14:41Z
  output: |
    chay.sh AC-2: đạt (5 ca)

- eval: E3
  run_id: minted-so-khoa-mot-nguon-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-khoa-mot-nguon/rang/chay.sh
  verified_at: 2026-12-01T09:14:41Z
  output: |
    chay.sh AC-3: đạt (2 ca)

- eval: E4
  run_id: minted-so-khoa-mot-nguon-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-khoa-mot-nguon/rang/chay.sh
  verified_at: 2026-12-01T09:14:41Z
  output: |
    chay.sh AC-4: đạt (4 ca)

- eval: E5
  run_id: minted-so-khoa-mot-nguon-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-khoa-mot-nguon/rang/chay.sh
  verified_at: 2026-12-01T09:14:41Z
  output: |
    chay.sh AC-5: đạt (2 ca)

- eval: E6
  run_id: minted-so-khoa-mot-nguon-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-khoa-mot-nguon/rang/chay.sh
  verified_at: 2026-12-01T09:14:41Z
  output: |
    chay.sh AC-6: đạt (3 ca)

- eval: E7
  run_id: minted-so-khoa-mot-nguon-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-khoa-mot-nguon/rang/chay.sh
  verified_at: 2026-12-01T09:14:41Z
  output: |
    chay.sh AC-7: đạt (5 ca)

- eval: E8
  run_id: minted-so-khoa-mot-nguon-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-khoa-mot-nguon/rang/chay.sh
  verified_at: 2026-12-01T09:14:41Z
  output: |
    chay.sh AC-8: đạt (5 ca)

- eval: E9
  run_id: minted-so-khoa-mot-nguon-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-khoa-mot-nguon/rang/chay.sh
  verified_at: 2026-12-01T09:14:41Z
  output: |
    chay.sh AC-9: đạt (2 ca)

- eval: E10
  run_id: minted-so-khoa-mot-nguon-E10-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-khoa-mot-nguon/rang/chay.sh
  verified_at: 2026-12-01T09:14:41Z
  output: |
    chay.sh AC-10: đạt (6 ca)

### Lệnh suite (hồi quy)

- cmd: bash tests/scripts/run-tests.sh --manh bash
  run_id: minted-so-khoa-mot-nguon-SUITE-bash_tests_scripts_run_tests_sh_manh_bas-r1
  exit_code: 0
  verified_at: 2026-12-01T09:14:41Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:1/3
  run_id: minted-so-khoa-mot-nguon-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__c1a79c-r1
  exit_code: 0
  verified_at: 2026-12-01T09:14:41Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:2/3
  run_id: minted-so-khoa-mot-nguon-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__376d1c-r1
  exit_code: 0
  verified_at: 2026-12-01T09:14:41Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:3/3
  run_id: minted-so-khoa-mot-nguon-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__b44527-r1
  exit_code: 0
  verified_at: 2026-12-01T09:14:41Z

- cmd: bash tests/hooks/run-tests.sh
  run_id: minted-so-khoa-mot-nguon-SUITE-bash_tests_hooks_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-12-01T09:14:41Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-so-khoa-mot-nguon-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__d30305-r1
  exit_code: 0
  verified_at: 2026-12-01T09:14:41Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-so-khoa-mot-nguon-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__838f95-r1
  exit_code: 0
  verified_at: 2026-12-01T09:14:41Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-so-khoa-mot-nguon-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__513534-r1
  exit_code: 0
  verified_at: 2026-12-01T09:14:41Z

- cmd: bash tests/workflows/run-tests.sh
  run_id: minted-so-khoa-mot-nguon-SUITE-bash_tests_workflows_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-12-01T09:14:41Z

- cmd: node plugins/acceptance-gate/scripts/product-map.mjs --root . --check
  run_id: minted-so-khoa-mot-nguon-SUITE-node_plugins_acceptance_gate_scripts_pro-r1
  exit_code: 0
  verified_at: 2026-12-01T09:14:41Z

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-so-khoa-mot-nguon-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-01T09:14:41Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay

Eval không-phân-biệt: không có. Lệnh suite xanh cả hai phía là regression-guard bình thường, không liệt kê. Không có bảng hội đồng judge cho round này.

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: mọi eval máy xanh nhưng bước tìm lỗi giữ lại hai phát hiện trong hợp đồng (AC-10 phép đo grep mã thay vì chạy các bên đọc; AC-4 ca pre-merge cũ = mới không thể đỏ) nên verdict REJECT. Trả về cho khâu thực hiện.
