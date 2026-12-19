---
schema_version: 2
feature_slug: release-3-10-0
verdict: BLOCKED
failed_evals: []
reason: "Lệnh `bash tests/scripts/run-tests.sh --manh mjs:3/3` (eval E2d, chạy trong worktree ghim-ngay-truoc-gop-1ce75b) đã được chuyển sang nền (task ID b3ma7uhpv) sau 600s, bắt đầu khoảng 15:33 (giờ +07). Đến 16:04 vẫn chưa có dòng kết thúc, file đầu ra của tác vụ vẫn rỗng (0 byte) vì lệnh bọc pipe qua tail nên chỉ in khi xong. Tiến trình con còn sống (ps thấy run-tests.sh --manh mjs:3/3 cùng các tiến trình mjs:1/3 và mjs:2/3 của verifier khác). Vượt trần 30 phút (long_running vàng) nên là lệnh chưa có kết quả, không suy ra PASS hay FAIL. Không chạy lại, không sửa code, không đổi branch."
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: b98b4ebe74c86c599f85530eb2d0c48c73892a5b
human_signoff:
---

# Evidence Report: release-3-10-0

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
| E8 | AC-8 | judgment | UNCERTAIN |
| E9 | AC-9 | test | PASS |
| E10 | AC-10 | test | PASS |

## Evidence

- eval: E1
  run_id: bbs8ls2ud
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-19T06:33:59Z
  output: |
    Results: all plugin tests passed

- eval: E2a
  run_id: b5j5ato7w
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_bash
  verified_at: 2026-12-19T06:33:59Z
  output: |
    [exited with code 0]

- eval: E2b
  run_id: minted-release-3-10-0-E2b-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_1
  verified_at: 2026-12-19T06:33:59Z
  output: |
    Results: 50 passed, 0 failed

- eval: E2c
  run_id: r2-l4-1-20261219063359
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_2
  verified_at: 2026-12-19T06:33:59Z
  output: |
    Results: 50 passed, 0 failed

- eval: E2d
  run_id: b3ma7uhpv
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_3
  verified_at: 2026-12-19T06:33:59Z
  status: BLOCKED — lệnh chạy nền vượt trần 30 phút, chưa có kết quả; không suy ra PASS hay FAIL
  output: |
    (chưa có dòng kết thúc: tác vụ nền b3ma7uhpv, file đầu ra rỗng sau hơn 30 phút)

- eval: E2e
  run_id: minted-release-3-10-0-E2e-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.hooks
  verified_at: 2026-12-19T06:33:59Z
  output: |
    Results: 71 passed, 0 failed

- eval: E2f
  run_id: minted-release-3-10-0-E2f-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_1
  verified_at: 2026-12-19T06:33:59Z
  output: |
    Results: all plugin tests passed

- eval: E2g
  run_id: minted-release-3-10-0-E2g-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_2
  verified_at: 2026-12-19T06:33:59Z
  output: |
    Results: all plugin tests passed

- eval: E2h
  run_id: bbs8ls2ud
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-19T06:33:59Z
  output: |
    Results: all plugin tests passed

- eval: E2i
  run_id: minted-release-3-10-0-E2i-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.workflows
  verified_at: 2026-12-19T06:33:59Z
  output: |
    Results: all workflow tests passed

- eval: E2j
  run_id: minted-release-3-10-0-E2j-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.script.product_map
  verified_at: 2026-12-19T06:33:59Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.

- eval: E2k
  run_id: b8otqmcqy
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.dieu_phoi
  verified_at: 2026-12-19T06:33:59Z
  output: |
    ok 112 - DP1-01 cai-la-du|ok 113 - DP1-01-do doi-ten-tep|ok 114 - DP1-01-do dao-lenh|ok 115 - DP1-02 chieu-im|ok 116 - DP1-02 ngoai-git

- eval: E3
  run_id: minted-release-3-10-0-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-10-0/chay.sh
  verified_at: 2026-12-19T06:33:59Z
  output: |
    XANH: hai tập bằng nhau

- eval: E4
  run_id: minted-release-3-10-0-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-10-0/chay.sh
  verified_at: 2026-12-19T06:33:59Z
  output: |
    XANH: diagram-design không đổi, giữ số

- eval: E5
  run_id: minted-release-3-10-0-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-10-0/chay.sh
  verified_at: 2026-12-19T06:33:59Z
  output: |
    XANH: hai gói chỉ đổi dòng version

- eval: E6
  run_id: minted-release-3-10-0-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-10-0/chay.sh
  verified_at: 2026-12-19T06:33:59Z
  output: |
    XANH: đúng 2 tệp đổi như ghi chú 3.10.0 kể

- eval: E9
  run_id: minted-release-3-10-0-E9-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2026-12-19T06:33:59Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.9.0 (ed50752f) cài đúng tag

- eval: E10
  run_id: minted-release-3-10-0-E10-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-10-0/chay.sh
  verified_at: 2026-12-19T06:33:59Z
  output: |
    PASS: [VC8] mọi hạt giống có ô (ba chân, vũ trụ ≥ 13); 7 stub sống, mỗi stub đúng MỘT ô (không ghim chặng)

### Judgment

Hội đồng đề xuất (chưa có người chốt; human_override để trống cho người quyết ở Cổng 2):

