---
schema_version: 2
feature_slug: anh-ui-check-tren-the-ky
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: fa5ceb382472af4541315d5e7549891c59687ae0
human_signoff:
---

# Evidence Report: anh-ui-check-tren-the-ky

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS (mang từ vòng 2) |
| E2 | AC-2 | test | PASS (mang từ vòng 2) |
| E3 | AC-3 | test | PASS (mang từ vòng 2) |
| E4 | AC-4 | test | PASS (mang từ vòng 2) |
| E5 | AC-5 | test | PASS (mang từ vòng 2) |
| E6 | AC-6 | test | PASS (mang từ vòng 2) |
| E7 | AC-7 | test | PASS (mang từ vòng 2) |
| E8 | AC-8 | ui-check | PASS |

## Evidence

- eval: E1
  run_id: minted-anh-ui-check-tren-the-ky-E1-r2
  exit_code: 0
  carried_from_round: 2
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T15:21:27Z
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E2
  run_id: minted-anh-ui-check-tren-the-ky-E2-r2
  exit_code: 0
  carried_from_round: 2
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T15:21:27Z
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E3
  run_id: minted-anh-ui-check-tren-the-ky-E3-r2
  exit_code: 0
  carried_from_round: 2
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T15:21:27Z
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E4
  run_id: minted-anh-ui-check-tren-the-ky-E4-r2
  exit_code: 0
  carried_from_round: 2
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T15:21:27Z
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E5
  run_id: minted-anh-ui-check-tren-the-ky-E5-r2
  exit_code: 0
  carried_from_round: 2
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T15:21:27Z
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E6
  run_id: minted-anh-ui-check-tren-the-ky-E6-r2
  exit_code: 0
  carried_from_round: 2
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T15:21:27Z
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E7
  run_id: minted-anh-ui-check-tren-the-ky-E7-r2
  exit_code: 0
  carried_from_round: 2
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/chay.sh
  verified_at: 2026-11-30T15:21:27Z
  output: |
    carry-forward tu round 2 — delta khong cham paths cua eval

- eval: E8
  run_id: minted-anh-ui-check-tren-the-ky-E8-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/anh-ui-check-tren-the-ky/rang/dung-mau.mjs
  verified_at: 2026-11-30T17:58:15Z
  screenshot: evidence/E8-1-mo-trang.png
  observed: |
    Dòng lệnh nguyên văn: "mau E10 8 khung · E11 4 khung". E8-1-mo-trang.png: trang "Hồ sơ mẫu tám khung", các mục Vì sao làm/Đã hứa/Thiết kế/Quyết định đóng, mục «Bằng chứng» mở sẵn (PASS, bảng Các eval). E8-2-e10.png: khối E10 hiện lưới 2 cột, khung 1-4 chú thích "Bước 1/8 · evidence/E10-step1.png" … "Bước 4/8 · ...step4.png", mỗi ảnh vẽ số thanh trắng bằng số bước (1,2,3,4 thanh); khung 5,6 lọt nửa. E8-2b-e10.png: khung 5/8, 6/8, 7/8, 8/8 đủ chú thích step5..step8 và 5,6,7,8 thanh trắng; thứ tự đọc được 1/8..8/8; ảnh vỡ trong E10 = 0. E8-3-e11.png: khối E11 bốn khung chú thích "Bước 1/4 · E11-step1.png", "Bước 2/4 · step2", "Bước 3/4 · E11-step9.png", "Bước 4/4 · E11-step10.png", số thanh 1,2,9,10; thứ tự bước 1, 2, 9, 10. Khớp Expected.
  network_observed: no-app-traffic
  output: |
    Mở file:// trực tiếp ở 1280x800 bằng headless Chrome (puppeteer-core). Không có capture.ui/dev_server trong config.
    Assertions (DOM): details#bang-chung open=true PASS; E10 img=8, naturalWidth==0: 0 PASS; E10 caption Bước 1/8 … Bước 8/8 đúng thứ tự PASS; E11 img=4, vỡ 0, caption Bước 1/4 E11-step1, 2/4 step2, 3/4 step9, 4/4 step10 PASS.
    Frames: E8-1-mo-trang.png, E8-2-e10.png, E8-2b-e10.png, E8-3-e11.png; bản sao E8-step1..4.png; network: E8-network.txt.

### Lệnh suite (hồi quy)

