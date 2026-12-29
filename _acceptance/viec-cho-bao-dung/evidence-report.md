---
schema_version: 2
feature_slug: viec-cho-bao-dung
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: a676209190be71930531d5ba4d7eeb1bbf40d00c
human_signoff:
ci_run: 52507103529 a676209190be71930531d5ba4d7eeb1bbf40d00c
---

# Evidence Report: viec-cho-bao-dung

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
| E10 | AC-10 | test | PASS |
| E11 | AC-10 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-viec-cho-bao-dung-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/viec-cho-bao-dung/rang/chay.sh
  verified_at: 2026-12-29T15:13:51Z
  output: |
    VB-1: 1 ca xanh
    __EXIT=0

- eval: E2
  run_id: minted-viec-cho-bao-dung-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/viec-cho-bao-dung/rang/chay.sh
  verified_at: 2026-12-29T15:13:51Z
  output: |
    VB-2: 2 ca xanh
    __EXIT=0

- eval: E3
  run_id: minted-viec-cho-bao-dung-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/viec-cho-bao-dung/rang/chay.sh
  verified_at: 2026-12-29T15:13:51Z
  output: |
    VB-3: 1 ca xanh
    __EXIT=0

- eval: E4
  run_id: minted-viec-cho-bao-dung-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/viec-cho-bao-dung/rang/chay.sh
  verified_at: 2026-12-29T15:13:51Z
  output: |
    VB-4: 2 ca xanh
    __EXIT=0

- eval: E5
  run_id: minted-viec-cho-bao-dung-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/viec-cho-bao-dung/rang/chay.sh
  verified_at: 2026-12-29T15:13:51Z
  output: |
    VB-5: 2 ca xanh
    __EXIT=0

- eval: E6
  run_id: minted-viec-cho-bao-dung-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/viec-cho-bao-dung/rang/chay.sh
  verified_at: 2026-12-29T15:13:51Z
  output: |
    VB-6: 1 ca xanh
    __EXIT=0

- eval: E7
  run_id: minted-viec-cho-bao-dung-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/viec-cho-bao-dung/rang/chay.sh
  verified_at: 2026-12-29T15:13:51Z
  output: |
    VB-7: 1 ca xanh
    __EXIT=0

- eval: E8
  run_id: minted-viec-cho-bao-dung-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/viec-cho-bao-dung/rang/chay.sh
  verified_at: 2026-12-29T15:13:51Z
  output: |
    VB-8: 2 ca xanh
    __EXIT=0

- eval: E9
  run_id: minted-viec-cho-bao-dung-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/viec-cho-bao-dung/rang/chay.sh
  verified_at: 2026-12-29T15:13:51Z
  output: |
    VB-9: 1 ca xanh
    __EXIT=0

- eval: E10
  run_id: minted-viec-cho-bao-dung-E10-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/viec-cho-bao-dung/rang/chay.sh
  verified_at: 2026-12-29T15:13:51Z
  output: |
    VB-10: 1 ca xanh
    __EXIT=0

- eval: E11
  run_id: minted-viec-cho-bao-dung-E11-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/viec-cho-bao-dung/rang/bo-dieu-phoi.sh
  verified_at: 2026-12-29T15:13:51Z
  output: |
    bộ điều phối: 1120 ca xanh · 0 đỏ
    __EXIT=0

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-viec-cho-bao-dung-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-29T15:13:51Z

Lệnh suite trên in «BỎ QUA: KB — không phải lượt cắt mốc (số 3.11.0 = gốc vòng)»: nó không kiểm gì ở lượt này.

### Bộ test đọc từ CI

Lượt CI 52507103529 trên a676209190be71930531d5ba4d7eeb1bbf40d00c — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-52507103529-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-29T15:28:57.787Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7)
  run_id: ci-52507103529-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-29T15:28:57.787Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7)
  run_id: ci-52507103529-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-29T15:28:57.787Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 4/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 1/7, tests · scripts mjs 7/7, tests · scripts mjs 6/7)
  run_id: ci-52507103529-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-29T15:28:57.787Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-52507103529-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-29T15:28:57.787Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-52507103529-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-29T15:28:57.787Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-52507103529-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-29T15:28:57.787Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-52507103529-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-29T15:28:57.787Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-52507103529-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-29T15:28:57.787Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-52507103529-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-29T15:28:57.787Z

## Known limits

