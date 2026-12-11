---
schema_version: 2
feature_slug: bo-bai-chung-khai-duoc-lenh-dai
verdict: REJECT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 706ca1aacca4978b8db918bc21e99836118eb8fc
human_signoff:
ci_run: 48785631562 706ca1aacca4978b8db918bc21e99836118eb8fc
---

# Evidence Report: bo-bai-chung-khai-duoc-lenh-dai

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
| E10 | AC-9 | judgment | PASS |

## Evidence

- eval: E1
  run_id: minted-bo-bai-chung-khai-duoc-lenh-dai-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh
  verified_at: 2026-12-11T13:49:45Z
  output: |
    chay.sh AC-1: đạt (3 phép kiểm)

- eval: E2
  run_id: minted-bo-bai-chung-khai-duoc-lenh-dai-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh
  verified_at: 2026-12-11T13:49:45Z
  output: |
    chay.sh AC-2: đạt (3 phép kiểm)

- eval: E3
  run_id: minted-bo-bai-chung-khai-duoc-lenh-dai-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh
  verified_at: 2026-12-11T13:49:45Z
  output: |
    chay.sh AC-3: đạt (4 phép kiểm)

- eval: E4
  run_id: minted-bo-bai-chung-khai-duoc-lenh-dai-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh
  verified_at: 2026-12-11T13:49:45Z
  output: |
    chay.sh AC-4: đạt (4 phép kiểm)

- eval: E5
  run_id: minted-bo-bai-chung-khai-duoc-lenh-dai-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh
  verified_at: 2026-12-11T13:49:45Z
  output: |
    chay.sh AC-5: đạt (2 phép kiểm)

- eval: E6
  run_id: minted-bo-bai-chung-khai-duoc-lenh-dai-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh
  verified_at: 2026-12-11T13:49:45Z
  output: |
    chay.sh AC-6: đạt (3 phép kiểm)

- eval: E7
  run_id: minted-bo-bai-chung-khai-duoc-lenh-dai-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh
  verified_at: 2026-12-11T13:49:45Z
  output: |
    chay.sh AC-7: đạt (2 phép kiểm)

- eval: E8
  run_id: minted-bo-bai-chung-khai-duoc-lenh-dai-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh
  verified_at: 2026-12-11T13:49:45Z
  output: |
    chay.sh AC-8: đạt (3 phép kiểm)

- eval: E9
  run_id: minted-bo-bai-chung-khai-duoc-lenh-dai-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh
  verified_at: 2026-12-11T13:49:45Z
  output: |
    chay.sh AC-9: đạt (1 phép kiểm)

- eval: E10
  judged_by: judge panel (fresh context) — đề xuất: domain-correctness, operational-feasibility, spec-alignment
  verdict: PASS
  rationale: Cả ba góc nhìn đều thấy mục GUIDE.md dòng 494–521 nêu đủ các ý của tiêu chí và không mâu thuẫn với bảng khoá ở dòng 2195.
  human_override:  # chi nguoi ghi

### Phiếu của hội đồng cho E10

- domain-correctness: PASS — Mục GUIDE.md dòng 494–521 nêu đủ cả tám ý: khuôn dòng "<khoá> <phút>" kèm ví dụ, khoảng nguyên 1–240, khi nào cần (bộ bài chạy quá khoảng 9 phút), khoá vắng thì như bản trước, khoá thuộc suites_from_ci thì bỏ qua và in một dòng, khoá không có trong suite_keys thì cảnh báo rồi bỏ qua, giá trị sai hoặc khai hai lần thì dừng mã 2 có tên, và làn ghim lại không đổi. Bảng khoá ở dòng 2195 nhắc lại cùng nội dung.
- operational-feasibility: PASS — Mục GUIDE.md dòng 494–521 nêu đủ cả tám điểm: khuôn dòng và khoảng nguyên 1–240 kèm ví dụ YAML; thời điểm cần là bộ bài chạy quá khoảng 9 phút do công cụ cắt ở 10 phút; khoá vắng thì args và lượt chấm bằng hệt bản trước; khoá thuộc suites_from_ci hoặc không có trong suite_keys thì bỏ qua, khoá lạ có cảnh báo nêu tên; giá trị sai hoặc khai hai lần thì s4-args dừng mã 2 kèm thông điệp có tên; làn ghim lại không đổi, không đọc khoá này, trần là repin_budget_min.
- spec-alignment: PASS — Mục GUIDE.md dòng 494–521 nêu đủ tám ý: khuôn dòng "<khoá bộ test> <phút>" với ví dụ, khoảng nguyên 1–240, khi nào cần, khoá vắng thì args và lượt chấm như cũ, khoá thuộc suites_from_ci bị bỏ qua, khoá không có trong suite_keys bị bỏ qua kèm cảnh báo, giá trị sai hoặc khoá khai hai lần thì s4-args dừng mã 2 kèm thông điệp, và làn ghim lại không đổi.

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-bo-bai-chung-khai-duoc-lenh-dai-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-11T13:49:45Z

### Bộ test đọc từ CI

Lượt CI 48785631562 trên 706ca1aacca4978b8db918bc21e99836118eb8fc — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48785631562-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-11T13:55:53.193Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 7/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 6/7, tests · scripts mjs 1/7, tests · scripts mjs 5/7)
  run_id: ci-48785631562-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-11T13:55:53.193Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 7/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 6/7, tests · scripts mjs 1/7, tests · scripts mjs 5/7)
  run_id: ci-48785631562-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-11T13:55:53.193Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 7/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 6/7, tests · scripts mjs 1/7, tests · scripts mjs 5/7)
  run_id: ci-48785631562-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-11T13:55:53.193Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48785631562-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-11T13:55:53.193Z
- khoá executors.test.plugins_vung_1: đỏ — «tests · plugins vung 1» failure
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-48785631562-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-11T13:55:53.193Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48785631562-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-11T13:55:53.193Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48785631562-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-11T13:55:53.193Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48785631562-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-11T13:55:53.193Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — mọi eval feature đều có phân biệt (không eval nào xanh trên cả bản cũ lẫn bản mới); cả chín eval máy đều không đo được baseline, lý do ở mục dưới.

### Baseline khong do

- bash _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh AC-1: bo qua baseline: tep _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 65b4ce4a16b9450b66be523173703a7a86a324cd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh AC-2: bo qua baseline: tep _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 65b4ce4a16b9450b66be523173703a7a86a324cd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh AC-3: bo qua baseline: tep _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 65b4ce4a16b9450b66be523173703a7a86a324cd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh AC-4: bo qua baseline: tep _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 65b4ce4a16b9450b66be523173703a7a86a324cd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh AC-5: bo qua baseline: tep _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 65b4ce4a16b9450b66be523173703a7a86a324cd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh AC-6: bo qua baseline: tep _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 65b4ce4a16b9450b66be523173703a7a86a324cd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh AC-7: bo qua baseline: tep _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 65b4ce4a16b9450b66be523173703a7a86a324cd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh AC-8: bo qua baseline: tep _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 65b4ce4a16b9450b66be523173703a7a86a324cd — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh AC-9: bo qua baseline: tep _acceptance/bo-bai-chung-khai-duoc-lenh-dai/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 65b4ce4a16b9450b66be523173703a7a86a324cd — eval moi, chay tren code cu khong phan biet gi

## Variance

none — mọi eval nhiều lượt đều đồng đều (không eval nào chạy nhiều lần)

## Iterations

Round 1: E1–E10 đều đạt, không eval nào hỏng.
