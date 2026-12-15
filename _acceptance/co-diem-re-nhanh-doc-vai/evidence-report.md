---
schema_version: 2
feature_slug: co-diem-re-nhanh-doc-vai
verdict: REJECT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 0954378169b9886f6ab0d385a2aba0fa02df5c9b
human_signoff:
ci_run: 49503578751 0954378169b9886f6ab0d385a2aba0fa02df5c9b
---

# Evidence Report: co-diem-re-nhanh-doc-vai

còn 1 mục trong hợp đồng chưa định đoạt — người quyết ở Cổng Bằng chứng

Vòng 2. Chín eval máy đều xanh. Verdict giữ ở PENDING-JUDGMENT vì còn mục ngoài hợp đồng cần người quyết ở Cổng Bằng chứng (xem review-findings.md).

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

## Evidence

- eval: E1
  run_id: minted-co-diem-re-nhanh-doc-vai-E1-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  output: |
    CD-1: 2 ca xanh

- eval: E2
  run_id: minted-co-diem-re-nhanh-doc-vai-E2-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  output: |
    CD-2: 2 ca xanh

- eval: E3
  run_id: minted-co-diem-re-nhanh-doc-vai-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  output: |
    CD-3: 7 ca xanh

- eval: E4
  run_id: minted-co-diem-re-nhanh-doc-vai-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  output: |
    CD-4: 3 ca xanh

- eval: E5
  run_id: minted-co-diem-re-nhanh-doc-vai-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  output: |
    CD-5: 2 ca xanh

- eval: E6
  run_id: minted-co-diem-re-nhanh-doc-vai-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  output: |
    CD-6: 2 ca xanh

- eval: E7
  run_id: minted-co-diem-re-nhanh-doc-vai-E7-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  output: |
    CD-7: 2 ca xanh

- eval: E8
  run_id: minted-co-diem-re-nhanh-doc-vai-E8-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  output: |
    CD-8: 2 ca xanh

- eval: E9
  run_id: minted-co-diem-re-nhanh-doc-vai-E9-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  output: |
    CD-9: 3 ca xanh

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-co-diem-re-nhanh-doc-vai-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r2
  exit_code: 0
  verified_at: 2026-12-15T09:03:27Z

### Bộ test đọc từ CI

Lượt CI 49503578751 trên 0954378169b9886f6ab0d385a2aba0fa02df5c9b — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-49503578751-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-15T09:18:43.337Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 3/7, tests · scripts mjs 7/7)
  run_id: ci-49503578751-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-15T09:18:43.337Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 3/7, tests · scripts mjs 7/7)
  run_id: ci-49503578751-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-15T09:18:43.337Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 3/7, tests · scripts mjs 7/7)
  run_id: ci-49503578751-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-15T09:18:43.337Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-49503578751-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-15T09:18:43.337Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-49503578751-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-15T09:18:43.337Z
- khoá executors.test.plugins_vung_2: đỏ — «tests · plugins vung 2» failure
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-49503578751-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-15T09:18:43.337Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-49503578751-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-15T09:18:43.337Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-49503578751-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-15T09:18:43.337Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay

Baseline khong do: round này không đo lại (evals.yaml không đổi từ lần đo baseline cuối ở round 1), nên field baseline của mọi eval ghi n-a.

Eval không phân biệt: none.

Judge panels: không có eval judgment nào trong vòng này (cả chín eval đều là test), nên không có panel và không có mục nào chờ human_override.

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: S4 lượt 1 nêu hai phát hiện trong hợp đồng (chữ git merge-base trong thông điệp; ngoặc nhọn trong regex và chuỗi mẫu nhiều dòng). Trả về cho bước sửa, đã vá và thêm ca đỏ trước.
Round 2: chín eval máy xanh, lệnh suite xanh. Còn ba mục ngoài hợp đồng cho người quyết ở Cổng Bằng chứng; verdict PENDING-JUDGMENT.