- Đường nền không đo được cho eval nào (lý do từng lệnh ở mục Analyst), nên lượt này không có bằng chứng máy rằng các bài kiểm đỏ trên mã cũ. Câu «Chiều đỏ» trong định nghĩa eval là lời khai, không phải kết quả đo của lượt này.
- E8 đo lời dặn phiên, không đo việc phiên làm theo.
- Lệnh suite duy nhất của lượt này tự bỏ qua vì không phải lượt cắt mốc.

## Ngoài hợp đồng

Tám mục chờ người quyết, chi tiết ở review-findings.md:

- Lời báo «việc chờ anh» khi nối lại đợt có thể không còn nhắc câu hỏi chủ kho và nút gộp (mức cao).
- Dãy đã được trả lời nhưng quên đóng câu hỏi, rồi đứng chờ, thì giám sát không được gọi.
- Phép đo cả bộ kiểm đếm bài bị bỏ qua là bài đạt (hai mục cùng điểm).
- Mốc tổng số bài không bắt được việc bài cũ bị xoá.
- Chưa có bài kiểm riêng cho ca máy hết nặng trong khi đơn vẫn chờ.
- Bài kiểm đơn đang chờ chỉ so loại đơn, không so trọn nội dung.
- Bài kiểm lệnh đóng bị từ chối chỉ so mã thoát, không ghim lời báo.

## Analyst

none — không eval nào được ghi là đạt trên cả nhánh lẫn đường nền. Đường nền không đo được (mọi eval mang n-a), nên KHÔNG khẳng định được là các eval đỏ trên mã cũ.

Baseline khong do

- bash _acceptance/viec-cho-bao-dung/rang/chay.sh VB-1: bo qua baseline: tep _acceptance/viec-cho-bao-dung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base a98ae775e8d293db07c5f22ec38aa0ac555e4fa7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/viec-cho-bao-dung/rang/chay.sh VB-2: bo qua baseline: tep _acceptance/viec-cho-bao-dung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base a98ae775e8d293db07c5f22ec38aa0ac555e4fa7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/viec-cho-bao-dung/rang/chay.sh VB-3: bo qua baseline: tep _acceptance/viec-cho-bao-dung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base a98ae775e8d293db07c5f22ec38aa0ac555e4fa7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/viec-cho-bao-dung/rang/chay.sh VB-4: bo qua baseline: tep _acceptance/viec-cho-bao-dung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base a98ae775e8d293db07c5f22ec38aa0ac555e4fa7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/viec-cho-bao-dung/rang/chay.sh VB-5: bo qua baseline: tep _acceptance/viec-cho-bao-dung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base a98ae775e8d293db07c5f22ec38aa0ac555e4fa7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/viec-cho-bao-dung/rang/chay.sh VB-6: bo qua baseline: tep _acceptance/viec-cho-bao-dung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base a98ae775e8d293db07c5f22ec38aa0ac555e4fa7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/viec-cho-bao-dung/rang/chay.sh VB-7: bo qua baseline: tep _acceptance/viec-cho-bao-dung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base a98ae775e8d293db07c5f22ec38aa0ac555e4fa7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/viec-cho-bao-dung/rang/chay.sh VB-8: bo qua baseline: tep _acceptance/viec-cho-bao-dung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base a98ae775e8d293db07c5f22ec38aa0ac555e4fa7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/viec-cho-bao-dung/rang/chay.sh VB-9: bo qua baseline: tep _acceptance/viec-cho-bao-dung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base a98ae775e8d293db07c5f22ec38aa0ac555e4fa7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/viec-cho-bao-dung/rang/chay.sh VB-10: bo qua baseline: tep _acceptance/viec-cho-bao-dung/rang/chay.sh co o cay dang kiem nhung chua co o merge-base a98ae775e8d293db07c5f22ec38aa0ac555e4fa7 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/viec-cho-bao-dung/rang/bo-dieu-phoi.sh: bo qua baseline: tep _acceptance/viec-cho-bao-dung/rang/bo-dieu-phoi.sh co o cay dang kiem nhung chua co o merge-base a98ae775e8d293db07c5f22ec38aa0ac555e4fa7 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — không eval nào chạy nhiều lần.

## Iterations

Round 1: 11/11 eval đạt, không eval nào trượt hay bị chặn; review ghi 8 mục ngoài hợp đồng chờ người quyết.
