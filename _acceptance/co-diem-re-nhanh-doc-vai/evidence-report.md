---
schema_version: 2
feature_slug: co-diem-re-nhanh-doc-vai
verdict: PENDING-JUDGMENT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: b5f2d90eb45f7f7f447dfb2807dee39708ccaf97
human_signoff:
---

# Evidence Report: co-diem-re-nhanh-doc-vai

còn 2 mục trong hợp đồng chưa định đoạt — người quyết ở Cổng Bằng chứng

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

## Evidence

- eval: E1
  run_id: minted-co-diem-re-nhanh-doc-vai-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T08:29:16Z
  output: |
    CD-1: 2 ca xanh

- eval: E2
  run_id: minted-co-diem-re-nhanh-doc-vai-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T08:29:16Z
  output: |
    CD-2: 2 ca xanh

- eval: E3
  run_id: minted-co-diem-re-nhanh-doc-vai-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T08:29:16Z
  output: |
    CD-3: 5 ca xanh

- eval: E4
  run_id: minted-co-diem-re-nhanh-doc-vai-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T08:29:16Z
  output: |
    CD-4: 3 ca xanh

- eval: E5
  run_id: minted-co-diem-re-nhanh-doc-vai-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T08:29:16Z
  output: |
    CD-5: 2 ca xanh

- eval: E6
  run_id: minted-co-diem-re-nhanh-doc-vai-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T08:29:16Z
  output: |
    CD-6: 2 ca xanh

- eval: E7
  run_id: minted-co-diem-re-nhanh-doc-vai-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T08:29:16Z
  output: |
    CD-7: 2 ca xanh

- eval: E8
  run_id: minted-co-diem-re-nhanh-doc-vai-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T08:29:16Z
  output: |
    CD-8: 2 ca xanh

- eval: E9
  run_id: minted-co-diem-re-nhanh-doc-vai-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T08:29:16Z
  output: |
    CD-9: 3 ca xanh

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-co-diem-re-nhanh-doc-vai-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-15T08:29:16Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — moi eval feature deu red tren baseline (co phan biet)

Baseline khong do:
- bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-1: bo qua baseline: tep _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 80b199b56fcb7d0198f41967b8773e9f12f1a4e1 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-2: bo qua baseline: tep _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 80b199b56fcb7d0198f41967b8773e9f12f1a4e1 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-3: bo qua baseline: tep _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 80b199b56fcb7d0198f41967b8773e9f12f1a4e1 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-4: bo qua baseline: tep _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 80b199b56fcb7d0198f41967b8773e9f12f1a4e1 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-5: bo qua baseline: tep _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 80b199b56fcb7d0198f41967b8773e9f12f1a4e1 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-6: bo qua baseline: tep _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 80b199b56fcb7d0198f41967b8773e9f12f1a4e1 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-7: bo qua baseline: tep _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 80b199b56fcb7d0198f41967b8773e9f12f1a4e1 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-8: bo qua baseline: tep _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 80b199b56fcb7d0198f41967b8773e9f12f1a4e1 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh CD-9: bo qua baseline: tep _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 80b199b56fcb7d0198f41967b8773e9f12f1a4e1 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: moi eval may xanh; verdict PENDING-JUDGMENT vi con muc ngoai hop dong cho nguoi quyet o Gate 2 (xem review-findings.md).
