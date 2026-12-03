---
schema_version: 2
feature_slug: release-3-5-0
verdict: PASS
failed_evals: []
reason:
verified_by: fresh-context verification subagent
enforcement_mode: strict
bypass_used: false
verified_commit: d6999eacc0875248209240577a15d59ba571e1cf
human_signoff: Phan Le Manh 2026-12-04 — ký lượt chấm 1; Ngoài-1 chấp nhận không sửa; Ngoài-2 đến Ngoài-4 ghi Known limits; Ngoài-5, Ngoài-6 mở hợp đồng mới (hạt giống); cắt/hoãn đồng ý cắt; Treo phê hết; gộp khi CI xanh
---

# Evidence Report: release-3-5-0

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
  run_id: minted-release-3-5-0-E1-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-03T20:16:51Z
  output: |
    Results: all plugin tests passed

- eval: E2a
  run_id: minted-release-3-5-0-E2a-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_bash
  verified_at: 2026-12-03T20:16:51Z
  output: |
    Results: 841 passed, 0 failed

- eval: E2b
  run_id: minted-release-3-5-0-E2b-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_1
  verified_at: 2026-12-03T20:16:51Z
  output: |
    Results: 49 passed, 0 failed

- eval: E2c
  run_id: minted-release-3-5-0-E2c-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_2
  verified_at: 2026-12-03T20:16:51Z
  output: |
    Results: 49 passed, 0 failed

- eval: E2d
  run_id: buiq232zw
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.scripts_mjs_3
  verified_at: 2026-12-03T20:16:51Z
  output: |
    Results: 49 passed, 0 failed

- eval: E2e
  run_id: minted-release-3-5-0-E2e-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.hooks
  verified_at: 2026-12-03T20:16:51Z
  output: |
    Results: 71 passed, 0 failed

- eval: E2f
  run_id: minted-release-3-5-0-E2f-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_1
  verified_at: 2026-12-03T20:16:51Z
  output: |
    Results: all plugin tests passed

- eval: E2g
  run_id: r1-l8-1-20261203201651
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_2
  verified_at: 2026-12-03T20:16:51Z
  output: |
    (Nhật ký của lượt chỉ chứa dòng thoát vì đầu ra grep đi vào tệp tác vụ, xem ghi chú.)

- eval: E2h
  run_id: minted-release-3-5-0-E2h-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.plugins_vung_3
  verified_at: 2026-12-03T20:16:51Z
  output: |
    Results: all plugin tests passed

- eval: E2i
  run_id: minted-release-3-5-0-E2i-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.workflows
  verified_at: 2026-12-03T20:16:51Z
  output: |
    Results: all workflow tests passed

- eval: E2j
  run_id: minted-release-3-5-0-E2j-r1
  exit_code: 0
  baseline: n-a
  verifier: config:executors.script.product_map
  verified_at: 2026-12-03T20:16:51Z
  output: |
    LO-TRINH.html khớp tệp ý định và hồ sơ.

- eval: E3
  run_id: minted-release-3-5-0-E3-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-5-0/chay.sh
  verified_at: 2026-12-03T20:16:51Z
  output: |
    XANH: hai tập bằng nhau

- eval: E4
  run_id: minted-release-3-5-0-E4-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-5-0/chay.sh
  verified_at: 2026-12-03T20:16:51Z
  output: |
    XANH: diagram-design không đổi, giữ số

- eval: E5
  run_id: minted-release-3-5-0-E5-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-5-0/chay.sh
  verified_at: 2026-12-03T20:16:51Z
  output: |
    XANH: ba gói chỉ đổi dòng version

- eval: E6
  run_id: minted-release-3-5-0-E6-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-5-0/chay.sh
  verified_at: 2026-12-03T20:16:51Z
  output: |
    XANH: đúng 1 tệp đổi như ghi chú 3.5.0 kể

- eval: E7
  run_id: minted-release-3-5-0-E7-r1
  exit_code: 0
  baseline: n-a
  verifier: _acceptance/release-3-5-0/chay.sh
  verified_at: 2026-12-03T20:16:51Z
  output: |
    XANH: 12/12 hồ sơ của chiến dịch ghim lại còn mới ở HEAD

- eval: E9
  run_id: r1-l16-1-20261203201651
  exit_code: 0
  baseline: n-a
  verifier: config:executors.test.kiem_ban_cai_moc
  verified_at: 2026-12-03T20:16:51Z
  output: |
    [kiem-ban-cai] TỔNG KẾT: ĐẠT 8/8 — v3.4.0 (a31a44a7) cài đúng tag

