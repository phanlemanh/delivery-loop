# Thiết kế — sổ khoá một nguồn (V2a)

**Ngày:** 2026-12-01 · **Hồ sơ:** `_acceptance/so-khoa-mot-nguon/` · **Hàng:** V2a của `docs/plans/lo-trinh-kit.json`, đợt
`moc-b-2911` · **Hạng:** T3 (chạm `evidence-core.cjs`, `pre-merge-check.sh`) · **Loại:** CỘNG (ADR 0018) — chủ kho phê ở
Cổng Phạm vi của chính hàng.

## 1. Vì sao

Ba gốc, một lớp lỗi: kho không có chỗ một nguồn để biết kit đọc khoá nào và khoá ấy làm gì.

- **#44** — Inventory, hồ sơ `nhap-excel` (quyết định `d-20261128T050401Z-98`): lượt chấm 7 chạy thiếu quy trình soát của
  kho (`reviewSkillPath`) mà vẫn ghi PASS; chạy lại đủ tham số lộ một lỗi mất dữ liệu trong hợp đồng (AC-6), giá ~15 phút.
  Kho KHÔNG có khoá để khai quy trình soát của mình: tham số do phiên tự thêm vào tệp args theo một câu văn xuôi.
- **#12** — khuôn `acceptance-init` thiếu `model_carry_cmd` qua bốn mốc 2.35–2.38: khuôn soạn tay, không rút từ đâu.
- **Đề xuất 28/11** (`docs/plans/2026-11-28-de-xuat-sau-dl6.md` §3, chủ kho «Phê cả bốn»): 21/62 khoá cấp 1–2 trong cấu
  hình bốn kho là tiếng Việt không dấu, lẫn khoá tiếng Anh trong cùng khối. Luật chung: máy đọc tiếng Anh, người đọc tiếng
  Việt.

**Người hưởng:** chủ kho của mọi kho tiêu thụ (một lệnh chỉ đọc cho biết khoá nào đang bật, lợi gì, mất gì, đảo sao; khai
quy trình soát một lần thay vì trông phiên nhớ) và người bảo trì kit (khuôn init và GUIDE không trôi khỏi bộ đọc).

## 2. Ba vật

### 2.1 Sổ khoá — `plugins/acceptance-gate/scripts/so-khoa.cjs`

Một mảng hằng `SO_KHOA`, mỗi dòng một khoá kit đọc, chín trường:

| Trường | Nghĩa |
|---|---|
| `khoa` | tên tiếng Anh, chấm phân tầng (`feature_loop.route_out_of_contract`); khoá chưa đổi tên giữ tên hôm nay |
| `tep` | `config.yaml` (`_acceptance/config.yaml` của kho) · `dieu-phoi.config.json` · `dieu-khien.json` (thư mục đợt) |
| `ten_cu` | mảng tên cũ còn đọc được (rỗng khi chưa từng đổi) |
| `giai_thich` | một câu tiếng Việt cho người |
| `lan` | `may-bat` · `chinh-sach` · `nguoi-quyet` · `khai-bao` (khoá mô tả kho, không phải quyết định) |
| `dieu_kien` | điều kiện máy kiểm được trước khi bật sẵn, hoặc `null` |
| `thuoc` | thước nó dịch chuyển (một trong năm dòng của luật (c), hoặc «không») |
| `loi_ich` · `danh_doi` · `cach_dao` | ba câu cho người |
| `so_do` | `{ gia_tri, nguon }` khi đã có số đo với nguồn lần được; `null` → lệnh kiểm in «chưa đo được» |

Thêm: `khuon` (dòng mẫu cho khuôn init, khi khoá thuộc khối khuôn), `doi_ten_sau` (tên tiếng Anh đề nghị cho khoá tiếng Việt
CHƯA đổi trong vòng này — xem §4).

Vì sao một tệp `.cjs` chứ không JSON: bộ đọc lõi (`evidence-core.cjs`) và bộ đọc bash cùng nạp nó; tệp nằm cạnh
`lo-trinh-khoa.cjs`, `tri-thuc-khoa.cjs` (cùng nếp «một hàm đọc khoá»), đi theo danh sách chép CI.

### 2.2 Chuẩn hoá tên — đường đọc-cũ ở MỘT chỗ

`chuanHoa(text, tep='config.yaml') → { text, vang: [...], do: [...] }`: viết lại mỗi tên cũ thành tên mới ĐÚNG dưới khối cha
của nó (không đổi chữ nào khác, không đổi thụt lề, không đổi chú thích). Văn bản không mang tên cũ nào → trả lại **đúng
từng byte** (bất biến đọc-cũ). Kết quả:

