# Lượt chấm chỉ sinh khi vật đổi — kế hoạch thi công

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Một lượt chấm mới chỉ sinh ra khi vật đổi; mốc mang sang do máy tính; năm khoá của lớp lỗi bật mặc định cho kho chưa khai.

**Architecture:** Hai mô-đun thuần mới ở `plugins/feature-loop/scripts/lib/`: `moc-mang-sang.mjs` (M1) và `cung-luot.mjs` (M4). `s4-args.mjs` và `carry-plan.mjs` gọi chúng thay cho phép tính đang rải trong thân. Một nguồn giá trị mặc định cho năm khoá ở `plugins/acceptance-gate/lib/khoa-mac-dinh.cjs`; mọi bộ đọc của năm khoá, ở `lib/` lẫn ở `scripts/`, đọc qua `docKhoa` của nó; `so-khoa.cjs` lấy `gia_tri_bat` từ đó.

**Tech Stack:** Node 24 (ESM `.mjs`, CJS `.cjs`), bash, `node --test` theo TAP, git.

**Spec:** `_acceptance/luot-cham-chi-sinh-khi-vat-doi/contract.md` (11 AC, đã duyệt 21/12) · `design.md` (M1–M5) · `evals.yaml` (E1–E12).

## Global Constraints

- Hạng T3. Ở `lib/**` và `pre-merge-check.sh` chỉ sửa đúng chỗ năm khoá cần (xem «Lệch so với hợp đồng» cuối trang). Không sửa `acceptance-verify.js`, `hooks/**`, `recheck-evidence.cjs`.
- Fixture do mã sinh trong chính lần chạy. Đường dẫn suy từ vị trí script. Bản base dựng bằng `git archive <sha> plugins` trọn thư mục, không chép danh sách tệp tay.
- Mỗi phép đo mới phá thử hai chiều: bản nguyên vẹn xanh trước, bản tiêm đỏ đúng thông điệp ghim.
- Đổi schema có đường đọc cũ kèm cờ vàng. Sổ không có `sha` thì chạy lại hết, không chết.
- Chữ người đọc (stderr, thông điệp, tài liệu, commit) viết tiếng Việt theo `human-facing-language.md` và `CONTEXT.md`.
- Tên ca test bắt đầu bằng mã ca `CM<n>`; `rang/chay.sh CM<n>` đòi từng tên ca có dòng TAP `ok`.
- Không chạy bộ kiểm trọn của kit song song với phiên khác trên máy này.

## Review Focus

1. **Kho kit tự host đổi hành vi ngay.** Năm khoá bật mặc định cũng bật cho chính kho kit, nên lưới trước-gộp của kit tính hoá cũ theo `paths` và nhận đỏ sẵn. Task 2 thêm ca: kho kit (config thật của cây) đọc ra năm giá trị mặc định, và `pre-merge-check.sh` trên cây sạch vẫn thoát 0.
2. **Sổ đời cũ trộn sổ đời mới.** Một hồ sơ có dòng `round-tally` cũ không `sha` lẫn dòng mới có `sha`. Task 4: mốc chọn trong số dòng có `sha`; khi không dòng nào có thì chạy lại hết.
3. **Mốc máy tính không phải tổ tiên của HEAD** (nhánh rebase/force-push). Task 4: không dùng mốc, chạy lại hết, stderr nêu `mốc <sha12> không phải tổ tiên của HEAD — chạy lại mọi eval`.
4. **Chấm lại cùng lượt lặp vô hạn.** Ca (b) của AC-6 phủ lần thứ hai. Task 7 thêm ca: lượt N đã có hai `round-tally` REJECT, vật không đổi, thì vẫn sang lượt N+1.
5. **Giá trị khoá sai kiểu khi bật mặc định.** Một kho khai `red_on_base: yes` trước đây thì dừng có tên; nay vẫn phải dừng có tên, không rơi về giá trị mặc định. Task 2 ghim ca này cho `red_on_base` và `stale_scope`.

## Thứ tự và phụ thuộc

