# Hạt giống — máy chấm phụ cho đợt (khe nặng thứ hai qua SSH)

Gốc: `_acceptance/ky-den-gop/` — hồ sơ đặt chủ máy cho quãng ký → gộp; lượt ghim lại sau chữ ký là phần lớn nhất của
quãng ấy ở đợt `dieu-phoi-studio` của onehub-inventory (06–08/12/2026).
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô. Chủ kho thêm một Mac mini (12 nhân, 16 GB, bật 24/7, nối Mac Studio bằng cáp Thunderbolt,
`ssh mini`) và giao việc dời lượt nặng còn lại sang nó. Bản làm đi kèm tệp này trong cùng PR, chờ chủ kho duyệt (CỘNG:
một khoá cấu hình mới, một khe khoá mới và một script mới).

## 1. Số đo

- Chẩn đoán S4 của đợt studio: lượt ghim lại sau khi nhánh chính dời chiếm 46 % số phút chạy lại (922′ / 2 000′). PR
  #105 (chỉ ghim khi đứng đầu hàng gộp) và #106 (ghim theo phần đổi) bớt SỐ lượt và độ dài mỗi lượt; phần còn lại vẫn
  giữ khoá `s4` của máy chính, nên lượt chấm của dãy khác đứng chờ.
- Chấm trọn một lượt S4 của hàng `them-can` trên mini: 1 458 s, Mac Studio 1 632,8 s, xanh cả hai. Mini chạy được lượt
  nặng ngang máy chính.

## 2. Hình dạng

- Khoá `may_phu` trong `dieu-phoi.config.json` của gói đợt: `{ten, ssh, kho, thu_muc_worktree?, lenh_chuan_bi?,
  chet_phut?}`. Vắng = tắt, mọi hành vi như cũ (ca MP-2, MP-7, MP-9 giữ đối chứng).
- Bộ phát lịch có thêm khe `phu` (khoá `khoa/phu` của đợt + khoá máy `~/.claude/dieu-phoi/may/phu-<tên>`, cùng luật
  mkdir với khoá `s4` cấp máy). Đơn `ghim-lai` và `duong-nen` vào khe phụ TRƯỚC; khe phụ bận hay chết thì về khe chính
  ngay. `merge` và `s4` ở máy chính. Khe phụ không tốn máy chính nên giảm tải và phép vừa bộ nhớ không chặn nó.
- Lệnh bọc `may-phu.mjs`: đẩy đúng commit (cộng tệp chưa commit) sang máy phụ, chạy ở một worktree của máy phụ dưới
  `thu_muc_worktree`, kéo nhánh kết quả về và áp phần `_acceptance/` + tạo phẩm `.acceptance-runs/<slug>/`. Máy phụ
  không cần `gh` hay keychain; mọi lần đẩy lên GitHub vẫn do máy chính.
- Máy phụ không tới / đẩy hỏng / thiếu bản kit / chuẩn bị hỏng → máy phụ bị đánh dấu chết `chet_phut` phút (mặc định
  15), khe phụ nhả, đơn xếp lại giữ giờ xin với `khong_phu`, lệnh bọc chờ khoá chính rồi chạy ở máy chính. Sự kiện
  `may-phu-hong`, dòng sổ đo `ha_tang: true`.
- Sổ đo máy (`do-lan.jsonl`) mang `may` + `khe` cho mọi lượt nặng của đợt có máy phụ, cộng `chang` (đẩy · chạy · kéo về,
  giây) cho lượt máy phụ. Lượt máy phụ không vào hiệu chuẩn bộ nhớ của máy chính.

## 3. Đã gạt

- **Mở một phiên Claude trên kết nối SSH cho mỗi lượt.** Ứng dụng chỉ mở phiên ở lượt người gõ (đã vấp 28–29/11), nên
  mỗi lượt ghim thành một lượt gọi người — ngược mục tiêu ≤3 lượt/vòng. Ghim lại và đường nền là script máy, không cần mô
  hình, nên `ssh` trần đủ. Tên `ten` giữ tên kết nối trong app («Mini M6») để người đọc sổ nhận ra máy.
- **Phần chạy-máy của S4 trên máy phụ.** Chưa làm trong PR này: lượt chấm là một Workflow nhiều tác tử chạy trong phiên
  Claude, cần phiên ở máy phụ (lại là lượt gọi người) và tách được phần `ui-check` ra khỏi lượt. Ngưỡng mở: sổ đo cho
  thấy khe `s4` của máy chính vẫn là nút thắt sau khi ghim lại và đường nền đã sang máy phụ (đọc `do-lan.jsonl` theo
  `khe` một đợt).

## 4. Giới hạn đã khai

- Lượt ghim đo trên máy phụ: môi trường máy phụ (Node, Python, Docker, Chromium) phải tương đương máy chính. Kit kiểm
  bản kit (đường plugin phải có trên máy phụ) nhưng không kiểm phiên bản công cụ của kho — đó là việc của
  `lenh_chuan_bi` của kho.
- Worktree của máy phụ là MỘT thư mục mỗi kho, đặt lại về commit mỗi lượt; tệp git bỏ qua (`node_modules`, `.venv`)
  được giữ giữa các lượt để `lenh_chuan_bi` nhanh. `.next` cũ được `ve-sinh-ghim.mjs` dọn như ở máy chính.
- Đường dẫn tuyệt đối ngoài gói đã cài và ngoài worktree không dịch được → lượt chạy ở máy chính (không đánh dấu máy
  phụ chết).