- `vang`: mỗi tên cũ có mặt → đúng MỘT cờ vàng «`<cũ>` là tên cũ của `<mới>` — đọc như `<mới>`; đổi tên trong cấu hình khi
  tiện».
- `do`: tên cũ và tên mới cùng có mặt mà giá trị khác (so sau khi bóc nháy và chú thích) → đỏ gọi tên cả hai kèm hai giá trị.
  Cùng giá trị → chỉ cờ vàng (văn bản giữ dòng tên mới, bỏ dòng tên cũ).

Bên dùng:

- `resolveConfigKey` / `resolveConfigList` của `evidence-core.cjs` chuẩn hoá trước khi đi thụt lề (nạp lười, có `try`: bản
  chép CI thiếu `so-khoa.cjs` → không chuẩn hoá = hành vi trước vòng). Khoá được hỏi dính `do` → ném lỗi có `e.khoa` nêu
  cả hai tên. Mọi bên đọc qua hai hàm này (14 + 11 tệp theo kiểm kê 01/12) nhận đường đọc-cũ không phải sửa từng tệp.
- Bộ đọc bash (`pre-merge-check.sh`) đọc cấu hình qua `node so-khoa.cjs --chuan-hoa <tệp>` khi tệp có mặt, rồi mới `sed`;
  thiếu tệp → `sed` trên văn bản gốc như trước vòng. Cùng một hàm, nên cùng một bảng tên cũ. Phép so hai bên: ma trận
  khoá × {tên mới · tên cũ · cả hai cùng giá trị · cả hai khác giá trị · vắng} chạy bộ đọc bash và `resolveConfigKey` trên
  cùng tệp, so giá trị và đỏ.
- Bộ đọc riêng của khoá đã đổi tên chuyển sang tên mới: `dinh-tuyen-may.cjs`, `do-san-tren-nen.cjs` (+ lối dự phòng regex ở
  `repin-lane.mjs`), `gate-card.js` (vế «viết trần `true`»), `dispatch/scripts/gop.mjs` `khoaGopTheoLoi` (chuẩn hoá bằng
  `so-khoa.cjs` của lõi đưa qua `--loi`; không có lõi đủ mới → chỉ tên cũ như trước vòng).

### 2.3 Lệnh kiểm chỉ đọc — `node so-khoa.cjs --kiem --root <kho>`

In từng khoá của sổ (nhóm theo làn): trạng thái (`bật` · `tắt` · `vắng — hành vi cũ` · `giá trị`), giải thích, lợi ích (số
đo kèm nguồn, hoặc «chưa đo được»), đánh đổi, cách đảo; rồi khối cờ vàng (tên cũ), khối đỏ (hai tên khác giá trị), khối
«khoá lạ» (khoá cấp 1–2 có trong cấu hình mà sổ không có — gõ sai hay khoá đời trước). Không ghi byte nào. Thoát 0 · 1 khi có
đỏ · 2 khi không đọc được cấu hình. `--json` cho máy.

Đặc tả đầu ra (mặt người của vòng — dòng lệnh, không màn):

```
Sổ khoá — <kho> · <n> khoá · đọc lúc <ISO>
── Máy bật sẵn ───────────────────────────
feature_loop.route_out_of_contract · bật
  Máy tự ghi định tuyến cho mục ngoài hợp đồng mà chính máy đề xuất ghi-giới-hạn hay chấp-nhận.
  Lợi: chủ kho trùng đề xuất của máy 117/117 mục (_acceptance/release-3-2-0/…) · Mất: … · Đảo: xoá dòng khoá.
── Chính sách rủi ro ─────────────────────
── Người quyết ───────────────────────────
── Khai báo của kho ──────────────────────
executors.test.api · "<giá trị>"
── Cờ vàng (tên cũ) ──────────────────────
⚠ feature_loop.gop_theo_loi_ky là tên cũ của feature_loop.merge_on_signoff — đọc như tên mới
── Đỏ ────────────────────────────────────
✖ feature_loop.red_on_base: true ≠ feature_loop.do_san_tren_nen: false — sửa một trong hai
── Khoá lạ (không có trong sổ) ───────────
? feature_loop.khoa_go_sai
```

Khối rỗng không in. Khoá `khai-bao` chỉ in tên và trạng thái (một dòng), không in lợi/mất/đảo — các trường ấy vẫn có trong
sổ và `--json`. Dòng chú thích (`#`) không bao giờ là khoá: tên cũ nằm trong chú thích không sinh cờ vàng, không đỏ.

