# Hạt giống — chiều đỏ của bài đo trong hồ sơ đã ký chết âm thầm khi kho đổi cấu trúc

Gốc: onehub-inventory/_acceptance/don-no-bo-kiem/ — phép E6 (`evals.yaml`), đỏ ở làn ghim `repin-20261128T091000Z` ngày
28/11/2026 vì bản phá thử ghi vào `wiki/log.md`, tệp kho bỏ theo dõi git từ 18/11 (`.gitignore` dòng 8, commit `fd53ac96`).
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.
**Issue gốc:** phanlemanh/delivery-loop#55.
**Cùng họ:** `2026-11-28-hat-giong-eval-vung-vat-chan-ghim-lai.md` (tiêu chí của một hồ sơ chặn chiến dịch ghim lại) ·
K1 của `2026-10-20-hat-giong-nam-loi-kit-tu-dot-lo-trinh-tin-hieu.md` mục 5 (tệp dời chỗ làm `paths` vô hiệu âm thầm —
khác cơ chế: ở đó hỏng là bộ lọc, ở đây hỏng là chiều đỏ của chính bài).

**Trạng thái:** hạt giống (SỔ, chưa là ô). Ghi 29/11/2026 từ phiên đánh giá 22 issue tồn đọng. Tệp này không mở vòng nào.

## Chỗ đau

Một bài đo của hồ sơ **đã ký** vẫn chạy, nhưng chiều đỏ của nó không còn xảy ra được nữa, vì kho đổi cấu trúc dưới chân
nó. Không gì báo cho tới khi một làn ghim tình cờ chạm hồ sơ ấy. Đây là đúng lớp «assertion âm-tính-một-mình» của CLAUDE.md,
ở tầng mới: hồ sơ đã ký, sau chữ ký, trên vật của kho tiêu thụ.

Số của issue (onehub-inventory, đợt `nen`, 28/11; phiên ghi không đo lại):
- Phép E6 của `don-no-bo-kiem`: bản phá thử chèn liên kết cũ vào `wiki/log.md` rồi đòi bài báo «liên kết cũ». Từ 18/11
  tệp ấy là tệp vẽ ra, git bỏ theo dõi — bản phá không bao giờ được đọc, bài tự báo hỏng.
- Lộ ra ở làn ghim 23 hồ sơ ngày 28/11: **22/23 ghim được**; `don-no-bo-kiem` đỏ cả ở lần chạy lại (khoảng 2,8 phút).
  Hồ sơ không thuộc hàng đang ghim — một PR không liên quan bị chặn ở cổng trước-gộp.
- Giá phải trả: sửa bài, ghi dòng sửa-sau-ký, ghim riêng — sau chữ ký, trước gộp (đoạn *ký→gộp* của thước kit).

Nguồn: `onehub-inventory/.acceptance-runs/dieu-phoi-nen/tong-ket-cho-kit-2026-11-28.md` mục 12 · trang đo
`do-hang-11-van-de-o-dau-2026-11-28.html` mục 5 của cùng thư mục.

## Điều đã biết trên `ce86ecd7`

- **Kit không có cơ chế nào chạy lại chiều đỏ của bài đã ký giữa hai mốc** [đọc mã]. Theo luật «re-pin theo release», hồ
  sơ đã ký chỉ được chạm lại ở làn ghim — và chính làn ghim 28/11 đã bắt ca này. Tức cơ chế hiện có bắt được, nhưng muộn
  và ở chỗ đắt (chặn PR của người khác).
- **Vật hỏng là bài của kho**, không phải mã kit: bài dựa vào một tệp mà kho đã bỏ khỏi git. Đọc từ ref cục bộ
  `origin/main` của Inventory (`b590fea9`, không fetch): `.gitignore` dòng 8 là `wiki/log.md`, đổi lần cuối ở `fd53ac96`
  (18/11); E6 vẫn khai chiều đỏ trên `wiki/log.md` [đã chạy: `git show`, chỉ đọc].
- Vòng gốc `xanh-phai-duoc-chung` ghi rõ việc này ngoài phạm vi; chưa vòng nào nhận.

## Thứ tự nghiệm (luật 26/09 «sửa kit vì sự cố của MỘT kho phải cân trên MỌI kho»)

1. **Vật của kho tự lo** — Inventory sửa E6 để bản phá ghi vào nguồn mảnh mà `make derived` đọc, không vào tệp vẽ ra. Kho
   không có sự cố không mất gì.
2. **Bộ đọc khoan dung + cờ vàng** — ứng viên chưa kiểm: khi lưới trước-gộp đỏ một hồ sơ KHÔNG nằm trong diff của PR, thẻ
   nói «hồ sơ ngoài PR này đỏ — có thể vật dưới bài đã đổi» thay vì chỉ đỏ.
3. Mọi thứ đổi mặc định (ví dụ chạy chiều đỏ của bài đã ký định kỳ) đi sau hai bậc trên, và là CỘNG cần chủ kho phê.

## Ngưỡng mở thành hàng lộ trình

Ca thứ hai ở **kho thứ hai**: một hồ sơ đã ký ở kho khác Inventory bị lưới trước-gộp hoặc làn ghim đỏ vì chiều đỏ của bài
không còn xảy ra được (vật dưới bài đổi, bài không đổi). Đếm bằng dòng `kind: repin` đỏ hoặc dòng sửa-sau-ký của hồ sơ không
thuộc hàng đang chạy. Chưa tới ngưỡng thì Inventory tự sửa bài theo bậc 1; kit không mở vòng.

**Người hưởng:** người ký và phiên gộp ở mọi kho có hồ sơ đã ký phụ thuộc cấu trúc kho (đoạn *ký→gộp*); nguyên tố 2 —
bằng chứng không tự dối.
