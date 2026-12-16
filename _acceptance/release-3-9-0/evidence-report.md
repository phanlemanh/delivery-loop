---
schema_version: 2
feature_slug: release-3-9-0
verdict: REJECT
failed_evals: ["E2g"]
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: f167516c2c024c940bab0134841bff08ca3fafd4
human_signoff:
---

# Evidence Report: release-3-9-0

Vòng 1. Một eval hỏng: E2g (vùng 2 của suite plugins) đỏ ở ca P161 «strip-md giữ đường dẫn + ma trận toàn phần». Các eval còn lại xanh. E8 là mục judgment, hội đồng đề xuất PASS nhưng chờ người quyết ở Cổng 2.

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2a | AC-2 | test | PASS |
| E2b | AC-2 | test | PASS |
| E2c | AC-2 | test | PASS |
| E2d | AC-2 | test | PASS |
| E2e | AC-2 | test | PASS |
| E2f | AC-2 | test | PASS |
| E2g | AC-2 | test | FAIL |
| E2h | AC-2 | test | PASS |
| E2i | AC-2 | test | PASS |
| E2j | AC-2 | script | PASS |
| E3 | AC-3 | script | PASS |
| E4 | AC-4 | script | PASS |
| E5 | AC-5 | script | PASS |
| E6 | AC-6 | script | PASS |
| E7 | AC-7 | script | PASS |
| E8 | AC-8 | judgment | PASS (đề xuất của hội đồng, chờ người) |
| E9 | AC-9 | test | PASS |
| E10 | AC-10 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-release-3-9-0-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-16T08:13:25Z
  output: |
    Results: all plugin tests passed

- eval: E2a
  run_id: minted-release-3-9-0-E2a-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_bash
  verified_at: 2026-12-16T08:13:25Z
  output: |
    Results: 841 passed, 0 failed

- eval: E2b
  run_id: minted-release-3-9-0-E2b-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_1
  verified_at: 2026-12-16T08:13:25Z
  output: |
    Results: 50 passed, 0 failed

- eval: E2c
  run_id: minted-release-3-9-0-E2c-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_2
  verified_at: 2026-12-16T08:13:25Z
  output: |
    Results: 50 passed, 0 failed

- eval: E2d
  run_id: minted-release-3-9-0-E2d-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_3
  verified_at: 2026-12-16T08:13:25Z
  output: |
    Results: 50 passed, 0 failed

- eval: E2e
  run_id: minted-release-3-9-0-E2e-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.hooks
  verified_at: 2026-12-16T08:13:25Z
  output: |
    Results: 71 passed, 0 failed

- eval: E2f
  run_id: minted-release-3-9-0-E2f-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_1
  verified_at: 2026-12-16T08:13:25Z
  output: |
    Results: all plugin tests passed

- eval: E2g
  run_id: minted-release-3-9-0-E2g-r1
  exit_code: 1
  baseline: n-a
  verifier: config:executors.test.plugins_vung_2
  verified_at: 2026-12-16T08:13:25Z
  output: |
    FAIL: P161 strip-md giu duong dan + ma tran toan phan
    224.000 s  FAIL: P161 strip-md giu duong dan + ma tran toan phan
    Results: 1 failed

- eval: E2h
  run_id: minted-release-3-9-0-E2h-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-16T08:13:25Z
  output: |
    Results: all plugin tests passed

- eval: E2i
  run_id: minted-release-3-9-0-E2i-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.workflows
  verified_at: 2026-12-16T08:13:25Z
  output: |
    Results: all workflow tests passed

- eval: E2j
  run_id: minted-release-3-9-0-E2j-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.script.product_map
  verified_at: 2026-12-16T08:13:25Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.

- eval: E3
  run_id: minted-release-3-9-0-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-9-0/chay.sh
  verified_at: 2026-12-16T08:13:25Z
  output: |
    XANH: hai tập bằng nhau

- eval: E4
  run_id: minted-release-3-9-0-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-9-0/chay.sh
  verified_at: 2026-12-16T08:13:25Z
  output: |
    XANH: diagram-design không đổi, giữ số

- eval: E5
  run_id: minted-release-3-9-0-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-9-0/chay.sh
  verified_at: 2026-12-16T08:13:25Z
  output: |
    XANH: ba gói chỉ đổi dòng version

- eval: E6
  run_id: minted-release-3-9-0-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-9-0/chay.sh
  verified_at: 2026-12-16T08:13:25Z
  output: |
    XANH: đúng 3 tệp đổi như ghi chú 3.9.0 kể

- eval: E7
  run_id: minted-release-3-9-0-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-9-0/chay.sh
  verified_at: 2026-12-16T08:13:25Z
  output: |
    XANH: 33/33 hồ sơ của chiến dịch ghim lại còn mới ở HEAD

- eval: E9
  run_id: minted-release-3-9-0-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2026-12-16T08:13:25Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.8.0 (5c653064) cài đúng tag