| Task | Phục vụ eval | Cần task | independent |
|---|---|---|---|
| 1 Một nguồn mặc định, sổ khoá ba trường | E8, E12 | — | true |
| 2 Bộ đọc qua `docKhoa` | E8, E12 | 1 | false |
| 3 Lệnh `--nang` | E9 | 1 | false |
| 4 Mốc mang sang do máy tính | E1, E2 | — | true |
| 5 Mốc so lấy `origin` trước | E3 | — | true |
| 6 Ba lỗ xanh giả | E4, E5 | 4 (cùng `carry-plan.mjs`) | false |
| 7 Chấm lại cùng lượt | E6 | 1, 4 | false |
| 8 Chuỗi 18d | E7 | 4, 5, 6, 7 | false |
| 9 Lời thành răng | E10 | 7 | false |
| 10 Đột biến hai chiều, lưới trọn | E11 | mọi task | false |

Task 1, 4 và 5 độc lập với nhau, nhưng 4 và 5 cùng sửa `s4-args.mjs`, nên làm tuần tự trong một phiên.

---

### Task 1: Một nguồn giá trị mặc định và sổ khoá ba trường

**Files:**
- Create: `plugins/acceptance-gate/lib/khoa-mac-dinh.cjs`
- Modify: `plugins/acceptance-gate/scripts/so-khoa.cjs` (dòng `SO_KHOA`, luật `--kiem`)
- Test: `tests/scripts/luot-cham-chi-sinh-khi-vat-doi.test.mjs` (tạo mới; ca CM8)
- Create: `_acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh`, `rang/fixture.mjs`

**Interfaces:**
- Produces: `MAC_DINH: Readonly<Record<string,string>>` gồm đúng năm khoá `feature_loop.repin_retry: '1'`, `feature_loop.red_on_base: 'true'`, `risk_tiers.stale_scope: 'paths'`, `feature_loop.suites_after_evals: 'true'`, `feature_loop.cung_luot_khi_vat_khong_doi: 'true'`.
- Produces: `docKhoa(configText: string|null, khoa: string) → { giaTri: string|null, nguon: 'kho'|'mac-dinh'|'vang' }`. Đọc bằng `resolveConfigKey` của `evidence-core.cjs` (nạp muộn như `do-san-tren-nen.cjs`, tránh vòng nạp), tên cũ `do_san_tren_nen` vẫn nhận.
- Produces: CLI `node lib/khoa-mac-dinh.cjs --doc <khoá> <đường config.yaml>` in đúng giá trị, thoát 0 (cho bash).
- Produces: mỗi dòng `SO_KHOA` có `gia_tri_bat: string|null`, `ton_tien: boolean`, `kho_dao: boolean`; dòng làn `may-bat` lấy `gia_tri_bat` từ `MAC_DINH`.
- Produces: `rang/fixture.mjs` xuất `dungKhoMau({ coOrigin=true, evals }) → { dir, git(...a), ghi(rel, text), commit(msg) → sha }` và `ghiLuot(dir, { round, sha, verdict, ts, evals: {E: exit}, them: [] })` ghi `round-tally` cùng các dòng eval vào `_acceptance/demo/run-log.jsonl`.

- [ ] **Step 1: Viết ca đỏ** `CM8 kiem` và `CM8 mac-dinh-mot-nguon`:
  - `so-khoa.cjs --kiem` thoát 0; làn `may-bat` có đúng năm khoá trên; `lo_trinh.chan`, `feature_loop.repin_parallel_suites`, `feature_loop.route_out_of_contract`, `feature_loop.duong_nen_doc_lai` ở `chinh-sach`; `gap_probe`, `gop_khong_chay_lai_ci`, `gop_tha_o_do_san` ở `nguoi-quyet`; `feature_loop.review_skill` ở `khai-bao`.
  - Với mọi dòng `may-bat`: `gia_tri_bat === MAC_DINH[khoa]` và `kho_dao === false`; với mọi dòng `kho_dao === true`: `lan === 'nguoi-quyet'`.
  - Chiều đỏ: bản sao `so-khoa.cjs` trong thư mục tạm có một dòng `may-bat` mang `kho_dao: true` thì `--kiem` thoát khác 0 và nêu tên khoá.
