---
schema_version: 2
feature_slug: release-3-12-0
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 45bdc4ba2cd8f7a0db71dda2a5685769e574f72c
human_signoff: Manh Phan 2026-12-31 — ký lượt chấm 1; cắt/hoãn đồng ý cắt; Treo phê hết; gộp khi CI xanh
ci_run: 52926303788 45bdc4ba2cd8f7a0db71dda2a5685769e574f72c
---

# Evidence Report: release-3-12-0

| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E1 | AC-1 | test | PASS |
| E2e | AC-2 | test | PASS |
| E2h | AC-2 | test | PASS |
| E2j | AC-2 | script | PASS |
| E2k | AC-2 | test | PASS |
| E3 | AC-3 | script | PASS |
| E4 | AC-4 | script | PASS |
| E5 | AC-5 | script | PASS |
| E6 | AC-6 | script | PASS |
| E7 | AC-7 | judgment | PASS (đề xuất của hội đồng, 2/3 phiếu; 1 phiếu chưa chắc) |
| E8 | AC-8 | test | PASS |
| E9 | AC-9 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-release-3-12-0-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-31T07:49:08Z
  output: |
    Results: all plugin tests passed

- eval: E2h
  run_id: minted-release-3-12-0-E2h-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-31T07:49:08Z
  output: |
    Results: all plugin tests passed

- eval: E2e
  run_id: minted-release-3-12-0-E2e-r1
  exit_code: 0
  baseline: green
  verifier: config:executors.test.hooks
  verified_at: 2026-12-31T07:49:08Z
  output: |
    Results: 71 passed, 0 failed

- eval: E2j
  run_id: minted-release-3-12-0-E2j-r1
  exit_code: 0
  baseline: green
  verifier: config:executors.script.product_map
  verified_at: 2026-12-31T07:49:08Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.

- eval: E2k
  run_id: bm5hs2f3v
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.dieu_phoi
  verified_at: 2026-12-31T07:49:08Z
  note: Đoạn đuôi thu được bị cắt trước dòng tổng kết «# fail 0» mà eval mong đợi. Căn cứ đạt là mã thoát của lệnh (chạy với pipefail); báo cáo không có bản chép của dòng tổng kết. Phiên chính bổ sung từ nhật ký trọn của chính lần chạy này: «# pass 1122 · # fail 0 · # skipped 0 · # todo 0».
  output: |
    ok 112 - DP1-01 cai-la-du|ok 113 - DP1-01-do doi-ten-tep|ok 114 - DP1-01-do dao-lenh|ok 115 - DP1-02 chieu-im|ok 116 - DP1-02 ngoai-git|    ok 1 - DP1-02-duong chan-s4|    ok 2 - DP1-02-duong nhip|    ok 3 - DP1-02-duong cho-nguoi|    ok 4 

- eval: E3
  run_id: minted-release-3-12-0-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-12-0/chay.sh
  verified_at: 2026-12-31T07:49:08Z
  output: |
    XANH: hai tập bằng nhau

- eval: E4
  run_id: minted-release-3-12-0-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-12-0/chay.sh
  verified_at: 2026-12-31T07:49:08Z
  output: |
    XANH: diagram-design không đổi, giữ số

- eval: E5
  run_id: minted-release-3-12-0-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-12-0/chay.sh
  verified_at: 2026-12-31T07:49:08Z
  output: |
    XANH: hai gói chỉ đổi dòng version

- eval: E6
  run_id: minted-release-3-12-0-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-12-0/chay.sh
  verified_at: 2026-12-31T07:49:08Z
  output: |
    XANH: đúng 3 tệp đổi như ghi chú 3.12.0 kể

