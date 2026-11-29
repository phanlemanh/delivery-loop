---
schema_version: 2
feature_slug: xanh-phai-duoc-chung
verdict: REJECT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: c01680e94102d8f137f6226261e3b44be88c2942
human_signoff:
---

# Evidence Report: xanh-phai-duoc-chung

Phán quyết tổng REJECT ở vòng 1: cả 11 phép kiểm máy đều đạt, nhưng khâu phân loại phạm vi xác nhận hai phát hiện nằm TRONG hợp đồng (cả hai thuộc AC-5, xem review-findings.md, mục «Trong hợp đồng») nên vật chưa được giao.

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

Không có mục judgment nào trong hợp đồng này (mọi eval đều là test chạy máy), nên không có hội đồng chấm và không có mục chờ human_override.

## Evidence

- eval: E1
  run_id: minted-xanh-phai-duoc-chung-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T03:25:51Z
  output: |
    chay.sh AC-1: đạt (11 ca)

- eval: E2
  run_id: minted-xanh-phai-duoc-chung-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T03:25:51Z
  output: |
    chay.sh AC-2: đạt (5 ca)

- eval: E3
  run_id: minted-xanh-phai-duoc-chung-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T03:25:51Z
  output: |
    chay.sh AC-3: đạt (4 ca)

- eval: E4
  run_id: minted-xanh-phai-duoc-chung-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T03:25:51Z
  output: |
    chay.sh AC-4: đạt (5 ca)

- eval: E5
  run_id: minted-xanh-phai-duoc-chung-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T03:25:51Z
  output: |
    chay.sh AC-5: đạt (9 ca)

- eval: E6
  run_id: minted-xanh-phai-duoc-chung-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T03:25:51Z
  output: |
    chay.sh AC-6: đạt (3 ca)

- eval: E7
  run_id: minted-xanh-phai-duoc-chung-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T03:25:51Z
  output: |
    chay.sh AC-7: đạt (8 ca)

- eval: E8
  run_id: minted-xanh-phai-duoc-chung-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T03:25:51Z
  output: |
    chay.sh AC-8: đạt (4 ca)

- eval: E9
  run_id: minted-xanh-phai-duoc-chung-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T03:25:51Z
  output: |
    chay.sh AC-9: đạt (3 ca)

- eval: E10
  run_id: minted-xanh-phai-duoc-chung-E10-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T03:25:51Z
  output: |
    chay.sh AC-10: đạt (6 ca)

- eval: E11
  run_id: minted-xanh-phai-duoc-chung-E11-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/xanh-phai-duoc-chung/rang/chay.sh
  verified_at: 2026-11-29T03:25:51Z
  output: |
    chay.sh AC-11: đạt (5 ca)

### Lệnh suite (hồi quy)

- cmd: bash tests/scripts/run-tests.sh --manh bash
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_scripts_run_tests_sh_manh_bas-r1
  exit_code: 0
  verified_at: 2026-11-29T03:25:51Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:1/3
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__c1a79c-r1
  exit_code: 0
  verified_at: 2026-11-29T03:25:51Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:2/3
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__376d1c-r1
  exit_code: 0
  verified_at: 2026-11-29T03:25:51Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:3/3
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__b44527-r1
  exit_code: 0
  verified_at: 2026-11-29T03:25:51Z

- cmd: bash tests/hooks/run-tests.sh
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_hooks_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-11-29T03:25:51Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__d30305-r1
  exit_code: 0
  verified_at: 2026-11-29T03:25:51Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__838f95-r1
  exit_code: 0
  verified_at: 2026-11-29T03:25:51Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__513534-r1
  exit_code: 0
  verified_at: 2026-11-29T03:25:51Z

- cmd: bash tests/workflows/run-tests.sh
  run_id: minted-xanh-phai-duoc-chung-SUITE-bash_tests_workflows_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-11-29T03:25:51Z

- cmd: node plugins/acceptance-gate/scripts/product-map.mjs --root . --check
  run_id: minted-xanh-phai-duoc-chung-SUITE-node_plugins_acceptance_gate_scripts_pro-r1
  exit_code: 0
  verified_at: 2026-11-29T03:25:51Z

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-xanh-phai-duoc-chung-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-11-29T03:25:51Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — mọi eval feature đều red trên baseline (có phân biệt)

### Baseline khong do

- bash _acceptance/xanh-phai-duoc-chung/rang/chay.sh AC-1: bo qua baseline: tep _acceptance/xanh-phai-duoc-chung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ce86ecd75fb8ac994373f6bd06b437f836bc394e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/xanh-phai-duoc-chung/rang/chay.sh AC-2: bo qua baseline: tep _acceptance/xanh-phai-duoc-chung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ce86ecd75fb8ac994373f6bd06b437f836bc394e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/xanh-phai-duoc-chung/rang/chay.sh AC-3: bo qua baseline: tep _acceptance/xanh-phai-duoc-chung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ce86ecd75fb8ac994373f6bd06b437f836bc394e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/xanh-phai-duoc-chung/rang/chay.sh AC-4: bo qua baseline: tep _acceptance/xanh-phai-duoc-chung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ce86ecd75fb8ac994373f6bd06b437f836bc394e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/xanh-phai-duoc-chung/rang/chay.sh AC-5: bo qua baseline: tep _acceptance/xanh-phai-duoc-chung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ce86ecd75fb8ac994373f6bd06b437f836bc394e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/xanh-phai-duoc-chung/rang/chay.sh AC-6: bo qua baseline: tep _acceptance/xanh-phai-duoc-chung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ce86ecd75fb8ac994373f6bd06b437f836bc394e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/xanh-phai-duoc-chung/rang/chay.sh AC-7: bo qua baseline: tep _acceptance/xanh-phai-duoc-chung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ce86ecd75fb8ac994373f6bd06b437f836bc394e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/xanh-phai-duoc-chung/rang/chay.sh AC-8: bo qua baseline: tep _acceptance/xanh-phai-duoc-chung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ce86ecd75fb8ac994373f6bd06b437f836bc394e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/xanh-phai-duoc-chung/rang/chay.sh AC-9: bo qua baseline: tep _acceptance/xanh-phai-duoc-chung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ce86ecd75fb8ac994373f6bd06b437f836bc394e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/xanh-phai-duoc-chung/rang/chay.sh AC-10: bo qua baseline: tep _acceptance/xanh-phai-duoc-chung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ce86ecd75fb8ac994373f6bd06b437f836bc394e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/xanh-phai-duoc-chung/rang/chay.sh AC-11: bo qua baseline: tep _acceptance/xanh-phai-duoc-chung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base ce86ecd75fb8ac994373f6bd06b437f836bc394e — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: không eval máy nào hỏng (E1–E11 đều đạt, suite hồi quy đều đạt); hai phát hiện trong hợp đồng thuộc AC-5 (dòng «Quy trình soát của kho» ghi khong-doc cho lần bỏ qua đã khai vì vùng vật rỗng; ma trận XC-05 thiếu nhánh và phép đếm «số ô = số nhánh» luôn đúng). Returned to implementation.