- eval: E10
  run_id: minted-release-3-9-0-E10-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-9-0/chay.sh
  verified_at: 2026-12-16T08:13:25Z
  output: |
    PASS: [VC8] mọi hạt giống có ô (ba chân, vũ trụ ≥ 13); 7 stub sống, mỗi stub đúng MỘT ô (không ghim chặng)

### Judgment

Hội đồng đề xuất PASS cho E8, đủ ba lăng kính. Mục này không khai mã chạy máy nên không có run_id trong sổ chạy. Người quyết ở Cổng 2.

- eval: E8
  judged_by: judge panel (fresh context, 3 lăng kính)
  verdict: PASS
  rationale: Cả ba lăng kính đối chiếu mục «## 3.9.0» với các tệp nguồn và không thấy vế nào sai.
  panel_votes:
    - domain-correctness: PASS — Đối chiếu cả sáu vế với các tệp trong danh sách Input, không thấy vế nào sai. Bốn mục con khớp Notes hợp đồng và các dòng gate2, mọi Ngoài-N rơi đúng nhóm. Năm dòng số khớp so-lieu.md và do-dong-1.md từng ô; cộng lại 564 412 token, 21,0/60,4/18,6 %, 11 lượt, trung vị ký→gộp 16,5 phút đều đúng. Ô «ngoài thiết kế» ghi «chưa xác nhận», lớp chép CI (ba tệp, 38/41) khớp khối INIT-CI-COPY-LIST (41 mục), lối PENDING-JUDGMENT nói thẳng là đổi mặc định không có khoá tắt. Ba chỗ không kiểm chứng được từ tệp trong danh sách (mô tả thêm của `dev_server.login`, câu «sổ khoá ghi không có đánh đổi», «không đếm vào trần») không tính là sai.
    - operational-feasibility: PASS — Đối chiếu cả sáu vế với các tệp được liệt kê, không thấy câu nào sai. Bốn mục con khớp Notes hợp đồng và các dòng gate2. Đoạn mở nêu đúng #139–#144 và hạt giống `phat-lich-chet-co-nguoi-thay`. Bảng năm dòng, dòng «khoá đã phát hành», dòng hiệu chuẩn 0/1 và khối INIT-CI-COPY-LIST (41 tệp, 3 tệp đổi) khớp so-lieu.md, do-dong-1.md và acceptance-init.md.
    - spec-alignment: PASS — Đối chiếu mục «## 3.9.0» với đúng các tệp nguồn, cả sáu vế đều khớp: bốn mục con, đoạn mở nêu đúng bốn hồ sơ và sáu PR #139–#144, bảng năm dòng (564 412 token, 14 lượt gọi người, 2/11 lượt hạ tầng đốt), lớp chép CI ba tệp trên 41 mục, ba khoá cùng lối PENDING-JUDGMENT, dòng hiệu chuẩn 0/1 và câu kho nhận.
  human_override:  # chi nguoi ghi

## Known limits

## Ngoài hợp đồng

## Analyst

none — moi eval feature deu red tren baseline (co phan biet)

Lệnh fail không gắn eval: không có. Lệnh `bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'` thoát khác 0, đã gắn vào eval E2g (ca P161 đỏ).

### Baseline khong do

- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh bash: baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh mjs:1/3: baseline vuot tran 117 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh mjs:2/3: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/scripts/run-tests.sh --manh mjs:3/3: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/hooks/run-tests.sh: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/workflows/run-tests.sh: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- node plugins/acceptance-gate/scripts/product-map.mjs --root . --check: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash _acceptance/release-3-9-0/chay.sh cua-so: bo qua baseline: tep _acceptance/release-3-9-0/chay.sh co o cay dang kiem nhung chua co o merge-base 8d01ec6b05676c50825c0cb18a0fda4348eedce2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-9-0/chay.sh dd-giu: bo qua baseline: tep _acceptance/release-3-9-0/chay.sh co o cay dang kiem nhung chua co o merge-base 8d01ec6b05676c50825c0cb18a0fda4348eedce2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-9-0/chay.sh goi-doi: bo qua baseline: tep _acceptance/release-3-9-0/chay.sh co o cay dang kiem nhung chua co o merge-base 8d01ec6b05676c50825c0cb18a0fda4348eedce2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-9-0/chay.sh lop-chep: bo qua baseline: tep _acceptance/release-3-9-0/chay.sh co o cay dang kiem nhung chua co o merge-base 8d01ec6b05676c50825c0cb18a0fda4348eedce2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-9-0/chay.sh ghim-lai: bo qua baseline: tep _acceptance/release-3-9-0/chay.sh co o cay dang kiem nhung chua co o merge-base 8d01ec6b05676c50825c0cb18a0fda4348eedce2 — eval moi, chay tren code cu khong phan biet gi
- node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash _acceptance/release-3-9-0/chay.sh vc8: bo qua baseline: tep _acceptance/release-3-9-0/chay.sh co o cay dang kiem nhung chua co o merge-base 8d01ec6b05676c50825c0cb18a0fda4348eedce2 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: E2g failed — ca P161 «strip-md giu duong dan + ma tran toan phan» của vùng 2 suite plugins đỏ (224 giây). Returned to implementation.
