---
schema_version: 2
feature_slug: luat-mau-luot-cham-cua-day
verdict: REJECT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 0e234d8ab78d90c0eb795592a2af44fe63af99a9
human_signoff:
ci_run: 50728768024 0e234d8ab78d90c0eb795592a2af44fe63af99a9
---

# Evidence Report: luat-mau-luot-cham-cua-day

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS (mang từ vòng 1) |
| E2 | AC-2 | test | PASS (mang từ vòng 1) |
| E3 | AC-3 | test | PASS (mang từ vòng 1) |
| E4 | AC-4 | test | PASS (mang từ vòng 1) |
| E5 | AC-5 | test | PASS (mang từ vòng 1) |
| E6 | AC-6 | test | PASS |
| E7 | AC-7 | test | PASS (mang từ vòng 1) |
| E8 | AC-8 | judgment | PASS |

## Evidence

- eval: E1
  run_id: minted-luat-mau-luot-cham-cua-day-E1-r1
  exit_code: 0
  verifier: _acceptance/luat-mau-luot-cham-cua-day/rang/chay.sh
  verified_at: 2026-12-21T03:49:23Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E2
  run_id: minted-luat-mau-luot-cham-cua-day-E2-r1
  exit_code: 0
  verifier: _acceptance/luat-mau-luot-cham-cua-day/rang/chay.sh
  verified_at: 2026-12-21T03:49:23Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E3
  run_id: minted-luat-mau-luot-cham-cua-day-E3-r1
  exit_code: 0
  verifier: _acceptance/luat-mau-luot-cham-cua-day/rang/chay.sh
  verified_at: 2026-12-21T03:49:23Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E4
  run_id: minted-luat-mau-luot-cham-cua-day-E4-r1
  exit_code: 0
  verifier: _acceptance/luat-mau-luot-cham-cua-day/rang/chay.sh
  verified_at: 2026-12-21T03:49:23Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E5
  run_id: minted-luat-mau-luot-cham-cua-day-E5-r1
  exit_code: 0
  verifier: _acceptance/luat-mau-luot-cham-cua-day/rang/chay.sh
  verified_at: 2026-12-21T03:49:23Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

- eval: E6
  run_id: minted-luat-mau-luot-cham-cua-day-E6-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/luat-mau-luot-cham-cua-day/rang/chay.sh
  verified_at: 2026-12-21T04:32:20Z
  output: |
    lenh: bash _acceptance/luat-mau-luot-cham-cua-day/rang/chay.sh AC-6
    chay.sh AC-6: đạt (3 lệnh)

- eval: E7
  run_id: minted-luat-mau-luot-cham-cua-day-E7-r1
  exit_code: 0
  verifier: _acceptance/luat-mau-luot-cham-cua-day/rang/chay.sh
  verified_at: 2026-12-21T03:49:23Z
  carried_from_round: 1
  output: |
    carry-forward tu round 1 — delta khong cham paths cua eval

### Lệnh suite (hồi quy)

- cmd: node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc
  run_id: minted-luat-mau-luot-cham-cua-day-SUITE-node_tests_scripts_kiem_ban_cai_ca_mjs_c-r2
  exit_code: 0
  verified_at: 2026-12-21T04:32:20Z

### Judgment

- eval: E8
  judged_by: hội đồng judge (fresh context) — ba lens: domain-correctness, operational-feasibility, spec-alignment
  verdict: PASS
  rationale: |
    - domain-correctness: PASS — mục «Lượt chấm của dãy» trả lời được (a), (b), (c) mà không phải hỏi lại; điều 1 nêu lệnh chạy thử nguyên văn, lệnh không chạy, việc khi đỏ; điều 2 cấm sửa vật, sửa bộ đo, xin lượt mới và chỉ «nâng phạm vi sửa ngay» sinh lượt chấm; điều 3 cấm giám sát bác đề xuất thay chủ kho. Mục không mang tên kho, đợt, hàng hay máy; điều 2 và 3 chỉ lời chủ kho đổi được, khớp mục «Quyền của giám sát».
    - operational-feasibility: PASS — điều 1 chạy thử eval loại test và script đúng nguyên văn lệnh, không chạy ui-check, judgment, long_running và lệnh bị chan-s4 chặn; điều 2 và 3 rõ cấm và rõ lối sinh lượt; luật riêng của đợt không bỏ được hai điều sau.
    - spec-alignment: PASS — từ riêng mục, (a) đến (f) đều đọc được; chiều thuận và chiều nghịch của điều 2 ghi rõ nên không đọc ngược được.
  human_override:  # chi nguoi ghi

### Bộ test đọc từ CI

Lượt CI 50728768024 trên 0e234d8ab78d90c0eb795592a2af44fe63af99a9 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-50728768024-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-21T04:53:56.135Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 1/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 4/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7)
  run_id: ci-50728768024-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-21T04:53:56.135Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 1/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 4/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7)
  run_id: ci-50728768024-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-21T04:53:56.135Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 1/7, tests · scripts mjs 5/7, tests · scripts mjs 3/7, tests · scripts mjs 2/7, tests · scripts mjs 4/7, tests · scripts mjs 6/7, tests · scripts mjs 7/7)
  run_id: ci-50728768024-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-21T04:53:56.135Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-50728768024-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-21T04:53:56.135Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-50728768024-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-21T04:53:56.135Z
- khoá executors.test.plugins_vung_2: đỏ — «tests · plugins vung 2» failure
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-50728768024-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-21T04:53:56.135Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-50728768024-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-21T04:53:56.135Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-50728768024-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-21T04:53:56.135Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — moi eval feature deu red tren baseline (co phan biet) — ngoai le duy nhat o muc Baseline khong do ben duoi (E6 la eval moi, khong do duoc tren baseline); cac eval carry-forward khong chay lai o round nay.

### Baseline khong do

- bash _acceptance/luat-mau-luot-cham-cua-day/rang/chay.sh AC-6: bo qua baseline: tep _acceptance/luat-mau-luot-cham-cua-day/rang/chay.sh co o cay dang kiem nhung chua co o merge-base 526cad2b111ef9b4fa1ae62f639e7c15d25ee572 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: BLOCKED — lệnh dài của E6 bị công cụ cắt trước dòng tóm tắt; khai lệnh dài cho E6, gói bằng chứng lượt 1.
Round 2: E6 chạy lại và đạt; E1-E5, E7 mang từ round 1 (delta không chạm paths của eval); E8 giữ PASS. Verdict PASS.