### Judgment

- eval: E8
  judged_by: hội đồng ba góc nhìn (fresh context), đề xuất PASS
  verdict: PASS
  rationale: Ba góc nhìn đều PASS, xem phiếu từng góc bên dưới. Không khai input nào ngoài ba hồ sơ, bảng năm dòng, gạch lớp chép CI, phần kho tiêu thụ làm gì khi nhận và dòng hiệu chuẩn.
  votes:
    - domain-correctness: PASS — Cả năm vế khớp nguồn. Mục con của ba hồ sơ chép đúng chữ Context, dòng feature và các trích «» của hợp đồng; số giới hạn (TC9 2+3, NV2 8: 5/1/2 cộng 2, TC7 9: 6/2/1 cộng 3) khớp Notes và sổ quyết định. Bảng năm dòng khớp so-lieu.md và do-dong-1.md (tổng 258 016 token, 231 phút, trung vị 3 g 00 và 0 g 11, 0/3 lượt hạ tầng đốt, đếm tay ghi rõ). Gạch lớp chép CI kể đúng một tệp `scripts/so-khoa.cjs`, có trong khối INIT-CI-COPY-LIST (40 tệp) và dặn kho nhận chép lại. Phần «Kho tiêu thụ làm gì khi nhận» nêu đủ năm điều đúng phạm vi tiêu chí, kể thẳng Ngoài-1 kèm `--no-carry` và đường lui không khai `carry_inputs`, Ngoài-3 (xanh cũ tới 7 ngày) và bốn đổi hành vi NV2 không qua khoá gỡ bằng `--chay-lai`. Dòng k/N kho bật và dòng hiệu chuẩn 0/1 khớp so-lieu.md, căn cứ chọn minor đúng Context.
    - operational-feasibility: PASS — Cả năm vế đều khớp nguồn. Câu gốc, gạch «Vật:» và giới hạn trích của ba hồ sơ đúng chữ hợp đồng. Số giới hạn (TC9 2+3, NV2 5+1+2 cộng 2, TC7 6+2+1 cộng 3) khớp Notes và sổ quyết định. Bảng năm dòng khớp `so-lieu.md` và `do-dong-1.md` (tổng 258 016 token, 231 phút, trung vị 3 g 00, 5/3 lượt gọi người). Gạch lớp chép CI kể đúng `scripts/so-khoa.cjs` trong khối INIT-CI-COPY-LIST (đếm được 40 tệp). Các gạch carry_inputs (Ngoài-1 và Ngoài-3, kèm `--no-carry`) và NV2 (bốn đổi hành vi không qua khoá, Ngoài-4 và Ngoài-6, `--chay-lai`) nói đúng phạm vi. Dòng khoá k/N và dòng hiệu chuẩn `0 / 1` khớp `so-lieu.md`, và căn cứ minor khớp Context.
    - spec-alignment: PASS — Đối chiếu cả năm vế với nguồn, không thấy chỗ sai. (0) Các câu gốc và gạch «Vật:» của ba hồ sơ, cùng các câu trích «…» (hồ sơ đỗ ở `implemented`, công cụ nâng bản giữa hai dãy, `suite_paths` thiếu một tệp), khớp từng chữ với hợp đồng. Số giới hạn khớp sổ quyết định: TC9 có 2 mục máy định tuyến, NV2 có 8 mục (5 ghi, 1 chấp nhận, 2 mở hợp đồng), TC7 có 9 mục (6 ghi, 2 chấp nhận, 1 mở hợp đồng) và đều cộng thêm các giới hạn khai sẵn trong Notes. (1) Bảng năm dòng khớp `so-lieu.md` và `do-dong-1.md`, các ô đếm tay đều ghi rõ là đếm tay. (2) Gạch «Lớp chép CI» kể đúng một tệp `scripts/so-khoa.cjs` trong khối INIT-CI-COPY-LIST của `acceptance-init.md` và nói kho nhận phải chép lại. (3) Đủ năm điều; điều `carry_inputs` nói thẳng Ngoài-1, đường lui `--no-carry` hoặc không khai, và Ngoài-3 (xanh cũ tới 7 ngày); điều NV2 liệt kê các đổi hành vi không qua khoá (Ngoài-4, Ngoài-6, gỡ bằng `--chay-lai`); câu «kho không khai thì như bản trước» của TC7 được giới hạn đúng ở phạm vi AC-7 của TC7. (4) Dòng k/N và dòng hiệu chuẩn `0 / 1` khớp `so-lieu.md`, căn cứ chọn số minor khớp Context của `release-3-5-0`.
  required_evidence:
    - (judge không nêu bằng-chứng-thiếu)
  human_override:  # chi nguoi ghi

