# Luật mẫu cho lượt chấm của dãy — kế hoạch thi công

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Khuôn luật đợt của gói điều phối mang mục «Lượt chấm của dãy» (ba điều), sách vòng nói khớp với nó, và có
bộ ca giữ chữ khớp mã cùng một lệnh đếm ngưỡng.

**Architecture:** Vật là CHỮ ở hai tệp markdown của kit; không hành vi máy nào đổi. Thước là một tệp ca
`node:test` đo bản luật do chính `ghepLuat` phát ra và so tên trong khối với mã nạp từ bản đang đo. Lệnh đếm sống
trong hồ sơ (không vào gói), đọc dòng `round-tally` qua bộ đọc của kit.

**Tech Stack:** Node ≥ 20 (`node:test`, ESM `.mjs`), bash cho `rang/chay.sh`, git (`git archive` cho cây gốc vòng).

**Spec:** `_acceptance/luat-mau-luot-cham-cua-day/design.md` (nguyên văn khối ở mục «Chữ sẽ vào khuôn») ·
`contract.md` (AC-1…AC-8) · `evals.yaml` (tên ca và thông điệp ghim từng ca).

## Global Constraints

- Không sửa `s4-args.mjs`, `acceptance-verify.js`, hook, lõi đợt, thẻ hay bất kỳ hành vi máy nào.
- Câu «KHÔNG tự chạy evals trong main loop» ở cuối S3 của sách vòng giữ nguyên từng chữ.
- Gốc vòng: `526cad2b111ef9b4fa1ae62f639e7c15d25ee572`. Cây ở gốc vòng lấy bằng `git archive <sha> <trọn thư mục>`.
- Mọi đường dẫn trong tệp ca và script suy từ vị trí tệp (`import.meta.url`, `dirname "$0"`), không hardcode.
- Mỗi ca «-do»: bản lành xanh TRƯỚC, bước tiêm kiểm đã đổi tệp, ghim đúng thông điệp trong `evals.yaml`.
- Chữ người đọc viết tiếng Việt theo `CONTEXT.md`: «dãy», «giới hạn», «lượt chấm», «tác tử chấm».
- Thứ tự commit: tệp ca (đỏ) đứng trước commit vật — chiều đỏ nằm trong lịch sử.

## Review Focus

1. Luật riêng của đợt rỗng hoặc tự mang một tiêu đề `## Lượt chấm của dãy` — bản luật ghép vẫn phải được đếm đúng một
   mục CỦA KHUÔN (ca «AC-1-im luat-rieng-khac» dùng luật riêng có chữ ấy trong thân, không ở tiêu đề).
2. Kho không có thư mục `_acceptance/`, hoặc hồ sơ không có `evals.yaml`/`decisions.jsonl` — lệnh đếm in số 0 cho phần
   thiếu, không ném (ca «AC-7 kho-trong», và hồ sơ thiếu `evals.yaml` trong ca «AC-7 long-running-tach-o»).
3. Dòng `round-tally` có `ts` rỗng (cây gốc có một hồ sơ như vậy) — không làm hỏng phép xếp «mười lượt sớm nhất»; với
   `--tu` hồ sơ ấy bị loại (ca «AC-7 tu-ngay-giua» đếm tay cùng luật).
4. Đối số sai: `--tu` không phải ngày, `--ho-so` nêu hồ sơ không tồn tại — thoát 3 kèm tên, không in số (ca «AC-7
   doi-so-sai»).
5. Bộ đọc của kit thoát 2 và cắt stdout khi ghi qua ống với đầu ra lớn — lệnh đếm cho bộ đọc ghi ra TỆP, không đọc qua
   ống (ca «AC-7 dem-kho-kit-goc-vong» chạy trên 229 hồ sơ, đầu ra của bộ đọc vượt 64 KB).

---

### Task 1: Tệp ca AC-1, AC-2 và hai tệp chữ

**Files:**
- Create: `tests/dieu-phoi/luat-mau-luot-cham-cua-day.test.mjs`
- Create: `_acceptance/luat-mau-luot-cham-cua-day/rang/chay.sh`
- Modify: `plugins/dispatch/scripts/mau/LUAT.md` (chèn mục trước `## Mời người ở cuối lượt`)
- Modify: `plugins/feature-loop/skills/feature-loop/SKILL.md` (gạch đầu dòng «**S4, ghim lại, đường nền:**» của khối `TRONG-DOT`)

**Evals:** E1, E2 · **independent:** false

**Interfaces — Produces** (các task sau dùng lại, cùng tệp ca):
- `KIT`, `GOC_VONG` (sha), `tam(tienTo)`, `banSaoPlugins(...tiem)` → đường tới bản sao TRỌN `plugins/` (mỗi chỗ tiêm
  `[tệp tương đối plugins/, cũ, mới]` hoặc `[tệp, hàm]`; ném khi không áp được hay không đổi tệp),
  `cayGoc(thuMuc)` → đường tới `<thuMuc>` lấy bằng `git archive GOC_VONG <thuMuc>` (cache theo tên; ném «không lấy được
  cây ở gốc vòng <sha>»), `banLuat(gocPlugins, luatRieng?)` → `{ luat, khuon }`, `khoi(text, ten)`, `cacMuc(text)`,
  `dieu(khoiText)` → `[{ so, ten, than }]`.
