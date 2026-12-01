# Sổ giới hạn có ngưỡng — kế hoạch thi công

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Lượt chấm tự ghi hàng sổ theo mã mục; P179 so theo hồ sơ thời mới; hạn, ngưỡng, bộ đếm quay lại; thẻ Cổng Bằng chứng in hàng quá hạn và lớp vượt ngưỡng.

**Architecture:** Một tệp `plugins/acceptance-gate/scripts/so-gioi-han.cjs` vừa là thư viện vừa là lệnh (`--write`, `--kiem`, `--dem`). Thẻ nạp nó lười khi kho khai `known_limits.ledger`. P179 và `tools/so-gioi-han.mjs` gọi nó. SKILL feature-loop thêm một khối marker chạy `--write` sau lượt chấm.

**Tech Stack:** Node (CJS), node:test, python3 (P179 heredoc), bash.

**Spec:** `docs/superpowers/specs/2026-12-01-so-gioi-han-co-nguong-design.md` · hợp đồng `_acceptance/so-gioi-han-co-nguong/contract.md` · `evals.yaml`.

## Global Constraints

- Sổ `docs/research/known-limits-ledger.tsv`: chỉ dòng 1 (header) được sửa — thêm `\tdue\titem_key`; mọi hàng dữ liệu giữ từng byte; hàng mới 10 cột.
- `_acceptance/config.yaml`: chỉ THÊM dòng (luật đợt §15).
- Không đổi số phiên bản; không ghim lại hồ sơ cũ.
- Tên khoá: `known_limits.ledger`, `known_limits.thresholds`, `known_limits.due_days`.
- Mã mục = `tieuDeGoc(title) + ' @ ' + tepGoc(file)` của `lib/out-of-contract.cjs`; tab đổi thành dấu cách.
- Ngày «hôm nay» đọc từ biến môi trường `SO_GIOI_HAN_NGAY` (YYYY-MM-DD) khi có, để ca tất định; vắng thì ngày UTC của máy.
- Mọi phép đo mới có cặp hai chiều trên cùng fixture (MEASURE-BIRTH-CLAUSE); fixture do code sinh; đường dẫn suy từ vị trí tệp.

## Review Focus

1. Review-findings đời cũ không có mục «Ngoài hợp đồng» nhưng có dòng «Đề xuất: known-limits» — đường đếm phải giữ đúng số P179 hôm nay (SG-03 doi-cu).
2. Tiêu đề mục chứa tab hay ký tự `|` — khoá vẫn một dòng TSV hợp lệ (SG-01 ghi-theo-ma, fixture có tab).
3. Sổ không kết thúc bằng xuống dòng — `--write` không dính hàng mới vào hàng cuối (SG-01).
4. Bảng ngưỡng có dòng rỗng / lớp lạ / số không hợp lệ — bỏ qua dòng hỏng, không sập thẻ (SG-05 chua-khai mở rộng: tệp ngưỡng có dòng hỏng).
5. Kho khai `known_limits.ledger` mà tệp sổ không tồn tại — `--write` thoát 2 có tên, thẻ cờ vàng, không sập (SG-02 khong-khoa mở rộng).

---

### Task 1: Thư viện + lệnh `so-gioi-han.cjs` (ghi theo mã, hạn, quay lại, kiểm, đếm)

**Files:** Create `plugins/acceptance-gate/scripts/so-gioi-han.cjs` · Create `tests/scripts/so-gioi-han.test.mjs` (ca SG-01, SG-03 phần lệnh, SG-04 han, SG-06).

**Interfaces — Produces:**
- `docSo(text) → { header: string[], rows: Row[] }`, `Row = { cols: string[], id, slug, sev, cls, status, closed_by, dup_of, note, due, item_key }`.
- `maMuc(finding) → string`.
- `mucCua(reviewFindingsText) → { keyed: {title, file, key, sev}[], demThem: number }` (demThem = dòng regex «Đề xuất: known-limits» trừ số mục đọc được).
- `cauHinh(root) → { ledger, thresholds, dueDays } | null` (đọc `_acceptance/config.yaml` bằng `resolveConfigKey` của `lib/evidence-core.cjs`).
- `ghiHang(root, slug, { ngay, ghi }) → { them: Row[], ly }`.
- `kiem(root) → { loi: string[], theoMa: number, theoTong: number, soHang: number }`.
- `dem(root, { ngay }) → { vuotNguong: {cls, song, max}[], quaHan: Row[], quayLai: {key, lan, dau}[], chuaKhaiNguong: boolean }`.
- CLI: `--root <r> --slug <s> [--write]` · `--root <r> --kiem` (thoát 1 khi lỗi, 2 khi không khai khoá) · `--root <r> --dem [--json]`.

