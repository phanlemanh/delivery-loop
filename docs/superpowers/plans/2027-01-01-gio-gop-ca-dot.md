# Giờ gộp của cả đợt — kế hoạch dựng

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** giám sát nào cũng trả lời «tiến độ» bằng một khối chữ máy dựng: đủ việc chưa gộp, đủ điều đang chờ; giờ thì giám sát điền.

**Architecture:** một hàm dựng danh sách việc (`dungDanhSach`) cho cả lệnh `tien-do` lẫn khoá nhắc của `tiep-tuc`. Mười hai nguồn
điều-đang-chờ là mười hai hàm nhỏ trong một bảng; lời khai tay sống ở sổ của đợt. Không đổi tệp nào của đợt ngoài sổ và một khoá giờ tải.

**Tech Stack:** Node ≥ 20 thuần, `node:test`, git, `gh` (giả trong ca đo).

**Spec:** `docs/superpowers/specs/2027-01-01-gio-gop-ca-dot-design.md` · hợp đồng và phép đo: `_acceptance/gio-gop-ca-dot/`.

## Global Constraints

- Không chạm `hinh-dang.mjs`, `cau-hinh.mjs`, `dot.mjs`, `status.md`; không thêm khoá cấu hình.
- `xem`, `xem --json`, khung, bảng, chẩn đoán, `danh-thuc`: không đổi byte nào.
- Không dòng sổ mới nào mang `can_phan: true`; loại sự kiện mới không chứa chuỗi `hoi-chu-kho`.
- Sai đầu vào: thoát 2, stdout rỗng, sổ giữ từng byte. Không đợt: thoát 1. Đợt chạy lõi cũ: một dòng, thoát 0, không ghi.
- Giờ giám sát điền không vào sổ. Điều không có giờ: «không rõ từ lúc nào», không mượn giờ khác.
- Commit ca đo (đỏ) đứng trước commit mã. Kho công khai: không tên tài khoản, mã phiên, kho tiêu thụ nào trong tệp.

## Review Focus

- Hộp xin quyền đã được bấm nhưng tệp của nó còn nằm lại (hook chỉ xoá khi có người gõ): dãy có nhịp SAU giờ hộp → không còn là đứng. Ghim ở GC-2.
- Việc đã chạy lại rồi dừng vì chuyện khác: điều khai đã xong từ trước không được in «đã xong, chưa chạy» lần nữa. Ghim ở GC-3.
- Giám sát chạy lệnh mẫu mà quên thay ô `<…>`: từ chối, không ghi ô mẫu vào sổ. Ghim ở GC-1, GC-3.
- Khai chờ một hồ sơ gõ sai tên: từ chối, không treo mãi. Ghim ở GC-3.
- `tiep-tuc` không được chết vì phần mới: git hay `gh` hỏng thì kết quả cũ vẫn đủ, khoá mới nêu lý do. Ghim ở GC-4.

## Tệp

| Tệp | Việc |
|---|---|
| `plugins/dispatch/scripts/tien-do.mjs` (mới) | danh sách việc, mười hai nguồn, trạng thái, khối chữ, phần điền, dòng đếm, khoá nhắc |
| `plugins/dispatch/scripts/khai-cho.mjs` (mới) | ghi, đóng, đọc lời khai trong sổ |
| `dieu-phoi.mjs` · `tiep-tuc.mjs` · `phat-lich.mjs` | ba lệnh con · khoá `viec_chua_khai` · khoá `tai_luc` và xuất `tienDoCua` |
| `mau/LUAT.md` · `commands/open.md` · `commands/resume.md` · `README.md` | một đoạn dặn giữa dấu mốc `TIEN-DO`; README một mục |
| `tests/dieu-phoi/gio-gop-ca-dot.test.mjs` · `_acceptance/gio-gop-ca-dot/rang/` | ca GC-1…GC-7; `chay.sh`, `bo-dieu-phoi.sh` |

### Task 1: Ca đo đỏ

**Files:** Create `tests/dieu-phoi/gio-gop-ca-dot.test.mjs`, `_acceptance/gio-gop-ca-dot/rang/chay.sh`, `rang/bo-dieu-phoi.sh`. **independent: false** · phục vụ E1–E8.

- [ ] Viết bảy ca theo đúng số, hàng và thông điệp ở `evals.yaml`; fixture bằng lệnh, hook và nhịp thật; mutant qua `banSaoTiem`.
- [ ] `bash _acceptance/gio-gop-ca-dot/rang/chay.sh GC-1` … `GC-7` → đỏ, lý do đầu tiên là thiếu lệnh hoặc thiếu tệp, không phải fixture gãy.
- [ ] Commit `test(gio-gop-ca-dot): …`.

