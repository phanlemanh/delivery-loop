---
schema_version: 2
feature_slug: lenh-gop-khong-chan-vi-do-san
verdict: REJECT
failed_evals: ["E9"]
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 7c67cf182c359c229f422d4674bdc995b5bd2dc2
human_signoff:
ci_run: 48722038897 7c67cf182c359c229f422d4674bdc995b5bd2dc2
---

# Evidence Report: lenh-gop-khong-chan-vi-do-san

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
  carried_from_round: 1
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T05:10:47Z
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E2
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E2-r1
  exit_code: 0
  carried_from_round: 1
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T05:10:47Z
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E3
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E3-r1
  exit_code: 0
  carried_from_round: 1
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T05:10:47Z
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E4
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E4-r1
  exit_code: 0
  carried_from_round: 1
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T05:10:47Z
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E5
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E5-r1
  exit_code: 0
  carried_from_round: 1
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T05:10:47Z
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E6
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E6-r1
  exit_code: 0
  carried_from_round: 1
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T05:10:47Z
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E7
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E7-r1
  exit_code: 0
  carried_from_round: 1
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T05:10:47Z
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E8
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E8-r1
  exit_code: 0
  carried_from_round: 1
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T05:10:47Z
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E9
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E9-r2
  exit_code: 1
  baseline: n-a
  verifier: config:executors.test.dieu_phoi
  output: |
    ok 112 - DP1-01 cai-la-du|ok 113 - DP1-01-do doi-ten-tep|ok 114 - DP1-01-do dao-lenh|ok 115 - DP1-02 chieu-im|ok 116 - DP1-02 ngoai-git|    ok 1 - DP1-02-duong chan-s4|    ok 2 - DP1-02-duong nhip|    ok 3 - DP1-02-duong cho-nguoi|    ok 4
    (đuôi đầu ra bị cắt; lệnh thoát khác 0 — chưa đạt điều kiện «# fail 0», «# skipped 0», «# todo 0»)

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-lenh-gop-khong-chan-vi-do-san-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r2
  exit_code: 0
  verified_at: 2026-12-11T05:37:14Z

Lệnh fail không gắn eval: không có. Lệnh dãy ca điều phối của E9 (`tests/dieu-phoi/**/*.test.mjs` qua TAP) thoát khác 0 và đã gắn vào E9.

### Bộ test đọc từ CI

Lượt CI 48722038897 trên 7c67cf182c359c229f422d4674bdc995b5bd2dc2 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48722038897-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-11T05:57:22.290Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 5/7)
  run_id: ci-48722038897-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-11T05:57:22.290Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 5/7)
  run_id: ci-48722038897-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-11T05:57:22.290Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 5/7)
  run_id: ci-48722038897-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-11T05:57:22.290Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48722038897-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-11T05:57:22.290Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48722038897-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-11T05:57:22.290Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-48722038897-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-11T05:57:22.290Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48722038897-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-11T05:57:22.290Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48722038897-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-11T05:57:22.290Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48722038897-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-11T05:57:22.290Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — mọi eval feature đều red trên baseline (có phân biệt)

Ghi chú: baseline chỉ chạy cho lệnh của E9 và không đo được; E1–E8 mang từ round 1, không đo lại ở round này.

### Baseline khong do

- bash -c 'set -o pipefail; node --test --test-reporter=tap "tests/dieu-phoi/**/*.test.mjs" 2>&1 | grep -E "^ *(not )?ok [0-9]+ - DP1-|^ *not ok|^# (pass|fail|skipped|todo) " | paste -sd"|" -': baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu

## Variance

none — mọi eval nhiều lần chạy đều đồng nhất

## Iterations

Round 1: E1–E8 đạt; CI đỏ ở ca quét thẻ vì hồ sơ đang giữa chừng. Chuyển chấm vòng 2.
Round 2: E9 thất bại — lệnh dãy ca điều phối sẵn có của kho thoát khác 0 (đầu ra chỉ còn đuôi bị cắt, chưa thấy dòng «not ok» cụ thể); E1–E8 mang từ round 1 vì delta không chạm paths. Trả về triển khai để xem ca đỏ trong dãy `tests/dieu-phoi`.
