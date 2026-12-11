# Hàng chờ hàng của máy kia tự vào — kế hoạch thi công

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans. Steps dùng checkbox.

**Goal:** «sau» trỏ hàng ngoài đợt đã vào nhánh chính thì bộ phát lịch giao hàng sau ở nhịp kế.

**Architecture:** `tienDoNgoai` (phat-lich.mjs) dựng bảng tham chiếu ngoài đợt → `'gop' | 'chua'` từ `origin/<nc>`; bảng đi qua
`capNhatHangKe` tới `chonHangKe` (lich.mjs) làm tham số thứ sáu, mặc định `null` = hành vi cũ.

**Spec:** `docs/superpowers/specs/2026-12-11-hang-cho-hang-may-kia-tu-vao-design.md` · hợp đồng `_acceptance/hang-cho-hang-may-kia-tu-vao/contract.md`.

## Global Constraints

- Không khoá cấu hình, không cờ lệnh, không khoá mới ở `tiep/`, `trang-thai.json`, sổ sự kiện (luật riêng mục 5, 16).
- Tham chiếu không khớp `^[A-Za-z0-9][A-Za-z0-9_.-]*$` không bao giờ vào đối số git.
- Bản gốc vòng ghim `7a55b5921` trong tệp ca; `git archive` trọn `plugins/dispatch`.

## Review Focus

1. Hai ô cùng `lo_trinh_ma` → không chọn bừa (AC-3f).
2. Đợt không có `nguon_hang`/`goc_kho` → bước lộ trình bỏ, không ném (AC-5b).
3. Tên trùng giữa hàng trong đợt và hồ sơ ngoài → hàng trong đợt thắng (AC-6e).
4. Không tham chiếu ngoài → không một lệnh git thêm (AC-4).
5. Ô kill/park/archived → cờ vàng (AC-3gh).

### Task 1: Tệp ca (đỏ trước)

**Files:** Create `tests/dieu-phoi/hang-cho-hang-may-kia-tu-vao.test.mjs`.

- [ ] Viết 6 ca chính + 12 ca «-do» đúng tên ở `rang/chay.sh`; đợt mẫu do mã sinh: kho git tạm, ref `refs/remotes/origin/main`
      do commit thật dựng, `io.chay` chạy `git` thật trong kho (ghi lại từng lệnh), đồng hồ giả.
- [ ] Chạy `bash _acceptance/hang-cho-hang-may-kia-tu-vao/rang/chay.sh AC-1` → đỏ (chưa có vật). Commit tệp ca.

### Task 2: Vật

**Files:** Modify `plugins/dispatch/scripts/lich.mjs` (`chonHangKe`), `plugins/dispatch/scripts/phat-lich.mjs` (`tienDoNgoai`,
`capNhatHangKe`, `motNhip`).

- [ ] `chonHangKe(hangViec, phien, tienDo, quyet = null, trung = null, ngoai = null)`: hàng trong đợt trước, rồi `ngoai?.get(ref) === 'gop'`;
      `sauKhongCo` loại tham chiếu có trong `ngoai`.
- [ ] `tienDoNgoai(hangViec, cfg, io, tienDo)`: sáu bước của thiết kế §2.2; chỉ tham chiếu của hàng tiến độ khác `gop`.
- [ ] Sáu lệnh `rang/chay.sh AC-n` xanh; bộ `node --test tests/dieu-phoi/` không đỏ thêm. Commit vật.
