---
schema_version: 2
feature_slug: release-3-11-0
verdict: PENDING-JUDGMENT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 4f91edc9227568a559765e95b0e68ad32b9f6e77
human_signoff:
---

# Evidence Report: release-3-11-0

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
| E8 | AC-8 | judgment | UNCERTAIN |
| E9 | AC-9 | test | PASS |
| E10 | AC-10 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-release-3-11-0-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-22T03:37:43Z
  output: |
    Results: all plugin tests passed

- eval: E2a
  run_id: minted-release-3-11-0-E2a-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_bash
  verified_at: 2026-12-22T03:37:43Z
  output: |
    Results: 841 passed, 0 failed

- eval: E2b
  run_id: minted-release-3-11-0-E2b-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_1
  verified_at: 2026-12-22T03:37:43Z
  output: |
    Results: 51 passed, 0 failed

- eval: E2c
  run_id: minted-release-3-11-0-E2c-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_2
  verified_at: 2026-12-22T03:37:43Z
  output: |
    Results: 51 passed, 0 failed

- eval: E2d
  run_id: minted-release-3-11-0-E2d-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_3
  verified_at: 2026-12-22T03:37:43Z
  output: |
    Results: 50 passed, 0 failed

- eval: E2e
  run_id: minted-release-3-11-0-E2e-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.hooks
  verified_at: 2026-12-22T03:37:43Z
  output: |
    Results: 71 passed, 0 failed

- eval: E2f
  run_id: minted-release-3-11-0-E2f-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_1
  verified_at: 2026-12-22T03:37:43Z
  output: |
    Results: all plugin tests passed

- eval: E2g
  run_id: minted-release-3-11-0-E2g-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_2
  verified_at: 2026-12-22T03:37:43Z
  output: |
    Results: all plugin tests passed

- eval: E2h
  run_id: minted-release-3-11-0-E2h-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-22T03:37:43Z
  output: |
    Results: all plugin tests passed

- eval: E2i
  run_id: minted-release-3-11-0-E2i-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.workflows
  verified_at: 2026-12-22T03:37:43Z
  output: |
    Results: all workflow tests passed

- eval: E2j
  run_id: minted-release-3-11-0-E2j-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.script.product_map
  verified_at: 2026-12-22T03:37:43Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.

- eval: E2k
  run_id: minted-release-3-11-0-E2k-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.dieu_phoi
  verified_at: 2026-12-22T03:37:43Z
  output: |
    # pass 1105|# fail 0|# skipped 0|# todo 0
    (dòng tổng kết đọc từ nhật ký lệnh chạy nền .acceptance-runs/release-3-11-0/s4-lenh-dai/r1-l11-1-20261222033743.log)

- eval: E3
  run_id: minted-release-3-11-0-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-11-0/chay.sh
  verified_at: 2026-12-22T03:37:43Z
  output: |
    XANH: hai tập bằng nhau

- eval: E4
  run_id: minted-release-3-11-0-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-11-0/chay.sh
  verified_at: 2026-12-22T03:37:43Z
  output: |
    XANH: diagram-design không đổi, giữ số

- eval: E5
  run_id: minted-release-3-11-0-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-11-0/chay.sh
  verified_at: 2026-12-22T03:37:43Z
  output: |
    XANH: hai gói chỉ đổi dòng version

- eval: E6
  run_id: minted-release-3-11-0-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-11-0/chay.sh
  verified_at: 2026-12-22T03:37:43Z
  output: |
    XANH: đúng 4 tệp đổi như ghi chú 3.11.0 kể

