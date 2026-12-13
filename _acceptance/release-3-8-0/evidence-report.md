---
schema_version: 2
feature_slug: release-3-8-0
verdict: REJECT
failed_evals: ["E2b","E2g"]
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: a8adb73f03c1a6f58ba4fb3d1e884d9d5b2af610
human_signoff:
ci_run: 49064976953 a8adb73f03c1a6f58ba4fb3d1e884d9d5b2af610
---

# Evidence Report: release-3-8-0

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2a | AC-2 | test | PASS |
| E2b | AC-2 | test | FAIL |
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
| E8 | AC-8 | judgment | JUDGE-FAIL (đề xuất của hội đồng; người quyết ở Cổng 2) |
| E9 | AC-9 | test | PASS |
| E10 | AC-10 | test | PASS |

Lệnh fail không gắn eval: không có. Hai lệnh fail đều gắn eval (E2b, E2g), xem khối Evidence.

## Evidence

- eval: E1
  run_id: minted-release-3-8-0-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-13T04:07:20Z
  output: |
    Results: all plugin tests passed

- eval: E2a
  run_id: minted-release-3-8-0-E2a-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_bash
  verified_at: 2026-12-13T04:07:20Z
  output: |
    Results: 841 passed, 0 failed

- eval: E2b
  run_id: minted-release-3-8-0-E2b-r1
  exit_code: 1
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_1
  verified_at: 2026-12-13T04:07:20Z
  output: |
    PASS: [AC2-B3-tach-nhom] lệnh có tầng giữa chết ngay khi nhận SIGTERM và cháu ở NHÓM tiến trình riêng → cháu vẫn chết
    PASS: [AC2-B2] cháu bẫy SIGTERM → chết sau SIGKILL
    PASS: [AC2-B5] khoá repin_budget_min thay cờ; cờ thắng khoá
    PASS: JR11b recheck strict trên corpus thật == baseline viết-trước (0 fail NGOÀI grandfather)
    PASS: [AC2-B1] trần chạm giữa lệnh có cháu → thoát 4, cháu chết, không pin
    Results: 49 passed, 1 failed

- eval: E2c
  run_id: minted-release-3-8-0-E2c-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_2
  verified_at: 2026-12-13T04:07:20Z
  output: |
    Results: 50 passed, 0 failed

- eval: E2d
  run_id: minted-release-3-8-0-E2d-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_3
  verified_at: 2026-12-13T04:07:20Z
  output: |
    Results: 49 passed, 0 failed

- eval: E2e
  run_id: minted-release-3-8-0-E2e-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.hooks
  verified_at: 2026-12-13T04:07:20Z
  output: |
    Results: 71 passed, 0 failed

- eval: E2f
  run_id: minted-release-3-8-0-E2f-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_1
  verified_at: 2026-12-13T04:07:20Z
  output: |
    Results: all plugin tests passed

- eval: E2g
  run_id: minted-release-3-8-0-E2g-r1
  exit_code: 1
  baseline: n-a
  verifier: config:executors.test.plugins_vung_2
  verified_at: 2026-12-13T04:07:20Z
  output: |
    FAIL: P161 strip-md giu duong dan + ma tran toan phan
    Results: 1 failed

- eval: E2h
  run_id: minted-release-3-8-0-E2h-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-13T04:07:20Z
  output: |
    Results: all plugin tests passed

- eval: E2i
  run_id: minted-release-3-8-0-E2i-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.workflows
  verified_at: 2026-12-13T04:07:20Z
  output: |
    Results: all workflow tests passed

- eval: E2j
  run_id: minted-release-3-8-0-E2j-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.script.product_map
  verified_at: 2026-12-13T04:07:20Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.

- eval: E3
  run_id: minted-release-3-8-0-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-8-0/chay.sh
  verified_at: 2026-12-13T04:07:20Z
  output: |
    XANH: hai tập bằng nhau

- eval: E4
  run_id: minted-release-3-8-0-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-8-0/chay.sh
  verified_at: 2026-12-13T04:07:20Z
  output: |
    XANH: diagram-design không đổi, giữ số

