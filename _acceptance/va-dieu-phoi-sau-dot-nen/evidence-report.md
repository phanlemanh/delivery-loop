---
schema_version: 2
feature_slug: va-dieu-phoi-sau-dot-nen
verdict: BLOCKED
failed_evals: []
reason: "Hai lenh suite khong cho ra ket qua dung nghia: (1) `bash tests/scripts/run-tests.sh --manh bash` — placeholder, khong chay duoc; (2) `bash tests/scripts/run-tests.sh --manh mjs:1/3` — lenh chay qua 30 phut chua xong (khong tim thay khai bao long_running cho lenh nay trong _acceptance/va-dieu-phoi-sau-dot-nen/evals.yaml nen dung mac dinh 30 phut), lenh duoc chuyen sang nen (task br4pjpgh4), tep dau ra van rong va khong co dong __EXIT=. Khong chay lai, khong sua code, khong doi branch. Cach go: chay lai voi tool timeout dai hon hoac khai long_running trong evals.yaml. Muoi eval E1-E10 deu da xanh; mot lenh suite khac (vung:1) do rieng, khong gan eval, xem muc Lenh suite."
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: f7f8322f1ea3167c49a9ecd4947a5b635ed73f21
human_signoff:
---

# Evidence Report: va-dieu-phoi-sau-dot-nen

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
| E10 | AC-10 | script | PASS |

## Evidence

- eval: E1
  run_id: minted-va-dieu-phoi-sau-dot-nen-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T09:33:17Z
  output: |
    VD-1: 1 ca xanh
    __EXIT=0

- eval: E2
  run_id: minted-va-dieu-phoi-sau-dot-nen-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T09:33:17Z
  output: |
    VD-2: 1 ca xanh
    __EXIT=0

- eval: E3
  run_id: minted-va-dieu-phoi-sau-dot-nen-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T09:33:17Z
  output: |
    VD-3: 1 ca xanh
    __EXIT=0

- eval: E4
  run_id: minted-va-dieu-phoi-sau-dot-nen-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T09:33:17Z
  output: |
    VD-4: 1 ca xanh
    __EXIT=0

- eval: E5
  run_id: minted-va-dieu-phoi-sau-dot-nen-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T09:33:17Z
  output: |
    VD-5: 1 ca xanh
    __EXIT=0

- eval: E6
  run_id: minted-va-dieu-phoi-sau-dot-nen-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T09:33:17Z
  output: |
    VD-6: 1 ca xanh
    __EXIT=0

- eval: E7
  run_id: minted-va-dieu-phoi-sau-dot-nen-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T09:33:17Z
  output: |
    VD-7: 1 ca xanh
    __EXIT=0

- eval: E8
  run_id: minted-va-dieu-phoi-sau-dot-nen-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T09:33:17Z
  output: |
    VD-8: 1 ca xanh
    __EXIT=0

- eval: E9
  run_id: minted-va-dieu-phoi-sau-dot-nen-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh
  verified_at: 2026-11-30T09:33:17Z
  output: |
    VD-9: 1 ca xanh
    __EXIT=0

- eval: E10
  run_id: minted-va-dieu-phoi-sau-dot-nen-E10-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/va-dieu-phoi-sau-dot-nen/rang/suite.sh
  verified_at: 2026-11-30T09:33:17Z
  output: |
    __EXIT=0

### Lệnh suite (hồi quy)

- cmd: bash tests/scripts/run-tests.sh --manh bash
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-bash_tests_scripts_run_tests_sh_manh_bas-r1
  ket_qua: KHONG CHAY DUOC (placeholder) — chan, xem reason
  verified_at: 2026-11-30T09:33:17Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:1/3
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__c1a79c-r1
  ket_qua: KHONG CHAY DUOC (qua 30 phut chua xong, khong co dong __EXIT=, lenh con chay nen) — chan, xem reason
  verified_at: 2026-11-30T09:33:17Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:2/3
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__376d1c-r1
  exit_code: 0
  verified_at: 2026-11-30T09:33:17Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:3/3
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__b44527-r1
  exit_code: 0
  verified_at: 2026-11-30T09:33:17Z

- cmd: bash tests/hooks/run-tests.sh
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-bash_tests_hooks_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-11-30T09:33:17Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__d30305-r1
  ket_qua: DO — lenh chay xong nhung bao mot ca do, khong gan eval nao: ca P93 «mot-nguon: bang luat khop tung ky tu + than khuon va CAP MARKER duy nhat toan kho (E8, E11)». Ma thoat nam o run-log.jsonl.
  verified_at: 2026-11-30T09:33:17Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__838f95-r1
  exit_code: 0
  verified_at: 2026-11-30T09:33:17Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__513534-r1
  exit_code: 0
  verified_at: 2026-11-30T09:33:17Z

- cmd: bash tests/workflows/run-tests.sh
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-bash_tests_workflows_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-11-30T09:33:17Z

- cmd: node plugins/acceptance-gate/scripts/product-map.mjs --root . --check
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-node_plugins_acceptance_gate_scripts_pro-r1
  exit_code: 0
  verified_at: 2026-11-30T09:33:17Z

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-va-dieu-phoi-sau-dot-nen-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-11-30T09:33:17Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — mọi eval feature đều red trên baseline (có phân biệt) không áp dụng: không eval nào có baseline đo được. Danh sách eval không-phân-biệt: rỗng.

### Baseline khong do

- bash _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh VD-1: bo qua baseline: tep _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cb0306df27042f8feb205fff092c049a58a497ec — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh VD-2: bo qua baseline: tep _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cb0306df27042f8feb205fff092c049a58a497ec — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh VD-3: bo qua baseline: tep _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cb0306df27042f8feb205fff092c049a58a497ec — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh VD-4: bo qua baseline: tep _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cb0306df27042f8feb205fff092c049a58a497ec — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh VD-5: bo qua baseline: tep _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cb0306df27042f8feb205fff092c049a58a497ec — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh VD-6: bo qua baseline: tep _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cb0306df27042f8feb205fff092c049a58a497ec — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh VD-7: bo qua baseline: tep _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cb0306df27042f8feb205fff092c049a58a497ec — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh VD-8: bo qua baseline: tep _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cb0306df27042f8feb205fff092c049a58a497ec — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh VD-9: bo qua baseline: tep _acceptance/va-dieu-phoi-sau-dot-nen/rang/chay.sh co o cay dang kiem nhung chua co o merge-base cb0306df27042f8feb205fff092c049a58a497ec — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/va-dieu-phoi-sau-dot-nen/rang/suite.sh: bo qua baseline: tep _acceptance/va-dieu-phoi-sau-dot-nen/rang/suite.sh co o cay dang kiem nhung chua co o merge-base cb0306df27042f8feb205fff092c049a58a497ec — eval moi, chay tren code cu khong phan biet gi

## Variance

none — mọi eval nhiều lần chạy đều đồng nhất (không eval nào có runs > 1).

## Iterations

Round 1: BLOCKED — hai lệnh suite không cho kết quả (`--manh bash` là placeholder; `--manh mjs:1/3` quá 30 phút chưa xong, chạy nền, không có dòng kết thúc). Mười eval E1-E10 đều xanh. Một lệnh suite không gắn eval (vung:1, ca P93) báo đỏ. Cách gỡ: chạy lại hai lệnh với tool timeout dài hơn hoặc khai long_running trong evals.yaml; xem xét ca P93.
