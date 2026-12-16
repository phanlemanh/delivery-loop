---
schema_version: 2
feature_slug: duong-nen-mot-lan-cho-mot-commit
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: fa5ceb382472af4541315d5e7549891c59687ae0
human_signoff: Phan Le Manh 2026-12-03
---

# Evidence Report: duong-nen-mot-lan-cho-mot-commit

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
| E9 | AC-9 | judgment | PASS |

## Evidence

- eval: E1
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh
  verified_at: 2026-12-02T15:50:13Z
  output: |
    AC-1: 1 ca xanh

- eval: E2
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh
  verified_at: 2026-12-02T15:50:13Z
  output: |
    AC-2: 1 ca xanh

- eval: E3
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh
  verified_at: 2026-12-02T15:50:13Z
  output: |
    AC-3: 1 ca xanh

- eval: E4
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh
  verified_at: 2026-12-02T15:50:13Z
  output: |
    AC-4: 1 ca xanh

- eval: E5
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh
  verified_at: 2026-12-02T15:50:13Z
  output: |
    AC-5: 1 ca xanh

- eval: E6
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh
  verified_at: 2026-12-02T15:50:13Z
  output: |
    AC-6: 1 ca xanh

- eval: E7
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh
  verified_at: 2026-12-02T15:50:13Z
  output: |
    AC-7: 1 ca xanh

- eval: E8
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh
  verified_at: 2026-12-02T15:50:13Z
  output: |
    AC-8: 1 ca xanh

- eval: E9
  judged_by: judge-subagent (fresh context) — panel đề xuất: domain-correctness, operational-feasibility, spec-alignment
  verdict: PASS
  rationale: Bước 0 của S1 (dòng 309) nêu đủ năm điều và bước 3 của S2 (dòng 426, Gate 1.5) nêu điều thứ sáu; cả ba ống kính đều trích câu cho từng điều.
  human_override:  # chi nguoi ghi

### Phiếu ba ống kính cho E9

Đề xuất panel: PASS.

- domain-correctness: PASS — Bước 0 của S1 (dòng 309) nói đủ năm điều, Gate 1.5 ở S2 (dòng 426) nói điều thứ sáu. Trích: «Thẻ Cổng Phạm vi KHÔNG chờ nền: hồ sơ đủ điều kiện vào Gate 1 thì trình thẻ ngay, nền còn chạy cũng vậy»; «script ghi tệp nền ngay khi bắt đầu với `nen: dang-do`, thẻ đọc nó thành «đang đo»»; «Nền xong ĐỎ sau khi thẻ đã trình thì không trình lại Cổng Phạm vi: dòng đỏ tự lên thẻ Cổng Bằng chứng»; «kho khai `feature_loop.duong_nen_doc_lai: true` thì lần nền trên cùng commit gốc … đọc lại kết quả bộ test XANH đã có thay vì chạy lại»; «chạy kèm `--chay-lai` để buộc chạy lại»; «T3: GATE 1.5 — trình tóm tắt plan … kèm dòng đỏ hay «đang đo» của tệp nền … khi tệp mang `nen: do` hoặc `nen: dang-do`».
- operational-feasibility: PASS — Bước 0 của S1 (dòng 309) và bước 3 của S2 (dòng 426) nêu đủ sáu điều bằng lời rõ, có trích câu cho từng điều.
- spec-alignment: PASS — Bước 0 của S1 (dòng 309) nêu đủ năm điều, Gate 1.5 ở S2 (dòng 426) nêu điều thứ sáu, có trích câu cho từng điều (cùng các câu trích như trên).

### Lệnh suite (hồi quy)

- cmd: bash tests/scripts/run-tests.sh --manh bash
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-SUITE-bash_tests_scripts_run_tests_sh_manh_bas-r1
  exit_code: 0
  verified_at: 2026-12-02T15:50:13Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:1/3
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__c1a79c-r1
  exit_code: 0
  verified_at: 2026-12-02T15:50:13Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:2/3
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__376d1c-r1
  exit_code: 0
  verified_at: 2026-12-02T15:50:13Z

- cmd: bash tests/scripts/run-tests.sh --manh mjs:3/3
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-SUITE-bash_tests_scripts_run_tests_sh_manh_mjs__b44527-r1
  exit_code: 0
  verified_at: 2026-12-02T15:50:13Z

- cmd: bash tests/hooks/run-tests.sh
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-SUITE-bash_tests_hooks_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-12-02T15:50:13Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__d30305-r1
  exit_code: 0
  verified_at: 2026-12-02T15:50:13Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__838f95-r1
  exit_code: 0
  verified_at: 2026-12-02T15:50:13Z

- cmd: bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-SUITE-bash_tests_plugins_run_tests_sh_manh_vun__513534-r1
  exit_code: 0
  verified_at: 2026-12-02T15:50:13Z

