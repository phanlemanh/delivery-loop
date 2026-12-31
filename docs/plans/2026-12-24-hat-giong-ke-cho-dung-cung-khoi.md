# Hạt giống — thẻ cổng kể mọi chỗ dùng của khối mà hàng chạm

**Ngày:** 2026-12-24 · **Gốc:** `_acceptance/khoi-khuon-tren-the-cong/` — hồ sơ dựng khối «Khuôn» trên thẻ hai cổng, chỗ
gần nhất với ý này · **Trạng thái:** SỔ, không phải ô, không phải hàng lộ trình. Engine không đổi.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Chủ kho đồng ý gửi ghi chú ngày 24/12/2026, chưa nhờ làm. Nhận hay không là quyết định riêng ở kho này.

## 1. Người dùng gặp gì

Một hàng sửa khối dùng chung (bảng, ngăn, ô nhập) vì một màn. Có hai cách hỏng, và cả hai không ai được hỏi:

- **Đổi theo:** sửa thẳng khối thì các màn khác cùng dùng khối cũng đổi.
- **Lệch đi:** thêm cho khối một tuỳ chọn chỉ một màn bật thì từ đó cùng một việc mỗi màn một kiểu.

Hồ sơ vẫn qua cổng, vì phạm vi, tiêu chí và chữ ký đều viết theo màn mà hàng nêu.

## 2. Lỗ của kit

**Không bước nào kể mọi chỗ dùng của khối mà hàng chạm.** Đọc mã ở 3.11.0 (`cf27e6075`):

- `so-man.cjs` gọi lệnh đọc màn của design-assembly, lệnh duy nhất của plugin ấy mà kit gọi. Nó so bảng trạng thái trong
  bản thiết kế với sổ màn, cho những màn hồ sơ tự khai. Nó không biết khối nào nằm ở màn nào.
- `ban-do-khuon.cjs`, thẻ Cổng Phạm vi: nêu nhóm khuôn đã chọn và một màn mẫu. Không kể các màn khác của nhóm.
- Bước chấm khuôn và thẻ Cổng Bằng chứng: xét từng tệp mà nhánh đổi. Câu hỏi là tệp ấy có dựng đúng khuôn, đủ khe bắt buộc
  và không dùng khối cấm; không phải nó truyền gì cho khuôn so với chỗ khác. Cờ «vật chạm nhóm khác» chỉ nổ khi tệp đã đổi
  thuộc một nhóm màn khác.

Chạy thử trên một kho giả hai màn cùng dùng một khuôn, tệp của khuôn không nằm trong `nhan_dien` của nhóm:

| Nhánh đổi gì | Bước chấm khuôn | Kể màn còn lại? |
|---|---|---|
| Chỉ tệp của khuôn | thoát 0, «1 tệp giao diện ngoài bản đồ»; thẻ Cổng Bằng chứng không có dòng hay cờ nào | không |
| Thêm một tuỳ chọn chỉ một màn truyền | thoát 0, không thêm dòng nào | không |
| Đối chứng: một màn bỏ khuôn | thoát 1, nêu đúng tệp | — |

Vậy răng khuôn hiện có sống, nhưng đo việc khác. Nói cho đúng mức: không phải mọi phép kiểm đều theo từng màn. Bước chấm
khuôn đọc cả nhánh, và bộ thử của kho chạy cả kho; một màn khác vỡ hẳn thì bộ thử có thể bắt. Cái lọt là lệch kiểu, và là
câu hỏi «đổi ở mọi chỗ hay chỉ chỗ này» không được đặt ra.

## 3. Hướng nghĩ (chưa phải quyết)

Trang đề nghị viết sẵn cho kho này: `docs/proposal-delivery-loop-places-that-share-a-template.md` ở kho
`phanlemanh/design-assembly` (bản hai, 20/12/2026). Hai mục liên quan:

