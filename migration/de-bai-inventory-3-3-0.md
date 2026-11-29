# Đề bài — Inventory nâng kit từ `v3.1.1` lên `v3.3.0`

> Viết 29/11/2026 22:05 ở phiên giữ đợt, theo lời chủ kho: «Mở phiên mới cài đặt 3.3.0 nâng cấp cho repo inventory».
> Thay cho `de-bai-inventory-moc-a.md` (đề bài lên `v3.2.0`, đã giữ lại từ sáng 29/11). Lời mở phiên không phải lời duyệt
> cổng nào.

## 0. Trạng thái lúc mở (phiên giữ đợt đọc trực tiếp, 22:03)

- **Thẻ `v3.3.0` CHƯA có.** PR mốc #60 của kho kit gộp 21:27 tại `c3db0a5c`; `gate` xanh, `tests` trên commit gộp đang
  chạy (thường 53–62 phút). Vòng mốc gắn thẻ sau khi `tests` xanh.
- Inventory: `origin/main` `7e620f0b`, `KIT_TAG: v3.1.1` ở `.github/workflows/ci.yml` dòng 172. Kho chưa từng nhận
  `v3.2.0`.
- PR đang mở ở Inventory có liên quan: #147 (vòng sản phẩm `khung-luoi-va-ngan-chi-tiet-2`), #139 (eval nặng đọc CI,
  `paths` cho hồ sơ đã ký), #141 (giữ quyền máy sửa tệp CI). Không đụng ba PR ấy.

Vì thẻ chưa có, vòng đi hai nấc:

1. **Làm ngay:** S0 và S1 — đọc ghi chú phát hành trên `main` của kho kit, đo lại bảng khoá, soạn hợp đồng và thẻ Cổng
   Phạm vi.
2. **Chờ thẻ:** mọi bước đổi ghim, cài gói và chép lớp CI chỉ chạy khi `git ls-remote --tags
   https://github.com/phanlemanh/delivery-loop v3.3.0` trả về thẻ. Chưa có thì dừng sau Cổng Phạm vi và nói rõ đang chờ
   gì; không ghim vào một commit hay một nhánh thay cho thẻ.

## 1. Bối cảnh

