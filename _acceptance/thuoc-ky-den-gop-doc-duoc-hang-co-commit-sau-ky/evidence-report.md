---
schema_version: 2
feature_slug: thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: fa5ceb382472af4541315d5e7549891c59687ae0
human_signoff:
ci_run: 48800567181 8257f2678b18ea2e9b8268b9a734cb5a9709b4c0
---

# Evidence Report: thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS (mang từ vòng 1) |
| E2 | AC-2 | test | PASS (mang từ vòng 1) |
| E3 | AC-3 | test | PASS (mang từ vòng 1) |
| E4 | AC-4 | test | PASS (mang từ vòng 1) |
| E5 | AC-5 | test | PASS (mang từ vòng 1) |
| E6 | AC-6 | test | PASS (mang từ vòng 1) |
| E7 | AC-7 | test | PASS (mang từ vòng 1) |
| E8 | AC-3 | test | PASS (mang từ vòng 1) |

## Evidence

- eval: E1
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh
  verified_at: 2026-12-11T13:58:35Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E2
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh
  verified_at: 2026-12-11T13:58:35Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E3
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh
  verified_at: 2026-12-11T13:58:35Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E4
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh
  verified_at: 2026-12-11T13:58:35Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E5
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh
  verified_at: 2026-12-11T13:58:35Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E6
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh
  verified_at: 2026-12-11T13:58:35Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E7
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/rang/chay.sh
  verified_at: 2026-12-11T13:58:35Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E8
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: tests/dieu-phoi/loi/do-gop.test.mjs
  verified_at: 2026-12-11T13:58:35Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r2
  exit_code: 0
  verified_at: 2026-12-11T14:19:51Z

### Bộ test đọc từ CI

Lượt CI 48800567181 trên 8257f2678b18ea2e9b8268b9a734cb5a9709b4c0 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48800567181-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-11T14:30:57.119Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 7/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7)
  run_id: ci-48800567181-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-11T14:30:57.119Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 7/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7)
  run_id: ci-48800567181-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-11T14:30:57.119Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 7/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7)
  run_id: ci-48800567181-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-11T14:30:57.119Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48800567181-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-11T14:30:57.119Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48800567181-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-11T14:30:57.119Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-48800567181-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-11T14:30:57.119Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48800567181-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-11T14:30:57.119Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48800567181-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-11T14:30:57.119Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48800567181-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-11T14:30:57.119Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay

Eval không-phân-biệt (pass trên cả HEAD lẫn baseline, chứng minh harness chứ không chứng minh feature), gom theo lệnh `node --test --test-reporter=spec tests/dieu-phoi/loi/do-gop.test.mjs tests/dieu-phoi/ky-den-gop-mutants.test.mjs`:
- E8 — regression-guard có chủ ý: hợp đồng khai vòng không chạm hai tệp do-gop.mjs và bộ nhát tiêm cũ, nên ca này giữ chúng không đổi chứ không assert hành vi mới.

Baseline khong do: round này không đo lại (evals.yaml không đổi từ lần baseline cuối, round 1); mọi block eval ghi baseline n-a.

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: lượt chấm 1 đạt, CI đỏ ở P161 vì hồ sơ chưa có báo cáo bằng chứng. Về đã thi công cho lượt 2.
Round 2: E1–E8 carry-forward từ round 1 (delta không chạm paths của eval); lệnh suite kiểm bản cài chạy lại, xanh. Verdict PASS.

### Re-pin lần 1 — 2026-12-12, do chiến dịch ghim lại của Mốc F (3.8.0)
run_id: repin-20261212T062707Z-42975
sha: 6b0c7701f8bbfb65c8b994745a2a5b3c65f16ae0 · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng

### Re-pin lần 2 — 2026-12-13, do chiến dịch ghim lại của Mốc F (3.8.0) — lần hai, sau bản sửa lệnh bọc giu-nhip
run_id: repin-20261212T220855Z-23515
sha: 5d241c1ae396466ca7d1692253d285aab6958a19 · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng

### Re-pin lần 3 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0
run_id: repin-20261215T215835Z-35855
sha: fa5ceb382472af4541315d5e7549891c59687ae0 · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng
