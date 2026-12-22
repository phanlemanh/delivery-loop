---
schema_version: 2
feature_slug: release-3-11-0
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 91f5f35c1be7a4fae169869a01379def3503d1b3
human_signoff: Phan Le Manh 2026-12-22 — ký lượt chấm 2; Ngoài-1, 2, 3, 4, 5 ghi Known limits; cắt/hoãn đồng ý cắt; Treo phê hết; gộp khi CI xanh
ci_run: 50983283687 91f5f35c1be7a4fae169869a01379def3503d1b3
---

# Evidence Report: release-3-11-0

Mọi eval máy đạt trên commit `91f5f35c1`, và hội đồng E8 đề xuất đạt (3 trên 3 lăng kính). Lệnh `mjs:3/3`, lần trước chưa có kết quả vì quá giờ, lần này chạy hết với 50 ca đạt, 0 ca hỏng. Không eval nào đo được trên code cũ, xem mục Analyst.

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2a | AC-2 | test | PASS |
| E2b | AC-2 | test | PASS |
| E2c | AC-2 | test | PASS |
| E2d | AC-2 | test | PASS |
| E2e | AC-2 | test | PASS |
| E2f | AC-2 | test | PASS |
| E2g | AC-2 | test | PASS |
| E2h | AC-2 | test | PASS |
| E2i | AC-2 | test | PASS |
| E2j | AC-2 | script | PASS |
| E2k | AC-2 | test | PASS |
| E3 | AC-3 | script | PASS |
| E4 | AC-4 | script | PASS |
| E5 | AC-5 | script | PASS |
| E6 | AC-6 | script | PASS |
| E8 | AC-8 | judgment | PASS |
| E9 | AC-9 | test | PASS |
| E10 | AC-10 | test | PASS |

## Evidence

- eval: E1
  run_id: bpsn7t0m4
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-22T05:41:50Z
  output: |
    Results: all plugin tests passed
    __EXIT=0

- eval: E2a
  run_id: minted-release-3-11-0-E2a-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_bash
  verified_at: 2026-12-22T05:41:50Z
  output: |
    Results: 841 passed, 0 failed
    __EXIT=0

- eval: E2b
  run_id: minted-release-3-11-0-E2b-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_1
  verified_at: 2026-12-22T05:41:50Z
  output: |
    Results: 51 passed, 0 failed
    __EXIT=0

- eval: E2c
  run_id: minted-release-3-11-0-E2c-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_2
  verified_at: 2026-12-22T05:41:50Z
  output: |
    Results: 51 passed, 0 failed
    __EXIT=0

- eval: E2d
  run_id: r2-l5-1-20261222054150
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_3
  verified_at: 2026-12-22T05:41:50Z
  output: |
    Results: 50 passed, 0 failed
    __EXIT=0

- eval: E2e
  run_id: minted-release-3-11-0-E2e-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.hooks
  verified_at: 2026-12-22T05:41:50Z
  output: |
    Results: 71 passed, 0 failed
    __EXIT=0

- eval: E2f
  run_id: minted-release-3-11-0-E2f-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_1
  verified_at: 2026-12-22T05:41:50Z
  output: |
    Results: all plugin tests passed
    __EXIT=0

- eval: E2g
  run_id: minted-release-3-11-0-E2g-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_2
  verified_at: 2026-12-22T05:41:50Z
  output: |
    Results: all plugin tests passed
    __EXIT=0

- eval: E2h
  run_id: bpsn7t0m4
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-22T05:41:50Z
  output: |
    Results: all plugin tests passed
    __EXIT=0
    (E1 và E2h dùng chung một lần chạy)

- eval: E2i
  run_id: minted-release-3-11-0-E2i-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.workflows
  verified_at: 2026-12-22T05:41:50Z
  output: |
    Results: all workflow tests passed
    __EXIT=0

- eval: E2j
  run_id: minted-release-3-11-0-E2j-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.script.product_map
  verified_at: 2026-12-22T05:41:50Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.
    __EXIT=0

