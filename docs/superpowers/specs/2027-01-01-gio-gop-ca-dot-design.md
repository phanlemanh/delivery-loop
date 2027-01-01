# Thiết kế: trả lời «tiến độ» đủ việc, đủ lý do (hàng DP15, bản nhỏ)

Hàng `DP15` của `docs/plans/lo-trinh-kit.json`, sáu mã `GG2`, `GG3`, `GG4`, `GG5`, `GG7`, `GG8` của
`docs/plans/pham-vi-giam-sat-va-khung-viec-2912.md`. Ô Cổng Đáng: `_acceptance/gio-gop-ca-dot/opportunity.md` (chủ kho chọn
«Dựng bản nhỏ» tối 31/12/2026). Mã nằm dưới `plugins/dispatch/`; đường dẫn ngắn bên dưới tính từ `plugins/dispatch/scripts/`.

## Vì sao, và cho ai

Chủ kho hỏi «tiến độ» chừng bốn lần mỗi ngày để lập kế hoạch. Mẫu trả lời viết tay đã thử hai ngày: cả 11 câu đúng mẫu, nhưng
mẫu chỉ sống trong lời ghi của một phiên giám sát, và hai câu thiếu hẳn một việc của máy kia. Người hưởng: chủ kho, và phiên
giám sát vừa nhận vai.

- **Muốn có:** giám sát nào cũng trả lời được bằng cùng một khối chữ. Máy giữ phần sự thật (việc nào chưa gộp, việc nào đứng, đứng
  vì điều gì); giám sát giữ phần phán đoán (giờ, việc kế, vì sao máy trống).
- **Không muốn:** máy đoán giờ; mặt nhìn mới; thêm lần gọi giám sát hay chủ kho.
- **Coi là hỏng dù chạy đúng chữ:** khối đầy dòng «chưa rõ vì sao», hoặc thiếu một việc mà người đọc tưởng đủ.

## Các lối đã cân

| Lối | Được | Mất | Chọn |
|---|---|---|---|
| **A. Một lệnh in sẵn khối: máy điền sự thật, giám sát điền giờ rồi dán nguyên khối** | Không sót việc; phép đo đo được khối thật, không đo lời dặn | Thêm ba lệnh con | **Chọn** |
| B. Chỉ chép mẫu vào lời lệnh và luật đợt | Rẻ nhất, không thêm mã | Việc của máy kia vẫn sót như ngày 31/12; việc đứng chưa ai khai thì không ai nhắc | Không |
| C. Vẽ vào bảng và khung của đợt | Chủ kho tự mở xem được | Giờ do giám sát ước nên bảng cũ đi ngay; là mặt nhìn mới, ô đã bỏ | Không |

## Khối chữ

Tên việc dưới đây bịa ra. Chữ nghiêng bên phải không thuộc khối.

```
Đợt thử · 29/12 14:30 · còn 5 việc chưa gộp

   Gửi thư nhắc hạn   đang chấm   gộp khoảng 06:30 ngày 30, muộn là 19:30            ← giờ do giám sát điền
   Nhập kho           đứng        chờ bạn ký, từ 11:05 · xong còn khoảng 6 giờ, muộn là 27 giờ
   In nhãn kho        đứng        chờ «Gửi thư nhắc hạn» gộp, từ 09:20
   Đổi giá            đứng        chưa rõ vì sao, từ 08:20                           ← chưa ai khai
   Thêm mã vạch       ngoài sổ    có bản ghi lúc 13:10, chưa ước · theo bản tải về lúc 13:27

   Việc kế   Nhập kho, khi bạn ký · In nhãn kho, khi «Gửi thư nhắc hạn» gộp          ← giám sát viết
   Máy       đang chấm «Gửi thư nhắc hạn»                                            ← máy điền khi có lượt đang chạy
```

## Hình chung

