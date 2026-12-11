# Khuôn luật đợt khớp điều gói chạy được — thiết kế (hàng NM9)

Hồ sơ: `_acceptance/khuon-luat-dot-khop-goi/` · hàng NM9 của `docs/plans/lo-trinh-kit.json` · bản phạm vi
`docs/plans/pham-vi-nhieu-may-gop-chung-1012.md` (mục 2d điều 2, 5, 6; mục NM9) · đợt `nhieu-may-buoc-2-1112`, dãy D3.

## 1. Việc này sửa gì

Khuôn luật đợt (`plugins/dispatch/scripts/mau/LUAT.md`) là tệp lệnh mở đợt chép vào thư mục đợt; phiên giám sát và phiên
thợ đọc nó trước khi làm. Bốn chỗ khuôn lệch với gói 3.7.0:

| # | Khuôn hôm nay | Gói chạy thật |
|---|---|---|
| 1 | «Giám sát không gộp hay xếp thứ tự bằng cách nào khác hai lệnh trên» | Lệnh gộp có bốn cách gọi; cách thứ ba của giám sát (gộp PR ngoài hàng) chạy được, khuôn không nhắc |
| 2 | Không nói gì về kho chưa có bản uỷ quyền | Ở kho ấy hai lệnh khuôn nêu đều chặn; lối PR ngoài hàng và lối của dãy vẫn chạy khi ô tự gộp bật |
| 3 | Mã thoát 4 của lệnh gộp trỏ tới mục «Thứ tự gộp» | Mục «Thứ tự gộp khi tranh chấp» trống |
| 4 | Không dặn thứ tự khi thêm khoá của bản gói mới vào đợt đang chạy | Lõi cũ gặp khoá lạ thì nhịp không cấp lượt; sách hướng dẫn của gói cũng không dặn |

Việc này chỉ sửa chữ: khuôn luật và sách hướng dẫn của gói (`plugins/dispatch/README.md`). Không sửa tệp mã nào,
không thêm khoá cấu hình, không thêm cờ lệnh.

## 2. Chữ mới

### 2a. Mục «Quyền của giám sát» — bảng lối gộp (chỗ 1 và 2)

Một khối có dấu mốc `LUAT-LOI-GOP` chứa bảng mỗi cách gọi lệnh gộp một hàng. Đây là chỗ duy nhất trong khuôn nêu các
cờ của lệnh gộp.

| Lối | Ai gọi | Lệnh | Kho chưa có bản uỷ quyền |
|---|---|---|---|
| Hàng của dãy | dãy đang giữ khoá `merge` | `gop <số PR>` | chạy |
| Hàng đã qua cổng, giám sát gộp thay dãy | giám sát | `gop <số PR> --slug <slug> --theo-quyen --phien <mã giám sát>` | chặn |
| PR ngoài hàng (gói đợt, hạt giống, ô Cổng Đáng) | giám sát | `gop <số PR> --ngoai-hang --phien <mã giám sát>` | chạy |
| Vòng chạy ngoài đợt, theo lời gộp trong câu ký | phiên của vòng | `gop <số PR> --theo-loi --slug <slug>` | không dùng trong đợt |
| Xem quyết định, không gộp | ai cũng được | `gop <số PR> --xet` | chạy |

Dưới bảng, một đoạn «Kho chưa có bản uỷ quyền» nói bằng lời:
- hàng do dãy gộp; PR ngoài hàng do giám sát gộp bằng lối ngoài hàng; cả hai đòi chủ kho bật ô tự gộp ở thẻ khởi tạo;
- lối gộp theo quyền và lệnh xếp lại thứ tự gộp chặn, vì hai việc ấy cần bản uỷ quyền nhận quyền tương ứng;
- thứ tự gộp theo mặc định của mục «Thứ tự gộp khi tranh chấp»;
- chủ kho muốn giao thêm thì viết bản uỷ quyền (`governance/delegation.yaml`) ở nhánh chính; máy không viết tệp ấy.