`--bat-san [--write]`: với mỗi khoá làn `may-bat` mà kho chưa khai và điều kiện máy kiểm ĐẠT, ghi khoá bằng
`config-patch.mjs` (chỉ thêm; khoá đã có — kể cả `false` người viết — không đụng). Mặc định chạy thử. Điều kiện không kiểm
được → in «chưa kiểm được điều kiện: <vì sao>», không ghi. Dùng ở PR nâng kit của kho.

## 3. Khoá đổi tên trong vòng này và khoá mới

| Tên mới | Tên cũ | Tệp | Làn |
|---|---|---|---|
| `feature_loop.route_out_of_contract` | `feature_loop.ngoai_n_tu_dinh_tuyen` | config.yaml | máy bật |
| `feature_loop.merge_on_signoff` | `feature_loop.gop_theo_loi_ky` | config.yaml | người quyết |
| `feature_loop.red_on_base` | `feature_loop.do_san_tren_nen` | config.yaml | chính sách |
| `auto_merge` | `tu_merge` | dieu-khien.json | người quyết |
| `feature_loop.review_skill` (MỚI) | — | config.yaml | khai báo |

Tên cuối do chủ kho chốt ở Cổng Phạm vi (Hỏi-2).

**`tu_merge` → `auto_merge`.** `pha.mjs` ghi `auto_merge` từ nay; `docPha` đọc cả hai (cờ vàng ở `chan-doan`; khác giá trị →
ném lỗi nêu cả hai). Bên đọc (`tho`, `tin-giao`, `gop`, `chuyen-gop`) đọc giá trị đã chuẩn hoá. Đầu ra JSON của
`trong-dot`/`tho` GIỮ khoá `tu_merge` — đó là giao diện máy→phiên mà SKILL feature-loop đọc, không phải khoá cấu hình người
viết; đổi nó buộc SKILL và lõi đợt cùng nhịp. Đợt đang chạy dùng lõi đã chép lúc `chay`, không bị đổi dưới chân.