- [ ] **Step 2: Chạy** `bash _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh CM8` → thoát 1 (chưa có `khoa-mac-dinh.cjs`).
- [ ] **Step 3: Dựng** `khoa-mac-dinh.cjs`, ba trường và luật `--kiem` ở `so-khoa.cjs`; đổi làn theo bảng `design.md` §3 M5. `chay.sh` chép khuôn của `_acceptance/va-loi-luot-cham-issue-156/rang/chay.sh`, bảng `CA` khoá theo `CM<n>`, in thêm mọi dòng TAP chẩn đoán `# CM…` và dòng cuối `PASS: [CM<n>]`.
- [ ] **Step 4: Chạy lại** → `PASS: [CM8]`.
- [ ] **Step 5: Commit** `feat(so-khoa): một nguồn giá trị mặc định cho năm khoá của lớp lượt chấm`.

### Task 2: Mọi bộ đọc của năm khoá đọc qua `docKhoa`

**Files:**
- Modify: `plugins/feature-loop/scripts/lib/lan-khoa.mjs:56-58` (`repin_retry`); `plugins/feature-loop/scripts/s4-args.mjs:316-324` (`suites_after_evals`)
- Modify: `plugins/acceptance-gate/lib/do-san-tren-nen.cjs` (`khoaTuText`); `plugins/feature-loop/scripts/repin-lane.mjs:216` (bộ đọc thứ hai của `red_on_base`)
- Modify: `plugins/acceptance-gate/scripts/pre-merge-check.sh:374-382`; `plugins/acceptance-gate/lib/tep-lenh.cjs` (`staleScopeLaPaths`); `plugins/feature-loop/scripts/lib/vat-doi-sau-pin.mjs` (`staleScopeOf`); `plugins/acceptance-gate/scripts/vung-phu-kho.cjs:55`
- Test: thêm ca CM8 (phần bộ đọc) và CM11

**Interfaces:**
- Consumes: `docKhoa`, `MAC_DINH`, CLI `--doc` (Task 1).
- Produces: `vat-doi-sau-pin.staleScopeOf(configText) → 'paths'|'all'` nay trả `'paths'` khi khoá vắng.

- [ ] **Step 1: Viết ca đỏ** `CM8 bo-doc` — kho mẫu không khai khoá:
  - `lan-khoa` trả `repin_retry: 1`; args của `s4-args` có `suitesAfterEvals: true`.
  - Khai `false` (hay `0`) thì tắt; khai giá trị khác thì giữ giá trị kho.
  - Ca `CM8-do doc-thang`: quét mọi tệp `.mjs/.cjs/.js/.sh` dưới `plugins/` (trừ `khoa-mac-dinh.cjs`, `so-khoa.cjs`, `lenh-so-khoa.cjs`). Không tệp nào được khớp mẫu đọc thẳng một trong năm khoá: `resolveConfigKey(…, '<khoá>')`, hoặc regex/sed trên `stale_scope:` / `red_on_base` / `do_san_tren_nen`. Tiêm một dòng đọc thẳng vào bản sao thì ca đỏ và nêu tên tệp.
- [ ] **Step 2: Viết ca đỏ** `CM11 mac-dinh`, `CM11 khai-cu`, `CM11 sai-kieu`, `CM11 kho-kit`:
  - Kho mẫu không khai `red_on_base` và `stale_scope`, có eval khai `paths`, một tệp ngoài `paths` đổi sau pin. `pre-merge-check.sh` và `pr-san-sang.mjs --chi-xet` đều coi hồ sơ là còn mới.
  - Một đỏ sẵn trên nhánh chính ở ô hồ sơ không chạm thì không chặn.
  - Khai `stale_scope: all` và `red_on_base: false` thì kết quả đúng như bản gốc `b51865e5a` (chạy cùng kho mẫu qua `git archive`).
  - `red_on_base: yes` thì dừng có tên khoá.
  - Config thật của cây đọc ra năm giá trị mặc định.
