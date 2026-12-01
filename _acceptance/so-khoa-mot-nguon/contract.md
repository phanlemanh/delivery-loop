---
schema_version: 1
feature: V2a — sổ khoá một nguồn — mọi khoá cấu hình kit đọc có một dòng trong một sổ (tên tiếng Anh, tên cũ, giải thích tiếng Việt, làn, lợi ích, đánh đổi, cách đảo) và một lệnh chỉ đọc in trạng thái từng khoá của kho; tên cũ đọc được kèm cờ vàng, khoá vắng vẫn là hành vi cũ; kho khai được quy trình soát của mình và lượt chấm thiếu nó không ghi PASS
slug: so-khoa-mot-nguon
owner: phanlemanh@gmail.com
risk_tier: T3               # vật chạm: plugins/acceptance-gate/lib/evidence-core.cjs · scripts/pre-merge-check.sh (t3_paths) · plugins/feature-loop · plugins/dispatch
surfaces: [cli]
status: signed-off
approved_by: Phan Le Manh
approved_at: 2026-12-01
design_doc: docs/superpowers/specs/2026-12-01-so-khoa-mot-nguon-design.md
---

# Acceptance Contract: so-khoa-mot-nguon

## Context

Gốc: `onehub-inventory/_acceptance/nhap-excel/` — quyết định `d-20261128T050401Z-98` (issue #44: lượt chấm 7 thiếu quy
trình soát của kho mà máy vẫn ghi PASS; chạy lại đủ tham số lộ lỗi mất dữ liệu trong hợp đồng AC-6, ~15 phút) · issue #12
(khuôn init thiếu `model_carry_cmd` qua bốn mốc 2.35–2.38) · đề xuất `docs/plans/2026-11-28-de-xuat-sau-dl6.md` §3, chủ kho
«Phê cả bốn» 28/11 (21/62 khoá cấp 1–2 của bốn kho là tiếng Việt không dấu). Ô cơ hội: `opportunity.md` (hàng V2a, quyết
build 30/11).

**Cơn đau:** kho không có chỗ một nguồn để biết kit đọc khoá nào, khoá làm gì, bật thì lợi gì mất gì; khuôn init và GUIDE
soạn tay nên trôi; quy trình soát của kho đi vào lượt chấm nhờ phiên nhớ. **Người hưởng:** chủ kho mọi kho tiêu thụ (một
lệnh chỉ đọc; khai quy trình soát một lần) và người bảo trì kit (khuôn, GUIDE, bộ đọc cùng một bảng).

Thiết kế, bảng tên, lối A/B của phạm vi đổi tên: design doc §2–§5. Tên tiếng Anh cuối do chủ kho chốt ở Cổng Phạm vi.

## Criteria

- **AC-1** — Given sổ khoá `plugins/acceptance-gate/scripts/so-khoa.cjs`, When ca độ phủ quét mã nguồn `plugins/**` (trừ
  kiểm thử) tìm mọi khoá được đọc qua `resolveConfigKey`, `resolveConfigList`, `configList`, `docDanhSachKhoa`, hằng `KHOA`,
  regex khối cột 0 và danh sách bộ đọc tự do liệt trong ca, Then mỗi khoá tìm được có đúng một dòng sổ (theo `khoa`, `ten_cu`
  hay mẫu `executors.*`), mọi dòng có đủ chín trường không rỗng, `lan` thuộc bốn giá trị, mọi khoá của `KHOA_CAU_HINH`
  (`dieu-phoi.config.json`) có dòng sổ; bản sao một tệp đọc thêm `feature_loop.khoa_la` thì ca ĐỎ với thông điệp ghim «sổ
  thiếu khoá: feature_loop.khoa_la».
- **AC-2** — Given một cấu hình mang tên cũ của một khoá đã đổi tên (ba khoá `feature_loop` của bảng design §3), When bộ đọc
  chung (`resolveConfigKey`) và bộ đọc riêng của khoá (`dinh-tuyen-may`, `do-san-tren-nen`, vế viết-trần của `gate-card`,
  `khoaGopTheoLoi` của lệnh gộp) đọc nó, Then giá trị bằng giá trị đọc được khi cùng dòng viết tên mới; ma trận viết trước khoá
  × {mới · cũ · vắng} × {`true` · `false` · giá trị sai} cho cùng kết quả (kể cả lỗi «không hợp lệ» nêu tên mới); khoá vắng →
  tắt như trước vòng; tên cũ chỉ nằm trong chú thích, dưới khối cha khác, hay ở thụt lề khác thì không được đọc như khoá
  (văn bản trả lại đúng từng byte, vàng 0, đỏ 0); và `chuanHoa` trên văn bản không mang tên cũ nào trả lại đúng từng byte (chạy trên cấu hình của chính kho
  kit sau khi bỏ hai tên cũ của nó, và trên mọi fixture cấu hình của `tests/`). Bản sao bỏ `ten_cu` của
  `route_out_of_contract` thì ca ĐỎ với «feature_loop.ngoai_n_tu_dinh_tuyen · cũ đọc ra null · mới đọc ra true»; bản sao
  `chuanHoa` bỏ phép loại chú thích thì ca ĐỎ với «chú thích bị đọc như khoá: do_san_tren_nen».