Câu cấm đổi thành: giám sát không gộp hay xếp thứ tự bằng cách nào khác các lệnh của mục này.

Hàng `--theo-loi` và hàng `--xet` có mặt để tập lối trong bảng bằng đúng tập cờ chế độ mà lệnh gộp nhận trong mã:
bộ thử rút tập cờ từ mã rồi so với bảng, không cần một danh sách loại trừ viết tay. Gói thêm cờ thứ năm mà khuôn chưa
có hàng thì bộ thử đỏ.

### 2b. Mục «Thứ tự gộp khi tranh chấp» — câu mặc định (chỗ 3)

- Thứ tự mặc định: bộ phát lịch cấp khoá `merge` cho từng dãy một; đơn xếp theo mốc của hàng, cùng mốc thì theo giờ xin
  (đọc từ `xepHang` của `plugins/dispatch/scripts/lich.mjs`). Giám sát xếp lại bằng lệnh xếp thứ tự khi kho có bản uỷ
  quyền nhận quyền ấy. Luật riêng của đợt được ghi khác.
- Lệnh gộp thoát 4: dòng lệnh in nói vì sao (nhánh chính đã tiến, PR xung đột, CI chưa xong). Làm đúng điều dòng ấy bảo
  — thường là gộp nhánh chính vào nhánh, đẩy, chờ CI xanh trên đầu nhánh mới — rồi chạy lại lệnh gộp. Khoá `merge` vẫn
  của dãy trong lúc ấy.

Câu ở mục «Cách xin tài nguyên» trỏ đúng tên mục: «Thứ tự gộp khi tranh chấp».

### 2c. Đoạn dặn ba bước (chỗ 4)

Một khối có dấu mốc `BAT-KHOA-BA-BUOC`, chữ giống nhau ở khuôn luật và sách hướng dẫn của gói:

1. Nâng lõi của đợt: dừng bộ phát lịch rồi chạy lại lệnh `chay` bằng gói mới (lệnh chép lõi mới vào `loi/`).
2. Mở lại mọi phiên dãy và dựng lại lịch 30 phút trên gói mới; dãy đang dở lượt chấm thì chờ lượt ấy xong.
3. Rồi mới thêm khoá của bản mới vào `dieu-phoi.config.json` của đợt.

Kèm ba câu: làm ngược thì lõi cũ gặp khoá lạ, nhịp không cấp lượt cho tới khi khoá được gỡ; khoá nào bản cũ đã biết thì
thêm lúc nào cũng được; bước 2 là lời dặn — phiên mở từ trước được báo là vẫn chạy bộ chặn của gói cũ (giám sát đợt Mac
Studio ở Inventory, 10/12), gói chưa có phép kiểm nào tự thấy điều ấy.

## 3. Lựa chọn và căn cứ

| Lựa chọn | Căn cứ |
|---|---|
| Sách hướng dẫn của gói là `plugins/dispatch/README.md` | Chỉ một lối sống: `GUIDE.md` ở gốc kho không đi theo gói tới kho tiêu thụ |
| Bảng lối gộp gồm cả `--theo-loi` và `--xet` | Điều kiện bắt của hàng: «mỗi lối gộp của gói có đúng một chỗ nhắc»; tập lối rút từ mã |
| Đoạn ba bước một nguồn, hai chỗ chép, bộ thử giữ khớp | Hiến pháp kho: bất biến do máy giữ, không dặn bằng lời |
| Vế «phiên giữ gói cũ» ghi là lời dặn | Bản phạm vi mục 2d: «chưa phải máy tự thấy»; luật đợt mục 8 |
| Mục «Thứ tự gộp» có câu mặc định | Bản phạm vi mục NM9: «có một câu mặc định thay vì để trống» |
| Không quét không gian tiêu chí | Bốn chỗ sửa đã chốt ở bản phạm vi; không phải bài toán liệt kê cho đủ |
| Không đặc tả UX, không bản bấm được | Việc không chạm giao diện |

