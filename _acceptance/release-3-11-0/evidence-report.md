---
schema_version: 2
feature_slug: release-3-11-0
verdict: BLOCKED
failed_evals: []
reason: "E2d (AC-2) — lệnh `bash tests/scripts/run-tests.sh --manh mjs:3/3`: vuot thoi luong khai (long_running) — lenh cho tra __QUA_HAN, chua co dong __EXIT="
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 2c905cee59e3255b4372257fd5dfe8fe613b2991
human_signoff:
---

# Evidence Report: release-3-11-0

Lượt 2 chưa chấm xong: eval E2d không có kết quả vì lệnh bị dừng trước khi in dòng tổng kết. Đây không phải một eval đỏ. Cách gỡ là chạy lại lệnh ấy với trần thời gian dài hơn, không phải sửa mã. Các eval máy còn lại đều xanh trên commit `2c905cee5`, và hội đồng E8 đề xuất đạt (3 trên 3 lăng kính).

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2a | AC-2 | test | PASS |
| E2b | AC-2 | test | PASS |
| E2c | AC-2 | test | PASS |
| E2d | AC-2 | test | BLOCKED |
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
  run_id: bb1wcp2b8
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-22T04:33:24Z
  output: |
    __EXIT=0
    (đoạn cuối công cụ trả về không kèm dòng «Results:»)

- eval: E2a
  run_id: minted-release-3-11-0-E2a-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_bash
  verified_at: 2026-12-22T04:33:24Z
  output: |
    Results: 841 passed, 0 failed
    __EXIT=0

- eval: E2b
  run_id: minted-release-3-11-0-E2b-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_1
  verified_at: 2026-12-22T04:33:24Z
  output: |
    Results: 51 passed, 0 failed
    __EXIT=0

- eval: E2c
  run_id: minted-release-3-11-0-E2c-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_2
  verified_at: 2026-12-22T04:33:24Z
  output: |
    Results: 51 passed, 0 failed
    __EXIT=0

- eval: E2d
  run_id: r2-l5-1-20261222043324
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_3
  verified_at: 2026-12-22T04:33:24Z
  output: |
    PASS: thuoc-vat.test.mjs
    === va-loi-dot-nen.test.mjs ===
    # VN-09 đã quét 272 hồ sơ đã ký
    __QUA_HAN
    (không có kết quả: lệnh chờ hết hạn trước khi có dòng kết thúc. Nhật ký
    .acceptance-runs/release-3-11-0/s4-lenh-dai/r2-l5-1-20261222043324.log đọc sau đó kết thúc ngay trong tệp
    va-loi-dot-nen.test.mjs, mã 143 là bị tín hiệu dừng; phần đã chạy không có dòng FAIL nào)

- eval: E2e
  run_id: minted-release-3-11-0-E2e-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.hooks
  verified_at: 2026-12-22T04:33:24Z
  output: |
    Results: 71 passed, 0 failed
    __EXIT=0

- eval: E2f
  run_id: minted-release-3-11-0-E2f-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_1
  verified_at: 2026-12-22T04:33:24Z
  output: |
    Results: all plugin tests passed
    __EXIT=0

- eval: E2g
  run_id: r2-l8-1-20261222043324
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_2
  verified_at: 2026-12-22T04:33:24Z
  output: |
    Results: all plugin tests passed
    __EXIT=0

- eval: E2h
  run_id: bb1wcp2b8
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-22T04:33:24Z
  output: |
    __EXIT=0
    (đoạn cuối công cụ trả về không kèm dòng «Results:»; E1 và E2h dùng chung một lần chạy)

- eval: E2i
  run_id: minted-release-3-11-0-E2i-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.workflows
  verified_at: 2026-12-22T04:33:24Z
  output: |
    Results: all workflow tests passed
    __EXIT=0

- eval: E2j
  run_id: minted-release-3-11-0-E2j-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.script.product_map
  verified_at: 2026-12-22T04:33:24Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.
    __EXIT=0

- eval: E2k
  run_id: r2-l11-1-20261222043324
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.dieu_phoi
  verified_at: 2026-12-22T04:33:24Z
  output: |
    # pass 1105|# fail 0|# skipped 0|# todo 0
    __EXIT=0
    (dòng tổng kết đọc từ nhật ký .acceptance-runs/release-3-11-0/s4-lenh-dai/r2-l11-1-20261222043324.log)

- eval: E3
  run_id: minted-release-3-11-0-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-11-0/chay.sh
  verified_at: 2026-12-22T04:33:24Z
  output: |
    XANH: hai tập bằng nhau
    __EXIT=0

- eval: E4
  run_id: minted-release-3-11-0-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-11-0/chay.sh
  verified_at: 2026-12-22T04:33:24Z
  output: |
    XANH: diagram-design không đổi, giữ số
    __EXIT=0

