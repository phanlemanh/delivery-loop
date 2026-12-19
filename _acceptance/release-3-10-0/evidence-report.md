---
schema_version: 2
feature_slug: release-3-10-0
verdict: PASS
failed_evals: []
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: df8bfe3ece325d178a8fc78c1c9e00ca8b07a704
human_signoff: Phan Le Manh 2026-12-19 — ký lượt chấm 3; Ngoài-2, 4, 5, 8, 9, 10, 11 ghi Known limits; Ngoài-3, 6, 7 mở hợp đồng mới; Ngoài-1, 12 chấp nhận, không sửa; cắt/hoãn đồng ý cắt; Treo phê hết; gộp khi CI xanh
ci_run: 50469310443 df8bfe3ece325d178a8fc78c1c9e00ca8b07a704
---

# Evidence Report: release-3-10-0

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
  run_id: bdy05n3f6
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-19T09:11:53Z

- eval: E2a
  run_id: begs2m96a
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_bash
  verified_at: 2026-12-19T09:11:53Z

- eval: E2b
  run_id: minted-release-3-10-0-E2b-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_1
  verified_at: 2026-12-19T09:11:53Z

- eval: E2c
  run_id: r3-l4-1-20261219091153
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_2
  verified_at: 2026-12-19T09:11:53Z

- eval: E2d
  run_id: minted-release-3-10-0-E2d-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_3
  verified_at: 2026-12-19T09:11:53Z

- eval: E2e
  run_id: minted-release-3-10-0-E2e-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.hooks
  verified_at: 2026-12-19T09:11:53Z

- eval: E2f
  run_id: minted-release-3-10-0-E2f-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_1
  verified_at: 2026-12-19T09:11:53Z

- eval: E2g
  run_id: minted-release-3-10-0-E2g-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_2
  verified_at: 2026-12-19T09:11:53Z

- eval: E2h
  run_id: bdy05n3f6
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-19T09:11:53Z

- eval: E2i
  run_id: minted-release-3-10-0-E2i-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.workflows
  verified_at: 2026-12-19T09:11:53Z

- eval: E2j
  run_id: minted-release-3-10-0-E2j-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.script.product_map
  verified_at: 2026-12-19T09:11:53Z

- eval: E2k
  run_id: r3-l11-1-20261219091153
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.dieu_phoi
  verified_at: 2026-12-19T09:11:53Z
  output: |
    ok 112 - DP1-01 cai-la-du|ok 113 - DP1-01-do doi-ten-tep|ok 114 - DP1-01-do dao-lenh|ok 115 - DP1-02 chieu-im|ok 116 - DP1-02 ngoai-git|    ok 1 - DP1-02-duong chan-s4|    ok 2 - DP1-02-duong nhip|    ok 3 - DP1-02-duong cho-nguoi|    ok 4

- eval: E3
  run_id: minted-release-3-10-0-E3-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-10-0/chay.sh
  verified_at: 2026-12-19T09:11:53Z
  output: |
    XANH: hai tập bằng nhau

- eval: E4
  run_id: minted-release-3-10-0-E4-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-10-0/chay.sh
  verified_at: 2026-12-19T09:11:53Z
  output: |
    XANH: diagram-design không đổi, giữ số

- eval: E5
  run_id: minted-release-3-10-0-E5-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-10-0/chay.sh
  verified_at: 2026-12-19T09:11:53Z
  output: |
    XANH: hai gói chỉ đổi dòng version

- eval: E6
  run_id: minted-release-3-10-0-E6-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-10-0/chay.sh
  verified_at: 2026-12-19T09:11:53Z
  output: |
    XANH: đúng 2 tệp đổi như ghi chú 3.10.0 kể

- eval: E9
  run_id: r3-l16-1-20261219091153
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2026-12-19T09:11:53Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.9.0 (ed50752f) cài đúng tag

- eval: E10
  run_id: minted-release-3-10-0-E10-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-10-0/chay.sh
  verified_at: 2026-12-19T09:11:53Z
  output: |
    PASS: [VC8] mọi hạt giống có ô (ba chân, vũ trụ ≥ 13); 7 stub sống, mỗi stub đúng MỘT ô (không ghim chặng)

### Judgment (hội đồng đề xuất PASS — chờ người xác nhận ở Cổng Bằng chứng)