- eval: E5
  run_id: minted-release-3-8-0-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-8-0/chay.sh
  verified_at: 2026-12-13T04:07:20Z
  output: |
    XANH: hai gói chỉ đổi dòng version

- eval: E6
  run_id: minted-release-3-8-0-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-8-0/chay.sh
  verified_at: 2026-12-13T04:07:20Z
  output: |
    XANH: đúng 2 tệp đổi như ghi chú 3.8.0 kể

- eval: E7
  run_id: minted-release-3-8-0-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-8-0/chay.sh
  verified_at: 2026-12-13T04:07:20Z
  output: |
    XANH: 28/28 hồ sơ của chiến dịch ghim lại còn mới ở HEAD

- eval: E9
  run_id: minted-release-3-8-0-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2026-12-13T04:07:20Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.7.0 (b80a7fe3) cài đúng tag

- eval: E10
  run_id: minted-release-3-8-0-E10-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-8-0/chay.sh
  verified_at: 2026-12-13T04:07:20Z
  output: |
    PASS: [VC8] mọi hạt giống có ô (ba chân, vũ trụ ≥ 13); 7 stub sống, mỗi stub đúng MỘT ô (không ghim chặng)

### Judgment (E8) — panel đề xuất

- eval: E8
  proposal: FAIL
  judged_by: hội đồng ba lăng kính (fresh context)
  votes:
    - domain-correctness: FAIL — Vế (i) sai ở hai chỗ. Mục NM7 viết «Ngoài-15 chủ kho chọn "chấp nhận, không sửa"» và «mười chín mục Known limits chọn ở Cổng Bằng chứng». Sổ quyết định của NM7 (dòng d-20261211T073944Z-40) ghi Ngoài-15 là «máy tự định tuyến theo đề xuất S4 wont-fix», không có decided_by; hồ sơ này machine-cleared nên không có lựa chọn nào của chủ kho. Mục NM8 viết «bốn mục về độ chắc của bài kiểm (Ngoài-7, 8, 12)» nhưng chỉ kể ba số và Notes cũng chỉ có ba. Vế (ii), (iii), (iv), (v), (vi) khớp nguồn: 41 tệp trong khối INIT-CI-COPY-LIST, mục bấm gộp NM8 nói là đổi hành vi mặc định không qua khoá, các số trong bảng khớp so-lieu.md, dòng gate1 khớp.
    - operational-feasibility: FAIL — Vế (i) sai ở mục NM8: câu «bốn mục về độ chắc của bài kiểm (Ngoài-7, 8, 12)» chỉ kể ba Ngoài-, và Notes của hồ sơ cũng có đúng ba mục ấy. Vế (iii) sai ở NM7: bullet «Nửa làm-xong → ký rỗng… (NM9, NM7, NM12)» gán cả ba cho `suites_from_ci`, trong khi do-dong-1.md nói làm-xong của NM7 không tách được vì hợp đồng đi `implemented` ↔ lượt chấm sáu lần, và so-lieu.md chỉ gán lý do kia cho NM9 và NM12. Các vế (ii), (iv), (v), (vi) khớp nguồn.
    - spec-alignment: FAIL — Vế (i) sai ở phần giới hạn kể. Mục NM7 viết «Ngoài-15 chủ kho chọn "chấp nhận, không sửa"» và «Mười chín mục Known limits chọn ở Cổng Bằng chứng»; sổ gate2 của lenh-gop-khong-chan-vi-do-san ghi cả 20 dòng là «máy tự định tuyến theo đề xuất S4», kể cả dòng Ngoài-15 (d-20261211T073944Z-40), và hồ sơ này là machine-cleared nên không có lượt chọn của chủ kho. Mục NM8 viết «bốn mục về độ chắc của bài kiểm (Ngoài-7, 8, 12)» mà chỉ nêu ba số. Cùng mục ấy kể «đợt tắt tự gộp có thể có mục thừa» (Ngoài-4, 6), còn Notes ghi Ngoài-4 «đã sửa ở lượt 5». Năm vế còn lại khớp: tập tám hồ sơ, danh sách PR, bảng năm dòng, khối INIT-CI-COPY-LIST, ba khoá cùng giá, mục bấm gộp ghi rõ là đổi hành vi mặc định không qua khoá, dòng khoá k/N, dòng hiệu chuẩn 0 / 1 và dòng gate1.
  required_evidence:
    - Sửa câu trong mục NM7 của CHANGELOG.md (mục «## 3.8.0») cho khớp _acceptance/lenh-gop-khong-chan-vi-do-san/decisions.jsonl dòng d-20261211T073944Z-40: Ngoài-15 là máy định tuyến «chấp nhận, không sửa», không phải chủ kho chọn; câu «Mười chchín mục Known limits chọn ở Cổng Bằng chứng» cũng phải nói là máy định tuyến. Hoặc chỉ ra dòng decided_by của Manh Phan cho Ngoài-15 trong chính tệp đó.
    - Sửa câu «bốn mục về độ chắc của bài kiểm (Ngoài-7, 8, 12)» trong mục NM8 của CHANGELOG.md thành «ba mục» hoặc liệt kê đủ bốn số. Nguồn đối chiếu: _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/contract.md Notes và decisions.jsonl dòng d-20261211T225050Z-39 đến d-20261211T225050Z-44.
    - Sửa bullet «Nửa làm-xong → ký rỗng ở bộ đo cho ba hồ sơ (NM9, NM7, NM12)» trong CHANGELOG.md: tách NM7 ra với lý do riêng (hợp đồng đi `implemented` ↔ lượt chấm sáu lần, không tách được mốc làm-xong), như _acceptance/release-3-8-0/do-dong-1.md dòng 63 và so-lieu.md dòng 43; hoặc hồ sơ mốc ghi rõ vì sao gộp chung cả ba.
    - Mục NM8 trong CHANGELOG.md, ở «Đổi gì» và «Ai bị ảnh hưởng», nên nêu điều kiện sinh mục mà _acceptance/release-3-8-0/contract.md (Context, «Một đổi hành vi mặc định») và AC-6 của pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh khai: đợt bật tự gộp, CI đầu PR xanh, khoá gộp trống.
  human_override:  # chi nguoi ghi

### Bộ test đọc từ CI

Lượt CI 49064976953 trên a8adb73f03c1a6f58ba4fb3d1e884d9d5b2af610 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-49064976953-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-13T04:34:08.037Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7)
  run_id: ci-49064976953-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-13T04:34:08.037Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7)
  run_id: ci-49064976953-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-13T04:34:08.037Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 4/7, tests · scripts mjs 1/7, tests · scripts mjs 3/7, tests · scripts mjs 5/7, tests · scripts mjs 6/7, tests · scripts mjs 2/7, tests · scripts mjs 7/7)
  run_id: ci-49064976953-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-13T04:34:08.037Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-49064976953-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-13T04:34:08.037Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-49064976953-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-13T04:34:08.037Z
- khoá executors.test.plugins_vung_2: đỏ — «tests · plugins vung 2» failure
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-49064976953-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-13T04:34:08.037Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-49064976953-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-13T04:34:08.037Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-49064976953-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-13T04:34:08.037Z

## Known limits

## Ngoài hợp đồng

## Analyst

none — mọi eval feature deu red tren baseline (co phan biet): khong ap dung, vi khong eval nao do duoc baseline; xem «Baseline khong do» ben duoi. Khong co eval nao duoc xac nhan green tren ca hai phia.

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

Round 1: E2b, E2g failed — E2b: mảnh mjs:1/3 còn 1 ca đỏ (49 qua, 1 hỏng); E2g: ca P161 «strip-md giu duong dan + ma tran toan phan» đỏ ở vùng 2 của suite plugins. E8: hội đồng đề xuất hỏng vì CHANGELOG kể sai về Ngoài-15 (máy định tuyến chứ không phải chủ kho chọn), «bốn mục» chỉ có ba số, và NM7 gộp nhầm vào bullet nửa làm-xong → ký. Returned to implementation.
