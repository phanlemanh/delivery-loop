---
schema_version: 2
feature_slug: lenh-gop-khong-chan-vi-do-san
verdict: REJECT
failed_evals: ["E9"]
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 347883a11e4ac6ed3100ce0f2d515e2f11f89e30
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
| E9 | AC-7 | script | FAIL |

Lệnh fail không gắn eval: không có. Lệnh duy nhất đỏ là lệnh của E9 (`bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/doc-ci-dieu-phoi.sh`), đã gắn eval.

## Evidence

- eval: E1
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E1-r4
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T06:43:49Z
  output: |
    chay.sh AC-1: đạt (3 ca)

- eval: E2
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E2-r4
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T06:43:49Z
  output: |
    chay.sh AC-2: đạt (5 ca)

- eval: E3
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E3-r4
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T06:43:49Z
  output: |
    chay.sh AC-3: đạt (3 ca)

- eval: E4
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E4-r4
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T06:43:49Z
  output: |
    chay.sh AC-4: đạt (5 ca)

- eval: E5
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E5-r4
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T06:43:49Z
  output: |
    chay.sh AC-5: đạt (5 ca)

- eval: E6
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E6-r4
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T06:43:49Z
  output: |
    chay.sh AC-6: đạt (5 ca)

- eval: E7
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E7-r4
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T06:43:49Z
  output: |
    chay.sh AC-7: đạt (3 ca)

- eval: E8
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E8-r4
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T06:43:49Z
  output: |
    chay.sh AC-8: đạt (6 ca)

- eval: E9
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E9-r4
  exit_code: 4
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/doc-ci-dieu-phoi.sh
  verified_at: 2026-12-11T06:43:49Z
  output: |
    doc-ci-dieu-phoi: không đọc được nhật ký ô 149795566400

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-lenh-gop-khong-chan-vi-do-san-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r4
  exit_code: 0
  verified_at: 2026-12-11T06:43:49Z
  output: |
    BỎ QUA: KB — không phải lượt cắt mốc (số 3.7.0 = gốc vòng)

## Known limits

## Ngoài hợp đồng

## Analyst

none — không eval nào được xếp là xanh ở cả hai phía; mọi eval đều không đo được baseline (xem dưới), nên chưa có eval nào được chứng là đỏ trên bản gốc.

### Baseline khong do

- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-1: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7a55b592157dfbb1b146f3fdd09a373c4ef1b5d2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-2: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7a55b592157dfbb1b146f3fdd09a373c4ef1b5d2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-3: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7a55b592157dfbb1b146f3fdd09a373c4ef1b5d2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-4: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7a55b592157dfbb1b146f3fdd09a373c4ef1b5d2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-5: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7a55b592157dfbb1b146f3fdd09a373c4ef1b5d2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-6: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7a55b592157dfbb1b146f3fdd09a373c4ef1b5d2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-7: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7a55b592157dfbb1b146f3fdd09a373c4ef1b5d2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-8: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 7a55b592157dfbb1b146f3fdd09a373c4ef1b5d2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/doc-ci-dieu-phoi.sh: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/doc-ci-dieu-phoi.sh co o cay dang kiem nhung chua co o merge-base 7a55b592157dfbb1b146f3fdd09a373c4ef1b5d2 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — mọi eval chạy một lượt, không eval nào ngẫu nhiên.

## Judge panels

Không có panel nào: không eval nào thuộc loại judgment, nên không có mục chờ người chốt.

## Iterations

Round 2: E9 đỏ ở ba ca nhạy tải ngoài phần việc, CI xanh trên cùng commit; chuyển E9 sang đọc từ ô CI.
Round 3: REJECT — E9 vẫn đỏ ở máy tải cao, thêm một phát hiện trong AC-5; hết ba vòng, chờ người. Sau đó sửa dấu tha chỉ đi theo lần gộp được và để E9 đọc bộ ca điều phối từ ô CI.
Round 4: E9 vẫn đỏ — script đọc CI không đọc được nhật ký ô 149795566400 trên commit đang kiểm; E1–E8 xanh. Vượt trần ba vòng, chuyển người quyết.
