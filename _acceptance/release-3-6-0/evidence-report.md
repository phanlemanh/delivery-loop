---
schema_version: 2
feature_slug: release-3-6-0
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: adedaf19fae30b5539469d601a0ab8e6869b5049
human_signoff: Phan Le Manh 2026-12-06 — ký lượt chấm 2; Ngoài-1, Ngoài-2, Ngoài-3, Ngoài-5 ghi Known limits; Ngoài-4 chấp nhận không sửa; cắt/hoãn đồng ý cắt; Treo phê hết; gộp khi CI xanh
ci_run: 47542584798 adedaf19fae30b5539469d601a0ab8e6869b5049
---

# Evidence Report: release-3-6-0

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
| E3 | AC-3 | script | PASS |
| E4 | AC-4 | script | PASS |
| E5 | AC-5 | script | PASS |
| E6 | AC-6 | script | PASS |
| E7 | AC-7 | script | PASS |
| E8 | AC-8 | judgment | PASS |
| E9 | AC-9 | test | PASS |
| E10 | AC-10 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-release-3-6-0-E1-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-05T16:32:10Z
  output: |
    Results: all plugin tests passed

- eval: E2a
  run_id: minted-release-3-6-0-E2a-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_bash
  verified_at: 2026-12-05T16:32:10Z
  output: |
    Results: 841 passed, 0 failed

- eval: E2b
  run_id: minted-release-3-6-0-E2b-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_1
  verified_at: 2026-12-05T16:32:10Z
  output: |
    Results: 49 passed, 0 failed

- eval: E2c
  run_id: minted-release-3-6-0-E2c-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_2
  verified_at: 2026-12-05T16:32:10Z
  output: |
    Results: 49 passed, 0 failed

- eval: E2d
  run_id: minted-release-3-6-0-E2d-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_3
  verified_at: 2026-12-05T16:32:10Z
  output: |
    Results: 49 passed, 0 failed

- eval: E2e
  run_id: minted-release-3-6-0-E2e-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.hooks
  verified_at: 2026-12-05T16:32:10Z
  output: |
    Results: 71 passed, 0 failed

- eval: E2f
  run_id: minted-release-3-6-0-E2f-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_1
  verified_at: 2026-12-05T16:32:10Z
  output: |
    Results: all plugin tests passed

- eval: E2g
  run_id: minted-release-3-6-0-E2g-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_2
  verified_at: 2026-12-05T16:32:10Z
  output: |
    Results: all plugin tests passed

- eval: E2h
  run_id: minted-release-3-6-0-E2h-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-05T16:32:10Z
  output: |
    Results: all plugin tests passed

- eval: E2i
  run_id: minted-release-3-6-0-E2i-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.workflows
  verified_at: 2026-12-05T16:32:10Z
  output: |
    Results: all workflow tests passed

- eval: E2j
  run_id: minted-release-3-6-0-E2j-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.script.product_map
  verified_at: 2026-12-05T16:32:10Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.

- eval: E3
  run_id: minted-release-3-6-0-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-6-0/chay.sh
  verified_at: 2026-12-05T16:32:10Z
  output: |
    XANH: hai tập bằng nhau

- eval: E4
  run_id: minted-release-3-6-0-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-6-0/chay.sh
  verified_at: 2026-12-05T16:32:10Z
  output: |
    XANH: diagram-design không đổi, giữ số

- eval: E5
  run_id: minted-release-3-6-0-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-6-0/chay.sh
  verified_at: 2026-12-05T16:32:10Z
  output: |
    XANH: ba gói chỉ đổi dòng version

- eval: E6
  run_id: minted-release-3-6-0-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-6-0/chay.sh
  verified_at: 2026-12-05T16:32:10Z
  output: |
    XANH: đúng 3 tệp đổi như ghi chú 3.6.0 kể

- eval: E7
  run_id: minted-release-3-6-0-E7-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-6-0/chay.sh
  verified_at: 2026-12-05T16:32:10Z
  output: |
    XANH: 15/15 hồ sơ của chiến dịch ghim lại còn mới ở HEAD

- eval: E8
  judged_by: judge-subagent (fresh context)
  verdict: PASS
  rationale: Ba thấu kính domain-correctness, operational-feasibility và spec-alignment đều cho PASS; cả năm vế của mục con khớp nguồn trong danh sách Input.
  human_override:  # chi nguoi ghi

- eval: E9
  run_id: minted-release-3-6-0-E9-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2026-12-05T16:32:10Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.5.0 (1d35cf2b) cài đúng tag

- eval: E10
  run_id: minted-release-3-6-0-E10-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-6-0/chay.sh
  verified_at: 2026-12-05T16:32:10Z
  output: |
    PASS: [VC8] mọi hạt giống có ô (ba chân, vũ trụ ≥ 13); 7 stub sống, mỗi stub đúng MỘT ô (không ghim chặng)

### Hội đồng judge — E8 (đề xuất PASS)

