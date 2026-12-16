---
schema_version: 2
feature_slug: release-3-7-0
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 7e9f23e034dc1fbccda7247c08271de33f28ceda
human_signoff: Phan Le Manh 2026-12-09 — ký lượt chấm 4; Ngoài-1 tới Ngoài-7 ghi Known limits; cắt/hoãn đồng ý cắt; Treo phê hết; gộp khi CI xanh
ci_run: 48284065848 5dd676ad61b190a7fd4e6177678e6cf1c8b32bc1
---

# Evidence Report: release-3-7-0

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
  run_id: minted-release-3-7-0-E1-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-09T10:43:33Z
  output: |
    Results: all plugin tests passed

- eval: E2a
  run_id: minted-release-3-7-0-E2a-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_bash
  verified_at: 2026-12-09T10:43:33Z
  output: |
    Results: 841 passed, 0 failed

- eval: E2b
  run_id: minted-release-3-7-0-E2b-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_1
  verified_at: 2026-12-09T10:43:33Z
  output: |
    mảnh mjs:1/3 kết thúc sạch (phần đuôi không in dòng tổng kết)

- eval: E2c
  run_id: minted-release-3-7-0-E2c-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_2
  verified_at: 2026-12-09T10:43:33Z
  output: |
    mảnh mjs:2/3 kết thúc sạch (phần đuôi không in dòng tổng kết)

- eval: E2d
  run_id: minted-release-3-7-0-E2d-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_3
  verified_at: 2026-12-09T10:43:33Z
  output: |
    Results: 49 passed, 0 failed

- eval: E2e
  run_id: minted-release-3-7-0-E2e-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.hooks
  verified_at: 2026-12-09T10:43:33Z
  output: |
    Results: 71 passed, 0 failed

- eval: E2f
  run_id: minted-release-3-7-0-E2f-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_1
  verified_at: 2026-12-09T10:43:33Z
  output: |
    Results: all plugin tests passed

- eval: E2g
  run_id: minted-release-3-7-0-E2g-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_2
  verified_at: 2026-12-09T10:43:33Z
  output: |
    Results: all plugin tests passed

- eval: E2h
  run_id: minted-release-3-7-0-E2h-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-09T10:43:33Z
  output: |
    Results: all plugin tests passed

- eval: E2i
  run_id: minted-release-3-7-0-E2i-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.workflows
  verified_at: 2026-12-09T10:43:33Z
  output: |
    Results: all workflow tests passed

- eval: E2j
  run_id: minted-release-3-7-0-E2j-r3
  exit_code: 0
  baseline: n-a
  verifier: config:executors.script.product_map
  verified_at: 2026-12-09T10:43:33Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.

- eval: E3
  run_id: minted-release-3-7-0-E3-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-7-0/chay.sh
  verified_at: 2026-12-09T10:43:33Z
  output: |
    XANH: hai tập bằng nhau

- eval: E4
  run_id: minted-release-3-7-0-E4-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-7-0/chay.sh
  verified_at: 2026-12-09T10:43:33Z
  output: |
    XANH: diagram-design không đổi, giữ số

- eval: E5
  run_id: minted-release-3-7-0-E5-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-7-0/chay.sh
  verified_at: 2026-12-09T10:43:33Z
  output: |
    XANH: hai gói chỉ đổi dòng version

- eval: E6
  run_id: minted-release-3-7-0-E6-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-7-0/chay.sh
  verified_at: 2026-12-09T10:43:33Z
  output: |
    XANH: đúng 2 tệp đổi như ghi chú 3.7.0 kể

- eval: E7
  run_id: minted-release-3-7-0-E7-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-7-0/chay.sh
  verified_at: 2026-12-09T10:43:33Z
  output: |
    XANH: 19/19 hồ sơ của chiến dịch ghim lại còn mới ở HEAD

- eval: E9
  run_id: r3-l16-1-20261209104333
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2026-12-09T10:43:33Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.6.0 (d3c1dc91) cài đúng tag

- eval: E10
  run_id: minted-release-3-7-0-E10-r3
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-7-0/chay.sh
  verified_at: 2026-12-09T10:43:33Z
  output: |
    PASS: [VC8] mọi hạt giống có ô (ba chân, vũ trụ ≥ 13); 7 stub sống, mỗi stub đúng MỘT ô (không ghim chặng)

### Judgment

Panel đề xuất: PASS. Mọi phiếu bầu dưới đây đều hiện đủ; ô human_override để TRỐNG cho người quyết.

