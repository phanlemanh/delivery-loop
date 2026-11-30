# Thiết kế — vòng gốc «xanh phải được chứng» (lát A + lát B bước 1)

Hồ sơ: `_acceptance/xanh-phai-duoc-chung/` · hạng T3 · gốc nhánh `ce86ecd7` (commit gộp PR #56).
Đề bài: `migration/de-bai-vong-goc-xanh-phai-duoc-chung.md` và bản truy nguyên `migration/truy-nguyen-goc-re-tu-issue.md`
(nhánh `chuyen-nha`). Liên quan #43, #44, #45, #48, #50, #51.

## 1. Vấn đề — một câu

Kit tính màu xanh bằng phép trừ: «đạt» là thứ còn lại khi không chuông nào đã biết kêu, nên «không có gì» và «không đọc
được gì» ra cùng một kết quả. Vòng này đổi hai bên ĐỌC (thẻ) và một bên VIẾT (lượt chấm) để sự vắng mặt có tên. Vòng
KHÔNG đổi luật phán quyết và KHÔNG đổi mặc định của kho nào.

## 2. Số đo lại trên gốc nhánh `ce86ecd7` (thay cho số của đề bài)

| Chỗ | Đo ở đây |
|---|---|
| Hàm đọc của thẻ | `plugins/acceptance-gate/scripts/gate-card.js:62–63` (`MAX` = 1 MB, trả `''` cho vắng · quá cỡ · lỗi) |
| Chỗ gọi hàm đọc | chuỗi `read(` 51 lần trên 46 dòng |
| Chỗ bắt lỗi của thẻ | 32 (`catch (` 31 + `catch {` 1) |
| Chuỗi phán quyết | `plugins/feature-loop/workflows/acceptance-verify.js:2079–2094`; tệp 2273 dòng |
| Bên đọc sổ quyết định của thẻ | `gate-card.js:417–435` (`readLedger`, không xét `supersedes`) |
| Luật `supersedes` của thư viện | `plugins/acceptance-gate/lib/workspace-record.cjs:187–192` (dòng nghỉ), `:345–349` (dòng quan sát) |
| Cờ C3 · C2 · C6 · C7 của vòng vá | `gate-card.js:1457`, `:1458`, `:1459`, `:1460`; bắt lỗi im quanh C6/C7 `:1175–1179` |
| `git ls-files` hỏng bị nuốt (Ngoài-4/8) | `plugins/acceptance-gate/lib/tep-lenh.cjs:62–67` → `coVangEval` `:88` dùng `[]` |
| Máy tự định tuyến không xét mức (#45) | `plugins/acceptance-gate/scripts/dinh-tuyen-may.cjs:60–70`: chín vế, không vế nào đọc `severity` |
| Khoá `ngoai_n_tu_dinh_tuyen: true` | bật ở **4/4** kho (kit, Inventory, crm, Quỹ hàng) |
| Tệp hồ sơ quá 1 MB mà thẻ đọc | 1 tệp ở 4 kho: `run-log.jsonl` 1,99 MB của một hồ sơ đã ký ở Inventory (crm 18 và Quỹ hàng 5 tệp quá 1 MB đều là ảnh/trang HTML thẻ không đọc bằng hàm đọc); kit 0 |
| Lối khai «không chạy» | chỉ phép máy: `evidence-core.cjs:637–644` `machineEvalIdsSkipped`, `s4-args.mjs:142–151` |

## 3. Lát A — bên đọc của thẻ có ba trạng thái (G2)

**Bộ đọc chung** `plugins/acceptance-gate/lib/doc-tep.cjs`: `docTep(p, { max })` → `{ trang_thai: 'co' | 'vang' |
'khong-doc', noi_dung, ly_do }`. `vang` CHỈ khi lỗi là `ENOENT`/`ENOTDIR` (tệp không có — hồ sơ chưa tới bước ấy); quá cỡ
và mọi lỗi đọc khác là `khong-doc` kèm lý do có tên. Hằng cỡ ở MỘT khối marker `DOC-TEP-CO`: tệp chữ 1 MB như cũ; tệp
nhật ký dòng (`*.jsonl`) 16 MB — sổ chạy đọc trọn để không mất dòng ghim, dòng định tuyến, dòng vật/thước nằm cuối tệp
(#48). Quá 16 MB vẫn là `khong-doc`, không bao giờ im.

**Hồ sơ đã ký giữ hành vi đọc cũ** (khuyến nghị ở câu hỏi «chính sách đọc» của Cổng Phạm vi, theo luật đề bài «thẻ của hồ
sơ đã ký không đổi»): status `signed-off`/`machine-cleared` → trần 1 MB cho mọi tệp và không khối `khong-doc` — tệp quá cỡ
đọc như vắng, y như trước vòng. Ca kiểm so quan hệ: thẻ của hồ sơ đã ký có tệp quá cỡ bằng từng byte thẻ của cùng hồ sơ bỏ
tệp ấy. Giá: hồ sơ đã ký ở Inventory (sổ chạy 1,99 MB) giữ thẻ im như hôm nay; #48 được phủ cho mọi hồ sơ còn mở.

**Thẻ** giữ chữ ký `read(p) → chuỗi` cho 51 chỗ gọi (không chỗ gọi nào phải sửa), nhưng hàm ấy đi qua `docTep` và ghi mọi
`khong-doc` vào MỘT danh sách `KHONG_DOC` (khoá theo đường dẫn — một tệp đọc nhiều lần vẫn một dòng). Bắt lỗi nào trong thẻ
xếp «nối khối» gọi `ghiLoi(ma, phan, e)` thay vì nuốt. Cuối thẻ (cả hai cổng, cả `--extract` lẫn HTML) in MỘT khối
`data-khoi="khong-doc"` «Thẻ không đọc được — các phần dưới có thể đang thiếu» liệt từng tệp/nguồn · lý do · phần thẻ bị
ảnh hưởng. Danh sách rỗng → không khối, không khoá `khong_doc` trong `--extract`: thẻ của hồ sơ không có tệp hỏng không đổi.

**Luật xếp chỗ bắt lỗi** (bảng rà `_acceptance/xanh-phai-duoc-chung/ra-soat-catch.md`, mỗi chỗ một hàng, một kết cục):
nối khối khi lỗi làm một phần thẻ im lặng thành rỗng; im đúng khi (a) chỗ ấy đã có cờ/dòng có tên trên thẻ, (b) dòng sổ
hỏng từng dòng đã được đếm và in, (c) mô-đun tuỳ chọn vắng hẳn (`MODULE_NOT_FOUND` của chính mô-đun — bản cài đời trước,
cùng nếp `gate-card.js:336`), hoặc (d) lỗi ở nhánh từ chối dựng thẻ. Lỗi KHÁC `MODULE_NOT_FOUND` ở mô-đun tuỳ chọn là lỗi
thật → nối khối.

**Hai mục ngoài hợp đồng của vòng vá nhận vào lát A:** Ngoài-4/8 — `coVangEval` nhận `files: null` từ `dsTepGit` thì trả
`khongDoc: 'git ls-files lỗi: …'` và `pathsVang: []` thay vì báo mọi mục `paths` là «không có trong kho»; thẻ nối nó vào
khối. Ngoài-7 — bắt lỗi quanh `coVangEval` ở thẻ nối khối.

**Luật `supersedes` dùng chung (#50):** `workspace-record.cjs` thêm `idBiThay(dong) → Set` (id nào là giá trị
`supersedes` của một dòng KHÁC thì hết hiệu lực; chuỗi thay nối tiếp làm mọi mắt trước hết hiệu lực). Hai chỗ đang tự viết
vị từ ấy (`nghi`, `thucTe`) gọi hàm này — MỘT luật, không thêm luật thứ mười một. Thẻ Cổng Bằng chứng của hồ sơ đang trình
ký (`implemented`/`verified`) lọc dòng bị thay khỏi «Quyết định CHƯA duyệt» và «Đã duyệt từ Gate 1», in một dòng
`data-khoi="bi-thay"` «N dòng sổ đã bị thay — không in: d-a → d-b, …». Hồ sơ đã ký giữ thẻ như cũ (nếp AC-9 của vòng vá).
Thẻ Cổng Phạm vi đã tách dòng S1 bị thay qua `can-cu-s1.cjs` (lớp `bi-thay`) — không đổi.

## 4. Lát B bước 1 — bảng điều kiện của PASS (G1), CHỈ IN

**Bên viết = mã lượt chấm** (`acceptance-verify.js`), ngay sau dòng tổng kết lượt, trước bước tác tử tổng hợp: một dòng
run-log `kind: "bang-dieu-kien"` cho mỗi lượt. Không tác tử nào chạm dòng này; vòng chính chép `result.runLog` nguyên văn
như mọi dòng khác. Không tệp hồ sơ mới.

**Khuôn ở MỘT chỗ** — khối marker `BANG-DIEU-KIEN` trong workflow (danh sách loại hàng + danh sách trạng thái đóng + nhãn
người đọc). Bên đọc `plugins/acceptance-gate/lib/bang-dieu-kien.cjs` mang bản chép khối ấy (lib được chép sang kho tiêu thụ,
nơi không có workflow — cùng nếp `nhan-canh-gay.cjs` `NHAN-CANH-GAY-NGUON`), và ca kiểm so hai khối bằng nhau từng ký tự.

Dòng:
```
{"ts","sha","round","kind":"bang-dieu-kien","hang":[{"loai","ma","nhan","trang_thai","ly_do"?,"vong"?,"so"?,"chi_tiet"?}]}
```
Trạng thái (danh sách đóng — sáu, đối chiếu chuẩn ngành TAP 13 «ok / not ok / # SKIP / # TODO / Bail out» và JUnit XML
«passed / failed / skipped / error»): `dat` đạt · `do` đỏ · `mang-sang` mang sang từ vòng N · `khong-chay` không chạy (kèm
lý do đã khai) · `chay-ma-rong` chạy mà rỗng · `khong-doc` không đọc được.

Hàng (mỗi thứ lượt chấm PHẢI làm ở lượt ấy — thứ không phải làm thì không có hàng):

| Loại | Mã | Luật trạng thái |
|---|---|---|
| eval máy | `E<n>` | mang sang → `mang-sang`; khai `not-run` → `khong-chay`; mã đúng kỳ vọng → `dat`, trừ khi s4-args gắn cờ C6 (paths vắng) hay C7 (tự tính merge-base) cho eval ấy → `chay-ma-rong` kèm lý do; mã sai → `do`; lệnh không chạy được → `khong-doc`; pass-rate hỗn hợp → `do` kèm pass_rate |
| eval giao diện | `E<n>` | mang sang → `mang-sang`; trả về exit 0 → `dat`; exit khác 0 → `do`; tác tử không trả → `khong-doc` |
| eval phán xét | `E<n>` | panel mang sang → `mang-sang`; đa số PASS → `dat`; đa số FAIL → `do`; không đa số → `khong-doc`; không khai input → `khong-doc` |
| làn | `may` · `giao-dien` · `hoi-dong` | làn có chạy trọn không (không phải phép có đạt không — tránh in một điều hai lần): mọi tác tử trả → `dat`; tác tử chết → `khong-doc` |
| làn | `duong-nen` | đo trọn → `dat`; không đo lượt này (evals không đổi) → `mang-sang`; hạ tầng hỏng → `khong-doc`; có lệnh không phân biệt → `chay-ma-rong` (nêu lệnh) |
| làn | `tim-loi:<khoá>` | làn chạy → `dat`; chết → `khong-doc`; cố ý không spawn → `khong-chay` kèm lý do (vùng vật rỗng · diff không chạm tệp đo) |
| làn | `soat-kho` | có `reviewSkillPath` → `dat` (gắn với `tim-loi:invariants`); vắng → `khong-chay` «thiếu tham số reviewSkillPath — làn soát theo quy ước chung chạy thay» (#44) |
| làn | `phan-loai` | có finding: chạy trọn → `dat`, hỏng → `khong-doc`; không finding → không hàng |
| làn | `phan-bac` | có finding cần phản bác: đủ → `dat`; refuter chết → `khong-doc` kèm số mục |
| mục | `muc:ngoai:high` … | mục còn mở theo trong/ngoài hợp đồng × nặng/vừa/thấp → `do` kèm `so` và `chi_tiet` (tiêu đề · tệp · AC); mục ngoài hợp đồng mang sang → `mang-sang`; mục chưa phản bác → `khong-doc` |

**Luật phán quyết giữ nguyên:** khối dựng bảng chỉ ĐỌC biến đã tính (`machine`, `panels`, `triaged`, `REVIEWERS_ACTIVE`…)
và đặt sau `verdict`; không gán lại biến nào. Ca kiểm so verdict của ma trận trên bản lành với bản sao bỏ khối dựng bảng.

**Thẻ Cổng Bằng chứng** (hồ sơ đang trình ký có dòng bảng của lượt cuối): MỘT khối `data-khoi="bang-dieu-kien"` «Điều
kiện của PASS» liệt mọi hàng không phải `dat` trong hai nhóm: **«Chưa đạt»** (`do`, `khong-doc`, `chay-ma-rong`) xếp
`muc:ngoai:high` đầu (#45), rồi mục trong hợp đồng (#43), rồi eval, rồi làn; **«Đã khai — không chạy hoặc mang sang»**
(`khong-chay`, `mang-sang`) gom MỘT dòng xám cuối khối. Nhóm thứ hai không phải lỗi: eval mang sang là đạt (ca #49 của vòng
vá giữ nguyên), làn soát của kho không chạy vì kho không có quy trình riêng là sự thật đã khai — nên nó không được chen vào
nhóm «Chưa đạt» làm nhiễu hàng mức nặng. Không hàng nào không đạt → không khối, thẻ bằng từng byte thẻ của cùng hồ sơ không có dòng bảng. Bảng
có mặt thì bốn cờ rời của vòng vá — C3 (khối «Trong hợp đồng»), C2 (eval mang sang), C6, C7 — KHÔNG in (cùng điều đã ở
hàng của bảng); hồ sơ không có dòng bảng giữ bốn cờ như cũ (đường đọc cũ). Dòng bảng hỏng hay mang trạng thái ngoài
danh sách → vào khối «Thẻ không đọc được», bốn cờ cũ in lại.

## 5. Cân trên mọi kho (luật 26/09)

- **Kho không có sự cố được gì:** thẻ của hồ sơ không có tệp hỏng không đổi; nhóm «Chưa đạt» chỉ hiện khi có thứ đã xảy ra
  mà hôm nay không ai thấy. **Mất gì:** khối sẽ hiện trên GẦN NHƯ MỌI thẻ Cổng Bằng chứng của kho KHÔNG truyền
  `reviewSkillPath` (kho kit, và mọi kho không có skill soát riêng) — ở dạng một dòng xám «Đã khai — không chạy: quy trình
  soát của kho», cộng eval mang sang nếu có. Tỉ lệ thẻ có nhóm «Chưa đạt» đo trên lượt PASS cũ của bốn kho ở §7. Một dòng
  run-log thêm mỗi lượt (≈ 1–4 KB).
- **Hành vi cũ có ai dựa không:** không bên đọc nào của kit đọc dòng `kind` lạ (evidence-core, recheck, round-tally-read,
  loop-health đều lọc theo `kind`/`run_id`). Thẻ hồ sơ đã ký: không đổi (giữ hành vi đọc cũ — §3); nếu chủ kho chọn lối
  «đọc mới ở mọi trạng thái» thì đúng một hồ sơ đã ký ở bốn kho đổi thẻ (Inventory, sổ chạy 1,99 MB) — về phía sự thật.
- **Không đổi mặc định:** không khoá cấu hình mới; phán quyết không đổi; định tuyến máy chỉ đổi nếu chủ kho nhận câu hỏi #45 (mục nặng).

## 6. Ngoài phạm vi (ghi hạt giống, mỗi cái có dòng `Gốc:`)

- Lát B bước 2 — đảo mặc định «hàng lạ hay hàng vắng ra chờ người» (cần số đo của bước 1 + lời phê + ADR).
- Lát C — báo cáo do mã dựng.
- Lối khai «không chạy» cho phép nhìn và phép phán xét (#51) — xem câu hỏi #51 ở Cổng Phạm vi.
- #47 (câu hỏi «màn hứa / máy chủ ghi» của bước dò lỗ) và #52 (thẻ điền sẵn «SP-n: sửa vật»; bộ dò luật khớp chú thích) —
  câu hỏi #47 và #52 ở Cổng Phạm vi.
- Bộ sinh hàng sổ giới hạn `tools/so-gioi-han.mjs` so số lượng, không so nội dung (ứng viên G1, chỉ kho kit).
- Thư viện đọc hồ sơ dùng chung cho mọi bên đọc; #46, #54, #53, C5, #55.

## 7. Số đo giao kèm vòng

Bảng «lượt PASS cũ có hàng không đạt» trên bốn kho: lệnh `_acceptance/xanh-phai-duoc-chung/do/pass-cu.mjs` dựng hàng từ
vật hồ sơ đã có (bảng eval của báo cáo, `evals.yaml`, `review-findings.md`, dòng `finding`/`baseline-khong-do`/`vang-mat`
của sổ chạy) cho mọi hồ sơ có báo cáo PASS, đếm theo loại hàng. Giới hạn khai: hồ sơ cũ không ghi làn tìm lỗi nào đã chạy
và có `reviewSkillPath` hay không, nên hai loại hàng ấy ghi «không đo được từ hồ sơ cũ». Quỹ hàng chỉ in số đếm.

## 8. Đặc tả UX — hai khối mới trên thẻ

<!-- <<<UX-SPEC-TEMPLATE -->
## Đặc tả UX

### 1. Luồng

- Suôn sẻ: phiên trình thẻ Cổng Bằng chứng → người đọc khối «Điều kiện của PASS» (nếu có) ngay dưới «Phán quyết đối kháng»
  → đọc mục ngoài hợp đồng và ký (điểm ra: dòng lệnh ký, không đổi).
- Biên: không hàng nào không đạt → không khối; chỉ có nhóm «Đã khai» → khối chỉ một dòng xám; không tệp hỏng → không khối
  «Thẻ không đọc được».
- Lỗi & quay lại: dòng bảng hỏng → khối «Thẻ không đọc được» nêu «run-log.jsonl: dòng bang-dieu-kien không đọc được» và bốn
  cờ cũ in lại; người đọc chấm lại lượt hoặc ký trên cờ cũ.

### 2. Kiểm kê màn

| Màn | MỘT việc của màn | Vào từ / ra tới |
|---|---|---|
| Thẻ Cổng Bằng chứng (`card.html`) | quyết ký hay trả trên bằng chứng một phút | lệnh `acceptance-card` / dòng lệnh ký |
| Thẻ Cổng Phạm vi (`card.html`) | quyết duyệt phạm vi | lệnh `acceptance-card` / dòng lệnh duyệt — chỉ nhận khối «Thẻ không đọc được» |

### 3. Bảng trạng thái

<!-- <<<UX-STATE-TABLE -->
| Trạng thái | Màn | Hiển thị gì | Người làm gì tiếp |
|---|---|---|---|
| ST-the2-bang-chua-dat | Thẻ Cổng Bằng chứng | khối «Điều kiện của PASS» — nhóm «Chưa đạt», mỗi hàng: nhãn · trạng thái · lý do; mục mức nặng đầu | đọc trước khi trả lời mục ngoài hợp đồng |
| ST-the2-bang-chi-khai | Thẻ Cổng Bằng chứng | một dòng xám «Đã khai — không chạy hoặc mang sang: …» | không cần làm gì |
| ST-the2-bang-vang | Thẻ Cổng Bằng chứng | không khối (thẻ như cũ) | — |
| ST-the-khong-doc | cả hai thẻ | khối «Thẻ không đọc được — các phần dưới có thể đang thiếu»: tệp/nguồn · lý do · phần thẻ bị ảnh hưởng | đọc tệp gốc, hoặc sửa tệp rồi dựng lại thẻ |
<!-- UX-STATE-TABLE>>> -->

### 4. Hành vi

- Khối chỉ là chữ, không nút; không đổi dòng lệnh ký hay ô nào của nó.

### 5. Xuất xứ component

| Component | Nấc (dùng / ghép / mở rộng / tạo) | Vì sao (1 dòng) |
|---|---|---|
| `.lab` + `.flag fred/fwarn/finfo` của `gate-card.js` | dùng | cùng khuôn với khối «Trong hợp đồng» và các cờ hiện có |

### 6. Khuôn IA đã chọn + căn cứ

Khuôn IA: một-cột-cuộn
Căn cứ: thẻ hiện có là một cột cuộn; khối mới chen vào đúng chỗ khối «Trong hợp đồng» của vòng vá — luồng hiển nhiên, không tra.
### 7. Thẻ việc

| Trường | Giá trị |
|---|---|
| Ai dùng | người ký Cổng Bằng chứng (chủ kho của kho tiêu thụ) |
| Việc chính | thấy mọi điều kiện của PASS chưa xanh trước khi ký |
| Tần suất | mỗi tuần |
| Số bản ghi | vài chục |
| Thiết bị | máy tính |
<!-- UX-SPEC-TEMPLATE>>> -->

