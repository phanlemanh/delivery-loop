---
schema_version: 2
feature_slug: release-3-10-0
verdict: BLOCKED
failed_evals: ["E2g"]
reason: "bash tests/scripts/run-tests.sh --manh mjs:2/3 (E2c) chạy quá 30 phút chưa xong — không có khai long_running trong evals.yaml (không tìm thấy tệp), áp mặc định 30 phút. Không có dòng kết thúc, không có kết quả PASS/FAIL. Không phải bị công cụ giết (lệnh đã được chuyển nền, tiến trình vẫn sống). Cách gỡ: chạy lại E2c với timeout dài hơn."
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 2d1f32d4b4fb0c6f78855b470a8363908488561e
human_signoff:
---

# Evidence Report: release-3-10-0

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2a | AC-2 | test | PASS |
| E2b | AC-2 | test | PASS |
| E2c | AC-2 | test | BLOCKED |
| E2d | AC-2 | test | PASS |
| E2e | AC-2 | test | PASS |
| E2f | AC-2 | test | PASS |
| E2g | AC-2 | test | FAIL |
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
  run_id: bmiwfog4m
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-19T05:20:18Z
  output: |
    Results: all plugin tests passed

- eval: E2a
  run_id: bxc6981uf
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_bash
  verified_at: 2026-12-19T05:20:18Z
  output: |
    mảnh bash của suite scripts hoàn tất, thoát sạch

- eval: E2b
  run_id: minted-release-3-10-0-E2b-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_1
  verified_at: 2026-12-19T05:20:18Z
  output: |
    Results: 50 passed, 0 failed

- eval: E2c
  run_id: minted-release-3-10-0-E2c-r1
  exit_code: 1
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_2
  verified_at: 2026-12-19T05:20:18Z
  output: |
    BLOCKED — lệnh chạy quá 30 phút chưa xong (không có khai long_running, áp mặc định 30 phút).
    Chuyển nền lúc 12:46, vẫn chạy đến 13:16; tệp output rỗng, không có dòng kết thúc.
    Tiến trình còn sống (pid 3421, 3553). Không phải công cụ giết.

- eval: E2d
  run_id: minted-release-3-10-0-E2d-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_3
  verified_at: 2026-12-19T05:20:18Z
  output: |
    mảnh mjs:3/3 hoàn tất, thoát sạch

- eval: E2e
  run_id: minted-release-3-10-0-E2e-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.hooks
  verified_at: 2026-12-19T05:20:18Z
  output: |
    Results: 71 passed, 0 failed

- eval: E2f
  run_id: minted-release-3-10-0-E2f-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_1
  verified_at: 2026-12-19T05:20:18Z
  output: |
    Results: all plugin tests passed

- eval: E2g
  run_id: minted-release-3-10-0-E2g-r1
  exit_code: 1
  baseline: n-a
  verifier: config:executors.test.plugins_vung_2
  verified_at: 2026-12-19T05:20:18Z
  output: |
    FAIL: P161 strip-md giu duong dan + ma tran toan phan
    428.565 s  FAIL: P161 strip-md giu duong dan + ma tran toan phan
    Results: 1 failed

- eval: E2h
  run_id: bmiwfog4m
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-19T05:20:18Z
  output: |
    Results: all plugin tests passed

- eval: E2i
  run_id: minted-release-3-10-0-E2i-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.workflows
  verified_at: 2026-12-19T05:20:18Z
  output: |
    Results: all workflow tests passed

- eval: E2j
  run_id: minted-release-3-10-0-E2j-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.script.product_map
  verified_at: 2026-12-19T05:20:18Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.

- eval: E2k
  run_id: minted-release-3-10-0-E2k-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.dieu_phoi
  verified_at: 2026-12-19T05:20:18Z
  output: |
    ok 112 - DP1-01 cai-la-du
    ok 113 - DP1-01-do doi-ten-tep
    ok 114 - DP1-01-do dao-lenh
    ok 115 - DP1-02 chieu-im
    ok 116 - DP1-02 ngoai-git

- eval: E3
  run_id: minted-release-3-10-0-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-10-0/chay.sh
  verified_at: 2026-12-19T05:20:18Z
  output: |
    XANH: hai tập bằng nhau

- eval: E4
  run_id: minted-release-3-10-0-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-10-0/chay.sh
  verified_at: 2026-12-19T05:20:18Z
  output: |
    XANH: diagram-design không đổi, giữ số

- eval: E5
  run_id: minted-release-3-10-0-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-10-0/chay.sh
  verified_at: 2026-12-19T05:20:18Z
  output: |
    XANH: hai gói chỉ đổi dòng version