- **AC-3** — Given cấu hình mang CẢ tên cũ lẫn tên mới của một khoá, When đọc, Then cùng giá trị → đọc được, đúng một cờ vàng
  và không đỏ; khác giá trị → `resolveConfigKey` ném lỗi có `khoa`, câu lỗi nêu cả hai tên và hai giá trị, lệnh kiểm thoát 1
  với cùng câu; ma trận phủ cả ba khoá. Bản sao `chuanHoa` bỏ phép so giá trị thì ca ĐỎ với «feature_loop.red_on_base ·
  hai tên khác giá trị mà không đỏ».
- **AC-4** — Given ma trận khoá × {mới · cũ · cả hai cùng giá trị · cả hai khác giá trị · vắng} trên CÙNG tệp fixture, When
  bộ đọc bash (cách `pre-merge-check.sh` đọc cấu hình — văn bản qua `so-khoa.cjs --chuan-hoa` rồi `sed`) và `resolveConfigKey`
  đọc, Then hai bên cho cùng giá trị ở mọi ô và cùng đỏ ở ô khác giá trị; `pre-merge-check.sh` thật chạy trên một kho thử dùng
  tên cũ cho cùng kết luận như cùng kho dùng tên mới; thiếu `so-khoa.cjs` cạnh bản chép CI thì bash đọc như trước vòng (đối
  chứng: cấu hình không tên cũ cho cùng đầu ra trước/sau). Bản sao bộ đọc bash bỏ bước chuẩn hoá thì ca ĐỎ với «bash · cũ ·
  feature_loop.merge_on_signoff · rỗng ≠ true».
- **AC-5** — Given một kho, When `node so-khoa.cjs --kiem --root <kho>` chạy (và `--json`), Then mỗi dòng sổ của tệp
  `config.yaml` in trạng thái (`bật` · `tắt` · `vắng — hành vi cũ` · giá trị), giải thích, lợi ích kèm số đo có nguồn hoặc
  «chưa đo được», đánh đổi, cách đảo; mỗi tên cũ có mặt đúng một cờ vàng; khoá cấp 1–2 không có trong sổ vào khối «khoá lạ»;
  không byte nào của kho đổi (băm cây trước/sau bằng nhau); thoát 0 khi không đỏ, 1 khi có đỏ. Bản sao lệnh in lợi ích khi
  `so_do` rỗng thành chuỗi rỗng thì ca ĐỎ với «route_out_of_contract · thiếu chưa đo được».
- **AC-6** — Given sổ khoá, When `--khuon` và `--bang` in, Then khối marker `INIT-FEATURE-LOOP-KEYS` của `acceptance-init.md`
  và khối `GUIDE-SO-KHOA` của `GUIDE.md` bằng đúng từng byte đầu ra lệnh; khuôn có `model_carry_cmd` và `review_skill`, và
  dòng `route_out_of_contract: true` không bị chú thích; danh sách chép CI có `scripts/so-khoa.cjs`. Bản sao sổ bỏ dòng
  `feature_loop.model_carry_cmd` thì ca ĐỎ với «khuôn init lệch sổ: thiếu model_carry_cmd».
