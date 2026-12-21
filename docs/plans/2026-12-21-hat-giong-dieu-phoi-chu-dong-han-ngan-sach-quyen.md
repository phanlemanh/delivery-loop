# Hạt giống — điều phối chủ động: hạn, ngân sách và quyền chủ kho chốt lúc mở đợt

Gốc: `_acceptance/luat-mau-luot-cham-cua-day/` — ở Cổng Phạm vi của vòng này (21/12/2026) chủ kho phát biểu ý định dưới
đây; ô của vòng trích lại tên tệp này. Ca thật làm nền: `onehub-inventory/_acceptance/nhan-can-va-doi-nguoi-giu/` (ca
18d — sáu lượt chấm, 55 giờ máy; số ở `docs/plans/2026-12-21-hat-giong-luot-cham-dot-vi-thuoc-va-hang-cho-gop-18d.md`).

Đây là SỔ, không phải ô. Nó ghi một KHUNG và một thứ tự làm; chưa điều nào ở đây là quyết định. Mỗi bước ở mục 5 khi mở
phải thành một ô riêng có dòng `Gốc:` của nó và qua Cổng Đáng — phần lớn là thay đổi CỘNG, cần chủ kho duyệt đích danh.

## 1. Lời chủ kho (21/12/2026, nguyên văn)

> Với ý định trao quyền nhiều hơn cho điều phối chuyển từ thụ động sang chủ động:
> - Đặt thời hạn máy cho mốc và lộ trình và hoàn thành hoặc vượt tiến độ.
> - Phân tải giữa các máy để tối đa sử dụng tài nguyên một cách hiệu quả nhất
> - Với những lỗi nghiêm trọng thì có thể chủ động cấp lượt thêm cho các phiên mà không cần tôi.
> - Chủ động mở phiến mới trong lộ trình mà không cần tôi nhắc.
> - Tôi chỉ xuất hiện ở các cổng
> - ...
>
> Những ý này không mới nó chỉ là tôi muốn nó thành luật đúng như north star tối ưu hiệu quả nguồn lực và tôi ít xuất
> hiện.

## 2. Khung

Năm ý là MỘT thay đổi: phán đoán của chủ kho dời từ giữa đợt về lúc mở đợt. Chủ kho quyết một lần, trước, bằng số; phiên
giám sát tiêu trong số ấy; hết số hoặc chạm vùng cấm thì về cổng.

Phiên giám sát hôm nay thụ động không phải vì thiếu lời dặn «hãy chủ động», mà vì thiếu ba thứ để chủ động được:

- **Hạn** — một đích có ngày và giờ máy mà nó phải trả lời.
- **Ngân sách** — số lượt chấm thêm, giờ máy, hạn mức tuần nó được tiêu không hỏi.
- **Quyền** — tên từng việc nó được làm, kèm sổ và đường đảo.

Câu luật ứng viên, một dòng: «Phiên giám sát chủ động trong hạn, ngân sách và quyền chủ kho chốt lúc mở đợt; hết ngân
sách, trễ hạn không tự cứu được, hoặc chạm vùng cấm thì về cổng.»

Trace: nguyên tố 3 (khoảnh khắc quyết thật — đảo-rẻ là mặt sau: máy giữ đường đảo thì máy được đi trước) và khối ĐỊNH
VỊ («chính sách chốt MỘT lần ở Cổng Đáng rồi máy áp cho mọi cạnh gãy sau đó mà không hỏi lại»). Người hưởng: chủ kho của
mỗi kho tiêu thụ chạy đợt — ít lượt gọi ngoài cổng hơn trên mỗi kết quả gộp.

## 3. Đã có gì, còn thiếu gì (đọc mã ngày 21/12, bản 3.10.0)

