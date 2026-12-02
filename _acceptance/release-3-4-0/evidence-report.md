---
schema_version: 2
feature_slug: release-3-4-0
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: 7838141b50c530fc257d377a02fefd750ccea4bb
human_signoff: Phan Le Manh 2026-12-02
---

# Evidence Report: release-3-4-0

Vòng 1. Mọi eval máy đều xanh; còn một mục judgment (E8) hội đồng đề xuất không đạt, chờ người quyết ở Cổng Bằng chứng.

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
| E8 | AC-8 | judgment | PENDING-JUDGMENT |
| E9 | AC-9 | test | PASS |

## Evidence

- eval: E1
  run_id: minted-release-3-4-0-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-02T01:44:47Z
  output: |
    Results: all plugin tests passed

- eval: E2a
  run_id: minted-release-3-4-0-E2a-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_bash
  verified_at: 2026-12-02T01:44:47Z
  output: |
    Results: 841 passed, 0 failed

- eval: E2b
  run_id: minted-release-3-4-0-E2b-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_1
  verified_at: 2026-12-02T01:44:47Z
  output: |
    Results: 49 passed, 0 failed

- eval: E2c
  run_id: minted-release-3-4-0-E2c-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_2
  verified_at: 2026-12-02T01:44:47Z
  output: |
    Results: 49 passed, 0 failed

- eval: E2d
  run_id: minted-release-3-4-0-E2d-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_3
  verified_at: 2026-12-02T01:44:47Z
  output: |
    Results: 48 passed, 0 failed

- eval: E2e
  run_id: minted-release-3-4-0-E2e-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.hooks
  verified_at: 2026-12-02T01:44:47Z
  output: |
    Results: 71 passed, 0 failed

- eval: E2f
  run_id: minted-release-3-4-0-E2f-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_1
  verified_at: 2026-12-02T01:44:47Z
  output: |
    Results: all plugin tests passed

- eval: E2g
  run_id: minted-release-3-4-0-E2g-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_2
  verified_at: 2026-12-02T01:44:47Z
  output: |
    Results: all plugin tests passed

- eval: E2h
  run_id: minted-release-3-4-0-E2h-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-02T01:44:47Z
  output: |
    Results: all plugin tests passed

- eval: E2i
  run_id: minted-release-3-4-0-E2i-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.workflows
  verified_at: 2026-12-02T01:44:47Z
  output: |
    Results: all workflow tests passed

- eval: E2j
  run_id: minted-release-3-4-0-E2j-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.script.product_map
  verified_at: 2026-12-02T01:44:47Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.

- eval: E3
  run_id: minted-release-3-4-0-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-4-0/chay.sh
  verified_at: 2026-12-02T01:44:47Z
  output: |
    XANH: hai tập bằng nhau

- eval: E4
  run_id: minted-release-3-4-0-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-4-0/chay.sh
  verified_at: 2026-12-02T01:44:47Z
  output: |
    XANH: diagram-design không đổi, giữ số

- eval: E5
  run_id: minted-release-3-4-0-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-4-0/chay.sh
  verified_at: 2026-12-02T01:44:47Z
  output: |
    XANH: hai gói chỉ đổi dòng version

- eval: E6
  run_id: minted-release-3-4-0-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-4-0/chay.sh
  verified_at: 2026-12-02T01:44:47Z
  output: |
    XANH: đúng 5 tệp đổi như ghi chú 3.4.0 kể

- eval: E7
  run_id: minted-release-3-4-0-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-4-0/chay.sh
  verified_at: 2026-12-02T01:44:47Z
  output: |
    XANH: 11/11 hồ sơ của chiến dịch ghim lại còn mới ở HEAD

- eval: E9
  run_id: minted-release-3-4-0-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2026-12-02T01:44:47Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.3.0 (c3db0a5c) cài đúng tag

### Judgment

Đề xuất của hội đồng cho E8 là không đạt (ba trên ba lens); đây là đề xuất, người quyết ở Cổng Bằng chứng. Không khai input nên không có mục nào bị bỏ chấm.

