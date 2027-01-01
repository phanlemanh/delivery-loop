---
schema_version: 2
feature_slug: release-3-13-0
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 39a78baaf1070d238281e640d25b84395956b9e7
human_signoff: Manh Phan 2027-01-01 — ký lượt chấm 2; Ngoài-1 tới Ngoài-4 ghi Known limits; cắt/hoãn đồng ý cắt; Treo phê hết; gộp khi CI xanh
ci_run: 53146694788 39a78baaf1070d238281e640d25b84395956b9e7
---

# Evidence Report: release-3-13-0

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2 | AC-2 | test | PASS |
| E3 | AC-3 | test | PASS |
| E4 | AC-4 | test | PASS |
| E5 | AC-5 | test | PASS |
| E6a | AC-6 | test | PASS |
| E6b | AC-6 | script | PASS |
| E6c | AC-6 | test | PASS |
| E7 | AC-7 | script | PASS |
| E8 | AC-8 | script | PASS |
| E9 | AC-9 | judgment | PASS |
| E10 | AC-10 | test | PASS |

E9 là mục phán xét: cả ba giám khảo đề xuất đạt (xem khối E9 bên dưới). Đề xuất của hội đồng không phải chữ của người.

## Evidence

- eval: E1
  run_id: minted-release-3-13-0-E1-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-13-0/chay.sh
  verified_at: 2027-01-01T13:42:45Z
  output: |
    XANH: ca TD-1 đạt
    __EXIT=0

- eval: E2
  run_id: minted-release-3-13-0-E2-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-13-0/chay.sh
  verified_at: 2027-01-01T13:42:45Z
  output: |
    XANH: ca TD-2 đạt
    __EXIT=0

- eval: E3
  run_id: minted-release-3-13-0-E3-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-13-0/chay.sh
  verified_at: 2027-01-01T13:42:45Z
  output: |
    XANH: ca TD-3 đạt
    __EXIT=0

- eval: E4
  run_id: minted-release-3-13-0-E4-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-13-0/chay.sh
  verified_at: 2027-01-01T13:42:45Z
  output: |
    XANH: ca TD-4 đạt
    __EXIT=0

- eval: E5
  run_id: minted-release-3-13-0-E5-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2027-01-01T13:42:45Z
  output: |
    Results: all plugin tests passed
    __EXIT=0

- eval: E6a
  run_id: minted-release-3-13-0-E6a-r2
  exit_code: 0
  baseline: green
  verifier: config:executors.test.hooks
  verified_at: 2027-01-01T13:42:45Z
  output: |
    Results: 71 passed, 0 failed
    __EXIT=0

- eval: E6b
  run_id: minted-release-3-13-0-E6b-r2
  exit_code: 0
  baseline: green
  verifier: config:executors.script.product_map
  verified_at: 2027-01-01T13:42:45Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.
    __EXIT=0

- eval: E6c
  run_id: minted-release-3-13-0-E6c-r2
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.dieu_phoi
  verified_at: 2027-01-01T13:42:45Z
  output: |
    ok 112 - DP1-01 cai-la-du|ok 113 - DP1-01-do doi-ten-tep|ok 114 - DP1-01-do dao-lenh|ok 115 - DP1-02 chieu-im|ok 116 - DP1-02 ngoai-git|    ok 1 - DP1-02-duong chan-s4|    ok 2 - DP1-02-duong nhip|    ok 3 - DP1-02-duong cho-nguoi|    ok 4
    __EXIT=0

- eval: E7
  run_id: minted-release-3-13-0-E7-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-13-0/chay.sh
  verified_at: 2027-01-01T13:42:45Z
  output: |
    XANH: bản vá chỉ thêm trần bộ đệm và đổi số; cửa sổ chỉ đổi gói dispatch; đúng tập hồ sơ đã kể
    __EXIT=0

- eval: E8
  run_id: minted-release-3-13-0-E8-r2
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-13-0/chay.sh
  verified_at: 2027-01-01T13:42:45Z
  output: |
    XANH: đúng 0 tệp đổi như ghi chú 3.13.0 kể
    __EXIT=0

- eval: E10
  run_id: minted-release-3-13-0-E10-r2
  exit_code: 0
  baseline: green
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2027-01-01T13:42:45Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.12.0 (5d38d52f) cài đúng tag
    __EXIT=0

