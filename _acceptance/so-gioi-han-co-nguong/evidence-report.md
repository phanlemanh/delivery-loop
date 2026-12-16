---
schema_version: 2
feature_slug: so-gioi-han-co-nguong
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: fa5ceb382472af4541315d5e7549891c59687ae0
human_signoff:
---

# Evidence Report: so-gioi-han-co-nguong

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2 | AC-2 | test | PASS |
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E5 | AC-5 | test | PASS |
| E6 | AC-6 | test | PASS |
| E7 | AC-7 | test | PASS |
| E8 | AC-8 | test | PASS |
| E9 | AC-9 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-so-gioi-han-co-nguong-E1-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T18:19:37Z
  output: |
    chay.sh AC-1: đạt (7 ca)

- eval: E2
  run_id: minted-so-gioi-han-co-nguong-E2-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T18:19:37Z
  output: |
    chay.sh AC-2: đạt (6 ca)

- eval: E3
  run_id: minted-so-gioi-han-co-nguong-E3-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T18:19:37Z
  output: |
    chay.sh AC-3: đạt (5 ca)

- eval: E4
  run_id: minted-so-gioi-han-co-nguong-E4-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T18:19:37Z
  output: |
    chay.sh AC-4: đạt (5 ca)

- eval: E5
  run_id: minted-so-gioi-han-co-nguong-E5-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T18:19:37Z
  output: |
    chay.sh AC-5: đạt (4 ca)

- eval: E6
  run_id: minted-so-gioi-han-co-nguong-E6-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T18:19:37Z
  output: |
    chay.sh AC-6: đạt (6 ca)

- eval: E7
  run_id: minted-so-gioi-han-co-nguong-E7-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T18:19:37Z
  output: |
    chay.sh AC-7: đạt (2 ca)

- eval: E8
  run_id: minted-so-gioi-han-co-nguong-E8-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T18:19:37Z
  output: |
    chay.sh AC-8: đạt (3 ca)

- eval: E9
  run_id: minted-so-gioi-han-co-nguong-E9-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/so-gioi-han-co-nguong/rang/chay.sh
  verified_at: 2026-12-01T18:19:37Z
  output: |
    chay.sh AC-9: đạt (3 ca)

### Lệnh suite (hồi quy)

- cmd: bash tests/scripts/run-tests.sh --manh bash
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_scripts_run_tests_sh_manh_bas-r3
  exit_code: 0
  verified_at: 2026-12-01T18:19:37Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:1/3
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__c1a79c-r3
  exit_code: 0
  verified_at: 2026-12-01T18:19:37Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:2/3
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__376d1c-r3
  exit_code: 0
  verified_at: 2026-12-01T18:19:37Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:3/3
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__b44527-r3
  exit_code: 0
  verified_at: 2026-12-01T18:19:37Z

- cmd: bash tests/hooks/run-tests.sh
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_hooks_run_tests_sh-r3
  exit_code: 0
  verified_at: 2026-12-01T18:19:37Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__d30305-r3
  exit_code: 0
  verified_at: 2026-12-01T18:19:37Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__838f95-r3
  exit_code: 0
  verified_at: 2026-12-01T18:19:37Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__513534-r3
  exit_code: 0
  verified_at: 2026-12-01T18:19:37Z

- cmd: bash tests/workflows/run-tests.sh
  run_id: minted-so-gioi-han-co-nguong-SUITE-bash_tests_workflows_run_tests_sh-r3
  exit_code: 0
  verified_at: 2026-12-01T18:19:37Z

- cmd: node plugins/acceptance-gate/scripts/product-map.mjs --root . --check
  run_id: minted-so-gioi-han-co-nguong-SUITE-node_plugins_acceptance_gate_scripts_pro-r3
  exit_code: 0
  verified_at: 2026-12-01T18:19:37Z

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-so-gioi-han-co-nguong-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r3
  exit_code: 0
  verified_at: 2026-12-01T18:19:37Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — moi eval feature deu red tren baseline (co phan biet)

### Baseline khong do

- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-1: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-2: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-3: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-4: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-5: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-6: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-7: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-8: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-9: bo qua baseline: tep _acceptance/so-gioi-han-co-nguong/rang/chay.sh co o cay dang kiem nhung chua co o merge-base b243c9e20f015710af0246136067c0c15240b8bc — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: lượt chấm bị trả lại — ba phát hiện trong hợp đồng và ba lệnh suite đỏ; đã sửa và quay lại triển khai.
Round 2: bộ đếm quay lại không được tính mục cùng mã cùng hồ sơ (AC-6); đã sửa.
Round 3: mọi eval E1-E9 và mọi lệnh suite xanh; verdict PASS.

### Re-pin lần 1 — 2026-12-02, do chiến dịch ghim lại của mốc 3.4.0 (Mốc B) tại commit nâng số
run_id: repin-20261202T000104Z-61097
sha: 053379056444f7cd663f5d845617818ef25076fc · suites: 11 lệnh exit 0 · evals: 9/9 eval máy đạt kỳ vọng

### Re-pin lần 2 — 2026-12-03, do chiến dịch ghim lại của Mốc C (3.5.0) — một làn cho mười hai hồ sơ tại commit nâng số
run_id: repin-20261203T182606Z-53939
sha: 5ddc95282470dc07485cff55e5bfd343bb44d4fe · suites: 11 lệnh exit 0 · evals: 9/9 eval máy đạt kỳ vọng

### Re-pin lần 3 — 2026-12-05, do chiến dịch ghim lại Mốc D (3.6.0) tại commit nâng số
run_id: repin-20261205T125926Z-28592
sha: ca4e353cb2d6bd4d2d711ecc1621301a57d48253 · suites: 11 lệnh exit 0 · evals: 9/9 eval máy đạt kỳ vọng

### Re-pin lần 4 — 2026-12-09, do chiến dịch ghim lại của mốc 3.7.0 (Mốc E) tại commit nâng số
run_id: repin-20261209T015704Z-58984
sha: 5e71d9d4822a9ab0c5dc1e4c8b5be3dbe76ae6be · suites: 11 lệnh exit 0 · evals: 9/9 eval máy đạt kỳ vọng

### Re-pin lần 5 — 2026-12-12, do chiến dịch ghim lại của Mốc F (3.8.0)
run_id: repin-20261212T062707Z-42975
sha: 6b0c7701f8bbfb65c8b994745a2a5b3c65f16ae0 · suites: 11 lệnh exit 0 · evals: 9/9 eval máy đạt kỳ vọng

### Re-pin lần 6 — 2026-12-13, do chiến dịch ghim lại của Mốc F (3.8.0) — lần hai, sau bản sửa lệnh bọc giu-nhip
run_id: repin-20261212T220855Z-23515
sha: 5d241c1ae396466ca7d1692253d285aab6958a19 · suites: 11 lệnh exit 0 · evals: 9/9 eval máy đạt kỳ vọng

### Re-pin lần 7 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0
run_id: repin-20261215T215835Z-35855
sha: fa5ceb382472af4541315d5e7549891c59687ae0 · suites: 11 lệnh exit 0 · evals: 9/9 eval máy đạt kỳ vọng
