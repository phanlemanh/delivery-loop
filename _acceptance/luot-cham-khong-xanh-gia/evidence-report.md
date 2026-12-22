---
schema_version: 2
feature_slug: luot-cham-khong-xanh-gia
verdict: PASS
failed_evals: []
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 63a974c9b088b42c65d61d627dbcd6cebeed8e3f
human_signoff:
---

# Evidence Report: luot-cham-khong-xanh-gia

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E6 | AC-6 | test | PASS |
| E9 | AC-9 | test | PASS |
| E10 | AC-10 | test | PASS |
| E11 | AC-11 | test | PASS |
| E12 | AC-12 | test | PASS |
| E13 | AC-13 | test | PASS |

## Evidence

- eval: E3
  run_id: minted-luot-cham-khong-xanh-gia-E3-r4
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T23:52:53Z
  output: |
    XG-3: 3 ca xanh

- eval: E4
  run_id: minted-luot-cham-khong-xanh-gia-E4-r4
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T23:52:53Z
  output: |
    XG-4: 3 ca xanh

- eval: E6
  run_id: minted-luot-cham-khong-xanh-gia-E6-r4
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T23:52:53Z
  output: |
    XG-6: 4 ca xanh

- eval: E9
  run_id: minted-luot-cham-khong-xanh-gia-E9-r4
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T23:52:53Z
  output: |
    XG-9: 1 ca xanh

- eval: E10
  run_id: minted-luot-cham-khong-xanh-gia-E10-r4
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T23:52:53Z
  output: |
    XG-10: 3 ca xanh

- eval: E11
  run_id: minted-luot-cham-khong-xanh-gia-E11-r4
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T23:52:53Z
  output: |
    XG-11: 1 ca xanh

- eval: E12
  run_id: minted-luot-cham-khong-xanh-gia-E12-r4
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T23:52:53Z
  output: |
    XG-12: 1 ca xanh

- eval: E13
  run_id: minted-luot-cham-khong-xanh-gia-E13-r4
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T23:52:53Z
  output: |
    XG-13: 1 ca xanh

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-luot-cham-khong-xanh-gia-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r4
  exit_code: 0
  verified_at: 2026-12-21T23:52:53Z

## Known limits

## Ngoài hợp đồng
Có mục ngoài hợp đồng chờ người quyết ở Cổng Bằng chứng — xem review-findings.md.

## Analyst

none — moi eval feature deu red tren baseline (co phan biet)

Baseline khong do
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-3: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base e2306aec71610139add8553883d9a7207d978746 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-4: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base e2306aec71610139add8553883d9a7207d978746 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-6: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base e2306aec71610139add8553883d9a7207d978746 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-9: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base e2306aec71610139add8553883d9a7207d978746 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-10: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base e2306aec71610139add8553883d9a7207d978746 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-11: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base e2306aec71610139add8553883d9a7207d978746 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-12: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base e2306aec71610139add8553883d9a7207d978746 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-13: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base e2306aec71610139add8553883d9a7207d978746 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 4: E3, E4, E6, E9, E10, E11, E12, E13 đều xanh trên cây ở commit 63a974c9b; verdict PASS. Các round trước: lịch sử không được truyền vào lượt soạn này.
