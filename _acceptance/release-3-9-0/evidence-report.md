---
schema_version: 2
feature_slug: release-3-9-0
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 6c0e93fe000aa458f193ed5b1b9269bbaffa9af3
human_signoff: Manh Phan 2026-12-16 — ký lượt chấm 2; Ngoài-1, 2 ghi Known limits; Ngoài-3 chấp nhận, không sửa; cắt/hoãn đồng ý cắt; Treo phê hết; chưa gộp
ci_run: 49766953504 6c0e93fe000aa458f193ed5b1b9269bbaffa9af3
---

# Evidence Report: release-3-9-0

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
  run_id: minted-release-3-9-0-E1-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-16T09:00:03Z
  output: |
    Results: all plugin tests passed

- eval: E2a
  run_id: minted-release-3-9-0-E2a-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_bash
  verified_at: 2026-12-16T09:00:03Z
  output: |
    Results: 841 passed, 0 failed

- eval: E2b
  run_id: minted-release-3-9-0-E2b-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_1
  verified_at: 2026-12-16T09:00:03Z
  output: |
    Results: 50 passed, 0 failed

- eval: E2c
  run_id: minted-release-3-9-0-E2c-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_2
  verified_at: 2026-12-16T09:00:03Z
  output: |
    Results: 50 passed, 0 failed

- eval: E2d
  run_id: minted-release-3-9-0-E2d-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_3
  verified_at: 2026-12-16T09:00:03Z
  output: |
    Results: 50 passed, 0 failed

- eval: E2e
  run_id: minted-release-3-9-0-E2e-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.hooks
  verified_at: 2026-12-16T09:00:03Z
  output: |
    Results: 71 passed, 0 failed

- eval: E2f
  run_id: minted-release-3-9-0-E2f-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_1
  verified_at: 2026-12-16T09:00:03Z
  output: |
    Results: all plugin tests passed

- eval: E2g
  run_id: minted-release-3-9-0-E2g-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_2
  verified_at: 2026-12-16T09:00:03Z
  output: |
    Results: all plugin tests passed

- eval: E2h
  run_id: minted-release-3-9-0-E2h-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-16T09:00:03Z
  output: |
    Results: all plugin tests passed

- eval: E2i
  run_id: minted-release-3-9-0-E2i-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.workflows
  verified_at: 2026-12-16T09:00:03Z
  output: |
    Results: all workflow tests passed

- eval: E2j
  run_id: minted-release-3-9-0-E2j-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.script.product_map
  verified_at: 2026-12-16T09:00:03Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.

- eval: E3
  run_id: minted-release-3-9-0-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-9-0/chay.sh
  verified_at: 2026-12-16T09:00:03Z
  output: |
    XANH: hai tập bằng nhau

- eval: E4
  run_id: minted-release-3-9-0-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-9-0/chay.sh
  verified_at: 2026-12-16T09:00:03Z
  output: |
    XANH: diagram-design không đổi, giữ số

- eval: E5
  run_id: minted-release-3-9-0-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-9-0/chay.sh
  verified_at: 2026-12-16T09:00:03Z
  output: |
    XANH: ba gói chỉ đổi dòng version

- eval: E6
  run_id: minted-release-3-9-0-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-9-0/chay.sh
  verified_at: 2026-12-16T09:00:03Z
  output: |
    XANH: đúng 3 tệp đổi như ghi chú 3.9.0 kể

- eval: E7
  run_id: minted-release-3-9-0-E7-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-9-0/chay.sh
  verified_at: 2026-12-16T09:00:03Z
  output: |
    XANH: 33/33 hồ sơ của chiến dịch ghim lại còn mới ở HEAD

- eval: E8
  judged_by: judge panel (fresh context, 3 lens)
  verdict: PASS
  rationale: Cả ba lens cùng chấm PASS, sáu vế của mục 3.9.0 khớp nguồn (bốn mục con, đoạn mở, bảng năm dòng số, lớp chép CI, phần kho nhận, căn cứ chọn số).
  human_override:  # chi nguoi ghi

- eval: E9
  run_id: minted-release-3-9-0-E9-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2026-12-16T09:00:03Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.8.0 (5c653064) cài đúng tag

- eval: E10
  run_id: minted-release-3-9-0-E10-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-9-0/chay.sh
  verified_at: 2026-12-16T09:00:03Z
  output: |
    PASS: [VC8] mọi hạt giống có ô (ba chân, vũ trụ ≥ 13); 7 stub sống, mỗi stub đúng MỘT ô (không ghim chặng)

### Hội đồng chấm E8 (đề xuất — để trống human_override cho người quyết)

Đề xuất panel: PASS.