```mermaid
flowchart TD
  V[Một việc chưa gộp] --> C{Đang chạy?}
  C -- có --> U{Giám sát đã điền giờ?}
  U -- có --> G[gộp khoảng …, muộn là …]
  U -- chưa --> K[chưa ước]
  C -- đang đứng --> D{Biết điều đang chờ?}
  D -- còn điều chưa xong --> W[chờ gì, ai gỡ, từ lúc nào]
  D -- mọi điều đã xong --> X[đã xong từ …, chưa chạy]
  D -- không biết --> R[chưa rõ vì sao, từ …]
  R --> T[Lần thức kế của giám sát<br/>máy liệt đúng việc này]
```

## Từng phần

### Lệnh `tien-do` (GG7; GG4, GG5 là hai dòng cuối)

`dieu-phoi.mjs tien-do` in khối. `tien-do --dien -` nhận phần giám sát điền qua heredoc có nháy, mỗi dòng một điều:

```
gop | <việc> | <gộp khoảng> | <muộn là>
con | <việc> | <số giờ> | <số giờ muộn>
ke  | <câu việc kế>
may | <câu về máy>
```

- **Giờ câu trước không in lại ở câu sau.** In lại là máy điền giờ thay giám sát. Mỗi câu trả lời điền lại; sổ cũng không giữ giờ.
- **Từ chối, thoát 2, không in khối:** `gop` cho việc đang đứng; `con` cho việc đang chạy; giờ thiếu mốc muộn; việc không có trong
  danh sách. Lỗi nêu tên việc.
- **Chưa điền thì nói:** giờ «chưa ước»; «Việc kế: chưa ghi». Dòng «Máy»: có lượt nặng đang chạy thì máy in lượt ấy; không có thì in
  «trống, chưa ghi vì sao» tới khi giám sát điền.
- **Dòng đếm:** mỗi lần in với `--dien`, sổ thêm đúng một dòng `tien-do` mang số việc, số đứng, số chưa rõ, số chưa ước, và
  `can_phan: false`. Nó là nguồn số của ngưỡng nghiệm thu. In không điền thì không ghi gì.

### Đang chạy và đang đứng

- **Việc trong sổ đang chạy** khi dãy giữ một khoá cho việc ấy (tên hồ sơ nằm trong khoá), hoặc dãy đang làm việc ấy có nhịp sống
  mới hơn 10 phút — đúng ngưỡng «dãy có phiên sống» đã có. Còn lại là đứng, từ nhịp sống cuối.
- **Khi hai dấu hiệu chọi nhau**, điều chờ chủ kho không bao giờ bị dấu hiệu «đang chạy» che mất. Xét theo thứ tự, dừng ở dòng đầu khớp:
  1. dãy đang kẹt ở hộp xin quyền → đứng, kể cả khi đang giữ khoá;
  2. dãy giữ khoá cho việc ấy → đang chạy;
  3. hồ sơ đang chờ duyệt phạm vi hay chờ ký → đứng, dù dãy vừa có nhịp;
  4. dãy vừa có nhịp → đang chạy; không thì đứng.
- **Dòng đang chạy vẫn nêu điều đang chờ chủ kho**, nếu có: câu hỏi chưa trả lời, hay chữ ký của hồ sơ đang ghim lại.
- **Việc ngoài sổ** không có nhịp để đọc. Nó đang chạy khi nhánh có bản ghi trong bốn giờ trước lần tải cuối; còn lại là đứng. Bốn
  giờ là mốc đã dùng khi đo lịch sử hai kho; đổi thành 2, 8 hay 12 giờ thì kết quả đo gần như không đổi. Hồ
  sơ ở trạng thái đã chấm xong thì luôn là đứng, chờ ký.
- **Hàng chưa bắt đầu** là đứng. Hàng mà ô đã quyết không dựng thì không phải việc chưa gộp, không có dòng.

### Điều đang chờ (GG3)

Máy gom từ chỗ đã ghi, rồi mới tới lời khai tay. Một việc mang được nhiều điều; dòng chỉ nêu những điều chưa xong.

