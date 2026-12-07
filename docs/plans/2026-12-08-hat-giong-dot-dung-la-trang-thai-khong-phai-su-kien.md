# Hạt giống — đợt đứng là một trạng thái, còn việc chờ của giám sát chỉ đọc sự kiện

Gốc: `_acceptance/so-khoa-mot-nguon/` — hàng V2a, dãy D1 của đợt `moc-b-2911` (PR #73): ngày 01/12/2026 đơn xin lượt chấm
của hàng này nằm trong hàng chờ khi bộ phát lịch giảm tải từ 03:39Z tới 07:15Z, và người phát hiện đợt đứng là chủ kho.
Số đo lấy từ `su-kien.jsonl` và `BAO-CAO.md` trong thư mục đợt của hai đợt `moc-b-2911` và `moc-c-0212` (dưới
`.acceptance-runs/`, không nằm trong git).
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô: mở vòng khi chủ kho gọi tên. Chủ kho 08/12 ở phiên phân tích vai của phiên giám sát: «Soạn tiếp
C1 (đợt đứng) thành hạt giống». Món này là CỘNG — thêm một nguồn việc chờ cho giám sát — nên lúc mở vòng cần chủ kho phê
đích danh (ADR 0018).

Tệp này tách vế cuối của mục 1 ở `docs/plans/2026-12-01-hat-giong-khe-kit-tu-dot-moc-b-2911.md` («giảm tải quá N phút mà
có đơn đang xếp hàng thì thành việc cần người») ra khỏi phần sửa của chính mục ấy. Phần sửa — giảm tải dựa vào số đo
thay vì một cờ hệ điều hành — đã là mã `BO3` của hàng DP11 (`docs/plans/pham-vi-va-dieu-phoi-0712.md`).

## 1. Ca đã đo

Đợt `moc-b-2911`, gói 3.3.0, ngày 01/12/2026, theo sổ sự kiện của đợt:

| Giờ (Z) | Sự kiện | Mang `can_phan` |
|---|---|---|
| 03:09:55 | D1 gửi yêu cầu cần-người; tệp chờ người của D1 được ghi | có |
| 03:39:29 | `giam-tai` — «áp lực bộ nhớ mức 2» | có, đúng một lần |
| 04:58:49 | `doi-ke-hoach` | không |
| 06:06:08 | `fetch-loi` | có |
| 07:15:33 | `thieu-cho` — đơn s4 của D1: cần 16,2 GB, trống 16,2 GB | không |
| 07:15:43 | `het-giam-tai`, rồi cấp s4 cho D1 | không |

Từ dòng `giam-tai` tới dòng `het-giam-tai` là 3 giờ 36 phút. Báo cáo đợt ghi 3 giờ 38 phút, tính tới lúc giám sát ghi sổ
lách tay (07:17Z), và ghi nguyên lời chủ kho lúc phát hiện: «máy đâu tải gì». Trong cả khoảng ấy máy trống 49 %, chỗ
trống khoảng 17 GB, tốc độ đọc lại từ swap 0 MB/phút. Giữa lần cấp gần nhất trước đó (02:28Z) và lần cấp kế (07:15Z) là
288 phút không có lần cấp, nhả hay gộp nào.

Giám sát được báo lúc giảm tải bắt đầu và không được báo lần nào nữa. Báo cáo đợt ghi đây là «sai của giám sát»; mục 2
cho thấy gói không có gì để nhắc nó.

## 2. Vì sao gói không nhắc — đọc mã trên `main` ở `f7730fec` (gói `dispatch` 3.6.0)

- **Việc chờ có ba nguồn** (`plugins/dispatch/scripts/viec-cho.mjs`): yêu cầu chưa có tệp trả lời · tệp chờ người của dãy
  · sự kiện mang `can_phan` ghi SAU lúc thức gần nhất của giám sát. Nguồn thứ ba được tính là «đã xử» ngay khi giám sát
  thức sau sự kiện — thức là đủ, không cần điều sự kiện báo đã hết.
- **Giảm tải ghi sự kiện đúng một lần**, lúc chuyển trạng thái (`plugins/dispatch/scripts/phat-lich.mjs:539`). Giảm tải
  kéo dài không ghi thêm dòng nào.
- **Lịch 30′ chỉ gọi khi có việc chờ** (`plugins/dispatch/scripts/danh-thuc.mjs`): danh sách việc chờ rỗng thì hành động
  là `khong`, bất kể đợt đang chạy hay đứng.
- **Đơn nằm trong hàng chờ không phải việc chờ.** Sự kiện `thieu-cho` mang `can_phan: false`; hàng chờ chỉ sống ở
  `trang-thai.json`, một ảnh chụp ghi đè mỗi nhịp.

Ghép lại: giám sát thức một lần sau 03:39Z thì dòng `giam-tai` rời danh sách việc chờ, và từ đó tới 07:15Z không nguồn
nào trong ba nguồn còn mục nào trỏ vào việc đợt đang đứng. Việc chờ của gói đọc theo CẠNH (có điều vừa xảy ra); đợt đứng
là MỨC (một điều vẫn đang đúng). Lớp lỗi là chỗ lệch ấy, không riêng gì giảm tải.

## 3. Đồng hồ trần sẽ báo oan — số đo hai đợt

Nghiệm dễ nghĩ tới nhất là «N phút không có tiến triển thì gọi». Đếm trên sổ sự kiện của hai đợt, lấy tiến triển là một
lần cấp, nhả hay gộp, và N = 60 phút:

| Đợt | Khoảng lặng ≥ 60′ | Có khoá nặng (s4 hay đường nền) đang giữ lúc bắt đầu | Không khoá nặng |
|---|---|---|---|
| `moc-b-2911` (39 giờ) | 17 | 15 | 2 |
| `moc-c-0212` (26,5 giờ) | 9 | 5 | 4 |
| Cộng | 26 | 20 | 6 |

Hai mươi khoảng có khoá nặng là lượt chấm hay đường nền đang chạy: máy đang làm, không đứng. Sáu khoảng còn lại:

| Khoảng (Z) | Dài | Sổ sự kiện cho thấy |
|---|---|---|
| `moc-c` 02/12 06:01 → 13:06 | 425′ | 14 sự kiện chạm hạn mức — đợt chờ hạn mức đặt lại |
| `moc-c` 02/12 18:16 → 22:50 | 273′ | dãy chờ chữ ký Cổng Bằng chứng (NV2) |
| `moc-c` 03/12 00:36 → 04:22 | 226′ | có tệp chờ người |
| `moc-c` 03/12 05:52 → 07:23 | 90′ | hai tệp chờ người |
| `moc-b` 30/11 19:24 → 22:01 | 157′ | không sự kiện nào — chưa rõ; thợ thi công ở S1–S3 không giữ khoá nặng |
| `moc-b` 01/12 02:28 → 07:15 | 288′ | ca ở mục 1 |

Đồng hồ trần gọi 26 lần cho một lần đứng thật. Lọc thêm «không khoá nặng đang giữ» còn 6 lần cho một. Cả hai là thêm
đúng lớp báo động oan mà hàng DP11 đang gỡ. Thứ tách được ca thật khỏi năm ca kia là một điều kiện về trạng thái: có đơn
xin tài nguyên nằm trong hàng chờ mà tài nguyên ấy không ai giữ, và đợt không ở pha chờ đã có tên.

## 4. Hình dạng nghiệm — chưa chọn

Ghi để vòng sau khỏi nghĩ lại từ đầu; chọn là việc của S1.

- **Nguồn việc chờ thứ tư, đọc theo trạng thái.** Bộ phát lịch đã biết đủ ở mỗi nhịp: hàng chờ, khoá đang giữ, pha của
  đợt, lý do không cấp. Một đơn nằm chờ quá N phút mà tài nguyên nó xin không ai giữ, và đợt không chờ hạn mức, không
  bàn giao, không tạm dừng, là một việc chờ — và CÒN là việc chờ cho tới khi đơn được cấp hay rút, giám sát thức hay
  chưa.
- **Người nhận là giám sát trước, chủ kho sau.** `danh-thuc` đã có bậc leo thang (nhắn giám sát, quá ngưỡng thì báo chủ
  kho); nguồn mới đi nhờ bậc ấy, không thêm đường gọi người.
- **Câu nhắn mang lý do không cấp** mà bộ phát lịch đã tính (giảm tải vì gì, thiếu chỗ bao nhiêu), để giám sát phán được
  mà không phải tự chẩn đoán.
- **Ghi lúc đơn vào hàng chờ vào sổ sự kiện.** Hôm nay sổ không có dòng nào cho việc ấy, nên con số «đơn nằm chờ bao lâu»
  của ca ở mục 1 không đo lại được từ sổ (mục 6).

Phép thử hai chiều cho bất kỳ nghiệm nào, trên thư mục đợt do mã sinh: đơn nằm chờ quá ngưỡng, không ai giữ tài nguyên →
có việc chờ và còn đó sau khi giám sát thức; lượt chấm đang chạy 100 phút, dãy chờ chữ ký bốn giờ, đợt chờ hạn mức bảy
giờ → IM cả ba.

## 5. Cân trên mọi kho

- Kho không chạy đợt: không đổi gì.
- Kho chạy đợt mà không gặp ca này: thêm một nguồn việc chờ là thêm một đường đánh thức giám sát. Điều kiện ở mục 4 viết
  lỏng thì kho ấy trả giá bằng lượt thức oan — đúng lớp lỗi `BO1` của DP11. Vì thế chiều IM ở mục 4 là nửa bắt buộc của
  bài kiểm, không phải phần thêm.
- Thư mục đợt mở bằng bản gói cũ phải đọc được như trước (đường đọc-cũ).

## 6. Giới hạn của số đo

- **Sổ sự kiện không ghi lúc đơn vào hàng chờ.** Con số 3 giờ 38 phút là của báo cáo đợt; từ sổ chỉ đọc được giảm tải
  kéo 3 giờ 36 phút và đơn s4 của D1 có mặt lúc 07:15:33Z. Đơn ấy vào hàng lúc nào trong khoảng thì không đọc được.
- **Sổ không ghi các lần thức của giám sát**, nên không đếm được giám sát đã thức mấy lần trong 3 giờ 36 phút ấy. Câu
  «thức một lần là dòng `giam-tai` rời danh sách» ở mục 2 là đọc mã, không phải đo.
- **Phân loại sáu khoảng ở mục 3 dựa vào sự kiện đi kèm**, chưa đối chiếu từng khoảng với sổ thợ. Khoảng 157 phút của
  `moc-b` không có sự kiện nào và chưa rõ là gì.
- **Chỉ có một ca, ở một kho, trên một máy.** Nguyên nhân của ca ấy (cờ áp lực kẹt) là thứ `BO3` sửa. Sau DP11, hạt
  giống này đứng trên lập luận về lớp ở mục 2, không trên một ca còn tái diễn được.

## 7. Ngưỡng mở thành hàng lộ trình

Một trong hai:

- Chủ kho gọi tên.
- Ở một đợt chạy trên gói đã mang DP11, có ≥ 1 lần một đơn nằm trong hàng chờ quá 60 phút khi tài nguyên nó xin không ai
  giữ, mà người phát hiện là chủ kho chứ không phải giám sát. Đếm ở mục «lượt chủ kho phải tự vào» của `BAO-CAO.md`.

Không đạt ngưỡng nào sau hai đợt chạy trên gói đã mang DP11 thì ghi dòng ấy vào đây và để yên: `BO3` đã lấy đi nguyên
nhân duy nhất từng đo.

## Không thuộc hạt giống này

- Giảm tải dựa vào số đo, và dãy chờ chữ ký bị xếp «giăng lại» — `BO3`, `BO1` của hàng DP11.
- Giám sát tự xử khi đợt đứng (đổi ngưỡng, giao lại hàng, mở lại dãy) — thuộc bản uỷ quyền:
  `docs/plans/2026-11-27-hat-giong-uy-quyen-lat-2.md`.
- Dãy còn sống bị báo «không còn phiên sống» — mục 4 của hạt giống 01/12, khác gốc.
