---
schema_version: 2
feature_slug: bo-test-doc-tu-ci
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: fa5ceb382472af4541315d5e7549891c59687ae0
human_signoff: Phan Le Manh 2026-12-05 — Ngoài-1,2,3,5–9 ghi Known limits; Ngoài-4 mở hợp đồng mới (hạt giống); cắt/hoãn đồng ý cắt; Treo phê hết; gộp khi CI xanh
ci_run: 47492461369 88b579f72badab05974998590305de5eee23904a
---

# Evidence Report: bo-test-doc-tu-ci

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
| E10 | AC-10 | script | PASS |
| E11 | AC-11 | test | PASS |
| E12 | AC-12 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-bo-test-doc-tu-ci-E1-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-doc-tu-ci/rang/chay.sh
  verified_at: 2026-12-05T07:08:02Z
  output: |
    PASS: [DC1]

- eval: E2
  run_id: minted-bo-test-doc-tu-ci-E2-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-doc-tu-ci/rang/chay.sh
  verified_at: 2026-12-05T07:08:02Z
  output: |
    PASS: [DC2]

- eval: E3
  run_id: minted-bo-test-doc-tu-ci-E3-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-doc-tu-ci/rang/chay.sh
  verified_at: 2026-12-05T07:08:02Z
  output: |
    PASS: [DC3]

- eval: E4
  run_id: minted-bo-test-doc-tu-ci-E4-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-doc-tu-ci/rang/chay.sh
  verified_at: 2026-12-05T07:08:02Z
  output: |
    PASS: [DC4]

- eval: E5
  run_id: minted-bo-test-doc-tu-ci-E5-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-doc-tu-ci/rang/chay.sh
  verified_at: 2026-12-05T07:08:02Z
  output: |
    PASS: [DC5]

- eval: E6
  run_id: minted-bo-test-doc-tu-ci-E6-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-doc-tu-ci/rang/chay.sh
  verified_at: 2026-12-05T07:08:02Z
  output: |
    PASS: [DC6]

- eval: E7
  run_id: minted-bo-test-doc-tu-ci-E7-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-doc-tu-ci/rang/chay.sh
  verified_at: 2026-12-05T07:08:02Z
  output: |
    PASS: [DC7]

- eval: E8
  run_id: minted-bo-test-doc-tu-ci-E8-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-doc-tu-ci/rang/chay.sh
  verified_at: 2026-12-05T07:08:02Z
  output: |
    PASS: [DC8]

- eval: E9
  run_id: minted-bo-test-doc-tu-ci-E9-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-doc-tu-ci/rang/chay.sh
  verified_at: 2026-12-05T07:08:02Z
  output: |
    PASS: [DC9]

- eval: E10
  run_id: minted-bo-test-doc-tu-ci-E10-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-doc-tu-ci/rang/kho-kit.mjs
  verified_at: 2026-12-05T07:08:02Z
  output: |
    PASS: [DC10]

- eval: E11
  run_id: minted-bo-test-doc-tu-ci-E11-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-doc-tu-ci/rang/chay.sh
  verified_at: 2026-12-05T07:08:02Z
  output: |
    PASS: [DC11]

- eval: E12
  run_id: minted-bo-test-doc-tu-ci-E12-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-test-doc-tu-ci/rang/chay.sh
  verified_at: 2026-12-05T07:08:02Z
  output: |
    PASS: [DC12]

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-bo-test-doc-tu-ci-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r3
  exit_code: 0
  verified_at: 2026-12-05T07:08:02Z

### Bộ test đọc từ CI

Lượt CI 47492461369 trên 88b579f72badab05974998590305de5eee23904a — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-47492461369-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-05T07:22:02.841Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 2/7)
  run_id: ci-47492461369-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-05T07:22:02.841Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 2/7)
  run_id: ci-47492461369-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-05T07:22:02.841Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 2/7)
  run_id: ci-47492461369-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-05T07:22:02.841Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-47492461369-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-05T07:22:02.841Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-47492461369-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-05T07:22:02.841Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-47492461369-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-05T07:22:02.841Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-47492461369-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-05T07:22:02.841Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-47492461369-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-05T07:22:02.841Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-47492461369-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-05T07:22:02.841Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay

Không có eval nào bị liệt kê là không-phân-biệt. Lệnh suite xanh cả hai phía là regression-guard bình thường.

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: baseline đã đo; chi tiết xem run-log.jsonl.
Round 2: lịch sử xem run-log.jsonl và các tệp s4-args-r2.
Round 3: cả 12 eval máy xanh, lệnh suite xanh, không có judgment item, không có phương sai. Verdict PASS.

### Re-pin lần 1 — 2026-12-05, do chiến dịch ghim lại Mốc D (3.6.0) tại commit nâng số
run_id: repin-20261205T125926Z-28592
sha: ca4e353cb2d6bd4d2d711ecc1621301a57d48253 · suites: 11 lệnh exit 0 · evals: 12/12 eval máy đạt kỳ vọng

### Re-pin lần 2 — 2026-12-09, do chiến dịch ghim lại của mốc 3.7.0 (Mốc E) tại commit nâng số
run_id: repin-20261209T015704Z-58984
sha: 5e71d9d4822a9ab0c5dc1e4c8b5be3dbe76ae6be · suites: 11 lệnh exit 0 · evals: 12/12 eval máy đạt kỳ vọng

### Re-pin lần 3 — 2026-12-12, do chiến dịch ghim lại của Mốc F (3.8.0)
run_id: repin-20261212T062707Z-42975
sha: 6b0c7701f8bbfb65c8b994745a2a5b3c65f16ae0 · suites: 11 lệnh exit 0 · evals: 12/12 eval máy đạt kỳ vọng

### Re-pin lần 4 — 2026-12-13, do chiến dịch ghim lại của Mốc F (3.8.0) — lần hai, sau bản sửa lệnh bọc giu-nhip
run_id: repin-20261212T220855Z-23515
sha: 5d241c1ae396466ca7d1692253d285aab6958a19 · suites: 11 lệnh exit 0 · evals: 12/12 eval máy đạt kỳ vọng

### Re-pin lần 5 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0
run_id: repin-20261215T215835Z-35855
sha: fa5ceb382472af4541315d5e7549891c59687ae0 · suites: 11 lệnh exit 0 · evals: 12/12 eval máy đạt kỳ vọng
