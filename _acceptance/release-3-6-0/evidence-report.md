---
schema_version: 2
feature_slug: release-3-6-0
verdict: REJECT
failed_evals: ["E2g"]
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: f3d8f3d53b6754775a1e4df6717c7426dd3d12a1
human_signoff:
ci_run: 47539329737 f3d8f3d53b6754775a1e4df6717c7426dd3d12a1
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
| E2g | AC-2 | test | FAIL |
| E2h | AC-2 | test | PASS |
| E2i | AC-2 | test | PASS |
| E2j | AC-2 | script | PASS |
| E3 | AC-3 | script | PASS |
| E4 | AC-4 | script | PASS |
| E5 | AC-5 | script | PASS |
| E6 | AC-6 | script | PASS |
| E7 | AC-7 | script | PASS |
| E8 | AC-8 | judgment | UNCERTAIN |
| E9 | AC-9 | test | PASS |
| E10 | AC-10 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-release-3-6-0-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-05T15:59:35Z
  output: |
    Results: all plugin tests passed

- eval: E2a
  run_id: minted-release-3-6-0-E2a-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_bash
  verified_at: 2026-12-05T15:59:35Z
  output: |
    Results: 841 passed, 0 failed

- eval: E2b
  run_id: minted-release-3-6-0-E2b-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_1
  verified_at: 2026-12-05T15:59:35Z
  output: |
    Results: 49 passed, 0 failed

- eval: E2c
  run_id: minted-release-3-6-0-E2c-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_2
  verified_at: 2026-12-05T15:59:35Z
  output: |
    Results: 49 passed, 0 failed

- eval: E2d
  run_id: minted-release-3-6-0-E2d-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_3
  verified_at: 2026-12-05T15:59:35Z
  output: |
    Results: 49 passed, 0 failed

- eval: E2e
  run_id: minted-release-3-6-0-E2e-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.hooks
  verified_at: 2026-12-05T15:59:35Z
  output: |
    Results: 71 passed, 0 failed

- eval: E2f
  run_id: minted-release-3-6-0-E2f-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_1
  verified_at: 2026-12-05T15:59:35Z
  output: |
    Results: all plugin tests passed

- eval: E2g
  run_id: minted-release-3-6-0-E2g-r1
  exit_code: 1
  baseline: n-a
  verifier: config:executors.test.plugins_vung_2
  verified_at: 2026-12-05T15:59:35Z
  output: |
    FAIL: P161 strip-md giu duong dan + ma tran toan phan
    151.759 s  FAIL: P161 strip-md giu duong dan + ma tran toan phan
    Results: 1 failed

- eval: E2h
  run_id: minted-release-3-6-0-E2h-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-05T15:59:35Z
  output: |
    Results: all plugin tests passed

- eval: E2i
  run_id: minted-release-3-6-0-E2i-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.workflows
  verified_at: 2026-12-05T15:59:35Z
  output: |
    Results: all workflow tests passed

- eval: E2j
  run_id: minted-release-3-6-0-E2j-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.script.product_map
  verified_at: 2026-12-05T15:59:35Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.

- eval: E3
  run_id: minted-release-3-6-0-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-6-0/chay.sh
  verified_at: 2026-12-05T15:59:35Z
  output: |
    XANH: hai tập bằng nhau

- eval: E4
  run_id: minted-release-3-6-0-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-6-0/chay.sh
  verified_at: 2026-12-05T15:59:35Z
  output: |
    XANH: diagram-design không đổi, giữ số

- eval: E5
  run_id: minted-release-3-6-0-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-6-0/chay.sh
  verified_at: 2026-12-05T15:59:35Z
  output: |
    XANH: ba gói chỉ đổi dòng version

- eval: E6
  run_id: minted-release-3-6-0-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-6-0/chay.sh
  verified_at: 2026-12-05T15:59:35Z
  output: |
    XANH: đúng 3 tệp đổi như ghi chú 3.6.0 kể

- eval: E7
  run_id: minted-release-3-6-0-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-6-0/chay.sh
  verified_at: 2026-12-05T15:59:35Z
  output: |
    XANH: 15/15 hồ sơ của chiến dịch ghim lại còn mới ở HEAD

- eval: E9
  run_id: minted-release-3-6-0-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2026-12-05T15:59:35Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.5.0 (1d35cf2b) cài đúng tag

- eval: E10
  run_id: minted-release-3-6-0-E10-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-6-0/chay.sh
  verified_at: 2026-12-05T15:59:35Z
  output: |
    PASS: [VC8] mọi hạt giống có ô (ba chân, vũ trụ ≥ 13); 7 stub sống, mỗi stub đúng MỘT ô (không ghim chặng)

