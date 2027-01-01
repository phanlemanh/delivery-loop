---
schema_version: 2
feature_slug: gio-gop-ca-dot
verdict: PENDING-JUDGMENT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 89a44734b685b03f19cbfee4a73de4871487fe5a
human_signoff:
ci_run: 53119228410 89a44734b685b03f19cbfee4a73de4871487fe5a
---

# Evidence Report: gio-gop-ca-dot

còn 3 mục trong hợp đồng chưa định đoạt — người quyết ở Cổng Bằng chứng

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2 | AC-2 | test | PASS |
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E5 | AC-5 | test | PASS |
| E6 | AC-6 | test | PASS |
| E7 | AC-7 | test | PASS |
| E8 | AC-7 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-gio-gop-ca-dot-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/gio-gop-ca-dot/rang/chay.sh
  verified_at: 2027-01-01T10:04:53Z
  output: |
    GC-1: 1 ca xanh

- eval: E2
  run_id: minted-gio-gop-ca-dot-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/gio-gop-ca-dot/rang/chay.sh
  verified_at: 2027-01-01T10:04:53Z
  output: |
    GC-2: 1 ca xanh

- eval: E3
  run_id: minted-gio-gop-ca-dot-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/gio-gop-ca-dot/rang/chay.sh
  verified_at: 2027-01-01T10:04:53Z
  output: |
    GC-3: 1 ca xanh

- eval: E4
  run_id: minted-gio-gop-ca-dot-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/gio-gop-ca-dot/rang/chay.sh
  verified_at: 2027-01-01T10:04:53Z
  output: |
    GC-4: 1 ca xanh

- eval: E5
  run_id: minted-gio-gop-ca-dot-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/gio-gop-ca-dot/rang/chay.sh
  verified_at: 2027-01-01T10:04:53Z
  output: |
    GC-5: 1 ca xanh

- eval: E6
  run_id: minted-gio-gop-ca-dot-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/gio-gop-ca-dot/rang/chay.sh
  verified_at: 2027-01-01T10:04:53Z
  output: |
    GC-6: 1 ca xanh

- eval: E7
  run_id: minted-gio-gop-ca-dot-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/gio-gop-ca-dot/rang/chay.sh
  verified_at: 2027-01-01T10:04:53Z
  output: |
    GC-7: 1 ca xanh

- eval: E8
  run_id: minted-gio-gop-ca-dot-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/gio-gop-ca-dot/rang/bo-dieu-phoi.sh
  verified_at: 2027-01-01T10:04:53Z
  output: |
    bộ điều phối: 1131 ca xanh · 0 đỏ

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-gio-gop-ca-dot-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2027-01-01T10:04:53Z

### Bộ test đọc từ CI

Lượt CI 53119228410 trên 89a44734b685b03f19cbfee4a73de4871487fe5a — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-53119228410-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2027-01-01T10:20:48.973Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 3/7)
  run_id: ci-53119228410-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2027-01-01T10:20:48.973Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 3/7)
  run_id: ci-53119228410-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2027-01-01T10:20:48.973Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 3/7)
  run_id: ci-53119228410-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2027-01-01T10:20:48.973Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-53119228410-executors.test.hooks
  exit_code: 0
  verified_at: 2027-01-01T10:20:48.973Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-53119228410-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2027-01-01T10:20:48.973Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-53119228410-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2027-01-01T10:20:48.973Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-53119228410-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2027-01-01T10:20:48.973Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-53119228410-executors.test.workflows
  exit_code: 0
  verified_at: 2027-01-01T10:20:48.973Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-53119228410-executors.script.product_map
  exit_code: 0
  verified_at: 2027-01-01T10:20:48.973Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — mọi eval của vòng đều có baseline n-a (không đo được trên mã cũ), nên không eval nào được ghi là xanh ở cả hai phía. Lượt này cũng chưa chứng minh được bằng baseline rằng các eval phân biệt mã cũ với mã mới.

Lệnh suite `kiem-ban-cai.ca.mjs --chi-luot-moc` in «BỎ QUA: KB — không phải lượt cắt mốc (số 3.12.0 = gốc vòng)»: nó xanh vì bỏ qua, không phải vì đã kiểm gì.

`verified_at` trong các khối trên là giờ gọi lượt chấm (`invokedAt` của s4-args.json), không phải giờ riêng của từng lệnh.

### Baseline khong do

- bash _acceptance/gio-gop-ca-dot/rang/chay.sh GC-1: bo qua baseline: tep _acceptance/gio-gop-ca-dot/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 5d38d52f57874e8d8fc9f24f7539c14d1931a7bf — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/gio-gop-ca-dot/rang/chay.sh GC-2: bo qua baseline: tep _acceptance/gio-gop-ca-dot/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 5d38d52f57874e8d8fc9f24f7539c14d1931a7bf — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/gio-gop-ca-dot/rang/chay.sh GC-3: bo qua baseline: tep _acceptance/gio-gop-ca-dot/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 5d38d52f57874e8d8fc9f24f7539c14d1931a7bf — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/gio-gop-ca-dot/rang/chay.sh GC-4: bo qua baseline: tep _acceptance/gio-gop-ca-dot/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 5d38d52f57874e8d8fc9f24f7539c14d1931a7bf — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/gio-gop-ca-dot/rang/chay.sh GC-5: bo qua baseline: tep _acceptance/gio-gop-ca-dot/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 5d38d52f57874e8d8fc9f24f7539c14d1931a7bf — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/gio-gop-ca-dot/rang/chay.sh GC-6: bo qua baseline: tep _acceptance/gio-gop-ca-dot/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 5d38d52f57874e8d8fc9f24f7539c14d1931a7bf — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/gio-gop-ca-dot/rang/chay.sh GC-7: bo qua baseline: tep _acceptance/gio-gop-ca-dot/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 5d38d52f57874e8d8fc9f24f7539c14d1931a7bf — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/gio-gop-ca-dot/rang/bo-dieu-phoi.sh: bo qua baseline: tep _acceptance/gio-gop-ca-dot/rang/bo-dieu-phoi.sh co o cay dang kiem nhung chua co o merge-base 5d38d52f57874e8d8fc9f24f7539c14d1931a7bf — eval moi, chay tren code cu khong phan biet gi

## Variance

none — mọi eval đều chạy một lần (runs = 1), không eval nào có kết quả lẫn lộn.

## Iterations

Round 1: cả tám eval máy xanh, không eval nào trượt; phán quyết treo chờ người. Lượt rà có nêu lỗi, gồm lỗi chạm AC-3 mà eval E3 không phủ — đọc review-findings.md trước khi ký.
