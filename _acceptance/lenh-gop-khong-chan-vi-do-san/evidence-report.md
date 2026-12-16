---
schema_version: 2
feature_slug: lenh-gop-khong-chan-vi-do-san
verdict: PASS
failed_evals: []
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 7e9f23e034dc1fbccda7247c08271de33f28ceda
human_signoff:
ci_run: 48736104512 9cf6b0559adacda2628adfe402b90ce0f1551efe
---

# Evidence Report: lenh-gop-khong-chan-vi-do-san

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS (mang từ vòng 5) |
| E2 | AC-2 | test | PASS (mang từ vòng 5) |
| E3 | AC-3 | test | PASS (mang từ vòng 5) |
| E4 | AC-4 | test | PASS (mang từ vòng 5) |
| E5 | AC-5 | test | PASS (mang từ vòng 5) |
| E6 | AC-6 | test | PASS (mang từ vòng 5) |
| E7 | AC-7 | test | PASS (mang từ vòng 5) |
| E8 | AC-8 | test | PASS (mang từ vòng 5) |
| E9 | AC-7 | script | PASS (mang từ vòng 5) |

## Evidence

- eval: E1
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E1-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T07:12:59Z
  carried_from_round: 5
  output: |
    carry-forward tu round 5 — delta khong cham paths cua eval

- eval: E2
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E2-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T07:12:59Z
  carried_from_round: 5
  output: |
    carry-forward tu round 5 — delta khong cham paths cua eval

- eval: E3
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E3-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T07:12:59Z
  carried_from_round: 5
  output: |
    carry-forward tu round 5 — delta khong cham paths cua eval

- eval: E4
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E4-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T07:12:59Z
  carried_from_round: 5
  output: |
    carry-forward tu round 5 — delta khong cham paths cua eval

- eval: E5
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E5-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T07:12:59Z
  carried_from_round: 5
  output: |
    carry-forward tu round 5 — delta khong cham paths cua eval

- eval: E6
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E6-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T07:12:59Z
  carried_from_round: 5
  output: |
    carry-forward tu round 5 — delta khong cham paths cua eval

- eval: E7
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E7-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T07:12:59Z
  carried_from_round: 5
  output: |
    carry-forward tu round 5 — delta khong cham paths cua eval

- eval: E8
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E8-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh
  verified_at: 2026-12-11T07:12:59Z
  carried_from_round: 5
  output: |
    carry-forward tu round 5 — delta khong cham paths cua eval

- eval: E9
  run_id: minted-lenh-gop-khong-chan-vi-do-san-E9-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/lenh-gop-khong-chan-vi-do-san/rang/doc-ci-dieu-phoi.sh
  verified_at: 2026-12-11T07:12:59Z
  carried_from_round: 5
  output: |
    carry-forward tu round 5 — delta khong cham paths cua eval

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-lenh-gop-khong-chan-vi-do-san-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r6
  exit_code: 0
  verified_at: 2026-12-11T07:25:10Z

### Bộ test đọc từ CI

Lượt CI 48736104512 trên 9cf6b0559adacda2628adfe402b90ce0f1551efe — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48736104512-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-11T07:39:05.741Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7)
  run_id: ci-48736104512-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-11T07:39:05.741Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7)
  run_id: ci-48736104512-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-11T07:39:05.741Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7)
  run_id: ci-48736104512-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-11T07:39:05.741Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48736104512-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-11T07:39:05.741Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48736104512-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-11T07:39:05.741Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-48736104512-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-11T07:39:05.741Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48736104512-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-11T07:39:05.741Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48736104512-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-11T07:39:05.741Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48736104512-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-11T07:39:05.741Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 4 — baseline khong do lai round nay

Khong co eval khong-phan-biet nao duoc liet ke. Lenh suite xanh-ca-hai-phia la regression-guard binh thuong.

## Variance

none — khong co eval nhieu lan chay; moi eval deterministic.

## Judge

Khong co judge panel nao trong round nay — khong co judgment item cho nguoi quyet.

## Iterations

Round 4: E9 failed — E9 doc nhat ky CI luc luot chua xong; lenh E9 doc theo tung o CI, cham lai.
Round 5: E1-E9 deu xanh, E9 doc o CI dieu-phoi xanh tren 695359d.
Round 6: chi chay lai lenh suite; E1-E9 carry-forward tu round 5 — delta khong cham paths cua eval.

### Re-pin lần 1 — 2026-12-11, do gộp nhánh chính mới nhất trước khi gộp PR 125
run_id: repin-20261211T081600Z-14290
sha: 8f8d61678250ee5f34431932161fffc8f53b89a4 · suites: 11 lệnh exit 0 · evals: 9/9 eval máy đạt kỳ vọng

### Re-pin lần 2 — 2026-12-13, do chiến dịch ghim lại của Mốc F (3.8.0) — NM7, NM8 sau khi CI chạy trên đúng commit
run_id: repin-20261213T025346Z-48119
sha: 32dc7c0973e5b328d77444dde0e9759f54c45f89 · suites: 11 lệnh exit 0 · evals: 9/9 eval máy đạt kỳ vọng

### Re-pin lần 3 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0 — ba hồ sơ chờ lượt CI và thước đã nới
run_id: repin-20261216T030814Z-87460
sha: 7e9f23e034dc1fbccda7247c08271de33f28ceda · suites: 11 lệnh exit 0 · evals: 9/9 eval máy đạt kỳ vọng