| Nguồn đã có | Chữ trong khối | Ai gỡ |
|---|---|---|
| hàng khai phải đợi việc khác | chờ «X» gộp | việc X |
| ô chưa có chữ dựng | chờ bạn duyệt dựng | chủ kho |
| dãy còn việc trước đang dở | chờ dãy P1 xong «X» | việc X |
| dãy đang nghỉ | chờ dãy P2 được cho chạy lại | giám sát |
| hồ sơ ở Cổng Phạm vi, Cổng Bằng chứng | chờ bạn duyệt phạm vi · chờ bạn ký | chủ kho |
| câu hỏi mang tên hồ sơ, câu cần-người của dãy | chờ bạn trả lời: «…» | chủ kho |
| hộp xin quyền, nút gộp chỉ người bấm | chờ bạn cấp quyền · chờ bạn bấm gộp | chủ kho |
| đơn xin lượt | chờ lượt chấm (ghim lại, đường nền, gộp) | máy |
| lời khai tay | chờ <câu> | như lúc khai |

- **Phiên đứng rảnh không phải là lý do.** Nó chỉ nói phiên im, không nói im vì gì, nên việc ấy vẫn «chưa rõ vì sao».
- **Giờ bắt đầu chờ** lấy từ chính dòng ghi điều ấy; không có giờ thì in «không rõ từ lúc nào», không mượn giờ khác.
- **Khai tay:** `cho <việc> --toi gop:<hồ sơ> | ky:<hồ sơ> | duyet:<hồ sơ>`, hoặc `cho <việc> --cau - --ai "<ai gỡ>"`; đóng bằng
  `cho-xong <mã>`. Ba dạng đầu máy tự biết lúc xong; dạng câu thì phải đóng tay. Ghi vào sổ của đợt theo khuôn câu hỏi chủ kho
  đang dùng. Việc không có trong danh sách, câu rỗng, thiếu người gỡ → thoát 2, không ghi byte nào. Câu hỏi chủ kho vẫn
  khai bằng lệnh `hoi` như hôm nay; lời lệnh nói rõ ranh ấy để không có hai nơi cho cùng một điều. Dòng khai mang loại sự kiện
  riêng, nên không bên đọc nào đang có coi nó là câu hỏi.
- **Mọi điều đã xong mà việc vẫn đứng:** «đã xong từ …, chưa chạy», giờ là lúc điều cuối xong. Áp cho lời khai tay và cho hàng phải
  đợi việc khác. Không suy ra rằng việc chạy được.
- **Máy nhắc giám sát:** `tiep-tuc`, cả dạng `--nhe`, trả thêm khoá `viec_chua_khai` liệt đúng các việc «chưa rõ vì sao», kèm lệnh khai
  điền sẵn tên việc. Khoá chỉ có khi có việc như thế, hoặc khi không đọc được PR. Không ghi sổ, không vào danh sách việc chờ,
  nên không sinh lần gọi nào.

### Việc ngoài sổ (GG2)

- Lệnh tự hỏi GitHub danh sách PR đang mở bằng hàm bộ phát lịch đang dùng (`trung-tep.mjs`), rồi đọc hồ sơ trên nhánh đã tải.
- **Một việc** là một hồ sơ có hợp đồng trên nhánh PR, chưa thông trên nhánh chính, và không do dãy nào của đợt làm. Hai PR cùng
  một hồ sơ là một dòng, theo bản ghi mới hơn. PR không có hồ sơ (bot, tài liệu, ô chưa dựng) không có dòng.
- Hàng có trong sổ nhưng hồ sơ nằm trên nhánh của nơi khác thì vẫn một dòng, theo nhánh ấy.
- **Giờ tải:** bộ phát lịch ghi giờ của lần tải thành công gần nhất vào trạng thái đợt; mỗi dòng ngoài sổ mang giờ ấy.
- **Không đọc được thì nói:** GitHub không trả lời → khối có dòng «không đọc được PR đang mở, danh sách có thể thiếu», dùng bản chụp
  gần nhất nếu có kèm giờ chụp. Nhánh chưa tải về → nêu tên nhánh. Không im lặng in một danh sách ngắn hơn.

### Lời dặn (GG7)