- cmd: bash tests/workflows/run-tests.sh
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-SUITE-bash_tests_workflows_run_tests_sh-r1
  exit_code: 0
  verified_at: 2026-12-02T15:50:13Z

- cmd: node plugins/acceptance-gate/scripts/product-map.mjs --root . --check
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-SUITE-node_plugins_acceptance_gate_scripts_pro-r1
  exit_code: 0
  verified_at: 2026-12-02T15:50:13Z

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-duong-nen-mot-lan-cho-mot-commit-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-02T15:50:13Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — mọi eval feature đều red trên baseline (có phân biệt)

Baseline không đo: cả tám eval E1–E8 đều có baseline n-a vì tệp lệnh là eval mới.

- bash _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh AC-1: bo qua baseline: tep _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c91f77cba05194f2f215da9129529ac7f82e08d3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh AC-2: bo qua baseline: tep _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c91f77cba05194f2f215da9129529ac7f82e08d3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh AC-3: bo qua baseline: tep _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c91f77cba05194f2f215da9129529ac7f82e08d3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh AC-4: bo qua baseline: tep _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c91f77cba05194f2f215da9129529ac7f82e08d3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh AC-5: bo qua baseline: tep _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c91f77cba05194f2f215da9129529ac7f82e08d3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh AC-6: bo qua baseline: tep _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c91f77cba05194f2f215da9129529ac7f82e08d3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh AC-7: bo qua baseline: tep _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c91f77cba05194f2f215da9129529ac7f82e08d3 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh AC-8: bo qua baseline: tep _acceptance/duong-nen-mot-lan-cho-mot-commit/rang/chay.sh co o cay dang kiem nhung chua co o merge-base c91f77cba05194f2f215da9129529ac7f82e08d3 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — mọi eval nhiều lần chạy đều đồng nhất

## Iterations

Round 1: E1–E9 đều đạt, không eval nào hỏng. Chuyển sang Cổng Bằng chứng.

### Re-pin lần 1 — 2026-12-02, do gộp origin/main d2c4bacb (PR #80) — hai tệp test của hồ sơ khác vào cây
run_id: repin-20261202T170930Z-80356
sha: 798cce3decdb589da5598116b6fca57ba9a337ee · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng · ngoài làn máy: E9 · AC không có chốt máy: AC-9

### Re-pin lần 2 — 2026-12-03, do chiến dịch ghim lại của Mốc C (3.5.0) — một làn cho mười hai hồ sơ tại commit nâng số
run_id: repin-20261203T182606Z-53939
sha: 5ddc95282470dc07485cff55e5bfd343bb44d4fe · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng · ngoài làn máy: E9 · diff chạm vật đo ngoài làn máy: E9 — chưa chứng lại, đi vòng S4 delta · AC không có chốt máy: AC-9

### Re-pin lần 3 — 2026-12-05, do chiến dịch ghim lại Mốc D (3.6.0) tại commit nâng số
run_id: repin-20261205T125926Z-28592
sha: ca4e353cb2d6bd4d2d711ecc1621301a57d48253 · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng · ngoài làn máy: E9 · diff chạm vật đo ngoài làn máy: E9 — chưa chứng lại, đi vòng S4 delta · AC không có chốt máy: AC-9

### Re-pin lần 4 — 2026-12-09, do chiến dịch ghim lại của mốc 3.7.0 (Mốc E) tại commit nâng số
run_id: repin-20261209T015704Z-58984
sha: 5e71d9d4822a9ab0c5dc1e4c8b5be3dbe76ae6be · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng · ngoài làn máy: E9 · AC không có chốt máy: AC-9

### Re-pin lần 5 — 2026-12-12, do chiến dịch ghim lại của Mốc F (3.8.0)
run_id: repin-20261212T062707Z-42975
sha: 6b0c7701f8bbfb65c8b994745a2a5b3c65f16ae0 · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng · ngoài làn máy: E9 · AC không có chốt máy: AC-9

### Re-pin lần 6 — 2026-12-13, do chiến dịch ghim lại của Mốc F (3.8.0) — lần hai, sau bản sửa lệnh bọc giu-nhip
run_id: repin-20261212T220855Z-23515
sha: 5d241c1ae396466ca7d1692253d285aab6958a19 · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng · ngoài làn máy: E9 · AC không có chốt máy: AC-9

### Re-pin lần 7 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0
run_id: repin-20261215T215835Z-35855
sha: fa5ceb382472af4541315d5e7549891c59687ae0 · suites: 11 lệnh exit 0 · evals: 8/8 eval máy đạt kỳ vọng · ngoài làn máy: E9 · diff chạm vật đo ngoài làn máy: E9 — chưa chứng lại, đi vòng S4 delta · AC không có chốt máy: AC-9