## 4. Cân trên mọi kho

- Kho không có sự cố này: khuôn dài thêm một bảng và hai đoạn; không lệnh nào đổi hành vi.
- Kho đã có bản uỷ quyền: quyền không đổi, chữ dài thêm vài dòng.
- Đợt đang chạy: giữ bản luật đã chép lúc mở; chỉ đợt mở sau bản vá nhận khuôn mới.
- Bộ đọc cấu hình vẫn dừng to khi gặp khoá lạ, bộ chặn vẫn chặn khi đọc cấu hình lỗi: hành vi đúng, không đổi.
- Đường đảo: hoàn commit sửa khuôn.

## 5. Cách đo

Một tệp ca mới `tests/dieu-phoi/khuon-luat-dot-khop-goi.test.mjs`. Vật được đo là bản luật do CHÍNH hàm ghép của gói
phát ra trong lượt chạy (khuôn + luật riêng do mã sinh), không phải chuỗi viết tay.

| Tiêu chí | Phép đo | Chiều đỏ (bản sao gói bị tiêm) |
|---|---|---|
| AC-1 lối gộp | Tập cờ chế độ rút từ khối lệnh gộp trong `dieu-phoi.mjs` = tập cờ trong bảng; mỗi cờ đúng một hàng; ngoài khối không dòng nào nêu cờ ấy; mọi cờ trong ô «Lệnh» là cờ lệnh gộp có đọc | Bỏ hàng `--ngoai-hang` · chép một dòng nêu cờ ra ngoài khối · mã thêm cờ thứ năm · ô «Lệnh» nêu cờ lạ |
| AC-2 kho chưa có bản uỷ quyền | Ma trận viết trước 2 loại kho thử × 5 lệnh = 10 ô, mỗi ô ghim mã thoát và số lời gọi gộp, chạy chính hàm gộp và hàm xếp thứ tự của gói; tập lối bị chặn vì bản uỷ quyền = tập hàng bảng ghi «chặn»; thêm một ca ô tự gộp tắt | Đổi ô của `--theo-quyen` thành «chạy» · mã đòi bản uỷ quyền ở lối ngoài hàng |
| AC-3 không trỏ tới mục trống | Mọi tên mục đặt trong «…» khớp một tiêu đề thì mục ấy có nội dung; chính hàm xếp hàng của gói xếp bốn đơn do mã sinh đúng như câu mặc định; lệnh gộp thoát 4 thì khoá gộp của dãy còn nguyên | Xoá thân mục · hàm xếp hàng bỏ mốc · lệnh gộp nhả khoá khi thoát 4 |
| AC-4 ba bước | Khối `BAT-KHOA-BA-BUOC` có ở cả hai tệp, chữ giống nhau, ba bước đúng thứ tự, có câu «Làm ngược» và chữ «lời dặn»; hai tiền đề còn đúng trên mã: bộ đọc cấu hình ném «khoá lạ», và bước chép lõi của lệnh `chay` chép đè lõi cũ | Đảo bước 1 và 3 · sửa chữ một bên · bộ đọc thôi ném · bước chép lõi giữ lõi cũ |
| AC-5 không lệnh nào đổi hành vi | Trên 10 ô của ma trận AC-2, bản gói đang chấm và bản gói ở gốc vòng (sha ghim, lấy trọn thư mục bằng `git archive`) cho cùng mã thoát và cùng lý do; bản gốc vòng phải ra đúng mã đã ghim. Bộ test của kho đọc từ CI ở đúng commit | Mã đổi câu lý do chặn ở một lối |

Giới hạn khai ngay: phép đo không chứng được vế «phiên mở từ trước giữ gói cũ» — đó là lời dặn (mục 2c).
