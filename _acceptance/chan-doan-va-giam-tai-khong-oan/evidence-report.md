---
schema_version: 2
feature_slug: chan-doan-va-giam-tai-khong-oan
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: fa5ceb382472af4541315d5e7549891c59687ae0
human_signoff: Phan Le Manh 2026-12-08
ci_run: 48055995773 a36eea97a56bc0557664339cb7b5b0c12147ac41
---

# Evidence Report: chan-doan-va-giam-tai-khong-oan

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2 | AC-2 | test | PASS |
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E5 | AC-5 | test | PASS |
| E6 | AC-6 | test | PASS |
| E7 | AC-7 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-chan-doan-va-giam-tai-khong-oan-E1-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh
  verified_at: 2026-12-08T13:51:02Z
  output: |
    CD-1: 1 ca xanh

- eval: E2
  run_id: minted-chan-doan-va-giam-tai-khong-oan-E2-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh
  verified_at: 2026-12-08T13:51:02Z
  output: |
    CD-2: 1 ca xanh

- eval: E3
  run_id: minted-chan-doan-va-giam-tai-khong-oan-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh
  verified_at: 2026-12-08T13:51:02Z
  output: |
    CD-3: 1 ca xanh

- eval: E4
  run_id: minted-chan-doan-va-giam-tai-khong-oan-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh
  verified_at: 2026-12-08T13:51:02Z
  output: |
    CD-4: 1 ca xanh

- eval: E5
  run_id: minted-chan-doan-va-giam-tai-khong-oan-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh
  verified_at: 2026-12-08T13:51:02Z
  output: |
    CD-5: 1 ca xanh

- eval: E6
  run_id: minted-chan-doan-va-giam-tai-khong-oan-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh
  verified_at: 2026-12-08T13:51:02Z
  output: |
    CD-6: 1 ca xanh

- eval: E7
  run_id: minted-chan-doan-va-giam-tai-khong-oan-E7-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh
  verified_at: 2026-12-08T13:51:02Z
  output: |
    CD-7: 1 ca xanh

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-chan-doan-va-giam-tai-khong-oan-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r2
  exit_code: 0
  verified_at: 2026-12-08T13:51:02Z

### Bộ test đọc từ CI

Lượt CI 48055995773 trên a36eea97a56bc0557664339cb7b5b0c12147ac41 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48055995773-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-08T13:55:14.553Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7, tests · scripts mjs 5/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7)
  run_id: ci-48055995773-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-08T13:55:14.553Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7, tests · scripts mjs 5/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7)
  run_id: ci-48055995773-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-08T13:55:14.553Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7, tests · scripts mjs 5/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7)
  run_id: ci-48055995773-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-08T13:55:14.553Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48055995773-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-08T13:55:14.553Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48055995773-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-08T13:55:14.553Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-48055995773-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-08T13:55:14.553Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48055995773-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-08T13:55:14.553Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48055995773-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-08T13:55:14.553Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48055995773-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-08T13:55:14.553Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay.

Eval không-phân-biệt: không có. Lệnh suite xanh cả hai phía là regression-guard bình thường, không liệt kê.

## Variance

none — mọi eval đều deterministic (một lần chạy), không có eval nhiều lần chạy.

## Iterations

Round 1: lượt chấm 1 REJECT — trả về bước hiện thực (xem hồ sơ lượt ở lịch sử nhánh).
Round 2: E1–E7 đều xanh, lệnh suite xanh, không có judgment item. Verdict PASS.

### Re-pin lần 1 — 2026-12-08, do hoá cũ do gộp nhánh chính (#105, #106) sau chữ ký
run_id: repin-20261208T160635Z-42990
sha: 2f66ef929ef600b7dd0b495c92b7d24e43be039d · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng

### Re-pin lần 2 — 2026-12-09, do chiến dịch ghim lại của mốc 3.7.0 (Mốc E) tại commit nâng số
run_id: repin-20261209T015704Z-58984
sha: 5e71d9d4822a9ab0c5dc1e4c8b5be3dbe76ae6be · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng

### Re-pin lần 3 — 2026-12-12, do chiến dịch ghim lại của Mốc F (3.8.0)
run_id: repin-20261212T062707Z-42975
sha: 6b0c7701f8bbfb65c8b994745a2a5b3c65f16ae0 · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng

### Re-pin lần 4 — 2026-12-13, do chiến dịch ghim lại của Mốc F (3.8.0) — lần hai, sau bản sửa lệnh bọc giu-nhip
run_id: repin-20261212T220855Z-23515
sha: 5d241c1ae396466ca7d1692253d285aab6958a19 · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng

### Re-pin lần 5 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0
run_id: repin-20261215T215835Z-35855
sha: fa5ceb382472af4541315d5e7549891c59687ae0 · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng
