---
schema_version: 2
feature_slug: premerge-nhu-ci-truoc-khi-mo-pr
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: fa5ceb382472af4541315d5e7549891c59687ae0
human_signoff: Phan Le Manh 2026-12-06 — ký lượt chấm 2; Ngoài-1, Ngoài-2, Ngoài-3, Ngoài-4, Ngoài-6, Ngoài-7, Ngoài-8, Ngoài-9 ghi Known limits; Ngoài-5, Ngoài-10 chấp nhận không sửa; cắt/hoãn đồng ý cắt; Treo phê hết; gộp khi CI xanh
ci_run: 47626983284 c6152d82f69ad0a03982d34638f8315de5c60fd9
---

# Evidence Report: premerge-nhu-ci-truoc-khi-mo-pr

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

## Evidence

- eval: E1
  run_id: minted-premerge-nhu-ci-truoc-khi-mo-pr-E1-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/premerge-nhu-ci-truoc-khi-mo-pr/rang/chay.sh
  verified_at: 2026-12-06T08:16:09Z
  output: |
    Results: truoc-khi-day xanh

- eval: E2
  run_id: minted-premerge-nhu-ci-truoc-khi-mo-pr-E2-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/premerge-nhu-ci-truoc-khi-mo-pr/rang/chay.sh
  verified_at: 2026-12-06T08:16:09Z
  output: |
    Results: truoc-khi-day xanh

- eval: E3
  run_id: minted-premerge-nhu-ci-truoc-khi-mo-pr-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/premerge-nhu-ci-truoc-khi-mo-pr/rang/chay.sh
  verified_at: 2026-12-06T08:16:09Z
  output: |
    Results: truoc-khi-day xanh

- eval: E4
  run_id: minted-premerge-nhu-ci-truoc-khi-mo-pr-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/premerge-nhu-ci-truoc-khi-mo-pr/rang/chay.sh
  verified_at: 2026-12-06T08:16:09Z
  output: |
    Results: truoc-khi-day xanh

- eval: E5
  run_id: minted-premerge-nhu-ci-truoc-khi-mo-pr-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/premerge-nhu-ci-truoc-khi-mo-pr/rang/chay.sh
  verified_at: 2026-12-06T08:16:09Z
  output: |
    Results: truoc-khi-day xanh

- eval: E6
  run_id: minted-premerge-nhu-ci-truoc-khi-mo-pr-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/premerge-nhu-ci-truoc-khi-mo-pr/rang/chay.sh
  verified_at: 2026-12-06T08:16:09Z
  output: |
    Results: truoc-khi-day xanh

- eval: E7
  run_id: minted-premerge-nhu-ci-truoc-khi-mo-pr-E7-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/premerge-nhu-ci-truoc-khi-mo-pr/rang/chay.sh
  verified_at: 2026-12-06T08:16:09Z
  output: |
    Results: truoc-khi-day xanh

- eval: E8
  run_id: minted-premerge-nhu-ci-truoc-khi-mo-pr-E8-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/premerge-nhu-ci-truoc-khi-mo-pr/rang/chay.sh
  verified_at: 2026-12-06T08:16:09Z
  output: |
    Results: truoc-khi-day xanh

- eval: E9
  run_id: minted-premerge-nhu-ci-truoc-khi-mo-pr-E9-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/premerge-nhu-ci-truoc-khi-mo-pr/rang/chay.sh
  verified_at: 2026-12-06T08:16:09Z
  output: |
    Results: truoc-khi-day xanh

- eval: E10
  run_id: minted-premerge-nhu-ci-truoc-khi-mo-pr-E10-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/premerge-nhu-ci-truoc-khi-mo-pr/rang/chay.sh
  verified_at: 2026-12-06T08:16:09Z
  output: |
    Results: truoc-khi-day xanh

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-premerge-nhu-ci-truoc-khi-mo-pr-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r2
  exit_code: 0
  verified_at: 2026-12-06T08:16:09Z

### Bộ test đọc từ CI

Lượt CI 47626983284 trên c6152d82f69ad0a03982d34638f8315de5c60fd9 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-47626983284-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-06T08:26:21.734Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7)
  run_id: ci-47626983284-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-06T08:26:21.734Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7)
  run_id: ci-47626983284-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-06T08:26:21.734Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7)
  run_id: ci-47626983284-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-06T08:26:21.734Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-47626983284-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-06T08:26:21.734Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-47626983284-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-06T08:26:21.734Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-47626983284-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-06T08:26:21.734Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-47626983284-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-06T08:26:21.734Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-47626983284-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-06T08:26:21.734Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-47626983284-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-06T08:26:21.734Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay

Không có eval không-phân-biệt nào được liệt kê.

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: ba ca CI đỏ (TK6 trên Linux, RT13, P30) — đã sửa ở commit c6152d82f. Returned to implementation.
Round 2: E1–E10 xanh, lệnh suite xanh. Verdict PASS.

### Re-pin lần 1 — 2026-12-09, do chiến dịch ghim lại của mốc 3.7.0 (Mốc E) tại commit nâng số
run_id: repin-20261209T015704Z-58984
sha: 5e71d9d4822a9ab0c5dc1e4c8b5be3dbe76ae6be · suites: 11 lệnh exit 0 · evals: 10/10 eval máy đạt kỳ vọng

### Re-pin lần 2 — 2026-12-12, do chiến dịch ghim lại của Mốc F (3.8.0)
run_id: repin-20261212T062707Z-42975
sha: 6b0c7701f8bbfb65c8b994745a2a5b3c65f16ae0 · suites: 11 lệnh exit 0 · evals: 10/10 eval máy đạt kỳ vọng

### Re-pin lần 3 — 2026-12-13, do chiến dịch ghim lại của Mốc F (3.8.0) — lần hai, sau bản sửa lệnh bọc giu-nhip
run_id: repin-20261212T220855Z-23515
sha: 5d241c1ae396466ca7d1692253d285aab6958a19 · suites: 11 lệnh exit 0 · evals: 10/10 eval máy đạt kỳ vọng

### Re-pin lần 4 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0
run_id: repin-20261215T215835Z-35855
sha: fa5ceb382472af4541315d5e7549891c59687ae0 · suites: 11 lệnh exit 0 · evals: 10/10 eval máy đạt kỳ vọng