- domain-correctness: PASS — Cả năm vế khớp nguồn. Câu gốc, gạch «Vật:» và trích Ngoài-1 đúng chữ opportunity.md, contract.md và sổ quyết định của bo-test-doc-tu-ci; số giới hạn «9 mục — 8 ghi Known limits, 1 mở hợp đồng mới» khớp Notes và các dòng gate2; hai hồ sơ PR #85 được nói đúng là đổi trạng thái, không mang vật mới. Năm dòng số khớp so-lieu.md và do-dong-1.md, nửa làm-xong→ký ghi rõ «máy không đo được, đếm tay 1 g 37». Ba tệp đổi, 41 tệp và 38 tệp không đổi khớp lop-chep-diff.md. Đủ khoá bật theo lựa chọn, cái giá khi bật và Ngoài-1. Dòng 0/3, 0/1 và câu kho nhận khớp so-lieu.md và dòng gate1.
- operational-feasibility: PASS — Cả năm vế khớp nguồn trong danh sách Input. Mục con TC10 khớp opportunity.md, contract và gate2 (9 mục giới hạn: 8 ghi Known limits, 1 mở hợp đồng mới là Ngoài-4). Bảng năm dòng khớp so-lieu.md và do-dong-1.md, các ô rỗng hoặc chưa xác nhận được nói rõ, các tổng và phần trăm cộng lại đúng. Gạch lớp chép CI (3 tệp, 41 tệp, chép cả ba cùng lượt), phần «kho tiêu thụ làm gì khi nhận», dòng khoá đã phát hành 0/3, dòng hiệu chuẩn 0/1 và câu kho nhận đều khớp nguồn.
- spec-alignment: PASS — Cả năm vế khớp nguồn trong danh sách Input. Câu neo AN1, gạch «Vật:» và câu Ngoài-1 trích đúng chữ của bo-test-doc-tu-ci. Số 9 mục khớp Notes và gate2 (8 Known limits, Ngoài-4 mở hợp đồng mới); hai hồ sơ PR #85 chỉ đổi trạng thái. Bảng năm dòng, Lớp chép CI (41 tệp, ba tệp đổi, 38 tệp giữ), phần «làm gì khi nhận», dòng 0/3, dòng hiệu chuẩn 0/1 và câu kho nhận đều khớp so-lieu.md, do-dong-1.md, lop-chep-diff.md, acceptance-init.md và gate1.

Ghi chú: E8 giữ `human_override` trống cho người quyết ở Cổng Bằng chứng.

### Bộ test đọc từ CI

Lượt CI 47542584798 trên adedaf19fae30b5539469d601a0ab8e6869b5049 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-47542584798-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-05T16:59:10.167Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 6/7, tests · scripts mjs 2/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 1/7)
  run_id: ci-47542584798-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-05T16:59:10.167Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 6/7, tests · scripts mjs 2/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 1/7)
  run_id: ci-47542584798-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-05T16:59:10.167Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 6/7, tests · scripts mjs 2/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 7/7, tests · scripts mjs 3/7, tests · scripts mjs 1/7)
  run_id: ci-47542584798-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-05T16:59:10.167Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-47542584798-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-05T16:59:10.167Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-47542584798-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-05T16:59:10.167Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-47542584798-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-05T16:59:10.167Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-47542584798-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-05T16:59:10.167Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-47542584798-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-05T16:59:10.167Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-47542584798-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-05T16:59:10.167Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — không eval nào đo được trên baseline (mọi trường baseline là n-a), nên chưa có eval nào được chứng minh là không-phân-biệt; các eval feature mới (E3–E7, E10) chạy trên tệp chưa có ở merge-base nên baseline bị bỏ qua có chủ ý.

### Baseline khong do

- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh bash: baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh mjs:1/3: baseline vuot tran 116 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh mjs:2/3: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/scripts/run-tests.sh --manh mjs:3/3: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/hooks/run-tests.sh: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/workflows/run-tests.sh: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- node plugins/acceptance-gate/scripts/product-map.mjs --root . --check: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash _acceptance/release-3-6-0/chay.sh cua-so: bo qua baseline: tep _acceptance/release-3-6-0/chay.sh co o cay dang kiem nhung chua co o merge-base 3097187a2cdb01aade61973d73554891670b710f — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-6-0/chay.sh dd-giu: bo qua baseline: tep _acceptance/release-3-6-0/chay.sh co o cay dang kiem nhung chua co o merge-base 3097187a2cdb01aade61973d73554891670b710f — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-6-0/chay.sh goi-doi: bo qua baseline: tep _acceptance/release-3-6-0/chay.sh co o cay dang kiem nhung chua co o merge-base 3097187a2cdb01aade61973d73554891670b710f — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-6-0/chay.sh lop-chep: bo qua baseline: tep _acceptance/release-3-6-0/chay.sh co o cay dang kiem nhung chua co o merge-base 3097187a2cdb01aade61973d73554891670b710f — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-6-0/chay.sh ghim-lai: bo qua baseline: tep _acceptance/release-3-6-0/chay.sh co o cay dang kiem nhung chua co o merge-base 3097187a2cdb01aade61973d73554891670b710f — eval moi, chay tren code cu khong phan biet gi
- node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash _acceptance/release-3-6-0/chay.sh vc8: bo qua baseline: tep _acceptance/release-3-6-0/chay.sh co o cay dang kiem nhung chua co o merge-base 3097187a2cdb01aade61973d73554891670b710f — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: lượt chấm 1 bị REJECT (theo commit adedaf19f) — đã ghi hồ sơ lượt, bổ sung bằng chứng E8, hạt giống P161. Returned to implementation.
Round 2: mọi eval máy xanh, E8 hội đồng ba thấu kính đều PASS — PASS.
