---
schema_version: 1
feature: Ở kho bật khoá, lệnh gộp của đợt không trả «chờ CI» chỉ vì một ô không bắt buộc đang đỏ cùng tên ở đỉnh nhánh chính, và lối gộp nhanh chỉ dừng vì những luồng kho đã khai là lưới của nó; mỗi lần tha để lại một dòng sự kiện nêu tên ô hay luồng, và kho không bật thì không đổi gì
slug: lenh-gop-khong-chan-vi-do-san
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: plugins/dispatch/scripts/** · plugins/acceptance-gate/scripts/so-khoa.cjs · scripts/hop-thu/hinh-dang.mjs · tests/dieu-phoi/** — KHÔNG khớp t3_paths
surfaces: [cli]
status: machine-cleared
design_doc: docs/superpowers/specs/2026-12-11-lenh-gop-khong-chan-vi-do-san-design.md
approved_by: Manh Phan
approved_at: 2026-12-11
---

# Acceptance Contract: lenh-gop-khong-chan-vi-do-san

## Context

Gốc: `onehub-inventory/_acceptance/axe-cho-dung-yen/` (issue 114 của kho kit, khe 1) · hàng NM7 của
`docs/plans/lo-trinh-kit.json` · bản phạm vi `docs/plans/pham-vi-nhieu-may-gop-chung-1012.md` (mã `GD1`, `GD2`) · ô
Cổng Đáng đã quyết `build` (chủ kho, 11/12).

**Cơn đau:** ngày 09–10/12 ba PR đã ký đều bị lệnh gộp trả «chờ CI» vì sáu ô không bắt buộc đỏ cùng tên với nhánh
chính; 0 lần gộp qua lệnh, ba lượt gọi chủ kho chỉ để nói «gộp». Lối gộp nhanh đứng vì một luồng không đọc mã đỏ ở
29 / 45 đỉnh nhánh chính. **Người hưởng:** chủ kho của kho có nợ đỏ — thôi bị gọi sau chữ ký cho một câu chỉ có một lối
trả lời.

**Phần CỘNG (ADR 0018), chờ chủ kho phê đích danh ở Cổng Phạm vi:** hai khoá bật thêm ở `dieu-phoi.config.json`, mặc
định tắt — `gop_tha_o_do_san` (`true`/`false`) và `luoi_gop_nhanh` (danh sách tên luồng CI). Thiết kế: design doc §2.

**Kho không bật khoá được gì, mất gì:** không đổi gì, từng byte (AC-7). **Kho bật khoá thì ô đỏ thật do PR gây ra còn bị
chặn bằng gì:** ô bắt buộc đỏ luôn chặn; ô không bắt buộc đỏ mà đỉnh nhánh chính không đỏ ô cùng tên vẫn chặn (AC-2).
Chỗ không chặn được nằm ở Notes.

Câu chỉ chủ kho trả lời được: Hỏi-1 — phê phần CỘNG và xác nhận vòng này là ngoại lệ có tên của luật chiều rộng (b);
Hỏi-2 — có đặt trần tuổi cho nợ đỏ không — hợp đồng soạn theo khuyến nghị «không đặt ở
vòng này, khai giới hạn kèm ngưỡng».

## Criteria

- **AC-1** — Given đợt đang chạy có `gop_tha_o_do_san: true`, dãy giữ khoá `merge`, ô tự gộp bật, hồ sơ trên đầu PR đã ký hay đã thông, nhánh đã chứa đỉnh nhánh chính, bảng kiểm của đầu PR có ô bắt buộc xanh và hai ô KHÔNG bắt buộc đỏ, hai ô cùng tên đã xong và đỏ ở đỉnh nhánh chính, When dãy chạy `gop <n>`, Then lệnh gộp bằng đúng một lời gọi `gh pr merge <n> --merge --match-head-commit <sha>`, mã thoát 0, kết quả mang `tha_o` là đúng tên hai ô (xếp theo chữ, không lặp) và `ly_do` nêu tên hai ô cùng bảy ký tự đầu của đỉnh nhánh chính; lệnh đọc cờ bắt buộc và bảng kiểm đỉnh nhánh chính bằng đúng MỘT lời gọi `gh api graphql` mang số PR và sha 40 ký tự của `origin/<nhánh chính>`; và bộ đọc của lệnh đọc đúng một mẫu câu trả lời THẬT của GitHub (chụp một lần bằng chính chuỗi câu hỏi của lệnh, ghi lệnh chụp và ngày trong tệp ca) thành cờ bắt buộc và kết cục của từng ô.
- **AC-2** — Given cùng đợt bật khoá, When bảng kiểm của đầu PR rơi vào một trong mười hai hàng viết trước — (a) ô đỏ mang cờ bắt buộc, dù đỉnh nhánh chính cũng đỏ ô ấy · (b) ô không bắt buộc đỏ, ô cùng tên ở đỉnh nhánh chính xanh · (c) ô ấy không có ở đỉnh nhánh chính · (d) ô cùng tên ở đỉnh nhánh chính còn đang chạy · (e) hai ô cùng tên ở đỉnh nhánh chính, một đỏ một xanh · (f) trên đầu PR còn một ô đang chạy bên cạnh ô đỏ tha được · (g) hai ô đỏ, một tha được một không · (h)–(k) ô cùng tên ở đỉnh nhánh chính xong với kết cục bị huỷ · hết giờ · bị bỏ qua · StatusContext `ERROR` · (l) ô trên đầu PR xong với kết cục bị huỷ (không phải thất bại) mà đỉnh đỏ ô ấy — Then lệnh trả «chờ CI» (mã thoát 4), không gọi `gh pr merge`, kết quả không mang `tha_o`; `ly_do` nêu tên ô không được tha và đúng lý do của hàng — «bắt buộc» ở (a) · «ô cùng tên ở đỉnh nhánh chính chưa xong» ở (d) · «không đỏ ở đỉnh nhánh chính» ở (b), (c), (e), (h)–(k); ở (g) `ly_do` chỉ nêu ô không được tha; ở (f) và (l) lệnh không gọi `gh api graphql`. Chỉ kết cục thất bại thật (CheckRun `FAILURE`, StatusContext `FAILURE`) là đỏ tha được — bảng kết cục ở design doc §2.1.
- **AC-3** — Given cùng đợt bật khoá và bảng kiểm lẽ ra tha được, When lệnh không đọc được căn cứ để tha — bảy hàng viết trước: lời gọi `gh api graphql` lỗi · câu trả lời không phải JSON · JSON đúng mà thiếu bảng kiểm của đỉnh nhánh chính · đầu PR trong câu trả lời khác commit đang xét · commit đỉnh trong câu trả lời khác sha lệnh đã gửi · bảng kiểm của PR báo còn trang sau · bảng kiểm của đỉnh báo còn trang sau — Then lệnh trả «chờ CI» (mã thoát 4), không gọi `gh pr merge`, không mang `tha_o`, và `ly_do` chứa «không đọc được bảng kiểm để xét tha» kèm nguyên nhân của đúng hàng ấy.
- **AC-4** — Given đợt bật `gop_khong_chay_lai_ci` và khai `luoi_gop_nhanh: ["ci"]`, nhánh chính đã tiến bằng tệp không trùng tệp của PR, When lệnh gộp xét lối nhanh, Then (a) luồng `release` (ngoài danh sách) đỏ ở đỉnh nhánh chính → lối nhanh vẫn đi (`khong-trung`, mã 0), kết quả mang `luong_bo_qua: ["release"]` và `ly_do` nêu tên luồng; (b) luồng `ci` đỏ ở đỉnh → về lối cũ (`cu`, mã 4), `ly_do` chỉ nêu `ci`; (c) cả hai đỏ → `cu`, `ly_do` nêu `ci` mà không nêu `release` là lý do về lối cũ; (d) đỉnh không có lượt nào của `ci` (khai `["CI"]` mà luồng thật tên `ci` cũng vậy) → về lối cũ (`cu`, mã 4), `ly_do` chứa «luồng lưới» và tên luồng vắng, không có `luong_bo_qua`; (d') lượt `ci` ở đỉnh còn đang chạy → lối nhanh đi như bản trước; (e) đối chứng — đợt KHÔNG khai `luoi_gop_nhanh`, luồng `release` đỏ → `cu` với đúng câu lý do của bản trước, không trường mới nào. Lời gọi `gh run list` ở mọi hàng giữ đúng các đối số của bản trước.
- **AC-5** — Given một lần xét có tha, When lệnh ghi sự kiện của đợt, Then dòng `gop` của lần ấy mang `tha_o` bằng đúng danh sách trong kết quả, `tha_dinh` bằng sha 40 ký tự của đỉnh nhánh chính đã so, cùng `pr` và `sha` (đầu PR) như bản trước (và `luong_bo_qua` khi lối nhanh bỏ qua luồng) — ở cả ba lối ghi dòng `gop` (lệnh của dãy, `--theo-quyen`, `--ngoai-hang`) và cả khi chạy `--xet`; lần xét không tha gì ghi dòng `gop` có đúng tập khoá của bản trước (không khoá nào trong `tha_o`, `tha_dinh`, `luong_bo_qua`, kể cả ở dạng rỗng). Đếm số dòng `gop` mang `tha_o` trong `su-kien.jsonl` cho đúng số lần lệnh đi lối tha.
- **AC-6** — Given đợt bật chuyến gộp và `gop_tha_o_do_san: true`, hai PR đủ điều kiện, PR thứ nhất có ô không bắt buộc đỏ sẵn ở đỉnh nhánh chính, When dãy chạy `chuyen <n1>,<n2> --ngay`, Then cả hai PR vào chuyến, lệnh kiểm của chuyến vẫn chạy trên ngọn, chuyến gộp cả hai, và dòng sự kiện `chuyen` mang `tha_o: [{pr: <n1>, o: [<tên ô>]}]`; đối chứng: PR có ô BẮT BUỘC đỏ nằm ở `ngoai` với câu lý do nêu tên ô, như bản trước; khoá tắt thì PR thứ nhất nằm ở `ngoai` với đúng câu lý do của bản trước và dòng `chuyen` không mang `tha_o`.
- **AC-7** — Given đợt KHÔNG khai khoá nào trong hai khoá (vắng, hoặc `gop_tha_o_do_san: false`), When chạy ma trận viết trước — ba bảng kiểm (ô không bắt buộc đỏ sẵn ở đỉnh · ô bắt buộc đỏ · xanh trọn) × bốn lối vào (lệnh của dãy · `--theo-quyen` · `--ngoai-hang` · `--xet`), cộng lối nhanh với luồng `release` đỏ và chuyến gộp với ô đỏ sẵn, mỗi hàng ở hai biến thể khoá (vắng · `false`): 28 hàng, ca in số hàng đã kiểm — trên cây đang kiểm, và trên bản gói ở gốc vòng (`git archive <gốc vòng> plugins/dispatch`, trọn thư mục, luôn chạy với khoá vắng), Then mỗi hàng của cây đang kiểm cho cùng chuỗi lời gọi `gh` và `git`, cùng kết quả (`duong`, `ly_do`, mã thoát) và cùng dòng sự kiện trừ dấu giờ với hàng tương ứng của bản gốc vòng; không hàng nào có lời gọi `gh api graphql`; bản gốc vòng đọc cấu hình mang `gop_tha_o_do_san: false` thì ném «khoá lạ» (chứng nó là bản trước); lối theo lời ký (`--theo-loi`, không có cấu hình đợt) với ô không bắt buộc đỏ sẵn vẫn chặn «CI đỏ trên đầu nhánh» như bản trước; và bộ ca điều phối sẵn có của kho vẫn xanh.
- **AC-8** — Given bộ đọc cấu hình đợt, When đọc `dieu-phoi.config.json`, Then (a) cấu hình mang `gop_tha_o_do_san: true|false` và `luoi_gop_nhanh: ["ci"]` được nhận; (b) giá trị sai — `gop_tha_o_do_san` là `"true"`, `1`; `luoi_gop_nhanh` là `[]`, `"ci"`, `[1]`, `[""]` — bị từ chối bằng câu nêu đúng tên khoá; (c) cấu hình của bản trước (không hai khoá) đọc được và cho kết quả như cũ; (d) bản chép ở `plugins/acceptance-gate/scripts/hop-thu/hinh-dang.mjs` khớp bản của gói điều phối từng byte; (e) sổ khoá có đúng một dòng cho mỗi khoá, làn «chính sách rủi ro», đủ lợi · mất · đảo, và khối bảng khoá của `GUIDE.md` khớp sổ; (f) `plugins/dispatch/README.md` nêu tên hai khoá, điều kiện tha, chỗ không chặn được, cách tắt và cách đếm dòng sự kiện; (g) khuôn `mau/dieu-phoi.config.json` không mang khoá nào trong hai khoá.

## Coverage

Ma trận viết trước cho `gop_tha_o_do_san` — trạng thái ô trên đầu PR × trạng thái ô cùng tên ở đỉnh nhánh chính, khoá
bật. Số ca của AC-2 bằng số ô «chờ CI» của ma trận cộng hai hàng ghép.

| Ô trên đầu PR ↓ · ở đỉnh nhánh chính → | đỏ (`FAILURE`, mọi ô cùng tên) | xanh | không có | đang chạy | lẫn đỏ và xanh | huỷ · hết giờ · bỏ qua · `ERROR` |
|---|---|---|---|---|---|---|
| đỏ `FAILURE`, không bắt buộc | tha — AC-1 | chờ CI — AC-2b | chờ CI — AC-2c | chờ CI — AC-2d | chờ CI — AC-2e | chờ CI — AC-2h–k |
| đỏ, bắt buộc | chờ CI — AC-2a | chờ CI — cùng nhánh mã với AC-2a | như trên | như trên | như trên | như trên |
| xong mà bị huỷ (không phải thất bại) | chờ CI, không đọc bảng kiểm — AC-2l | — | — | — | — | — |
| đang chạy (cạnh ô đỏ tha được) | chờ CI, không đọc bảng kiểm — AC-2f | — | — | — | — | — |
| hai ô đỏ: một tha được, một không | chờ CI — AC-2g | — | — | — | — | — |

| Trục | Giá trị | AC |
|---|---|---|
| Khoá `gop_tha_o_do_san` | bật · `false` · vắng | AC-1…AC-3, AC-5, AC-6 · AC-7 · AC-7 |
| Khoá `luoi_gop_nhanh` | khai · vắng · sai khuôn | AC-4a–d · AC-4e, AC-7 · AC-8b |
| Luồng đỏ ở đỉnh nhánh chính (lối nhanh) | ngoài lưới · trong lưới · cả hai · lưới không có lượt · lưới đang chạy | AC-4a · AC-4b · AC-4c · AC-4d · AC-4d' |
| Lối vào | lệnh của dãy · `--theo-quyen` · `--ngoai-hang` · `--xet` · chuyến gộp · `--theo-loi` | AC-1 · AC-5, AC-7 · AC-5, AC-7 · AC-5, AC-7 · AC-6, AC-7 · AC-7 (không tha) |
| Đọc căn cứ để tha | được (cả mẫu thật) · `gh` lỗi · không phải JSON · thiếu bảng đỉnh · lệch đầu PR · lệch đỉnh · trang sau ở PR · trang sau ở đỉnh | AC-1 · AC-3 (bảy hàng) |
| Loại ô | CheckRun · StatusContext | AC-1 (một ô mỗi loại trong hai ô được tha) |
| Đọc cũ | cấu hình bản trước · bản gói gốc vòng | AC-8c · AC-7 |
| Dấu vết | dòng `gop` · dòng `chuyen` · không tha thì không khoá mới | AC-5 · AC-6 · AC-5, AC-7 |

`[GIẢ ĐỊNH]` Tên ô trên PR (sự kiện `pull_request`) và trên nhánh chính (sự kiện `push`) trùng nhau khi cùng một job —
đúng ở kho gốc của cơn đau (sáu ô cùng tên) và ở kho kit (đo 11/12 trên PR #122); kho đặt tên job theo sự kiện
thì khoá không tha gì, hành vi như bản trước.

## Đường đo

- Số lần lệnh gộp đi lối tha, kèm tên ô — số dòng `gop` mang `tha_o` trong `su-kien.jsonl` của đợt · AC-5 bảo đảm.
- Số lần lối nhanh bỏ qua một luồng ngoài lưới, kèm tên luồng — số dòng `gop` mang `luong_bo_qua` · AC-4, AC-5 bảo đảm.
- Đối chiếu một lần tha về sau (PR nào, commit nào) — dòng `gop` mang `pr`, `sha`, `tha_dinh`, `tha_o` · AC-5 bảo đảm.
- Số PR đã ký phải gộp vòng qua lệnh vì ô không bắt buộc đỏ sẵn: 0 — đọc ở kho tiêu thụ bật khoá sau một đợt, không đo
  được trong kho kit · giới hạn, xem Notes.

## Out of scope

- Lối gộp theo lời ký ngoài đợt (`--theo-loi`): không có cấu hình đợt nên không tha (AC-7 giữ chiều chặn).
- So theo từng bài thử trong một ô; trần tuổi cho nợ đỏ (Hỏi-2).
- Lệnh đếm của đợt in riêng số lần tha — số đọc thẳng từ `su-kien.jsonl`.
- Khuôn luật đợt `mau/LUAT.md` (vùng của hàng NM9) và lời dặn nâng lõi đợt trước khi thêm khoá.
- Lùi tìm lượt gần nhất của ô trên nhánh chính khi đỉnh chưa có ô ấy.

## Notes

- **Known limit — so theo tên ô.** PR làm gãy thêm một bài trong ô vốn đã đỏ ở nhánh chính sẽ lọt; lưới «CI trên nhánh
  chính bắt» không bắt được vì ô ấy đang đỏ. Không máy nào đếm được một lần lọt như vậy: nó chỉ lộ khi kho trả xong nợ
  đỏ mà ô vẫn đỏ; lúc ấy người đối chiếu ngược bằng dòng sự kiện (`pr`, `sha`, `tha_dinh`, `tha_o`). Ngưỡng mở hạt giống
  đặt trần tuổi hay so theo bài: từ 1 lần đối chiếu như vậy tìm ra một lỗi thật (Hỏi-2).
- **Known limit — khai thiếu luồng.** Kho khai `luoi_gop_nhanh` thiếu một luồng có đọc mã thì lối nhanh gộp chồng lên
  nhánh chính đỏ thật. Dấu vết: `luong_bo_qua`. Gõ sai tên luồng thì KHÔNG lọt: luồng lưới không có lượt ở đỉnh đưa lối
  nhanh về lối cũ (AC-4d).
- **Known limit — khuôn câu trả lời GitHub.** Bộ đọc ghim khuôn bằng một mẫu thật chụp lúc dựng (AC-1); lượt chấm không
  gọi GitHub thật. GitHub đổi khuôn sau ngày chụp thì lệnh rơi về «không đọc được» (AC-3) — không tha sai, chỉ thôi tha.
  Ngưỡng chụp lại mẫu: từ 1 dòng `gop` ở kho bật khoá có `ly_do` «không đọc được bảng kiểm để xét tha» do hỏng khuôn.
- **Known limit — thước «0 PR gộp vòng» đọc ở kho tiêu thụ.** Kho kit không có nợ đỏ để đo; số ấy đọc ở kho bật khoá
  sau một đợt.
- **Known limit — đỉnh nhánh chính vừa dời.** Ngay sau một lần gộp, CI của đỉnh mới chưa xong thì ô cùng tên «đang
  chạy»: lệnh trả «chờ CI» tới khi lượt ấy đỏ lại. Chiều an toàn, tốn một quãng chờ.
- Hai khoá chỉ có hiệu lực ở đợt chạy lõi đã mang chúng; lõi cũ gặp khoá mới ném «khoá lạ» (lời dặn là việc của NM9).
- Ngoài-1 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Số lần tha ghi trong sổ có thể cao hơn số lần PR thật sự được gộp, vì những lần chỉ xét thử cũng được đếm. Chủ kho có thể đọc con số này lớn hơn thực tế khi đối chiếu lỗi lọt. — `plugins/dispatch/scripts/gop.mjs`
- Ngoài-2 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Sổ có thể ghi một PR là đã được tha dù chuyến chưa gộp nó, nên ai lần ngược có thể nghi oan một PR chưa từng vào nhánh chính. — `plugins/dispatch/scripts/chuyen-gop.mjs`
- Ngoài-3 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Hiếm khi nhánh chính vừa tiến đúng lúc lệnh gộp đang chạy, một PR có thể được tha theo tình trạng cũ và đưa lại ô đỏ vào nhánh chính. Dòng ghi lại cũng sẽ chỉ về mốc cũ. — `plugins/dispatch/scripts/gop.mjs`
- Ngoài-4 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Bài thử không so trực tiếp với bản trước nên nếu cách gọi CI đổi ngầm thì có thể không bị phát hiện ngay. Người dùng chưa gặp hậu quả cụ thể. — `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
- Ngoài-5 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Bài thử của lối gộp nhanh có sáu hàng thay vì năm và thiếu một khẳng định nhỏ ở một hàng. Người dùng không bị ảnh hưởng. — `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
- Ngoài-6 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Bài thử kiểm tài liệu có thể xanh dù câu hướng dẫn cách tắt bị xoá. Người dùng chỉ gặp hậu quả nếu tài liệu sau này mất đoạn ấy. — `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
- Ngoài-7 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Bài thử chấp nhận chuyến kiểm nhiều lần, nên nếu chuyến kiểm lặp thừa sẽ không bị báo. Chỉ tốn thêm thời gian máy nếu có. — `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
- Ngoài-8 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Phần đọc ô trạng thái kiểu cũ và ô đỏ chưa từng được thử trên câu trả lời thật của GitHub. Nếu GitHub trả khác dự kiến, lệnh sẽ thôi tha và chờ CI thay vì gộp sai. — `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
- Ngoài-9 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Bước kiểm bộ ca điều phối trong lúc chấm tự chờ kết quả CI theo cách riêng. Khi vòng chạy cùng đợt, nó có thể giữ hàng chờ lâu hơn cần thiết, hoặc chờ đủ 30 phút khi commit chưa được đẩy lên, nên người dùng chờ lâu hơn mà không có lý do. — `_acceptance/lenh-gop-khong-chan-vi-do-san/rang/doc-ci-dieu-phoi.sh`
- Ngoài-10 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Kết quả kiểm bộ ca điều phối thực ra là của bản gộp thử với nhánh chính, nhưng được in như thể của đúng commit đang chấm. Nếu nhánh chính vừa đổi, màu xanh có thể không phản ánh chính xác commit được giao. — `_acceptance/lenh-gop-khong-chan-vi-do-san/rang/doc-ci-dieu-phoi.sh`
- Ngoài-11 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Màu xanh của bước kiểm bộ ca điều phối là màu của cây đã gộp thử với nhánh chính, không đúng là cây đang được giao. Khi nhánh chính tiến lên giữa chừng, người đọc có thể tin một kết quả hơi khác vật thật. — `_acceptance/lenh-gop-khong-chan-vi-do-san/rang/doc-ci-dieu-phoi.sh`
- Ngoài-12 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Nếu ai đó xoá câu hướng dẫn cách tắt tính năng hay câu nêu điều kiện tha khỏi tài liệu, bài kiểm vẫn báo xanh nên không ai hay biết. Tính năng vẫn chạy đúng. — `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
- Ngoài-13 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Nếu nhánh chính vừa đổi đúng trong khoảng một giây lúc lệnh gộp đang xét, PR có thể được tha theo thông tin đã cũ và gộp dù ô đỏ do chính PR gây ra. — `plugins/dispatch/scripts/gop.mjs`
- Ngoài-14 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Sổ sự kiện của chuyến gộp có thể ghi một PR là đã được tha dù chuyến đó không gộp PR ấy, nên người đối chiếu về sau thấy vài lần tha không có thật. — `plugins/dispatch/scripts/chuyen-gop.mjs`
- Ngoài-16 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Việc lần không tha thì sổ sự kiện không mang trường mới chỉ được kiểm ở một trong ba đường gộp, hai đường còn lại không có bài kiểm canh giữ nếu sau này bị sửa hỏng. — `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
- Ngoài-17 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Nếu ai đó lỡ xoá bớt một tình huống khỏi các bảng kiểm, bài kiểm vẫn xanh nên sự thiếu hụt không bị phát hiện. — `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
- Ngoài-18 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Tài liệu hướng dẫn tắt và đếm lần tha có thể bị xoá mà bài kiểm vẫn báo xanh, nên người dùng có thể mất hướng dẫn mà không ai hay. — `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
- Ngoài-19 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Lối gộp nhanh có thể lặng lẽ đổi cách hỏi GitHub so với bản trước mà bài kiểm không báo, nếu người sửa cập nhật luôn giá trị so sánh. — `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
- Ngoài-20 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Nếu tệp khuôn cấu hình mẫu bị hỏng hoặc rỗng, bài kiểm vẫn xanh, nên kho mới có thể nhận một khuôn hỏng mà không được cảnh báo. — `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`
