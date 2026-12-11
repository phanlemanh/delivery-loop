# Soát máy chấm phụ lúc mở đợt — kế hoạch thi công

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Thẻ khởi tạo và chẩn đoán của gói Điều phối soát máy phụ đã khai bằng một lệnh SSH ngắn và báo chỗ thiếu bằng một dòng cờ vàng, không chặn.

**Architecture:** `may-phu.mjs` thêm `kichBanSoat(may)` (kịch bản shell in một dòng `soat-may-phu:<mục>:co|thieu` cho mỗi điều) và `soatMayPhu(cfg, {tranMs, io})` (chạy `ssh` đồng bộ có trần, trả `null` khi không khai, `{ may, thieu: [] }` khi đủ, `{ may, thieu: [...], ly_do }` khi thiếu). `the.mjs` thêm một phần tử vào `canh_bao`; `chan-doan.mjs` thêm mục `may-phu` (`du`/`vang`). Hai tệp lệnh thêm một câu dặn.

**Tech Stack:** Node ESM, `node:test`, `spawnSync`.

**Spec:** `docs/superpowers/specs/2026-12-11-soat-may-phu-luc-mo-dot-design.md` · hợp đồng `_acceptance/soat-may-phu-luc-mo-dot/contract.md`.

## Global Constraints

- Không thêm khoá cấu hình hay cờ lệnh mới; không đổi `hinh-dang.mjs`.
- Kho không khai `may_phu`: không gọi `ssh`, đầu ra thẻ và chẩn đoán giống bản `44def674ed7945d7ca60d3c76526ddaa0ac3742e` từng byte.
- Mục `may-phu` của chẩn đoán chỉ `du` hoặc `vang`, không bao giờ `thieu`.
- Trần lệnh soát = `TRAN_MAC_DINH_MS` của `moi-truong.mjs` (30 000 ms); chẩn đoán dùng `tranMs` nó đã nhận.
- Kịch bản soát dùng `nhayCung(may.kho)`, `duongDungCay()`, `SSH_CO`, `zsh -lc` — đúng các mảnh của lượt thật.
- Chữ người đọc tiếng Việt; không đưa dữ liệu kho tiêu thụ vào tệp nào.

## Review Focus

- Đường kho có dấu nháy đơn và dấu cách — kịch bản phải bọc đúng (AC-2 đã ghim).
- `ssh` không có trên `PATH` của máy chính (`spawnSync` trả `error.code === 'ENOENT'`) — phải thành `ket-noi` với câu «không chạy được ssh», không ném.
- Đầu ra của kịch bản lẫn dòng rác từ `.zshrc` của máy phụ — bộ đọc chỉ nhận dòng mở đầu đúng `soat-may-phu:`.
- `ssh` thoát 0 mà không in dòng nào (máy phụ chạy shell lạ) — coi là `ket-noi` với câu «máy phụ không trả kết quả soát», không coi là đủ.
- Cấu hình đợt không đọc được (JSON hỏng) — thẻ và chẩn đoán đi như hôm nay, không soát.

---

### Task 1: Ca đỏ trước (tệp ca của hồ sơ)

**Files:**
- Create: `tests/dieu-phoi/soat-may-phu-luc-mo-dot.test.mjs`

**Interfaces:**
- Consumes: CLI `plugins/dispatch/scripts/dieu-phoi.mjs` (`the khoi-tao --json`, `chan-doan --json [--tran-giay n]`), `theKhoiTao(cwd, { tranMs })` của `the.mjs`.
- Produces: tên ca đúng bảng của `_acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh`.

- [ ] **Step 1:** Dựng hạ tầng ca: `tam()`, `ENV` sạch, `dotGiamSat(k, { mayPhu })` theo khuôn `tests/dieu-phoi/uy-quyen.test.mjs`; `mayPhuGia({ cheDo: 'that'|'chet'|'treo', node: bool, git: bool, kho: path|null, goi: path|null })` dựng thư mục `bin/` có `ssh` giả (ghi `$NHAT_KY_SSH`, rồi `cheDo` chet → in «ssh: connect to host mini port 22: Connection refused» ra stderr, thoát 255; treo → `exec sleep 8`; that → lấy đối số cuối, bỏ tiền tố `zsh -lc `, chạy `env -i HOME=<home máy phụ> PATH=<bin máy phụ>:/usr/bin:/bin bash -c "$kichBan"` qua một `zsh` giả). `node` trên máy phụ = liên kết tới `process.execPath` trong `bin` của máy phụ khi `node: true`.
- [ ] **Step 2:** Viết ca AC-1…AC-7 theo `expected` của `evals.yaml`, mỗi ca một hàm kiểm có tên ném thông điệp ghim (vd `kiemKhoVang(the, cd)` ném «kho vắng mà thẻ không nêu kho»). Ca «-do» gọi lại đúng hàm kiểm trên `banSao(<chuỗi gốc>, <chuỗi tiêm>)` và đòi `assert.throws(..., /<thông điệp>/)`, sau khi bản sao lành (`banSao()` không tiêm) qua cùng hàm kiểm.
- [ ] **Step 3:** Chạy `node --test tests/dieu-phoi/soat-may-phu-luc-mo-dot.test.mjs` — mong đỏ (chưa có mục máy phụ; AC-3 xanh vì vật chưa đổi, trừ chân vi phân «bản gốc vòng trùng bản cây»).
- [ ] **Step 4:** Commit `test(dieu-phoi): ca đỏ cho soát máy phụ lúc mở đợt`.