- eval: E8
  judged_by: judge-subagent panel (fresh context) — đề xuất của hội đồng là không đạt (2 trên 3 lăng kính)
  verdict: UNCERTAIN
  rationale: |
    Đề xuất của hội đồng: FAIL. Người quyết ở Cổng Bằng chứng. Ba phiếu chép nguyên văn:
    - domain-correctness: PASS — Cả sáu vế khớp nguồn: năm khoá và giá trị đúng MAC_DINH, bốn bước nâng khớp Notes, bảng năm dòng số, dòng khoá và hiệu chuẩn khớp Notes và do-dong-1.md, tám Known limits đều được nêu, đoạn bỏ ghim lại không trái hai dòng gate1. Có bốn chỗ lỏng chữ, tôi không coi là vi phạm: điều 1 bỏ ngoại lệ «trừ khi giám sát bảo» cho eval long_running; câu «Kho đã khai đủ năm khoá thấy thêm lượt chấm cùng lượt» chỉ đúng khi khoá ấy không khai tắt; Ngoài-4 lược «tệp thử mới»; «để có thẻ sớm» là lý do mà hai dòng gate1 không ghi.
    - operational-feasibility: FAIL — Vế (i) sai hai câu. Mục #161 viết «eval `long_running` không chạy thử», trong khi điều 1 của LUAT-LUOT-CHAM là «không chạy thử trừ khi giám sát bảo»; mục #165 viết «Kho đã khai đủ năm khoá thấy thêm lượt chấm cùng lượt khi vật không đổi», rộng hơn nguồn vì kho khai `cung_luot_khi_vat_khong_doi: false` thì không có lượt ấy (AC-6d, và đoạn mở «giữ đúng giá trị kho khai»). Các vế (ii)–(v) khớp; ở (vi) chỉ lưu ý thêm rằng lý do «để có thẻ sớm» không có trong hai dòng gate1.
    - spec-alignment: FAIL — Vế (i) sai ở mục con #161. Câu «Đợt đang chạy: chép mục «Lượt chấm của dãy» của LUAT mẫu vào LUAT của đợt» trái hợp đồng `luat-mau-luot-cham-cua-day` («Bản luật của đợt đang chạy … giữ nguyên; chỉ đợt mở sau mốc nhận khuôn mới»; Notes: «đợt đang chạy giữ bản luật cũ»). Câu «eval `long_running` không chạy thử» bỏ mất ngoại lệ «trừ khi giám sát bảo» của khối LUAT-LUOT-CHAM; các vế (ii)–(v) khớp nguồn, vế (vi) không thấy chỗ sai đáng kể.
  required_evidence:
    - "CHANGELOG.md, mục «## 3.11.0», mục con #161, điều (1): câu về `long_running` giữ ngoại lệ «trừ khi giám sát bảo» đúng như điều 1 khối LUAT-LUOT-CHAM của plugins/dispatch/scripts/mau/LUAT.md."
    - "CHANGELOG.md, mục con #165, dòng «Ai bị ảnh hưởng»: câu về kho đã khai khoá được giới hạn đúng, ví dụ chỉ kho không khai tắt `cung_luot_khi_vat_khong_doi` mới thấy lượt chấm cùng lượt (đối chiếu AC-6(d) của _acceptance/luot-cham-chi-sinh-khi-vat-doi/contract.md và plugins/acceptance-gate/lib/khoa-mac-dinh.cjs)."
    - "CHANGELOG.md, mục «## 3.11.0», mục con #161, dòng «Làm gì khi update»: sửa thành đúng hợp đồng (đợt đang chạy giữ bản luật cũ, chỉ đợt mở sau mốc nhận khuôn mới). Cách khác: một dòng trong _acceptance/release-3-11-0/decisions.jsonl ghi chủ kho cho phép khuyên đợt đang chạy chép khuôn mới, trái Out of scope của hợp đồng luat-mau-luot-cham-cua-day."
    - "CHANGELOG.md, cùng mục con, dòng «Đổi gì», điều (1): thêm ngoại lệ «eval long_running không chạy thử trừ khi giám sát bảo», đúng như khối LUAT-LUOT-CHAM ở plugins/dispatch/scripts/mau/LUAT.md (dòng 119-120)."
    - "Nên sửa cùng lượt, không phải căn cứ chính: CHANGELOG.md mục con #165, «Ai bị ảnh hưởng», câu «Kho đã khai đủ năm khoá thấy thêm lượt chấm cùng lượt». Nếu kho khai cung_luot_khi_vat_khong_doi: false thì không có lượt ấy (khoa-mac-dinh.cjs: giá trị kho khai thắng), nên viết rõ là kho đã khai bốn khoá cũ và chưa khai khoá cung_luot."
  human_override:  # chi nguoi ghi

- eval: E9
  run_id: r1-l16-1-20261222033743
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2026-12-22T03:37:43Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — HEAD (4f91edc9) cài đúng tag
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.10.0 (526cad2b) cài đúng tag
    (hai dòng đọc từ nhật ký lệnh chạy nền .acceptance-runs/release-3-11-0/s4-lenh-dai/r1-l16-1-20261222033743.log)

- eval: E10
  run_id: minted-release-3-11-0-E10-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-11-0/chay.sh
  verified_at: 2026-12-22T03:37:43Z
  output: |
    PASS: [VC8] mọi hạt giống có ô (ba chân, vũ trụ ≥ 13); 7 stub sống, mỗi stub đúng MỘT ô (không ghim chặng)

## Known limits

## Ngoài hợp đồng

## Analyst

none — moi eval feature deu red tren baseline (co phan biet)

Ghi chú trung thực: không eval nào có baseline đo được (cột baseline toàn n-a), nên dòng trên chỉ nói không có eval nào bị xếp xanh ở cả hai phía. Vòng này KHÔNG có số đo A/B nào chứng minh tính phân biệt; phần đó dựa vào chiều đỏ đã khai trong `expected` của từng eval.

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

Round 1: mọi eval máy đạt trên commit 4f91edc92; hội đồng E8 đề xuất không đạt (2 trên 3 lăng kính, vế (i) của AC-8) — chờ người quyết, verdict PENDING-JUDGMENT. `verified_at` ở các khối là giờ gọi lượt chấm.
