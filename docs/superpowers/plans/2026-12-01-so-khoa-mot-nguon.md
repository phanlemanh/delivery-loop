# Sổ khoá một nguồn (V2a) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Một sổ khoá `so-khoa.cjs` là nguồn duy nhất cho mọi khoá cấu hình kit đọc; một hàm `chuanHoa` cho đường đọc tên cũ ở mọi bộ đọc; lệnh kiểm/bật sẵn/khuôn rút từ sổ; khoá `review_skill` chặn PASS khi quy trình soát của kho không chạy; `tu_merge` → `auto_merge`.

**Architecture:** `plugins/acceptance-gate/scripts/so-khoa.cjs` chứa mảng `SO_KHOA` + `chuanHoa(text, tep)` + CLI (`--chuan-hoa`, `--kiem`, `--bang`, `--khuon`, `--bat-san`). `resolveConfigKey`/`resolveConfigList` của `evidence-core.cjs` nạp lười và chuẩn hoá trước khi đi thụt lề; `pre-merge-check.sh` đọc cấu hình qua khối hàm bash có marker gọi `--chuan-hoa`. Gói `dispatch` giữ bí danh `tu_merge` trong `pha.mjs` (ca so khớp với sổ).

**Tech Stack:** Node ≥ 20 (CommonJS/ESM như tệp sẵn có), bash, `node:test` (TAP) cho ca mới.

**Spec:** `docs/superpowers/specs/2026-12-01-so-khoa-mot-nguon-design.md` · hợp đồng `_acceptance/so-khoa-mot-nguon/contract.md` · `evals.yaml`.

## Global Constraints

- Tên khoá chốt (Cổng Phạm vi 01/12): `feature_loop.route_out_of_contract` ← `feature_loop.ngoai_n_tu_dinh_tuyen` · `feature_loop.merge_on_signoff` ← `feature_loop.gop_theo_loi_ky` · `feature_loop.red_on_base` ← `feature_loop.do_san_tren_nen` · `auto_merge` ← `tu_merge` (dieu-khien.json) · mới `feature_loop.review_skill`.
- Làn: `may-bat` · `chinh-sach` · `nguoi-quyet` · `khai-bao`. Làn `may-bat` đúng ba khoá: `feature_loop.route_out_of_contract`, `lo_trinh.chan`, `feature_loop.repin_parallel_suites`.
- Khoá vắng = hành vi trước vòng ở mọi bên đọc. `chuanHoa` trên văn bản không mang tên cũ trả lại đúng từng byte.
- Thiếu `so-khoa.cjs` (bản chép CI cũ, gói cũ) → mọi bộ đọc chạy như trước vòng, không lỗi.
- Không sửa `_acceptance/config.yaml` của kho kit, `CONTEXT.md`, `docs/plans/lo-trinh-*.json`, `docs/research/known-limits-ledger.tsv`, `.claude-plugin/marketplace.json`, `lib/p-tiers.json`, số phiên bản.
- Chữ người đọc (thông điệp, sổ, GUIDE) tiếng Việt; ca thử không in giá trị hay đường của kho tiêu thụ (luật 18).

## Review Focus

1. Tên cũ chỉ trong chú thích hay dưới khối cha khác — không được thành khoá (Task 1, ca `SK-02 khong-phai-khoa`).
2. Giá trị có nháy/chú thích đuôi (`"true"`, `true  # ghi chú`) — so giá trị sau khi bóc, cùng phán quyết với bộ đọc cũ (Task 1, ô trong `SK-03 hai-ten`).
3. Tên cũ và tên mới cùng giá trị — chỉ vàng, không đỏ, văn bản giữ dòng mới (Task 1).
4. `pre-merge-check.sh` chạy ở bản chép CI không có `so-khoa.cjs` — đầu ra bằng trước vòng (Task 3, `SK-04 thieu-so-khoa`).
5. `dieu-khien.json` do bản cũ ghi — đợt đang chạy giữ quyền tự gộp (Task 8, `SK-10 doc-cu`).

---

### Task 1: Sổ khoá và `chuanHoa`

**Files:** Create `plugins/acceptance-gate/scripts/so-khoa.cjs` · Test `tests/scripts/so-khoa.test.mjs` · **Phục vụ:** E1, E2 (phần `chuanHoa`), E3 · **independent:** false (mọi task sau dùng nó)

