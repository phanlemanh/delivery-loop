---
schema_version: 2
feature_slug: anh-ui-check-tren-the-ky
verdict: REJECT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 1b38a2ca84de5b3480bb349fc5f5b4002a9db232
human_signoff:
---

# Evidence Report: anh-ui-check-tren-the-ky

Lượt chấm 2. Cả tám eval của hợp đồng đều xanh (E1–E7 chạy lại ở lượt này, E8 mang từ lượt 1). Phán quyết REJECT đến từ bốn lệnh suite hồi quy chạy ra kết quả đỏ mà không gắn eval nào: ba lát mjs (1/3, 2/3, 3/3) và vùng 3 của bộ plugin. Chi tiết ở mục «Lệnh suite (hồi quy)» bên dưới.

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2 | AC-2 | test | PASS |
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E5 | AC-5 | test | PASS |
| E6 | AC-6 | test | PASS |
| E7 | AC-7 | test | PASS |
| E8 | AC-8 | ui-check | PASS (mang từ vòng 1) |

## Evidence

- eval: E1
  run_id: minted-anh-ui-check-tren-the-ky-E1-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T15:21:27Z
  output: |
    PASS: [LNT11] bản chép riêng của trang: E10 8/8 + E12 1/1 ảnh nhúng, bytes == tệp data-tep, data-tep == khungAnh; chú thích Bước i/8 == data-tep; không trình chiếu; Bằng chứng mở sẵn

- eval: E2
  run_id: minted-anh-ui-check-tren-the-ky-E2-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T15:21:27Z
  output: |
    PASS: [LNT11] bản chép riêng của trang: E10 8/8 + E12 1/1 ảnh nhúng, bytes == tệp data-tep, data-tep == khungAnh; chú thích Bước i/8 == data-tep; không trình chiếu; Bằng chứng mở sẵn

- eval: E3
  run_id: minted-anh-ui-check-tren-the-ky-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T15:21:27Z
  output: |
    PASS: [LNT12] E11 theo bước 1,2,9,10 trên trang và thẻ; thẻ đúng một dòng Khung ảnh == khungAnh cho E10, E11; dòng đạt cũ giữ chữ; hồ sơ không khung 0 dòng

- eval: E4
  run_id: minted-anh-ui-check-tren-the-ky-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T15:21:27Z
  output: |
    PASS: [LNT12] E11 theo bước 1,2,9,10 trên trang và thẻ; thẻ đúng một dòng Khung ảnh == khungAnh cho E10, E11; dòng đạt cũ giữ chữ; hồ sơ không khung 0 dòng

- eval: E5
  run_id: minted-anh-ui-check-tren-the-ky-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T15:21:27Z
  output: |
    PASS: [LNT13] 7 fixture không khung giống từng byte bản cb0306df (thẻ · --extract · trang); 2 hồ sơ có khung: --extract giống, thẻ gỡ đúng một dòng khung thì giống

- eval: E6
  run_id: minted-anh-ui-check-tren-the-ky-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T15:21:27Z
  output: |
    PASS: [LNT9] bản sao lành 0 lật; ba nhát tiêm (thẻ chuỗi · bỏ kiểm tệp · trang safeShot) đều lật đúng hàng khong-tep

- eval: E7
  run_id: minted-anh-ui-check-tren-the-ky-E7-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T15:21:27Z
  output: |
    PASS: [LNT14] bản sao chưa tiêm xanh; chín nhát tiêm (a)…(i) đỏ, mỗi nhát đúng thông điệp ghim

- eval: E8
  run_id: minted-anh-ui-check-tren-the-ky-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: ui-check
  verified_at: 2026-11-30T12:53:57Z
  carried_from_round: 1
  # carry-forward từ round 1 — delta không chạm paths của eval
  screenshot: evidence/E8-step1.png
  observed: |
    E8-step1.png: trang "Hồ sơ mẫu tám khung", lưới thẻ tóm tắt, 9 mục gập; mục «Bằng chứng» mở sẵn (mũi tên xuống), có PASS, Verified by subagent, Human signoff CHƯA ký, bảng Các eval; 8 mục khác gập. E8-step2.png: khối E10 (AC-1, run_id mau-E10-001, verifier ui-check) hiện lưới ảnh 2 cột, thấy 6 khung với chú thích «Bước 1/8 · evidence/E10-step1.png» … «Bước 6/8 · evidence/E10-step6.png» đúng thứ tự; mỗi ảnh vẽ số vạch trắng bằng số bước (1 đến 6 vạch), màu nền khác nhau, không ảnh vỡ. E8-step3.png: khối E11 (AC-2) bốn khung: Bước 1/4 E11-step1.png (1 vạch), 2/4 E11-step2.png (2 vạch), 3/4 E11-step9.png (9 vạch), 4/4 E11-step10.png (10 vạch) — thứ tự bước 1, 2, 9, 10 đúng Expected. Khớp Expected.
  network_observed: no-app-traffic

