---
schema_version: 2
feature_slug: gio-gop-ca-dot
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 3c3e48bbc4dfb7cbd3d500759d8629a1d450c206
human_signoff: Manh Phan 2027-01-01
ci_run: 53128172377 3c3e48bbc4dfb7cbd3d500759d8629a1d450c206
---

# Evidence Report: gio-gop-ca-dot

còn 2 mục trong hợp đồng chưa định đoạt — người quyết ở Cổng Bằng chứng

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2 | AC-2 | test | PASS |
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E5 | AC-5 | test | PASS |
| E6 | AC-6 | test | PASS |
| E7 | AC-7 | test | PASS |
| E8 | AC-7 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-gio-gop-ca-dot-E1-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/gio-gop-ca-dot/rang/chay.sh
  verified_at: 2027-01-01T10:56:34Z
  output: |
    GC-1: 1 ca xanh

- eval: E2
  run_id: minted-gio-gop-ca-dot-E2-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/gio-gop-ca-dot/rang/chay.sh
  verified_at: 2027-01-01T10:56:34Z
  output: |
    GC-2: 1 ca xanh

- eval: E3
  run_id: minted-gio-gop-ca-dot-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/gio-gop-ca-dot/rang/chay.sh
  verified_at: 2027-01-01T10:56:34Z
  output: |
    GC-3: 1 ca xanh

- eval: E4
  run_id: minted-gio-gop-ca-dot-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/gio-gop-ca-dot/rang/chay.sh
  verified_at: 2027-01-01T10:56:34Z
  output: |
    GC-4: 1 ca xanh

- eval: E5
  run_id: minted-gio-gop-ca-dot-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/gio-gop-ca-dot/rang/chay.sh
  verified_at: 2027-01-01T10:56:34Z
  output: |
    GC-5: 1 ca xanh

- eval: E6
  run_id: minted-gio-gop-ca-dot-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/gio-gop-ca-dot/rang/chay.sh
  verified_at: 2027-01-01T10:56:34Z
  output: |
    GC-6: 1 ca xanh

- eval: E7
  run_id: minted-gio-gop-ca-dot-E7-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/gio-gop-ca-dot/rang/chay.sh
  verified_at: 2027-01-01T10:56:34Z
  output: |
    GC-7: 1 ca xanh

- eval: E8
  run_id: minted-gio-gop-ca-dot-E8-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/gio-gop-ca-dot/rang/bo-dieu-phoi.sh
  verified_at: 2027-01-01T10:56:34Z
  output: |
    bộ điều phối: 1131 ca xanh · 0 đỏ

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-gio-gop-ca-dot-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r2
  exit_code: 0
  verified_at: 2027-01-01T10:56:34Z

### Bộ test đọc từ CI

Lượt CI 53128172377 trên 3c3e48bbc4dfb7cbd3d500759d8629a1d450c206 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-53128172377-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2027-01-01T11:11:33.055Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 2/7)
  run_id: ci-53128172377-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2027-01-01T11:11:33.055Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 2/7)
  run_id: ci-53128172377-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2027-01-01T11:11:33.055Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 2/7)
  run_id: ci-53128172377-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2027-01-01T11:11:33.055Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-53128172377-executors.test.hooks
  exit_code: 0
  verified_at: 2027-01-01T11:11:33.055Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-53128172377-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2027-01-01T11:11:33.055Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-53128172377-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2027-01-01T11:11:33.055Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-53128172377-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2027-01-01T11:11:33.055Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-53128172377-executors.test.workflows
  exit_code: 0
  verified_at: 2027-01-01T11:11:33.055Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-53128172377-executors.script.product_map
  exit_code: 0
  verified_at: 2027-01-01T11:11:33.055Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay

none — không eval nào được ghi là xanh ở cả hai phía. Mọi eval của vòng đều mang baseline n-a, nên baseline chưa chứng minh được rằng các eval phân biệt mã cũ với mã mới.

Lệnh suite `kiem-ban-cai.ca.mjs --chi-luot-moc` in «BỎ QUA: KB — không phải lượt cắt mốc (số 3.12.0 = gốc vòng)»: nó xanh vì bỏ qua, không phải vì đã kiểm gì.

`verified_at` trong các khối trên là giờ gọi lượt chấm (`invokedAt` của s4-args.json), không phải giờ riêng của từng lệnh.

### Baseline khong do

- E1 tới E8: lượt này không chạy baseline vì `evals.yaml` không đổi từ lần đo ở round 1.
- Lý do của lần đo round 1: hai tệp lệnh `_acceptance/gio-gop-ca-dot/rang/chay.sh` và `_acceptance/gio-gop-ca-dot/rang/bo-dieu-phoi.sh` chưa có ở merge-base 5d38d52f57874e8d8fc9f24f7539c14d1931a7bf, nên chạy trên mã cũ không phân biệt được gì.

## Variance

none — mọi eval đều chạy một lần (runs = 1), không eval nào có kết quả lẫn lộn.

## Iterations

Round 1: tám eval máy xanh; lượt rà nêu ba mục trong hợp đồng (AC-3: khai lại đúng câu đã đóng, và giờ gộp của việc ngoài đợt trỏ bằng mã). Chủ kho trả lại ở Cổng Bằng chứng, máy sửa hai lỗi.

Round 2: tám eval máy xanh, không eval nào trượt; phán quyết treo chờ người. Lượt rà nêu thêm lỗi chạm AC-3 mà eval E3 không phủ (hồ sơ hạng T1 đã gộp, và khai chờ duyệt hoặc ký lại) — đọc review-findings.md trước khi ký.
