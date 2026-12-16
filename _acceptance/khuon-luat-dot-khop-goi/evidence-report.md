---
schema_version: 2
feature_slug: khuon-luat-dot-khop-goi
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: fa5ceb382472af4541315d5e7549891c59687ae0
human_signoff: Manh Phan 2026-12-11
ci_run: 48710839994 be51b9fd1f51989c9c8dcfa3d9b24d0731baa1ea
---

# Evidence Report: khuon-luat-dot-khop-goi

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2 | AC-2 | test | PASS |
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E5 | AC-5 | test | PASS |
| E6 | AC-2 | judgment | PASS |

## Evidence

- eval: E1
  run_id: minted-khuon-luat-dot-khop-goi-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khuon-luat-dot-khop-goi/rang/chay.sh
  verified_at: 2026-12-11T04:08:13Z
  output: |
    chay.sh AC-1: đạt (5 ca)

- eval: E2
  run_id: minted-khuon-luat-dot-khop-goi-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khuon-luat-dot-khop-goi/rang/chay.sh
  verified_at: 2026-12-11T04:08:13Z
  output: |
    chay.sh AC-2: đạt (5 ca)

- eval: E3
  run_id: minted-khuon-luat-dot-khop-goi-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khuon-luat-dot-khop-goi/rang/chay.sh
  verified_at: 2026-12-11T04:08:13Z
  output: |
    chay.sh AC-3: đạt (6 ca)

- eval: E4
  run_id: minted-khuon-luat-dot-khop-goi-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khuon-luat-dot-khop-goi/rang/chay.sh
  verified_at: 2026-12-11T04:08:13Z
  output: |
    chay.sh AC-4: đạt (7 ca)

- eval: E5
  run_id: minted-khuon-luat-dot-khop-goi-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/khuon-luat-dot-khop-goi/rang/chay.sh
  verified_at: 2026-12-11T04:08:13Z
  output: |
    chay.sh AC-5: đạt (2 ca)

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-khuon-luat-dot-khop-goi-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r1
  exit_code: 0
  verified_at: 2026-12-11T04:08:13Z

### Judgment

- eval: E6
  judged_by: judge-subagent (fresh context), hội đồng ba góc nhìn
  verdict: PASS
  rationale: Cả ba góc nhìn đều đọc được đủ năm điều từ bản luật phát ra, không thấy hai câu trái nhau.
  human_override:  # chi nguoi ghi

Hội đồng đề xuất cho E6 (human_override để trống cho người quyết ở Cổng 2):

- domain-correctness: PASS — Cả năm điều đọc được từ hai mục. Ai gộp: «hàng do dãy gộp bằng lối của dãy; PR ngoài hàng do giám sát gộp bằng lối ngoài hàng». Lệnh: `gop <số PR>` và `gop <số PR> --ngoai-hang --phien <mã giám sát>`. Chặn: «lối gộp thay dãy và lệnh `thu-tu-gop` chặn». Thứ tự: mặc định theo mốc của hàng rồi giờ xin. Giao thêm quyền: viết `governance/delegation.yaml` ở nhánh chính. Không có hai câu trái nhau. Câu «PR chạm `.github/workflows/`… bấm gộp là của người» chỉ hẹp lại một loại PR ngoài hàng, không cấm lối mà bảng cho phép.
- operational-feasibility: PASS — Tệp nêu đủ năm điều. Hàng do dãy gộp bằng `gop <số PR>`. PR ngoài hàng do giám sát gộp bằng `gop <số PR> --ngoai-hang --phien <mã giám sát>`. Lối `--theo-quyen` và `thu-tu-gop` bị chặn ở kho chưa có bản uỷ quyền. Thứ tự gộp theo mốc của hàng, cùng mốc thì theo giờ xin. Muốn giao thêm quyền thì chủ kho viết `governance/delegation.yaml` ở nhánh chính. Không có hai câu trái nhau: ngoại lệ PR chạm `.github/workflows/`, `governance/` hay luật sản phẩm là ngoại lệ theo nội dung PR, không đảo ngược bảng lối gộp.
- spec-alignment: PASS — Cả năm điều đọc được từ tệp. (1) Ai gộp PR nào: «hàng do dãy gộp bằng lối của dãy; PR ngoài hàng do giám sát gộp bằng lối ngoài hàng», cả hai đòi ô tự gộp bật. (2) Lệnh: `gop <số PR>` cho hàng của dãy, `gop <số PR> --ngoai-hang --phien <mã giám sát>` cho PR ngoài hàng. (3) Lệnh chặn ở kho này: «lối gộp thay dãy và lệnh `thu-tu-gop` chặn, vì hai việc ấy cần bản uỷ quyền». (4) Thứ tự gộp theo «mốc của hàng, cùng mốc thì theo giờ xin». (5) Muốn giao thêm quyền: «viết `governance/delegation.yaml` ở nhánh chính; máy không viết tệp ấy». Không thấy câu nào cấm một lối mà bảng cho phép. Ngoại lệ PR chạm `.github/workflows/`, `governance/` hay luật sản phẩm (bấm gộp là của người) là điều kiện riêng của các PR đó, không mâu thuẫn với bảng.