- Hàm kiểm trả MẢNG chuỗi lỗi (rỗng = đạt): `kiemAC1(gocPlugins, luatRieng?)`, `kiemAC2(gocPlugins)`.

- [ ] **Step 1:** Viết `chay.sh` theo mẫu `_acceptance/khuon-luat-dot-khop-goi/rang/chay.sh` (bảng `CA` từng tiêu chí
  đúng tên ca trong `evals.yaml`; AC-6 và AC-7 để nhánh riêng ở Task 4 và 3).
- [ ] **Step 2:** Viết các ca AC-1 và AC-2 (tên và thông điệp ghim: `evals.yaml` E1, E2). Ca «-do» tiêm vào bản sao.
- [ ] **Step 3:** Chạy `bash _acceptance/luat-mau-luot-cham-cua-day/rang/chay.sh AC-1` — mong ĐỎ («bản luật không có mục
  «Lượt chấm của dãy»»). Commit tệp ca + `chay.sh` (`test:`).
- [ ] **Step 4:** Chèn mục vào `LUAT.md` đúng nguyên văn design (khối `LUAT-LUOT-CHAM`, khối con
  `CHAY-THU-KHONG-CHAM`); sửa gạch đầu dòng S4 của `TRONG-DOT` trong `SKILL.md`: thêm câu chạy thử khi `luat` có điều
  ấy, cùng khối `CHAY-THU-KHONG-CHAM`, và câu «KHÔNG tự chạy evals trong main loop» ở cuối S3 cấm phiên chính tự CHẤM,
  không cấm chạy thử.
- [ ] **Step 5:** `chay.sh AC-1` và `chay.sh AC-2` — mong «đạt». Commit hai tệp chữ (`feat:`).

### Task 2: Ca AC-3, AC-4, AC-5 — chữ khớp mã

**Files:** Modify: `tests/dieu-phoi/luat-mau-luot-cham-cua-day.test.mjs`

**Evals:** E3, E4, E5 · **independent:** false (cùng tệp ca với Task 1)

**Interfaces — Consumes:** mọi hàm của Task 1. **Produces:** `kiemAC3(gocPlugins)`, `kiemAC4(gocPlugins)`,
`kiemAC5(gocPlugins, gocPluginsGocVong)`.

Nguồn so (nạp từ `gocPlugins`, không gõ lại):
- AC-3: `REPIN_MACHINE_EXECUTORS` và `staleByPaths` của `acceptance-gate/lib/evidence-core.cjs` (loại không chạy thử:
  dựng một `evals.yaml` mã sinh mang đúng loại ấy kèm `paths`, lý do trả về khác `evals-hong` = bộ đọc nhận); lời chặn:
  `quyet(dauVao, { timDot })` của `dispatch/scripts/hook-chan-s4.mjs` trên một thư mục đợt mã sinh (cấu hình
  `CFG_PHAT_LICH` của `tests/dieu-phoi/loi/mau-thu.mjs`), lệnh `node <gốc>/feature-loop/scripts/s4-args.mjs` — tên điều 1
  nêu phải là tiền tố trước dấu «:» của `loi`.
- AC-4: `OOC_GLOSS_NGUOI['known-limits']`, `['new-contract']` của `acceptance-gate/lib/out-of-contract.cjs`; câu thứ ba
  = cụm cuối của dòng «Mỗi mục: … — đổi bằng dòng lệnh ký.» rút từ `acceptance-gate/scripts/gate-card.js`.
- AC-5: định danh = trọn chuỗi trong một cặp backtick của khối; tra nguyên chuỗi trong các tệp chữ của
  `cayGoc('plugins')`.

- [ ] **Step 1:** Viết ba hàm kiểm và các ca (tên, thông điệp ghim: `evals.yaml` E3–E5).
- [ ] **Step 2:** `chay.sh AC-3`, `AC-4`, `AC-5` — mong «đạt» (vật đã có từ Task 1; chiều đỏ là các ca «-do»).
- [ ] **Step 3:** Commit (`test:`).

### Task 3: Lệnh đếm ngưỡng và ca AC-7

**Files:**
- Create: `_acceptance/luat-mau-luot-cham-cua-day/rang/dem-luot-sau-dat.mjs`
- Modify: `tests/dieu-phoi/luat-mau-luot-cham-cua-day.test.mjs`, `rang/chay.sh`

**Evals:** E7 · **independent:** false

**Giao diện lệnh:** `node dem-luot-sau-dat.mjs --root <kho> [--tu <YYYY-MM-DD>] [--ho-so <slug,slug>]` → MỘT dòng JSON:

