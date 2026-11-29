# Đề bài vòng mốc — cắt mốc gom vòng vá và vòng gốc (ĐÃ MỞ 29/11 — phiên `moc-gom`)

Viết 29/11/2026, phiên giữ đợt (Mac Studio). Chủ kho gõ 29/11 ở phiên giữ đợt: «Duyệt kế hoạch» — kế hoạch
`migration/ke-hoach-xu-ly-issue-ton-dong.md`, mục 5.3: cắt MỘT mốc sau khi vòng gốc gộp, Inventory nâng một lần lên mốc ấy.
**Trạng thái: ĐÃ MỞ** — chủ kho gõ lại «Mở mốc» và phiên `moc-gom` đã mở tại `~/dev/delivery-loop-main` (cây riêng cắt từ `main`). Sử liệu của lần gõ đầu: chủ kho gõ «Mở mốc» ở phiên giữ đợt 29/11 17:33, nhưng ứng dụng từ chối mở phiên ở thư mục khác
(`~/dev/delivery-loop-main`) khi chủ kho đang điều khiển từ xa. Mở ở ứng dụng trên máy: phiên mới tại `~/dev/delivery-loop-main`, dán
dòng ở mục «Lời mở phiên» cuối tệp — hoặc gõ lại «Mở mốc» ở phiên giữ đợt khi ngồi tại máy. Đo lại 17:35: `origin/main` = `9a3a1ef8` (`tests` xanh 16:54), thẻ gần nhất `v3.2.0`, PR mở chỉ có #21 (nháp, không thuộc mốc). Phiên của vòng chỉ mở khi (a) PR của vòng gốc `xanh-phai-duoc-chung` đã gộp vào `main` và `tests`
xanh trên commit gộp, VÀ (b) chủ kho gõ «Mở mốc» ở phiên giữ đợt. Mọi số dưới đây đo 29/11; phiên giữ đợt đo lại và sửa
tệp này trước khi mở.

Khuôn của vòng: đề bài Mốc A `migration/de-bai-moc-a.md` (đọc bằng `git fetch origin chuyen-nha` rồi
`git show origin/chuyen-nha:migration/de-bai-moc-a.md`). Ba mục «Luật phải giữ», «Môi trường và bẫy đã dẫm», «Ràng buộc»
của tệp ấy ÁP NGUYÊN cho vòng này, trừ các chỗ khác nêu ở dưới. Hồ sơ mốc làm khuôn: `_acceptance/release-3-2-0/` trên `main`.

## Bối cảnh

