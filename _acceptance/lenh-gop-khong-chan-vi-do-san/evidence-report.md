---
schema_version: 2
feature_slug: lenh-gop-khong-chan-vi-do-san
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 695359d4c1eb1ad9880f656e11dc5afabce95ec0
human_signoff:
---

# Evidence Report: lenh-gop-khong-chan-vi-do-san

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
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E1-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T07:12:59Z
  output: |
    chay.sh AC-1: đạt (3 ca)

- eval: E2
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E2-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T07:12:59Z
  output: |
    chay.sh AC-2: đạt (5 ca)

- eval: E3
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E3-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T07:12:59Z
  output: |
    chay.sh AC-3: đạt (3 ca)

- eval: E4
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E4-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T07:12:59Z
  output: |
    chay.sh AC-4: đạt (5 ca)

- eval: E5
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E5-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T07:12:59Z
  output: |
    chay.sh AC-5: đạt (5 ca)

- eval: E6
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E6-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T07:12:59Z
  output: |
    chay.sh AC-6: đạt (5 ca)

- eval: E7
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E7-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T07:12:59Z
  output: |
    chay.sh AC-7: đạt (3 ca)

- eval: E8
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E8-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T07:12:59Z
  output: |
    chay.sh AC-8: đạt (6 ca)

- eval: E9
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E9-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/doc-ci-dieu-phoi.sh
  verified_at: 2026-12-11T07:12:59Z
  output: |
    ci lượt 48732586524 ô 149805251828 (tests · dieu-phoi) trên 695359d4c1eb1ad9880f656e11dc5afabce95ec0: kết luận success · # pass 974|# fail 0|# skipped 0|# todo 0 · not ok: 0

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-lenh-gop-khong-chan-vi-do-san-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r5
  exit_code: 0
  verified_at: 2026-12-11T07:12:59Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 4 — baseline khong do lai round nay

Eval không-phân-biệt: none. Lệnh suite xanh cả hai phía là regression-guard bình thường, không liệt kê.

## Variance

none — mọi eval round này đều chạy một lần, xác định (runs: 1), không có eval đa lần.

## Iterations

Round 3: E9 vẫn đỏ ở máy chấm tải cao, thêm một phát hiện trong AC-5. Hết ba vòng, chờ người.
Round 4: tám eval xanh, E9 đọc nhật ký CI lúc lượt chưa xong. Lệnh E9 đổi sang đọc theo từng ô.
Round 5: chín eval xanh; E9 đọc ô «tests · dieu-phoi» trên đúng commit 695359d4c1eb1ad9880f656e11dc5afabce95ec0. Ba mục ngoài hợp đồng mới ghi ở review-findings.md.
