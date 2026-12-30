# Thiết kế: việc chờ của giám sát báo đúng (hàng DP12)

Hàng `DP12` của `docs/plans/lo-trinh-kit.json`, tám mã `CH1`–`CH8` của
`docs/plans/pham-vi-giam-sat-va-khung-viec-2912.md`. Ô Cổng Đáng: `_acceptance/viec-cho-bao-dung/opportunity.md` (chủ kho
quyết dựng 29/12). Mã nằm dưới `plugins/dispatch/`; đường dẫn ngắn bên dưới tính từ `plugins/dispatch/scripts/`.

## Vì sao, và cho ai

Danh sách việc chờ là căn cứ duy nhất để gọi phiên giám sát dậy. Nó đang gọi vì chuyện đã qua (81 trong 129 lần) và im khi
đợt đứng thật (01/12, 3 giờ 36 phút). Người hưởng: giám sát không tốn lượt cho chuyện nó không làm được; chủ kho đọc bảng
thấy đúng việc còn chờ mình, và không còn là người đầu tiên thấy đợt đứng.

- **Muốn có:** một việc nằm trong danh sách khi và chỉ khi nó chưa xong và giám sát làm được gì đó với nó.
- **Không muốn:** đổi cách máy đo tải; thêm quyền cho giám sát; một đồng hồ kiểu «N phút không ai làm gì thì gọi».
- **Coi là hỏng dù chạy đúng chữ:** giám sát vẫn bị gọi đều đặn vì một điều nó chỉ biết nhìn.

## Các lối đã cân

| Lối | Được | Mất | Chọn |
|---|---|---|---|
| **A. Mỗi nguồn việc chờ tự nói «còn chưa xong» và «của ai»; đợt đứng là một trạng thái do bộ phát lịch giữ** | Sửa đúng gốc: việc tự hết thì tự rời; việc của người thì ở bảng của người | Chạm nhiều chỗ nhỏ | **Chọn** |
| B. Giữ nguyên nguồn, lọc ở lệnh đánh thức | Một chỗ sửa | Lệnh nghe sổ đọc thẳng sổ, không qua lệnh ấy, nên vẫn gọi vì từng lần giảm tải; ca 01/12 vẫn im | Không |
| C. Gọi khi một đơn chờ quá 20 phút mà không ai giữ lượt nó xin | Không cần biết máy nặng hay nhẹ | Đã diễn lại: gọi 8 lần, oan cả 8 | Không |

## Hình chung

```mermaid
flowchart TD
  N[Mỗi nhịp của bộ phát lịch] --> H{Máy tự báo nặng,<br/>có đơn nặng nằm chờ,<br/>không lượt nặng nào chạy?}
  H -- không --> X[Xoá đồng hồ, không việc chờ]
  H -- có --> D{Đủ ngưỡng, mặc định 20 phút?}
  D -- chưa --> G[Giữ đồng hồ, im]
  D -- đủ --> V[Một việc chờ kèm lý do,<br/>một dòng gọi trong sổ]
  V --> N
```

## Từng phần

### CH1 — giảm tải thôi là việc chờ

- `phat-lich.mjs`: dòng sổ `giam-tai` ghi `can_phan: false`. Dòng `het-giam-tai` giữ nguyên.
- `viec-cho.mjs`: bỏ qua mọi dòng `giam-tai`, kể cả dòng mang `can_phan: true` do gói cũ ghi.

### CH2 — đợt đứng thật (CỘNG, chờ phê đích danh)

Bộ phát lịch là chỗ duy nhất thấy cả ba điều ở mỗi nhịp, nên nó giữ đồng hồ. Khoá `dot_dung` trong `trang-thai.json` chỉ có
mặt khi quãng đang mở: `{ tu, dem_giay, ly_do, bao_luc }`. Quãng mở khi **cùng một nhịp** có đủ:

1. **Máy tự báo nặng:** đang giảm tải, hoặc một đơn nặng bị giữ vì «thiếu chỗ».
2. **Có đơn nặng nằm chờ** (chấm, ghim lại, đường nền) sau khi cấp lượt, không kể đơn ghim lại chưa tới lượt gộp.
3. **Không lượt nặng nào chạy:** không khoá nặng nào của đợt có chủ (kể cả khe máy phụ), và khoá chấm cấp máy không do một
   đợt khác còn sống giữ. «Còn sống» dùng đúng phép xét mà việc thu hồi khoá máy đang dùng, tách thành hàm chỉ đọc; khoá của
   đợt đã chết không làm luật im.

Và đợt ở pha `dang-chay`, không đang chờ đặt lại hạn mức. Thiếu một điều ở một nhịp thì quãng đóng, đồng hồ về không.