- eval: E9
  judged_by: judge-subagent (fresh context)
  verdict: PASS
  rationale: |
    Đề xuất của hội đồng: PASS (ba trên ba giám khảo).
    - domain-correctness: PASS — Cả năm vế khớp nguồn: ba chỗ hỏng đúng với Context và TD-1…TD-3; mục #177 khớp AC-1…AC-7, README gói Điều phối và giới hạn đã ký; kho đọc biết mình có bị ảnh hưởng không, việc phải làm, số đo nào đổi và hai tệp còn chạm trần. Bảng năm dòng số khớp do-dong-1.md (1 g 52, 0 g 16), usage-report.md (cộng lại đúng 139 867; 25,0/56,3/18,7; 15,2/14,5) và sổ quyết định, có ghi «đếm tay»; căn cứ chọn số, kho nhận, ghim lại, điều kiện tin cậy, dự báo và dòng hiệu chuẩn khớp Notes và hợp đồng.
    - operational-feasibility: PASS — Cả năm vế khớp nguồn: ba chỗ hỏng đúng với Context và TD-1…TD-3; mục #177 khớp hợp đồng và README kèm giới hạn đã ký; kho đọc được mình có bị ảnh hưởng, phải làm gì, số nào đổi, hai chỗ chưa vá; số dòng 4–5 tính lại từ usage-report ra đúng (35 036 / 78 734 / 26 097; 15,2 · 14,5), ô đếm tay được ghi rõ; căn cứ số, dự báo và hiệu chuẩn khớp. Lưu ý không đổi phán quyết: câu hệ quả «vẫn trình được thẻ, không tự đẩy nhánh» ở chỗ hỏng thứ nhất và điều kiện (i) về workflows/agents không kiểm được trực tiếp từ các tệp Input.
    - spec-alignment: PASS — Cả năm vế của AC-9 đứng được: ba chỗ hỏng khớp Context và TD-1…TD-3; mục #177 khớp hợp đồng, README và nêu giới hạn đã ký; kho đọc xong biết ai bị ảnh hưởng, cần làm gì, số nào đổi, chỗ nào còn chưa vá. Bảng số tính lại khớp (1 g 52 · 0 g 16; 35 036 / 78 734 / 26 097 = 139 867; 15,2 · 14,5 phút) và phần (v) khớp Notes của gio-gop-ca-dot; hệ quả hạ nguồn của mã 3 (không tự đẩy nhánh, mở lại hồ sơ thì dừng) là diễn giải thêm, các input không đo riêng nhưng không trái chúng.
  human_override:  # chi nguoi ghi

### Bộ test đọc từ CI

Lượt CI 53146694788 trên 39a78baaf1070d238281e640d25b84395956b9e7 — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-53146694788-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2027-01-01T13:57:31.732Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 7/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 1/7)
  run_id: ci-53146694788-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2027-01-01T13:57:31.732Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 7/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 1/7)
  run_id: ci-53146694788-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2027-01-01T13:57:31.732Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 3/7, tests · scripts mjs 4/7, tests · scripts mjs 7/7, tests · scripts mjs 5/7, tests · scripts mjs 2/7, tests · scripts mjs 6/7, tests · scripts mjs 1/7)
  run_id: ci-53146694788-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2027-01-01T13:57:31.732Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-53146694788-executors.test.hooks
  exit_code: 0
  verified_at: 2027-01-01T13:57:31.732Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-53146694788-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2027-01-01T13:57:31.732Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-53146694788-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2027-01-01T13:57:31.732Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-53146694788-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2027-01-01T13:57:31.732Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-53146694788-executors.test.workflows
  exit_code: 0
  verified_at: 2027-01-01T13:57:31.732Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-53146694788-executors.script.product_map
  exit_code: 0
  verified_at: 2027-01-01T13:57:31.732Z

## Known limits