## Known limits

## Ngoài hợp đồng

## Analyst

baseline: BLOCKED ha tang — lenh baseline khong chay dong nao (cong cu tu choi loi goi, hoac khong ghi duoc tep kich ban) — cong cu tra: «This session is isolated in the worktree /Users/manh-macmini/dev/delivery-loop/.claude/worktrees/release-moc-c, but this command is too complex to verify that it stays inside the worktree. Refusing to run it — a worktree-isolated session's »

Eval khong-phan-biet: khong do duoc o round nay (baseline bi chan ha tang, moi field baseline la n-a).

### Baseline khong do

- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': BLOCKED ha tang baseline: lenh baseline khong chay dong nao (cong cu tu choi loi goi, hoac khong ghi duoc tep kich ban) — cong cu tra: «This session is isolated in the worktree /Users/manh-macmini/dev/delivery-loop/.claude/worktrees/release-moc-c, but this command is too complex to verify that it stays inside the worktree. Refusing to run it — a worktree-isolated session's »
- bash tests/scripts/run-tests.sh --manh bash: BLOCKED ha tang baseline: lenh baseline khong chay dong nao (cong cu tu choi loi goi, hoac khong ghi duoc tep kich ban) — cong cu tra: «This session is isolated in the worktree /Users/manh-macmini/dev/delivery-loop/.claude/worktrees/release-moc-c, but this command is too complex to verify that it stays inside the worktree. Refusing to run it — a worktree-isolated session's »
- bash tests/scripts/run-tests.sh --manh mjs:1/3: BLOCKED ha tang baseline: lenh baseline khong chay dong nao (cong cu tu choi loi goi, hoac khong ghi duoc tep kich ban) — cong cu tra: «This session is isolated in the worktree /Users/manh-macmini/dev/delivery-loop/.claude/worktrees/release-moc-c, but this command is too complex to verify that it stays inside the worktree. Refusing to run it — a worktree-isolated session's »
- bash tests/scripts/run-tests.sh --manh mjs:2/3: BLOCKED ha tang baseline: lenh baseline khong chay dong nao (cong cu tu choi loi goi, hoac khong ghi duoc tep kich ban) — cong cu tra: «This session is isolated in the worktree /Users/manh-macmini/dev/delivery-loop/.claude/worktrees/release-moc-c, but this command is too complex to verify that it stays inside the worktree. Refusing to run it — a worktree-isolated session's »
- bash tests/scripts/run-tests.sh --manh mjs:3/3: BLOCKED ha tang baseline: lenh baseline khong chay dong nao (cong cu tu choi loi goi, hoac khong ghi duoc tep kich ban) — cong cu tra: «This session is isolated in the worktree /Users/manh-macmini/dev/delivery-loop/.claude/worktrees/release-moc-c, but this command is too complex to verify that it stays inside the worktree. Refusing to run it — a worktree-isolated session's »
- bash tests/hooks/run-tests.sh: BLOCKED ha tang baseline: lenh baseline khong chay dong nao (cong cu tu choi loi goi, hoac khong ghi duoc tep kich ban) — cong cu tra: «This session is isolated in the worktree /Users/manh-macmini/dev/delivery-loop/.claude/worktrees/release-moc-c, but this command is too complex to verify that it stays inside the worktree. Refusing to run it — a worktree-isolated session's »
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:1 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': BLOCKED ha tang baseline: lenh baseline khong chay dong nao (cong cu tu choi loi goi, hoac khong ghi duoc tep kich ban) — cong cu tra: «This session is isolated in the worktree /Users/manh-macmini/dev/delivery-loop/.claude/worktrees/release-moc-c, but this command is too complex to verify that it stays inside the worktree. Refusing to run it — a worktree-isolated session's »
- bash -c 'set -o pipefail; bash tests/plugins/run-tests.sh --manh vung:2 2>&1 | grep -E "FAIL|^Results:" | tail -n 40': BLOCKED ha tang baseline: lenh baseline khong chay dong nao (cong cu tu choi loi goi, hoac khong ghi duoc tep kich ban) — cong cu tra: «This session is isolated in the worktree /Users/manh-macmini/dev/delivery-loop/.claude/worktrees/release-moc-c, but this command is too complex to verify that it stays inside the worktree. Refusing to run it — a worktree-isolated session's »
- bash tests/workflows/run-tests.sh: BLOCKED ha tang baseline: lenh baseline khong chay dong nao (cong cu tu choi loi goi, hoac khong ghi duoc tep kich ban) — cong cu tra: «This session is isolated in the worktree /Users/manh-macmini/dev/delivery-loop/.claude/worktrees/release-moc-c, but this command is too complex to verify that it stays inside the worktree. Refusing to run it — a worktree-isolated session's »
- node plugins/acceptance-gate/scripts/product-map.mjs --root . --check: BLOCKED ha tang baseline: lenh baseline khong chay dong nao (cong cu tu choi loi goi, hoac khong ghi duoc tep kich ban) — cong cu tra: «This session is isolated in the worktree /Users/manh-macmini/dev/delivery-loop/.claude/worktrees/release-moc-c, but this command is too complex to verify that it stays inside the worktree. Refusing to run it — a worktree-isolated session's »
- bash _acceptance/release-3-5-0/chay.sh cua-so: BLOCKED ha tang baseline: lenh baseline khong chay dong nao (cong cu tu choi loi goi, hoac khong ghi duoc tep kich ban) — cong cu tra: «This session is isolated in the worktree /Users/manh-macmini/dev/delivery-loop/.claude/worktrees/release-moc-c, but this command is too complex to verify that it stays inside the worktree. Refusing to run it — a worktree-isolated session's »
- bash _acceptance/release-3-5-0/chay.sh dd-giu: BLOCKED ha tang baseline: lenh baseline khong chay dong nao (cong cu tu choi loi goi, hoac khong ghi duoc tep kich ban) — cong cu tra: «This session is isolated in the worktree /Users/manh-macmini/dev/delivery-loop/.claude/worktrees/release-moc-c, but this command is too complex to verify that it stays inside the worktree. Refusing to run it — a worktree-isolated session's »
- bash _acceptance/release-3-5-0/chay.sh goi-doi: BLOCKED ha tang baseline: lenh baseline khong chay dong nao (cong cu tu choi loi goi, hoac khong ghi duoc tep kich ban) — cong cu tra: «This session is isolated in the worktree /Users/manh-macmini/dev/delivery-loop/.claude/worktrees/release-moc-c, but this command is too complex to verify that it stays inside the worktree. Refusing to run it — a worktree-isolated session's »
- bash _acceptance/release-3-5-0/chay.sh lop-chep: BLOCKED ha tang baseline: lenh baseline khong chay dong nao (cong cu tu choi loi goi, hoac khong ghi duoc tep kich ban) — cong cu tra: «This session is isolated in the worktree /Users/manh-macmini/dev/delivery-loop/.claude/worktrees/release-moc-c, but this command is too complex to verify that it stays inside the worktree. Refusing to run it — a worktree-isolated session's »
- bash _acceptance/release-3-5-0/chay.sh ghim-lai: BLOCKED ha tang baseline: lenh baseline khong chay dong nao (cong cu tu choi loi goi, hoac khong ghi duoc tep kich ban) — cong cu tra: «This session is isolated in the worktree /Users/manh-macmini/dev/delivery-loop/.claude/worktrees/release-moc-c, but this command is too complex to verify that it stays inside the worktree. Refusing to run it — a worktree-isolated session's »
- node tests/scripts/kiem-ban-cai.ca.mjs --chi-luot-moc: BLOCKED ha tang baseline: lenh baseline khong chay dong nao (cong cu tu choi loi goi, hoac khong ghi duoc tep kich ban) — cong cu tra: «This session is isolated in the worktree /Users/manh-macmini/dev/delivery-loop/.claude/worktrees/release-moc-c, but this command is too complex to verify that it stays inside the worktree. Refusing to run it — a worktree-isolated session's »

## Variance

none — every multi-run eval is uniform

## Iterations

Round 1: mười bảy eval máy xanh và E8 do hội đồng ba góc nhìn đề xuất PASS; baseline không đo được vì hạ tầng chặn lệnh.
