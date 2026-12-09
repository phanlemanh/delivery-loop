# Hạt giống — máy chấm phụ: năm chỗ lệch khi máy phụ hỏng và khi kết quả về máy chính

Gốc: `_acceptance/lenh-gop-di-tron-duong/` — các mục Ngoài-1, Ngoài-5, Ngoài-6, Ngoài-7, Ngoài-9 ở Cổng Bằng chứng của
hồ sơ (`review-findings.md`, lượt chấm 3); chủ kho chọn «mở hợp đồng mới» cho cả năm ở các dòng sổ
`d-20261209T002816Z-30`, `-34`, `-35`, `-36`, `-38`.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô: mở vòng khi chủ kho gọi tên. Phiên giám sát của đợt `va-dieu-phoi-0712` ghi tệp này theo việc
phụ D1-5 của đợt, sau khi PR #107 gộp.

## 1. Vì sao năm mục này nằm ở Cổng Bằng chứng của một hồ sơ khác

Máy chấm phụ (`plugins/dispatch/scripts/may-phu.mjs`, hạt giống gốc `2026-12-08-hat-giong-may-cham-phu.md`) vào nhánh
chính bằng một PR ngoài đợt trong lúc hồ sơ `lenh-gop-di-tron-duong` đang chờ khoá chấm. Dãy gộp nhánh chính vào nhánh
làm việc trước lượt chấm 3, nên khối tìm-lỗi của lượt ấy soi luôn phần mã mới. Cả năm mục **nằm ngoài phạm vi đã duyệt**
của hồ sơ gốc và **chưa qua bác bỏ đối kháng** — bản phát hiện ghi rõ điều đó. Phiên giám sát đã đọc lại từng mục trên mã
ở nhánh chính (commit `a21f4ca64`); **chưa mục nào được tái hiện bằng một lượt chạy**.

## 2. Năm mục

Cột «đọc mã» là điều phiên giám sát tự thấy trong tệp, không phải lời của bản phát hiện.

| Mục | Người dùng gặp gì | Đọc mã ở nhánh chính | Mức |
|---|---|---|---|
| Ngoài-1 | Máy phụ hỏng, lượt chuyển về máy chính và chờ khoá chính. Lệnh nối lại không thấy lệnh chờ ấy nên báo dãy «giăng lại lệnh chờ». Thợ làm theo thì đơn xin mới ghi đè đơn cũ, mất cờ `khong_phu`. | `may-phu.mjs` hàm `choKhoaThat` (dòng 236–245) chờ bằng vòng lặp trong chính tiến trình. `tiep-tuc.mjs` hàm `lenhChoSong` (dòng 82–88) chỉ nhận một tiến trình có dòng lệnh mang đường `khoa/<tài nguyên>/chu.json` và bộ lọc `.phien=="<dãy>"`. Dòng lệnh của `may-phu.mjs` không mang hai mảnh ấy. | vừa |
| Ngoài-5 | Máy phụ hỏng, đơn ghim lại được xếp lại nhưng mất mức ưu tiên, có thể đứng sau việc khác trong lúc hàng gộp chờ. | `may-phu.mjs` hàm `xepLaiDon` (dòng 225–234) chỉ ghi `phien`, `slug`, `loai`, `luc`, `worktree`, `khong_phu`. `lich.mjs` dòng 28 và 37 xếp hàng theo `moc` và `mo_merge` của đơn; `phat-lich.mjs` dòng 351 đọc `uoc_phut`. | vừa |
| Ngoài-6 | Kết quả chạy xong trên máy phụ mà không áp được về worktree: thợ nhận mã thoát 1 như bài kiểm đỏ; sổ đo ghi sai loại lỗi; kết quả xanh có thể bị bỏ qua. | `may-phu.mjs` dòng 196 đổi mã thành 1 khi áp hỏng; dòng 274 ghi lý do hạ tầng vào tệp lượt; dòng 276 in một dòng ra stderr. Lệnh `nha` của thợ ngay sau đó (`ghi.mjs` dòng 168) gọi `ghiKetQuaNha` (`do-lan.mjs` dòng 107–112), hàm này ghi `ha_tang_ly_do` vô điều kiện nên lý do bị thay bằng rỗng. Kết quả vẫn còn ở `refs/may-phu/kq/<dãy>`. | vừa |
| Ngoài-7 | Ghim lại trên máy phụ ra đỏ trong khi cùng mã ở máy chính ra xanh, vì máy phụ nhìn nhánh chính cũ. | `may-phu.mjs` dòng 176 chỉ đẩy commit làm việc lên `refs/heads/may-phu/<dãy>`; kịch bản chạy ở máy phụ (`kichBanTuXa`, dòng 94–120) không có bước nào làm mới nhánh chính của kho bên ấy. Phiên giám sát chưa kiểm lệnh ghim đọc tham chiếu nào để so «đỏ trên bản gốc». | vừa |
| Ngoài-9 | Thợ đang ghim trên máy phụ mà hết hạn mức hoặc bàn giao: hệ thống không thấy lượt nặng ấy, có thể lưu tạm mã giữa lúc kết quả sắp áp về. | `ban-giao.mjs` hàm `khoaHienTai` (dòng 103–108) liệt kê `s4`, `duong-nen`, `merge`, không có khe `phu`; dòng 31 và 37 chỉ đọc khoá và nhịp của `s4`. Phần «hook hạn mức» trong mục gốc phiên giám sát chưa đọc. | thấp |