- domain-correctness: PASS — cả sáu vế khớp hai hạt giống, README gói Điều phối, khối INIT-CI-COPY-LIST, Notes của hợp đồng và decisions.jsonl; đoạn mở nói thẳng cửa sổ không có hồ sơ được ký. Hai chi tiết nhỏ («soát máy phụ lúc mở đợt đọc cùng đường», «hai dòng mới của LUAT mẫu») không đối chiếu được trong phạm vi input nhưng không mâu thuẫn nguồn.
- operational-feasibility: UNCERTAIN — vế (ii), (iii), (iv), (v), (vi) khớp; vế (i) còn hai câu mà hai hạt giống và README không nói nên không chắc là «không rộng hơn»: «chép hai dòng mới của LUAT mẫu vào LUAT của đợt» và «Soát máy phụ lúc mở đợt đọc cùng đường».
- spec-alignment: UNCERTAIN — năm trong sáu vế khớp nguồn; vế (i) còn hai câu không có trong hai hạt giống hay README, không nhận ra câu nào rộng hơn nguồn nhưng với đúng danh sách input thì không xác nhận được.

- eval: E8
  judged_by: judge-subagent (fresh context) — hội đồng 3 góc nhìn
  verdict: UNCERTAIN
  rationale: Hai góc nhìn UNCERTAIN cùng chỉ vào đúng hai câu ở vế (i) của mục con CHANGELOG không có trong nguồn được giao; góc còn lại PASS.
  required_evidence:
    - Một tệp nguồn trong danh sách Input (hạt giống 2026-12-19-hat-giong-nhieu-may-phu-va-s4-tren-may-phu hoặc plugins/dispatch/README.md sau khi sửa) nói rõ LUAT mẫu của gói Điều phối có thêm hai dòng mới cho khoá `loai` hoặc `s4`; nếu có thì câu «chép hai dòng mới của LUAT mẫu» được chống đỡ.
    - Một dòng ở §2 hoặc §3 của hạt giống nhiều-máy-phụ, hoặc ở README, nói soát máy phụ lúc mở đợt lấy đường gói từ `loi/PHIEN-BAN.json`; hoặc mã soát máy phụ trong plugins/dispatch/scripts/ gọi cùng hàm thuMucGoi với may-phu.mjs; hoặc bỏ câu ấy khỏi mục con 2 của CHANGELOG.md.
    - Khối LUAT mẫu plugins/dispatch/scripts/mau/LUAT.md có đúng hai dòng mới cho loai và s4 hay không; nếu số dòng khác thì sửa CHANGELOG.
  human_override:  # chi nguoi ghi

### Lệnh suite (hồi quy)

Không có lệnh suite nào chạy mà không gắn eval.

## Known limits

## Ngoài hợp đồng

## Analyst

none — mọi eval feature đều red trên baseline (có phân biệt): KHÔNG ĐO ĐƯỢC. Baseline không đo được cho cả 18 lệnh (field baseline là n-a), nên không có căn cứ kết luận eval nào có phân biệt hay không.

### Baseline khong do

- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh bash: baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh mjs:1/3: baseline vuot tran 113 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh mjs:2/3: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/scripts/run-tests.sh --manh mjs:3/3: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/hooks/run-tests.sh: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/workflows/run-tests.sh: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- node plugins/acceptance-gate/scripts/product-map.mjs --root . --check: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash -c 'set -o pipefail; node --test --test-reporter=tap "tests/dieu-phoi/**/*.test.mjs" 2>&1 | grep -E "^ *(not )?ok [0-9]+ - DP1-|^ *not ok|^# (pass|fail|skipped|todo) " | paste -sd"|" -': het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash _acceptance/release-3-10-0/chay.sh cua-so: bo qua baseline: tep _acceptance/release-3-10-0/chay.sh co o cay dang kiem nhung chua co o merge-base e1216d78824d177d21f781e0051803596f5267ed — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-10-0/chay.sh dd-giu: bo qua baseline: tep _acceptance/release-3-10-0/chay.sh co o cay dang kiem nhung chua co o merge-base e1216d78824d177d21f781e0051803596f5267ed — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-10-0/chay.sh goi-doi: bo qua baseline: tep _acceptance/release-3-10-0/chay.sh co o cay dang kiem nhung chua co o merge-base e1216d78824d177d21f781e0051803596f5267ed — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-10-0/chay.sh lop-chep: bo qua baseline: tep _acceptance/release-3-10-0/chay.sh co o cay dang kiem nhung chua co o merge-base e1216d78824d177d21f781e0051803596f5267ed — eval moi, chay tren code cu khong phan biet gi
- node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash _acceptance/release-3-10-0/chay.sh vc8: bo qua baseline: tep _acceptance/release-3-10-0/chay.sh co o cay dang kiem nhung chua co o merge-base e1216d78824d177d21f781e0051803596f5267ed — eval moi, chay tren code cu khong phan biet gi

## Variance

none — mọi eval nhiều lượt đều đồng nhất (mọi eval chạy một lượt, tất định)

## Iterations

Round 1: lượt chấm 1 BLOCKED — hồ sơ lượt 1 về hợp đồng approved, E2c khai long_running 60; sáu giới hạn đã biết ghi vào sổ giới hạn.
Round 2: BLOCKED — E2d (mjs:3/3) chạy nền quá 30 phút, chưa có kết quả; các eval còn lại xanh, E8 còn UNCERTAIN chờ người. Cần chạy lại E2d với tool timeout dài hơn, không phải sửa code.
