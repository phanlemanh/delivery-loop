---
schema_version: 2
feature_slug: anh-ui-cho-lenh-may-xong
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: fa5ceb382472af4541315d5e7549891c59687ae0
human_signoff: Manh Phan 2026-12-07
ci_run: 47764263305 74fc6f972bbd8935e636819f46278c60c32f083b
---

# Evidence Report: anh-ui-cho-lenh-may-xong

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | script | PASS |
| E2 | AC-2 | script | PASS |
| E3 | AC-3 | script | PASS |
| E4 | AC-4 | script | PASS |
| E5 | AC-5 | script | PASS |
| E6 | AC-6 | script | PASS |
| E7 | AC-7 | script | PASS |
| E8 | AC-8 | script | PASS |

## Evidence

- eval: E1
  run_id: minted-anh-ui-cho-lenh-may-xong-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh
  verified_at: 2026-12-07T06:38:09Z
  output: |
    Results: 13 passed, 0 failed (ui-anh-ngoai-ho-so)

- eval: E2
  run_id: minted-anh-ui-cho-lenh-may-xong-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh
  verified_at: 2026-12-07T06:38:09Z
  output: |
    Results: 13 passed, 0 failed (ui-anh-ngoai-ho-so)

- eval: E3
  run_id: minted-anh-ui-cho-lenh-may-xong-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh
  verified_at: 2026-12-07T06:38:09Z
  output: |
    Results: 13 passed, 0 failed (ui-anh-ngoai-ho-so)

- eval: E4
  run_id: minted-anh-ui-cho-lenh-may-xong-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh
  verified_at: 2026-12-07T06:38:09Z
  output: |
    Results: 13 passed, 0 failed (ui-anh-ngoai-ho-so)

- eval: E5
  run_id: minted-anh-ui-cho-lenh-may-xong-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh
  verified_at: 2026-12-07T06:38:09Z
  output: |
    chay.sh: tests/ không ca nào bị xoá hay sửa so với 7aa140200

- eval: E6
  run_id: minted-anh-ui-cho-lenh-may-xong-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh
  verified_at: 2026-12-07T06:38:09Z
  output: |
    Results: 13 passed, 0 failed (ui-anh-ngoai-ho-so)

- eval: E7
  run_id: minted-anh-ui-cho-lenh-may-xong-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh
  verified_at: 2026-12-07T06:38:09Z
  output: |
    Results: 13 passed, 0 failed (ui-anh-ngoai-ho-so)

- eval: E8
  run_id: minted-anh-ui-cho-lenh-may-xong-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh
  verified_at: 2026-12-07T06:38:09Z
  output: |
    Results: 13 passed, 0 failed (ui-anh-ngoai-ho-so)

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-anh-ui-cho-lenh-may-xong-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-07T06:38:09Z

### Bộ test đọc từ CI

Lượt CI 47764263305 trên 74fc6f972bbd8935e636819f46278c60c32f083b — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-47764263305-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-07T06:47:59.624Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7)
  run_id: ci-47764263305-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-07T06:47:59.624Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7)
  run_id: ci-47764263305-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-07T06:47:59.624Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7)
  run_id: ci-47764263305-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-07T06:47:59.624Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-47764263305-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-07T06:47:59.624Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-47764263305-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-07T06:47:59.624Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-47764263305-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-07T06:47:59.624Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-47764263305-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-07T06:47:59.624Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-47764263305-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-07T06:47:59.624Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-47764263305-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-07T06:47:59.624Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — moi eval feature deu red tren baseline (co phan biet)

Baseline khong do
- bash _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh E1: bo qua baseline: tep _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7aa140200add410da6e8829005b6c0c9ac35c621 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh E2: bo qua baseline: tep _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7aa140200add410da6e8829005b6c0c9ac35c621 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh E3: bo qua baseline: tep _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7aa140200add410da6e8829005b6c0c9ac35c621 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh E4: bo qua baseline: tep _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7aa140200add410da6e8829005b6c0c9ac35c621 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh E5: bo qua baseline: tep _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7aa140200add410da6e8829005b6c0c9ac35c621 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh E6: bo qua baseline: tep _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7aa140200add410da6e8829005b6c0c9ac35c621 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh E7: bo qua baseline: tep _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7aa140200add410da6e8829005b6c0c9ac35c621 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh E8: bo qua baseline: tep _acceptance/anh-ui-cho-lenh-may-xong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7aa140200add410da6e8829005b6c0c9ac35c621 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: tất cả eval E1–E8 xanh, không eval nào thất bại; chín phát hiện ngoài hợp đồng nằm ở review-findings.md để người quyết ở Gate 2.

### Re-pin lần 1 — 2026-12-09, do chiến dịch ghim lại của mốc 3.7.0 — ghim riêng sau khi sửa răng E5
run_id: repin-20261209T071458Z-44968
sha: 7947314226312972bb208ab2b3ab7a090e59866f · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng

### Re-pin lần 2 — 2026-12-12, do chiến dịch ghim lại của Mốc F (3.8.0)
run_id: repin-20261212T062707Z-42975
sha: 6b0c7701f8bbfb65c8b994745a2a5b3c65f16ae0 · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng

### Re-pin lần 3 — 2026-12-13, do chiến dịch ghim lại của Mốc F (3.8.0) — lần hai, sau bản sửa lệnh bọc giu-nhip
run_id: repin-20261212T220855Z-23515
sha: 5d241c1ae396466ca7d1692253d285aab6958a19 · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng

### Re-pin lần 4 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0
run_id: repin-20261215T215835Z-35855
sha: fa5ceb382472af4541315d5e7549891c59687ae0 · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng
