---
schema_version: 2
feature_slug: pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh
verdict: REJECT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 3d7ee3a5b986b29519737e173f5a115978987d4b
human_signoff:
ci_run: 48785338558 3d7ee3a5b986b29519737e173f5a115978987d4b
---

# Evidence Report: pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS (mang từ vòng 2) |
| E2 | AC-2 | test | PASS (mang từ vòng 2) |
| E3 | AC-3 | test | PASS (mang từ vòng 2) |
| E4 | AC-4 | test | PASS (mang từ vòng 2) |
| E5 | AC-5 | test | PASS (mang từ vòng 2) |
| E6 | AC-6 | test | PASS (mang từ vòng 2) |
| E7 | AC-7 | test | PASS (mang từ vòng 2) |
| E8 | AC-8 | test | PASS (mang từ vòng 2) |
| E9 | AC-7 | script | PASS |

## Evidence

- eval: E1
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E1-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T12:11:32Z
  carried_from_round: 2
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E2
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E2-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T12:11:32Z
  carried_from_round: 2
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E3
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T12:11:32Z
  carried_from_round: 2
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E4
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T12:11:32Z
  carried_from_round: 2
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E5
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T12:11:32Z
  carried_from_round: 2
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E6
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T12:11:32Z
  carried_from_round: 2
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E7
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E7-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T12:11:32Z
  carried_from_round: 2
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E8
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E8-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T12:11:32Z
  carried_from_round: 2
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E9
  run_id: 48785338558
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/doc-ci-dieu-phoi.sh
  verified_at: 2026-12-11T13:55:33Z
  output: |
    ci lượt 48785338558 ô 149984115855 (tests · dieu-phoi) trên 3d7ee3a5b986b29519737e173f5a115978987d4b: kết luận success · # pass 1023|# fail 0|# skipped 0|# todo 0 · not ok: 0

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r3
  exit_code: 0
  verified_at: 2026-12-11T13:55:33Z

### Bộ test đọc từ CI

Lượt CI 48785338558 trên 3d7ee3a5b986b29519737e173f5a115978987d4b — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48785338558-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-11T13:58:29.554Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 7/7)
  run_id: ci-48785338558-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-11T13:58:29.554Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 7/7)
  run_id: ci-48785338558-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-11T13:58:29.554Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 7/7)
  run_id: ci-48785338558-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-11T13:58:29.554Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48785338558-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-11T13:58:29.554Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48785338558-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-11T13:58:29.554Z
- khoá executors.test.plugins_vung_2: đỏ — «tests · plugins vung 2» failure
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48785338558-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-11T13:58:29.554Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48785338558-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-11T13:58:29.554Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48785338558-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-11T13:58:29.554Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay

Baseline khong do: moi eval ghi n-a vi evals.yaml khong doi tu lan baseline cuoi (round 1). Khong co eval khong-phan-biet nao duoc liet ke.

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: baseline do lan dau; evals.yaml chot tu day.
Round 2: E1–E8 xanh, E9 chua co o CI (PR xung dot voi nhanh chinh) — tra ve cho buoc gop nhanh chinh.
Round 3: E1–E8 carry-forward tu round 2; E9 doc o CI dieu-phoi tren dung commit da ghim — xanh, verdict PASS.