- eval: E8
  judged_by: judge-subagent (fresh context)
  verdict: PASS
  rationale: Ba lăng kính cùng PASS. Hai điểm lệch nhẹ không đủ để hạ: CHANGELOG nói «sáu khoá» còn AC-8(iv) nói «bốn» (sáu đúng với cửa sổ đã có #111 và DP11); DP10 «gọi đúng lệnh kế thay vì từ chối cụt» đọc được hai nghĩa.
  votes:
    - domain-correctness: PASS — Sáu vế đối chiếu đúng với các tệp input; mục con bốn hồ sơ khớp contract.md; DP10 khai 16 mục Known limits (sáu mục «mở hợp đồng mới» là Ngoài-1, 5, 6, 7, 9, 15), DP11 khai 3 giới hạn; bốn PR không hồ sơ, năm dòng số, dòng khoá đã phát hành, dòng hiệu chuẩn, lớp chép CI (41 tệp, đổi 2) và căn cứ chọn số đều khớp nguồn. Chỉ đối chiếu chữ, không chạy lại chay.sh.
    - operational-feasibility: PASS — Sáu vế khớp nguồn; DP10 có 16 giới hạn, DP11 có ba; bốn PR không hồ sơ có đúng khoá, mặc định tắt, thứ tự «nâng kit trước, bật khoá sau», hạt giống trỏ đúng; bảng năm dòng, 41 tệp và hai tệp chép lại, dòng hiệu chuẩn 0 / 1, câu kho nhận khớp so-lieu.md, do-dong-1.md, acceptance-init.md và dòng gate1. Điểm yếu: «gọi đúng lệnh kế thay vì từ chối cụt» ở DP10 đọc được hai nghĩa, và vài chi tiết không có trong hạt giống input («bốn bước» của LUAT mẫu, node trong zsh -l, sự kiện may-phu-dung).
    - spec-alignment: PASS — Sáu vế khớp nguồn; DP10 có 16 mục Known limits và 6 mục mở hợp đồng mới khớp dòng gate2 của sổ; năm dòng số, phút máy (6 486 s ≈ 108 phút), khối 41 tệp INIT-CI-COPY-LIST và hai tệp phải chép lại, dòng khoá 0/3, hiệu chuẩn 0/1 đều khớp; câu kho nhận và chọn số khớp dòng gate1. Hai lệch nhẹ: «sáu khoá» của CHANGELOG so với «bốn» của AC-8(iv); mục C2 và ảnh ui không kể giới hạn đã khai nên không có số để lệch.
  required_evidence:
    - (judge không nêu bằng-chứng-thiếu)
  human_override:  # chi nguoi ghi

### Bộ test đọc từ CI

Lượt CI 48284065848 trên 5dd676ad61b190a7fd4e6177678e6cf1c8b32bc1 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48284065848-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-09T11:49:17.686Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 3/7, tests · scripts mjs 7/7, tests · scripts mjs 2/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 1/7)
  run_id: ci-48284065848-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-09T11:49:17.686Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 3/7, tests · scripts mjs 7/7, tests · scripts mjs 2/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 1/7)
  run_id: ci-48284065848-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-09T11:49:17.686Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 3/7, tests · scripts mjs 7/7, tests · scripts mjs 2/7, tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 1/7)
  run_id: ci-48284065848-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-09T11:49:17.686Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48284065848-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-09T11:49:17.686Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48284065848-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-09T11:49:17.686Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-48284065848-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-09T11:49:17.686Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48284065848-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-09T11:49:17.686Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48284065848-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-09T11:49:17.686Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48284065848-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-09T11:49:17.686Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — mọi eval feature deu red tren baseline (co phan biet) không áp dụng: không eval nào có baseline đo được; xem mục «Baseline khong do» bên dưới. Không có eval nào được xác nhận là green-trên-cả-hai-phía.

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
- bash _acceptance/release-3-7-0/chay.sh cua-so: bo qua baseline: tep _acceptance/release-3-7-0/chay.sh co o cay dang kiem nhung chua co o merge-base 2693c0fee8959bb885f079da7d664edfdfc1507a — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-7-0/chay.sh dd-giu: bo qua baseline: tep _acceptance/release-3-7-0/chay.sh co o cay dang kiem nhung chua co o merge-base 2693c0fee8959bb885f079da7d664edfdfc1507a — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-7-0/chay.sh goi-doi: bo qua baseline: tep _acceptance/release-3-7-0/chay.sh co o cay dang kiem nhung chua co o merge-base 2693c0fee8959bb885f079da7d664edfdfc1507a — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-7-0/chay.sh lop-chep: bo qua baseline: tep _acceptance/release-3-7-0/chay.sh co o cay dang kiem nhung chua co o merge-base 2693c0fee8959bb885f079da7d664edfdfc1507a — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-7-0/chay.sh ghim-lai: bo qua baseline: tep _acceptance/release-3-7-0/chay.sh co o cay dang kiem nhung chua co o merge-base 2693c0fee8959bb885f079da7d664edfdfc1507a — eval moi, chay tren code cu khong phan biet gi
- node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash _acceptance/release-3-7-0/chay.sh vc8: bo qua baseline: tep _acceptance/release-3-7-0/chay.sh co o cay dang kiem nhung chua co o merge-base 2693c0fee8959bb885f079da7d664edfdfc1507a — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1 và Round 2: lịch sử nằm ở run-log.jsonl cùng s4-args-r1.json, s4-args-r2.json (các round này đã được thay bằng nội dung round 3).
Round 3: toàn bộ eval máy (E1, E2a–E2j, E3–E7, E9, E10) đạt kỳ vọng ở commit 5dd676ad6; E8 do panel đề xuất PASS, chờ người ở Cổng Bằng chứng.

### Re-pin lần 1 — 2026-12-13, do chiến dịch ghim lại của Mốc F (3.8.0) — ghim riêng release-3-7-0 sau làn chung
run_id: repin-20261213T014231Z-22003
sha: 8811c5c4dcdf0f7cab44aef17593e33ada1bc2c0 · suites: 11 lệnh exit 0 · evals: 18/18 eval máy đạt kỳ vọng · ngoài làn máy: E8 (E8 không khai paths) · AC không có chốt máy: AC-8

### Re-pin lần 2 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0 — release-3-7-0 ghim riêng trước release-3-8-0
run_id: repin-20261216T061752Z-63229
sha: 7e9f23e034dc1fbccda7247c08271de33f28ceda · suites: 11 lệnh exit 0 · evals: 18/18 eval máy đạt kỳ vọng · ngoài làn máy: E8 (E8 không khai paths) · AC không có chốt máy: AC-8