- [ ] **Step 3: Chạy** `chay.sh CM8` và `chay.sh CM11` → đỏ.
- [ ] **Step 4: Đổi từng bộ đọc** sang `docKhoa`. Bash gọi `node "$LIB/khoa-mac-dinh.cjs" --doc risk_tiers.stale_scope "$ACC/config.yaml"`; câu VIOLATION đổi thành `(khoá vắng = paths)`. Thông điệp lỗi giữ nguyên cho giá trị sai.
- [ ] **Step 5: Chạy lại** → `PASS: [CM8]`, `PASS: [CM11]`; chạy thêm các tệp test hiện có của `do-san-tren-nen`, `pre-merge-check`, `vat-doi-sau-pin`, `repin-lane` (tìm bằng `grep -l` trong `tests/`). Ca cũ nào giả định «vắng = tắt» thì sửa ca cho khai tắt tường minh, kèm một dòng chú thích nêu hồ sơ này.
- [ ] **Step 6: Commit** `feat: năm khoá của lớp lượt chấm bật mặc định khi kho chưa khai`.

### Task 3: Lệnh `--nang` cho vòng nâng kit

**Files:**
- Modify: `plugins/acceptance-gate/scripts/lenh-so-khoa.cjs` (thêm `nang(root, { bat, write })`, nối vào `chay`); `plugins/acceptance-gate/scripts/so-khoa.cjs` (usage)
- Test: ca CM9

**Interfaces:**
- Consumes: `SO_KHOA` ba trường (Task 1), `giaTriKhoa`, `config-patch.mjs`.
- Produces: `nang(root, { bat?: string[], write?: boolean }) → { dong: string[], ghi: string[], ma: 0|2 }`. `--bat-san` giữ đường đọc cũ: không ghi gì, in mỗi khoá `may-bat` một dòng `<khoá>: bật mặc định — không cần ghi`.

- [ ] **Step 1: Viết ca đỏ** `CM9 nang`, `CM9 bat`, `CM9 tep-khac`, `CM9 khoa-la`, theo đúng AC-9:
  - Lần một in mỗi khoá `nguoi-quyet`/`chinh-sach` chưa khai một dòng năm ô ngăn bởi ` · `; mỗi khoá `may-bat` chưa khai một dòng bắt đầu `đang bật mặc định:` kèm cách tắt; mỗi mảnh khai báo của lớp (`suite_paths`, `suites_from_ci`, `model_carry_cmd`) chưa khai một dòng nhắc.
  - `--bat gap_probe,feature_loop.repin_scope --write`: thêm đúng hai dòng, 0 dòng xoá (so `git diff --numstat`).
  - `gop_tha_o_do_san`: không ghi, in `gop_tha_o_do_san sống ở dieu-phoi.config.json — sửa tay ở tệp ấy`.
  - `khong_co`: thoát 2, nêu `khong_co`.
  - Ca in dòng chẩn đoán `CM9 nang <k> dong 5/5 o · mac-dinh <m> dong · khai-bao-lop 3 dong · bat 2 them 0 xoa gia-tri-bat · nang-lai bot 2 · tep-khac khong-ghi · khoa-la thoat 2`, với `k` và `m` đếm từ `SO_KHOA`.
- [ ] **Step 2: Chạy** `chay.sh CM9` → đỏ.
- [ ] **Step 3: Dựng `nang`.**
- [ ] **Step 4: Chạy lại** → `PASS: [CM9]`; chạy test cũ của `so-khoa` (`grep -l so-khoa tests/`), sửa ca `--bat-san` cũ theo đường đọc cũ.
- [ ] **Step 5: Commit** `feat(so-khoa): lệnh --nang in khoá cần quyết và khoá vừa bật`.

### Task 4: Mốc mang sang do máy tính (M1)

**Files:**
- Create: `plugins/feature-loop/scripts/lib/moc-mang-sang.mjs`
- Modify: `plugins/feature-loop/scripts/carry-plan.mjs:275-281` (`nguonLanCham` dùng `lanChamDungDuoc`); `plugins/feature-loop/scripts/s4-args.mjs:638` (sha đủ 40 ký tự), `:694-700` (bỏ `die`, dùng mốc máy)
- Test: ca CM1, CM2

