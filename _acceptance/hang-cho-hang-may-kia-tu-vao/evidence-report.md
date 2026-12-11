---
schema_version: 2
feature_slug: hang-cho-hang-may-kia-tu-vao
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 50a2af7d85641e78b3121aff506780da1c3b0de1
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
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T06:36:59Z
  output: |
    bash _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh AC-1
    chay.sh AC-1: đạt (4 ca)

- eval: E2
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T06:36:59Z
  output: |
    bash _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh AC-2
    chay.sh AC-2: đạt (3 ca)

- eval: E3
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T06:36:59Z
  output: |
    bash _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh AC-3
    chay.sh AC-3: đạt (4 ca)

- eval: E4
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T06:36:59Z
  output: |
    bash _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh AC-4
    chay.sh AC-4: đạt (2 ca)

- eval: E5
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T06:36:59Z
  output: |
    bash _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh AC-5
    chay.sh AC-5: đạt (2 ca)

- eval: E6
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T06:36:59Z
  output: |
    bash _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh AC-6
    chay.sh AC-6: đạt (2 ca)

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-hang-cho-hang-may-kia-tu-vao-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-11T06:36:59Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — không eval nào xanh ở cả hai phía; cả sáu eval không đo được trên baseline (xem bên dưới), nên chưa có bằng chứng phân biệt từ phép A/B.

Baseline khong do
- bash _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh AC-1: bo qua baseline: tep _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7a55b592157dfbb1b146f3fdd09a373c4ef1b5d2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh AC-2: bo qua baseline: tep _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7a55b592157dfbb1b146f3fdd09a373c4ef1b5d2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh AC-3: bo qua baseline: tep _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7a55b592157dfbb1b146f3fdd09a373c4ef1b5d2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh AC-4: bo qua baseline: tep _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7a55b592157dfbb1b146f3fdd09a373c4ef1b5d2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh AC-5: bo qua baseline: tep _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7a55b592157dfbb1b146f3fdd09a373c4ef1b5d2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh AC-6: bo qua baseline: tep _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7a55b592157dfbb1b146f3fdd09a373c4ef1b5d2 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: E1–E6 đều đạt; không eval nào thất bại. Chưa có vòng trả về.