- **Thẻ gần nhất:** `v3.2.0` trỏ `c3ecef50` (commit gộp của PR mốc #42, 28/11).
- **Cửa sổ của mốc** — đo bằng `git log --first-parent v3.2.0..origin/main`; vòng suy lại bằng công cụ của hồ sơ mốc:

| PR | Commit gộp | Chạm gói nào |
|---|---|---|
| #40 tổng kết đợt `nen` | `a4df8fea` | chỉ tài liệu và hạt giống |
| #56 vòng vá `va-loi-dot-nen` | `ce86ecd7` | `acceptance-gate` 5 tệp · `feature-loop` 2 · `dispatch` 1 |
| #57 hạt giống năm issue (kế hoạch issue bước 4) | `678629e5` | chỉ `docs/plans/` và một hồ sơ trích tên tệp |
| #58 hạt giống chặng 3 «thứ tự và khuôn» (phiên tư vấn, ngoài sổ đợt) | `e10cb161` | chỉ tài liệu, năm tệp |
| #59 vòng gốc `xanh-phai-duoc-chung` | `9a3a1ef8` (29/11 15:57) | `acceptance-gate` 7 tệp (`gate-card.js`, `dinh-tuyen-may.cjs`, bốn tệp `lib/`, `commands/acceptance-card.md`) · `feature-loop` 2 (`s4-args.mjs`, workflow lượt chấm) · `dispatch` 0 |

- **Số của mốc do vòng chốt** theo luật đánh số của kho. Cửa sổ có bề mặt mới trên thẻ (khối «Trong hợp đồng», hai cờ
  vàng, khối «thẻ không đọc được», khối điều kiện của PASS), nên phiên giữ đợt dự kiến `3.3.0`; vòng tự đối chiếu.
- **Issue đã đóng trỏ vào cửa sổ này (29/11 17:31):** #45, #48, #49, #50 đóng «completed», bình luận ghi «đã vào `main`, chưa vào
  mốc phát hành nào» — mốc này là mốc đầu mang chúng. #43, #44 còn mở (vòng gốc mới in hàng, chưa đổi phán quyết).
- **Kho chờ nhận:** `onehub-inventory` (ghim `v3.1.1`, chưa nhận `v3.2.0`) — chủ kho đã chọn nó nhận mốc này một lần.
  Kho ấy đang có một hồ sơ trình ký dính cùng lúc issue #48 và #49 trên thẻ; đó là neo ngoài của mốc. `crm-onehub` ghim
  `v3.1.1`, `onehub-quy-hang` ghim `v3.0.0`: chủ kho quyết ở phiên giữ đợt sau khi thẻ có. Vòng này KHÔNG đụng kho nào.

## Việc

Chạy vòng theo quy trình của kho (`/feature-loop:feature-loop`, tên hồ sơ theo số mốc). Trả lời chủ kho bằng tiếng Việt.
Đích: một thẻ mới mang mọi thứ trong cửa sổ, gói lên số theo luật, `CHANGELOG.md` có mục của mốc, và
`kiem-ban-cai.mjs --ref <thẻ>` đạt.

**Bước đầu:** kéo `origin/main` mới nhất làm gốc nhánh (nhánh `main` cục bộ của bản sao CŨ; ứng dụng có thể cấp lại một
thư mục cây cũ — kiểm nhánh và đỉnh); xác nhận commit gộp của vòng gốc nằm trên gốc nhánh; kiểm phiên nạp đúng plugin
`@delivery-loop` và KHÔNG nạp plugin `@acceptance-gate-kit` nào. Thấy khác thì dừng, báo.

**Chiến dịch ghim lại của mốc** (`GUIDE.md` mục 7.1). Phiên giữ đợt biết các hồ sơ đã ký sau đây hoá cũ và CHƯA ghim lại;
vòng tự đo lại toàn bộ, đừng tin danh sách:

| Hồ sơ | Vì sao hoá cũ |
|---|---|
| `bang-chung-cu-theo-dau-vao` | dư từ chiến dịch Mốc A |
| `doi-soat-ban-giao` | dư từ chiến dịch Mốc A |
| `nang-repo-setup-0-10-4` | dư từ chiến dịch Mốc A |
| `tep-chung-khong-chan-gop` | PR #56 đổi ca TCG-7 trong `tests/scripts/tcg-lenh-ho-so.test.mjs`, tệp nằm trong `paths` của hai eval của hồ sơ |
| `va-loi-dot-nen` | vòng gốc sửa tiếp `gate-card.js` và `tep-lenh.cjs` mà hồ sơ ấy đo (PR #59 đã gộp) |

`s4-scope-triage` KHÔNG còn trong danh sách: vòng gốc đã ghim lại nó trong chính vòng (commit `980a5318`, `verified_commit` = `831335bb`).
Phiên giữ đợt CHƯA đo lại bảng này trên `9a3a1ef8` — vòng đo.

Hồ sơ nào không ghim lại thì nêu tên và lý do trên thẻ. Không sửa tay hồ sơ đã ký ngoài đường ghim lại của kit.

## Phần «Kho tiêu thụ làm gì khi nhận» — điều mốc này phải nói rõ (luật 26/09)

- **Thẻ Cổng Bằng chứng đổi gì ở kho KHÔNG có sự cố nào:** hồ sơ đã ký giữ thẻ như cũ (nếp AC-9 của vòng vá, AC-10 của
  vòng gốc); hồ sơ đang trình ký có thêm khối nào, khi nào khối ấy vắng.
- **Hồ sơ đang GIỮA VÒNG lúc kho nâng kit:** số phép đạt trên thẻ đổi thế nào (issue #49: ô mang sang do báo cáo đời cũ
  ghi). Vòng gốc ĐÃ nhận #49 (tiêu chí AC-11): trên hồ sơ `nhap-excel` thật của Inventory thẻ
  đổi từ «20/24 · 4 CHƯA đạt» sang «24/24 đều đạt» (phiên giữ đợt đo trên `9a3a1ef8`); nêu số ấy và số nền 46/333.
- **Cổng trước-gộp:** PR chạm `paths` của hồ sơ đã ký thì hồ sơ ấy bị xét lại (vòng vá, tiêu chí về `pre-merge-check.sh`) — kho nào sẽ thấy đỏ ở chỗ
  trước đây xanh, và lối gỡ.
- **Máy tự định tuyến mục ngoài hợp đồng:** mục mức nặng không còn được máy tự ghi «Known limits» (tiêu chí AC-9 của vòng
  gốc) — kho bật `feature_loop.ngoai_n_tu_dinh_tuyen` sẽ thấy thêm câu hỏi ở Cổng Bằng chứng; nêu ước lượng tần suất từ
  lịch sử kho kit.
- **Lớp CI:** tệp nào của khối INIT-CI-COPY-LIST đổi; kho nhận phải chép lại hay không.

## Câu phải nêu ở Cổng Phạm vi (cùng một lượt)

- Bản phát hành GitHub cho thẻ mới (việc công khai) — một khuyến nghị và hệ quả từng lối.
- Thẻ gắn vào commit gộp của PR mốc hay commit cuối nhánh mốc — theo luật của kho, nêu lối đã chọn.
- Hạng của vòng và trần lượt gọi (dự kiến T2, trần 3; mốc phát hành đi làn V theo tiền lệ, mục tiêu ≤ 1 lượt ngoài chữ ký).
- Vòng kit `the-cong-pham-vi-noi-that-thu-tu` (nhánh `claude/the-cong-pham-vi-noi-that-thu-tu`, T2, Cổng Phạm vi duyệt 29/11
  15:11, chạy ngoài sổ đợt, sửa thẻ Cổng 1 trong `gate-card.js`) chưa gộp lúc trình thì nêu: mốc chờ nó hay cắt trước —
  một khuyến nghị và hệ quả từng lối. Lúc đo 29/11 16:02 nó chưa có PR.

## Ghi kèm, không làm

- Bộ sinh hàng sổ giới hạn so SỐ LƯỢNG chứ không so nội dung (hạt giống do vòng gốc soạn): hàng sổ của hồ sơ
  `va-loi-dot-nen` trên `main` lệch một hàng (không hàng cho mục Ngoài-1, hai hàng cho «VN-05 ngoai-diff»). Vòng mốc KHÔNG
  sửa sổ bằng tay; nêu giới hạn ấy ở Notes của hồ sơ mốc.
- Dòng token và phút máy của hồ sơ mốc có thể còn mang lỗi của `do-vong` (hạt giống ghi ở Mốc A): nêu cạnh con số.

## Giới hạn vòng gốc đã khai — mốc phải mang sang phần «Kho tiêu thụ làm gì khi nhận»

- Bảng «Điều kiện của PASS» có mặt thì thẻ không in bốn cờ rời C2/C3/C6/C7 (hạt giống
  `docs/plans/2026-11-29-hat-giong-bang-giau-co-c6-c7.md`, mục Ngoài-3 mức nặng của lượt chấm 3).
- Bảng ghi «không điều nào chưa đạt» trong khi mục ngoài hợp đồng mang sang nằm ở dòng xám «Đã khai».
- Bảng là «bước 1»: chỉ in, chưa đổi phán quyết (hạt giống `…-bang-dieu-kien-buoc-2-dao-mac-dinh.md`) — issue #43 vì thế ở lại.
- Hồ sơ có báo cáo đời cũ (không có dòng `bang-dieu-kien` trong sổ chạy) không có bảng; thẻ in bốn cờ cũ như trước.

## Xong là

PR mốc gộp vào `main` bằng commit gộp; CI trên chính commit gộp xanh ở ô `tests`; thẻ mới trỏ đúng commit theo luật;
`kiem-ban-cai.mjs --ref <thẻ>` đạt; bản phát hành GitHub theo lời chủ kho. Báo cáo cuối như mục «Xong là» của đề bài Mốc A,
thêm: issue nào của kho kit có chỗ sửa nằm trong thẻ này (để phiên giữ đợt đối chiếu với danh sách đóng của kế hoạch issue).

Báo cáo cuối thêm ba điều nữa: hồ sơ nào đã ghim lại, hồ sơ nào không và vì sao · năm dòng số của mốc theo luật (c) · số lượt
gọi chủ kho, tách trong thiết kế và ngoài thiết kế.

## Bổ sung lúc mở (29/11 17:35)

- Chiến dịch ghim lại: chạy lưới trước-gộp KHÔNG kèm `--slug` — vòng gốc đã hụt một lần gộp vì chạy lưới kèm `--slug` nên
  không thấy hồ sơ `s4-scope-triage` hoá cũ.
- Không gắn thẻ, không tạo bản phát hành GitHub, không gộp PR trước chữ ký Cổng Bằng chứng; sau chữ ký làm đúng ô «gộp» của lời ký.
- Không dùng từ khoá tự đóng issue trong PR; không đóng hay mở lại issue nào.
- Không sửa nhánh `chuyen-nha`, không sửa `migration/`, không đụng nhánh `claude/the-cong-pham-vi-noi-that-thu-tu`.
- Chờ CI dài bằng một truy vấn mỗi phút, không `gh run watch`. Node 24: `export PATH=/opt/homebrew/opt/node@24/bin:$PATH`.

## Lời mở phiên (dán vào phiên mới tại `~/dev/delivery-loop-main`, cây làm việc riêng cắt từ `main`)

> Chạy vòng phát hành «mốc gom» của kit. Trước mọi việc: `git fetch origin chuyen-nha main`, rồi đọc
> `git show origin/chuyen-nha:migration/de-bai-moc-gom-va-va-goc.md` và `git show origin/chuyen-nha:migration/de-bai-moc-a.md`,
> làm đúng theo tệp thứ nhất (ba mục luật, bẫy, ràng buộc của tệp thứ hai áp nguyên). Trả lời bằng tiếng Việt.
