---
schema_version: 2
feature_slug: luot-cham-khong-xanh-gia
verdict: REJECT
failed_evals: []
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 5ef668155838d1428df0f51afa5ff93560c031a9
human_signoff:
ci_run: 51070083682 5ef668155838d1428df0f51afa5ff93560c031a9
---

# Evidence Report: luot-cham-khong-xanh-gia

còn 2 mục trong hợp đồng chưa định đoạt — người quyết ở Cổng Bằng chứng

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E6 | AC-6 | test | PASS |
| E9 | AC-9 | test | PASS |
| E10 | AC-10 | test | PASS |
| E11 | AC-11 | test | PASS |
| E12 | AC-12 | test | PASS |
| E13 | AC-13 | test | PASS |
| E15 | AC-9 | script | PASS |
| E14 | AC-14 | test | PASS |

## Evidence

- eval: E3
  run_id: minted-luot-cham-khong-xanh-gia-E3-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T13:30:59Z
  output: |
    XG-3: 3 ca xanh

- eval: E4
  run_id: minted-luot-cham-khong-xanh-gia-E4-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T13:30:59Z
  output: |
    XG-4: 4 ca xanh

- eval: E6
  run_id: minted-luot-cham-khong-xanh-gia-E6-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T13:30:59Z
  output: |
    XG-6: 4 ca xanh

- eval: E9
  run_id: minted-luot-cham-khong-xanh-gia-E9-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T13:30:59Z
  output: |
    XG-9: 1 ca xanh

- eval: E10
  run_id: minted-luot-cham-khong-xanh-gia-E10-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T13:30:59Z
  output: |
    XG-10: 2 ca xanh

- eval: E11
  run_id: minted-luot-cham-khong-xanh-gia-E11-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T13:30:59Z
  output: |
    XG-11: 1 ca xanh

- eval: E12
  run_id: minted-luot-cham-khong-xanh-gia-E12-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T13:30:59Z
  output: |
    XG-12: 1 ca xanh

- eval: E13
  run_id: minted-luot-cham-khong-xanh-gia-E13-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T13:30:59Z
  output: |
    XG-13: 2 ca xanh

- eval: E15
  run_id: minted-luot-cham-khong-xanh-gia-E15-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/hai-ho-so.sh
  verified_at: 2026-12-22T13:30:59Z
  output: |
    va-loi-luot-cham-issue-156: 52 ca xanh, 0 ca đỏ, 0 ca bỏ qua

- eval: E14
  run_id: minted-luot-cham-khong-xanh-gia-E14-r5
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T13:30:59Z
  output: |
    XG-14: 2 ca xanh

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-luot-cham-khong-xanh-gia-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r5
  exit_code: 0
  verified_at: 2026-12-22T13:30:59Z

### Bộ test đọc từ CI

Lượt CI 51070083682 trên 5ef668155838d1428df0f51afa5ff93560c031a9 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-51070083682-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-22T13:44:10.109Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 6/7, tests · scripts mjs 5/7, tests · scripts mjs 1/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7)
  run_id: ci-51070083682-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-22T13:44:10.109Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 6/7, tests · scripts mjs 5/7, tests · scripts mjs 1/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7)
  run_id: ci-51070083682-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-22T13:44:10.109Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 6/7, tests · scripts mjs 5/7, tests · scripts mjs 1/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7)
  run_id: ci-51070083682-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-22T13:44:10.109Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-51070083682-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-22T13:44:10.109Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-51070083682-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-22T13:44:10.109Z
- khoá executors.test.plugins_vung_2: đỏ — «tests · plugins vung 2» failure
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-51070083682-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-22T13:44:10.109Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-51070083682-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-22T13:44:10.109Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-51070083682-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-22T13:44:10.109Z

## Known limits

## Ngoài hợp đồng
Có mục ngoài hợp đồng chờ người quyết ở Cổng Bằng chứng — xem review-findings.md.

## Analyst

none — không eval nào được ghi là xanh trên cả hai phía; nhưng mọi eval ở lượt này đều có baseline n-a (không đo), nên lượt này KHÔNG chứng minh được eval nào phân biệt code cũ với code mới.

Baseline khong do
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-3: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cf27e60752e8b71c1f78662a143bb588f93ad3df — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-4: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cf27e60752e8b71c1f78662a143bb588f93ad3df — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-6: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cf27e60752e8b71c1f78662a143bb588f93ad3df — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-9: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cf27e60752e8b71c1f78662a143bb588f93ad3df — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-10: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cf27e60752e8b71c1f78662a143bb588f93ad3df — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-11: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cf27e60752e8b71c1f78662a143bb588f93ad3df — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-12: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cf27e60752e8b71c1f78662a143bb588f93ad3df — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-13: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cf27e60752e8b71c1f78662a143bb588f93ad3df — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/hai-ho-so.sh: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/hai-ho-so.sh co o cay dang kiem nhung chua co o merge-base cf27e60752e8b71c1f78662a143bb588f93ad3df — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-14: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cf27e60752e8b71c1f78662a143bb588f93ad3df — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: REJECT trên commit 5b770bece — review tìm ra mục trong hợp đồng ở mức nặng và vừa. Trả về bước làm.

Round 2: PENDING-JUDGMENT trên commit 24e71318c — còn một mục trong hợp đồng mức vừa (AC-5).

Round 3: PENDING-JUDGMENT trên commit ff1b04802 — chủ kho trả lại ở Cổng Bằng chứng, sửa hợp đồng và chấm thêm, vượt trần ba lượt theo quyết định của chủ kho.

Round 4: PASS trên commit 63a974c9b — không ký; chủ kho chọn thu phạm vi về phần nhánh chính chưa có sau mốc 3.11.0, gói bằng chứng lượt 4 giữ làm lịch sử.

Round 5: PENDING-JUDGMENT trên commit 5ef668155 — phạm vi chín tiêu chí, mười eval máy đều xanh. Review còn hai mục trong hợp đồng (AC-6, mức vừa và mức thấp) và các mục ngoài hợp đồng; đọc review-findings.md trước khi quyết. Lệnh suite kiem-ban-cai in «BỎ QUA: KB — không phải lượt cắt mốc (số 3.11.0 = gốc vòng)», nên lượt này nó không đo gì. Dòng verified_at là mốc cuối có ghi trong hồ sơ trước lượt 5 (quyết định d-20261222T131211Z-60), không phải giờ chạy từng lệnh, vì bước soạn không nhận được giờ chạy.
