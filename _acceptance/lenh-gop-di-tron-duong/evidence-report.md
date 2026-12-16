---
schema_version: 2
feature_slug: lenh-gop-di-tron-duong
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: fa5ceb382472af4541315d5e7549891c59687ae0
human_signoff: Phan Le Manh 2026-12-09
ci_run: 48190827652 725ff8f93ee600b0462bb26d2909c84523f5fd35
---

# Evidence Report: lenh-gop-di-tron-duong

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS (mang từ vòng 2) |
| E2 | AC-2 | test | PASS (mang từ vòng 2) |
| E3 | AC-3 | test | PASS (mang từ vòng 2) |
| E4 | AC-4 | test | PASS (mang từ vòng 2) |
| E5 | AC-5 | test | PASS (mang từ vòng 2) |
| E6 | AC-6 | test | PASS (mang từ vòng 2) |
| E7 | AC-7 | test | PASS (mang từ vòng 2) |
| E8 | AC-8 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-lenh-gop-di-tron-duong-E1-r2
  exit_code: 0
  carried_from_round: 2
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T17:47:29Z
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E2
  run_id: minted-lenh-gop-di-tron-duong-E2-r2
  exit_code: 0
  carried_from_round: 2
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T17:47:29Z
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E3
  run_id: minted-lenh-gop-di-tron-duong-E3-r2
  exit_code: 0
  carried_from_round: 2
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T17:47:29Z
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E4
  run_id: minted-lenh-gop-di-tron-duong-E4-r2
  exit_code: 0
  carried_from_round: 2
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T17:47:29Z
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E5
  run_id: minted-lenh-gop-di-tron-duong-E5-r2
  exit_code: 0
  carried_from_round: 2
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T17:47:29Z
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E6
  run_id: minted-lenh-gop-di-tron-duong-E6-r2
  exit_code: 0
  carried_from_round: 2
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T17:47:29Z
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E7
  run_id: minted-lenh-gop-di-tron-duong-E7-r2
  exit_code: 0
  carried_from_round: 2
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T17:47:29Z
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E8
  run_id: minted-lenh-gop-di-tron-duong-E8-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-di-tron-duong/rang/chay.sh
  verified_at: 2026-12-08T23:52:32Z
  output: |
    chay.sh AC-8: đạt (3 ca)

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-lenh-gop-di-tron-duong-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r3
  exit_code: 0
  verified_at: 2026-12-08T23:52:32Z

### Bộ test đọc từ CI

Lượt CI 48190827652 trên 725ff8f93ee600b0462bb26d2909c84523f5fd35 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48190827652-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-09T00:06:27.344Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 4/7, tests · scripts mjs 2/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7)
  run_id: ci-48190827652-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-09T00:06:27.344Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 4/7, tests · scripts mjs 2/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7)
  run_id: ci-48190827652-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-09T00:06:27.344Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 4/7, tests · scripts mjs 2/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7)
  run_id: ci-48190827652-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-09T00:06:27.344Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48190827652-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-09T00:06:27.344Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48190827652-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-09T00:06:27.344Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-48190827652-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-09T00:06:27.344Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48190827652-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-09T00:06:27.344Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48190827652-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-09T00:06:27.344Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48190827652-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-09T00:06:27.344Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay

Baseline khong do: E1-E8 va lenh suite deu ghi baseline n-a (round nay khong do lai; evals.yaml khong doi tu lan baseline cuoi, round 1).

Eval khong-phan-biet: none

## Variance

none — every multi-run eval is uniform (moi eval deterministic, runs 1)

## Iterations

Round 1: baseline do lan dau; evals.yaml chot.
Round 2: E1-E7 chay, qua.
Round 3: E8 va lenh suite chay lai, qua; E1-E7 carry-forward tu round 2 (delta khong cham paths cua eval).

### Re-pin lần 1 — 2026-12-09, do chiến dịch ghim lại của mốc 3.7.0 (Mốc E) tại commit nâng số
run_id: repin-20261209T015704Z-58984
sha: 5e71d9d4822a9ab0c5dc1e4c8b5be3dbe76ae6be · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng

### Re-pin lần 2 — 2026-12-12, do chiến dịch ghim lại của Mốc F (3.8.0)
run_id: repin-20261212T062707Z-42975
sha: 6b0c7701f8bbfb65c8b994745a2a5b3c65f16ae0 · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng

### Re-pin lần 3 — 2026-12-13, do chiến dịch ghim lại của Mốc F (3.8.0) — lần hai, sau bản sửa lệnh bọc giu-nhip
run_id: repin-20261212T220855Z-23515
sha: 5d241c1ae396466ca7d1692253d285aab6958a19 · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng

### Re-pin lần 4 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0
run_id: repin-20261215T215835Z-35855
sha: fa5ceb382472af4541315d5e7549891c59687ae0 · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng
