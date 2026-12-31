---
schema_version: 2
feature_slug: luot-cham-khong-xanh-gia
verdict: PASS
failed_evals: []
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 7679eee5c3b6ba5c9da1bcdbe6e0a3084c0141d5
human_signoff: Mạnh 2026-12-23
ci_run: 51078900850 149ead806dfbf20adaf4a07e331f9af67c4af332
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
  run_id: minted-luot-cham-khong-xanh-gia-E3-r6
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T14:14:16Z
  output: |
    XG-3: 3 ca xanh

- eval: E4
  run_id: minted-luot-cham-khong-xanh-gia-E4-r6
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T14:14:16Z
  output: |
    XG-4: 4 ca xanh

- eval: E6
  run_id: minted-luot-cham-khong-xanh-gia-E6-r6
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T14:14:16Z
  output: |
    XG-6: 5 ca xanh

- eval: E9
  run_id: minted-luot-cham-khong-xanh-gia-E9-r6
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T14:14:16Z
  output: |
    XG-9: 1 ca xanh

- eval: E10
  run_id: minted-luot-cham-khong-xanh-gia-E10-r6
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T14:14:16Z
  output: |
    XG-10: 2 ca xanh

- eval: E11
  run_id: minted-luot-cham-khong-xanh-gia-E11-r6
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T14:14:16Z
  output: |
    XG-11: 1 ca xanh

- eval: E12
  run_id: minted-luot-cham-khong-xanh-gia-E12-r6
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T14:14:16Z
  output: |
    XG-12: 1 ca xanh

- eval: E13
  run_id: minted-luot-cham-khong-xanh-gia-E13-r6
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T14:14:16Z
  output: |
    XG-13: 2 ca xanh

- eval: E15
  run_id: minted-luot-cham-khong-xanh-gia-E15-r6
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/hai-ho-so.sh
  verified_at: 2026-12-22T14:14:16Z
  output: |
    va-loi-luot-cham-issue-156: 52 ca xanh, 0 ca đỏ, 0 ca bỏ qua

- eval: E14
  run_id: minted-luot-cham-khong-xanh-gia-E14-r6
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-22T14:14:16Z
  output: |
    XG-14: 2 ca xanh

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-luot-cham-khong-xanh-gia-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r6
  exit_code: 0
  verified_at: 2026-12-22T14:14:16Z

### Bộ test đọc từ CI

Lượt CI 51078900850 trên 149ead806dfbf20adaf4a07e331f9af67c4af332 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-51078900850-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-22T14:37:41.916Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 1/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 5/7, tests · scripts mjs 4/7, tests · scripts mjs 3/7, tests · scripts mjs 6/7)
  run_id: ci-51078900850-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-22T14:37:41.916Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 1/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 5/7, tests · scripts mjs 4/7, tests · scripts mjs 3/7, tests · scripts mjs 6/7)
  run_id: ci-51078900850-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-22T14:37:41.916Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 1/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 5/7, tests · scripts mjs 4/7, tests · scripts mjs 3/7, tests · scripts mjs 6/7)
  run_id: ci-51078900850-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-22T14:37:41.916Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-51078900850-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-22T14:37:41.916Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-51078900850-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-22T14:37:41.916Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-51078900850-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-22T14:37:41.916Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-51078900850-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-22T14:37:41.916Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-51078900850-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-22T14:37:41.916Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-51078900850-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-22T14:37:41.916Z

## Known limits

## Ngoài hợp đồng
Có mục ngoài hợp đồng chờ người quyết ở Cổng Bằng chứng — xem review-findings.md.

## Analyst

carried tu round 5 — baseline khong do lai round nay

none — không eval nào được ghi là xanh trên cả hai phía. Mọi eval ở lượt này đều có baseline n-a, và lượt 5 cũng không đo được eval nào trên code cũ (tệp lệnh chưa có ở merge-base cf27e6075). Vì vậy đối chứng A/B KHÔNG chứng minh được eval nào phân biệt code cũ với code mới.

Lệnh suite kiem-ban-cai in «BỎ QUA: KB — không phải lượt cắt mốc (số 3.11.0 = gốc vòng)», nên lượt này nó không đo gì.

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: REJECT trên commit 5b770bece — review tìm ra mục trong hợp đồng ở mức nặng và vừa. Trả về bước làm.

Round 2: PENDING-JUDGMENT trên commit 24e71318c — còn một mục trong hợp đồng mức vừa (AC-5).

Round 3: PENDING-JUDGMENT trên commit ff1b04802 — chủ kho trả lại ở Cổng Bằng chứng, sửa hợp đồng và chấm thêm, vượt trần ba lượt theo quyết định của chủ kho.

Round 4: PASS trên commit 63a974c9b — không ký; chủ kho chọn thu phạm vi về phần nhánh chính chưa có sau mốc 3.11.0, gói bằng chứng lượt 4 giữ làm lịch sử.

Round 5: PENDING-JUDGMENT trên commit 5ef668155, sau đó hạ xuống REJECT khi đọc CI — mười eval máy đều xanh, còn hai mục trong hợp đồng (AC-6, mức vừa và mức thấp); lượt CI đỏ ở «tests · plugins vung 2» (ca P161, do trạng thái hồ sơ trên nhánh, theo quyết định d-20261222T134422Z-61).

Round 6: PENDING-JUDGMENT trên commit 149ead806 — sau bản sửa lỗi một mục in hai lần, mười eval máy đều xanh. Review còn hai mục trong hợp đồng, cùng ở AC-6 mức vừa: mục thấy lại nặng hơn mà bị xếp ngoài hợp đồng, hoặc chưa bác bỏ được, vẫn có hai bản; kèm các mục ngoài hợp đồng. Đọc review-findings.md trước khi quyết. Theo quyết định d-20261222T140855Z-62, đây là lượt cuối đã được duyệt. Kết quả CI của các khoá bộ test chưa có trong bản soạn này. Dòng verified_at là giờ gọi lượt chấm ghi trong s4-args.json, không phải giờ chạy từng lệnh.

### Re-pin lần 1 — 2026-12-31, do gộp nhánh chính 71c087ef5 trước khi vào mốc phát hành kế
run_id: repin-20261231T021522Z-54376
sha: 7679eee5c3b6ba5c9da1bcdbe6e0a3084c0141d5 · suites: 11 lệnh exit 0 · evals: 10/10 eval máy đạt kỳ vọng
