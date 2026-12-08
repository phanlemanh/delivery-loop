# Lệnh gộp đi trọn đường — thiết kế (hàng DP10, đợt `va-dieu-phoi-0712`)

Hồ sơ: `_acceptance/lenh-gop-di-tron-duong/` · ô Cổng Đáng đã quyết `build` (chủ kho, 08/12) · bản phạm vi
`docs/plans/pham-vi-va-dieu-phoi-0712.md` (mã `GO1`, `GO2`, `GO3`) · neo `_acceptance/va-dieu-phoi-sau-dot-nen/`
(`review-findings.md` mục Ngoài-1, 11, 23, 39; chủ kho chọn «mở hợp đồng mới» ở Cổng Bằng chứng 01/12).

## 1. Ba lối cụt hôm nay

Lệnh `gop` của gói Điều phối (`plugins/dispatch/scripts/gop.mjs`) có bốn lối vào: theo hàng (thợ giữ khoá `merge`),
theo lời ký (`--theo-loi`, ngoài đợt), theo quyền (`--theo-quyen`, giám sát) và ngoài hàng (`--ngoai-hang`, giám sát).
Đo trên `main` (`52356fb7`):

| Mã | Lối | Hôm nay | Ai phải lách |
|---|---|---|---|
| `GO1` | ngoài hàng | `gopNgoaiHang` không đọc bản uỷ quyền, không ghi dòng `dung-quyen`; sự kiện `gop` mang `ngoai_hang: true` mà không có đường đảo. Báo cáo đợt (`dem.mjs`, `demDungQuyen`) đếm 0 lần dùng quyền cho hai lần gộp thật của đợt `moc-c-0212` | chủ kho đọc báo cáo thiếu |
| `GO2` | theo lời | hồ sơ `machine-cleared` → «lời gộp chỉ có ở hồ sơ đã ký», không nói lệnh nào đúng | thợ TC9 (PR #80) tự đoán ra `gop` thường |
| `GO3` | mọi lối | `xetGop` trả `chan` «còn nháp» TRƯỚC khi nhìn hồ sơ. Từ 3.6.0 kho bật `suites_from_ci` mở PR nháp cuối S3; bước chuyển sẵn sàng (`pr-san-sang.mjs`) chỉ chạy ở hồ sơ `verified` trước thẻ Cổng Bằng chứng, nên làn máy thông (V) không bao giờ qua nó | thợ NV2 (PR #79) tự chuyển PR rồi gọi lại |

## 2. Thiết kế

### 2.1 `GO1` — lối ngoài hàng đọc bản uỷ quyền và để dấu

`gopNgoaiHang` gọi CHÍNH bộ đọc `docUyQuyen` (đỉnh `origin/<nhánh chính>`, không cây làm việc) như `gopTheoQuyen`, rồi:

| Bản uỷ quyền ở nhánh chính | Lối ngoài hàng |
|---|---|
| có, nhận `merge` | gộp; dòng `dung-quyen` mang `sha_uy_quyen` = đỉnh nhánh chính, `can_cu: "ban-uy-quyen"` |
| có, không nhận `merge` (hay đọc lỗi, lấy về hỏng mà ref cũ có tệp) | CHẶN, nêu lý do của bộ đọc và «bấm gộp PR ngoài hàng là của người»; không gọi gộp, không dòng `dung-quyen` |
| không có tệp | gộp như hôm nay (ô tự gộp của thẻ khởi tạo là lời cho phép); dòng `dung-quyen` mang `sha_uy_quyen: null`, `can_cu: "o-tu-gop"` |

Dòng `dung-quyen` ghi TRƯỚC lời gọi `gh pr merge` (ADR 0030, Quyết định 4) bằng `ghiDungQuyen`; ghi hỏng thì ném, không
gộp, khoá `merge` vẫn nhả trong `finally`. `viec` nêu «PR ngoài hàng #<n>» và sha; `duong_dao` là
`git revert -m 1 <commit gộp>` cùng khuôn lối theo quyền. `ghiDungQuyen` nhận thêm `can_cu` TUỲ CHỌN: bên gọi không truyền
(lối theo quyền, `thu-tu-gop`) thì dòng sổ y như hôm nay, từng khoá. Báo cáo đợt không đổi mã: `demDungQuyen` đếm theo
`quyen`, nên lần gộp ngoài hàng hiện ở `dung_quyen.theo_quyen.merge`.

Đây là câu **chỉ người có** của hàng (luật riêng mục 7): bảng trên là khuyến nghị «đòi khi kho có bản uỷ quyền, chỉ ghi
khi kho chưa có». Hai lối khác và giá của chúng ở mục 4, Hỏi-1.

### 2.2 `GO2` — lời từ chối gọi đúng lệnh kế

Giữ từ chối: «lời gộp» theo thiết kế nằm trong câu ký của người (ADR 0029), hồ sơ máy đã thông không có câu ấy — tiền lệ
đã ghi ở sổ `loi-gop-trong-cau-ky` (dòng `d-20261121T021221Z-7`). Chỉ đổi câu báo khi trạng thái trên đầu PR là
`machine-cleared`: giữ nguyên vế đầu cũ, nối một vế gọi đúng lệnh kế —

- chạy trong đợt (`timThuMucDot(cwd)` thấy đợt): `trong đợt, gộp bằng lệnh của dãy: giữ khoá merge rồi chạy «dieu-phoi.mjs gop <n> --slug <slug>»`;
- ngoài đợt: `hồ sơ máy đã thông không có câu ký của người — bấm gộp là của người: «gh pr merge <n> --merge --match-head-commit <sha>»`.

Trạng thái khác (`verified`, thiếu hồ sơ…) giữ câu cũ từng byte. Mã thoát vẫn 1.

### 2.3 `GO3` — PR nháp do máy mở mà hồ sơ đã thông thì lệnh tự chuyển sẵn sàng (Hỏi-2)

PR nháp không còn bị chặn mù, nhưng trạng thái nháp có HAI nghĩa: máy mở nháp ở cuối S3 (`pr-san-sang.mjs --cuoi-s3`) để
CI chạy sớm, hoặc người chuyển PR về nháp để GIỮ nó lại. Lệnh gộp không được vượt cái giữ của người — đó là câu chỉ chủ
kho trả lời được (Hỏi-2, §4). Thiết kế dưới soạn theo khuyến nghị:

- `xetGop` xét nháp SAU khi đọc trạng thái hồ sơ trên đầu PR (bước xét không đổi trạng thái PR nào):
  - hồ sơ không thuộc `DA_THONG` → chặn «PR #<n> còn nháp và hồ sơ <slug> trên đầu PR ở «<st>» — chưa ký, chưa thông»;
  - hồ sơ thuộc `DA_THONG` (`signed-off`, `machine-cleared`, `da-cham-boi-thuc-te`) và dòng thời gian của PR KHÔNG có
    sự kiện `convert_to_draft` (PR chưa từng rời nháp — máy mở nháp) → xét tiếp như PR sẵn sàng, kết quả mang cờ
    `chuyen_san_sang`;
  - hồ sơ thuộc `DA_THONG` mà dòng thời gian CÓ `convert_to_draft` (người đã chuyển về nháp) → chặn «PR #<n> bị chuyển về
    nháp sau khi mở — cái giữ của người; người gỡ bằng «gh pr ready <n>» rồi chạy lại»;
  - đọc dòng thời gian lỗi → chặn, nêu dòng lỗi (không đoán).
- Ngoài hàng (không có hồ sơ): chặn, câu gọi đúng lệnh kế «chuyển sẵn sàng bằng «gh pr ready <n>» rồi chạy lại».
- Lời gọi `gh pr ready <n>` nằm ở `bamGop`, ngay TRƯỚC lời gọi `gh pr merge` duy nhất — chỉ khi mọi phép xét của mọi lối
  đã qua (lối theo lời: sau `xetLoiKy`; lối theo quyền: sau dòng `dung-quyen`). Lối theo lời gặp `machine-cleared` trên PR
  nháp vì thế chặn mà KHÔNG chuyển sẵn sàng.
- `--xet`: không gọi `gh pr ready`; `ly_do` nói «PR còn nháp — lệnh không --xet sẽ chuyển sẵn sàng trước khi gộp».
- Gộp xong, `ly_do` mở đầu bằng «đã chuyển PR #<n> từ nháp sang sẵn sàng».

Dòng thời gian đọc bằng `gh api repos/{owner}/{repo}/issues/<n>/timeline --paginate`. `gh pr ready` không làm CI chạy lại ở
kho kit (`gate.yml` nghe `pull_request` với các loại mặc định, không có `ready_for_review`); kho nào CI nghe sự kiện ấy thì
lần gộp kế thoát 4 chờ CI, không gộp sai.

Lối khác của Hỏi-2: (b) mọi PR nháp có hồ sơ đã thông đều tự chuyển — cái giữ của người bị vượt; (c) không bao giờ tự
chuyển, luôn chặn và in `gh pr ready <n>` — mỗi PR nháp của làn máy thông tốn một lượt chạy lại.

### 2.4 Không sửa `pr-san-sang.mjs`

Lối khác của `GO3` là cho `pr-san-sang.mjs` nhận `machine-cleared` và thêm một bước vào S5 của SKILL feature-loop. SKILL
nằm ngoài vùng của hàng, và sửa ở đó không chữa PR nháp đã có lúc gộp; sửa ở lệnh gộp phủ mọi lối vào. Hai cách đều đảo
được → máy chọn, ghi sổ.

## 3. Cân trên mọi kho (luật 26/09)

- Kho không có `governance/delegation.yaml`: lối ngoài hàng gộp như hôm nay, thêm MỘT dòng sổ `dung-quyen` (khoá mới
  `can_cu`). Báo cáo đợt có thêm khoá `dung_quyen` khi đợt dùng lối ấy — trước đây im.
- Kho có tệp mà không giao `merge`: lối ngoài hàng thôi gộp — đổi hành vi, đúng ý bản uỷ quyền chủ kho đã viết.
- Mọi kho: PR nháp của hồ sơ đã thông được chuyển sẵn sàng thay vì chặn; hồ sơ chưa ký vẫn chặn.
- Thư mục đợt mở bằng bản gói cũ: sổ không có dòng mới thì `dem` cho đúng đầu ra cũ; mọi khoá mới chỉ thêm.

## 4. Câu hỏi cho chủ kho ở Cổng Phạm vi

**Hỏi-1 (`GO1`, luật riêng mục 7).** Lối gộp PR ngoài hàng:
- **khuyến nghị — đòi khi có, ghi khi chưa có** (mục 2.1): kho có bản uỷ quyền thì đòi `merge`; kho chưa có thì gộp như
  hôm nay và ghi dòng `dung-quyen` `can_cu: o-tu-gop`.
- **đòi hẳn** như lối theo quyền: kho chưa có tệp (Inventory, crm hôm nay) mất lối gộp ngoài hàng, giám sát phải nhờ chủ
  kho bấm; sửa thêm ca VD-7 (`tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`).
- **chỉ ghi**: không đọc bản uỷ quyền; kho đã khai «không giao merge» vẫn bị giám sát gộp ngoài hàng.
- **bỏ cờ** `--ngoai-hang`: giám sát gộp mọi PR ngoài hàng bằng `gh pr merge` tay như luật riêng mục 19 hôm nay — không dấu
  nào trong sổ.

**Hỏi-2 (`GO3`, thêm sau phản biện context sạch).** PR còn nháp lúc gộp, hồ sơ trên đầu PR đã thông:
- **khuyến nghị — chỉ tự chuyển PR máy mở nháp** (mục 2.3): PR chưa từng rời nháp thì chuyển sẵn sàng rồi gộp; PR người
  chuyển về nháp thì chặn và nói đó là cái giữ của người.
- **luôn tự chuyển**: rẻ nhất cho làn máy, nhưng người không còn cách giữ PR lại bằng trạng thái nháp — lệnh gộp vượt qua.
- **không bao giờ tự chuyển**: chặn và in `gh pr ready <n>`; an toàn nhất, mỗi PR nháp tốn một lượt chạy lại.

Câu này chạm việc khó đảo (vật vào nhánh chính), nên là câu của chủ kho dù cả ba lối đều để dấu.

## 5. Ngoài phạm vi

- `chuyen-gop.mjs` (gộp nhiều PR một lượt) vẫn xếp PR nháp vào «ngoài» — lối thứ năm, chưa đo lần lách nào.
- Khối «CHƯA duyệt» của thẻ Cổng Bằng chứng không hiện lần gộp ngoài hàng — thẻ thuộc hồ sơ của hàng, PR ngoài hàng không
  có hồ sơ.
- Mục «Quyền của giám sát» của khuôn `plugins/dispatch/scripts/mau/LUAT.md` (vùng DP11) chưa liệt lệnh `--ngoai-hang`.