```json
{"ho_so":0,"luot":0,"dong_hong":0,"sau_dat":0,"sau_dat_khong_so":0,
 "luot_1":{"co_bang":0,"may_do":0,"chi_do_dai":0},
 "muoi_dau":{"xet":0,"may_do":0,"chi_do_dai":0,"ho_so":[]},"du_mau":false}
```

Luật đếm (mỗi dòng một quyết định):
- Lượt = dòng `round-tally` bộ đọc của kit trả ở `tallies` (`plugins/feature-loop/scripts/round-tally-read.mjs`, đường
  suy từ vị trí script, stdout của nó ghi ra tệp tạm); `dong_hong` = số phần tử `malformed`. Hồ sơ = thư mục có ≥ 1 lượt.
- `sau_dat` = lượt đứng sau một lượt `verdict: "PASS"` của cùng hồ sơ, theo thứ tự dòng. `sau_dat_khong_so` = trong đó
  không có dòng sổ `stage: "gate2"` mang `at` nằm giữa giờ lượt đạt gần nhất và giờ lượt ấy (tính cả hai đầu).
- Lượt 1 có bảng = hồ sơ có dòng `bang-dieu-kien` cùng `ts` và `round` với lượt đầu. Eval đỏ = hàng `loai: "eval"`,
  `trang_thai: "do"`, loại `test`/`script` theo `parseEvals` của `plugins/acceptance-gate/lib/eval-yaml.cjs`. `may_do` =
  lượt có ≥ 1 eval đỏ KHÔNG khai `long_running`; `chi_do_dai` = lượt chỉ đỏ ở eval khai `long_running`.
- `muoi_dau` = mười lượt 1 có bảng sớm nhất theo `ts` (rỗng xếp cuối); `du_mau` = `luot_1.co_bang >= 10`.
- `--tu`: chỉ hồ sơ có lượt đầu `ts >= <ngày>T00:00:00Z`; `ts` rỗng bị loại. `--ho-so`: chỉ các hồ sơ nêu.
- Thoát 0 · 2 khi `dong_hong > 0` (vẫn in dòng JSON) · 3 khi đối số sai, hồ sơ nêu không tồn tại, hay bộ đọc của kit
  không chạy được (không in JSON, stderr gọi tên).

Số kỳ vọng trên `cayGoc('_acceptance')` (đo 21/12 bằng kịch bản khác, trước khi lệnh tồn tại): hồ sơ 229 · lượt lành
559 + dòng hỏng 2 = 561 · sau đạt 115 · không sổ 75 · lượt 1 có bảng 33, `may_do` 1 + `chi_do_dai` 4 = 5 · mười đầu:
`may_do` 0 · `--tu 2026-11-01` → 72 hồ sơ. Ba hồ sơ liệt kê tay: `premerge-nhu-ci-truoc-khi-mo-pr` (đạt, đạt · sau đạt
1 · không sổ 1), `bo-bai-chung-khai-duoc-lenh-dai` (đạt, đạt · 1 · 1), `eval-chay-dung-moi-truong` (đạt, đạt · 1 · 0).

- [ ] **Step 1:** Viết các ca AC-7 (tên: `evals.yaml` E7, thêm «AC-7 doi-so-sai») và nhánh `AC-7` của `chay.sh`.
- [ ] **Step 2:** `chay.sh AC-7` — mong ĐỎ (chưa có lệnh). Commit (`test:`).
- [ ] **Step 3:** Viết `dem-luot-sau-dat.mjs`. `chay.sh AC-7` — mong «đạt». Commit (`feat:`).

### Task 4: AC-6 — các bộ ca đang đọc khuôn

**Files:** Modify: `_acceptance/luat-mau-luot-cham-cua-day/rang/chay.sh`

**Evals:** E6 · **independent:** false

- [ ] **Step 1:** Nhánh `AC-6` chạy lần lượt ba lệnh của E6; với lệnh đầu đòi «# fail 0», «# pass» > 0, và «# skipped»
  không lớn hơn hằng `BO_QUA_GOC` ghi cạnh lệnh (đo một lần trên cây gốc vòng — số ghi kèm ngày đo). Lệnh nào thoát khác
  0 thì in tên lệnh, thoát 1. Dòng cuối «chay.sh AC-6: đạt (3 lệnh)».
- [ ] **Step 2:** `chay.sh AC-6` — mong «đạt». Commit (`test:`).

### Task 5: Hạt giống điều 4 và sổ

**Files:**
- Create: `docs/plans/2026-12-21-hat-giong-trinh-lai-cong-pham-vi-khi-nghia-doi.md`
- Modify: `_acceptance/luat-mau-luot-cham-cua-day/opportunity.md` (trích tên tệp hạt giống), `decisions.jsonl`

**Evals:** không (theo lời chủ kho ở Hỏi-2: «để sau») · **independent:** true

- [ ] **Step 1:** Ghi hạt giống: nguyên văn điều 4 từ design, vì sao để sau, ngưỡng mở, giá nếu để nguyên.
- [ ] **Step 2:** `node tests/plugins/vao-co-o.test.mjs VC8` — mong PASS. Commit (`docs(hat-giong):`).