**Interfaces:**
- Produces: `lanChamDungDuoc(lines: object[]) → object[]` — các dòng `round-tally` trừ lần có dòng `kind: 'cay-doi'` cùng `round` và `luot_ts === ts`, trừ lần có dòng `kind: 'thuoc-lech'` cùng `round` ghi sau nó.
- Produces: `mocMangSang({ lines, round, laToTien: (a, b) => boolean }) → { sha: string, round: number, nguon: 'run-log'|'repin', runId?: string } | { sha: null, lyDo: 'khong-sha'|'khong-to-tien' }`. Lấy lần dùng được cuối có `sha` với `round < round` (hay `≤ round` khi đang thử lại cùng lượt). Dòng `kind: 'repin'` có `sha` hậu duệ của lần ấy và tổ tiên của HEAD thì thắng.
- Produces: `chonMoc({ khai: string|null, may }) → { sha, dongBao: string|null }`. Khai là hậu duệ của `may.sha` thì dùng khai; khai khác mà không phải hậu duệ thì dùng `may`, `dongBao = '--carry-anchor <khai12> khác mốc máy tính <may12> — dùng mốc máy tính'`.
- Consumes in `s4-args`: thay luật `die` dòng 694. Round ≥ 2, hoặc round 1 sau BLOCKED, mà không `--no-carry` thì luôn tính mốc. In `mốc mang sang <sha12> — tự tính từ run-log (lượt <r>)` hay `sổ không có sha — chạy lại mọi eval`.

- [ ] **Step 1: Viết ca đỏ** `CM1 a`…`CM1 e`, `CM2 a`, `CM2 b`, `CM2 c`, `CM2 sha40`, đúng các vế của AC-1 và AC-2 trên kho mẫu của `rang/fixture.mjs`. Thêm `CM1 khong-to-tien` (Review Focus 3) và `CM1 tron-doi` (Review Focus 2).
- [ ] **Step 2: Chạy** `chay.sh CM1`, `chay.sh CM2` → đỏ.
- [ ] **Step 3: Dựng `moc-mang-sang.mjs`**; nối vào `carry-plan.nguonLanCham` và `s4-args`. `--carry-anchor` vẫn nhận, đi qua `chonMoc`.
- [ ] **Step 4: Chạy lại** → hai dòng PASS; chạy `tests/scripts/va-loi-luot-cham-issue-156.test.mjs` cùng mọi tệp test của `s4-args` và `carry-plan`. Ca cũ đòi `die` khi thiếu `--carry-anchor` thì đổi theo luật mới, chú thích nêu hồ sơ này.
- [ ] **Step 5: Commit** `feat(s4-args): mốc mang sang tự tính từ run-log`.

### Task 5: Mốc so lấy `origin` trước (M2)

**Files:**
- Modify: `plugins/feature-loop/scripts/s4-args.mjs:383-395`
- Test: ca CM3

**Interfaces:**
- Produces: `mainBranchInfo.source ∈ { 'remote', 'cuc-bo', 'none' }`. `'fallback'` cũ đổi thành `'cuc-bo'`; không bên đọc nào ngoài `s4-args` đọc giá trị này (đã grep 21/12).

- [ ] **Step 1: Viết ca đỏ** `CM3 origin` và `CM3 cuc-bo` theo AC-3.
- [ ] **Step 2: Chạy** → đỏ.
- [ ] **Step 3: Đổi thứ tự thử** thành `[`origin/${m[1]}`, m[1]]`; nhãn `remote` cho ref `origin/`, `cuc-bo` cho ref cục bộ và cho vòng tên quen.
- [ ] **Step 4: Chạy lại** → `PASS: [CM3]`.
- [ ] **Step 5: Commit** `fix(s4-args): mốc so lấy origin trước main cục bộ`.

### Task 6: Vá ba lỗ xanh giả của mang sang theo `paths` (M3)

**Files:**
- Modify: `plugins/feature-loop/scripts/carry-plan.mjs` (`plan`: so `paths`, lý do chạy lại)
- Test: ca CM4, CM5

