# Bản phạm vi — làn vá gói Điều phối sau Mốc D (đợt phạm vi `va-dieu-phoi-0712`)

Chủ kho gõ «Nhóm B (sửa nhỏ)» ngày 07/12/2026 ở phiên phân tích vai của phiên giám sát, sau khi đọc bản tổng hợp ba nhóm
đề xuất (A — làm ở kho chạy đợt, không sửa kit · B — sửa nhỏ, không phải CỘNG · C — CỘNG, chờ phê đích danh). Bản này
chỉ cắt nhóm B thành hàng. Đầu vào: hai hạt giống của hai đợt gần nhất —
`docs/plans/2026-12-01-hat-giong-ba-cho-ho-sau-dp9.md` (mục 1),
`docs/plans/2026-12-01-hat-giong-khe-kit-tu-dot-moc-b-2911.md` (mục 1, 3, 11) và
`docs/plans/2026-12-03-hat-giong-khe-kit-tu-dot-moc-c-0212.md` (mục 2, 3, 4, 5).

Bản này chỉ đo và soạn. Chưa ô Cổng Đáng nào được tạo, chưa đợt chạy nào mở, chưa dòng mã nào của hàng được viết. Chữ
`build` cho từng hàng, mốc nhận hàng và thứ tự với TC8 là của chủ kho.

Mỗi mã dưới đây đã đo lại trên `main` ở `76c56607` (sau thẻ `v3.6.0`, gói `dispatch` 3.6.0): còn đúng, và có một hồ sơ
`_acceptance/` thật làm neo.

<!-- <<<PHAM-VI-MA -->
```
dot: va-dieu-phoi-0712
dang: lan-va
nguon: hạt giống docs/plans/2026-12-01-hat-giong-ba-cho-ho-sau-dp9.md (mục 1) · docs/plans/2026-12-01-hat-giong-khe-kit-tu-dot-moc-b-2911.md (mục 1 · 3 · 11) · docs/plans/2026-12-03-hat-giong-khe-kit-tu-dot-moc-c-0212.md (mục 2 · 3 · 4 · 5) · chủ kho gọi tên «Nhóm B (sửa nhỏ)» 07/12

- `GO1` — giám sát gộp PR ngoài hàng mà lần gộp không để lại dòng dùng quyền nào: không đọc bản uỷ quyền, không ghi đường đảo, không hiện ở báo cáo đợt hay khối «CHƯA duyệt»
- `GO2` — lệnh gộp theo lời từ chối hồ sơ máy đã thông bằng câu «lời gộp chỉ có ở hồ sơ đã ký», không chỉ lối gộp đúng cho làn máy thông
- `GO3` — lệnh gộp chặn PR còn ở dạng nháp dù hồ sơ đã ký hoặc máy đã thông; làn máy thông không có bước nào chuyển PR sang sẵn sàng
- `BO1` — dãy đang đứng chờ chữ ký của chủ kho bị chẩn đoán xếp «giăng lại lệnh chờ» vì yêu cầu cần-người chưa có trả lời được tính là còn chờ
- `BO2` — thợ giăng lệnh chờ tệp trả lời sau khi gửi yêu cầu cần-người, dù giám sát không bao giờ trả lời loại yêu cầu ấy
- `BO3` — bộ phát lịch ngừng cấp lượt chấm và đường nền chỉ vì một cờ áp lực của hệ điều hành, khi chỗ trống và tốc độ đọc lại từ swap đều nói máy rảnh
```
<!-- PHAM-VI-MA>>> -->

**Răng phủ hôm nay: sáu mã đều có hàng, một cờ đỏ đã biết.** `cat-luot.mjs` in bảng phủ đủ 6/6 và thoát 1 vì
`[nguon-khong-phai-trang]`: kho này khai `tri_thuc`, nên răng đòi `nguon` là đường trỏ băm tới một trang của kho tri
thức. Kho ấy hôm nay có hai trang (`design-floor`, `ban-do-khuon`), không trang nào về gói Điều phối, nên bản này giữ
nguồn bằng chữ như hai bản tiền lệ `pham-vi-moc-b-2911.md` và `pham-vi-moc-c-0212.md` — cả hai cũng đỏ đúng cờ này khi
chạy lại 07/12. Gỡ cờ là viết một trang tri thức về gói Điều phối ở kho tri thức; việc ấy không nằm trong bản này.

## Đo lại trên `main` hôm nay (`76c56607`)

