---
schema_version: 2
feature_slug: co-diem-re-nhanh-doc-vai
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: fa5ceb382472af4541315d5e7549891c59687ae0
human_signoff: Manh Phan 2026-12-15 — Ngoài-1..14,16 ghi Known limits; Ngoài-15 chấp nhận, không sửa; mục trong hợp đồng AC-3 ghi Known limits; cắt/hoãn đồng ý cắt; Treo phê hết; gộp khi CI xanh
ci_run: 49507460652 20505d24d8a7c3d17d221a72097525b85ec74b6c
---

# Evidence Report: co-diem-re-nhanh-doc-vai

còn 1 mục trong hợp đồng chưa định đoạt — người quyết ở Cổng Bằng chứng

Vòng 3. Các eval E1–E9 mang từ vòng 2 (delta không chạm đường dẫn của chúng); lệnh suite chạy lại ở vòng này. Còn mục ngoài hợp đồng chưa có người quyết nên verdict dừng ở PENDING-JUDGMENT.

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS (mang từ vòng 2) |
| E2 | AC-2 | test | PASS (mang từ vòng 2) |
| E3 | AC-3 | test | PASS (mang từ vòng 2) |
| E4 | AC-4 | test | PASS (mang từ vòng 2) |
| E5 | AC-5 | test | PASS (mang từ vòng 2) |
| E6 | AC-6 | test | PASS (mang từ vòng 2) |
| E7 | AC-7 | test | PASS (mang từ vòng 2) |
| E8 | AC-8 | test | PASS (mang từ vòng 2) |
| E9 | AC-9 | test | PASS (mang từ vòng 2) |

## Evidence

- eval: E1
  run_id: minted-co-diem-re-nhanh-doc-vai-E1-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  carried_from_round: 2
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E2
  run_id: minted-co-diem-re-nhanh-doc-vai-E2-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  carried_from_round: 2
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E3
  run_id: minted-co-diem-re-nhanh-doc-vai-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  carried_from_round: 2
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E4
  run_id: minted-co-diem-re-nhanh-doc-vai-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  carried_from_round: 2
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E5
  run_id: minted-co-diem-re-nhanh-doc-vai-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  carried_from_round: 2
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E6
  run_id: minted-co-diem-re-nhanh-doc-vai-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  carried_from_round: 2
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E7
  run_id: minted-co-diem-re-nhanh-doc-vai-E7-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  carried_from_round: 2
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E8
  run_id: minted-co-diem-re-nhanh-doc-vai-E8-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  carried_from_round: 2
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E9
  run_id: minted-co-diem-re-nhanh-doc-vai-E9-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/co-diem-re-nhanh-doc-vai/rang/chay.sh
  verified_at: 2026-12-15T09:03:27Z
  carried_from_round: 2
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-co-diem-re-nhanh-doc-vai-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r3
  exit_code: 0
  verified_at: 2026-12-15T09:25:14Z

### Bộ test đọc từ CI

Lượt CI 49507460652 trên 20505d24d8a7c3d17d221a72097525b85ec74b6c — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-49507460652-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-15T09:41:20.959Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 1/7, tests · scripts mjs 2/7, tests · scripts mjs 4/7)
  run_id: ci-49507460652-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-15T09:41:20.959Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 1/7, tests · scripts mjs 2/7, tests · scripts mjs 4/7)
  run_id: ci-49507460652-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-15T09:41:20.959Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 1/7, tests · scripts mjs 2/7, tests · scripts mjs 4/7)
  run_id: ci-49507460652-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-15T09:41:20.959Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-49507460652-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-15T09:41:20.959Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-49507460652-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-15T09:41:20.959Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-49507460652-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-15T09:41:20.959Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-49507460652-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-15T09:41:20.959Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-49507460652-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-15T09:41:20.959Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-49507460652-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-15T09:41:20.959Z

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay

none — khong eval nao duoc xem la khong-phan-biet; lenh suite xanh-ca-hai-phia la regression-guard binh thuong.

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: hai phát hiện S4 lượt 1 (chữ git merge-base trong thông điệp, ngoặc nhọn trong regex và chuỗi mẫu nhiều dòng) được sửa bằng ca đỏ trước rồi bản vá.
Round 2: sửa xong hai mục trong hợp đồng; E1–E9 chạy lại với run_id hậu tố r2.
Round 3: E1–E9 mang từ round 2, lệnh suite chạy lại; verdict PENDING-JUDGMENT vì còn mục ngoài hợp đồng chờ người quyết ở Cổng 2.

### Re-pin lần 1 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0
run_id: repin-20261215T215835Z-35855
sha: fa5ceb382472af4541315d5e7549891c59687ae0 · suites: 11 lệnh exit 0 · evals: 9/9 eval máy đạt kỳ vọng
