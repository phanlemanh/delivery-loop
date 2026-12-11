---
schema_version: 2
feature_slug: khoa-cham-cap-may-co-hang-cho
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: c8b5b8ff4e0f1e61217fe1443b2e051badb374ee
human_signoff:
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
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E2
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E3
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E4
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E5
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E6
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E7
  run_id: minted-khoa-cham-cap-may-co-hang-cho-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh
  verified_at: 2026-12-11T04:16:14Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-khoa-cham-cap-may-co-hang-cho-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r2
  exit_code: 0
  verified_at: 2026-12-11T04:44:37Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay.

Eval khong-phan-biet: none (khong eval nao duoc liet ke).

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: bảy eval E1–E7 đạt, gói bằng chứng lượt chấm 1.
Round 2: CI đọc trên commit chấm; E1–E7 mang từ round 1 (delta không chạm paths của eval), lệnh suite chạy lại, kết quả PASS.