- **AC-7** — Given kho chưa khai khoá làn `may-bat`, When `so-khoa.cjs --bat-san --root <kho>` chạy (mặc định chạy thử) và
  với `--write`, Then tập khoá làn `may-bat` của sổ bằng đúng ba tên `feature_loop.route_out_of_contract`,
  `lo_trinh.chan`, `feature_loop.repin_parallel_suites`; chạy thử không ghi byte nào và in kế hoạch; `--write` chỉ thêm qua `config-patch.mjs` đúng các khoá điều
  kiện ĐẠT (`route_out_of_contract` luôn; `lo_trinh.chan` chỉ khi kho khai `lo_trinh.tep` và bật gói `road-map`), không đụng
  khoá đã có kể cả `false`, in «chưa kiểm được điều kiện» cho `repin_parallel_suites`; chạy lại lần hai không đổi gì; và bên đọc
  engine của khoá vắng cho «tắt» (khoá vắng không bị lật nghĩa). Bản sao ghi đè khoá `false` thì ca ĐỎ với «bat-san · ghi
  đè route_out_of_contract: false»; bản sao sổ thêm một khoá vào làn `may-bat` thì ca ĐỎ với «làn máy bật ngoài danh sách
  đã phê: <khoá>».
- **AC-8** — Given kho khai `feature_loop.review_skill: <đường>`, When `s4-args.mjs` sinh tệp args, Then tệp mang
  `reviewSkillPath` tuyệt đối và `reviewSkillDeclared: true`; khai mà tệp không có → thoát 2 nêu đường, không sinh tệp; khoá
  vắng → không có hai trường (như trước vòng). And When lượt chấm nhận args có `reviewSkillDeclared: true` mà không có
  `reviewSkillPath`, Then verdict là BLOCKED có lý do nêu «quy trình soát của kho» — không bao giờ PASS; args không khai →
  verdict như trước vòng. And When args đi tới lượt chấm KHÔNG mang cả hai trường (soạn tay, tệp cũ) ở kho đã khai, Then
  `pre-merge-check.sh` trên hồ sơ PASS mà dòng `bang-dieu-kien` cuối có hàng `soat-kho` khác `dat` (hay không có dòng nào)
  ra VIOLATION ghim «kho khai quy trình soát mà lượt chấm chạy thiếu nó»; kho không khai → không dòng nào. Bản sao hàm phán
  quyết bỏ vế này thì ca ĐỎ với «review_skill khai mà thiếu reviewSkillPath vẫn PASS»; bản sao pre-merge bỏ luật thì ca ĐỎ với
  «args-tay · pre-merge im».
- **AC-9** — Given cấu hình `_acceptance/config.yaml` của các kho tiêu thụ đọc được trên máy chấm, mỗi kho ở sha ghim trong
  ca (kit · Inventory · Quỹ hàng · crm), When bộ đọc ở đỉnh trước vòng (`07ef2561`, trọn `plugins/acceptance-gate` qua `git
  archive`) đọc tên đang viết và bộ đọc mới đọc tên mới của mọi dòng sổ `config.yaml` không mang ký tự đại diện, Then hai bên
  ra cùng giá trị ở mọi khoá của mọi kho, số cờ vàng của mỗi kho bằng đúng số tên cũ nó viết, không đỏ; ca chỉ in tên khoá,
  số đếm và băm giá trị — không in giá trị hay nội dung kho; kho vắng trên máy in «không đọc được ở đây: <kho>»; không kho nào
  đọc được thì thoát 3. Bản sao bộ đọc mới đổi giá trị một khoá thì ca ĐỎ nêu «<kho> · <khoá> · băm lệch».
- **AC-10** — Given thư mục đợt, When `pha dang-chay --tu-merge co|khong` ghi và các bên đọc (`tho`, `tin-giao`, `gop`,
  `chuyen-gop`) đọc, Then tệp `dieu-khien.json` mới mang `auto_merge`; tệp đời trước — do `pha.mjs` của `07ef2561` ghi trong lượt — đọc ra cùng quyền tự gộp
  ở mọi bên đọc, `chan-doan` in đúng một cờ vàng tên cũ; tệp mang cả hai mà khác giá trị → mọi bên đọc ném lỗi nêu cả hai tên;
  đầu ra `trong-dot` giữ khoá `tu_merge`; dòng sổ `auto_merge` (tên cũ `tu_merge`) bằng hằng bí danh của `pha.mjs`. Bản sao
  `docPha` bỏ tên cũ thì ca ĐỎ với «tu_merge · đợt cũ mất quyền tự gộp».

## Coverage

Quét skill `morphological-scan`, khuôn test-matrix (01/12). Chân sản phẩm: đề xuất 28/11 §3 và kiểm kê bộ đọc 01/12
[SUY-TỪ-REPO: docs/plans/2026-11-28-de-xuat-sau-dl6.md] · [SUY-TỪ-REPO: docs/superpowers/specs/2026-12-01-so-khoa-mot-nguon-design.md].
Chân ngành: [NGÀNH: Kubernetes — cảnh báo API đã khai tử, đối tượng cũ vẫn phục vụ] · [NGÀNH: Docker Compose — khoá
`version` đã lỗi thời chỉ cảnh báo, không gãy]: tên cũ đọc được + cảnh báo, không chặn.

