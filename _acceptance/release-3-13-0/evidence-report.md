---
schema_version: 2
feature_slug: release-3-13-0
verdict: PENDING-JUDGMENT
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: e21bb107de5aeca03bfc597b3851c06c83835cf4
human_signoff:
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
| E9 | AC-9 | judgment | UNCERTAIN |
| E10 | AC-10 | test | PASS |

E9 chờ người quyết: cả ba giám khảo đề xuất không đạt (xem khối E9 bên dưới).

## Evidence

- eval: E1
  run_id: minted-release-3-13-0-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-13-0/chay.sh
  verified_at: 2027-01-01T13:23:06Z
  output: |
    XANH: ca TD-1 đạt
    __EXIT=0

- eval: E2
  run_id: minted-release-3-13-0-E2-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-13-0/chay.sh
  verified_at: 2027-01-01T13:23:06Z
  output: |
    XANH: ca TD-2 đạt
    __EXIT=0

- eval: E3
  run_id: minted-release-3-13-0-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-13-0/chay.sh
  verified_at: 2027-01-01T13:23:06Z
  output: |
    XANH: ca TD-3 đạt
    __EXIT=0

- eval: E4
  run_id: minted-release-3-13-0-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-13-0/chay.sh
  verified_at: 2027-01-01T13:23:06Z
  output: |
    XANH: ca TD-4 đạt
    __EXIT=0

- eval: E5
  run_id: minted-release-3-13-0-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2027-01-01T13:23:06Z
  output: |
    Results: all plugin tests passed
    __EXIT=0

- eval: E6a
  run_id: minted-release-3-13-0-E6a-r1
  exit_code: 0
  baseline: green
  verifier: config:executors.test.hooks
  verified_at: 2027-01-01T13:23:06Z
  output: |
    Results: 71 passed, 0 failed
    __EXIT=0

- eval: E6b
  run_id: minted-release-3-13-0-E6b-r1
  exit_code: 0
  baseline: green
  verifier: config:executors.script.product_map
  verified_at: 2027-01-01T13:23:06Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.
    __EXIT=0

- eval: E6c
  run_id: b9acrwgdz
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.dieu_phoi
  verified_at: 2027-01-01T13:23:06Z
  output: |
    ok 112 - DP1-01 cai-la-du|ok 113 - DP1-01-do doi-ten-tep|ok 114 - DP1-01-do dao-lenh|ok 115 - DP1-02 chieu-im|ok 116 - DP1-02 ngoai-git|    ok 1 - DP1-02-duong chan-s4|    ok 2 - DP1-02-duong nhip|    ok 3 - DP1-02-duong cho-nguoi|    ok 4
    __EXIT=0

- eval: E7
  run_id: minted-release-3-13-0-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-13-0/chay.sh
  verified_at: 2027-01-01T13:23:06Z
  output: |
    XANH: bản vá chỉ thêm trần bộ đệm và đổi số; cửa sổ chỉ đổi gói dispatch; đúng tập hồ sơ đã kể
    __EXIT=0

- eval: E8
  run_id: minted-release-3-13-0-E8-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-13-0/chay.sh
  verified_at: 2027-01-01T13:23:06Z
  output: |
    XANH: đúng 0 tệp đổi như ghi chú 3.13.0 kể
    __EXIT=0

- eval: E10
  run_id: minted-release-3-13-0-E10-r1
  exit_code: 0
  baseline: green
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2027-01-01T13:23:06Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.12.0 (5d38d52f) cài đúng tag
    __EXIT=0