**Interfaces:**
- Consumes: `phanLoaiMucPaths` của `lib/evidence-core.cjs` (qua `readers(agRoot)`); `phanLoai` của `scripts/lib/phan-loai.mjs`.
- Produces: `plan(...).reason[id]` có thêm ba dạng lý do: `tệp thước <tệp> của hồ sơ đổi`, `lệnh đã đổi (<khoá config>)` và cờ vàng stderr `<E>: mục paths «<x>» là thư mục — đọc như <x>/**`. `s4-args` in lý do theo regex dòng 721 (thêm hai dạng mới).

- [ ] **Step 1: Viết ca đỏ** `CM4 thu-muc`, `CM4 doi-chung`, `CM5 a`, `CM5 b`, `CM5 c` theo AC-4, AC-5.
- [ ] **Step 2: Chạy** → đỏ.
- [ ] **Step 3: Dựng.** Thư mục trần đọc như `<dir>/**`. Eval có `cmd` trỏ vào thư mục hồ sơ không mang sang khi một tệp lớp `thuoc` của hồ sơ đổi. Eval `cmd: config:<khoá>` so lệnh đã giải ở sha mốc (`git show <mốc>:_acceptance/config.yaml`) với HEAD.
- [ ] **Step 4: Chạy lại** → hai dòng PASS.
- [ ] **Step 5: Commit** `fix(carry-plan): thư mục trần, thước hồ sơ và lệnh config đổi thì không mang sang`.

### Task 7: Vật không đổi thì chấm lại cùng lượt (M4)

**Files:**
- Create: `plugins/feature-loop/scripts/lib/cung-luot.mjs`
- Modify: `plugins/feature-loop/scripts/s4-args.mjs` (khối `THU-LAI-CUNG-ROUND`, nhánh thứ ba sau `cay-doi` và BLOCKED); `plugins/feature-loop/skills/feature-loop/SKILL.md` (bước `TRAN-LUOT-LOI-RA`: sinh args trước khi trình thẻ «Lối ra»)
- Test: ca CM6

**Interfaces:**
- Consumes: `docKhoa(…, 'feature_loop.cung_luot_khi_vat_khong_doi')` (Task 1); `lanChamDungDuoc`, `mocMangSang` (Task 4); `phanLoai`.
- Produces: `xetCungLuot({ lines, base, tepDoi: string[], bat: boolean, phanLoai }) → { cungLuot: boolean, dong: string }`. Đúng khi: `bat`; lần dùng được cuối của lượt `base` là REJECT; không dòng `finding` cùng `ts` có `inContract && severity === 'high' && !unverified`; không tệp nào trong `tepDoi` (mốc → HEAD) thuộc lớp `vat`; số `round-tally` REJECT của lượt `base` < 2. `dong` là `vật không đổi từ lượt <base> — chấm lại CÙNG lượt, không đếm vào trần`, hoặc `lượt <base> đã chấm lại một lần khi vật không đổi`.

- [ ] **Step 1: Viết ca đỏ** `CM6 a`…`CM6 g` theo AC-6, cộng `CM6 hai-lan` (Review Focus 4).
- [ ] **Step 2: Chạy** → đỏ.
- [ ] **Step 3: Dựng `cung-luot.mjs`**, nối vào khối `THU-LAI-CUNG-ROUND`; sửa bước SKILL.
- [ ] **Step 4: Chạy lại** → `PASS: [CM6]`.
- [ ] **Step 5: Commit** `feat(s4-args): vật không đổi thì chấm lại cùng lượt một lần`.

### Task 8: Chuỗi 18d dựng lại (AC-7)

**Files:**
- Create: `_acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chuoi-18d.mjs`
- Test: ca CM7

**Interfaces:**
- Consumes: `rang/fixture.mjs`; `s4-args.mjs` của cây và của bản gốc `b51865e5a` (dựng bằng `git archive b51865e5a plugins | tar -x -C <tạm>`, sha ghim cứng); `loiRa` của `loi-ra-tran-luot.cjs` ở mỗi bản.
- Produces: `chayChuoi({ banS4Args, banLoiRa, khaiMoc: (luot) => string|null }) → { luot: number, loiRa: number, mangSang: number }`.