| Ý | Đã có | Còn thiếu |
|---|---|---|
| Hạn máy cho mốc và lộ trình | Hàng và mốc của lộ trình mang giờ máy và ngày dự kiến (`gio_may`, `gio_may_moc`, `du_kien` trong `plugins/acceptance-gate/scripts/lo-trinh.mjs`) | Hạn là chữ hiển thị; không tín hiệu «trễ» nào khiến phiên giám sát hành động, không thẻ nào trình khi sắp trễ |
| Phân tải giữa các máy | Khoá `s4` cấp máy (`plugins/dispatch/scripts/may.mjs`); máy chấm phụ qua SSH cho ghim lại và đường nền (`may-phu.mjs`); bộ phát lịch đọc hạn mức (`han-muc.mjs`) | Phần nặng của lượt chấm trên máy phụ và nhiều máy phụ: hạt giống `docs/plans/2026-12-19-hat-giong-nhieu-may-phu-va-s4-tren-may-phu.md` |
| Lỗi nghiêm trọng thì cấp lượt thêm | Lỗi trong hợp đồng: máy tự sửa và chấm lại tới trần ba vòng, không hỏi | Mục ngoài hợp đồng sau một lượt đạt: quyết định chủ kho 21/12 là «lên thẻ trước»; chưa có chỗ nào để chủ kho cho trước một chính sách sửa ngay kèm trần |
| Mở phiên mới không cần nhắc | Phiên thợ tự mở hàng kế trong dãy (`viec_ke: mo-hang` của khối TRONG-DOT) | Dãy hết hàng thì dừng (`xong`); mở thêm dãy (`open-lane`) và chuyển hàng (`reassign-row`) ở nhóm «vẫn hỏi» vì chưa có lệnh |
| Chỉ xuất hiện ở cổng | Mục tiêu «0 lượt gọi người ngoài thiết kế» đã là luật (CLAUDE.md, luật chiều rộng (c)) | Chưa đếm lượt gọi ngoài thiết kế THEO LOẠI việc, nên chưa biết chỗ nào kéo chủ kho ra nhiều nhất |

Công cụ giao quyền đã có: `governance/delegation.yaml` ở nhánh chính, đọc bởi `plugins/dispatch/scripts/uy-quyen.mjs`.
Bảng `UY-QUYEN-LOAI` của tệp ấy hôm nay có ba nhóm: «nhận» (`merge`, `merge-order`), «vẫn hỏi» (`session`,
`reassign-row`, `open-lane`, `shared-ruling`, `roadmap` — lý do ghi rõ: chưa có lệnh hoặc chưa có phép so) và «sai chỗ»
(`out-of-contract`: «không thuộc giám sát đợt — sống ở chính sách Cổng Đáng»; `design`). Tức ADR 0030 đã trả lời trước ý
thứ ba: quyền quyết mục ngoài hợp đồng không giao cho phiên giám sát; chủ kho chốt chính sách ở cổng.

## 4. Rủi ro phải chặn — và bốn thứ cho hệ đóng

Rủi ro theo từng ý:

- **Hạn:** đuổi hạn bằng cách nới bộ đo. Phiên giám sát chỉ được kéo thứ tự, song song và máy; cắt hàng là phạm vi của
  đợt (vùng cấm `dispatch-scope`), về cổng.
- **Phân tải:** tối đa độ bận của máy sinh đỏ giả (ca 18d). Đích đúng là kết quả gộp trên mỗi giờ máy, không phải máy
  luôn bận.
- **Lượt thêm:** bên được lợi tự xếp loại «nghiêm trọng». Số nền ở năm kho: 15–20 % lượt chấm chạy sau một lượt đã
  đạt, 55–79 % trong đó không có dòng sổ Cổng Bằng chứng ở giữa (ô `luat-mau-luot-cham-cua-day`).
- **Mở phiên:** app từ chối mở phiên ở lượt không do chủ kho gõ — trần của nền, không phải của kit. Đường đi trong luật
  ấy: các dãy chủ kho đã mở lúc khởi tạo tự kéo hàng kế qua mốc; hàng chưa có ô vẫn qua Cổng Đáng.
- **Chỉ ở cổng:** né gọi chủ kho ở việc khó-đảo để đẹp số. Khó-đảo luôn thắng mọi mục tiêu số.

Bốn thứ để năm ý thành một hệ đóng (phần «…» của lời chủ kho):

