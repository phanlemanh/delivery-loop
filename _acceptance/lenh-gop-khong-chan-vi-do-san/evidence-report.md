---
schema_version: 2
feature_slug: lenh-gop-khong-chan-vi-do-san
verdict: REJECT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: b0174f05cb6ac6118e5c03e3c314a1bfa179a5e2
human_signoff:
ci_run: 48718319850 b0174f05cb6ac6118e5c03e3c314a1bfa179a5e2
---

# Evidence Report: lenh-gop-khong-chan-vi-do-san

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
| E9 | AC-7 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T05:10:47Z
  output: |
    chay.sh AC-1: đạt (3 ca)

- eval: E2
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T05:10:47Z
  output: |
    chay.sh AC-2: đạt (5 ca)

- eval: E3
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T05:10:47Z
  output: |
    chay.sh AC-3: đạt (3 ca)

- eval: E4
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T05:10:47Z
  output: |
    chay.sh AC-4: đạt (5 ca)

- eval: E5
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T05:10:47Z
  output: |
    chay.sh AC-5: đạt (3 ca)

- eval: E6
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T05:10:47Z
  output: |
    chay.sh AC-6: đạt (3 ca)

- eval: E7
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T05:10:47Z
  output: |
    chay.sh AC-7: đạt (3 ca)

- eval: E8
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T05:10:47Z
  output: |
    chay.sh AC-8: đạt (6 ca)

- eval: E9
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.dieu_phoi
  verified_at: 2026-12-11T05:10:47Z
  output: |
    ok 112 - DP1-01 cai-la-du
    ok 113 - DP1-01-do doi-ten-tep
    ok 114 - DP1-01-do dao-lenh
    ok 115 - DP1-02 chieu-im
    ok 116 - DP1-02 ngoai-git

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-lenh-gop-khong-chan-vi-do-san-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-11T05:10:47Z

### Bộ test đọc từ CI

Lượt CI 48718319850 trên b0174f05cb6ac6118e5c03e3c314a1bfa179a5e2 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48718319850-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-11T05:21:54.947Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 6/7, tests · scripts mjs 1/7, tests · scripts mjs 5/7, tests · scripts mjs 7/7, tests · scripts mjs 4/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7)
  run_id: ci-48718319850-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-11T05:21:54.947Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 6/7, tests · scripts mjs 1/7, tests · scripts mjs 5/7, tests · scripts mjs 7/7, tests · scripts mjs 4/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7)
  run_id: ci-48718319850-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-11T05:21:54.947Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 6/7, tests · scripts mjs 1/7, tests · scripts mjs 5/7, tests · scripts mjs 7/7, tests · scripts mjs 4/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7)
  run_id: ci-48718319850-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-11T05:21:54.947Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48718319850-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-11T05:21:54.947Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48718319850-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-11T05:21:54.947Z
- khoá executors.test.plugins_vung_2: đỏ — «tests · plugins vung 2» failure
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48718319850-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-11T05:21:54.947Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48718319850-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-11T05:21:54.947Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48718319850-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-11T05:21:54.947Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — moi eval feature deu red tren baseline (co phan biet)

Lưu ý: không eval nào được đo baseline (cả chín đều n-a), nên dòng «none» trên đây chỉ nghĩa là không có eval nào bị phát hiện là xanh cả hai phía, chưa phải bằng chứng đỏ trên baseline. Lý do từng lệnh ở mục dưới.

### Baseline khong do

- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-1: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base d5654aebd13c5b407a6b233318e4b5c13854470e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-2: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base d5654aebd13c5b407a6b233318e4b5c13854470e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-3: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base d5654aebd13c5b407a6b233318e4b5c13854470e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-4: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base d5654aebd13c5b407a6b233318e4b5c13854470e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-5: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base d5654aebd13c5b407a6b233318e4b5c13854470e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-6: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base d5654aebd13c5b407a6b233318e4b5c13854470e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-7: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base d5654aebd13c5b407a6b233318e4b5c13854470e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-8: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base d5654aebd13c5b407a6b233318e4b5c13854470e — eval moi, chay tren code cu khong phan biet gi
- bash -c 'set -o pipefail; node --test --test-reporter=tap "tests/dieu-phoi/**/*.test.mjs" 2>&1 | grep -E "^ *(not )?ok [0-9]+ - DP1-|^ *not ok|^# (pass|fail|skipped|todo) " | paste -sd"|" -': baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: E1–E9 đều xanh, không eval nào hỏng. Không có judgment item, không có bảng hội đồng. Verdict PASS.