- **D1:** hàng chạm một khuôn thì thẻ Cổng Phạm vi kê các chỗ dùng cùng khuôn. Mặc định là đổi ở mọi chỗ; muốn hẹp hơn là một
  câu hỏi cho chủ kho trên chính thẻ ấy. Cổng Bằng chứng đỏ khi vật chạm khuôn mà phạm vi đã ký hẹp hơn, không có lời đáp.
- **D2:** tách riêng phải hiện trên thẻ Cổng Bằng chứng: khối vừa có tuỳ chọn chỉ một chỗ dùng, hoặc một bài kiểm của hồ sơ
  đã ký vừa bị tách theo màn.

Chia việc theo câu «kho giữ giá trị, công cụ giữ cơ chế»: design-assembly kể chỗ dùng, kit hỏi và giữ chữ ký, kho giữ câu
trả lời. Lệnh kể chỗ dùng (`template-uses.mjs`, chỉ đọc) đã có từ design-assembly 0.144.0, nên kit không cần tự dò mã. Kho
không có lệnh thì kit im, như `so-man.cjs`.

Điều cần cân khi mở:

- Đây là thay đổi CỘNG, chủ kho phê đích danh (ADR 0018).
- Câu hỏi của D1 nằm trên cổng đã có, không thêm lượt gọi. Nhưng nếu câu trả lời hầu như luôn là «mọi chỗ» thì nó thành trạm
  thu phí; khi ấy chỉ nên in danh sách và chỉ hỏi khi hồ sơ xin hẹp hơn.
- Ở Cổng Phạm vi thường chưa có mã, nên danh sách phải đi từ khuôn mà bước thiết kế đã chọn, không từ tệp đã đổi. Trang đề
  nghị chưa nói chỗ này.
- Vế đỏ của D1 có thể tách ra làm sau: in danh sách trước, chặn sau khi có số.

## 4. Gặp lại lần hai ở một kho tiêu thụ — kho ấy đang đợi

Ngày 24/12/2026, khi soạn phạm vi một hàng canh lệch kiểu giữa các màn, một kho tiêu thụ cũng thấy cần đúng phép kể chỗ dùng
này. Cùng ngày, chủ kho duyệt phạm vi hàng ấy và chọn **chờ công cụ chung** (D1 của trang đề nghị ở mục 3), không tự dựng bản
riêng. Vậy D1 có một kho đang đợi.

Quyết định ấy chỉ của kho tiêu thụ. **Kit nhận D1 hay không vẫn chưa ai quyết**, và kit chưa hẹn ngày. Chưa có gì được dựng,
chưa có số đo: đây là dấu hiệu nhu cầu lặp lại, không phải bằng chứng rằng cách làm có tác dụng.

**Điều chủ kho cần cân khi xét D1:** kit càng để lâu thì kho ấy càng lâu không có phép kể chỗ dùng. Kit không nhận thì nên báo
sớm, để kho ấy chọn lại thay vì đợi một thứ không tới.

## 5. Ngưỡng mở lại — máy đề xuất, chủ kho chưa duyệt

Một trong hai:

- **≥1 hàng** ở một kho tiêu thụ đã qua Cổng Bằng chứng, rồi phải mở việc sửa vì một màn khác cùng khối đổi theo hoặc lệch
  đi, tính từ ngày tệp này lên nhánh chính;
- kho đang đợi ở mục 4 thôi chờ và định tự dựng: cân lại D1 trước khi kho ấy viết mã, để không thành hai bản trôi khỏi nhau.

Chủ kho gọi tên thì mở ngay, không cần ngưỡng.

## 6. Giá nếu để nguyên

Mỗi lần gặp: một màn lệch hoặc đổi mà chủ kho chỉ biết khi tự nhìn thấy, rồi một hàng nữa để đồng nhất lại. Chữ ký không sai
với điều nó ghi, nhưng nó không nói các màn khác đã bị chạm. Kho đang đợi thì tiếp tục không có
phép kể chỗ dùng. Chưa đo tần suất.
