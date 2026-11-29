# Hạt giống — gói phản hồi 2.37.0 từ onehub-invest (13/11): mục nào đã có sổ, mục nào đã đổi trong mã, mục nào chưa đối chiếu

Gốc: onehub-invest/_acceptance/s10-bang-hang-vao-danh-ba/ — lượt chấm vòng 2 (workflow `wf_7a3c06bd-9dc`) ra BLOCKED dù 5/5
eval xanh, vì tác tử chạy suite khai `cannotRun` khi suite bị đẩy nền ở giây 601 (mục 1 dưới đây).
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.
**Issue gốc:** phanlemanh/delivery-loop#6 (giám sát đợt `dot0-cam-mau` của onehub-invest, gom 11–13/11; `dieu-phoi` 2.37.0,
lõi đợt 2.36.0, `feature-loop`/`acceptance-gate` 2.37.0).
**Cùng họ:** `2026-10-26-hat-giong-muoi-loi-kit-tu-dot-cam-mau-onehub-invest.md` (đợt trước của cùng kho, 23–26/10 — mười
mục ấy KHÁC tám mục ở đây).

**Trạng thái:** hạt giống (SỔ, chưa là ô). Ghi 29/11/2026 từ phiên đánh giá 22 issue tồn đọng. Gói tám mục không phải một
việc: mỗi mục mở riêng khi tới ngưỡng của nó. Tệp này không mở vòng nào.

## Giới hạn của tệp này — đọc trước

**Kho gửi không có bản sao trên máy ghi tệp.** Mọi số dưới đây là số của issue; không mục nào được tái hiện ở kho gửi. Phần
«trên `ce86ecd7`» chỉ đối chiếu MÃ KIT. Ba mục (5, 6, 8) và một phần mục 7 cần dữ liệu đợt của kho gửi mới nói được còn hay
hết — ghi rõ ở từng mục là «CHƯA đối chiếu được».

## Tám mục, xếp theo trạng thái

| # | Mục (số của issue) | Trên `ce86ecd7` | Sổ |
|---|---|---|---|
| 1 | Tác tử chấm khai `cannotRun` khi suite bị đẩy nền ở giây 601, không chờ dấu thoát — mất trọn một vòng chấm (lượt A BLOCKED, lượt B cùng tình huống PASS) | **còn** [đọc mã]: đường máy giữ chỉ có cho eval khai `long_running` (`acceptance-verify.js`); suite vẫn trông vào lời dặn tác tử | **đã có hạt giống** `2026-11-01-hat-giong-lenh-suite-chay-nen-may-giu.md` |
| 2 | Suite trong `feature_loop.suite_keys` không khai được `long_running` | **còn** [đọc mã] — cùng chỗ với mục 1 | **đã có hạt giống** (cùng tệp 01/11) |
| 3 | `ghi-danh` viết lại `worktree` của MỌI đơn của dãy trong `xin/`; hook `chan-s4` chặn đơn của hàng kia | **còn, đã thêm một chốt** [đọc mã]: `ghiDanhWorktree` (`plugins/dispatch/scripts/hang.mjs`) vẫn ghi `worktree` mới vào mọi đơn `xin/<dãy>-*.json`; nay từ chối khi dãy còn phiên ở worktree cũ | chưa có sổ riêng — ứng viên của gói vá điều phối (cùng tệp với #4, #9, #53) |
| 4 | `gia-han` thiếu `tai_nguyen`/`uoc_phut` bị bỏ im lặng; khoá hết hạn giữa lượt chấm | **đã đổi một phần** [đọc mã]: `chonTaiNguyen` (`phat-lich.mjs`) mặc định theo khoá dãy đang giữ — đúng đề xuất thứ hai của issue; khi không suy được thì sự kiện `gia-han-khong-ap` mang `ly_do` và `can_phan: true` (tới giám sát). Chưa thấy lời báo thẳng về dãy lúc gửi yêu cầu | chưa có sổ riêng |
| 5 | Đơn `duong-nen` được cấp khi dãy khác đang giữ `s4`; hai thứ chạy chồng làm hỏng lượt chấm | **CHƯA đối chiếu được** — cần nhật ký khoá của đợt kho gửi; mã chỉ cho thấy ba tài nguyên `s4`, `duong-nen`, `merge` khoá riêng nhau | chưa có sổ |
| 6 | Tệp dùng chung nằm trong `paths` của eval làm stale chéo giữa hồ sơ đã ký (3 lần trong 2 ngày, `scripts/ci-bo-qua.json`) | **CHƯA đối chiếu được** trên dữ liệu kho gửi; cùng lớp «vùng khai tay» với mục 5 của `2026-10-20-hat-giong-nam-loi-kit-tu-dot-lo-trinh-tin-hieu.md` | gần nhất: hạt giống 20/10 mục 5 |
| 7 | `xem` vẫn đếm «chờ người» sau khi yêu cầu `can-nguoi` đã được trả lời | **CHƯA đối chiếu hết**: chưa dựng thư mục đợt để chạy `xem`; issue #4 mục 4 (dấu `cho-nguoi`) cùng họ | ứng viên của gói vá điều phối |
| 8 | Đề nghị lệnh «sẵn sàng chấm» chạy trước khi sinh `s4-args` — 7 vòng chấm hỏng vì bàn đo trong 2 ngày | **CHƯA đối chiếu được** số 7 vòng; là CỘNG (lệnh mới), cần chủ kho phê (ADR 0018) | chưa có sổ |

Chưa mục nào được cắt thành hàng lộ trình. Hai mục có sổ (1, 2) đi theo ngưỡng của hạt giống 01/11.

## Ngưỡng mở thành hàng lộ trình

- **Mục 3, 4, 7** (điều phối): vào gói vá điều phối khi chủ kho gọi tên gói ấy (kế hoạch xử lý issue tồn đọng 29/11 xếp gói
  sau Mốc B); trước đó mở riêng chỉ khi một đợt ở kho khác onehub-invest vấp lại đúng mục ấy (đếm bằng sự kiện
  `ghi-danh` có `doi_don` dẫn tới hook `chan-s4` chặn · `gia-han-khong-ap` mà dãy không được báo · dòng `cho-nguoi` còn sau
  `tra-loi`).
- **Mục 5, 6, 8**: trước hết phải đối chiếu được — ngưỡng là **có một bản sao kho gửi hoặc nhật ký đợt của nó** trên máy
  ghi; khi đối chiếu xong mà mục còn, nó thành hạt giống riêng với số của chính lần đối chiếu. Mục 8 thêm điều kiện chủ kho
  phê CỘNG.

**Người hưởng:** phiên giám sát và thợ của mọi đợt Điều phối – Thợ (mục 3, 4, 5, 7) · người chấm (mục 1, 2, 8: vòng chấm không
mất vì bàn đo) · mọi kho bật `stale_scope: paths` có tệp dùng chung (mục 6).