### Bộ test đọc từ CI

Lượt CI 48710839994 trên be51b9fd1f51989c9c8dcfa3d9b24d0731baa1ea — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-48710839994-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-11T04:18:15.010Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 1/7, tests · scripts mjs 5/7, tests · scripts mjs 4/7)
  run_id: ci-48710839994-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-11T04:18:15.010Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 1/7, tests · scripts mjs 5/7, tests · scripts mjs 4/7)
  run_id: ci-48710839994-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-11T04:18:15.010Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7, tests · scripts mjs 1/7, tests · scripts mjs 5/7, tests · scripts mjs 4/7)
  run_id: ci-48710839994-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-11T04:18:15.010Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-48710839994-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-11T04:18:15.010Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-48710839994-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-11T04:18:15.010Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-48710839994-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-11T04:18:15.010Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-48710839994-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-11T04:18:15.010Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-48710839994-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-11T04:18:15.010Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-48710839994-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-11T04:18:15.010Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — không eval nào xanh trên cả hai phía; năm eval feature đều có baseline n-a vì là eval mới (xem mục dưới).

Baseline khong do

- bash _acceptance/khuon-luat-dot-khop-goi/rang/chay.sh AC-1: bo qua baseline: tep _acceptance/khuon-luat-dot-khop-goi/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 907c91df475f955c6daebde4b9cc346602f67e76 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/khuon-luat-dot-khop-goi/rang/chay.sh AC-2: bo qua baseline: tep _acceptance/khuon-luat-dot-khop-goi/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 907c91df475f955c6daebde4b9cc346602f67e76 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/khuon-luat-dot-khop-goi/rang/chay.sh AC-3: bo qua baseline: tep _acceptance/khuon-luat-dot-khop-goi/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 907c91df475f955c6daebde4b9cc346602f67e76 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/khuon-luat-dot-khop-goi/rang/chay.sh AC-4: bo qua baseline: tep _acceptance/khuon-luat-dot-khop-goi/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 907c91df475f955c6daebde4b9cc346602f67e76 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/khuon-luat-dot-khop-goi/rang/chay.sh AC-5: bo qua baseline: tep _acceptance/khuon-luat-dot-khop-goi/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 907c91df475f955c6daebde4b9cc346602f67e76 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: E1–E5 đạt, E6 do hội đồng chấm PASS; không eval nào hỏng.

### Re-pin lần 1 — 2026-12-12, do chiến dịch ghim lại của Mốc F (3.8.0)
run_id: repin-20261212T062707Z-42975
sha: 6b0c7701f8bbfb65c8b994745a2a5b3c65f16ae0 · suites: 11 lệnh exit 0 · evals: 5/5 eval máy đạt kỳ vọng · ngoài làn máy: E6 (E6 không khai paths)

### Re-pin lần 2 — 2026-12-13, do chiến dịch ghim lại của Mốc F (3.8.0) — lần hai, sau bản sửa lệnh bọc giu-nhip
run_id: repin-20261212T220855Z-23515
sha: 5d241c1ae396466ca7d1692253d285aab6958a19 · suites: 11 lệnh exit 0 · evals: 5/5 eval máy đạt kỳ vọng · ngoài làn máy: E6 (E6 không khai paths)

### Re-pin lần 3 — 2026-12-16, do chiến dịch ghim lại mốc 3.9.0
run_id: repin-20261215T215835Z-35855
sha: fa5ceb382472af4541315d5e7549891c59687ae0 · suites: 11 lệnh exit 0 · evals: 5/5 eval máy đạt kỳ vọng · ngoài làn máy: E6 (E6 không khai paths)
