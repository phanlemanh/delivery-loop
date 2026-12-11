---
schema_version: 2
feature_slug: pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 1cd1d88e4bc1394232088057df56f9f6315703a6
human_signoff:
---

# Evidence Report: pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh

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
| E9 | AC-7 | script | PASS |

## Evidence

- eval: E1
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T10:38:25Z
  output: |
    chay.sh AC-1: đạt (3 ca)

- eval: E2
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T10:38:25Z
  output: |
    chay.sh AC-2: đạt (6 ca)

- eval: E3
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T10:38:25Z
  output: |
    chay.sh AC-3: đạt (4 ca)

- eval: E4
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T10:38:25Z
  output: |
    chay.sh AC-4: đạt (4 ca)

- eval: E5
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T10:38:25Z
  output: |
    chay.sh AC-5: đạt (2 ca)

- eval: E6
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T10:38:25Z
  output: |
    chay.sh AC-6: đạt (5 ca)

- eval: E7
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T10:38:25Z
  output: |
    chay.sh AC-7: đạt (3 ca)

- eval: E8
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T10:38:25Z
  output: |
    chay.sh AC-8: đạt (3 ca)

- eval: E9
  run_id: 48765483547
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/doc-ci-dieu-phoi.sh
  verified_at: 2026-12-11T10:38:25Z
  output: |
    ci lượt 48765483547 ô 149915990521 (tests · dieu-phoi) trên 1cd1d88e4bc1394232088057df56f9f6315703a6: kết luận success · # pass 1021|# fail 0|# skipped 0|# todo 0 · not ok: 0

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-11T10:38:25Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — moi eval feature deu red tren baseline (co phan biet)

Baseline khong do:
- bash _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh AC-1: bo qua baseline: tep _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 66677ab6bf6c084e3d4ab75491bfdbd37961ebbd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh AC-2: bo qua baseline: tep _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 66677ab6bf6c084e3d4ab75491bfdbd37961ebbd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh AC-3: bo qua baseline: tep _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 66677ab6bf6c084e3d4ab75491bfdbd37961ebbd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh AC-4: bo qua baseline: tep _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 66677ab6bf6c084e3d4ab75491bfdbd37961ebbd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh AC-5: bo qua baseline: tep _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 66677ab6bf6c084e3d4ab75491bfdbd37961ebbd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh AC-6: bo qua baseline: tep _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 66677ab6bf6c084e3d4ab75491bfdbd37961ebbd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh AC-7: bo qua baseline: tep _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 66677ab6bf6c084e3d4ab75491bfdbd37961ebbd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh AC-8: bo qua baseline: tep _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 66677ab6bf6c084e3d4ab75491bfdbd37961ebbd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/doc-ci-dieu-phoi.sh: bo qua baseline: tep _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/doc-ci-dieu-phoi.sh co o cay dang kiem nhung chua co o merge-base 66677ab6bf6c084e3d4ab75491bfdbd37961ebbd — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: E1–E9 đều đạt; không eval nào hỏng. Không có mục judgment.