- eval: E8
  run_id: minted-release-3-12-0-E8-r1
  exit_code: 0
  baseline: green
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2026-12-31T07:49:08Z
  note: Lệnh kiểm bản cài hai lần, HEAD trước rồi thẻ mới nhất (v3.11.0), và lấy mã thoát xấu hơn. Đoạn đuôi chỉ còn dòng tổng kết của lần sau; dòng tổng kết của HEAD mà AC-8 nêu không nằm trong đoạn chép. Phiên chính bổ sung từ nhật ký trọn của chính lần chạy này: «[kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — HEAD (45bdc4ba) cài đúng tag».
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.11.0 (cf27e607) cài đúng tag

- eval: E9
  run_id: minted-release-3-12-0-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-12-0/chay.sh
  verified_at: 2026-12-31T07:49:08Z
  output: |
    PASS: [VC8] mọi hạt giống có ô (ba chân, vũ trụ ≥ 13); 7 stub sống, mỗi stub đúng MỘT ô (không ghim chặng)

- eval: E7
  judged_by: hội đồng ba người chấm (ngữ cảnh mới)
  verdict: PASS
  rationale: Đề xuất của hội đồng là đạt, hai phiếu đạt và một phiếu chưa chắc. Cả ba phiếu chép đủ dưới đây; đây là đề xuất, người quyết ở Cổng Bằng chứng.
  votes:
    - domain-correctness: PASS — Sáu vế đều khớp nguồn: hai mục con đúng hợp đồng, README và các giới hạn ghi ở Notes; đoạn mở, bước nhận (khớp mục 3.11.0), bảng năm dòng số (cộng lại từ hai usage-report khớp), điều kiện tin cậy, dự báo, căn cứ số và kho nhận đều đúng nguồn. Ghi chú không chặn: mục #160 không nhắc hai chỗ hở mà sổ quyết định cho vào hạt giống lúc ký (Ngoài-3/9: mục mang sang mất phần mô tả và số dòng; Ngoài-7: tệp thước sửa chưa commit vẫn giữ màu xanh cũ), vì chúng không nằm trong danh sách giới hạn của hợp đồng.
    - operational-feasibility: UNCERTAIN — Vế (ii), (iii), (v), (vi) và các con số đối được ở vế (iv) đều khớp nguồn. Vế (i) còn một câu khẳng định toàn phần trong mục con #160, «Mỗi eval không được mang có một dòng `s4-args: <mã> không mang sang — <lý do>`», mà không nguồn nào trong đầu vào nói: hợp đồng chỉ đòi in lý do ở các ca AC-3, AC-4, AC-10, nên tôi không xác nhận được câu ấy không rộng hơn vật. Kèm một điểm nhỏ ở vế (iv): «15 g 19» không có trong `do-dong-1.md` và không được ghi «đếm tay», trong khi đoạn dẫn bảng nói dòng 1 là máy đo trừ các ô ghi «đếm tay».
    - spec-alignment: PASS — Cả sáu vế của AC-7 khớp nguồn: hai mục con đúng AC, README và giới hạn đã ký; tập hồ sơ, gói và phần nhận (kể cả đường lên thẳng từ v3.10.0, khớp mục 3.11.0) đúng; số token, phút máy, lượt gọi người, điều kiện tin cậy, dự báo và căn cứ S1 khớp usage-report, do-dong-1.md, Notes, design và decisions.jsonl. Ghi chú nhỏ không đổi phán quyết: ô phụ «15 g 19» không có trong do-dong-1.md mà không gắn «đếm tay», và câu «Mỗi eval không được mang có một dòng lý do» khái quát hơn ba ví dụ ở AC-3, AC-4, AC-10.
  required_evidence:
    - Thêm `plugins/feature-loop/scripts/s4-args.mjs` và `plugins/feature-loop/scripts/carry-plan.mjs` (hoặc đầu ra stderr của một lượt `s4-args` có mang sang, gồm ca `--no-carry` và ca eval đỏ ở lượt trước) vào inputs của E7, cho thấy mọi eval không được mang đều in đúng dòng `s4-args: <mã> không mang sang — <lý do>`. Cách khác là sửa câu ở mục 3.12.0 của `CHANGELOG.md` cho chỉ còn các ca hợp đồng `luot-cham-khong-xanh-gia` nêu (AC-3, AC-4, AC-10).
    - Ở bảng năm dòng số của mục 3.12.0 trong `CHANGELOG.md`, ghi «đếm tay» cạnh ô «15 g 19», hoặc bổ sung vào `_acceptance/release-3-12-0/do-dong-1.md` số đo máy từ commit `5ef668155` tới chữ ký `f0272a1d`.
  human_override:  # chi nguoi ghi

### Bộ test đọc từ CI

Lượt CI 52926303788 trên 45bdc4ba2cd8f7a0db71dda2a5685769e574f72c — đọc bằng doc-ci.mjs; lượt chấm không chạy các khoá này tại máy.

- cmd: ci:executors.test.scripts_bash (tests · scripts bash)
  run_id: ci-52926303788-executors.test.scripts_bash
  exit_code: 0
  verified_at: 2026-12-31T08:44:31.150Z
- cmd: ci:executors.test.scripts_mjs_1 (tests · scripts mjs 5/7, tests · scripts mjs 1/7, tests · scripts mjs 6/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 7/7, tests · scripts mjs 4/7)
  run_id: ci-52926303788-executors.test.scripts_mjs_1
  exit_code: 0
  verified_at: 2026-12-31T08:44:31.150Z
- cmd: ci:executors.test.scripts_mjs_2 (tests · scripts mjs 5/7, tests · scripts mjs 1/7, tests · scripts mjs 6/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 7/7, tests · scripts mjs 4/7)
  run_id: ci-52926303788-executors.test.scripts_mjs_2
  exit_code: 0
  verified_at: 2026-12-31T08:44:31.150Z
- cmd: ci:executors.test.scripts_mjs_3 (tests · scripts mjs 5/7, tests · scripts mjs 1/7, tests · scripts mjs 6/7, tests · scripts mjs 2/7, tests · scripts mjs 3/7, tests · scripts mjs 7/7, tests · scripts mjs 4/7)
  run_id: ci-52926303788-executors.test.scripts_mjs_3
  exit_code: 0
  verified_at: 2026-12-31T08:44:31.150Z
- cmd: ci:executors.test.hooks (tests · hooks + workflows + ban do)
  run_id: ci-52926303788-executors.test.hooks
  exit_code: 0
  verified_at: 2026-12-31T08:44:31.150Z
- cmd: ci:executors.test.plugins_vung_1 (tests · plugins vung 1)
  run_id: ci-52926303788-executors.test.plugins_vung_1
  exit_code: 0
  verified_at: 2026-12-31T08:44:31.150Z
- cmd: ci:executors.test.plugins_vung_2 (tests · plugins vung 2)
  run_id: ci-52926303788-executors.test.plugins_vung_2
  exit_code: 0
  verified_at: 2026-12-31T08:44:31.150Z
- cmd: ci:executors.test.plugins_vung_3 (tests · plugins vung 3)
  run_id: ci-52926303788-executors.test.plugins_vung_3
  exit_code: 0
  verified_at: 2026-12-31T08:44:31.150Z
- cmd: ci:executors.test.workflows (tests · hooks + workflows + ban do)
  run_id: ci-52926303788-executors.test.workflows
  exit_code: 0
  verified_at: 2026-12-31T08:44:31.150Z
- cmd: ci:executors.script.product_map (tests · hooks + workflows + ban do)
  run_id: ci-52926303788-executors.script.product_map
  exit_code: 0
  verified_at: 2026-12-31T08:44:31.150Z

## Known limits

## Ngoài hợp đồng

## Analyst

Eval không phân biệt (xanh ở cả HEAD lẫn baseline, tức canh hồi quy chứ không chứng minh riêng cho mốc này):

- E2e — `bash tests/hooks/run-tests.sh`
- E2j — `node plugins/acceptance-gate/scripts/product-map.mjs --root . --check`
- E8 — `node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc`

### Baseline khong do

- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash -c 'set -o pipefail; node --test --test-reporter=tap "tests/dieu-phoi/**/*.test.mjs" 2>&1 | grep -E "^ *(not )?ok [0-9]+ - DP1-|^ *not ok|^# (pass|fail|skipped|todo) " | paste -sd"|" -': baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash _acceptance/release-3-12-0/chay.sh cua-so: bo qua baseline: tep _acceptance/release-3-12-0/chay.sh co o cay dang kiem nhung chua co o merge-base 8760f7c2048f81e6b63fada6cb5ef818a22f6827 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-12-0/chay.sh dd-giu: bo qua baseline: tep _acceptance/release-3-12-0/chay.sh co o cay dang kiem nhung chua co o merge-base 8760f7c2048f81e6b63fada6cb5ef818a22f6827 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-12-0/chay.sh goi-doi: bo qua baseline: tep _acceptance/release-3-12-0/chay.sh co o cay dang kiem nhung chua co o merge-base 8760f7c2048f81e6b63fada6cb5ef818a22f6827 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-12-0/chay.sh lop-chep: bo qua baseline: tep _acceptance/release-3-12-0/chay.sh co o cay dang kiem nhung chua co o merge-base 8760f7c2048f81e6b63fada6cb5ef818a22f6827 — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-12-0/chay.sh vc8: bo qua baseline: tep _acceptance/release-3-12-0/chay.sh co o cay dang kiem nhung chua co o merge-base 8760f7c2048f81e6b63fada6cb5ef818a22f6827 — eval moi, chay tren code cu khong phan biet gi

## Variance

none — mọi eval chạy một lần, không eval nào cho kết quả lẫn lộn.

## Iterations

Round 1: mọi eval máy đạt; E7 được hội đồng đề xuất đạt (hai phiếu đạt, một phiếu chưa chắc). Hai lần chấm bị dừng trước đó để nhường máy không có phán quyết nên không tính là round.
