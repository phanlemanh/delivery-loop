---
schema_version: 2
feature_slug: khoa-cham-cap-may-co-hang-cho
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: fa5ceb382472af4541315d5e7549891c59687ae0
human_signoff:
ci_run: 48717546817 1f21b945144d8989d6e94ff9d142b1359c3cd6fe
---

# Evidence Report: khoa-cham-cap-may-co-hang-cho

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS (mang từ vòng 1) |
| E2 | AC-2 | test | PASS (mang từ vòng 1) |
| E3 | AC-3 | test | PASS (mang từ vòng 1) |
| E4 | AC-4 | test | PASS (mang từ vòng 1) |
| E5 | AC-5 | test | PASS (mang từ vòng 1) |
| E6 | AC-6 | test | PASS (mang từ vòng 1) |
| E7 | AC-7 | test | PASS (mang từ vòng 1) |

## Evidence

- eval: E1
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  carried_from_round: 1
  note: carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E2
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  carried_from_round: 1
  note: carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E3
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  carried_from_round: 1
  note: carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E4
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  carried_from_round: 1
  note: carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E5
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  carried_from_round: 1
  note: carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E6
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  carried_from_round: 1
  note: carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E7
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  carried_from_round: 1
  note: carry-forward tu round 1 — delta khong cham paths cua eval

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-khoa-cham-cap-may-co-hang-cho-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r3
  exit_code: 0
  verified_at: 2026-12-11T05:05:46Z

### Bộ test đọc từ CI

Lượt CI 48717546817 trên 1f21b945144d8989d6e94ff9d142b1359c3cd6fe — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48717546817-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-11T05:13:55.886Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 4/7, tests · scripts mjs 7/7, tests · scripts mjs 5/7, tests · scripts mjs 1/7)
  run_id: ci-48717546817-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-11T05:13:55.886Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 4/7, tests · scripts mjs 7/7, tests · scripts mjs 5/7, tests · scripts mjs 1/7)
  run_id: ci-48717546817-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-11T05:13:55.886Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 4/7, tests · scripts mjs 7/7, tests · scripts mjs 5/7, tests · scripts mjs 1/7)
  run_id: ci-48717546817-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-11T05:13:55.886Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48717546817-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-11T05:13:55.886Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48717546817-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-11T05:13:55.886Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-48717546817-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-11T05:13:55.886Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48717546817-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-11T05:13:55.886Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48717546817-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-11T05:13:55.886Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48717546817-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-11T05:13:55.886Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay.

Khong co eval khong-phan-biet duoc liet ke.

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: E1–E7 chay lan dau, tat ca PASS (nguon carry-forward cua cac eval).
Round 2: PASS tren c8b5b8f.
Round 3: PASS tren 1f21b94 — E1–E7 carry-forward tu round 1 (delta khong cham paths cua eval); lenh suite chay lai, xanh.


### Re-pin lần 1 — 2026-12-12, do chiến dịch ghim lại của Mốc F (3.8.0)
run_id: repin-20261212T062707Z-42975
sha: 6b0c7701f8bbfb65c8b994745a2a5b3c65f16ae0 · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng

### Re-pin lần 2 — 2026-12-13, do chiến dịch ghim lại của Mốc F (3.8.0) — lần hai, sau bản sửa lệnh bọc giu-nhip
run_id: repin-20261212T220855Z-23515
sha: 5d241c1ae396466ca7d1692253d285aab6958a19 · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng

### Re-pin lần 3 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0
run_id: repin-20261215T215835Z-35855
sha: fa5ceb382472af4541315d5e7549891c59687ae0 · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng
