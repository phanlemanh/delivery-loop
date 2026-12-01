# Hạt giống — ba chỗ hở của gói điều phối sau DP9

Gốc: `_acceptance/va-dieu-phoi-sau-dot-nen/review-findings.md` — tám mục ngoài hợp đồng chủ kho chọn «mở hợp đồng mới» ở Cổng
Bằng chứng 01/12/2026 (sổ `_acceptance/va-dieu-phoi-sau-dot-nen/decisions.jsonl`, dòng `stage: gate2`).
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô: mở vòng khi chủ kho gọi tên. Tám mục là ba lỗi, vì lượt chấm 1, 3, 4 và 5 soi lại cùng một lỗi. Hồ sơ
gộp ở PR #71 (`07ef2561`). Đường dẫn và số dòng dưới đây đọc trên nhánh chính ngay sau lần gộp đó.

## 1. `gop --ngoai-hang` gộp mà không qua bản uỷ quyền (Ngoài-1, 11, 23, 39 — nặng)

Người dùng gặp: giám sát gộp được một PR vào nhánh chính ở kho chưa uỷ quyền việc gộp. Lần gộp đó không có trong báo cáo đợt, cũng
không có ở khối «CHƯA duyệt» của thẻ, nên người ký không biết máy đã gộp gì. Gộp vào nhánh chính là việc khó đảo.

Chỗ: `plugins/dispatch/scripts/gop.mjs`, hàm `gopNgoaiHang` (dòng 374). Lối có sẵn `gopTheoQuyen` (dòng 329) làm đủ ba việc
mà ADR 0030 đòi: đọc `docUyQuyen` và kiểm nhãn `merge`, ghi `ghiDungQuyen` (có `duong_dao`) TRƯỚC khi gộp, đi qua đủ phép kiểm của
`xetGop`. `gopNgoaiHang` chỉ chép khung khoá của lối ấy nên thiếu cả ba. Nó còn gọi `xetGop` với `slug: null`, nên cửa proof đọc
`_acceptance/null/contract.md` và lần nào cũng qua.

Bản thiết kế DP9 chỉ khai lệnh này không đọc khoá `ngoai_hang_merge`. Không chỗ nào khai gỡ ràng buộc của ADR 0030.

Câu cần người quyết khi mở vòng: lối ngoài hàng có phải đi qua bản uỷ quyền như `gopTheoQuyen` không, hay chỉ cần ghi
`dung-quyen`? Bỏ hẳn cờ cũng là một lối ra.

## 2. Ô Cổng Đáng đã quyết không tới worktree của dãy ở luồng thật (Ngoài-2, 44 — nặng)

Người dùng gặp: mở đợt bằng `/dispatch:open` rồi quyết `build`, mà thợ vẫn không thấy ô ở S0. Đó đúng là cơn đau #4-1 mà
DP9 định chữa.

Chỗ: `plugins/dispatch/scripts/hang.mjs`, `O_DA_QUYET` (dòng 242) và `chepODaQuyet`. Bộ đọc này đòi ô mang `stage: decided`. Bước
1 của `plugins/dispatch/commands/open.md` mở ô `stage: discovery`, còn bước 4 chỉ ghi `decision: build`, `decided_by` và `decided_at`,
không đổi `stage`. Nếu đúng vậy thì ở luồng thật ô không được chép. Bộ đọc này cũng là bộ đọc quyết định thứ hai, lệch với
bộ đọc một-nguồn `trangThaiQuyet`/`truongFm` của chính gói.

Ca VD-6 (`tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`) xanh vì nó viết tay sẵn `stage: decided` vào ô. Ô không sinh từ bộ
ghi thật (`lo-trinh.mjs --mo-o` rồi bước 4 của `open.md`), tức hình dạng 2 của luật «thước gắn vào vật được giao».

Chưa đo lại: phát hiện này đến từ đọc mã của lượt chấm 5. Bước đầu của vòng là chạy luồng thật một lần (mở ô, quyết `build`,
`ghi-danh` từ worktree mới) xem ô có tới không. Đường đúng tầng: bộ ghi và bộ đọc rút từ một nguồn, cùng một ca khứ hồi đi qua
bộ ghi thật.

## 3. Phiên chết ở cổng thì dãy không ghi danh lại được (Ngoài-16, 26)

Người dùng gặp: phiên thợ chết trong lúc hồ sơ đang ở `draft` hay `verified`. Giám sát mở chip mới theo lời nhắc, nhưng `ghi-danh`
từ chối với lời báo «còn phiên», dù phiên cũ đã chết. Dãy kẹt cho tới khi người gỡ tay worktree cũ.

Chỗ: `plugins/dispatch/scripts/tiep-tuc.mjs`, `TRANG_THAI_CHO_NGUOI` (dòng 91) và nhánh `cho-nguoi` (dòng 134). DP9 thêm nhánh
này cho #4-4. `ghiDanhWorktree` trong `hang.mjs` từ chối khi hành động của dãy nằm trong `HANH_DONG_CON_PHIEN`, nên lối gỡ mà
`ly_do` chỉ ra lại bị chính nó chặn.

Cùng vùng có một giới hạn đã ghi Known limits ở hồ sơ (Ngoài-4 và các mục cùng tiêu đề): hồ sơ T1 giữ `draft` suốt vòng, nên
dãy T1 có phiên chết cũng kẹt ở «chờ người». Vòng sửa mục này nên quét luôn trục `risk_tier`.

## Ngưỡng mở vòng

- Mục 1: mở trước lần đầu một đợt bật tự gộp mà dùng `gop --ngoai-hang`. Đếm số lần dùng bằng các dòng `ngoai_hang: true`
  trong `su-kien.jsonl` của các đợt.
- Mục 2: mở ngay khi đo lại xác nhận ô không tới. Nếu ô tới thì đóng mục này bằng một dòng ghi kết quả đo.
- Mục 3: mở khi giám sát phải gỡ tay worktree lần đầu vì `ghi-danh` từ chối. Đếm bằng dòng sổ lách tay ở `BAO-CAO.md` của đợt.