- eval: E6
  run_id: minted-release-3-10-0-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-10-0/chay.sh
  verified_at: 2026-12-19T05:20:18Z
  output: |
    XANH: đúng 2 tệp đổi như ghi chú 3.10.0 kể

- eval: E8
  judged_by: hội đồng judge (fresh context), đề xuất PASS
  rationale: Ba lăng kính. domain-correctness PASS, spec-alignment PASS, operational-feasibility UNCERTAIN.
  votes:
    - domain-correctness: PASS — Mục 3.10.0 khớp hai hạt giống 2026-12-19 và README gói Điều phối, gồm ba mục con, giới hạn đã khai (lane DB, va lane giữa hai lượt chấm, chẩn đoán vẫn nhận lệnh chờ bằng chữ), đoạn mở, năm dòng số, gạch lớp chép CI (hai tệp hop-thu chỉ khi khai tin_hieu), dòng khoá đã phát hành, dòng hiệu chuẩn, căn cứ chọn số và câu kho nhận khớp Notes của contract và decisions.jsonl (d-1, d-3, d-16).
    - operational-feasibility: UNCERTAIN — Các vế (ii) đến (vi) khớp hợp đồng, sổ quyết định và hai hạt giống. Ở vế (i), hai câu trong CHANGELOG không có chỗ nào trong các tệp được phép đọc xác nhận. Câu thứ nhất «Soát máy phụ lúc mở đợt đọc cùng đường» (mục lệnh bọc), câu thứ hai «chép hai dòng mới của LUAT mẫu vào LUAT của đợt» (mục nhiều máy phụ), cùng ở bullet «Khoá mới và cái giá khi bật». Nên chưa kết luận được «không rộng hơn nguồn».
    - spec-alignment: PASS — Đã đọc đủ bảy tệp Input và đối chiếu từng vế, cả sáu đều khớp. Ba mục con khớp hai hạt giống và README, không rộng hơn, giới hạn đã khai có mặt. Đoạn mở, năm dòng số, gạch lớp chép CI, dòng «khoá đã phát hành» với dòng hiệu chuẩn, căn cứ chọn số với câu kho nhận khớp contract Notes, khối INIT-CI-COPY-LIST và decisions.jsonl (d-1, d-3).
  verdict: UNCERTAIN
  required_evidence:
    - Nguồn trong tệp được phép (hạt giống 2026-12-19 hoặc plugins/dispatch/README.md) có câu nói soát máy phụ lúc mở đợt dùng đường gói từ loi/PHIEN-BAN.json. Hạt giống chỉ nói một hàm thuMucGoi dùng chung cho may-phu.mjs và tho.mjs, và «một mục mỗi máy» ở bước soát. Nếu có câu như vậy thì vế (i) PASS, nếu không thì cần bỏ câu hoặc thêm nguồn.
    - Nguồn trong tệp được phép nói rằng LUAT mẫu thêm đúng «hai dòng mới» cho đợt dùng loai s4. README chỉ nhắc «LUAT mẫu ghi đủ dòng» ở mục máy phụ và không nêu con số hai. Có nguồn thì vế (i) PASS, không thì sửa CHANGELOG bỏ số «hai».
  human_override:  # chi nguoi ghi

- eval: E9
  run_id: r1-l16-1-20261219052018
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2026-12-19T05:20:18Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.9.0 (ed50752f) cài đúng tag

- eval: E10
  run_id: minted-release-3-10-0-E10-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-10-0/chay.sh
  verified_at: 2026-12-19T05:20:18Z
  output: |
    PASS: [VC8] mọi hạt giống có ô (ba chân, vũ trụ ≥ 13); 7 stub sống, mỗi stub đúng MỘT ô (không ghim chặng)

## Known limits

## Ngoài hợp đồng

## Analyst

none — mọi eval feature đều không có kết quả baseline (không đo được), nên chưa thể kết luận eval nào không phân biệt. Các lệnh suite xanh là regression-guard bình thường.

Baseline không đo:
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh bash: baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh mjs:1/3: baseline vuot tran 112 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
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

none — every multi-run eval is uniform

## Iterations

Round 1: E2g thoát khác 0 ở ca P161 «strip-md giu duong dan + ma tran toan phan» (vùng 2 của suite plugins); E2c (mjs:2/3) bị chặn vì chạy quá 30 phút chưa xong, tiến trình còn sống, chưa có kết quả. E8 còn một phiếu chưa chắc ở lăng kính operational-feasibility, cần người chốt ở Cổng Bằng chứng. Trả lại để chạy lại E2c với timeout dài hơn và xem lại P161.