### Task 2: Lệnh soát trong `may-phu.mjs`

**Files:**
- Modify: `plugins/dispatch/scripts/may-phu.mjs` (sau `duongDungCay`)

**Interfaces:**
- Produces: `export function kichBanSoat(may): string` · `export function docKetQuaSoat(stdout): { kho, git, node, ban_goi } | null` · `export function soatMayPhu(cfg, { tranMs = 30_000, chay = spawnSync } = {}): null | { may: string, thieu: string[], ly_do?: string }` · `export function cauSoat(kq): string`.

- [ ] **Step 1:** `kichBanSoat`: bốn dòng shell — `if cd ${nhayCung(may.kho)} 2>/dev/null; then echo soat-may-phu:kho:co; git rev-parse --git-dir >/dev/null 2>&1 && echo soat-may-phu:git:co || echo soat-may-phu:git:thieu; else echo soat-may-phu:kho:thieu; fi` · `command -v node >/dev/null 2>&1 && echo soat-may-phu:node:co || echo soat-may-phu:node:thieu` · `[ -e ${duongDungCay()} ] && echo soat-may-phu:ban-goi:co || echo soat-may-phu:ban-goi:thieu`.
- [ ] **Step 2:** `soatMayPhu`: `docMayPhu(cfg)` null → `null`; `chay('ssh', [...SSH_CO, '--', may.ssh, \`zsh -lc ${nhayCung(kichBanSoat(may))}\`], { timeout: tranMs, encoding: 'utf8', killSignal: 'SIGKILL' })`; hết trần → `ket-noi` «ssh «<ssh>» không trả lời trong <giây>″»; `error` khác → «không chạy được ssh: <mã>»; thoát 255 → «không nối được qua ssh «<ssh>»: <dòng stderr cuối>»; không đọc được dòng nào → «máy phụ không trả kết quả soát». Thứ tự `thieu`: `kho, git, node, ban-goi` (git chỉ khi kho có).
- [ ] **Step 3:** `cauSoat`: «máy phụ «<tên>» chưa dùng được: <mảnh>; <mảnh> — đợt vẫn mở; lượt ghim lại và đường nền chạy ở máy chính khi máy phụ hỏng». Mảnh: kho «không vào được kho «<kho>» — khai đường tuyệt đối tới bản clone của kho TRÊN máy phụ» · git ««<kho>» không phải bản clone git» · node «không có node trong zsh -l» · ban-goi «thiếu bản gói dieu-phoi <version> ở ~<đuôi đường gói>» (bản đọc từ `../.claude-plugin/plugin.json`).
- [ ] **Step 4:** Chạy ca AC-4, AC-5 phần hàm (chưa qua thẻ) — vẫn đỏ ở thẻ.

### Task 3: Thẻ và chẩn đoán

**Files:**
- Modify: `plugins/dispatch/scripts/the.mjs` (`theKhoiTao`) · `plugins/dispatch/scripts/chan-doan.mjs` (sau khối `han-muc`, trước `viec-cho`)

- [ ] **Step 1:** `theKhoiTao(cwd, { tranMs } = {})`: đọc cấu hình đợt (lỗi → bỏ qua); `kq = soatMayPhu(cfg, { tranMs })`; `kq?.thieu.length` → `canh_bao.push({ may_phu: kq.may, thieu: kq.thieu, ly_do: cauSoat(kq) })`. Không khai → không đụng gì.
- [ ] **Step 2:** `chanDoan`: dùng `cfg` đã đọc; `kq` có → `them('may-phu', kq.thieu.length ? 'vang' : 'du', kq.thieu.length ? cauSoat(kq) : \`máy phụ «${kq.may}» đủ điều kiện\`)`.
- [ ] **Step 3:** Chạy `bash _acceptance/soat-may-phu-luc-mo-dot/rang/chay.sh AC-n` cho n = 1…7 — mong xanh cả bảy.
- [ ] **Step 4:** Chạy bộ test theo vùng: `node --test tests/dieu-phoi/loi/may-phu.test.mjs tests/dieu-phoi/uy-quyen.test.mjs tests/dieu-phoi/mo-dot.test.mjs tests/dieu-phoi/chan-doan-va-giam-tai-khong-oan.test.mjs tests/dieu-phoi/tiep-tuc.test.mjs` — xanh.
- [ ] **Step 5:** Commit `feat(dieu-phoi): soát máy phụ lúc mở và nối lại đợt — một dòng cờ vàng, không chặn`.

### Task 4: Lời dặn phiên giám sát

**Files:**
- Modify: `plugins/dispatch/commands/open.md` (bước 3) · `plugins/dispatch/commands/resume.md` (bước 5)

- [ ] **Step 1:** open.md bước 3, sau câu về `canh_bao` hàng: «Phần tử `may_phu` của `canh_bao` → nói nguyên văn `ly_do` thành một dòng thông tin; không đưa vào câu hỏi, không dừng đợt, không tự sửa khoá `may_phu`.»
- [ ] **Step 2:** resume.md bước 5, sau khối báo người: «Mục `may-phu` mang `vang` → thêm đúng câu `viec` của nó thành một dòng trong khối báo người; không phải việc phiên làm tiếp, không phải lý do dừng.»
- [ ] **Step 3:** Commit `docs(dieu-phoi): lệnh mở và nối lại đợt nói câu máy phụ cho chủ kho`.