### Lệnh suite (hồi quy)

Bốn lệnh dưới đây (mjs 1/3, mjs 2/3, mjs 3/3, vùng 3 của bộ plugin) kết thúc đỏ và không gắn eval nào của hợp đồng; chúng là lý do của phán quyết REJECT. Điểm đỏ từng lệnh: mjs 1/3 — ca DV4a «recheck mới trên mọi evidence-report thật của repo»; mjs 2/3 — tệp lan-status-not-run.test.mjs; mjs 3/3 — ca HK-AC7-dot-bien (mutant L05: «lượt bản base hoá đỏ trên hồ sơ ĐÃ KÝ: anh-ui-check-tren-the-ky»); vùng 3 — ca P179 [MBC] E6 ledger known-limits.

- cmd: bash tests/scripts/run-tests.sh --manh bash
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_scripts_run_tests_sh_manh_bas-r2
  exit_code: 0
  verified_at: 2026-11-30T15:21:27Z
  output: Results: 841 passed, 0 failed

- cmd: bash tests/scripts/run-tests.sh --manh mjs:1/3
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__c1a79c-r2
  exit_code: 1
  verified_at: 2026-11-30T15:21:27Z
  output: Results: 46 passed, 2 failed

- cmd: bash tests/scripts/run-tests.sh --manh mjs:2/3
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__376d1c-r2
  exit_code: 1
  verified_at: 2026-11-30T15:21:27Z
  output: Results: 47 passed, 1 failed

- cmd: bash tests/scripts/run-tests.sh --manh mjs:3/3
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__b44527-r2
  exit_code: 1
  verified_at: 2026-11-30T15:21:27Z
  output: Results: 47 passed, 1 failed

- cmd: bash tests/hooks/run-tests.sh
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_hooks_run_tests_sh-r2
  exit_code: 0
  verified_at: 2026-11-30T15:21:27Z
  output: Results: 71 passed, 0 failed

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__d30305-r2
  exit_code: 0
  verified_at: 2026-11-30T15:21:27Z
  output: Results: all plugin tests passed

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__838f95-r2
  exit_code: 0
  verified_at: 2026-11-30T15:21:27Z
  output: Results: all plugin tests passed

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__513534-r2
  exit_code: 1
  verified_at: 2026-11-30T15:21:27Z
  output: Results: 1 failed (ca P179)

- cmd: bash tests/workflows/run-tests.sh
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_workflows_run_tests_sh-r2
  exit_code: 0
  verified_at: 2026-11-30T15:21:27Z
  output: Results: all workflow tests passed

- cmd: node plugins/acceptance-gate/scripts/product-map.mjs --root . --check
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-node_plugins_acceptance_gate_scripts_pro-r2
  exit_code: 0
  verified_at: 2026-11-30T15:21:27Z
  output: LO-TRINH.html khớp tệp ý định và hồ sơ.

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r2
  exit_code: 0
  verified_at: 2026-11-30T15:21:27Z
  output: BỎ QUA: KB — không phải lượt cắt mốc (số 3.3.0 = gốc vòng)

## Known limits

## Ngoài hợp đồng

## Analyst

carried tu round 1 — baseline khong do lai round nay. Mọi eval ghi baseline n-a vì round này không đo lại. Không có eval nào bị liệt kê là không-phân-biệt.

## Variance

none — mọi eval chạy một lần, xác định, không có pass_rate hỗn hợp.

## Iterations

Round 1: PASS, một phát hiện trong hợp đồng (AC-6) — sửa ở commit 1b38a2ca (LNT7 so tập data-tep mỗi eval với khungAnh).
Round 2: tám eval của hợp đồng xanh (E8 mang từ round 1); bốn lệnh suite hồi quy đỏ (mjs 1/3, 2/3, 3/3 và vùng 3), không gắn eval nào — verdict REJECT, trở lại để người xem các điểm đỏ suite.
