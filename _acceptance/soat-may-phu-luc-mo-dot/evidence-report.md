---
schema_version: 2
feature_slug: soat-may-phu-luc-mo-dot
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: fa5ceb382472af4541315d5e7549891c59687ae0
human_signoff:
ci_run: 48811602465 326269982292c3521430334c49978e8912b8261e
---

# Evidence Report: soat-may-phu-luc-mo-dot

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2 | AC-2 | test | PASS |
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E5 | AC-5 | test | PASS |
| E6 | AC-6 | test | PASS |
| E7 | AC-7 | test | PASS |
| E8 | AC-8 | judgment | PASS |

## Evidence

- eval: E1
  run_id: minted-soat-may-phu-luc-mo-dot-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh
  verified_at: 2026-12-11T19:36:35Z
  output: |
    chay.sh AC-1: đạt (2 ca)

- eval: E2
  run_id: minted-soat-may-phu-luc-mo-dot-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh
  verified_at: 2026-12-11T19:36:35Z
  output: |
    chay.sh AC-2: đạt (2 ca)

- eval: E3
  run_id: minted-soat-may-phu-luc-mo-dot-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh
  verified_at: 2026-12-11T19:36:35Z
  output: |
    chay.sh AC-3: đạt (2 ca)

- eval: E4
  run_id: minted-soat-may-phu-luc-mo-dot-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh
  verified_at: 2026-12-11T19:36:35Z
  output: |
    chay.sh AC-4: đạt (2 ca)

- eval: E5
  run_id: minted-soat-may-phu-luc-mo-dot-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh
  verified_at: 2026-12-11T19:36:35Z
  output: |
    chay.sh AC-5: đạt (2 ca)

- eval: E6
  run_id: minted-soat-may-phu-luc-mo-dot-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh
  verified_at: 2026-12-11T19:36:35Z
  output: |
    chay.sh AC-6: đạt (2 ca)

- eval: E7
  run_id: minted-soat-may-phu-luc-mo-dot-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh
  verified_at: 2026-12-11T19:36:35Z
  output: |
    chay.sh AC-7: đạt (3 ca)

### Judgment

Panel đề xuất cho E8: PASS (ba lăng kính nhất trí). Ô human_override để trống cho người quyết ở Cổng 2.

- eval: E8
  judged_by: judge-subagent (fresh context)
  verdict: PASS
  rationale: Cả bốn điều đạt theo ba lăng kính; open.md và resume.md nói đúng các câu cần nói, không có từ trong _Avoid_ và không có chi tiết riêng của một kho.
  votes:
    - domain-correctness: PASS — Cả bốn điều đều đạt. open.md bước 3 bảo nói nguyên văn `ly_do` thành một dòng thông tin, không đưa vào câu hỏi và không tự sửa khoá. resume.md bước 5 bảo thêm câu `viec` của mục `may-phu` mang `vang` vào khối báo người, và nói rõ đó không phải việc phải làm tiếp hay lý do dừng. Đoạn «Dạng --nhe» nói phiên không nhắc lại câu ấy. Không có từ nào trong _Avoid_ của CONTEXT.md xuất hiện ở các câu mới, và không có chi tiết riêng của một kho.
    - operational-feasibility: PASS — Cả bốn điều đạt. open.md bước 3 bảo nói nguyên văn `ly_do` thành một dòng thông tin, không đưa vào câu hỏi và không dừng đợt. resume.md bước 5 và đoạn «Dạng --nhe» nói đúng như hai ý còn lại. Không tệp nào bảo phiên tự sửa khoá hay đánh dấu máy phụ chết, và không thấy từ _Avoid_ của CONTEXT.md hay chi tiết riêng một kho.
    - spec-alignment: PASS — Bốn tệp đọc được, cả bốn điều đều đạt. (1) open.md dòng 35-37: phần tử cảnh báo mang `may_phu` thì nói nguyên văn `ly_do` của nó thành một dòng thông tin; không đưa vào câu hỏi, không dừng đợt, không tự sửa khoá `may_phu`. (2) resume.md dòng 63-64: mục `may-phu` mang `vang` thì thêm đúng câu `viec` của nó thành một dòng trong khối báo người; đó là thông tin, không phải việc phiên làm tiếp hay lý do dừng. (2b) resume.md dòng 81-82: ở dạng nhẹ phiên không nói lại câu máy phụ. (3) Không có chỗ nào bảo sửa khoá, đánh dấu máy phụ chết hay chặn đợt. (4) Hai tệp lệnh không dùng từ nào trong _Avoid_ của CONTEXT.md và không có chi tiết riêng của một kho tiêu thụ.
  human_override:  # chi nguoi ghi

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-soat-may-phu-luc-mo-dot-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  baseline: n-a
  verified_at: 2026-12-11T19:36:35Z

### Bộ test đọc từ CI

Lượt CI 48811602465 trên 326269982292c3521430334c49978e8912b8261e — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48811602465-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-11T19:44:05.408Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 3/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7)
  run_id: ci-48811602465-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-11T19:44:05.408Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 3/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7)
  run_id: ci-48811602465-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-11T19:44:05.408Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 3/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7)
  run_id: ci-48811602465-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-11T19:44:05.408Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48811602465-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-11T19:44:05.408Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48811602465-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-11T19:44:05.408Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-48811602465-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-11T19:44:05.408Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48811602465-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-11T19:44:05.408Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48811602465-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-11T19:44:05.408Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48811602465-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-11T19:44:05.408Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — mọi eval feature đều đỏ trên baseline (có phân biệt)

Baseline khong do
- bash _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh AC-1: bo qua baseline: tep _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 44def674ed7945d7ca60d3c76526ddaa0ac3742e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh AC-2: bo qua baseline: tep _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 44def674ed7945d7ca60d3c76526ddaa0ac3742e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh AC-3: bo qua baseline: tep _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 44def674ed7945d7ca60d3c76526ddaa0ac3742e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh AC-4: bo qua baseline: tep _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 44def674ed7945d7ca60d3c76526ddaa0ac3742e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh AC-5: bo qua baseline: tep _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 44def674ed7945d7ca60d3c76526ddaa0ac3742e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh AC-6: bo qua baseline: tep _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 44def674ed7945d7ca60d3c76526ddaa0ac3742e — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh AC-7: bo qua baseline: tep _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 44def674ed7945d7ca60d3c76526ddaa0ac3742e — eval moi, chay tren code cu khong phan biet gi

## Variance

none — mọi eval nhiều lần chạy đều đồng nhất

## Iterations

Round 1: E1-E7 đạt, E8 do hội đồng chấm đề xuất PASS; không eval nào hỏng.

### Re-pin lần 1 — 2026-12-12, do chiến dịch ghim lại của Mốc F (3.8.0)
run_id: repin-20261212T062707Z-42975
sha: 6b0c7701f8bbfb65c8b994745a2a5b3c65f16ae0 · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng · ngoài làn máy: E8 · AC không có chốt máy: AC-8

### Re-pin lần 2 — 2026-12-13, do chiến dịch ghim lại của Mốc F (3.8.0) — lần hai, sau bản sửa lệnh bọc giu-nhip
run_id: repin-20261212T220855Z-23515
sha: 5d241c1ae396466ca7d1692253d285aab6958a19 · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng · ngoài làn máy: E8 · AC không có chốt máy: AC-8

### Re-pin lần 3 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0
run_id: repin-20261215T215835Z-35855
sha: fa5ceb382472af4541315d5e7549891c59687ae0 · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng · ngoài làn máy: E8 · AC không có chốt máy: AC-8