**Interfaces — Produces:**
- `SO_KHOA: Array<{khoa, tep, ten_cu: string[], giai_thich, lan, dieu_kien: string|null, thuoc, loi_ich, danh_doi, cach_dao, so_do: {gia_tri, nguon}|null, khuon?: string, doi_ten_sau?: string}>` — `tep` ∈ `config.yaml` · `dieu-phoi.config.json` · `dieu-khien.json`; khoá `executors.*` một dòng mẫu.
- `chuanHoa(text: string, tep = 'config.yaml') → { text: string, vang: string[], do: Array<{moi, cu, gia_tri_moi, gia_tri_cu, cau}> }`.
- `tenCuCua(khoa) → string[]` · `dongCua(khoa) → row|null` (khớp `khoa`, `ten_cu`, mẫu `executors.*`).
- CLI `node so-khoa.cjs --chuan-hoa <tệp>` → in văn bản chuẩn hoá; có đỏ → stderr từng câu, thoát 3.

- [ ] Ca `SK-01 truong`: mọi dòng đủ chín trường không rỗng, `lan` ∈ bốn giá trị, mọi `so_do.nguon` khác null tồn tại; khoá `dieu-phoi.config.json` của sổ ⊇ `KHOA_CAU_HINH` (import `plugins/dispatch/scripts/hinh-dang.mjs`).
- [ ] Ca `SK-01 do-phu` + `SK-01-do khoa-la`: hàm `quetKhoa(thuMuc)` quét `plugins/**/*.{cjs,mjs,js,sh}` theo mẫu: đối số chuỗi của `resolveConfigKey|resolveConfigList|configList|docDanhSachKhoa`, `const KHOA = '…'`, `/^<tên>:/` cột 0 trong regex, cộng danh sách bộ đọc tự do viết trước trong ca (12 chỗ của kiểm kê). In «quét N tệp · K khoá · thiếu 0»; K ≥ 60. Mutant: `cpSync` thư mục `plugins` sang tạm, nối `resolveConfigKey(t, 'feature_loop.khoa_la')` vào một tệp → đỏ «sổ thiếu khoá: feature_loop.khoa_la» (bản lành xanh trước trên cùng bản sao).
- [ ] Ca `SK-02 khong-phai-khoa` + `SK-02-do bo-chu-thich`; `SK-03 hai-ten` + `SK-03-do bo-so` (vế `chuanHoa`; vế `resolveConfigKey` ở Task 2).
- [ ] Viết `so-khoa.cjs`: `chuanHoa` đi theo khối cha thụt hai dấu cách (cùng luật `resolveConfigKey`), chỉ đổi tên ở dòng khoá thật (bỏ dòng chú thích), giữ nguyên thụt lề, giá trị, chú thích đuôi; cùng giá trị → bỏ dòng cũ, vàng; khác → giữ cả hai, đỏ. Ngoài ra `doi_ten_sau` cho mười khối ổ cắm (tên đề nghị: `lo_trinh`→`roadmap`, `tri_thuc`→`knowledge`, `tin_hieu`→`signals`, `dieu_phoi`→`dispatch`, `tro_ly_quyet_dinh`→`decision_assistant`, `ban_do`→`product_map`, `design_floor.niem_phong`→`design_floor.sealed`, `design_floor.sinh_lai`→`design_floor.regen_cmds`, `production.nhanh`→`production.branch`).
- [ ] Chạy `node --test tests/scripts/so-khoa.test.mjs` → xanh; commit.

### Task 2: Bộ đọc JS đọc qua `chuanHoa`

**Files:** Modify `plugins/acceptance-gate/lib/evidence-core.cjs` (`resolveConfigKey`, `resolveConfigList`) · `plugins/acceptance-gate/scripts/dinh-tuyen-may.cjs` (`KHOA`) · `plugins/acceptance-gate/lib/do-san-tren-nen.cjs` (`KHOA`) · `plugins/feature-loop/scripts/repin-lane.mjs` (regex dự phòng nhận cả hai tên) · `plugins/acceptance-gate/scripts/gate-card.js` (`KHO_BAT_GOP` đọc văn bản đã chuẩn hoá, tên mới) · ca cũ ghim thông điệp tên cũ trong `tests/scripts/*` · **Phục vụ:** E2, E3 · **independent:** false

**Interfaces — Consumes:** `chuanHoa`, `tenCuCua` (Task 1). **Produces:** `resolveConfigKey` ném `Error` có `.khoa` (tên mới) khi khoá được hỏi nằm trong `do`.

