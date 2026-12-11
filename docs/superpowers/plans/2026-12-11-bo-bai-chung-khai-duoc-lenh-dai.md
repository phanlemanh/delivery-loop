# Kế hoạch thi công — bo-bai-chung-khai-duoc-lenh-dai

Hồ sơ: `_acceptance/bo-bai-chung-khai-duoc-lenh-dai/` (Cổng Phạm vi đã duyệt 11/12) · thiết kế:
`docs/superpowers/specs/2026-12-11-bo-bai-chung-khai-duoc-lenh-dai-design.md`. Hạng T2. Thi công theo TDD: commit tệp ca
(đỏ) trước, commit vật sau.

## Nhiệm vụ

1. **Tệp ca đỏ** — `tests/workflows/bo-bai-chung-khai-duoc-lenh-dai.test.mjs` + `_acceptance/<slug>/rang/chay.sh`.
   Một tệp, chín phần theo AC, chọn phần bằng biến `BBC_AC=AC-n`; mỗi phép kiểm in `PASS: <tên>` / `FAIL: <tên>`; tên phép
   kiểm đúng như `evals.yaml` ghim. Bên viết chạy `s4-args.mjs` THẬT trên kho git mẫu do mã dựng; bên đọc chạy
   `acceptance-verify.js` THẬT qua `tests/workflows/harness.mjs` với tác tử giả. Gốc vòng = `git archive 65b4ce4a1 plugins`
   trọn thư mục. Mutant trên bản sao trọn `plugins/feature-loop` (bên viết) hay `srcOverride` (bên đọc); kim khớp đúng
   một lần. `chay.sh AC-n` đòi từng tên có dòng `PASS:` và 0 dòng `FAIL:`. Commit: `test(...)`, lúc này đỏ.
2. **Bên viết** — `plugins/feature-loop/scripts/s4-args.mjs`: đọc `feature_loop.suite_long_running` bằng
   `resolveConfigList`, kiểm khuôn/khoảng (khoảng `LONG_RUNNING` đã rút từ workflow), trùng khoá → dừng; khoá lạ và khoá
   đọc từ CI → một dòng stderr rồi bỏ qua; ra `suitesLongRunning: [{key, cmd, phut}]` với `cmd = suiteCommands[i]`, chỉ khi
   có phần tử.
3. **Bên đọc** — `plugins/feature-loop/workflows/acceptance-verify.js`: khai trường ở khối chú thích args; kiểm
   `suitesLongRunning` (mảng · object · `cmd` thuộc `suiteCommands` · `phut` nguyên trong khoảng) → BLOCKED `(args)` có tên;
   `cmdPhut` lấy max với phút của bộ bài; dry-run thêm `longRunningPerCommand` khi có lệnh dài.
4. **Sổ khoá + hướng dẫn** — một dòng `kb('feature_loop.suite_long_running', …)` ở `plugins/acceptance-gate/scripts/so-khoa.cjs`;
   sinh lại bảng khoá ở `GUIDE.md` bằng `so-khoa.cjs --bang`; thêm mục hướng dẫn cạnh mục `suite_paths` (bảy điều của E10).
5. **Kiểm tại máy (chỉ tệp ca của vòng + ca sổ khoá)** — chạy `rang/chay.sh AC-1..AC-9` và
   `tests/scripts/so-khoa.test.mjs`; bộ test toàn kho để CI chạy (luật đợt mục 28).

## Lựa chọn tải trọng

- Một tệp ca cho cả chín AC (không tách bên viết/bên đọc): vòng tròn AC-8 cần cả hai nửa trong cùng một tệp, và
  `chay.sh` chỉ cần một đường.
- Mutant bên viết chép trọn `plugins/feature-loop` (s4-args rút khối marker từ workflow cùng gói) — không chép danh sách
  tệp tay.