## 3. Gốc chung

Khe `phu` là tài nguyên thứ tư của đợt nhưng được thêm ở MỘT đường (cấp khoá → chạy → nhả). Các chỗ đọc khoá và đơn ở
ngoài đường ấy vẫn mang danh sách tài nguyên và khuôn đơn viết tay từ trước:

- danh sách tài nguyên đóng (`ban-giao.mjs`) — Ngoài-9;
- khuôn nhận diện «lệnh chờ còn sống» theo dòng lệnh (`tiep-tuc.mjs`) — Ngoài-1;
- khuôn một đơn xin, viết lại bằng tay ở nơi xếp lại (`may-phu.mjs`) — Ngoài-5;
- một trường của tệp lượt có hai bên ghi, bên sau không biết bên trước (`do-lan.mjs`) — Ngoài-6.

Đây là hình dạng (3) của luật «thước phải gắn vào vật được giao»: bên viết và bên đọc của một vật trôi khỏi nhau vì mỗi
bên tự mang khuôn riêng. Ngoài-7 khác gốc: nó là chuyện hai máy không cùng nhìn một nhánh chính.

## 4. Hình dạng nghiệm — ghi để cân, chưa chọn

- **Ngoài-1, 5, 9 — một nguồn cho danh sách tài nguyên và khuôn đơn.** Danh sách khoá rút từ bảng tài nguyên của
  `lich.mjs` thay vì viết lại; đơn xếp lại chép nguyên đơn gốc rồi chỉ thêm `khong_phu`; lệnh chờ trong `may-phu.mjs` in
  đúng hai mảnh mà `lenhChoSong` tìm, hoặc `lenhChoSong` nhận thêm một dấu máy ghi. Răng: ca vòng-tròn rút khuôn từ bên
  viết rồi đọc bằng bên đọc.
- **Ngoài-6 — áp hỏng có mã riêng.** Mã thoát khác 1 cho «kết quả có nhưng chưa áp được», và `ghiKetQuaNha` không xoá lý
  do hạ tầng đã ghi khi lần gọi sau không mang lý do.
- **Ngoài-7 — hai máy cùng một mốc gốc.** Máy chính đẩy kèm đúng commit của nhánh chính mà nó đang so, hoặc lệnh ghim
  nhận mốc gốc bằng mã commit thay vì tên nhánh. Cần thiết kế riêng: bản phát hiện cũng ghi vậy.

## 5. Cân trên mọi kho

- Kho KHÔNG khai `may_phu` trong cấu hình đợt: không đi qua đường nào ở trên (`nguCanh` trả rỗng, lệnh chạy thẳng ở máy
  chính). Sửa không được đổi hành vi của các kho ấy; riêng nghiệm «`ghiKetQuaNha` giữ lý do đã ghi» chạm đường nhả
  chung, phải có ca đối chứng cho lượt không có máy phụ.
- Kho có máy phụ: cả năm mục chỉ lộ khi máy phụ hỏng, khi áp kết quả hỏng, hoặc khi nhánh chính tiến giữa hai lần máy
  phụ làm mới. Lượt bình thường không gặp.

## 6. Giới hạn của số đo

- Năm mục là phát hiện của khối tìm-lỗi, chưa qua bác bỏ đối kháng, chưa tái hiện. Cột «đọc mã» xác nhận hình dạng mã,
  không xác nhận hậu quả.
- Đợt `va-dieu-phoi-0712` không khai `may_phu` và sổ sự kiện của nó không có dòng máy phụ nào; số lần máy phụ hỏng
  đếm được: 0. Phiên giám sát không có sổ của đợt nào đã chạy máy phụ.
- Mức «vừa / thấp» là của bản phát hiện, chủ kho chưa cân lại.

## 7. Ngưỡng mở thành hàng lộ trình

**≥ 1 lượt máy phụ hỏng trong một đợt thật mà giám sát nhắn dãy «giăng lại lệnh chờ» (Ngoài-1) hoặc đơn xếp lại đứng
sau một đơn nó đáng lẽ đứng trước (Ngoài-5)**, **hoặc ≥ 1 lượt ghim cho kết quả khác nhau giữa hai máy trên cùng một
commit (Ngoài-7)**, **hoặc ≥ 1 kết quả của máy phụ không áp được về worktree (Ngoài-6)**. Đếm hôm nay: 0, 0, 0.

**Người hưởng nếu làm:** thợ của dãy đang ghim lại trên máy phụ — lượt chuyển về máy chính giữ nguyên chỗ trong hàng và
không bị nhắn làm lại; và phiên giám sát — bớt một nguồn báo oan.

## Không thuộc hạt giống này

- Bản làm máy chấm phụ và quyết định CỘNG của nó: hạt giống `2026-12-08-hat-giong-may-cham-phu.md`.
- Khoá chấm cấp máy không có hàng chờ giữa hai đợt chạy chung một máy: khe của đợt, ghi lúc đóng đợt.
- Bản `.env*` đã cất bị ghi đè: hạt giống `2026-12-09-hat-giong-ve-sinh-ghim-mat-ban-env-da-cat.md`.
- Chọn nghiệm nào ở mục 4: chưa chọn.