### Task 2: Lời khai

**Files:** Create `khai-cho.mjs`. **independent: false** · phục vụ E3, E4, E7.

**Interfaces — Produces:**
- `LOAI_KHAI = 'cho-viec'`, `LOAI_KHAI_XONG = 'cho-viec-xong'`
- `docKhai(thuMuc) → [{id, hang, toi: {kieu, ho_so}|null, cau, ai, luc, dong_luc: iso|null}]`, mọi lời khai kể cả đã đóng
- `ghiKhai(thuMuc, {hang, toi, cau, ai, phien, nowMs}) → id` · `dongKhai(thuMuc, id, {phien, nowMs}) → id`; lỗi mang `ma: 2`

- [ ] Viết theo khuôn `hoi.mjs`: mã `c-<UTC>-<n>`, câu cắt 200 ký tự, câu hay người gỡ còn dạng `<…>` → lỗi 2.

### Task 3: Danh sách và khối

**Files:** Create `tien-do.mjs`; modify `phat-lich.mjs` (`export function tienDoCua`; `taoVong` giữ giờ tải thành công, `motNhip(thuMuc, io, {taiLuc})` ghi `tai_luc`, vắng thì giữ của nhịp trước). **independent: false** · phục vụ E1, E2, E3, E5, E6.

**Interfaces — Consumes:** Task 2; `docNhanhMo`, `docChupNhanhMo`, `hoiMo`, `bangQuyet`, `docTenViec`, `soDoGop`, `nhipMoiNhatCua`, `conSong`, `tienDoNgoai`.
**Produces:**
- `dotCoPhanNay(thuMuc) → boolean`: sai khi `<đợt>/loi/` có mặt mà thiếu `tien-do.mjs`
- `dungDanhSach(thuMuc, {nowMs, io}) → {dot, now, viec: [{slug, ma, ten, noi: 'so'|'noi-khac'|'ngoai', chay, lam, tu, dieu: [{nguon, chu, luc, xong, xong_luc, chu_kho}]}], loi, tai_luc, luot}`
- `timViec(ds, khoa)`: theo slug, mã hoặc tên; không có hay trùng → lỗi 2
- `docDien(text, ds)` · `veKhoi(ds, dien) → string` · `demKhoi(ds, dien) → {so_viec, dung, chua_ro, chua_uoc}`
- `viecChuaKhai(thuMuc, {nowMs, io}) → {viec: [{viec, ten, dung_tu, lenh}], loi?}|null`

- [ ] Trạng thái xét đúng bốn bậc của bản thiết kế; mười hai nguồn là mảng `NGUON`, mỗi hàm một dòng để mutant gỡ từng dòng.
- [ ] Giờ của trạng thái hồ sơ: commit cuối đổi dòng `status:`; tệp sửa chưa commit thì giờ sửa tệp.
- [ ] GC-1, GC-2, GC-5 xanh.

### Task 4: Lệnh con và khoá nhắc

**Files:** Modify `dieu-phoi.mjs` (cạnh khối `hoi`), `tiep-tuc.mjs` (câu trả cuối). **independent: false** · phục vụ E1, E3, E4, E7.

- [ ] `tien-do [--dien -] [--phien <id>]` · `cho <việc> --toi <gop|ky|duyet>:<hồ sơ>` · `cho <việc> --cau - --ai "<ai>"` · `cho-xong <mã>`; thêm vào chuỗi trợ giúp.
- [ ] `tiep-tuc` thêm `viec_chua_khai` khi đợt có phần này và `viecChuaKhai` khác null; lỗi bất kỳ → `{viec: [], loi}`.
- [ ] GC-3, GC-4, GC-7 xanh; commit mã.

### Task 5: Lời dặn

**Files:** Modify `mau/LUAT.md`, `commands/open.md`, `commands/resume.md`, `README.md`. **independent: false** · phục vụ E6.

- [ ] Một đoạn giữa `<!-- <<<TIEN-DO -->` và `<!-- TIEN-DO>>> -->`, khác nhau đúng đường tới lệnh và lề thụt; `resume.md` thêm câu về `viec_chua_khai` và ranh giữa `hoi` và `cho`.
- [ ] GC-6 xanh.

### Task 6: Trọn bộ

- [ ] Đếm ca xanh ở `ed8e0f52b` trong một worktree tạm, ghi vào `MOC` của `bo-dieu-phoi.sh`.
- [ ] `bash _acceptance/gio-gop-ca-dot/rang/bo-dieu-phoi.sh` → «bộ điều phối: <n> ca xanh · 0 đỏ»; bài kiểm cũ ghim lời thì sửa theo nghĩa, không nới. **independent: false** · phục vụ E8.
