# Hạt giống — dừng lượt nặng là dừng cả cây, rồi hạ lane DB

Gốc: `_acceptance/ky-den-gop/` — hồ sơ đặt chủ máy cho quãng ký → gộp; lượt ghim lại và lượt chạy DB trên máy phụ là
phần của quãng ấy mà giám sát đợt phải chạy tay ngày 09/12/2026 (sau #108).
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô. Bản làm đi kèm tệp này trong cùng PR, chờ chủ kho duyệt (CỘNG: một khoá cấu hình mới `lan_db`,
một cờ mới `--db` trên hai lệnh bọc và một script mới `dung-cay.mjs`).

## 1. Số đo (chạy tay trên Mac mini, 09/12)

- Ghim lại axe-cho-dung-yen, #235, tin-rao-giu-gia-tri-rieng; IA-3 `make ci-db`; lặp 15 lượt một ca chập chờn.
- `ci-db.sh` và worker vitest không thoát khi nhận TERM. Dừng lượt chỉ giết tiến trình con trực tiếp; worker sống tiếp
  giữ lane Postgres, giám sát phải KILL cả cây bằng tay.
- Một bước dùng lại lane c2 mà bước trước đã hạ.

## 2. Hình dạng

- `dung-cay.mjs`: TERM cả cây (quét suốt lượt, giữ worker mồ côi) → ân hạn `AN_HAN_MS` 10″ → KILL → quét lại 2″, báo pid
  còn sống. Dùng chung ở `giu-nhip`, `ve-sinh-ghim`, `may-phu` và trên máy phụ qua ssh.
- Lượt bị dừng khi: lệnh bọc nhận TERM/INT/HUP · bộ phát lịch thu hồi khoá của phiên giữa lượt · kết nối ssh tới máy phụ
  đóng (stdin của `dung-cay` trên máy phụ là chính kết nối ấy).
- `lan_db {len, xuong}` + `--db <lane>:<cổng>`: mỗi lượt tự dựng lane nó dùng và hạ lane khi xong hay bị dừng, ở máy
  chạy lượt. Vắng = tắt.

## 3. Đã gạt

- **Nhóm tiến trình riêng (`detached`) rồi giết cả nhóm.** Tách nhóm làm lệnh dừng của trình chạy bên ngoài (dừng tác vụ
  nền của phiên) không còn với tới lệnh nặng khi chính lệnh bọc bị KILL. Quét cây theo cha–con giữ nguyên nhóm và vẫn bắt
  được worker mồ côi.
- **Hạ lane chỉ khi dừng, giữ lane khi xong.** Bài học thứ hai là đừng tin lane của bước trước; lượt sở hữu lane suốt
  vòng đời của nó thì không còn trạng thái lane nào truyền giữa các bước.

## 4. Giới hạn đã khai

- Lệnh bọc ngoài bị KILL (không bắt được) thì không dừng được cây; trên máy phụ cây vẫn dừng khi đầu kia thấy kết nối
  đóng, và lượt kế trên máy phụ dừng lượt cũ còn sống trước khi chạy.
- ssh 255 giữa lượt: máy chính không xác minh được cây trên máy phụ đã dừng — sự kiện `may-phu-hong` ghi `cay_tu_xa`.
- Tiến trình tự tách khỏi cây (daemon, container Docker) không phải tiến trình của cây: lane do lệnh `xuong` hạ.
