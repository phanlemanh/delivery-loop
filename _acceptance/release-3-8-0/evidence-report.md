---
schema_version: 2
feature_slug: release-3-8-0
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 7e9f23e034dc1fbccda7247c08271de33f28ceda
human_signoff: Manh Phan 2026-12-13 — ký lượt chấm 2; Ngoài-1, 2, 5, 6, 8 ghi Known limits; Ngoài-3, 4, 7 chấp nhận, không sửa; cắt/hoãn đồng ý cắt; Treo phê hết; gộp khi CI xanh
ci_run: 49068764724 4a9fcf321107f1ec8697ba19d57456fe07616408
---

# Evidence Report: release-3-8-0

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
  run_id: minted-release-3-8-0-E1-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-13T04:52:33Z
  output: |
    Results: all plugin tests passed

- eval: E2a
  run_id: minted-release-3-8-0-E2a-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_bash
  verified_at: 2026-12-13T04:52:33Z
  output: |
    Results: 841 passed, 0 failed

- eval: E2b
  run_id: minted-release-3-8-0-E2b-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_1
  verified_at: 2026-12-13T04:52:33Z
  output: |
    Results: 50 passed, 0 failed

- eval: E2c
  run_id: minted-release-3-8-0-E2c-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_2
  verified_at: 2026-12-13T04:52:33Z
  output: |
    Results: 50 passed, 0 failed

- eval: E2d
  run_id: minted-release-3-8-0-E2d-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_3
  verified_at: 2026-12-13T04:52:33Z
  output: |
    Results: 49 passed, 0 failed

- eval: E2e
  run_id: minted-release-3-8-0-E2e-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.hooks
  verified_at: 2026-12-13T04:52:33Z
  output: |
    Results: 71 passed, 0 failed

- eval: E2f
  run_id: minted-release-3-8-0-E2f-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_1
  verified_at: 2026-12-13T04:52:33Z
  output: |
    Results: all plugin tests passed

- eval: E2g
  run_id: r2-l8-1-20261213045233
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_2
  verified_at: 2026-12-13T04:52:33Z
  output: |
    Results: all plugin tests passed

- eval: E2h
  run_id: minted-release-3-8-0-E2h-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-13T04:52:33Z
  output: |
    Results: all plugin tests passed

- eval: E2i
  run_id: minted-release-3-8-0-E2i-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.workflows
  verified_at: 2026-12-13T04:52:33Z
  output: |
    Results: all workflow tests passed

- eval: E2j
  run_id: minted-release-3-8-0-E2j-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.script.product_map
  verified_at: 2026-12-13T04:52:33Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.

- eval: E3
  run_id: minted-release-3-8-0-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-8-0/chay.sh
  verified_at: 2026-12-13T04:52:33Z
  output: |
    XANH: hai tập bằng nhau

- eval: E4
  run_id: minted-release-3-8-0-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-8-0/chay.sh
  verified_at: 2026-12-13T04:52:33Z
  output: |
    XANH: diagram-design không đổi, giữ số

- eval: E5
  run_id: minted-release-3-8-0-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-8-0/chay.sh
  verified_at: 2026-12-13T04:52:33Z
  output: |
    XANH: hai gói chỉ đổi dòng version

- eval: E6
  run_id: minted-release-3-8-0-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-8-0/chay.sh
  verified_at: 2026-12-13T04:52:33Z
  output: |
    XANH: đúng 2 tệp đổi như ghi chú 3.8.0 kể

- eval: E7
  run_id: minted-release-3-8-0-E7-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-8-0/chay.sh
  verified_at: 2026-12-13T04:52:33Z
  output: |
    XANH: 28/28 hồ sơ của chiến dịch ghim lại còn mới ở HEAD

- eval: E9
  run_id: minted-release-3-8-0-E9-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2026-12-13T04:52:33Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.7.0 (b80a7fe3) cài đúng tag

- eval: E10
  run_id: minted-release-3-8-0-E10-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-8-0/chay.sh
  verified_at: 2026-12-13T04:52:33Z
  output: |
    PASS: [VC8] mọi hạt giống có ô (ba chân, vũ trụ ≥ 13); 7 stub sống, mỗi stub đúng MỘT ô (không ghim chặng)

### Judgment