- cmd: bash tests/scripts/run-tests.sh --manh bash
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_scripts_run_tests_sh_manh_bas-r3
  exit_code: 0
  verified_at: 2026-11-30T17:58:15Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:1/3
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__c1a79c-r3
  exit_code: 0
  verified_at: 2026-11-30T17:58:15Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:2/3
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__376d1c-r3
  exit_code: 0
  verified_at: 2026-11-30T17:58:15Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:3/3
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__b44527-r3
  exit_code: 0
  verified_at: 2026-11-30T17:58:15Z

- cmd: bash tests/hooks/run-tests.sh
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_hooks_run_tests_sh-r3
  exit_code: 0
  verified_at: 2026-11-30T17:58:15Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__d30305-r3
  exit_code: 0
  verified_at: 2026-11-30T17:58:15Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__838f95-r3
  exit_code: 0
  verified_at: 2026-11-30T17:58:15Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__513534-r3
  exit_code: 0
  verified_at: 2026-11-30T17:58:15Z

- cmd: bash tests/workflows/run-tests.sh
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-bash_tests_workflows_run_tests_sh-r3
  exit_code: 0
  verified_at: 2026-11-30T17:58:15Z

- cmd: node plugins/acceptance-gate/scripts/product-map.mjs --root . --check
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-node_plugins_acceptance_gate_scripts_pro-r3
  exit_code: 0
  verified_at: 2026-11-30T17:58:15Z

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-anh-ui-check-tren-the-ky-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r3
  exit_code: 0
  verified_at: 2026-11-30T17:58:15Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — moi eval feature deu red tren baseline (co phan biet)

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: E1-E8 passed, one in-contract finding on AC-6 (LNT7 tap data-tep) — returned to implementation.
Round 2: E8 rejected — evidence frames showed only 6/8 of E10 frames; E8 steps rewritten to capture all eight frames; some suite shards red — returned to implementation.
Round 3: E8 re-run on the rewritten steps, all four frames opened and described; all suite commands green; E1-E7 carried forward from round 2 (delta does not touch their paths). Verdict PASS.

### Re-pin lần 1 — 2026-12-02, do chiến dịch ghim lại của mốc 3.4.0 (Mốc B) tại commit nâng số
run_id: repin-20261202T000104Z-61097
sha: 053379056444f7cd663f5d845617818ef25076fc · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng · ngoài làn máy: E8 · AC không có chốt máy: AC-8

### Re-pin lần 2 — 2026-12-03, do chiến dịch ghim lại của Mốc C (3.5.0) — một làn cho mười hai hồ sơ tại commit nâng số
run_id: repin-20261203T182606Z-53939
sha: 5ddc95282470dc07485cff55e5bfd343bb44d4fe · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng · ngoài làn máy: E8 · AC không có chốt máy: AC-8

### Re-pin lần 3 — 2026-12-05, do chiến dịch ghim lại Mốc D (3.6.0) tại commit nâng số
run_id: repin-20261205T125926Z-28592
sha: ca4e353cb2d6bd4d2d711ecc1621301a57d48253 · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng · ngoài làn máy: E8 · AC không có chốt máy: AC-8

### Re-pin lần 4 — 2026-12-09, do chiến dịch ghim lại của mốc 3.7.0 (Mốc E) tại commit nâng số
run_id: repin-20261209T015704Z-58984
sha: 5e71d9d4822a9ab0c5dc1e4c8b5be3dbe76ae6be · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng · ngoài làn máy: E8 · AC không có chốt máy: AC-8

### Re-pin lần 5 — 2026-12-12, do chiến dịch ghim lại của Mốc F (3.8.0)
run_id: repin-20261212T062707Z-42975
sha: 6b0c7701f8bbfb65c8b994745a2a5b3c65f16ae0 · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng · ngoài làn máy: E8 · AC không có chốt máy: AC-8

### Re-pin lần 6 — 2026-12-13, do chiến dịch ghim lại của Mốc F (3.8.0) — lần hai, sau bản sửa lệnh bọc giu-nhip
run_id: repin-20261212T220855Z-23515
sha: 5d241c1ae396466ca7d1692253d285aab6958a19 · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng · ngoài làn máy: E8 · AC không có chốt máy: AC-8

### Re-pin lần 7 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0
run_id: repin-20261215T215835Z-35855
sha: fa5ceb382472af4541315d5e7549891c59687ae0 · suites: 11 lệnh exit 0 · evals: 7/7 eval máy đạt kỳ vọng · ngoài làn máy: E8 · AC không có chốt máy: AC-8
