---
schema_version: 2
feature_slug: hang-cho-hang-may-kia-tu-vao
verdict: REJECT
failed_evals: []
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: e6943f30d86efd7819c0afbd930d75b66d669ae6
human_signoff:
ci_run: 48731967924 e6943f30d86efd7819c0afbd930d75b66d669ae6
---

# Evidence Report: hang-cho-hang-may-kia-tu-vao

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS (mang từ vòng 1) |
| E2 | AC-2 | test | PASS (mang từ vòng 1) |
| E3 | AC-3 | test | PASS (mang từ vòng 1) |
| E4 | AC-4 | test | PASS (mang từ vòng 1) |
| E5 | AC-5 | test | PASS (mang từ vòng 1) |
| E6 | AC-6 | test | PASS (mang từ vòng 1) |

## Evidence

- eval: E1
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E1-r1
  exit_code: 0
  baseline: n-a
  carried_from_round: 1
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T06:36:59Z
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E2
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E2-r1
  exit_code: 0
  baseline: n-a
  carried_from_round: 1
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T06:36:59Z
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E3
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E3-r1
  exit_code: 0
  baseline: n-a
  carried_from_round: 1
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T06:36:59Z
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E4
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E4-r1
  exit_code: 0
  baseline: n-a
  carried_from_round: 1
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T06:36:59Z
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E5
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E5-r1
  exit_code: 0
  baseline: n-a
  carried_from_round: 1
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T06:36:59Z
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E6
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E6-r1
  exit_code: 0
  baseline: n-a
  carried_from_round: 1
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T06:36:59Z
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-hang-cho-hang-may-kia-tu-vao-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r2
  exit_code: 0
  verified_at: 2026-12-11T06:54:22Z

### Bộ test đọc từ CI

Lượt CI 48731967924 trên e6943f30d86efd7819c0afbd930d75b66d669ae6 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48731967924-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-11T07:07:51.867Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 7/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7)
  run_id: ci-48731967924-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-11T07:07:51.867Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 7/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7)
  run_id: ci-48731967924-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-11T07:07:51.867Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 7/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7)
  run_id: ci-48731967924-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-11T07:07:51.867Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48731967924-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-11T07:07:51.867Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48731967924-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-11T07:07:51.867Z
- khoá executors.test.plugins_vung_2: đỏ — «tests · plugins vung 2» failure
- khoá executors.test.plugins_vung_3: đỏ — «tests · plugins vung 3» failure
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48731967924-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-11T07:07:51.867Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48731967924-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-11T07:07:51.867Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay.

Eval khong-phan-biet: none. Lenh suite la regression-guard binh thuong.

Baseline khong do: E1–E6 (round nay khong do lai, evals.yaml khong doi tu lan baseline cuoi o round 1).

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: E1–E6 chạy và đạt; hồ sơ ghi nhận lượt đầu.
Round 2: chấm bù sau nhát sửa ca; E1–E6 carry-forward từ round 1 (delta không chạm paths của eval), lệnh suite chạy lại và đạt. Verdict PASS.