- eval: E2k
  run_id: minted-release-3-11-0-E2k-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.dieu_phoi
  verified_at: 2026-12-22T05:41:50Z
  output: |
    # pass 1105|# fail 0|# skipped 0|# todo 0
    __EXIT=0
    (dòng tổng kết đọc từ nhật ký .acceptance-runs/release-3-11-0/s4-lenh-dai/r2-l11-1-20261222054150.log)

- eval: E3
  run_id: minted-release-3-11-0-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-11-0/chay.sh
  verified_at: 2026-12-22T05:41:50Z
  output: |
    XANH: hai tập bằng nhau
    __EXIT=0

- eval: E4
  run_id: minted-release-3-11-0-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-11-0/chay.sh
  verified_at: 2026-12-22T05:41:50Z
  output: |
    XANH: diagram-design không đổi, giữ số
    __EXIT=0

- eval: E5
  run_id: minted-release-3-11-0-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-11-0/chay.sh
  verified_at: 2026-12-22T05:41:50Z
  output: |
    XANH: hai gói chỉ đổi dòng version
    __EXIT=0

- eval: E6
  run_id: minted-release-3-11-0-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-11-0/chay.sh
  verified_at: 2026-12-22T05:41:50Z
  output: |
    XANH: đúng 4 tệp đổi như ghi chú 3.11.0 kể
    __EXIT=0

- eval: E8
  judged_by: judge-subagent panel (fresh context) — đề xuất của hội đồng là đạt (3 trên 3 lăng kính)
  verdict: PASS
  rationale: |
    Đề xuất của hội đồng: PASS. Ba phiếu chép nguyên văn:
    - domain-correctness: PASS — Cả sáu vế khớp nguồn: mục con #165/#161 không rộng hơn hợp đồng, LUAT mẫu, GUIDE và sổ khoá, có đủ Ngoài-1..8; năm khoá đúng MAC_DINH; ghi chú nâng bốn bước, năm dòng số, khoá đã phát hành, hiệu chuẩn, căn cứ số, kho nhận và việc bỏ ghim lại khớp Notes, do-dong-1.md và sổ. Điểm nhỏ không làm trượt: câu «sha của lần chấm sạch gần nhất» ở #165 không nhắc ca mốc là sha ghim lại (AC-1d của hợp đồng #165).
    - operational-feasibility: PASS — Cả sáu vế khớp nguồn: mục con #165 và #161 không rộng hơn hợp đồng, GUIDE, so-khoa và LUAT mẫu, có đủ Known limits Ngoài-1..8; năm khoá và giá trị bật trùng MAC_DINH; bốn bước nâng, bảng năm dòng số, khoá đã phát hành, dòng hiệu chuẩn, căn cứ chọn số và đoạn bỏ ghim lại khớp Notes, do-dong-1.md và sổ quyết định. Ghi nhỏ, không đổi phán quyết: cụm «giá đo lại 6–9 giờ máy» lấy từ dòng S3 và Notes chứ không từ hai dòng gate1, và câu crm, onehub-quy-hang không nhận mốc không có trong dòng S1 nhưng không trái nguồn.
    - spec-alignment: PASS — Cả sáu vế khớp nguồn: mục con #165 và #161 khớp hai hợp đồng, sổ khoá và khối LUAT-LUOT-CHAM, có nêu Ngoài-1 đến Ngoài-8; năm khoá và giá trị bật đúng MAC_DINH; ghi chú Inventory đủ bốn bước, khớp Notes; số liệu, khoá đã phát hành, hiệu chuẩn và đoạn bỏ ghim lại khớp Notes, do-dong-1.md và decisions.jsonl. Điểm nhỏ không đổi phán quyết: bảng CHANGELOG bỏ cột «ngoài thiết kế» (Notes ghi «chưa xác nhận»), dù đã nói dòng 2–3 đếm tay, chưa xác nhận.
  human_override:  # chi nguoi ghi

- eval: E9
  run_id: minted-release-3-11-0-E9-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2026-12-22T05:41:50Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — HEAD (91f5f35c) cài đúng tag
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.10.0 (526cad2b) cài đúng tag
    __EXIT=0
    (dòng HEAD đọc từ nhật ký .acceptance-runs/release-3-11-0/s4-lenh-dai/r2-l16-1-20261222054150.log)