- Kit `phanlemanh/delivery-loop`. Mốc 3.3.0 gom vòng vá `va-loi-dot-nen` (#56) và vòng gốc `xanh-phai-duoc-chung` (#59).
  Ghi chú phát hành: mục 3.3.0 và mục 3.2.0 của `CHANGELOG.md` trên `main` kho kit (`c3db0a5c`); khi thẻ có thì đọc lại ở
  thẻ. **Đọc trọn phần «Kho tiêu thụ làm gì khi nhận» của CẢ HAI mục** — kho nhảy qua 3.2.0 nên làm phần của cả hai.
- Kho này là kho chờ nhận của mốc: hồ sơ `nhap-excel` dính cùng lúc issue #48 và #49 của kho kit, cả hai sửa ở 3.3.0.
- Lần nâng trước (3.1.0 → 3.1.1): hồ sơ `_acceptance/nang-kit-3-1-1/` của kho.

## 2. Việc

1. Đổi ghim kit từ `v3.1.1` sang `v3.3.0` ở mọi chỗ trên `origin/main` (quét lại, số dòng có thể đã trôi: lần đo 28/11 là
   `.claude/settings.json` dòng 103 và `.github/workflows/ci.yml` dòng 172).
2. **Chép lại lớp CI: ba tệp** — `lib/evidence-core.cjs`, `lib/out-of-contract.cjs`, `lib/workspace-record.cjs` (khối
   INIT-CI-COPY-LIST của kit; 36 tệp còn lại không đổi từ `v3.2.0`, và mốc 3.2.0 không đổi tệp nào của khối). Sau khi chép,
   so từng tệp với bản ở thẻ `v3.3.0`.
3. Cài sáu gói theo ĐÚNG thẻ `v3.3.0` rồi chạy kiểm bản cài: `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may
   --ref v3.3.0 --root <bản clone kit đã git fetch --tags>`, ra `TỔNG KẾT: ĐẠT`; mở phiên MỚI sau khi cài. Bước cài ở mức
   máy do chủ kho chạy (xem Ràng buộc).
4. Trình ở Cổng Phạm vi của chính vòng này (cổng đã có, không thêm lượt gọi): bốn đổi hành vi ở mục 3, hồ sơ đang giữa
   vòng ở mục 4, và bảng khoá ở mục 5.
5. Hạng và đường đi do luật của chính kho Inventory quyết ở S0 — không theo đề bài này.

## 3. Bốn đổi hành vi mặc định không qua khoá

Từ 3.2.0:

1. Kho cài gói `dispatch`: lệnh nối lại đợt trên tài khoản quá ngưỡng báo trước trả kế hoạch rỗng và dừng; trước đây vẫn
   trả kế hoạch mở chip.
2. `pr-san-sang` bỏ qua tệp T1 (theo `risk_tiers.t1_skip_globs` của kho) khi xét vật đổi sau lượt chấm.

Từ 3.3.0:

3. **Lưới trước-gộp xét lại hồ sơ đã ký khi PR chạm `paths` của nó.** PR vừa sửa tệp trong thư mục một hồ sơ đã ký vừa
   đổi tệp mà `paths` của chính hồ sơ ấy trỏ tới thì hồ sơ bị xét bằng chứng cũ và có thể chặn gộp; trước đây chỗ ấy xanh.
   Kit đo trên lịch sử từ 01/11: Inventory 0 lần trên 117 lần gộp. PR #139 của kho đang thêm `paths` cho hồ sơ đã ký — nêu
   hai việc này gặp nhau thế nào.
4. **Máy không còn tự ghi mục ngoài hợp đồng mức nặng.** Kho này bật `feature_loop.ngoai_n_tu_dinh_tuyen` từ 10/11, nên
   chịu đổi này: mục mức nặng về «Cần anh quyết» trên thẻ Cổng Bằng chứng. Ước lượng của kit từ lịch sử kho kit: khoảng một
   phần tư hồ sơ T2 xanh có thêm ít nhất một câu. Đo lại trên hồ sơ của Inventory nếu đo được; không đo được thì nói thẳng.

## 4. Hồ sơ đang giữa vòng lúc nâng

- Liệt kê mọi hồ sơ của kho ở trạng thái `implemented` hoặc `verified`, và mọi vòng đang mở (PR #147 là một).
- Với từng hồ sơ: thẻ Cổng Bằng chứng đổi gì sau khi nâng. Ca đã đo ở kho kit: `nhap-excel` đổi từ «20/24 · 4 CHƯA đạt»
  sang «24/24 đều đạt» (ô PASS mang sang nay được đếm). Dựng lại thẻ bằng bản 3.3.0 và so, đừng chép số này.
- Luật của kit: không đổi engine dưới chân một vòng đang chạy. Nêu ở Cổng Phạm vi vòng nào đang chạy và lối đi cho nó:
  gộp trước khi nâng, hay chấp nhận lượt chấm kế chạy trên bản mới.
- Đợt điều phối `nen` (`docs/plan/dot-nen`): còn chạy hay đã đóng; nếu còn, lõi đợt đang ở bản nào.
- **Không ghim lại hàng loạt.** Hồ sơ đã ký hoá cũ vì lần nâng là trạng thái chấp nhận được; chỉ ghim lại hồ sơ mà PR nâng
  kit tự chặn chính nó.

## 5. Bảng khoá — đo lại rồi trình

Nguồn: bảng chín khoá ở `migration/de-bai-inventory-moc-a.md` (đo 28/11 trên `2df6f190`). Mốc 3.3.0 không thêm khoá cấu
hình nào. Vòng đo lại trên `origin/main` hôm nay; số nào lệch thì theo số mới.

- **Đã bật, không hỏi lại** (lần đo 28/11): `feature_loop.ngoai_n_tu_dinh_tuyen`, `feature_loop.gop_theo_loi_ky`,
  `feature_loop.do_san_tren_nen`, `risk_tiers.stale_scope: paths`.
- **Chưa bật, nêu ở Cổng Phạm vi kèm một khuyến nghị và hệ quả từng lối:** `feature_loop.repin_parallel_suites` (bản tổng
  kết đợt `nen` ghi «còn tắt có chủ ý» — hỏi lý do còn đứng không) · `lo_trinh.chan` · `ban_do.ngoai_git` · bản uỷ quyền
  `governance/delegation.yaml` · ô `tu_merge` của thẻ mở đợt.
- Chủ kho quyết từng dòng; máy ghi cả câu trả lời «không» kèm lý do vào sổ quyết định của hồ sơ. Đây là số gốc cho hàng
  V2a (sổ khoá) của kho kit: «thấy bảng thì kho có bật không».

## 6. Ràng buộc

- Làm trong cây làm việc riêng cắt từ `origin/main` mới nhất của Inventory. Không đụng các cây làm việc cũ dưới
  `.claude/worktrees/` của kho, không đụng PR đang mở của kho.
- `main` chỉ đổi qua PR, gộp bằng commit gộp; chỉ gộp khi chủ kho bảo ở chính phiên ấy. Không bật tự gộp của GitHub.
- Không cài hay đổi plugin ở mức máy, không sửa `~/.claude/settings.json` hay tệp cấu hình shell, không đọc hay in
  `~/.zshrc` và `.env*`. Bước nào cần cài gói theo thẻ trên máy thì in lệnh cho chủ kho, không tự chạy.
- Không viết `governance/delegation.yaml` khi chủ kho chưa nói ở chính phiên ấy.
- Không sửa kho kit. Thấy lỗi của kit thì ghi lại cho phiên giữ đợt, không mở issue hay bình luận khi chủ kho chưa bảo.
- Công cụ của kit chạy dưới Node 24: `export PATH=/opt/homebrew/opt/node@24/bin:$PATH`.
- Chờ CI dài: mỗi phút hỏi một lần; không dùng `gh run watch`.
- Lời duyệt cổng do chủ kho gõ ở chính phiên ấy.

## 7. Xong là

PR gộp vào `main` của Inventory bằng commit gộp, commit ấy kéo kit ở `v3.3.0`, ba tệp lớp CI khớp bản ở thẻ, và CI trên
chính commit gộp xanh. Báo lại: số PR, commit gộp, kết quả CI, số lượt gọi người, thẻ của hồ sơ giữa vòng trước và sau,
và từng dòng của bảng khoá chủ kho trả lời gì.

## 8. Lời mở phiên (dán ở ứng dụng máy bàn, thư mục `~/dev/onehub-inventory`)

```text
Vòng nâng kit của kho này từ v3.1.1 lên v3.3.0. Đọc đề bài: git -C ~/dev/delivery-loop fetch origin && git -C ~/dev/delivery-loop show origin/chuyen-nha:migration/de-bai-inventory-3-3-0.md (đọc trọn; mục 0 nói thẻ v3.3.0 có thể chưa có và cách đi hai nấc). Chạy vòng bằng feature-loop của kho theo luật của chính kho này. Làm S0 và S1 ngay; mọi bước đổi ghim, cài gói và chép lớp CI chỉ chạy khi thẻ v3.3.0 đã có trên kho kit. Lời duyệt cổng tôi gõ ở phiên này.
```