- eval: E8
  judged_by: hội đồng judge (fresh context), ba lens
  verdict: PENDING-JUDGMENT
  rationale: Cả ba lens cùng chỉ ra một chỗ sai ở gạch «Lớp chép CI» của mục 3.4.0 trong CHANGELOG; các vế còn lại khớp nguồn.
  votes:
    - domain-correctness: FAIL — Vế (3), điều «lớp chép CI», sai. CHANGELOG viết «thiếu tệp ấy thì CI đọc cấu hình y như trước — không vỡ, nhưng không hiểu tên khoá mới». Nhưng khối INIT-CI-COPY-LIST của acceptance-init.md (dòng 177) nói ngược lại. Thiếu `scripts/so-khoa.cjs` thì tên cũ KHÔNG được đọc, khoá viết tên cũ tính là vắng, và với `do_san_tren_nen` thì cổng đóng, ghim mang nhãn thành VIOLATION. Chỉ kho đã dùng tên mới là không bị ảnh hưởng. Cả ba kho tiêu thụ đều viết tên cũ theo so-lieu.md, nên câu «như trước, không vỡ» nói rộng hơn phép đo AC-4 của V2a, vốn chỉ đối chứng trên cấu hình không có tên cũ. Các vế còn lại khớp nguồn: bốn mục con của bốn hồ sơ, số giới hạn, bảng năm dòng số, năm tệp và con số 40, k/N, dòng hiệu chuẩn và căn cứ minor.
    - operational-feasibility: FAIL — Vế (0) đúng cho cả bốn hồ sơ: Gốc, Vật, các câu trích và số giới hạn (8, 47 gồm 36 ghi, 3 chấp nhận và 8 mở mới, 23, 10) đều khớp hợp đồng và sổ quyết định. Vế (1) và (4) khớp so-lieu.md và do-dong-1.md. Vế (2) và (3) sai ở một câu của gạch «Lớp chép CI»: «thiếu tệp ấy thì CI đọc cấu hình y như trước — không vỡ, nhưng không hiểu tên khoá mới». Khối INIT-CI-COPY-LIST trong acceptance-init.md (dòng 177) nói ngược lại: thiếu `so-khoa.cjs` thì tên CŨ không được đọc, khoá viết tên cũ bị coi là vắng, và với `do_san_tren_nen` cổng đóng lại, ghim mang nhãn thành VIOLATION. Phạm vi thước của V2a AC-4 chỉ gồm cấu hình không có tên cũ, nên câu «y như trước» rộng hơn thước. Cả ba kho tiêu thụ đều viết tên cũ nên rơi đúng vào ca này.
    - spec-alignment: FAIL — Vế (2) sai ở hệ quả của tệp mới so-khoa.cjs. CHANGELOG viết «thiếu tệp ấy thì CI đọc cấu hình y như trước — không vvỡ, nhưng không hiểu tên khoá mới». Mục `so-khoa.cjs` trong INIT-CI-COPY-LIST của acceptance-init.md nói ngược lại. Thiếu tệp thì tên khoá CŨ không được đọc, và với `do_san_tren_nen` thì cổng đóng, ghim mang nhãn thành VIOLATION. Cả ba kho tiêu thụ đang viết tên cũ, nên đúng nhóm kho nhận bị lời ghi chú đánh lạc hướng. Các vế còn lại khớp nguồn: danh sách năm tệp (đủ `so-khoa.cjs`, khối có 40 mục), số giới hạn của bốn hồ sơ (8, 47, 23, 10), bảng năm dòng số, dòng k/N, dòng hiệu chuẩn 0/1, và các phạm vi ui-check, tên khoá, `gop --ngoai-hang`.
  required_evidence:
    - Sửa câu trong mục «Lớp chép CI» của mục «## 3.4.0» trong CHANGELOG.md cho đúng khối INIT-CI-COPY-LIST (plugins/acceptance-gate/commands/acceptance-init.md, dòng 177). Câu mới phải nói: thiếu so-khoa.cjs thì tên khoá cũ không được đọc, riêng do_san_tren_nen thì cổng đóng; kho đã dùng tên mới thì không ảnh hưởng. Khi đó E8 đổi thành đạt.
    - Hoặc một ca đo chạy pre-merge-check.sh của cây ở HEAD trên kho thử dùng tên cũ, bản chép CI thiếu so-khoa.cjs, in kết luận giống bản có tệp. Lấy từ tests/scripts/so-khoa.test.mjs hoặc `_acceptance/so-khoa-mot-nguon/rang/chay.sh AC-4`. Nếu ca xanh thì câu «như trước» được chứng, và dòng 177 của acceptance-init.md phải sửa cho khớp.
    - Bảng năm dòng số, cột 3: cộng theo hàng ra 1+3+1+0 = 5 trong khi dòng «Hạ tầng và đồ đo đốt 6 / 13» ghi 6. Cần ghi rõ lượt thứ sáu (lượt bị bác có P179 mà báo cáo đợt không gọi tên) là chưa gán hàng, hoặc gán nó vào một hàng. Lấy tại so-lieu.md mục «Dòng 3» và CHANGELOG.md bảng năm dòng.
    - Dòng 19 của so-lieu.md ghi `do-gop.mjs` rỗng ở cả bốn hồ sơ, nhưng do-dong-1.md hàng so-gioi-han-co-nguong cho `ky_den_gop_phut: 11`. CHANGELOG (ba hàng rỗng) đúng, còn nguồn so-lieu.md tự mâu thuẫn. Sửa cột `do-gop.mjs` hàng DL5 trong so-lieu.md.
  human_override: Phan Le Manh 2026-12-02 — Đạt

## Known limits

## Ngoài hợp đồng

## Analyst

none — moi eval feature deu red tren baseline (co phan biet). Lưu ý: không eval nào đo được baseline (mọi eval ghi n-a), nên dòng này chưa chứng minh phân biệt; lý do từng lệnh ở mục dưới.

### Baseline khong do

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
- bash _acceptance/release-3-4-0/chay.sh cua-so: bo qua baseline: tep _acceptance/release-3-4-0/chay.sh co o cay dang kiem nhung chua co o merge-base 6e43aa409a9981c964f020fae72b5362676fd63a — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-4-0/chay.sh dd-giu: bo qua baseline: tep _acceptance/release-3-4-0/chay.sh co o cay dang kiem nhung chua co o merge-base 6e43aa409a9981c964f020fae72b5362676fd63a — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-4-0/chay.sh goi-doi: bo qua baseline: tep _acceptance/release-3-4-0/chay.sh co o cay dang kiem nhung chua co o merge-base 6e43aa409a9981c964f020fae72b5362676fd63a — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-4-0/chay.sh lop-chep: bo qua baseline: tep _acceptance/release-3-4-0/chay.sh co o cay dang kiem nhung chua co o merge-base 6e43aa409a9981c964f020fae72b5362676fd63a — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-4-0/chay.sh ghim-lai: bo qua baseline: tep _acceptance/release-3-4-0/chay.sh co o cay dang kiem nhung chua co o merge-base 6e43aa409a9981c964f020fae72b5362676fd63a — eval moi, chay tren code cu khong phan biet gi
- node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: không eval máy nào hỏng; E8 (judgment) hội đồng ba lens đề xuất không đạt vì một câu của gạch «Lớp chép CI» trong CHANGELOG nói rộng hơn phép đo. Chờ người quyết ở Cổng Bằng chứng.
