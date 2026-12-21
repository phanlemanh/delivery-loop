---
schema_version: 2
feature_slug: luot-cham-khong-xanh-gia
verdict: PENDING-JUDGMENT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: ff1b04802f58df165c17157dba8742f59efd16cd
human_signoff:
ci_run: 50844550584 ff1b04802f58df165c17157dba8742f59efd16cd
---

# Evidence Report: luot-cham-khong-xanh-gia

còn 2 mục trong hợp đồng chưa định đoạt — người quyết ở Cổng Bằng chứng

Vòng 3. Mọi eval máy đều xanh; verdict là PENDING-JUDGMENT vì còn các lỗi ngoài hợp đồng chưa qua bác bỏ đối kháng, người quyết ở Cổng Bằng chứng (xem review-findings.md).

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E6 | AC-6 | test | PASS |
| E9 | AC-9 | test | PASS |
| E10 | AC-10 | test | PASS |
| E11 | AC-11 | test | PASS |

## Evidence

- eval: E3
  run_id: minted-luot-cham-khong-xanh-gia-E3-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T16:19:57Z
  output: |
    XG-3: 3 ca xanh

- eval: E4
  run_id: minted-luot-cham-khong-xanh-gia-E4-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T16:19:57Z
  output: |
    XG-4: 2 ca xanh

- eval: E6
  run_id: minted-luot-cham-khong-xanh-gia-E6-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T16:19:57Z
  output: |
    XG-6: 4 ca xanh

- eval: E9
  run_id: minted-luot-cham-khong-xanh-gia-E9-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T16:19:57Z
  output: |
    XG-9: 1 ca xanh

- eval: E10
  run_id: minted-luot-cham-khong-xanh-gia-E10-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T16:19:57Z
  output: |
    XG-10: 2 ca xanh

- eval: E11
  run_id: minted-luot-cham-khong-xanh-gia-E11-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh
  verified_at: 2026-12-21T16:19:57Z
  output: |
    XG-11: 1 ca xanh

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-luot-cham-khong-xanh-gia-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r3
  exit_code: 0
  verified_at: 2026-12-21T16:19:57Z

### Bộ test đọc từ CI

Lượt CI 50844550584 trên ff1b04802f58df165c17157dba8742f59efd16cd — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-50844550584-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-21T16:37:05.381Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 1/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7)
  run_id: ci-50844550584-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-21T16:37:05.381Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 1/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7)
  run_id: ci-50844550584-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-21T16:37:05.381Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 1/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7)
  run_id: ci-50844550584-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-21T16:37:05.381Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-50844550584-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-21T16:37:05.381Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-50844550584-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-21T16:37:05.381Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-50844550584-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-21T16:37:05.381Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-50844550584-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-21T16:37:05.381Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-50844550584-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-21T16:37:05.381Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-50844550584-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-21T16:37:05.381Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — mọi eval feature đều red trên baseline (có phân biệt)

Baseline khong do

- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-3: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-4: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-6: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-9: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-10: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh XG-11: bo qua baseline: tep _acceptance/luot-cham-khong-xanh-gia/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b51865e5a9f291da081368c11ecd9ffc538151d7 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — mọi eval nhiều lượt đều đồng nhất (không eval nào khai runs > 1)

## Iterations

Round 3: E3, E4, E6, E9, E10, E11 xanh, lệnh suite xanh; còn lỗi ngoài hợp đồng chờ người quyết ở Cổng Bằng chứng. Các round trước xem run-log.jsonl.