### Judgment

Panel đề xuất cho E8 (T3 thì mọi mục judgment đều chờ người; `human_override` để TRỐNG cho người quyết ở Cổng 2). Cả ba thẩm phán đều trả UNCERTAIN, cùng một chỗ hở: vế (0) trích câu «Gốc:» từ `opportunity.md` của hồ sơ bo-test-doc-tu-ci, mà tệp ấy không nằm trong Input của eval.

- eval: E8
  judged_by: judge panel (fresh context) — domain-correctness, operational-feasibility, spec-alignment
  verdict: UNCERTAIN
  rationale: |
    - domain-correctness: UNCERTAIN — Vế (1), (3), (4) khớp nguồn trong Input. Vế (0) có một câu không đối chiếu được: câu gốc «hàng AN1, dãy D1 của đợt moc-b-2911 … bốn mảnh bộ test chạy nối tiếp.» không có trong Context của hợp đồng bo-test-doc-tu-ci, còn opportunity.md không nằm trong Input. Vế (2) chưa kiểm hết vì Input không có `git diff` từ thẻ v3.5.0, nên chưa xác nhận «38 tệp không đổi» và «so-khoa.cjs chỉ thêm hai dòng sổ khoá».
    - operational-feasibility: UNCERTAIN — Vế (1)–(4) khớp các tệp được giao. Vế (0) không kiểm được phần câu gốc «hàng AN1, dãy D1 … 7 giờ 37 phút, 190 phút, 61 phút»; chỉ con số 73 phút khớp gián tiếp với «Đường đo» của hợp đồng.
    - spec-alignment: UNCERTAIN — Vế (1) đến (4) khớp nguồn (bảng năm dòng khớp so-lieu.md và do-dong-1.md, 41 tệp của INIT-CI-COPY-LIST, 9 mục gate2, dòng hiệu chuẩn và câu kho nhận khớp gate1). Vế (0) không kiểm được vì câu «Gốc:» trích từ opportunity.md không có trong Input; chỉ «~73 phút» và «hàng TC10» tìm thấy ở nơi khác.
  required_evidence:
    - Nội dung `_acceptance/bo-test-doc-tu-ci/opportunity.md`, cụ thể câu neo «hàng AN1, dãy D1 của đợt moc-b-2911 ngày 30/11 … bốn mảnh bộ test chạy nối tiếp.». Có nguyên văn câu này thì vế (0) PASS; không có thì vế (0) FAIL. Lấy bằng cách thêm tệp này vào Input của eval E8.
    - Kết quả `_acceptance/release-3-6-0/chay.sh lop-chep` (AC-6), hoặc `git diff --name-status v3.5.0 HEAD` trên các tệp của khối INIT-CI-COPY-LIST: cần đúng ba tệp đổi hay mới (doc-ci-trang-thai.cjs, khong-can-nguoi.mjs, so-khoa.cjs) và xác nhận so-khoa.cjs chỉ đổi hai dòng sổ khoá, để chốt vế (2).
  human_override:  # chi nguoi ghi

### Bộ test đọc từ CI

Lượt CI 47539329737 trên f3d8f3d53b6754775a1e4df6717c7426dd3d12a1 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-47539329737-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-05T16:30:21.894Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 6/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 4/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7)
  run_id: ci-47539329737-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-05T16:30:21.894Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 6/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 4/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7)
  run_id: ci-47539329737-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-05T16:30:21.894Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 6/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 4/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7)
  run_id: ci-47539329737-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-05T16:30:21.894Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-47539329737-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-05T16:30:21.894Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-47539329737-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-05T16:30:21.894Z
- khoá executors.test.plugins_vung_2: đỏ — «tests · plugins vung 2» failure
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-47539329737-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-05T16:30:21.894Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-47539329737-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-05T16:30:21.894Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-47539329737-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-05T16:30:21.894Z

## Known limits

## Ngoài hợp đồng

## Analyst

Eval không-phân-biệt: none — mọi eval feature đều red trên baseline (có phân biệt). Ghi chú: baseline không đo được eval nào (tất cả `baseline: n-a`, lý do ở mục dưới), nên «red» ở đây chưa được baseline xác nhận; chiều đỏ của từng eval sống trong chính ca của nó theo hợp đồng.

Lệnh fail không gắn eval: không có. Lệnh fail duy nhất (vùng 2 của suite plugins, ca P161) đã gắn eval E2g.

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

Round 1: E2g failed — ca P161 (strip-md giu duong dan + ma tran toan phan) cua vung 2 suite plugins do, chay 151.759 s; E8 con UNCERTAIN chờ người. Returned to implementation.
