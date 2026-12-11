---
schema_version: 2
feature_slug: khoa-cham-cap-may-co-hang-cho
verdict: REJECT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 37471d2b1fb1a6b2fefe6a975450137343806de0
human_signoff:
ci_run: 48710978835 37471d2b1fb1a6b2fefe6a975450137343806de0
---

# Evidence Report: khoa-cham-cap-may-co-hang-cho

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
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  output: |
    chay.sh AC-1: đạt (2 ca)

- eval: E2
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  output: |
    chay.sh AC-2: đạt (2 ca)

- eval: E3
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  output: |
    chay.sh AC-3: đạt (4 ca)

- eval: E4
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  output: |
    (lệnh chạy xong, không in dòng tóm tắt)

- eval: E5
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  output: |
    chay.sh AC-5: đạt (2 ca)

- eval: E6
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  output: |
    chay.sh AC-6: đạt (5 ca)

- eval: E7
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  output: |
    chay.sh AC-7: đạt (3 ca)

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-khoa-cham-cap-may-co-hang-cho-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-11T04:16:14Z

### Bộ test đọc từ CI

Lượt CI 48710978835 trên 37471d2b1fb1a6b2fefe6a975450137343806de0 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48710978835-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-11T04:26:46.381Z
- khoá executors.test.scripts_mjs_1: đỏ — «tests · scripts mjs 7/7» failure
- khoá executors.test.scripts_mjs_2: đỏ — «tests · scripts mjs 7/7» failure
- khoá executors.test.scripts_mjs_3: đỏ — «tests · scripts mjs 7/7» failure
- khoá executors.test.hooks: đỏ — «tests · hooks + workflows + ban do» failure
- khoá executors.test.plugins_vung_1: đỏ — «tests · plugins vung 1» failure
- khoá executors.test.plugins_vung_2: đỏ — «tests · plugins vung 2» failure
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48710978835-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-11T04:26:46.381Z
- khoá executors.test.workflows: đỏ — «tests · hooks + workflows + ban do» failure
- khoá executors.script.product_map: đỏ — «tests · hooks + workflows + ban do» failure

## Known limits

## Ngoài hợp đồng

## Analyst

none — moi eval feature deu red tren baseline (co phan biet)

Baseline khong do:
- bash _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh AC-1: bo qua baseline: tep _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 907c91df475f955c6daebde4b9cc346602f67e76 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh AC-2: bo qua baseline: tep _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 907c91df475f955c6daebde4b9cc346602f67e76 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh AC-3: bo qua baseline: tep _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 907c91df475f955c6daebde4b9cc346602f67e76 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh AC-4: bo qua baseline: tep _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 907c91df475f955c6daebde4b9cc346602f67e76 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh AC-5: bo qua baseline: tep _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 907c91df475f955c6daebde4b9cc346602f67e76 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh AC-6: bo qua baseline: tep _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 907c91df475f955c6daebde4b9cc346602f67e76 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh AC-7: bo qua baseline: tep _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 907c91df475f955c6daebde4b9cc346602f67e76 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: E1–E7 đều đạt, không eval nào hỏng; không có mục cần người chấm.