| Mã | Hàng | Còn đúng? | Chỗ trong mã |
|---|---|---|---|
| `GO1` | DP10 | còn, hẹp hơn lúc ghi | `plugins/dispatch/scripts/gop.mjs`, `gopNgoaiHang` (dòng 395): đã kiểm vai giám sát, quyền tự gộp của đợt và vùng cấm (`tepChamVungCam`). Phần còn: không gọi `docUyQuyen`, không gọi `ghiDungQuyen` — lối `gopTheoQuyen` cùng tệp (dòng 358, 380) làm cả hai. Sự kiện `gop` có `ngoai_hang: true` nhưng không mang đường đảo. Đã dùng thật: 2 lần ở đợt `moc-c-0212` |
| `GO2` | DP10 | còn | `gop.mjs:250`: `st !== DA_KY_NGUOI` trả «lời gộp chỉ có ở hồ sơ đã ký». Lách đã đo ở TC9 (PR #80): gọi `gop` thường sau khi CI xanh |
| `GO3` | DP10 | còn | `gop.mjs:57`: `isDraft` trả `duong: chan`. `plugins/feature-loop/scripts/pr-san-sang.mjs:141` đòi hợp đồng ở `verified` rồi mới chuyển PR sang sẵn sàng (dòng 198), nên hồ sơ `machine-cleared` không bao giờ qua bước ấy. Từ 3.6.0 kho bật `feature_loop.suites_from_ci` mở PR nháp ở cuối S3 (`--cuoi-s3`), nên PR nháp gặp lệnh gộp thường hơn trước |
| `BO1` | DP11 | còn | `plugins/dispatch/scripts/tiep-tuc.mjs:120–121`: `conCho` tính MỌI yêu cầu chưa có tệp trả lời, không đọc loại. Nhánh `cho-nguoi` (dòng 127) chỉ đỡ khi hook đã ghi tệp chờ người và dãy không giữ khoá; dãy còn giữ khoá, hay dãy sống chưa có tệp ấy, vẫn ra `nhan-giang-lai` (dòng 126, 128) |
| `BO2` | DP11 | còn | `plugins/dispatch/scripts/yeu-cau.mjs` nhận loại `can-nguoi` (dòng 23) và in mã yêu cầu như mọi loại; khuôn `plugins/dispatch/scripts/mau/LUAT.md` ghi «trả lời ở `tra-loi/<mã>.json`» cho mọi yêu cầu, không tách loại gửi chủ kho |
| `BO3` | DP11 | còn | `plugins/dispatch/scripts/suc-khoe.mjs:70`: `apLuc >= ap_luc_muc` một mình đủ đặt `giamTai`. Khuôn `plugins/dispatch/scripts/mau/dieu-phoi.config.json` đặt `ap_luc_muc: 2` — đúng mức đã kẹt ngày 01/12. `lich.mjs:41` bỏ mọi đơn khác `merge` khi giảm tải. Lớp chặn theo chỗ trống (`vuaLan`) đã có và đứng riêng |

Ba điều đọc được khi đo, để vòng khỏi tìm lại:

- **`GO1` mang một câu hỏi chỉ chủ kho trả lời được.** Hạt giống 01/12 ghi: lối gộp ngoài hàng có phải ĐÒI quyền `merge`
  của bản uỷ quyền như `gopTheoQuyen`, hay chỉ cần GHI dòng dùng quyền; bỏ hẳn cờ cũng là một lối ra. Đòi quyền thì kho
  chưa có `governance/delegation.yaml` mất lối gộp ngoài hàng — kho kit đã dùng lối ấy 2 lần ở đợt `moc-c-0212` và hôm nay
  chưa có tệp uỷ quyền. Đây là khẩu vị rủi ro, lên Cổng Phạm vi của hàng DP10; câu giao chỉ cam kết phần không tranh cãi
  (mỗi lần gộp có dấu và đường đảo).
- **`GO2` có hai lối sửa và lối rẻ là sửa câu báo.** «Lời gộp» theo thiết kế nằm trong câu ký của người; hồ sơ máy thông
  không có câu ấy. Lệnh có thể nhận hồ sơ máy thông khi đợt cho tự gộp, hoặc giữ từ chối và chỉ đúng lối (`gop` thường).
  Chọn lối là việc của S1.
- **`BO3` đã có nửa «báo».** Từ trước 3.6.0 bộ phát lịch ghi sự kiện `giam-tai` mang `can_phan: true`
  (`phat-lich.mjs:539`), nên giám sát được đánh thức lúc giảm tải bắt đầu. Ca 01/12 đứng 3 giờ 38 phút vì giám sát tin tín
  hiệu, không vì thiếu tín hiệu. Hàng chỉ sửa độ đúng của tín hiệu; «đợt đứng quá N phút thành việc cần phán» là món C1
  của bản tổng hợp, không nằm ở đây.

## Neo của từng hàng (luật «ô chỉ mở khi có neo ngoài»)

| Hàng | Neo (`Gốc:`) | Đã kiểm |
|---|---|---|
| DP10 (`GO1`, `GO2`, `GO3`) | `kit/_acceptance/va-dieu-phoi-sau-dot-nen/` — `review-findings.md` mục Ngoài-1, 11, 23, 39 (lối gộp ngoài hàng bỏ qua bản uỷ quyền); chủ kho chọn «mở hợp đồng mới» ở Cổng Bằng chứng 01/12 (`decisions.jsonl`, dòng `stage: gate2`) | có trên `main` kho này (PR #71). Ca của `GO2`: TC9, PR #80. Ca của `GO3`: NV2, PR #79 — cả hai ở sổ thợ của `BAO-CAO.md` đợt `moc-c-0212`, không nằm trong git |
| DP11 (`BO1`, `BO2`, `BO3`) | `kit/_acceptance/duong-nen-mot-lan-cho-mot-commit/` — hàng NV2 của đợt `moc-c-0212`: gần bốn giờ chờ chữ ký Cổng Bằng chứng (02/12 18:55Z → 22:50Z), ba lượt thợ thức dậy vì lệnh chờ trả lời hết hạn, ít nhất 5 lần chẩn đoán xếp dãy vào «giăng lại lệnh chờ» | có trên `main` kho này (PR #79). Ca của `BO3`: hàng V2a (`kit/_acceptance/so-khoa-mot-nguon/`) không được cấp lượt chấm 01/12 03:39Z → 07:15Z khi máy trống 49 % |

Hai điều khai thẳng về neo:

- **Cả hai neo nằm ở chính kho kit**, vì ba đợt chạy gần nhất có số đo đều chạy ở đây. Theo North Star đó là việc meta;
  hai hàng vào lộ trình vì chủ kho gọi tên 07/12. Tiền lệ neo `kit/_acceptance/…`: TC9, NV2, DL5. Kho tiêu thụ chạy đợt
  bằng cùng gói (Inventory, crm) là bên hưởng; chưa có số đo riêng của hai kho ấy cho sáu mã này trên bản 3.6.0.
- **Số phút và số lần của các ca đến từ sổ đợt** (`BAO-CAO.md`, `su-kien.jsonl` dưới `.acceptance-runs/`), không nằm
  trong git. Hồ sơ neo chỉ giữ được mốc giờ commit và PR.

## Dãy và vùng tệp

| Hàng | Hạng trên lộ trình | Vùng tệp dự kiến | Chồng với |
|---|---|---|---|
| DP10 | T2 | `plugins/dispatch/scripts/gop.mjs` · `uy-quyen.mjs` (chỉ gọi) · `plugins/feature-loop/scripts/pr-san-sang.mjs` nếu S1 chọn sửa ở bước PR sẵn sàng · `tests/dieu-phoi/**` (ca gộp, ca uỷ quyền) | DP11: `plugins/dispatch/scripts/mau/LUAT.md` nếu DP10 sửa mục «Quyền của giám sát» |
| DP11 | T2 | `plugins/dispatch/scripts/tiep-tuc.mjs` · `yeu-cau.mjs` · `suc-khoe.mjs` · `mau/LUAT.md` · `mau/dieu-phoi.config.json` · `tests/dieu-phoi/**` (ca tiếp tục, ca sức khoẻ) | DP10 (như trên) |

- **Hai hàng chạy song song được**: tệp mã không giao. Cả hai thêm ca vào `tests/dieu-phoi/` ở tệp khác nhau.
- **Hạng thật đặt ở S0.** DP10 chạm lối gộp vào nhánh chính và phép kiểm quyền; S0 xếp T3 thì trần 4 lượt gọi, có
  Gate 1.5.
- **Cỡ:** DP10 ước 8 tiêu chí, DP11 ước 7. Không gộp thành một hàng: 15 vượt trần 12.

## Không vào bản này

- **Nhóm C của bản tổng hợp 07/12** (đợt đứng thành việc cần phán · tệp do nghi thức kit sinh nằm sẵn trong tiêu chí phạm
  vi tệp · phán quyết chung · gom cổng · khép đợt ghi kho đã cài) — CỘNG, chờ chủ kho phê đích danh từng món (ADR 0018).
- **Mục 4 của hạt giống 01/12** (dãy sống bị báo «không còn phiên sống → mở chip») — cùng lớp báo oan nhưng khác gốc
  (nhịp sống của phiên chạy nền dài); chưa đo lại trên 3.6.0.
- **Mục 8 của hạt giống 03/12** (lệnh cho giám sát chuyển một dãy sang worktree mới) — lệnh mới, là CỘNG.
- **Mục 2 và 3 của hạt giống 01/12 «ba chỗ hở sau DP9»** (ô đã quyết không tới worktree · phiên chết ở cổng không ghi danh
  lại được) — chưa đo lại; ngưỡng mở của chúng ghi ở chính hạt giống.

## Ra khỏi kho (việc của người, không vào lộ trình)

- Quyết kho nào viết `governance/delegation.yaml` (nhóm A của bản tổng hợp) — không kho nào đã kiểm (kit,
  onehub-inventory) có tệp ấy trên nhánh chính.
- Xếp thứ tự hai hàng này với TC8 và chọn mốc nhận chúng.
- Trả lời câu hỏi của `GO1` ở Cổng Phạm vi của DP10: gộp ngoài hàng đòi quyền `merge`, chỉ ghi dấu, hay bỏ cờ.
