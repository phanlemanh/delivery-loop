---
schema_version: 2
feature_slug: release-3-3-0
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: ad9f45ccac8f75772b0703f0ace95bdedc1cf2e4
human_signoff: Phan Le Manh 2026-11-29
---

# Evidence Report: release-3-3-0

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

## Evidence

- eval: E1
  run_id: minted-release-3-3-0-E1-r1
  exit_code: 0
  baseline: green
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-11-29T12:36:35Z
  output: |
    Results: all plugin tests passed

- eval: E2a
  run_id: minted-release-3-3-0-E2a-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_bash
  verified_at: 2026-11-29T12:36:35Z
  output: |
    Results: 841 passed, 0 failed

- eval: E2b
  run_id: b5eattxlf
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_1
  verified_at: 2026-11-29T12:36:35Z
  output: |
    Results: 48 passed, 0 failed

- eval: E2c
  run_id: minted-release-3-3-0-E2c-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_2
  verified_at: 2026-11-29T12:36:35Z
  output: |
    lệnh kết thúc sạch, không dòng thất bại

- eval: E2d
  run_id: minted-release-3-3-0-E2d-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_3
  verified_at: 2026-11-29T12:36:35Z
  output: |
    Results: 48 passed, 0 failed

- eval: E2e
  run_id: minted-release-3-3-0-E2e-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.hooks
  verified_at: 2026-11-29T12:36:35Z
  output: |
    Results: 71 passed, 0 failed

- eval: E2f
  run_id: minted-release-3-3-0-E2f-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_1
  verified_at: 2026-11-29T12:36:35Z
  output: |
    Results: all plugin tests passed

- eval: E2g
  run_id: minted-release-3-3-0-E2g-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_2
  verified_at: 2026-11-29T12:36:35Z
  output: |
    Results: all plugin tests passed

- eval: E2h
  run_id: minted-release-3-3-0-E2h-r1
  exit_code: 0
  baseline: green
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-11-29T12:36:35Z
  output: |
    Results: all plugin tests passed

- eval: E2i
  run_id: minted-release-3-3-0-E2i-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.workflows
  verified_at: 2026-11-29T12:36:35Z
  output: |
    Results: all workflow tests passed

- eval: E2j
  run_id: minted-release-3-3-0-E2j-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.script.product_map
  verified_at: 2026-11-29T12:36:35Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.

- eval: E3
  run_id: minted-release-3-3-0-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-3-0/chay.sh
  verified_at: 2026-11-29T12:36:35Z
  output: |
    XANH: hai tập bằng nhau

- eval: E4
  run_id: minted-release-3-3-0-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-3-0/chay.sh
  verified_at: 2026-11-29T12:36:35Z
  output: |
    XANH: diagram-design không đổi, giữ số

- eval: E5
  run_id: minted-release-3-3-0-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-3-0/chay.sh
  verified_at: 2026-11-29T12:36:35Z
  output: |
    XANH: hai gói chỉ đổi dòng version

- eval: E6
  run_id: minted-release-3-3-0-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-3-0/chay.sh
  verified_at: 2026-11-29T12:36:35Z
  output: |
    XANH: đúng 3 tệp đổi như ghi chú 3.3.0 kể

- eval: E7
  run_id: minted-release-3-3-0-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-3-0/chay.sh
  verified_at: 2026-11-29T12:36:35Z
  output: |
    XANH: 7/7 hồ sơ của chiến dịch ghim lại còn mới ở HEAD

- eval: E9
  run_id: minted-release-3-3-0-E9-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2026-11-29T12:36:35Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.2.0 (c3ecef50) cài đúng tag

### Judgment (E8)

Hội đồng đề xuất: PASS (hai phiếu PASS, một phiếu bất đồng). Eval judgment không chạy lệnh nên không có mã chạy trong run-log; không mint mã. Để trống human_override cho người quyết ở Cổng 2.

- eval: E8
  judged_by: judge panel (fresh context)
  verdict: PASS
  rationale: Hai trên ba lăng kính khớp nguồn; một lăng kính nêu lệch ở một câu của mục 3.3.0 (xem phiếu bên dưới).
  required_evidence:
    - (hội đồng đề xuất PASS; phiếu bất đồng bên dưới nêu bằng chứng sẽ đổi kết luận)
  human_override:  # chi nguoi ghi

Phiếu từng lăng kính:

