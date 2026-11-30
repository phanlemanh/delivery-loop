---
schema_version: 2
feature_slug: anh-ui-check-tren-the-ky
verdict: PASS
failed_evals: []
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 38cd5ec8b426320cc78241450cf0a2906d24eb5e
human_signoff:
---

# Evidence Report: anh-ui-check-tren-the-ky

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2 | AC-2 | test | PASS |
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E5 | AC-5 | test | PASS |
| E6 | AC-6 | test | PASS |
| E7 | AC-7 | test | PASS |
| E8 | AC-8 | ui-check | PASS |

## Evidence

- eval: E1
  run_id: minted-anh-ui-check-tren-the-ky-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T12:53:57Z
  output: |
    PASS: [LNT11] bản chép riêng của trang: E10 8/8 + E12 1/1 ảnh nhúng, bytes == tệp data-tep, data-tep == khungAnh; chú thích Bước i/8 == data-tep; không trình chiếu; Bằng chứng mở sẵn

- eval: E2
  run_id: minted-anh-ui-check-tren-the-ky-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T12:53:57Z
  output: |
    PASS: [LNT11] bản chép riêng của trang: E10 8/8 + E12 1/1 ảnh nhúng, bytes == tệp data-tep, data-tep == khungAnh; chú thích Bước i/8 == data-tep; không trình chiếu; Bằng chứng mở sẵn

- eval: E3
  run_id: minted-anh-ui-check-tren-the-ky-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T12:53:57Z
  output: |
    PASS: [LNT12] E11 theo bước 1,2,9,10 trên trang và thẻ; thẻ đúng một dòng Khung ảnh == khungAnh cho E10, E11; dòng đạt cũ giữ chữ; hồ sơ không khung 0 dòng

- eval: E4
  run_id: minted-anh-ui-check-tren-the-ky-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T12:53:57Z
  output: |
    PASS: [LNT12] E11 theo bước 1,2,9,10 trên trang và thẻ; thẻ đúng một dòng Khung ảnh == khungAnh cho E10, E11; dòng đạt cũ giữ chữ; hồ sơ không khung 0 dòng

- eval: E5
  run_id: minted-anh-ui-check-tren-the-ky-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T12:53:57Z
  output: |
    PASS: [LNT13] 7 fixture không khung giống từng byte bản cb0306df (thẻ · --extract · trang); 2 hồ sơ có khung: --extract giống, thẻ gỡ đúng một dòng khung thì giống

- eval: E6
  run_id: minted-anh-ui-check-tren-the-ky-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T12:53:57Z
  output: |
    PASS: [LNT9] bản sao lành 0 lật; ba nhát tiêm (thẻ chuỗi · bỏ kiểm tệp · trang safeShot) đều lật đúng hàng khong-tep

- eval: E7
  run_id: minted-anh-ui-check-tren-the-ky-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T12:53:57Z
  output: |
    PASS: [LNT14] bản sao chưa tiêm xanh; chín nhát tiêm (a)…(i) đỏ, mỗi nhát đúng thông điệp ghim

- eval: E8
  run_id: minted-anh-ui-check-tren-the-ky-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.ui-check
  verified_at: 2026-11-30T12:53:57Z
  screenshot: evidence/E8-step1.png
  observed: |
    E8-step1.png: trang "Hồ sơ mẫu tám khung", lưới thẻ tóm tắt, 9 mục gập; mục «Bằng chứng» mở sẵn (mũi tên xuống), có PASS, Verified by subagent, Human signoff CHƯA ký, bảng Các eval; 8 mục khác gập. E8-step2.png: khối E10 (AC-1, run_id mau-E10-001, verifier ui-check) hiện lưới ảnh 2 cột, thấy 6 khung với chú thích «Bước 1/8 · evidence/E10-step1.png» … «Bước 6/8 · evidence/E10-step6.png» đúng thứ tự; mỗi ảnh vẽ số vạch trắng bằng số bước (1 đến 6 vạch), màu nền khác nhau, không ảnh vỡ. E8-step3.png: khối E11 (AC-2) bốn khung: Bước 1/4 E11-step1.png (1 vạch), 2/4 E11-step2.png (2 vạch), 3/4 E11-step9.png (9 vạch), 4/4 E11-step10.png (10 vạch) — thứ tự bước 1, 2, 9, 10 đúng Expected. Khớp Expected.
  network_observed: no-app-traffic

### Lệnh suite (hồi quy)

- cmd: bash tests/scripts/run-tests.sh --manh bash
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_scripts_run_tests_sh_manh_bas-r1
  exit_code: 0
  verified_at: 2026-11-30T12:53:57Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:1/3
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__c1a79c-r1
  exit_code: 0
  verified_at: 2026-11-30T12:53:57Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:2/3
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__376d1c-r1
  exit_code: 0
  verified_at: 2026-11-30T12:53:57Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:3/3
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__b44527-r1
  exit_code: 0
  verified_at: 2026-11-30T12:53:57Z

- cmd: bash tests/hooks/run-tests.sh
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_hooks_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-11-30T12:53:57Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__d30305-r1
  exit_code: 0
  verified_at: 2026-11-30T12:53:57Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__838f95-r1
  exit_code: 0
  verified_at: 2026-11-30T12:53:57Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__513534-r1
  exit_code: 0
  verified_at: 2026-11-30T12:53:57Z

- cmd: bash tests/workflows/run-tests.sh
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_workflows_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-11-30T12:53:57Z

- cmd: node plugins/acceptance-gate/scripts/product-map.mjs --root . --check
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-node_plugins_acceptance_gate_scripts_pro-r1
  exit_code: 0
  verified_at: 2026-11-30T12:53:57Z

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-11-30T12:53:57Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — moi eval feature deu red tren baseline (co phan biet)

Baseline khong do
- bash _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh LNT11: bo qua baseline: tep _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cb0306df27042f8feb205fff092c049a58a497ec — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh LNT12: bo qua baseline: tep _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cb0306df27042f8feb205fff092c049a58a497ec — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh LNT13: bo qua baseline: tep _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cb0306df27042f8feb205fff092c049a58a497ec — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh LNT7,LNT9: bo qua baseline: tep _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cb0306df27042f8feb205fff092c049a58a497ec — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh LNT14: bo qua baseline: tep _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cb0306df27042f8feb205fff092c049a58a497ec — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: E1–E8 đạt, không eval nào hỏng; không cần quay lại bước làm.