- [ ] SG-01 ghi-theo-ma, chen-dau, -do dem-so-luong (đỏ trước)
- [ ] SG-04 han; SG-06 quay-lai, sau-chet, mang-sang, -do khong-dem (đỏ trước)
- [ ] Viết `so-gioi-han.cjs`; chạy `node --test tests/scripts/so-gioi-han.test.mjs` → xanh
- [ ] Commit

Phục vụ E1, E4 (vế hạn), E6 · independent: false.

### Task 2: Sổ, cấu hình kho kit, P179, móc

**Files:** Modify `docs/research/known-limits-ledger.tsv` (dòng 1) · Create `docs/research/known-limits-thresholds.tsv` (đóng băng số `song` mỗi lớp) · Append `_acceptance/config.yaml` (ba khoá) · Modify `tests/plugins/run-tests.sh` (P179 gọi `--kiem`, giữ đối chứng + mutant) · Modify `tools/so-gioi-han.mjs` (thân gọi `ghiHang`) · Modify `tests/scripts/tcg-so-gioi-han.test.mjs`, `tests/scripts/tcg-mutants.test.mjs` nếu chúng đọc phần đã dời.

- [ ] SG-02 kho-kit; SG-03 p179-xanh, -do xoa-hang, -do doi-cu, -do bat-bien, -do khong-khoa; SG-09 hang-cu, ben-doc, -do sua-hang-cu (đỏ trước)
- [ ] Đổi header, thêm khoá, bảng ngưỡng, P179, móc
- [ ] Verify: `node --test tests/scripts/so-gioi-han.test.mjs tests/scripts/tcg-so-gioi-han.test.mjs tests/scripts/tcg-mutants.test.mjs` và `bash tests/plugins/run-tests.sh --manh vung:3 2>&1 | grep -E "P17[79]|Results"` → xanh
- [ ] Commit

Phục vụ E2 (kho-kit), E3, E9.

### Task 3: Khối «Sổ giới hạn» trên thẻ Cổng Bằng chứng

**Files:** Modify `plugins/acceptance-gate/scripts/gate-card.js` (nạp lười `./so-gioi-han.cjs` khi `cauHinh(root)` khác null và hồ sơ chưa có chữ ký người; khối in: dòng quá hạn ≤5 hàng cũ nhất, dòng lớp vượt `L: n / m`, dòng vàng «chưa khai ngưỡng», tổng quay lại) · `tests/scripts/so-gioi-han.test.mjs` (SG-04 the-qua-han, -do; SG-05 nguong, chua-khai, the-moc, -do; SG-08 khong-khoa-byte, da-ky, -do).

- [ ] Ca đỏ trước; sửa gate-card; ca xanh; `LMCMS_ONLY=LM20 node tests/scripts/gate-card-lmcms.test.mjs` xanh
- [ ] Commit

Phục vụ E4, E5, E8.

### Task 4: Sổ khoá + GUIDE

**Files:** Modify `plugins/acceptance-gate/scripts/so-khoa.cjs` (ba dòng: ledger `khai-bao`, thresholds `chinh-sach`, due_days `chinh-sach`) · Modify `GUIDE.md` (bảng từ `--bang`) · tests SG-07.

- [ ] SG-07 đỏ trước; thêm dòng; `node plugins/acceptance-gate/scripts/so-khoa.cjs --root . --kiem` thoát 0; `node --test tests/scripts/so-khoa.test.mjs` xanh
- [ ] Commit

Phục vụ E7.

### Task 5: Bước sau lượt chấm trong SKILL feature-loop

**Files:** Modify `plugins/feature-loop/skills/feature-loop/SKILL.md` — khối marker `SO-GIOI-HAN-SAU-S4` (một dòng lệnh, chạy cạnh `thuoc-vat`, mọi verdict) + thêm «sổ giới hạn khi kho khai `known_limits.ledger`» vào danh sách commit gói bằng chứng ở bước PASS · tests SG-02 sau-luot-cham, commit-co-so, khong-khoa, con-moi, -do bo-buoc.

- [ ] Ca đỏ trước; sửa SKILL; ca xanh; `bash tests/plugins/run-tests.sh --manh vung:1` không đỏ ca nào đọc SKILL
- [ ] Commit

Phục vụ E2, E8 (vế bước im).

### Task 6: `rang/chay.sh`

**Files:** Create `_acceptance/so-gioi-han-co-nguong/rang/chay.sh` (bảng AC-n → tên ca, như hồ sơ so-khoa-mot-nguon; không ca nào cần kho tiêu thụ nên không có lối thoát 3).

- [ ] `for a in 1 2 3 4 5 6 7 8 9; do bash _acceptance/so-gioi-han-co-nguong/rang/chay.sh AC-$a; done` → mọi dòng «đạt»
- [ ] Commit

Phục vụ E1–E9.