Một đoạn có dấu mốc, một nguồn, đặt ở khuôn luật đợt (`mau/LUAT.md`), lời lệnh mở đợt và lời lệnh nối lại: chủ kho hỏi «tiến độ»
thì chạy `tien-do`, khai việc còn «chưa rõ vì sao» nếu biết, điền giờ, rồi dán nguyên khối; câu hỏi khác trả lời thêm bên dưới.
Lời lệnh nối lại thêm: có `viec_chua_khai` thì khai việc nào biết lý do, không hỏi chủ kho chỉ để khai. `status.md` không đổi.

### Kho và đợt không đổi gì (GG8)

- **Đợt chạy lõi bản trước:** lõi chép trong thư mục đợt không có tệp của phần này thì `tiep-tuc` trả như hôm nay, `tien-do` và `cho`
  in một dòng nói đợt chưa có khối này và trả lời theo luật của đợt, thoát 0, không ghi gì.
- **Kho không chạy đợt:** `tien-do` và `cho` nói không có đợt nào đang chạy, thoát 1, như lệnh `hoi`.
- `xem`, `xem --json`, khung, bảng, chẩn đoán, đánh thức: không đổi byte nào ở mọi đợt, trừ câu hỏi chủ kho vốn đã hiện như cũ.

## Chỗ chạm trong mã

- **Mới:** `tien-do.mjs` (dựng danh sách và khối), `khai-cho.mjs` (ghi và đọc lời khai).
- **Sửa:** `dieu-phoi.mjs` (ba lệnh con), `tiep-tuc.mjs` (khoá nhắc), `phat-lich.mjs` (giờ tải), `mau/LUAT.md`, `commands/open.md`,
  `commands/resume.md`, `README.md`.
- **Không chạm:** `hinh-dang.mjs`, `cau-hinh.mjs`, `dot.mjs` — ba tệp có bản chép từng byte ở gói lõi. Không thêm khoá cấu hình.

## Đường đảo

Quay về bản gói trước. Dòng khai và dòng đếm nằm lại trong sổ, bản trước bỏ qua chúng. **Khác với ô:** ô ghi đường đảo là một khoá
tắt để bảng về như cũ. Bản nhỏ không đổi bảng; thứ duy nhất tự hiện ra là danh sách việc chưa khai ở mỗi lần giám sát thức, kèm
một lần hỏi GitHub. Khoá trong cấu hình đợt thì làm đợt chạy lõi cũ ngừng cấp lượt. Chủ kho quyết có cần khoá tắt hay không ở
Cổng Phạm vi.

## Tác động lên các kho

| Kho | Được | Mất |
|---|---|---|
| Không chạy đợt | không gì | không gì |
| Đang chạy đợt mở bằng bản trước | không gì, tới khi nâng lõi của đợt | không gì |
| Chạy đợt mới, một máy | khối trả lời chung, máy nhắc việc chưa khai | giám sát tốn thêm vài lệnh mỗi lần thức |
| Chạy đợt mới, hai máy | thêm: thấy việc của máy kia | một lần hỏi GitHub mỗi lần giám sát thức |
| Không dùng GitHub hay chưa đăng nhập `gh` | khối vẫn in phần trong sổ | một dòng nói không đọc được PR |

## Giới hạn đã biết

- Dãy chạy một bước dài hơn 10 phút mà không giữ khoá và không gọi công cụ nào thì bị coi là đứng.
- Việc ngoài sổ chạy hơn bốn giờ mà không ghi bản nào thì bị coi là đứng; việc ngoài sổ vừa dừng thì còn hiện là đang chạy tới bốn giờ.
- Thấy tên việc ở máy kia không có nghĩa là biết nó chờ gì: giám sát vẫn phải khai.
- Việc của máy kia chỉ thấy tới lần tải cuối; lúc đang chấm thì máy không tải.
- Việc ở máy kia chưa mở PR thì không thấy.
- Điều khai bằng câu chữ mà quên đóng thì treo; «từ lúc nào» trên dòng là chỗ duy nhất làm lộ nó.
- Máy không bắt được giám sát trả lời bằng lời thay vì chạy lệnh.

## Để người dựng tự quyết

Tên hàm phụ, độ rộng cột, cách rút gọn câu dài, và câu chữ chính xác của thông điệp lỗi.
