---
schema_version: 2
feature_slug: hang-cho-hang-may-kia-tu-vao
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: fa5ceb382472af4541315d5e7549891c59687ae0
human_signoff:
ci_run: 48734342930 0ea77372f3fe584bdc16001b9ac1248d8e6802b8
---

# Evidence Report: hang-cho-hang-may-kia-tu-vao

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2 | AC-2 | test | PASS |
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E5 | AC-5 | test | PASS |
| E6 | AC-6 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E1-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T07:17:25Z
  output: |
    chay.sh AC-1: đạt (4 ca)

- eval: E2
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E2-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T07:17:25Z
  output: |
    chay.sh AC-2: đạt (3 ca)

- eval: E3
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E3-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T07:17:25Z
  output: |
    chay.sh AC-3: đạt (4 ca)

- eval: E4
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E4-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T07:17:25Z
  output: |
    chay.sh AC-4: đạt (2 ca)

- eval: E5
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E5-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T07:17:25Z
  output: |
    chay.sh AC-5: đạt (2 ca)

- eval: E6
  run_id: minted-hang-cho-hang-may-kia-tu-vao-E6-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh
  verified_at: 2026-12-11T07:17:25Z
  output: |
    chay.sh AC-6: đạt (2 ca)

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-hang-cho-hang-may-kia-tu-vao-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r3
  exit_code: 0
  verified_at: 2026-12-11T07:17:25Z

### Bộ test đọc từ CI

Lượt CI 48734342930 trên 0ea77372f3fe584bdc16001b9ac1248d8e6802b8 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48734342930-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-11T07:26:24.347Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 6/7)
  run_id: ci-48734342930-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-11T07:26:24.347Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 6/7)
  run_id: ci-48734342930-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-11T07:26:24.347Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 6/7)
  run_id: ci-48734342930-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-11T07:26:24.347Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48734342930-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-11T07:26:24.347Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48734342930-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-11T07:26:24.347Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-48734342930-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-11T07:26:24.347Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48734342930-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-11T07:26:24.347Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48734342930-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-11T07:26:24.347Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48734342930-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-11T07:26:24.347Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay.

Baseline khong do: evals.yaml không đổi từ lần đo baseline cuối (round 1), nên mọi eval ghi `baseline: n-a`.

Eval không-phân-biệt (xanh cả HEAD lẫn baseline): không có.

## Variance

none — mọi eval đều deterministic (runs: 1), không có eval nhiều lần chạy.

## Iterations

Round 1: baseline đã đo; hợp đồng đi tiếp sang thi công.
Round 2: các eval PASS sau nhát sửa ca; CI đỏ ở ca RT13 (trạng thái ký lấy từ danh sách đã-thông của bộ phát lịch), trả về thi công.
Round 3: E1–E6 PASS trên cây 0ea77372f; lệnh suite kiem-ban-cai xanh (bỏ qua vì không phải lượt cắt mốc).


### Re-pin lần 1 — 2026-12-12, do chiến dịch ghim lại của Mốc F (3.8.0)
run_id: repin-20261212T062707Z-42975
sha: 6b0c7701f8bbfb65c8b994745a2a5b3c65f16ae0 · suites: 11 lệnh exit 0 · evals: 6/6 eval máy đạt kỳ vọng

### Re-pin lần 2 — 2026-12-13, do chiến dịch ghim lại của Mốc F (3.8.0) — lần hai, sau bản sửa lệnh bọc giu-nhip
run_id: repin-20261212T220855Z-23515
sha: 5d241c1ae396466ca7d1692253d285aab6958a19 · suites: 11 lệnh exit 0 · evals: 6/6 eval máy đạt kỳ vọng

### Re-pin lần 3 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0
run_id: repin-20261215T215835Z-35855
sha: fa5ceb382472af4541315d5e7549891c59687ae0 · suites: 11 lệnh exit 0 · evals: 6/6 eval máy đạt kỳ vọng
