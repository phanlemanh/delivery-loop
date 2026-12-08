---
schema_version: 2
feature_slug: chan-doan-va-giam-tai-khong-oan
verdict: REJECT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 1f6aac8df9229d0d41eef330d9342f6febe74c01
human_signoff:
ci_run: 48034553539 1f6aac8df9229d0d41eef330d9342f6febe74c01
---

# Evidence Report: chan-doan-va-giam-tai-khong-oan

Lệnh suite `vung:2` đỏ ở ca P161 (không gắn eval nào) nên verdict tổng là REJECT; cả bảy eval của hợp đồng đều xanh. Chi tiết ở mục Lệnh suite bên dưới.

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2 | AC-2 | test | PASS |
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E5 | AC-5 | test | PASS |
| E6 | AC-6 | test | PASS |
| E7 | AC-7 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-chan-doan-va-giam-tai-khong-oan-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh
  verified_at: 2026-12-08T09:57:47Z
  output: |
    CD-1: 1 ca xanh

- eval: E2
  run_id: minted-chan-doan-va-giam-tai-khong-oan-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh
  verified_at: 2026-12-08T09:57:47Z
  output: |
    CD-2: 1 ca xanh

- eval: E3
  run_id: minted-chan-doan-va-giam-tai-khong-oan-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh
  verified_at: 2026-12-08T09:57:47Z
  output: |
    CD-3: 1 ca xanh

- eval: E4
  run_id: minted-chan-doan-va-giam-tai-khong-oan-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh
  verified_at: 2026-12-08T09:57:47Z
  output: |
    CD-4: 1 ca xanh

- eval: E5
  run_id: minted-chan-doan-va-giam-tai-khong-oan-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh
  verified_at: 2026-12-08T09:57:47Z
  output: |
    CD-5: 1 ca xanh

- eval: E6
  run_id: minted-chan-doan-va-giam-tai-khong-oan-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh
  verified_at: 2026-12-08T09:57:47Z
  output: |
    CD-6: 1 ca xanh

- eval: E7
  run_id: minted-chan-doan-va-giam-tai-khong-oan-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh
  verified_at: 2026-12-08T09:57:47Z
  output: |
    CD-7: 1 ca xanh

### Lệnh suite (hồi quy)

Lệnh fail không gắn eval: `vung:2` (ca P161 «strip-md giu duong dan + ma tran toan phan», kết quả «Results: 1 failed»). Đây là lý do verdict tổng là REJECT dù failed_evals rỗng.

- cmd: bash tests/scripts/run-tests.sh --manh bash
  run_id: minted-chan-doan-va-giam-tai-khong-oan-SUITE-bash_tests_scripts_run_tests_sh_manh_bas-r1
  exit_code: 0
  verified_at: 2026-12-08T09:57:47Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:1/3
  run_id: minted-chan-doan-va-giam-tai-khong-oan-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__c1a79c-r1
  exit_code: 0
  verified_at: 2026-12-08T09:57:47Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:2/3
  run_id: minted-chan-doan-va-giam-tai-khong-oan-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__376d1c-r1
  exit_code: 0
  verified_at: 2026-12-08T09:57:47Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:3/3
  run_id: minted-chan-doan-va-giam-tai-khong-oan-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__b44527-r1
  exit_code: 0
  verified_at: 2026-12-08T09:57:47Z

- cmd: bash tests/hooks/run-tests.sh
  run_id: minted-chan-doan-va-giam-tai-khong-oan-SUITE-bash_tests_hooks_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-12-08T09:57:47Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-chan-doan-va-giam-tai-khong-oan-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__d30305-r1
  exit_code: 0
  verified_at: 2026-12-08T09:57:47Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-chan-doan-va-giam-tai-khong-oan-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__838f95-r1
  exit_code: 1
  verified_at: 2026-12-08T09:57:47Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-chan-doan-va-giam-tai-khong-oan-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__513534-r1
  exit_code: 0
  verified_at: 2026-12-08T09:57:47Z

- cmd: bash tests/workflows/run-tests.sh
  run_id: minted-chan-doan-va-giam-tai-khong-oan-SUITE-bash_tests_workflows_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-12-08T09:57:47Z

- cmd: node plugins/acceptance-gate/scripts/product-map.mjs --root . --check
  run_id: minted-chan-doan-va-giam-tai-khong-oan-SUITE-node_plugins_acceptance_gate_scripts_pro-r1
  exit_code: 0
  verified_at: 2026-12-08T09:57:47Z

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-chan-doan-va-giam-tai-khong-oan-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-08T09:57:47Z

### Bộ test đọc từ CI

Lượt CI 48034553539 trên 1f6aac8df9229d0d41eef330d9342f6febe74c01 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48034553539-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-08T11:18:47.947Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7)
  run_id: ci-48034553539-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-08T11:18:47.947Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7)
  run_id: ci-48034553539-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-08T11:18:47.947Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7)
  run_id: ci-48034553539-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-08T11:18:47.947Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48034553539-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-08T11:18:47.947Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48034553539-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-08T11:18:47.947Z
- khoá executors.test.plugins_vung_2: đỏ — «tests · plugins vung 2» failure
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48034553539-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-08T11:18:47.947Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48034553539-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-08T11:18:47.947Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48034553539-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-08T11:18:47.947Z

## Known limits

## Ngoài hợp đồng

## Analyst

Không eval nào được xác nhận không-phân-biệt: cả bảy eval đều không đo được baseline (xem dưới), nên chưa có cặp xanh-cả-hai-phía.

Baseline khong do
- bash _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh CD-1: bo qua baseline: tep _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 9de81fdc557efb0ffe1a5b75c8abde16bcdc1ee3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh CD-2: bo qua baseline: tep _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 9de81fdc557efb0ffe1a5b75c8abde16bcdc1ee3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh CD-3: bo qua baseline: tep _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 9de81fdc557efb0ffe1a5b75c8abde16bcdc1ee3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh CD-4: bo qua baseline: tep _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 9de81fdc557efb0ffe1a5b75c8abde16bcdc1ee3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh CD-5: bo qua baseline: tep _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 9de81fdc557efb0ffe1a5b75c8abde16bcdc1ee3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh CD-6: bo qua baseline: tep _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 9de81fdc557efb0ffe1a5b75c8abde16bcdc1ee3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh CD-7: bo qua baseline: tep _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 9de81fdc557efb0ffe1a5b75c8abde16bcdc1ee3 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: không eval nào của hợp đồng đỏ; lệnh suite vung:2 đỏ ở ca P161 (strip-md giu duong dan + ma tran toan phan), không gắn eval. Verdict REJECT, trả về để xử lý ca P161.