1. Mỗi quyền đi cùng một trần đếm được. Dùng quyền thì ghi dòng `dung-quyen` TRƯỚC, hiện ở khối «CHƯA duyệt» của thẻ
   Cổng Bằng chứng; hết trần thì về cổng.
2. Bên xếp loại «nghiêm trọng» là lượt chấm, theo một danh sách đóng do kit định nghĩa. Dãy và phiên giám sát không tự
   xếp.
3. Thẻ trễ mốc: sắp trễ mà thứ tự và máy không cứu được thì phiên giám sát trình một thẻ ba lối — dời mốc · cắt hàng ·
   thêm máy.
4. Bật theo lựa chọn: mọi quyền mới sống trong bản uỷ quyền; kho không khai giữ hành vi cũ từng byte (luật 26/09 «cân
   trên mọi kho»).

Vùng cấm giữ nguyên, không bước nào dưới đây chạm: chữ ký ở cổng, phạm vi, cắt bản, luật và bản uỷ quyền của chính đợt,
mọi việc khó-đảo (ADR 0002, ADR 0030 Quyết định 3).

## 5. Hướng nghĩ — thứ tự làm (chưa phải quyết)

Mỗi bước là một vòng riêng: luật chiều rộng (b) cho tối đa một vòng sửa kit giữa hai mốc được một kho tiêu thụ nhận, và
chỉ khi chủ kho gọi tên.

1. **Dãy tự kéo hàng kế qua mốc** (ý 4 và 5). Nhỏ nhất; không cần quyền mới về phiên.
2. **Hạn thành đích có tín hiệu trễ, kèm thẻ trễ mốc** (ý 1).
3. **Ngân sách lượt thêm cho mục nặng** (ý 3): chủ kho chốt trước lớp mục và trần lượt; lượt chấm xếp loại; máy áp và
   ghi sổ. Rủi ro cao nhất; cần một ADR vì nó bổ sung quyết định 21/12 và chỗ đặt `out-of-contract` của ADR 0030.
4. **Phân tải** (ý 2): chỉ mở khi số cho thấy máy rảnh trong lúc hàng chờ; phần máy phụ đã có hạt giống 19/12.

Vòng `luat-mau-luot-cham-cua-day` (ba điều: chạy thử trước khi xin khoá · sau lượt đạt mục ngoài hợp đồng lên thẻ trước ·
giám sát không đổi giới hạn thành việc) là phần phanh mà bốn bước trên dựng lên. Nó không trái khung này: điều 2 và 3
nói «chỉ lời chủ kho đổi được», và một chính sách chủ kho chốt trước chính là lời chủ kho, cho trước.

## 6. Chưa kiểm chứng

- Thứ tự 1–3 là phán đoán của máy. Chưa có số «chủ kho bị gọi ngoài cổng vì việc gì, bao nhiêu lần»; một lần đếm trên
  đợt gần nhất (sổ sự kiện của đợt, yêu cầu `can-nguoi`) sẽ xác nhận hoặc đảo thứ tự.
- Chỗ đúng của chính sách lượt thêm — thẻ khởi tạo của đợt, Cổng Đáng của từng ô, hay bản uỷ quyền của kho — chưa cân.
- `lo-trinh.mjs` mới được đọc ở mức tên trường; cách `du_kien` được tính và chính sách tự áp (`chinh_sach.tu_ap`) đã
  dời hay huỷ hàng tới đâu thì chưa đọc.

## 7. Ngưỡng mở

Không ngưỡng đếm: chủ kho đã nêu ý định, nên mỗi bước mở khi chủ kho gọi tên nó. Bước 4 thêm một điều kiện số — ít nhất
một đợt có sổ sự kiện cho thấy một máy rảnh trong khi hàng chờ khoá.

## 8. Giá nếu để nguyên

Mỗi đợt: chủ kho vẫn phải nhắc mở hàng kế khi một dãy hết hàng, vẫn là người duy nhất thấy mốc sắp trễ, và mỗi mục nặng
ngoài hợp đồng tốn một lượt gọi người trước khi được sửa. Không phán quyết nào sai vì để nguyên; giá là lượt gọi người và
giờ chờ.