- eval: E5
  run_id: minted-release-3-11-0-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-11-0/chay.sh
  verified_at: 2026-12-22T04:33:24Z
  output: |
    XANH: hai gói chỉ đổi dòng version
    __EXIT=0

- eval: E6
  run_id: minted-release-3-11-0-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-11-0/chay.sh
  verified_at: 2026-12-22T04:33:24Z
  output: |
    XANH: đúng 4 tệp đổi như ghi chú 3.11.0 kể
    __EXIT=0

- eval: E8
  judged_by: judge-subagent panel (fresh context) — đề xuất của hội đồng là đạt (3 trên 3 lăng kính)
  verdict: PASS
  rationale: |
    Đề xuất của hội đồng: PASS. Ba phiếu chép nguyên văn:
    - domain-correctness: PASS — Cả sáu vế khớp nguồn: mục #165 và #161 không nói rộng hơn hợp đồng, khoa-mac-dinh.cjs, so-khoa và LUAT mẫu (đủ Ngoài-1..8); năm khoá đúng MAC_DINH; ghi chú nâng đủ bốn bước; bảng số, dòng khoá phát hành, hiệu chuẩn và hai dòng gate1 khớp Notes, do-dong-1.md và sổ quyết định. Một điểm nhỏ không đổi phán quyết: bảng CHANGELOG bỏ cột phụ «ngoài thiết kế» (trong Notes toàn «chưa xác nhận»), nhưng đã ghi dòng 2–3 là đếm tay, chưa xác nhận.
    - operational-feasibility: PASS — Cả sáu vế khớp nguồn trong phạm vi đọc: mục con #165/#161 không rộng hơn hợp đồng, GUIDE, sổ khoá và LUAT mẫu, có đủ Known limits Ngoài-1..8; đoạn mở kể đúng năm khoá như MAC_DINH; ghi chú nâng bốn bước, năm dòng số, khoá đã phát hành và hiệu chuẩn khớp Notes và do-dong-1.md; số, kho nhận và việc bỏ ghim lại khớp decisions.jsonl. Chỉ có hai điểm nhỏ không đủ để FAIL: bảng ở CHANGELOG bỏ cột «ngoài thiết kế» (đã ghi chung dòng 2–3 là đếm tay, chưa xác nhận), và câu «crm, onehub-quy-hang không nhận mốc này» là suy ra từ việc kho nhận chỉ có onehub-inventory.
    - spec-alignment: PASS — Cả sáu vế của AC-8 khớp nguồn trong danh sách Input: mục #165 và #161 đúng hợp đồng, sổ khoá, GUIDE và khối LUAT-LUOT-CHAM, có đủ Ngoài-1 đến Ngoài-8; năm khoá đúng MAC_DINH; ghi chú nâng đủ bốn bước; số liệu, khoá đã phát hành, hiệu chuẩn, căn cứ chọn số và việc bỏ ghim lại khớp Notes, do-dong-1.md và decisions.jsonl. Một chỗ nhỏ không làm sai vế (iv): bảng CHANGELOG bỏ cột con «ngoài thiết kế», nhưng câu dẫn đã ghi dòng 2 «đếm tay, chưa xác nhận».
  human_override:  # chi nguoi ghi

- eval: E9
  run_id: r2-l16-1-20261222043324
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2026-12-22T04:33:24Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — HEAD (2c905cee) cài đúng tag
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.10.0 (526cad2b) cài đúng tag
    __EXIT=0
    (dòng HEAD đọc từ nhật ký .acceptance-runs/release-3-11-0/s4-lenh-dai/r2-l16-1-20261222043324.log)

- eval: E10
  run_id: minted-release-3-11-0-E10-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-11-0/chay.sh
  verified_at: 2026-12-22T04:33:24Z
  output: |
    PASS: [VC8] mọi hạt giống có ô (ba chân, vũ trụ ≥ 13); 7 stub sống, mỗi stub đúng MỘT ô (không ghim chặng)
    __EXIT=0

## Known limits

## Ngoài hợp đồng

## Analyst

none — moi eval feature deu red tren baseline (co phan biet)

Ghi chú trung thực: không eval nào có baseline đo được (cột baseline toàn n-a), nên dòng trên chỉ nói không có eval nào bị xếp xanh ở cả hai phía. Lượt này KHÔNG có số đo A/B nào chứng minh tính phân biệt; phần đó dựa vào chiều đỏ đã khai trong `expected` của từng eval.

### Baseline khong do

- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh bash: baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh mjs:1/3: baseline vuot tran 111 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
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

Round 2: BLOCKED trên commit 2c905cee5 — E2d không có kết quả (lệnh vượt thời lượng chờ); các eval máy còn lại đạt, hội đồng E8 đề xuất đạt (3 trên 3). `verified_at` ở các khối là giờ gọi lượt chấm.