- eval: E10
  run_id: minted-release-3-11-0-E10-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-11-0/chay.sh
  verified_at: 2026-12-22T05:41:50Z
  output: |
    PASS: [VC8] mọi hạt giống có ô (ba chân, vũ trụ ≥ 13); 7 stub sống, mỗi stub đúng MỘT ô (không ghim chặng)
    __EXIT=0

### Bộ test đọc từ CI

Lượt CI 50983283687 trên 91f5f35c1be7a4fae169869a01379def3503d1b3 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-50983283687-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-22T06:22:45.964Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 5/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7)
  run_id: ci-50983283687-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-22T06:22:45.964Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 5/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7)
  run_id: ci-50983283687-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-22T06:22:45.964Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 5/7, tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7)
  run_id: ci-50983283687-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-22T06:22:45.964Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-50983283687-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-22T06:22:45.964Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-50983283687-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-22T06:22:45.964Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-50983283687-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-22T06:22:45.964Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-50983283687-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-22T06:22:45.964Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-50983283687-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-22T06:22:45.964Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-50983283687-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-22T06:22:45.964Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — moi eval feature deu red tren baseline (co phan biet)

Ghi chú trung thực: không eval nào có baseline đo được (cột baseline toàn n-a), nên dòng trên chỉ nói không có eval nào bị xếp xanh ở cả hai phía. Lượt này KHÔNG có số đo A/B nào chứng minh tính phân biệt; phần đó dựa vào chiều đỏ đã khai trong `expected` của từng eval.

### Baseline khong do

- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh bash: baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh mjs:1/3: baseline vuot tran 108 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh mjs:2/3: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/scripts/run-tests.sh --manh mjs:3/3: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/hooks/run-tests.sh: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/workflows/run-tests.sh: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- node plugins/acceptance-gate/scripts/product-map.mjs --root . --check: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash -c 'set -o pipefail; node --test --test-reporter=tap "tests/dieu-phoi/**/*.test.mjs" 2>&1 | grep -E "^ *(not )?ok [0-9]+ - DP1-|^ *not ok|^# (pass|fail|skipped|todo) " | paste -sd"|" -': het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash _acceptance/release-3-11-0/chay.sh cua-so: bo qua baseline: tep _acceptance/release-3-11-0/chay.sh co o cay dang kiem nhung chua co o merge-base 676728b0baf07369f196d3ebb96d15e4ac0ce4ab — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-11-0/chay.sh dd-giu: bo qua baseline: tep _acceptance/release-3-11-0/chay.sh co o cay dang kiem nhung chua co o merge-base 676728b0baf07369f196d3ebb96d15e4ac0ce4ab — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-11-0/chay.sh goi-doi: bo qua baseline: tep _acceptance/release-3-11-0/chay.sh co o cay dang kiem nhung chua co o merge-base 676728b0baf07369f196d3ebb96d15e4ac0ce4ab — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-11-0/chay.sh lop-chep: bo qua baseline: tep _acceptance/release-3-11-0/chay.sh co o cay dang kiem nhung chua co o merge-base 676728b0baf07369f196d3ebb96d15e4ac0ce4ab — eval moi, chay tren code cu khong phan biet gi
- node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash _acceptance/release-3-11-0/chay.sh vc8: bo qua baseline: tep _acceptance/release-3-11-0/chay.sh co o cay dang kiem nhung chua co o merge-base 676728b0baf07369f196d3ebb96d15e4ac0ce4ab — eval moi, chay tren code cu khong phan biet gi

## Variance

none — mọi eval nhiều lần chạy đều đồng đều (không eval nào có runs > 1)

## Iterations

Round 1: mọi eval máy đạt trên commit 4f91edc92; hội đồng E8 đề xuất không đạt (2 trên 3 lăng kính, vế (i) của AC-8), verdict PENDING-JUDGMENT. Commit 2c905cee5 sau đó sửa bốn câu của ghi chú 3.11.0.

Round 2: lần chạy đầu trên commit 2c905cee5 bị BLOCKED vì E2d vượt thời lượng chờ. Commit 91f5f35c1 nới trần ba mảnh mjs lên 120 phút; chạy lại trên commit ấy thì mọi eval máy đạt và hội đồng E8 đề xuất đạt (3 trên 3). `verified_at` ở các khối là giờ gọi lượt chấm.