- domain-correctness: PASS — Sáu vế đều khớp nguồn. Bốn mục con khớp Notes và dòng gate2; đoạn mở, bảng năm dòng số, dòng khoá đã phát hành và dòng hiệu chuẩn khớp so-lieu.md và do-dong-1.md; lớp chép CI (3 tệp, 38 còn lại, tổng 41 khớp khối INIT-CI-COPY-LIST) và phần «Kho tiêu thụ làm gì khi nhận» đủ các ý đề bài đòi. Căn cứ chọn số và câu kho nhận khớp dòng gate1. Có một chỗ hơi rộng nhưng chính mục ấy đã tự đính chính qua dòng cảnh báo `.env` ở «Ai bị ảnh hưởng».
- operational-feasibility: PASS — Cả sáu vế khớp nguồn: bốn mục con, đoạn mở (bốn hồ sơ ký, sáu PR chỉ là tài liệu #139–#144, ô phat-lich-chet-co-nguoi-thay xếp về hạt giống), bảng năm dòng, gạch «Lớp chép CI» (41 tệp, 38 không đổi), ba khoá, trường chay_rieng, lối PENDING-JUDGMENT nói thẳng là đổi mặc định, dặn kho ở 3.7.0. Hai chỗ chưa khớp nằm ngoài sáu vế, không kéo verdict xuống: đoạn chiến dịch ghim lại ghi «chờ chủ kho quyết» cho va-loi-dot-nen trong khi d-17 ghi chủ kho đã duyệt 16/12 (đoạn ấy tự gắn nhãn «lúc khép bước làm»); và câu «bốn vòng chạy nối nhau, không song song» không có trong so-lieu.md.
- spec-alignment: PASS — Cả sáu vế khớp nguồn. Bốn PR có hồ sơ (#145, #147, #148, #149), sáu PR tài liệu (#139–#144), ô phat-lich xếp về hạt giống và mười hạt giống; bảng năm dòng, dòng khoá k/N và dòng hiệu chuẩn 0/1 khớp so-lieu.md và do-dong-1.md; khối INIT-CI-COPY-LIST có 41 mục nên 3 chép lại cộng 38 không đổi là đúng; căn cứ chọn số và kho nhận khớp d-2, d-13 và dấu seal gate1.

### Bộ test đọc từ CI

Lượt CI 49766953504 trên 6c0e93fe000aa458f193ed5b1b9269bbaffa9af3 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-49766953504-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-16T10:05:22.570Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 2/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7)
  run_id: ci-49766953504-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-16T10:05:22.570Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 2/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7)
  run_id: ci-49766953504-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-16T10:05:22.570Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 2/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 1/7, tests · scripts mjs 4/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7)
  run_id: ci-49766953504-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-16T10:05:22.570Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-49766953504-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-16T10:05:22.570Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-49766953504-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-16T10:05:22.570Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-49766953504-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-16T10:05:22.570Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-49766953504-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-16T10:05:22.570Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-49766953504-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-16T10:05:22.570Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-49766953504-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-16T10:05:22.570Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — mọi eval feature đều red trên baseline (có phân biệt)

Lưu ý: không eval nào đo được baseline (mọi field baseline là n-a), nên danh sách không-phân-biệt ở trên rỗng vì chưa có số đo hai phía, không phải vì đã chứng minh chiều đỏ trên code cũ.

### Baseline khong do

- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh bash: baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh mjs:1/3: baseline vuot tran 117 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh mjs:2/3: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/scripts/run-tests.sh --manh mjs:3/3: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/hooks/run-tests.sh: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/workflows/run-tests.sh: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- node plugins/acceptance-gate/scripts/product-map.mjs --root . --check: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash _acceptance/release-3-9-0/chay.sh cua-so: bo qua baseline: tep _acceptance/release-3-9-0/chay.sh co o cay dang kiem nhung chua co o merge-base 8d01ec6b05676c50825c0cb18a0fda4348eedce2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-9-0/chay.sh dd-giu: bo qua baseline: tep _acceptance/release-3-9-0/chay.sh co o cay dang kiem nhung chua co o merge-base 8d01ec6b05676c50825c0cb18a0fda4348eedce2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-9-0/chay.sh goi-doi: bo qua baseline: tep _acceptance/release-3-9-0/chay.sh co o cay dang kiem nhung chua co o merge-base 8d01ec6b05676c50825c0cb18a0fda4348eedce2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-9-0/chay.sh lop-chep: bo qua baseline: tep _acceptance/release-3-9-0/chay.sh co o cay dang kiem nhung chua co o merge-base 8d01ec6b05676c50825c0cb18a0fda4348eedce2 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-9-0/chay.sh ghim-lai: bo qua baseline: tep _acceptance/release-3-9-0/chay.sh co o cay dang kiem nhung chua co o merge-base 8d01ec6b05676c50825c0cb18a0fda4348eedce2 — eval moi, chay tren code cu khong phan biet gi
- node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash _acceptance/release-3-9-0/chay.sh vc8: bo qua baseline: tep _acceptance/release-3-9-0/chay.sh co o cay dang kiem nhung chua co o merge-base 8d01ec6b05676c50825c0cb18a0fda4348eedce2 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — mọi eval nhiều lần chạy đều đồng đều

## Iterations

Round 1: lượt chấm 1 bị từ chối — nhóm cửa sổ của chay.sh báo đỏ giả do SIGPIPE; đã sửa (commit 6c0e93fe0) và ghi hồ sơ lượt 1, quay lại bước làm.
Round 2: toàn bộ eval máy xanh trên 6c0e93fe0; E8 do hội đồng ba lens chấm PASS; verdict PASS.
