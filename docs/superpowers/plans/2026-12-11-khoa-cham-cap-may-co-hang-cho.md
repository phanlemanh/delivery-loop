# Khoá chấm cấp máy có hàng chờ — kế hoạch thi công

> Thực thi tuần tự trong phiên chính (vòng T2, không có Gate 1.5). Bước dùng ô `- [ ]`.

**Goal:** Đợt chưa lấy được khoá chấm cấp máy để lại dấu chờ mang giờ xin; đợt nào cũng chỉ lấy khoá khi không có dấu chờ sống nào của đợt khác xin sớm hơn.

**Architecture:** Dấu chờ là một tệp JSON mỗi đợt trong `<thư mục khoá máy>/cho-s4/`, ghi/đọc/gỡ ở `may.mjs`. `capPhat` của `phat-lich.mjs` xét dấu trước khi thử `giuMay`, ghi dấu khi phải chờ (nhường hay khoá đang bị giữ), gỡ dấu mọi nhịp không phải chờ.

**Tech Stack:** Node ≥ 20, `node:test`, không thư viện mới.

**Spec:** `docs/superpowers/specs/2026-12-11-khoa-cham-cap-may-co-hang-cho-design.md` · hợp đồng `_acceptance/khoa-cham-cap-may-co-hang-cho/contract.md` · bộ đo `evals.yaml` (E1–E7, chạy qua `rang/chay.sh AC-n`).

## Global Constraints

- Không thêm khoá cấu hình hay cờ lệnh (luật riêng của đợt — là CỘNG).
- Chỉ áp cho đợt mở từ gói (`dieu-khien.json` có `nguon_goi`); đợt dựng tay không đọc, không ghi dấu.
- Máy một đợt: sổ, trạng thái, thư mục khoá máy giống từng byte bản gốc vòng `907c91df4`; không tạo `cho-s4/`.
- Ngưỡng dấu sống dùng lại `KHOA_TRONG_MS = 60_000`.
- Dòng sổ `{"loai":"cho-may","phien","slug","xin_luc","vi":"dang-giu|xin-truoc","kho","can_phan":false}` chỉ ghi khi dấu được TẠO.
- Vùng sửa: `plugins/dispatch/scripts/may.mjs`, `plugins/dispatch/scripts/phat-lich.mjs`, `tests/dieu-phoi/khoa-cham-cap-may-co-hang-cho.test.mjs`.

## Review Focus

1. Một đợt có HAI đơn chấm cùng chờ (hai dãy) trong một nhịp → dấu mang giờ xin SỚM nhất, không bị đơn sau ghi đè (Task 2, ca AC-1).
2. Tệp dấu hỏng không làm nhịp ném lỗi (AC-6 e–g).
3. Đợt đang giữ khoá chấm của chính nó không để dấu (không xét đơn chấm → gỡ dấu) — ca AC-2 bước B được cấp thì dấu B mất.
4. Đợt bản gói cũ chạy cạnh thư mục `cho-s4/` không lỗi (AC-5).
5. Hai đơn cùng giờ, cả hai thứ tự nhịp → đúng một bên được cấp (AC-3).

---

### Task 1: Tệp ca viết trước, đỏ trên bản cây hiện tại

**Files:**
- Create: `tests/dieu-phoi/khoa-cham-cap-may-co-hang-cho.test.mjs`

**Interfaces:**
- Consumes: `dungDot`, `banSaoTiem`, `nap`, `taoIo`, `suKien`, `chuKhoa`, `trangThai`, `inMaTran`, `hangMoi` từ `tests/dieu-phoi/loi/suc-khoe-chung.mjs`; `motNhip(thuMuc, io)` của `phat-lich.mjs`; `ghiLanDoc` của `han-muc.mjs`.
- Produces: các ca đúng tên bảng CA của `rang/chay.sh`; hằng `BAN_GOC = '907c91df4'`; `layBan(sha)` = `git archive sha plugins/dispatch | tar -x` vào thư mục tạm.

- [ ] Step 1: Helper `haiDot(goi, goiB = goi)` dựng hai đợt từ gói, `goc_kho` của mỗi đợt = kho git có liên kết `dieu-phoi-hien-tai` trỏ đợt ấy, cùng `DIEU_PHOI_MAY_DIR`; `xinLuc(dot, phien, worktree, slug, luc)` ghi đơn s4 với giờ xin tuỳ ý.
- [ ] Step 2: Ca dương AC-1…AC-7 theo câu Given/When/Then của hợp đồng; mỗi ca hàng-loạt (AC-6) in ma trận bằng `inMaTran` và đòi số assert = số hàng.
- [ ] Step 3: Ca đỏ `*-do *` chạy cùng kịch bản trên `banSaoTiem` của bản gói ĐÃ SỬA, đòi đúng thông điệp ghim trong `evals.yaml`.
- [ ] Step 4: `bash _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh AC-1` → thoát 1 (ca dương đỏ, chưa có vật).
- [ ] Step 5: Commit `test(dieu-phoi): ca đo khoá chấm cấp máy có hàng chờ — viết trước`.

### Task 2: Dấu chờ ở khoá máy và luật lấy khoá ở bộ phát lịch

**Files:**
- Modify: `plugins/dispatch/scripts/may.mjs`
- Modify: `plugins/dispatch/scripts/phat-lich.mjs:162-209` (`capPhat`)

**Interfaces:**
- Produces (`may.mjs`):
  - `ghiDauCho(thuMuc, { kho, xin_luc }, nowMs) → { moi: boolean }` — ghi nguyên tử `cho-s4/<sha1(realpath đợt)[:16]>.json` = `{kho, dot, xin_luc, ghi_luc}`; `moi` = tệp chưa có trước đó.
  - `goDauCho(thuMuc) → void` — xoá tệp dấu của đợt, không tạo thư mục.
  - `dauXinTruoc(thuMuc, xinLuc, nowMs) → { kho, dot, xin_luc } | null` — dấu sống của đợt KHÁC xin sớm hơn (hoà: `dot` đứng trước theo thứ tự chữ). Dấu của đợt vắng hay liên kết không còn trỏ → xoá tệp; `ghi_luc` cũ quá 60 giây → bỏ qua, giữ tệp; tệp không đọc được hay giờ không phải giờ → bỏ qua, giữ tệp, không ném.
- Consumes (`phat-lich.mjs`): ba hàm trên; `may` thêm trường `don` (đơn chờ sớm nhất của nhịp + `vi` + `kho`).

- [ ] Step 1: Viết ba hàm ở `may.mjs`.
- [ ] Step 2: Trong `capPhat`, nhánh `s4 && may.ap`: sau thu hồi, `dauXinTruoc` → nhường (`vi: xin-truoc`); không thì `giuMay`, không được → `vi: dang-giu`; giữ đơn có `luc` sớm nhất. Sau vòng lặp: `may.ap` và có `may.don` → `ghiDauCho`, `moi` thì `ghiSuKien` dòng `cho-may`; `may.ap` mà không → `goDauCho`.
- [ ] Step 3: `for n in 1 2 3 4 5 6 7; do bash _acceptance/khoa-cham-cap-may-co-hang-cho/rang/chay.sh AC-$n; done` → mỗi dòng cuối «chay.sh AC-n: đạt».
- [ ] Step 4: `node --test tests/dieu-phoi/mo-dot.test.mjs` → DP2-10 vẫn xanh; `node --test tests/dieu-phoi/` không ca nào đỏ mới.
- [ ] Step 5: Commit `feat(dieu-phoi): khoá chấm cấp máy có hàng chờ theo giờ xin`.
