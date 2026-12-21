---
schema_version: 2
feature_slug: luot-cham-khong-xanh-gia
verdict: REJECT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 5b770bece2c1afeaff99b196334143acd9d709ea
human_signoff:
ci_run: 50712233593 5b770bece2c1afeaff99b196334143acd9d709ea
---

# Evidence Report: luot-cham-khong-xanh-gia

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
  run_id: minted-luot-cham-khong-xanh-gia-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:09:17Z
  output: |
    XG-1: 1 ca xanh

- eval: E2
  run_id: minted-luot-cham-khong-xanh-gia-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:09:17Z
  output: |
    XG-2: 1 ca xanh

- eval: E3
  run_id: minted-luot-cham-khong-xanh-gia-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:09:17Z
  output: |
    XG-3: 1 ca xanh

- eval: E4
  run_id: minted-luot-cham-khong-xanh-gia-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:09:17Z
  output: |
    XG-4: 1 ca xanh

- eval: E5
  run_id: minted-luot-cham-khong-xanh-gia-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:09:17Z
  output: |
    XG-5: 1 ca xanh

- eval: E6
  run_id: minted-luot-cham-khong-xanh-gia-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:09:17Z
  output: |
    XG-6: 1 ca xanh

- eval: E7
  run_id: minted-luot-cham-khong-xanh-gia-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:09:17Z
  output: |
    XG-7: 1 ca xanh

- eval: E8
  run_id: minted-luot-cham-khong-xanh-gia-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:09:17Z
  output: |
    XG-8: 1 ca xanh

- eval: E9
  run_id: minted-luot-cham-khong-xanh-gia-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T02:09:17Z
  output: |
    XG-9: 1 ca xanh

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-luot-cham-khong-xanh-gia-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-21T02:09:17Z

### Bộ test đọc từ CI

Lượt CI 50712233593 trên 5b770bece2c1afeaff99b196334143acd9d709ea — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-50712233593-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-21T02:41:31.785Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 5/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 4/7)
  run_id: ci-50712233593-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-21T02:41:31.785Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 5/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 4/7)
  run_id: ci-50712233593-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-21T02:41:31.785Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 5/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 4/7)
  run_id: ci-50712233593-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-21T02:41:31.785Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-50712233593-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-21T02:41:31.785Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-50712233593-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-21T02:41:31.785Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-50712233593-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-21T02:41:31.785Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-50712233593-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-21T02:41:31.785Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-50712233593-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-21T02:41:31.785Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-50712233593-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-21T02:41:31.785Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — không eval nào được xác nhận là không-phân-biệt, vì đường nền không đo được eval nào (cả chín eval đều là eval mới, xem mục dưới).

Baseline khong do
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-1: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 526cad2b111ef9b4fa1ae62f639e7c15d25ee572 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-2: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 526cad2b111ef9b4fa1ae62f639e7c15d25ee572 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-3: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 526cad2b111ef9b4fa1ae62f639e7c15d25ee572 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-4: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 526cad2b111ef9b4fa1ae62f639e7c15d25ee572 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-5: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 526cad2b111ef9b4fa1ae62f639e7c15d25ee572 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-6: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 526cad2b111ef9b4fa1ae62f639e7c15d25ee572 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-7: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 526cad2b111ef9b4fa1ae62f639e7c15d25ee572 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-8: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 526cad2b111ef9b4fa1ae62f639e7c15d25ee572 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-9: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 526cad2b111ef9b4fa1ae62f639e7c15d25ee572 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — mọi eval chạy một lần, xác định, không có pass_rate hỗn hợp.

## Iterations

Round 1: chín eval máy đều xanh, nhưng lượt chấm tìm lỗi xác nhận 14 mục trong hợp đồng (nhiều mục mức high ở AC-3, AC-4, AC-9) nên phán quyết là REJECT. Chi tiết trong review-findings.md. Trả về cho khâu cài đặt.
