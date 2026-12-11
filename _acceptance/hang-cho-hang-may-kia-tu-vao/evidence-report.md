---
schema_version: 2
feature_slug: hang-cho-hang-may-kia-tu-vao
verdict: PASS
failed_evals: []
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: e6943f30d86efd7819c0afbd930d75b66d669ae6
human_signoff:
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

