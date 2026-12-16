---
schema_version: 2
feature_slug: pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 7e9f23e034dc1fbccda7247c08271de33f28ceda
human_signoff: Manh Phan 2026-12-12
ci_run: 48804183565 86739f2855e15b5b84fc99c6caf089d417842d75
---

# Evidence Report: pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh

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
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E1-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T19:31:40Z
  output: |
    chay.sh AC-1: đạt (3 ca)

- eval: E2
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E2-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T19:31:40Z
  output: |
    chay.sh AC-2: đạt (6 ca)

- eval: E3
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E3-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T19:31:40Z
  output: |
    chay.sh AC-3: đạt (4 ca)

- eval: E4
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E4-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T19:31:40Z
  output: |
    chay.sh AC-4: đạt (4 ca)

- eval: E5
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E5-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T19:31:40Z
  output: |
    chay.sh AC-5: đạt (2 ca)

- eval: E6
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E6-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T19:31:40Z
  output: |
    chay.sh AC-6: đạt (7 ca)

- eval: E7
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E7-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T19:31:40Z
  output: |
    chay.sh AC-7: đạt (3 ca)

- eval: E8
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-E8-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh
  verified_at: 2026-12-11T19:31:40Z
  output: |
    chay.sh AC-8: đạt (3 ca)

- eval: E9
  run_id: 48804183565
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/doc-ci-dieu-phoi.sh
  verified_at: 2026-12-11T19:31:40Z
  output: |
    ci lượt 48804183565 ô 150049939693 (tests · dieu-phoi) trên 86739f2855e15b5b84fc99c6caf089d417842d75: kết luận success · # pass 1025|# fail 0|# skipped 0|# todo 0 · not ok: 0

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r5
  exit_code: 0
  verified_at: 2026-12-11T19:31:40Z

### Bộ test đọc từ CI

Lượt CI 48804183565 trên 86739f2855e15b5b84fc99c6caf089d417842d75 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48804183565-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-11T19:36:19.025Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 1/7)
  run_id: ci-48804183565-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-11T19:36:19.025Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 1/7)
  run_id: ci-48804183565-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-11T19:36:19.025Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 1/7)
  run_id: ci-48804183565-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-11T19:36:19.025Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48804183565-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-11T19:36:19.025Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48804183565-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-11T19:36:19.025Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-48804183565-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-11T19:36:19.025Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48804183565-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-11T19:36:19.025Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48804183565-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-11T19:36:19.025Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48804183565-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-11T19:36:19.025Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay

Baseline khong do: evals.yaml khong doi tu lan baseline cuoi (round 1), nen round nay khong do lai; moi eval ghi baseline n-a.

Eval khong-phan-biet: none. Lenh suite xanh ca hai phia la regression-guard binh thuong, khong liet ke.

## Variance

none — every multi-run eval is uniform (mọi eval chạy một lần, tất định)

## Iterations

Round 5: cả chín eval và lệnh suite đều đạt trên commit 86739f2855e15b5b84fc99c6caf089d417842d75, sau nhát sửa AC-6 (bộ phát lịch chỉ ghi mục bấm gộp khi PR tới bước được gộp). Ba mục ngoài hợp đồng mới nằm ở review-findings.md để người quyết ở Cổng Bằng chứng. Lịch sử các round trước xem hồ sơ trong git.

### Re-pin lần 1 — 2026-12-12, do hoá cũ do gộp nhánh chính vào nhánh
run_id: repin-20261212T042104Z-12394
sha: 3bf9977956126888fa1a9d1181b51637150a4f43 · suites: 11 lệnh exit 0 · evals: 9/9 eval máy đạt kỳ vọng

### Re-pin lần 2 — 2026-12-13, do chiến dịch ghim lại của Mốc F (3.8.0) — NM7, NM8 sau khi CI chạy trên đúng commit
run_id: repin-20261213T025346Z-48119
sha: 32dc7c0973e5b328d77444dde0e9759f54c45f89 · suites: 11 lệnh exit 0 · evals: 9/9 eval máy đạt kỳ vọng

### Re-pin lần 3 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0 — ba hồ sơ chờ lượt CI và thước đã nới
run_id: repin-20261216T030814Z-87460
sha: 7e9f23e034dc1fbccda7247c08271de33f28ceda · suites: 11 lệnh exit 0 · evals: 9/9 eval máy đạt kỳ vọng
