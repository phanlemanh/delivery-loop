---
schema_version: 2
feature_slug: lenh-gop-khong-chan-vi-do-san
verdict: REJECT
failed_evals: ["E9"]
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 461da248b6181df24ed3cd534e345768ee8c6da6
human_signoff:
---

# Evidence Report: lenh-gop-khong-chan-vi-do-san

Vòng 3. Eval E9 (hồi quy toàn bộ ca điều phối của kho) đỏ ở lượt chạy vòng này; tám eval E1–E8 giữ nguyên từ vòng 1 vì delta không chạm đường dẫn của chúng.

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS (mang từ vòng 1) |
| E2 | AC-2 | test | PASS (mang từ vòng 1) |
| E3 | AC-3 | test | PASS (mang từ vòng 1) |
| E4 | AC-4 | test | PASS (mang từ vòng 1) |
| E5 | AC-5 | test | PASS (mang từ vòng 1) |
| E6 | AC-6 | test | PASS (mang từ vòng 1) |
| E7 | AC-7 | test | PASS (mang từ vòng 1) |
| E8 | AC-8 | test | PASS (mang từ vòng 1) |
| E9 | AC-7 | test | FAIL |

## Evidence

- eval: E1
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E1-r1
  exit_code: 0
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T04:51:43Z
  carried_from_round: 1
  note: carry-forward từ vòng 1 — delta không chạm paths của eval

- eval: E2
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E2-r1
  exit_code: 0
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T04:51:43Z
  carried_from_round: 1
  note: carry-forward từ vòng 1 — delta không chạm paths của eval

- eval: E3
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E3-r1
  exit_code: 0
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T04:51:43Z
  carried_from_round: 1
  note: carry-forward từ vòng 1 — delta không chạm paths của eval

- eval: E4
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E4-r1
  exit_code: 0
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T04:51:43Z
  carried_from_round: 1
  note: carry-forward từ vòng 1 — delta không chạm paths của eval

- eval: E5
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E5-r1
  exit_code: 0
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T04:51:43Z
  carried_from_round: 1
  note: carry-forward từ vòng 1 — delta không chạm paths của eval

- eval: E6
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E6-r1
  exit_code: 0
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T04:51:43Z
  carried_from_round: 1
  note: carry-forward từ vòng 1 — delta không chạm paths của eval

- eval: E7
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E7-r1
  exit_code: 0
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T04:51:43Z
  carried_from_round: 1
  note: carry-forward từ vòng 1 — delta không chạm paths của eval

- eval: E8
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E8-r1
  exit_code: 0
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T04:51:43Z
  carried_from_round: 1
  note: carry-forward từ vòng 1 — delta không chạm paths của eval

- eval: E9
  run_id: r3-l1-1-20261211060000
  exit_code: 1
  baseline: n-a
  verifier: config:executors.test.dieu_phoi
  verified_at: 2026-12-11T06:00:00Z
  output: |
    ok 112 - DP1-01 cai-la-du
    ok 113 - DP1-01-do doi-ten-tep
    ok 114 - DP1-01-do dao-lenh
    ok 115 - DP1-02 chieu-im
    ok 116 - DP1-02 ngoai-git
        ok 1 - DP1-02-duong chan-s4
        ok 2 - DP1-02-duong nhip
        ok 3 - DP1-02-duong cho-nguoi
        ok 4 ...
    (đuôi đầu ra bị cắt trước dòng tổng kết; lệnh thoát khác 0 nên điều kiện «# fail 0» của eval không được chứng)

Lệnh E9 là lệnh fail duy nhất của vòng và nó gắn với E9, nên không có lệnh fail nào không gắn eval.

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-lenh-gop-khong-chan-vi-do-san-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r3
  exit_code: 0
  verified_at: 2026-12-11T06:00:00Z
  output: |
    BỎ QUA: KB — không phải lượt cắt mốc (số 3.7.0 = gốc vòng)

## Known limits

## Ngoài hợp đồng

## Analyst

none — mọi eval feature đều đỏ trên baseline (có phân biệt). Ghi chú thật: E1–E8 không có phép đo baseline ở vòng này (carry-forward); E9 không đo được baseline.

Baseline khong do
- bash -c 'set -o pipefail; node --test --test-reporter=tap "tests/dieu-phoi/**/*.test.mjs" 2>&1 | grep -E "^ *(not )?ok [0-9]+ - DP1-|^ *not ok|^# (pass|fail|skipped|todo) " | paste -sd"|" -': baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu

## Variance

none — mọi eval nhiều lần chạy đều đồng đều (không eval nào có runs > 1).

## Iterations

Round 1: lượt chấm ĐẠT nhưng CI đỏ ở ca quét thẻ vì hồ sơ đang giữa chừng. Chuyển sang vòng 2.
Round 2: E9 đỏ ở ba ca nhạy tải ngoài phần việc, CI xanh trên cùng commit. Chuyển sang vòng 3.
Round 3: E9 đỏ (lệnh thoát khác 0, đuôi đầu ra bị cắt trước dòng tổng kết, chưa xác định được ca nào đỏ từ phần đầu ra còn lại). E1–E8 giữ nguyên từ vòng 1. Trả về triển khai.