- domain-correctness: PASS — Mục «## 3.3.0» của CHANGELOG khớp nguồn nó chép ở cả năm vế. Các dòng «Gốc:», gạch «Vật:» và câu trích Ngoài-4 là chữ nguyên của hai hợp đồng. Số giới hạn khớp Notes và các dòng gate2: 10 mục ghi Known limits ở va-loi-dot-nen; 12 mục ở xanh-phai-duoc-chung gồm 9 ghi Known limits, 2 chấp nhận, 1 hạt giống. Bảng năm dòng tính lại khớp (out-token, tỉ lệ vai trò, phút máy 197 và 211, giờ làm-xong/ký/gộp, trung vị 5 g 53 và 0 g 55, gọi người 3/0 và 3/1). Khối INIT-CI-COPY-LIST có 39 mục gồm đúng ba tệp lib/ đổi, năm điều của AC-8 (iii) và bốn giới hạn của AC-8 (iv) đều có, căn cứ chọn minor khớp Context.
- operational-feasibility: FAIL — Bảng năm dòng số, lớp chép CI (ba tệp lib trong 39 tệp) và số mục giới hạn khớp nguồn. Vế (3) về cổng trước-gộp sai một điểm: mục 3.3.0 viết «kể cả tệp dưới `_acceptance/` ngoài thư mục hồ sơ, như `_acceptance/config.yaml` … bằng chứng cũ là VIOLATION, chặn gộp». Dòng d-20261128T135116Z-22 trong decisions.jsonl của va-loi-dot-nen ghi `stale_files` bỏ qua mọi tệp `_acceptance/**`, nên đổi `_acceptance/config.yaml` không bao giờ thành VIOLATION ở phép bằng chứng cũ, hồ sơ chỉ «vào nhánh xét». Dòng ấy đã được phê ở gate2 (d-39 «Treo: phê hết»). Bằng chứng cần để đổi kết luận: (a) sửa câu ở gạch «Cổng trước-gộp xét lại hồ sơ đã ký…» (khoảng dòng 89-95 của CHANGELOG.md) cho đúng điều d-20261128T135116Z-22 ghi — đổi `_acceptance/config.yaml` chỉ kéo hồ sơ vào diện xét, không tự thành VIOLATION; chỉ tệp ngoài `_acceptance/` mới làm bằng chứng cũ thành VIOLATION; hoặc (b) một dòng sổ quyết định của va-loi-dot-nen có `supersedes` d-20261128T135116Z-22, hoặc kết quả chạy ca VN-05 config-yaml cho thấy PR chỉ đổi `_acceptance/config.yaml` ra VIOLATION.
- spec-alignment: PASS — Cả năm vế khớp nguồn. Gốc, Vật và giới hạn trích của hai hồ sơ đúng chữ hợp đồng (Ngoài-4 trích nguyên văn); số giới hạn khớp Notes và các dòng gate2. Bảng năm dòng khớp từng ô: round-tally PASS/REJECT/PASS và REJECT/REJECT/PASS; out-token 196 776 và 190 323; phút 197 và 211; gọi người 3/0 và 3/1; giờ 7g55, 0g10, 3g51, 1g40, 1 lần gộp nhánh. Lớp chép CI nêu đúng ba tệp lib/ trong 39 mục INIT-CI-COPY-LIST. Phần «Kho tiêu thụ làm gì khi nhận» có đủ năm điều và bốn giới hạn mang sang, ước lượng 98/1 554 (6,3 %) và 62 hồ sơ (26 %) khớp Notes. Một điểm nhỏ không đổi kết luận: ô «một mục trong hợp đồng» của va-loi-dot-nen lượt 1 đếm ít hơn run-log, nơi có hai finding inContract cùng AC-2.

## Known limits

## Ngoài hợp đồng

## Analyst

Eval không-phân-biệt (xanh trên cả HEAD lẫn baseline, chứng minh harness chứ không phải feature; nên viết lại để assert hành vi mới hoặc xác nhận là regression-guard có chủ ý):

- E1, E2h (lệnh `bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40'`): xanh cả hai phía. Chiều đỏ của E1 sống trong các đột biến của ca P200 chứ không ở việc chạy trên code cũ.

Baseline khong do:

- bash tests/scripts/run-tests.sh --manh bash: baseline vuot tran 180 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh mjs:1/3: baseline vuot tran 126 giay/lenh — da dung ca cay tien trinh; BLOCKED ha tang, khong phai ket qua cua code cu
- bash tests/scripts/run-tests.sh --manh mjs:2/3: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/scripts/run-tests.sh --manh mjs:3/3: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/hooks/run-tests.sh: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash tests/workflows/run-tests.sh: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- node plugins/acceptance-gate/scripts/product-map.mjs --root . --check: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay
- bash _acceptance/release-3-3-0/chay.sh cua-so: bo qua baseline: tep _acceptance/release-3-3-0/chay.sh co o cay dang kiem nhung chua co o merge-base 9a3a1ef8f8a93aaf2f2f7429c84efcb19846cdde — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-3-0/chay.sh dd-giu: bo qua baseline: tep _acceptance/release-3-3-0/chay.sh co o cay dang kiem nhung chua co o merge-base 9a3a1ef8f8a93aaf2f2f7429c84efcb19846cdde — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-3-0/chay.sh goi-doi: bo qua baseline: tep _acceptance/release-3-3-0/chay.sh co o cay dang kiem nhung chua co o merge-base 9a3a1ef8f8a93aaf2f2f7429c84efcb19846cdde — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-3-0/chay.sh lop-chep: bo qua baseline: tep _acceptance/release-3-3-0/chay.sh co o cay dang kiem nhung chua co o merge-base 9a3a1ef8f8a93aaf2f2f7429c84efcb19846cdde — eval moi, chay tren code cu khong phan biet gi
- bash _acceptance/release-3-3-0/chay.sh ghim-lai: bo qua baseline: tep _acceptance/release-3-3-0/chay.sh co o cay dang kiem nhung chua co o merge-base 9a3a1ef8f8a93aaf2f2f7429c84efcb19846cdde — eval moi, chay tren code cu khong phan biet gi
- node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc: het tran tong 480 giay cua lane baseline truoc khi toi lenh nay — khong chay

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: mọi eval máy xanh, hội đồng E8 đề xuất PASS (một lăng kính bất đồng, đã ghi ở trên); chưa có vòng trả về.
