---
schema_version: 2
feature_slug: so-gioi-han-co-nguong
verdict: REJECT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: db26ab9de6dd6b9d7089ecdc837b28824205fafe
human_signoff:
---

# Evidence Report: so-gioi-han-co-nguong

Round 1. Cả chín eval của hợp đồng (E1–E9) đều đạt, nhưng ba lệnh suite hồi quy không gắn eval nào đỏ (xem mục Analyst), nên kết luận chung là REJECT.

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
  run_id: minted-so-gioi-han-co-nguong-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T15:12:00Z
  output: |
    chay.sh AC-1: đạt (3 ca)

- eval: E2
  run_id: minted-so-gioi-han-co-nguong-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T15:12:00Z
  output: |
    chay.sh AC-2: đạt (6 ca)

- eval: E3
  run_id: minted-so-gioi-han-co-nguong-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T15:12:00Z
  output: |
    chay.sh AC-3: đạt (5 ca)

- eval: E4
  run_id: minted-so-gioi-han-co-nguong-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T15:12:00Z
  output: |
    chay.sh AC-4: đạt (3 ca)

- eval: E5
  run_id: minted-so-gioi-han-co-nguong-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T15:12:00Z
  output: |
    chay.sh AC-5: đạt (4 ca)

- eval: E6
  run_id: minted-so-gioi-han-co-nguong-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T15:12:00Z
  output: |
    chay.sh AC-6: đạt (4 ca)

- eval: E7
  run_id: minted-so-gioi-han-co-nguong-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T15:12:00Z
  output: |
    chay.sh AC-7: đạt (2 ca)

- eval: E8
  run_id: minted-so-gioi-han-co-nguong-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T15:12:00Z
  output: |
    chay.sh AC-8: đạt (3 ca)

- eval: E9
  run_id: minted-so-gioi-han-co-nguong-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T15:12:00Z
  output: |
    chay.sh AC-9: đạt (3 ca)

### Lệnh suite (hồi quy)

- cmd: bash tests/scripts/run-tests.sh --manh bash
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_scripts_run_tests_sh_manh_bas-r1
  exit_code: 0
  verified_at: 2026-12-01T15:12:00Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:1/3
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__c1a79c-r1
  exit_code: 0
  verified_at: 2026-12-01T15:12:00Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:2/3
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__376d1c-r1
  exit_code: 1
  verified_at: 2026-12-01T15:12:00Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:3/3
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__b44527-r1
  exit_code: 0
  verified_at: 2026-12-01T15:12:00Z

- cmd: bash tests/hooks/run-tests.sh
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_hooks_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-12-01T15:12:00Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__d30305-r1
  exit_code: 0
  verified_at: 2026-12-01T15:12:00Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__838f95-r1
  exit_code: 1
  verified_at: 2026-12-01T15:12:00Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__513534-r1
  exit_code: 1
  verified_at: 2026-12-01T15:12:00Z

- cmd: bash tests/workflows/run-tests.sh
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_workflows_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-12-01T15:12:00Z

- cmd: node plugins/acceptance-gate/scripts/product-map.mjs --root . --check
  run_id: minted-so-gioi-han-co-nguong-SUITE-node_plugins_acceptance_gate_scripts_pro-r1
  exit_code: 0
  verified_at: 2026-12-01T15:12:00Z

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-so-gioi-han-co-nguong-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-01T15:12:00Z

## Known limits

## Ngoài hợp đồng

## Analyst

Eval không phân biệt: none — mọi eval feature đều không có baseline để so (baseline n-a, xem dưới), nên chưa thể xác nhận chúng đỏ trên code cũ.

Lệnh suite không gắn eval và đỏ trong round này (nguyên nhân REJECT, không thuộc eval nào):
- bash tests/scripts/run-tests.sh --manh mjs:2/3: ca xanh-phai-duoc-chung.test.mjs đỏ (Results: 48 passed, 1 failed).
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 ...': ca P161 strip-md giu duong dan + ma tran toan phan đỏ.
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 ...': ca [RT13] đỏ, tệp lạ tests/scripts/so-gioi-han.test.mjs chứa chữ "signed-off" (hồ sơ ra-co-ten-lam-va-trao), cần thêm ca hoặc khai gạch trong khối BO-DOC-KHAI-GACH.

Baseline khong do:
- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-1: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-2: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-3: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-4: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-5: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-6: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-7: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-8: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-9: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: E1–E9 đều đạt; ba lệnh suite hồi quy (mjs:2/3, vung:2, vung:3) đỏ, không gắn eval nào. Trả về triển khai.