- Trục A — cách viết khoá: mới · cũ · cả hai cùng giá trị · cả hai khác giá trị · vắng · tên cũ không phải khoá (chú thích,
  khối cha khác, thụt lề khác) · khoá lạ. [thước CE: bảng design §3 + ngành có tên ở trên]
- Trục B — bên đọc: bộ đọc chung JS · bộ đọc riêng từng khoá · bash pre-merge · lệnh gộp của gói điều phối · `docPha`.
  [thước CE: kiểm kê bộ đọc 01/12 — ca độ phủ AC-1 giữ nó]
- Trục C — vật rút từ sổ: khuôn init · GUIDE · lệnh kiểm · lệnh bật sẵn · lượt chấm (quy trình soát). [thước CE: ngưỡng ô]
- Lát cắt theo kho (cross-cutting cho mọi ô Core): kho không dùng tên cũ (đúng từng byte) · kho dùng tên cũ (kit, Inventory,
  Quỹ hàng) · kho mới.

Core (ô có nghĩa của A × B, cắt theo lát kho): A{mới, cũ, vắng} × B{chung, riêng, bash} → AC-2, AC-4 · A{cả hai} × B{chung,
bash} → AC-3, AC-4 · A{không phải khoá} × B{chung, bash} → AC-2, AC-4 · A{khoá lạ} × lệnh kiểm → AC-5 · A{cũ} × `docPha` →
AC-10 · C mỗi vật một AC → AC-5, AC-6, AC-7, AC-8 · lát kho tiêu thụ → AC-9 · độ phủ sổ so mã → AC-1.
Later: đổi tên các khối ổ cắm (`lo_trinh`, `tri_thuc`, `tin_hieu`, `dieu_phoi`, `tro_ly_quyet_dinh`, `ban_do`,
`design_floor.*`, `production.nhanh`) — hạt giống (Hỏi-1); ghi câu «không» của kho, sửa và gỡ khoá đang sống (V2b); dòng k/N
ở hồ sơ mốc (Mốc B). Never: lật nghĩa khoá vắng — luật 6 của đợt; chặn kho vì tên cũ — trái cả hai chuẩn ngành ở trên.

## Cân trên mọi kho

- Kho không dùng tên cũ: `chuanHoa` trả lại đúng từng byte, mọi bộ đọc ra như trước (AC-2); thêm một tệp chép CI — thiếu
  thì vẫn chạy như cũ (AC-4).
- Kho dùng tên cũ: cùng giá trị, thêm cờ vàng ở lệnh kiểm — không chặn (AC-9).
- Kho mới: khuôn init mở sẵn `route_out_of_contract: true` — diff hiện, xoá một dòng là tắt (AC-6).
- Mất: viết cả hai tên mà khác giá trị thì đỏ (trước vòng: bên đọc lặng lẽ lấy dòng đầu). Không bên đọc nào đổi nghĩa khoá
  vắng; `pha --tu-merge` vẫn nhận cờ cũ.

## Đường đo

Ngưỡng của ô («Kết quả nào là SỐNG») là chính tập tiêu chí; số đọc từ dòng «ok» của `rang/chay.sh` trong lượt chấm.

- Đọc-cũ trên bản sao cấu hình các kho ở sha ghim: số khoá lệch = 0 · cờ vàng = số tên cũ — từ ca SK-09 · AC-9.
- Tên cũ kèm đúng một cờ vàng — từ ca SK-02, SK-05 · AC-2, AC-5.
- Hai tên khác giá trị thì đỏ gọi tên cả hai — từ ca SK-03 · AC-3.
- Bash và JS cùng một bảng tên cũ — từ ca SK-04 · AC-4.
- Khuôn init, GUIDE, lệnh kiểm rút từ sổ, có `model_carry_cmd` — từ ca SK-05, SK-06 · AC-5, AC-6.
- Khai quy trình soát mà tham số không tới lượt chấm thì không PASS — từ ca SK-08 · AC-8.

## Out of scope

- Đổi tên các khối ổ cắm tiếng Việt (lối A) — dòng sổ mang `doi_ten_sau`, hạt giống
  `docs/plans/2026-12-01-hat-giong-doi-ten-khoi-khoa.md`.