- **Đồng hồ:** mỗi nhịp cộng khoảng cách từ nhịp trước, nhưng tối đa 2 phút. Máy ngủ 40 phút chỉ tính 2 phút, nên gập máy
  không thành gọi oan. Nhịp chậm 3 phút vẫn cộng dồn, nên máy quá nặng chỉ làm lần gọi muộn hơn, không làm nó im. Khoảng hở
  không xoá đồng hồ và không xoá việc chờ đã báo: chạy lại bộ phát lịch khi đợt vẫn đứng thì việc chờ còn nguyên, không
  thêm dòng gọi thứ hai.
- **Lý do đổi giữa chừng** (giảm tải rồi thiếu chỗ) không cắt quãng; `ly_do` theo nhịp mới nhất.
- **Tới ngưỡng:** ghi `bao_luc`, và đúng một dòng sổ `{ loai: 'dot-dung', tu, ly_do, can_phan: true }` cho mỗi quãng.
- **Danh sách việc chờ** đọc `dot_dung.bao_luc`: có thì đúng một mục loại `dot-dung`, không phụ thuộc lúc giám sát thức.
  Dòng sổ cùng loại không tính lần hai.
- **Ngưỡng:** `suc_khoe.dot_dung_phut` trong cấu hình đợt, số phút dương, vắng là 20. Sai kiểu thì báo lỗi như các khoá cùng
  khối.
- **Ca 01/12 có được bắt không:** sổ của đợt ấy không còn trên máy đã diễn lại, nên ca này nằm ngoài bốn lần gọi. Bảng giờ
  chép lại ở hạt giống «đợt đứng là trạng thái» cho thấy giảm tải là một quãng liền 3 giờ 36 phút và suốt quãng ấy không lượt
  nào được cấp hay nhả, nên luật gọi 20 phút sau khi đơn vào hàng. Đơn vào lúc nào thì sổ không ghi; CH8 bịt đúng chỗ đó.
  Bài kiểm có một hàng dựng theo bảng giờ ấy.
- **Đây là lưới.** Cả bốn lần gọi trên sổ cũ đều có trước cách đo tải mới; 22 ngày gần nhất không có quãng đứng nào từ 10 phút.
- **Giám sát làm gì:** luật giám sát ở `README.md` thêm một dòng: đọc lý do, kiểm máy, rồi báo chủ kho hoặc cho dãy rút đơn.
  Không quyền nào mới.

### CH3 — câu hỏi mang tên hồ sơ

- `hoi --ho-so <slug>`: dòng sổ mang thêm `ho_so` và `ho_so_da_ky` — hồ sơ đã ký ở Cổng Bằng chứng chưa, đọc lúc hỏi.
- Câu mang `ho_so_da_ky: false` rời bảng khi hồ sơ ấy đã ký. Câu hỏi lúc hồ sơ đã ký thì còn tới khi có lệnh đóng.
- «Đã ký» nghĩa là có ít nhất một bản hợp đồng ở trạng thái đã thông (`DA_THONG`), xét mọi worktree của các dãy và thư mục kho.
  Cùng một luật cho lúc hỏi và lúc đọc, nên một worktree còn giữ bản cũ không làm câu tự biến mất hay treo lại. Không so ngày:
  phần lớn hồ sơ chỉ ghi ngày ký, không ghi giờ.
- Chỉ chữ ký Cổng Bằng chứng đóng câu. Chữ ký Cổng Phạm vi không đóng, vì khi ấy việc mới bắt đầu và câu có thể vẫn mở.

### CH4 — câu cần chủ kho đã trả lời trong phiên của dãy

- Lệnh mới của thợ: `yeu-cau-xong <mã>`. Chỉ nhận yêu cầu `can-nguoi` của chính dãy ấy. Ghi `tra-loi/<mã>.json` đúng ba khoá
  `ket_qua: da-tra-loi`, `boi: <mã dãy>`, `luc`; không ghi lời nào. Mọi bên đọc đang coi «có tệp trả lời» là xong, nên không
  bên nào phải đổi.
- `yeu-cau can-nguoi` in thêm lệnh đóng ấy ở dòng hai; khuôn luật đợt thêm một câu.
- `viec-cho.mjs`: yêu cầu `can-nguoi` chỉ là việc chờ khi tới sau lần giám sát thức gần nhất. Bảng của chủ kho không đổi.
- Mỗi câu một dòng gọi: dòng `cho-nguoi` sinh từ yêu cầu `can-nguoi` ghi `can_phan: false`, vì dòng `yeu-cau` đã gọi rồi.
- Đường trả lời qua giám sát (`tin XONG`) giữ như cũ.

### CH5 — dòng tin quá hạn kèm lệnh đóng

`dongTin` nối ` · đóng: <lệnh>`, đường dẫn đầy đủ, chọn theo vai: tin gửi tới giám sát thì `tin XONG`, tin giám sát gửi đi
thì `tin HUỶ`, tin giữa hai dãy thì lệnh `tin XONG` kèm tên dãy phải chạy nó.