- [ ] **Step 1: Viết ca đỏ** `CM7 18d` (in `18d truoc: … | sau: …`, khẳng định x<a, y<b, z>c) và `CM7 de-bai` (sổ tám lượt, lượt 8 REJECT ở sha H, commit kế chỉ chạm thước → round 8, `carriedEvals` gồm mọi eval khác; ghi PASS → `loiRa` trả null).
- [ ] **Step 2: Chạy** → đỏ trên cây trước Task 4–7, xanh sau. Ghi số thật vào dòng sổ S3.
- [ ] **Step 3: Commit** `test: chuỗi 18d dựng lại so trước/sau`.

### Task 9: Lời thành răng (AC-10)

**Files:**
- Modify: `plugins/dispatch/scripts/mau/LUAT.md` (mục «Lượt chấm của dãy»: điều 1 nêu `vat-khong-doi`, điều 2–3 giữ); `plugins/feature-loop/skills/feature-loop/SKILL.md` (bỏ câu «Round ≥ 2 PHẢI khai…» và luật khai `verified_commit`); `GUIDE.md` (khớp `so-khoa.cjs --bang`); bốn hạt giống ở `docs/plans/` (dòng `Trạng thái: đã đóng — luot-cham-chi-sinh-khi-vat-doi`); hạt giống 2026-10-17 (ngưỡng hành vi 2)
- Test: ca CM10

- [ ] **Step 1: Viết ca đỏ** `CM10` theo AC-10 và E10.
- [ ] **Step 2: Sửa tài liệu.**
- [ ] **Step 3: Chạy lại** → `PASS: [CM10]`.
- [ ] **Step 4: Commit** `docs: gỡ lời dặn đã có răng của lớp lượt chấm`.

### Task 10: Đột biến hai chiều (E11) và lưới trọn

**Files:**
- Test: ca `CM-DOT` (chín nhát a–h và h2; mỗi nhát chép trọn `plugins/` bằng `git archive HEAD`, kiểm kim khớp đúng một lần rồi chạy ca tương ứng)

- [ ] **Step 1: Viết `CM-DOT`.** Bản chưa tiêm xanh trước; mỗi nhát đỏ đúng thông điệp ghim ở `evals.yaml`.
- [ ] **Step 2: Chạy** `chay.sh CM-DOT` → `PASS: [CM-DOT]`.
- [ ] **Step 3: Chạy lưới trọn của kit một lần** (không song song với phiên khác), sau đó chạy `pre-merge-check.sh`.
- [ ] **Step 4: Commit**; hạ `contract.md` sang `status: implemented`; vào S4.

---

## Lệch so với hợp đồng — cần chủ kho duyệt ở Gate 1.5

Mục Out of scope của hợp đồng ghi: ở `lib/**` chỉ sửa `do-san-tren-nen.cjs`, `evidence-core.cjs` và `pre-merge-check.sh`. Lúc lập kế hoạch, tôi đọc mã và thấy `risk_tiers.stale_scope` còn ba bộ đọc khác, mỗi bộ tự coi «vắng = all»:

- `lib/tep-lenh.cjs` (cờ vàng `paths` sai dạng trên thẻ);
- `scripts/lib/vat-doi-sau-pin.mjs` (bộ xét «bằng chứng cũ» của phiên);
- `scripts/vung-phu-kho.cjs`.

Nếu chỉ đổi hai tệp theo hợp đồng, lưới trước-gộp sẽ coi «vắng = paths» trong khi phiên và thẻ vẫn coi «vắng = all». Hai bên lệch nhau đúng ở chỗ AC-11 đo.

Kế hoạch còn chạm hai chỗ nữa:

- thêm một tệp mới `lib/khoa-mac-dinh.cjs`, làm nguồn duy nhất cho giá trị mặc định;
- sửa `lib/tep-lenh.cjs`. `evidence-core.cjs` không cần sửa, vì nó không tự đọc khoá.

Khuyến nghị: nhận. Lối khác là để `tep-lenh.cjs` và hai bộ đọc ở `scripts/` đọc riêng, chép giá trị mặc định ra ba chỗ, rồi thêm một ca so ba nguồn. Lối đó không chạm thêm tệp `lib/` nào, nhưng lại đúng kiểu lệch writer/reader mà kit đã dẫm nhiều lần.