- Nửa «đặt lại» của lệnh cấu hình — sửa, gỡ khoá đang sống (V2b); ghi câu «không» của kho kèm lý do.
- Dòng «khoá đã phát hành: k/N kho bật» ở hồ sơ mốc — vòng Mốc B.
- Đổi khoá đầu ra `tu_merge` của `trong-dot`, tên sự kiện, tên tệp script; sửa `_acceptance/config.yaml` của kho kit; đổi số
  phiên bản; ghim lại hồ sơ cũ.

## Notes

Ca đo: `tests/scripts/so-khoa.test.mjs` (ca `SK-0n …` = AC-n), `tests/dieu-phoi/so-khoa-auto-merge.test.mjs` (AC-10), ca
phán quyết ở `tests/workflows/` (AC-8). `rang/chay.sh AC-n` chạy đúng ca của tiêu chí và đòi từng tên ca có dòng «ok».

- Known limits — chọn ở Cổng Bằng chứng 2026-12-01:
  - Ngoài-1: Một đợt làm việc cũ đã bật quyền tự gộp có thể mất quyền đó khi gộp theo uỷ quyền, mà bộ kiểm tra vẫn báo xanh. Lỗi chỉ lộ khi kho dùng đúng đường gộp này trên đợt đời trước.
  - Ngoài-2: Khi chạy riêng nhóm ca phá thử, bộ kiểm tra không tự chứng minh bản nguyên vẹn là xanh trước, nên màu đỏ có thể kém tin cậy. Người dùng cuối không bị ảnh hưởng trực tiếp.
  - Ngoài-8: Kiểm thử cho quyền tự gộp của đợt cũ chủ yếu đọc mã chứ chưa chạy thật, nên một lỗi đọc sai sau này có thể lọt qua mà vẫn xanh.
  - Ngoài-9: Phần kiểm tra thẻ cổng đọc tên khoá cũ chưa dựng thẻ thật, nên nếu thẻ in sai thì kiểm thử có thể vẫn xanh.
  - Ngoài-10: Bộ kiểm độ phủ sổ khoá dựa một phần vào danh sách viết tay, nên một khoá mới đọc theo kiểu lạ có thể không bị phát hiện thiếu trong sổ.
  - Ngoài-11: Các ca kiểm thử việc chặn gộp chỉ xác nhận bị chặn mà không xác nhận đúng lý do, nên một lý do chặn sai có thể không bị phát hiện.
  - Ngoài-14: Trên máy chưa cài node, cổng vẫn chặn đúng nhưng lời nhắc bảo người dùng sinh lại tệp tham số, trong khi việc cần làm là cài node. Người dùng mất thời gian làm theo chỉ dẫn sai.
  - Ngoài-17: Đợt mở trước khi nâng gói, nếu chủ kho đổi pha bằng gói mới, sẽ mất quyền tự gộp và mọi lần gộp dở quay về chờ người bấm. Việc này làm thêm lượt gọi người ngoài thiết kế.
  - Ngoài-18: Nếu tệp sổ khoá có mặt mà hỏng, kho dùng tên cũ sẽ bị đọc như chưa khai khoá mà không có thông báo, nên tính năng tắt lặng lẽ. Người dùng khó biết vì sao cổng đổi hành vi.
  - Ngoài-19: Một phép thử của kit có thể báo đỏ cả khi hỏng do khâu dựng tệp tạm chứ không do bỏ chuẩn hoá. Người dùng cuối không bị ảnh hưởng, chỉ giảm độ tin của phép thử.
  - Ngoài-21: Phép thử cho ô gộp trên thẻ cổng chỉ chạy một đoạn mã cắt ra nên nếu thẻ đổi cách dùng thì phép thử vẫn xanh. Người dùng có thể thấy thẻ sai mà phép thử không báo.
  - Ngoài-22: Đầu ra dạng máy đọc của lệnh kiểm có thể in sai một khoá mà phép thử vẫn xanh nếu số lượng khớp. Người dùng dùng đầu ra này có thể nhận danh sách khoá sai.
  - Ngoài-23: Nếu môi trường thử đổi, phép đối chứng có thể biến mất mà không ai hay, khiến phép thử chỉ còn một chiều. Hiện tại người dùng chưa chịu ảnh hưởng gì.

Tám mục chủ kho chọn «mở hợp đồng mới» (Ngoài-3, 4, 6, 7, 13, 15, 16, 20) ghi ở hạt giống
`docs/plans/2026-12-01-hat-giong-sau-v2a-ngoai-hop-dong.md`, không tạo ô.