- eval: E9
  judged_by: judge-subagent (fresh context)
  verdict: UNCERTAIN
  rationale: |
    Máy để người quyết. Đề xuất của hội đồng: FAIL (ba trên ba giám khảo, cùng ở vế (iii) của AC-9).
    - domain-correctness: FAIL — Vế (iii) sai ở câu «Giới hạn đã khai: ... Một tệp còn chạm trần thật»: theo DE_LAI của ca TD-4 và sổ quyết định (d-20270101T124742Z-5), ho-so-tom-tat.cjs cũng chạm trần ở khoảng 25 nghìn commit trên nhánh chính, nên người giữ kho cỡ ấy đọc mục 3.13.0 (cả dòng «Ai bị ảnh hưởng») sẽ không biết mình còn bị. Ngoài ra, câu «mở lại đợt hay nối lại để bản lõi mới vào <đợt>/loi/» thiếu bước dừng bộ phát lịch mà README gói Điều phối đòi (`dung` rồi `chay`); vế (iv) tính lại thì khớp.
    - operational-feasibility: FAIL — Vế (iii) sai: mục con bản vá viết «Một tệp còn chạm trần thật» và chỉ nêu kho bật `lo_trinh.chan`, trong khi danh sách để lại của ca TD-4 và dòng d-…-5 trong sổ quyết định ghi `ho-so-tom-tat.cjs` (lớp chép CI, để lại không vá) cũng chạm trần ở khoảng 25 nghìn commit trên nhánh chính. Người giữ kho đọc xong, kể cả câu «Kho dưới mức ấy không thấy gì đổi», không biết chỗ chưa vá thứ hai này; bảng năm dòng khớp `do-dong-1.md` và `usage-report.md`.
    - spec-alignment: FAIL — Vế (iii) sai: mục con bản vá trong CHANGELOG viết «Một tệp còn chạm trần thật» và chỉ nêu ca `lo_trinh.chan`, nhưng `d-20270101T124742Z-5` và `DE_LAI` trong ca quét ghi `acceptance-gate/scripts/ho-so-tom-tat.cjs` (để lại, chưa vá) cũng chạm trần ở khoảng 25 nghìn commit trên nhánh chính. Người giữ một kho cỡ ấy đọc xong sẽ không biết mình còn bị ảnh hưởng. Các số trong bảng năm dòng tính lại khớp `do-dong-1.md` và `usage-report.md`.
  required_evidence:
    - "domain-correctness: CHANGELOG.md mục 3.13.0, gạch «Giới hạn đã khai» của bản vá, nêu thêm rằng tệp lớp chép CI ho-so-tom-tat.cjs còn chạm trần ở khoảng 25 nghìn commit trên nhánh chính (nguồn: DE_LAI trong tests/workflows/tran-doc-danh-sach.test.mjs và decisions.jsonl d-20270101T124742Z-5), và gạch «Ai bị ảnh hưởng» không còn loại kho ấy."
    - "domain-correctness: CHANGELOG.md mục 3.13.0, gạch «Cài», ghi đúng cách nâng lõi đợt đang chạy theo plugins/dispatch/README.md khối BAT-KHOA-BA-BUOC (nâng gói, `dung`, rồi `chay`), hoặc một nguồn trong input cho thấy «nối lại» chép lõi mới cả khi bộ phát lịch còn sống."
    - "operational-feasibility: Mục «Giới hạn đã khai» của `## 3.13.0` trong CHANGELOG.md được sửa để nêu cả chỗ chạm trần thứ hai (dải tóm tắt hồ sơ, `ho-so-tom-tat.cjs`, kho khoảng 25 nghìn commit trên nhánh chính) thay cho «Một tệp còn chạm trần thật»; lấy câu chữ từ DE_LAI trong tests/workflows/tran-doc-danh-sach.test.mjs và dòng d-20270101T124742Z-5 của _acceptance/release-3-13-0/decisions.jsonl."
    - "operational-feasibility: Hoặc, nếu `ho-so-tom-tat.cjs` thật ra không chạm trần: bản sửa lý do trong DE_LAI (tests/workflows/tran-doc-danh-sach.test.mjs) kèm một dòng supersedes cho d-20270101T124742Z-5 trong decisions.jsonl, nêu căn cứ lời gọi rev-list đã bị chặn số dòng hoặc đã đặt trần."
    - "spec-alignment: Mục «Giới hạn đã khai» của mục con bản vá trong CHANGELOG.md được sửa để thôi nói «Một tệp còn chạm trần thật» và nêu thêm `ho-so-tom-tat.cjs` (lớp chép CI) còn chạm trần ở khoảng 25 nghìn commit trên nhánh chính, đúng `d-20270101T124742Z-5`. Có câu này thì vế (iii) đạt."
    - "spec-alignment: Hoặc bằng chứng rằng câu «khoảng 25 nghìn commit» sai: một lượt chạy `ho-so-tom-tat.cjs` trên kho mẫu có hơn 26 000 commit trên nhánh chính, thoát 0 và cho kết quả đủ, kèm sửa lý do trong `DE_LAI` của tests/workflows/tran-doc-danh-sach.test.mjs. Có nó thì câu «Một tệp» đứng được."
  human_override:  # chi nguoi ghi

## Known limits

- E6c: phần đầu ra giữ lại bị cắt trước dòng tổng kết «# fail 0» mà eval kỳ vọng; căn cứ xanh là mã thoát của lệnh chạy với pipefail.
- E10: đuôi đầu ra giữ lại chỉ có dòng tổng kết của lượt kiểm thẻ v3.12.0; dòng của HEAD không nằm trong phần giữ lại. Theo `cheDoLuotMoc` trong `tests/scripts/kiem-ban-cai.ca.mjs`, lệnh kiểm HEAD rồi kiểm thẻ và lấy mã thoát xấu hơn của hai lượt.
- E1, E4, E7: đuôi giữ lại chỉ có dòng kết, không có các dòng số phụ mà eval kỳ vọng (cỡ kho mẫu, số tệp quét, số chỗ thêm trần).
- `verified_at` của mọi khối lấy theo giờ soạn đầu vào lượt chấm (`generated_at` trong `s4-args.json`); kết quả máy không mang giờ riêng cho từng lệnh.

## Ngoài hợp đồng

- Hai phát hiện nằm ngoài phạm vi đã duyệt, chờ người quyết ở Cổng Bằng chứng, chi tiết trong `review-findings.md`: TD-2 chưa kiểm băm đúng ở kho trên trần; TD-4 miễn trừ theo cả tệp và dùng danh sách lệnh con đóng.

## Analyst

Eval không phân biệt (xanh trên cả HEAD lẫn baseline):

- E6a (`bash tests/hooks/run-tests.sh`): lưới hồi quy của AC-6, chứng minh suite hooks không vỡ chứ không chứng minh thay đổi của vòng; đọc như regression-guard có chủ ý.
- E6b (`node plugins/acceptance-gate/scripts/product-map.mjs --root . --check`): lưới hồi quy của AC-6, kiểm bản đồ và trang lộ trình khớp hồ sơ; đọc như regression-guard có chủ ý.
- E10 (`node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc`): cổng bản cài của lượt cắt mốc; xanh trên baseline nên không tự phân biệt được thay đổi của vòng.

Baseline không đo. Baseline khong do:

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

Round 1: mọi eval máy đạt (E1–E8, E10); E9 chờ người quyết, hội đồng đề xuất không đạt ở vế (iii) của AC-9.
