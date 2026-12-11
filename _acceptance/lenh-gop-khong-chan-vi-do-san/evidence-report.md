---
schema_version: 2
feature_slug: lenh-gop-khong-chan-vi-do-san
verdict: BLOCKED
failed_evals: []
reason: "E9 — lệnh bash -c 'set -o pipefail; node --test ... tests/dieu-phoi/**/*.test.mjs ...' không trả dòng __EXIT=<n> và không có dòng tổng kết «# pass/# fail»; đầu ra dừng giữa dòng ở «    ok 4 », công cụ báo lỗi nhưng không có chuỗi timeout/killed rõ ràng. Không đủ bằng chứng để kết luận PASS hay FAIL; không chạy lại để tránh chọn kết quả đẹp. Cách gỡ: chạy lại lệnh nguyên văn trong nền (run_in_background) rồi đọc đuôi tệp để lấy __EXIT thật."
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 6c451769363b220f151bcc7abde92477415514af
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
| E9 | AC-7 | test | BLOCKED |

## Evidence

- eval: E1
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T04:51:43Z
  output: |
    chay.sh AC-1: đạt (3 ca)

- eval: E2
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T04:51:43Z
  output: |
    chay.sh AC-2: đạt (5 ca)

- eval: E3
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T04:51:43Z
  output: |
    chay.sh AC-3: đạt (3 ca)

- eval: E4
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T04:51:43Z
  output: |
    chay.sh AC-4: đạt (5 ca)

- eval: E5
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T04:51:43Z
  output: |
    chay.sh AC-5: đạt (3 ca)

- eval: E6
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T04:51:43Z
  output: |
    chay.sh AC-6: đạt (3 ca)

- eval: E7
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T04:51:43Z
  output: |
    chay.sh AC-7: đạt (3 ca)

- eval: E8
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T04:51:43Z
  output: |
    chay.sh AC-8: đạt (6 ca)

- eval: E9
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E9-r1
  exit_code: không xác định (đầu ra bị cắt trước dòng tổng kết)
  baseline: n-a
  verifier: config:executors.test.dieu_phoi
  verified_at: 2026-12-11T04:51:43Z
  output: |
    ok 112 - DP1-01 cai-la-du|ok 113 - DP1-01-do doi-ten-tep|ok 114 - DP1-01-do dao-lenh|ok 115 - DP1-02 chieu-im|ok 116 - DP1-02 ngoai-git|    ok 1 - DP1-02-duong chan-s4|    ok 2 - DP1-02-duong nhip|    ok 3 - DP1-02-duong cho-nguoi|    ok 4
    (cắt giữa dòng; không có «# pass» / «# fail» — chưa kết luận được)

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-lenh-gop-khong-chan-vi-do-san-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-11T04:51:43Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — không có eval nào được xác nhận xanh ở cả hai phía; baseline không đo được cho cả chín eval nên chưa thể nói eval nào đỏ trên code cũ.

Baseline khong do

- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-1: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base d5654aebd13c5b407a6b233318e4b5c13854470e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-2: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base d5654aebd13c5b407a6b233318e4b5c13854470e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-3: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base d5654aebd13c5b407a6b233318e4b5c13854470e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-4: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base d5654aebd13c5b407a6b233318e4b5c13854470e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-5: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base d5654aebd13c5b407a6b233318e4b5c13854470e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-6: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base d5654aebd13c5b407a6b233318e4b5c13854470e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-7: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base d5654aebd13c5b407a6b233318e4b5c13854470e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-8: bo qua baseline: tep _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh co o cay dang kiem nhung chua co o merge-base d5654aebd13c5b407a6b233318e4b5c13854470e — eval moi, chay tren code cu khong phan biet gi
- bash -c 'set -o pipefail; node --test --test-reporter=tap "tests/dieu-phoi/**/*.test.mjs" 2>&1 | grep -E "^ *(not )?ok [0-9]+ - DP1-|^ *not ok|^# (pass|fail|skipped|todo) " | paste -sd"|" -': baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu

## Variance

none — every multi-run eval is uniform

## Judge

Không có judgment item và không có panel nào được đề xuất cho vòng này (mọi eval là máy, executor test). Human_override: để trống.

## Iterations

Round 1: E1–E8 đạt; E9 BLOCKED — lệnh bộ test điều phối bị cắt đầu ra trước dòng tổng kết, cần chạy lại trong nền với thời hạn dài hơn.