- E6c: phần đầu ra giữ lại bị cắt trước dòng tổng kết «# fail 0» mà eval kỳ vọng; căn cứ xanh là mã thoát của lệnh chạy với pipefail.
- E10: đuôi đầu ra giữ lại chỉ có dòng tổng kết của lượt kiểm thẻ v3.12.0; dòng của HEAD không nằm trong phần giữ lại. Theo `cheDoLuotMoc` trong `tests/scripts/kiem-ban-cai.ca.mjs`, lệnh kiểm HEAD rồi kiểm thẻ và lấy mã thoát xấu hơn của hai lượt.
- E1, E4, E7: đuôi giữ lại chỉ có dòng kết, không có các dòng số phụ mà eval kỳ vọng (cỡ kho mẫu, số tệp quét, số chỗ thêm trần).
- E9: một giám khảo ghi rằng câu hệ quả «vẫn trình được thẻ, không tự đẩy nhánh» và điều kiện (i) về workflows/agents không kiểm được trực tiếp từ các tệp đầu vào; một giám khảo khác ghi phần hệ quả hạ nguồn là diễn giải thêm, đầu vào không đo riêng.
- `verified_at` của mọi khối lấy theo giờ soạn đầu vào lượt chấm (`generated_at` trong `s4-args.json`); kết quả máy không mang giờ riêng cho từng lệnh.

## Ngoài hợp đồng

- Hai chỗ hở của bài kiểm nằm ngoài phạm vi đã duyệt, chờ người quyết ở Cổng Bằng chứng: TD-2 chưa kiểm băm có tính đủ tệp ở kho trên trần; TD-4 miễn trừ theo cả tệp và dùng danh sách lệnh con đóng. Cả hai được nêu ở lượt 1 và lượt 2, chi tiết trong `review-findings.md`.

## Analyst

Eval không phân biệt (xanh trên cả HEAD lẫn baseline):

- E6a (`bash tests/hooks/run-tests.sh`): lưới hồi quy của AC-6, chứng minh suite hooks không vỡ chứ không chứng minh thay đổi của vòng; đọc như regression-guard có chủ ý.
- E6b (`node plugins/acceptance-gate/scripts/product-map.mjs --root . --check`): lưới hồi quy của AC-6, kiểm bản đồ và trang lộ trình khớp hồ sơ; đọc như regression-guard có chủ ý.
- E10 (`node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc`): cổng bản cài của lượt cắt mốc; xanh trên baseline nên không tự phân biệt được thay đổi của vòng.

Baseline khong do:

- bash _acceptance/release-3-13-0/chay.sh TD-1: bo qua baseline: tep _acceptance/release-3-13-0/chay.sh co o cay dang kiem nhung chua co o merge-base c6a8c709d80da597c144f7558703953f38415a4d — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-13-0/chay.sh TD-2: bo qua baseline: tep _acceptance/release-3-13-0/chay.sh co o cay dang kiem nhung chua co o merge-base c6a8c709d80da597c144f7558703953f38415a4d — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-13-0/chay.sh TD-3: bo qua baseline: tep _acceptance/release-3-13-0/chay.sh co o cay dang kiem nhung chua co o merge-base c6a8c709d80da597c144f7558703953f38415a4d — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-13-0/chay.sh TD-4: bo qua baseline: tep _acceptance/release-3-13-0/chay.sh co o cay dang kiem nhung chua co o merge-base c6a8c709d80da597c144f7558703953f38415a4d — eval moi, chay tren code cu khong phan biet gi
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash -c 'set -o pipefail; node --test --test-reporter=tap "tests/dieu-phoi/**/*.test.mjs" 2>&1 | grep -E "^ *(not )?ok [0-9]+ - DP1-|^ *not ok|^# (pass|fail|skipped|todo) " | paste -sd"|" -': baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash _acceptance/release-3-13-0/chay.sh pham-vi: bo qua baseline: tep _acceptance/release-3-13-0/chay.sh co o cay dang kiem nhung chua co o merge-base c6a8c709d80da597c144f7558703953f38415a4d — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-13-0/chay.sh lop-chep: bo qua baseline: tep _acceptance/release-3-13-0/chay.sh co o cay dang kiem nhung chua co o merge-base c6a8c709d80da597c144f7558703953f38415a4d — eval moi, chay tren code cu khong phan biet gi

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: mọi eval máy đạt (E1–E8, E10); E9 chờ người quyết, cả ba giám khảo đề xuất không đạt ở vế (iii) của AC-9 (ghi chú phát hành nêu thiếu một chỗ còn chạm trần và cách đưa lõi mới vào đợt đang chạy). Ghi chú được sửa theo `d-20270101T133838Z-17`.

Round 2: mọi eval máy đạt (E1–E8, E10); E9 được cả ba giám khảo đề xuất đạt.