### CH6 — nút gộp chỉ người bấm được

`viec-cho.mjs` bỏ mục `loai: bam-gop`; dòng sổ `cho-nguoi` của nó ghi `can_phan: false`. Hộp quyết định, khung và phép đếm
không đổi. Hai loại chờ kia (hộp xin quyền, phiên rảnh) giữ như cũ: giám sát có việc làm với chúng.

### CH7 — mở thẳng phiên

`open.md`, `resume.md`, `LUAT.md`, `README.md` và câu việc của `tiep-tuc.mjs`: phiên giám sát mở phiên của từng dãy bằng công
cụ mở phiên của app, mỗi dãy một phiên trong worktree riêng, ngay trong lượt chủ kho gõ lệnh; báo «k phiên đã mở». App
không có công cụ ấy hoặc từ chối thì in lời ghi danh cho chủ kho tự mở, và nói rõ số dãy còn chờ. Tên hành động máy đọc
`mo-chip` giữ nguyên để bên đọc cũ không gãy.

### CH8 — giờ xin, và dòng nào cũng có giờ

- Lệnh xin lượt ghi một dòng `{ loai: 'xin-luot', phien, don, hang, xin_luc, can_phan: false }` ngay khi ghi đơn. Đơn lượt
  hỏng ở máy phụ được xếp lại ghi cùng loại dòng, `xin_luc` gốc, `xep_lai: true`.
- `ghiSuKien` chỉ nhận `luc` là mốc thời gian đọc được; khác thế thì dùng giờ hiện tại. Dòng trùng tệp chuyển nhãn sang khoá
  `luc_xet: 'cong-pham-vi'`.

### Đường đo

`danh-thuc --json` thêm khoá `viec`: loại của từng việc chờ lúc gọi, kèm loại con khi có (`yeu-cau:can-nguoi`,
`yeu-cau:khac`, `cho-nguoi:permission_prompt`, `su-kien:fetch-loi`, `dot-dung`), để tách được câu chỉ chủ kho trả lời. Bản ghi của lịch 30 phút giữ câu trả ấy, nên đếm được bao
nhiêu lần gọi chỉ vì một loại. Hàng kế đọc danh sách này và dòng `xin-luot`.

### Mở rộng 30/12 — hai lỗi lượt chấm 1 tìm ra (AC-11, AC-12)

- `viecChuKho` trong `viec-cho.mjs` liệt mọi việc chỉ chủ kho xử được, cùng tập với `canAnh` của khung; chẩn đoán đưa ra ở mục
  `viec-chu-kho` (`vang`, vắng khi rỗng), và lệnh nối lại đợt lấy «việc chờ anh» từ đó thay cho `viec-cho`.
- Hook chờ người ghi dấu `da-noi/<mã>.json` khi có người gõ vào phiên của dãy mà câu `can-nguoi` còn mở. Câu có dấu thôi che
  lần rảnh: tệp chờ người được ghi kèm `con_cau: true`, và việc chờ ấy hết khi giám sát đã thức.
- Lối đã bỏ: gọi lặp tới khi câu đóng. Tin của phiên khác cũng vào phiên dãy như lời người, nên gọi lặp sẽ gọi thừa đúng kiểu
  vòng này chữa.

## Đọc thư mục đợt cũ

Thư mục của bản cũ thiếu khoá `dot_dung`, dòng `xin-luot`, khoá `ho_so`: vắng nghĩa là không có, không báo lỗi. Bản mã trong
đợt đổi ở lần chạy lại bộ phát lịch kế tiếp.

`dot.mjs` và `hinh-dang.mjs` có bản chép ở `plugins/acceptance-gate/scripts/hop-thu/`, phải bằng nhau từng byte: sửa bản gốc
rồi chép sang.

## Giới hạn đã khai

- Luật không thấy đường nền của một đợt khác trên cùng máy, vì giữa hai đợt chỉ lượt chấm có khoá chung. Trên số liệu cũ
  điều này không đổi lần gọi nào. Ngưỡng mở lại: 1 lần gọi oan vì nó.
- Thợ quên gõ lệnh đóng thì câu vẫn nằm trên bảng của chủ kho như hôm nay, nhưng chỉ gọi giám sát một
  lần cho mỗi lần dãy đứng rảnh sau đó.
- Lời dặn ở hai lệnh mở và nối lại đợt là chữ cho phiên đọc; phép đo chỉ giữ được chữ ấy, không giữ được việc phiên làm theo.

## Để người dựng tự quyết

Tên hàm phụ, chỗ đặt hằng 2 phút, câu chữ chính xác của `ly_do`, và cách sửa các bài kiểm cũ đang giữ hành vi bị đổi có chủ
đích (danh sách ở mục Notes của hợp đồng).
