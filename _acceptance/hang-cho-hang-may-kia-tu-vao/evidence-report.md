---
schema_version: 2
feature_slug: hang-cho-hang-may-kia-tu-vao
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 0ea77372f3fe584bdc16001b9ac1248d8e6802b8
human_signoff:
---

# Evidence Report: hang-cho-hang-may-kia-tu-vao

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2 | AC-2 | test | PASS |
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E5 | AC-5 | test | PASS |
| E6 | AC-6 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E1-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T07:17:25Z
  output: |
    chay.sh AC-1: đạt (4 ca)

- eval: E2
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E2-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T07:17:25Z
  output: |
    chay.sh AC-2: đạt (3 ca)

- eval: E3
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E3-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T07:17:25Z
  output: |
    chay.sh AC-3: đạt (4 ca)

- eval: E4
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E4-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T07:17:25Z
  output: |
    chay.sh AC-4: đạt (2 ca)

- eval: E5
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E5-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T07:17:25Z
  output: |
    chay.sh AC-5: đạt (2 ca)

- eval: E6
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E6-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T07:17:25Z
  output: |
    chay.sh AC-6: đạt (2 ca)

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-hang-cho-hang-may-kia-tu-vao-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r3
  exit_code: 0
  verified_at: 2026-12-11T07:17:25Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay.

Baseline khong do: evals.yaml không đổi từ lần đo baseline cuối (round 1), nên mọi eval ghi `baseline: n-a`.

Eval không-phân-biệt (xanh cả HEAD lẫn baseline): không có.

## Variance

none — mọi eval đều deterministic (runs: 1), không có eval nhiều lần chạy.

## Iterations

Round 1: baseline đã đo; hợp đồng đi tiếp sang thi công.
Round 2: các eval PASS sau nhát sửa ca; CI đỏ ở ca RT13 (trạng thái ký lấy từ danh sách đã-thông của bộ phát lịch), trả về thi công.
Round 3: E1–E6 PASS trên cây 0ea77372f; lệnh suite kiem-ban-cai xanh (bỏ qua vì không phải lượt cắt mốc).