- [ ] Ca `SK-02 ma-tran` (27 ô × năm bên đọc), `SK-02 dung-tung-byte`, `SK-02-do bo-ten-cu`, vế `resolveConfigKey` của `SK-03 hai-ten`.
- [ ] Sửa: `evidence-core` nạp `../scripts/so-khoa.cjs` trong `try` một lần; text đầu vào qua `chuanHoa` trước khi đi; câu lỗi khoá dính đỏ: `<mới>: <v1> ≠ <cũ>: <v2> — sửa một trong hai`.
- [ ] Chạy ca mới + `bash tests/scripts/run-tests.sh --manh mjs:1/3` (và 2/3, 3/3) → sửa ca cũ ghim tên cũ trong thông điệp; commit.

### Task 3: Bộ đọc bash của `pre-merge-check.sh`

**Files:** Modify `plugins/acceptance-gate/scripts/pre-merge-check.sh` (khối `# <<<DOC-CAU-HINH-BASH` … `# DOC-CAU-HINH-BASH>>>`: `cau_hinh_chuan <tệp>` → in đường tệp đã chuẩn hoá hoặc chính tệp khi thiếu node/sổ; đỏ → `VIOLATION [config]` từng câu · `cfg_gia_tri <tệp> <cha> <con>` → giá trị con trực tiếp của khối cha, bóc nháy và chú thích); mọi `sed`/`grep` đọc `$ACC/config.yaml` và cấu hình base đọc tệp đã chuẩn hoá · **Phục vụ:** E4 · **independent:** false

- [ ] Ca `SK-04 bash-js` (rút khối marker ra tệp tạm, `source`, so với `resolveConfigKey` 15 ô + 3 ô chú thích), `SK-04 pre-merge-that`, `SK-04 thieu-so-khoa` (gốc so `git archive 07ef2561`), `SK-04-do bo-chuan-hoa`.
- [ ] Sửa pre-merge; chạy ca + `bash tests/plugins/run-tests.sh --manh vung:1..3` (lọc FAIL); commit.

### Task 4: `--kiem`, `--bang`, `--khuon` và hai khối tài liệu

**Files:** Modify `so-khoa.cjs` (CLI) · `plugins/acceptance-gate/commands/acceptance-init.md` (khối `INIT-FEATURE-LOOP-KEYS` thay khối `# feature_loop:` chú thích; thêm `scripts/so-khoa.cjs` vào `INIT-CI-COPY-LIST`) · `GUIDE.md` §8 mục «Sổ khoá» với khối `GUIDE-SO-KHOA` · **Phục vụ:** E5, E6 · **independent:** false

- [ ] `--kiem --root <kho> [--json]` theo mẫu in design §2.3; thoát 0/1/2. `--bang` in bảng markdown (khoá · tên cũ · làn · giải thích). `--khuon` in khối YAML khuôn từ các dòng có `khuon` (có `model_carry_cmd`, `review_skill`; `route_out_of_contract: true` mở).
- [ ] Ca `SK-05 kiem`, `SK-05-do loi-ich-rong`, `SK-06 khuon`, `SK-06 guide`, `SK-06-do bo-model-carry`. Ca cũ ghim khuôn init (`INIT-CI-COPY-LIST`, khuôn config) chạy lại xanh.
- [ ] Ghi hai khối bằng đầu ra lệnh (không gõ tay); commit.

### Task 5: `--bat-san`

**Files:** Modify `so-khoa.cjs` · **Phục vụ:** E7 · **independent:** false

- [ ] Ghi qua `spawnSync(node, [config-patch.mjs, --config, --key, --value, --write])`; điều kiện `lo_trinh.chan` bằng `docBat` của `lib/chan-lo-trinh.cjs` + `lo_trinh.tep` khai; `repin_parallel_suites` luôn «chưa kiểm được điều kiện».
- [ ] Ca `SK-07 bat-san` (bốn kho thử), `SK-07 lan-da-phe`, `SK-07-do them-lan`, `SK-07 vang-la-cu`, `SK-07-do ghi-de`; commit.

### Task 6: `review_skill` ở ba chỗ