**`feature_loop.review_skill` (#44).** Kho khai đường tới SKILL.md quy trình soát của mình. `s4-args.mjs` đọc khoá: có →
tệp args mang `reviewSkillPath` (tuyệt đối) và `reviewSkillDeclared: true`; khai mà tệp không có → thoát 2 nêu đường. Lượt
chấm (`acceptance-verify.js`): `reviewSkillDeclared` mà không có `reviewSkillPath` → BLOCKED có tên, không bao giờ PASS.
Khoá vắng → như trước vòng (làn soát kho `khong-chay`, PASS vẫn được).

Lối lọt khi args không qua `s4-args` (soạn tay, tệp cũ, lõi đời trước) — cả hai trường vắng, lượt chấm coi như kho không
khai: `pre-merge-check.sh` đóng nó ở bên có hệ tệp. Hồ sơ trong diff mà kho khai `feature_loop.review_skill` và báo cáo
mang verdict PASS → đọc dòng `bang-dieu-kien` của lượt chấm cuối trong `run-log.jsonl`: hàng `soat-kho` khác `dat` (hay
không có dòng nào) → VIOLATION «kho khai quy trình soát mà lượt chấm chạy thiếu nó». Kho không khai khoá → luật không chạy
(không hồ sơ cũ nào bị đọc lại).

**Làn máy bật — đúng ba khoá, theo bảng làn của đề xuất 28/11 đã phê** (Hỏi-3 liệt tên từng khoá; ca SK-07 giữ tập
khoá làn này bằng đúng ba tên). `route_out_of_contract`: điều kiện «luôn» (đo 117/117 trên 14 hồ sơ, mốc 3.2.0). `lo_trinh.chan`: điều kiện
máy kiểm — kho khai `lo_trinh.tep` VÀ bật gói `road-map` ở `.claude/settings.json` (cùng `docBat` của `chan-lo-trinh.cjs`).
`repin_parallel_suites`: điều kiện «cùng mã thoát khi chạy song song» — máy không kiểm được rẻ → luôn «chưa kiểm được». Khuôn
init mở dòng `route_out_of_contract: true` cho kho mới. Khoá vắng trong engine vẫn là hành vi cũ — không lật nghĩa (luật 6
của đợt).

## 4. Phạm vi đổi tên — lối máy khuyên và lối khác (Hỏi-1)

Kiểm kê 01/12: kit đọc ~65 khoá của `config.yaml`; khoá tiếng Việt nằm ở hai dạng bộ đọc.

- **Qua bộ đọc chung hay bộ đọc riêng một tệp** — ba khoá `feature_loop` ở §3. Đổi rẻ: bộ đọc chung chuẩn hoá một chỗ.
- **Khối ổ cắm cắt tay** — `lo_trinh`, `tri_thuc`, `tin_hieu` (bộ cắt chép ba nơi), `dieu_phoi`, `tro_ly_quyet_dinh`,
  `ban_do`, `design_floor.{niem_phong,sinh_lai}`, `production.nhanh`: ~20 bộ đọc riêng, thẻ `[only-if-declared: lo_trinh]` của
  danh sách chép CI, bộ ghi `lo-trinh-khoi-tao.mjs`.

**Khuyến nghị — lối A:** vòng này đổi ba khoá `feature_loop` + `tu_merge`; mọi khối ổ cắm có dòng sổ với `doi_ten_sau` (tên
tiếng Anh đề nghị) và một hạt giống `docs/plans/2026-12-01-hat-giong-doi-ten-khoi-khoa.md`; cơ chế chuẩn hoá đã sẵn nên vòng
sau chỉ thêm `ten_cu` vào sổ và chuyển từng bộ cắt sang gọi `chuanHoa`. **Lối B:** đổi hết ~30 tên trong vòng này — thêm
~20 tệp đọc, mọi thẻ `only-if-declared`, ước thêm một lượt chấm và vượt hạn đợt.

## 5. Khuôn init và GUIDE rút từ sổ

- `acceptance-init.md`: khối `# feature_loop:` của khuôn thay bằng khối marker `INIT-FEATURE-LOOP-KEYS` = `node so-khoa.cjs
  --khuon` in ra (mọi dòng sổ có `khuon`, theo thứ tự sổ; có `model_carry_cmd` và `review_skill`; dòng
  `route_out_of_contract: true` mở sẵn). Danh sách chép CI thêm `so-khoa.cjs` (bộ đọc lõi và pre-merge nạp nó; thiếu → không
  đọc tên cũ, hành vi trước vòng — nói rõ trong dòng).
- `GUIDE.md` §8 thêm mục «Sổ khoá» với khối marker `GUIDE-SO-KHOA` = `node so-khoa.cjs --bang` (bảng khoá · tên cũ · làn ·
  giải thích) và cách chạy lệnh kiểm / bật sẵn.
- Phép đo: khối marker bằng đúng đầu ra lệnh in (so từng byte); bản sao sổ bỏ dòng `model_carry_cmd` → đỏ «khuôn init lệch
  sổ: thiếu model_carry_cmd».

## 6. Sổ đủ chưa — phép đo độ phủ

Ca quét mã nguồn `plugins/**` (trừ `tests/`) tìm mọi khoá được đọc qua: đối số chuỗi của `resolveConfigKey` /
`resolveConfigList` / `configList` / `docDanhSachKhoa`; hằng `KHOA = '…'`; regex khối cột 0 `/^<tên>:/`. Mỗi khoá tìm được
phải có dòng sổ (khớp `khoa`, `ten_cu` hay mẫu `executors.*`). Giới hạn khai: bộ đọc regex tự do ngoài các mẫu trên (12 chỗ
theo kiểm kê) được liệt tay trong ca; một bộ đọc mới viết theo kiểu lạ sẽ lọt — ngưỡng mở lại: ≥1 khoá kit đọc mà sổ không có,
lộ ra sau gộp. Mutant: bản sao một tệp thêm `resolveConfigKey(t, 'feature_loop.khoa_la')` → đỏ «sổ thiếu khoá:
feature_loop.khoa_la».

## 7. Cân trên mọi kho (luật 26/09)

- **Kho không dùng tên cũ nào:** `chuanHoa` trả lại đúng từng byte — mọi bộ đọc ra như trước; thêm một tệp chép CI (thiếu thì
  vẫn chạy như cũ).
- **Kho dùng tên cũ** (kit, Inventory, Quỹ hàng hôm nay): đọc ra cùng giá trị, thêm cờ vàng ở lệnh kiểm — không chặn gì.
- **Kho mới:** khuôn init mở sẵn `route_out_of_contract: true` — diff hiện, xoá một dòng là tắt.
- **Mất:** người viết cả hai tên mà khác giá trị bị đỏ (trước vòng: bên đọc lặng lẽ lấy dòng đầu).
- Ai đang dựa hành vi cũ: không bên đọc nào đổi nghĩa khoá vắng; lệnh `pha --tu-merge` vẫn nhận cờ cũ.

## 8. Không làm

- Đổi tên các khối ổ cắm (lối A) — hạt giống. Nửa «đặt lại» của lệnh cấu hình (V2b). Ghi câu «không» của kho kèm lý do
  (đề xuất §3) — cần khoá mới, để V2b. Dòng «khoá đã phát hành: k/N kho bật» ở hồ sơ mốc — vòng Mốc B. Đổi tên sự kiện, tệp
  script, khoá đầu ra `tu_merge` của `trong-dot`. Ghim lại hồ sơ cũ (luật 10). Đổi số phiên bản (luật 9).
