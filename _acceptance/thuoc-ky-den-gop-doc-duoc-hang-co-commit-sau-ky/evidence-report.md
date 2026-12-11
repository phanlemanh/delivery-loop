---
schema_version: 2
feature_slug: thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky
verdict: REJECT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: ecbc78bf9499e35b102866149b65870f3bc3b895
human_signoff:
ci_run: 48796467521 ecbc78bf9499e35b102866149b65870f3bc3b895
---

# Evidence Report: thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2 | AC-2 | test | PASS |
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E5 | AC-5 | test | PASS |
| E6 | AC-6 | test | PASS |
| E7 | AC-7 | test | PASS |
| E8 | AC-3 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh
  verified_at: 2026-12-11T13:58:35Z
  output: |
    chay.sh AC-1: đạt (2 ca)

- eval: E2
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh
  verified_at: 2026-12-11T13:58:35Z
  output: |
    chay.sh AC-2: đạt (2 ca)

- eval: E3
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh
  verified_at: 2026-12-11T13:58:35Z
  output: |
    chay.sh AC-3: đạt (2 ca)

- eval: E4
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh
  verified_at: 2026-12-11T13:58:35Z
  output: |
    chay.sh AC-4: đạt (2 ca)

- eval: E5
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh
  verified_at: 2026-12-11T13:58:35Z
  output: |
    chay.sh AC-5: đạt (2 ca)

- eval: E6
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh
  verified_at: 2026-12-11T13:58:35Z
  output: |
    chay.sh AC-6: đạt (2 ca)

- eval: E7
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh
  verified_at: 2026-12-11T13:58:35Z
  output: |
    chay.sh AC-7: đạt (2 ca)

- eval: E8
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-E8-r1
  exit_code: 0
  baseline: green
  verifier: tests/dieu-phoi/loi/do-gop.test.mjs
  verified_at: 2026-12-11T13:58:35Z
  output: |
    node --test tests/dieu-phoi/loi/do-gop.test.mjs tests/dieu-phoi/ky-den-gop-mutants.test.mjs
    ℹ duration_ms 136676.097833

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-11T13:58:35Z

### Bộ test đọc từ CI

Lượt CI 48796467521 trên ecbc78bf9499e35b102866149b65870f3bc3b895 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48796467521-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-11T14:04:19.419Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7)
  run_id: ci-48796467521-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-11T14:04:19.419Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7)
  run_id: ci-48796467521-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-11T14:04:19.419Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7)
  run_id: ci-48796467521-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-11T14:04:19.419Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48796467521-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-11T14:04:19.419Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48796467521-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-11T14:04:19.419Z
- khoá executors.test.plugins_vung_2: đỏ — «tests · plugins vung 2» failure
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48796467521-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-11T14:04:19.419Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48796467521-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-11T14:04:19.419Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48796467521-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-11T14:04:19.419Z

## Known limits

## Ngoài hợp đồng

## Analyst

Eval không phân biệt (xanh cả trên nhánh lẫn baseline, chứng minh harness chứ không chứng minh tính năng; nên viết lại để assert hành vi mới, hoặc xác nhận là regression-guard có chủ ý):

- E8 (`node --test --test-reporter=spec tests/dieu-phoi/loi/do-gop.test.mjs tests/dieu-phoi/ky-den-gop-mutants.test.mjs`): xanh cả hai phía. Theo hợp đồng đây là bảo vệ hồi quy có chủ ý cho AC-3 (ca cũ DG-1..DG-4 và hai nhát tiêm KDG-M của hồ sơ ky-den-gop vẫn áp được và đỏ đúng ca trên bản cây; diff của vòng không chạm hai tệp ấy).

### Baseline khong do

- bash _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh AC-1: bo qua baseline: tep _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 65b4ce4a16b9450b66be523173703a7a86a324cd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh AC-2: bo qua baseline: tep _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 65b4ce4a16b9450b66be523173703a7a86a324cd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh AC-3: bo qua baseline: tep _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 65b4ce4a16b9450b66be523173703a7a86a324cd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh AC-4: bo qua baseline: tep _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 65b4ce4a16b9450b66be523173703a7a86a324cd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh AC-5: bo qua baseline: tep _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 65b4ce4a16b9450b66be523173703a7a86a324cd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh AC-6: bo qua baseline: tep _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 65b4ce4a16b9450b66be523173703a7a86a324cd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh AC-7: bo qua baseline: tep _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 65b4ce4a16b9450b66be523173703a7a86a324cd — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: E1–E8 đều đạt, không có mục chờ người chốt (không có judgment item, không có eval ngẫu nhiên). Verdict PASS.