**Files:** Modify `plugins/feature-loop/scripts/s4-args.mjs` (đọc `feature_loop.review_skill` qua `resolveConfigKey`; ghi `reviewSkillPath` tuyệt đối + `reviewSkillDeclared: true`; tệp vắng → `die`) · `plugins/feature-loop/workflows/acceptance-verify.js` (đầu tệp: `args.reviewSkillDeclared === true && !args.reviewSkillPath` → `blockedEarly('(args)', 'kho khai quy trình soát của kho (feature_loop.review_skill) mà args thiếu reviewSkillPath — sinh lại args bằng s4-args.mjs')`) · `pre-merge-check.sh` (luật mới: kho khai `review_skill` qua `cfg_gia_tri`, hồ sơ trong diff verdict PASS, dòng `bang-dieu-kien` cuối của `run-log.jsonl` thiếu hoặc hàng `soat-kho` ≠ `dat` → `VIOLATION [<slug>]: kho khai quy trình soát mà lượt chấm chạy thiếu nó`) · `plugins/feature-loop/skills/feature-loop/SKILL.md` (câu «thêm field reviewSkillPath» đổi thành: s4-args tự ghi khi kho khai `feature_loop.review_skill`) · **Phục vụ:** E8 · **independent:** false

- [ ] Ca `SK-08 s4-args`, `SK-08 phan-quyet` (nạp workflow qua `tests/workflows/harness.mjs` `runWorkflow`), `SK-08 args-tay` (kho thử git, hồ sơ PASS, dòng `bang-dieu-kien` do `runWorkflow` sinh), `SK-08-do bo-ve`, `SK-08-do pre-merge-im`; `bash tests/workflows/run-tests.sh` xanh; commit.

### Task 7: Đọc-cũ trên cấu hình kho tiêu thụ

**Files:** Test only (`SK-09 kho-tieu-thu`, `SK-09-do bam-lech`) · **Phục vụ:** E9 · **independent:** false

- [ ] Kho ghim trong ca: `delivery-loop@07ef2561`, `onehub-inventory@6038c5d4`, `onehub-quy-hang@f7218b5f`, `crm@074c10a1`; đọc bằng `git -C <anh em của checkout chính>/<kho> show <sha>:_acceptance/config.yaml`; bộ đọc cũ từ `git archive 07ef2561 plugins/acceptance-gate`; so băm sha256 giá trị; in chỉ tên khoá và số đếm; cần kit + ≥1 kho tiêu thụ, không thì thoát 3; commit.

### Task 8: `auto_merge` và lệnh gộp đọc `merge_on_signoff`

**Files:** Modify `plugins/dispatch/scripts/pha.mjs` (`TEN_CU_AUTO_MERGE = ['tu_merge']`; `docPha` trả `auto_merge` đã chuẩn hoá + `co_vang`; hai tên khác giá trị → ném; `datPha` ghi `auto_merge`) · `tho.mjs`, `tin-giao.mjs`, `gop.mjs`, `chuyen-gop.mjs` (đọc `.auto_merge`) · `chan-doan.mjs` (in cờ vàng) · `gop.mjs` `khoaGopTheoLoi(text, soKhoa)` (chuẩn hoá bằng `so-khoa.cjs` của `--loi` khi có, đọc `merge_on_signoff`; không có → tên cũ như trước) · Test `tests/dieu-phoi/so-khoa-auto-merge.test.mjs` + ca cũ ghim `tu_merge` trong `tests/dieu-phoi/*` · **Phục vụ:** E10, E2 (bên đọc gop) · **independent:** false

- [ ] Ca `SK-10 ghi-moi`, `SK-10 doc-cu` (tệp do `pha.mjs` của `git archive 07ef2561` ghi), `SK-10 hai-ten`, `SK-10 trong-dot`, `SK-10 so-khop`, `SK-10-do bo-ten-cu`; suite `tests/dieu-phoi` xanh; commit.

### Task 9: Hạt giống và chạy trọn

**Files:** Create `docs/plans/2026-12-01-hat-giong-doi-ten-khoi-khoa.md` (mười khối, tên đề nghị, số bộ đọc, cách chuyển bằng `chuanHoa`; thêm mục «đường nền tính tệp của vòng vào bước kiểm bản đồ» đo 01/12) · **Phục vụ:** OOS-1 · **independent:** false

- [ ] Chạy `bash _acceptance/so-khoa-mot-nguon/rang/chay.sh AC-1` … `AC-10` → cả mười «đạt»; chạy mọi `suite_keys` của kho; vẽ lại bản đồ (`product-map.mjs --root .`); đặt hợp đồng `status: implemented`; commit.