- eval: E8
  judged_by: judge-subagent (fresh context)
  verdict: PASS
  rationale: Ba lăng kính cùng PASS; ghi từng phiếu bên dưới.
  - domain-correctness: PASS — Ba mục con khớp hai hạt giống, README và LUAT mẫu, và nêu giới hạn đã khai (lane DB, va lane, chẩn đoán vẫn nhận lệnh chờ bằng chữ). Đoạn mở nói thẳng cửa sổ không có hồ sơ được ký, #153 và #154 đổi vật không kèm hồ sơ, #152 chỉ là tài liệu. Năm dòng số nói mẫu số rỗng và đánh dấu «đếm tay, chưa xác nhận». Lớp chép CI (hai tệp hop-thu, chỉ khi khai tin_hieu), 0/3 kho bật, «0 / 1» và S1 d-1 và d-3 đều khớp Notes và decisions. Hai chi tiết không có trong đầu vào: số 0 g 48 của #154 và câu «crm, onehub-quy-hang không nhận mốc này». Cả hai không mâu thuẫn với nguồn nào nên không tính là sai.
  - operational-feasibility: PASS — Ba mục con khớp hai hạt giống và README gói Điều phối, không rộng hơn. Giới hạn lane DB, va lane và «chẩn đoán vẫn nhận lệnh chờ bằng chữ» đều có trong mục CHANGELOG. Đoạn mở, năm dòng số (mẫu số rỗng, ô đếm tay), gạch lớp chép CI (hai tệp hop-thu, chỉ khi khai `tin_hieu`), giá của khoá mới, dòng «khoá đã phát hành», dòng hiệu chuẩn và căn cứ chọn số khớp contract Notes và các dòng S1 của decisions.jsonl.
  - spec-alignment: PASS — Sáu vế đều khớp nguồn trong danh sách đầu vào. Ba mục con khớp hai hạt giống, README và LUAT mẫu, và `kichBanSoat` gọi `duongDungCay` rồi `thuMucGoi` như CHANGELOG nói. Các giới hạn lane DB, va lane, `.env.local` và «chẩn đoán vẫn nhận lệnh chờ bằng chữ» đều có mặt. Đoạn mở, năm dòng số (mẫu số rỗng, đếm tay chưa xác nhận), hai tệp hop-thu chỉ khi khai `tin_hieu`, dòng khoá 0/3, dòng hiệu chuẩn 0/1 và các câu căn cứ khớp Notes và `decisions.jsonl`. Hai chi tiết không có trong đầu vào để đối chiếu là 0 g 48 của #154 và câu «crm và onehub-quy-hang không nhận»; cả hai không mâu thuẫn nguồn nào và không phải số bịa cho vòng không tồn tại.
  required_evidence:
    - (judge không nêu bằng-chứng-thiếu)
  human_override:  # chi nguoi ghi

### Bộ test đọc từ CI

Lượt CI 50469310443 trên df8bfe3ece325d178a8fc78c1c9e00ca8b07a704 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-50469310443-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-19T09:45:58.775Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 6/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 7/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7)
  run_id: ci-50469310443-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-19T09:45:58.775Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 6/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 7/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7)
  run_id: ci-50469310443-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-19T09:45:58.775Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 6/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 7/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7)
  run_id: ci-50469310443-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-19T09:45:58.775Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-50469310443-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-19T09:45:58.775Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-50469310443-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-19T09:45:58.775Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-50469310443-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-19T09:45:58.775Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-50469310443-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-19T09:45:58.775Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-50469310443-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-19T09:45:58.775Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-50469310443-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-19T09:45:58.775Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — mọi eval feature đều red trên baseline (có phân biệt)

Ghi chú trung thực: không eval nào có baseline đo được (cột baseline toàn n-a), nên dòng trên chỉ nói không có eval nào bị xếp green-trên-cả-hai; tính phân biệt của từng eval dựa vào chiều đỏ đã khai trong expected, không phải số đo A/B vòng này.

### Baseline khong do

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

none — mọi eval nhiều lần chạy đều đồng đều (không eval nào có runs > 1)

## Iterations

Round 1: lượt chấm 1 BLOCKED — hồ sơ lượt 1 ghi lại, hợp đồng về approved, E2c khai long_running 60. Returned to implementation.
Round 2: lượt chấm 2 BLOCKED — hồ sơ lượt 2, chữ CHANGELOG khớp LUAT mẫu, soát máy phụ, mảnh mjs khai long_running 60. Returned to implementation.
Round 3: toàn bộ eval máy và hội đồng E8 đạt trên commit df8bfe3ec; verdict PASS.