- eval: E8
  judged_by: hội đồng judge (đề xuất panel: domain-correctness, operational-feasibility, spec-alignment) — fresh context
  verdict: PASS
  rationale: Đề xuất PASS; hai trong ba lăng kính đồng ý, một lăng kính bất đồng (hiện đủ ở dưới).
  votes:
    - domain-correctness: FAIL — Mục «## 3.8.0» của CHANGELOG.md (dòng 14–209) không có bảng năm dòng số, dòng «khoá đã phát hành: k/N kho bật» và dòng hiệu chuẩn, nên vế (iii) và (v) sai. Mục này cũng thiếu dự báo và điều kiện tin cậy, mà Vật 2 của hợp đồng đòi. Mục đã chép đúng các nguồn ở vế (i), (ii), (iv) và (vi), nhưng AC-8 chỉ PASS khi cả sáu vế đúng.
    - operational-feasibility: PASS — Sáu vế đều khớp nguồn đã đọc. (i) Tám mục con khớp Notes và các dòng gate2: NM7 có 19 mục Known limits và Ngoài-15 chấp nhận, NM8 có mục Ngoài-5/13 chấp nhận và Ngoài-10 mở hợp đồng mới, NM9 có Ngoài-1/2 mở hợp đồng mới. (ii)–(iii) Đoạn mở nói đúng cửa sổ và kể mười một PR tài liệu, bảng năm dòng khớp so-lieu.md và do-dong-1.md, ô máy không đo được ghi rõ là đếm tay hoặc rỗng. (iv)–(vi) Gạch lớp chép CI kể 2 tệp trong khối 41 mục và nói phải chép lại, ba khoá cùng cái giá và mục bấm gộp mặc định không khoá đều có, dòng khoá và hiệu chuẩn `0 / 1` khớp, và căn cứ chọn số cùng kho nhận khớp dòng gate1.
    - spec-alignment: PASS — Đối chiếu mục 3.8.0 với nguồn của nó, không thấy câu nào sai trong sáu vế. (i) Tám mục con khớp Notes hợp đồng và các dòng gate2: NM7 có 19 mục Known limits và Ngoài-15 chấp nhận không sửa, NM8 có Ngoài-5 và 13 chấp nhận và Ngoài-10 mở hợp đồng mới, NM9 có Ngoài-1, 2 mở hợp đồng mới và Ngoài-3, 4 ghi giới hạn. (ii) Đoạn mở nêu đúng 11 PR chỉ là tài liệu và khai riêng bản sửa `giu-nhip` của PR mốc. (iii) Năm dòng số khớp `so-lieu.md` và `do-dong-1.md`; ô máy không đo được đều ghi «máy không đo được» hoặc «đếm tay». (iv) Gạch «Lớp chép CI» kể hai tệp trong khối INIT-CI-COPY-LIST (41 tệp, đếm lại đúng) và dặn chép lại. Ba khoá cùng giá khi bật có đủ, và mục bấm gộp của NM8 được nói là đổi hành vi mặc định, không có khoá tắt. (v) Dòng khoá k/N và dòng hiệu chuẩn 0/1 khớp `so-lieu.md`. (vi) Căn cứ số 3.8.0 và kho Inventory khớp dòng gate1 «duyệt, nhận cả hai khuyến nghị».
  human_override:  # chi nguoi ghi

### Bộ test đọc từ CI

Lượt CI 49068764724 trên 4a9fcf321107f1ec8697ba19d57456fe07616408 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-49068764724-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-13T05:18:17.163Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 5/7, tests · scripts mjs 4/7, tests · scripts mjs 3/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7, tests · scripts mjs 2/7)
  run_id: ci-49068764724-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-13T05:18:17.163Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 5/7, tests · scripts mjs 4/7, tests · scripts mjs 3/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7, tests · scripts mjs 2/7)
  run_id: ci-49068764724-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-13T05:18:17.163Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 5/7, tests · scripts mjs 4/7, tests · scripts mjs 3/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7, tests · scripts mjs 2/7)
  run_id: ci-49068764724-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-13T05:18:17.163Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-49068764724-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-13T05:18:17.163Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-49068764724-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-13T05:18:17.163Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-49068764724-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-13T05:18:17.163Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-49068764724-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-13T05:18:17.163Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-49068764724-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-13T05:18:17.163Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-49068764724-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-13T05:18:17.163Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — moi eval feature deu red tren baseline (co phan biet)

Baseline khong do:

- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh bash: baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh mjs:1/3: baseline vuot tran 118 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh mjs:2/3: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/scripts/run-tests.sh --manh mjs:3/3: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/hooks/run-tests.sh: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/workflows/run-tests.sh: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- node plugins/acceptance-gate/scripts/product-map.mjs --root . --check: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash _acceptance/release-3-8-0/chay.sh cua-so: bo qua baseline: tep _acceptance/release-3-8-0/chay.sh co o cay dang kiem nhung chua co o merge-base f292cd9f10e8870d641f26a6f7d2cff8f0ad3846 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-8-0/chay.sh dd-giu: bo qua baseline: tep _acceptance/release-3-8-0/chay.sh co o cay dang kiem nhung chua co o merge-base f292cd9f10e8870d641f26a6f7d2cff8f0ad3846 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-8-0/chay.sh goi-doi: bo qua baseline: tep _acceptance/release-3-8-0/chay.sh co o cay dang kiem nhung chua co o merge-base f292cd9f10e8870d641f26a6f7d2cff8f0ad3846 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-8-0/chay.sh lop-chep: bo qua baseline: tep _acceptance/release-3-8-0/chay.sh co o cay dang kiem nhung chua co o merge-base f292cd9f10e8870d641f26a6f7d2cff8f0ad3846 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-8-0/chay.sh ghim-lai: bo qua baseline: tep _acceptance/release-3-8-0/chay.sh co o cay dang kiem nhung chua co o merge-base f292cd9f10e8870d641f26a6f7d2cff8f0ad3846 — eval moi, chay tren code cu khong phan biet gi
- node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash _acceptance/release-3-8-0/chay.sh vc8: bo qua baseline: tep _acceptance/release-3-8-0/chay.sh co o cay dang kiem nhung chua co o merge-base f292cd9f10e8870d641f26a6f7d2cff8f0ad3846 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: E8 bị đề xuất không đạt — mục 3.8.0 của CHANGELOG thiếu chữ theo E8; đã sửa chữ CHANGELOG, ghi lượt CI và sổ giới hạn, trả về thực thi.
Round 2: toàn bộ eval máy đạt trên commit 4a9fcf321107f1ec8697ba19d57456fe07616408; E8 hội đồng hai trên ba đồng ý, một bất đồng ghi đủ ở mục Judgment để người quyết ở Cổng 2.

### Re-pin lần 1 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0 — release-3-8-0 ghim sau cùng
run_id: repin-20261216T071222Z-98057
sha: 7e9f23e034dc1fbccda7247c08271de33f28ceda · suites: 11 lệnh exit 0 · evals: 18/18 eval máy đạt kỳ vọng · ngoài làn máy: E8 (E8 không khai paths) · AC không có chốt máy: AC-8
