# Thước «ký → gộp» đọc được hàng có commit sau chữ ký — kế hoạch thi công

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** `soDoGop` trả đủ giờ ký, giờ gộp, số phút và số lần kéo nhánh chính cho hồ sơ có commit sau chữ ký; hồ sơ thước
đang đọc đúng ra đúng số cũ.

**Architecture:** một nhát sửa ở câu tìm hậu duệ của commit ký trong `do-gop.mjs`: `--first-parent` → `--topo-order`
(giữ `--reverse --ancestry-path`, giữ bộ lọc theo lối cha-đầu `chaDau`). Không đổi lệnh đếm, bộ phát lịch hay cấu hình.

**Tech Stack:** Node ESM, `node:test`, git thật dựng trong ca.

**Spec:** `docs/superpowers/specs/2026-12-11-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-design.md` ·
hợp đồng `_acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/contract.md` (đã duyệt 2026-12-11).

## Global Constraints

- Vùng: `plugins/dispatch/scripts/do-gop.mjs`, tệp ca mới, hồ sơ của vòng, design doc, kế hoạch này.
- Chuỗi `['rev-list', '--first-parent', nhanh]` và `.find((x) => chaDau.has(x));` giữ nguyên (bộ thử phá cũ tiêm vào đó).
- Không thêm khoá cấu hình, cờ lệnh; không đổi `dem.mjs`.
- Bản gốc vòng cho AC-3: `65b4ce4a1`.

## Review Focus

1. Commit sau commit gộp mang giờ sớm hơn — chọn theo đồ thị (AC-6).
2. Hàng chưa gộp khi máy đứng trên nhánh của hàng — phải đọc `origin/<nhánh chính>` (AC-4).
3. Gộp sớm trước giờ ký — không được nhận (AC-5).
4. Squash và ký thẳng nhánh chính — số cũ giữ nguyên (AC-3c, AC-3d).
5. Bộ thử phá cũ vẫn áp được trên bản sửa (E8).

---

### Task 1: Tệp ca đỏ trước

**Files:** Create `tests/dieu-phoi/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky.test.mjs`

- [ ] Viết 14 ca: `AC-n <tên>` và `AC-n-do <nhát tiêm>` đúng bảng `rang/chay.sh`; kho git thật do mã dựng (`dungKho(hinh)`),
  ca «-do» nạp bản sao TRỌN `plugins/dispatch` bị tiêm một chỗ, bản lành phải qua hàm kiểm trước, ghim thông điệp.
- [ ] Chạy `node --test tests/dieu-phoi/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky.test.mjs` trên mã cũ — kỳ vọng
  đỏ ở AC-1, AC-2, AC-3, AC-5, AC-6, AC-7 (và ca «-do» tương ứng) với đúng thông điệp của hàm kiểm; AC-4 xanh.
- [ ] Commit `test(dieu-phoi): ca đỏ cho thước ký → gộp có commit sau chữ ký`.

### Task 2: Nhát sửa

**Files:** Modify `plugins/dispatch/scripts/do-gop.mjs` (câu `rev-list` tìm hậu duệ + chú thích)

- [ ] `'--first-parent', '--reverse', '--ancestry-path'` → `'--topo-order', '--reverse', '--ancestry-path'`.
- [ ] Chạy tệp ca mới — 14/14 xanh; chạy `tests/dieu-phoi/loi/do-gop.test.mjs` + `tests/dieu-phoi/ky-den-gop-mutants.test.mjs`
  — fail 0.
- [ ] Commit `fix(dieu-phoi): thước ký → gộp tìm commit gộp trên cả đồ thị, chọn theo thứ tự topo`.
