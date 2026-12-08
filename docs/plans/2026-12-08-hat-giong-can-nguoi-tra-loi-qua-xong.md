# Hạt giống — yêu cầu cần-người có hai đường trả lời, không đường nào khép vòng ở cả hai phía

Gốc: `_acceptance/chan-doan-va-giam-tai-khong-oan/` — mục Ngoài-1 ở Cổng Bằng chứng của hồ sơ (`review-findings.md`,
phát hiện của lượt chấm 1, mang sang lượt 2); chủ kho chọn «mở hợp đồng mới» ở dòng sổ `d-20261208T143113Z-20`.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô: mở vòng khi chủ kho gọi tên. Phiên giám sát của đợt `va-dieu-phoi-0712` ghi tệp này theo việc
phụ D2-4 của đợt, sau khi PR #104 gộp.

## 1. Phát hiện ở Cổng Bằng chứng

Hồ sơ `chan-doan-va-giam-tai-khong-oan` (mục BO1, BO2) dạy thợ rằng yêu cầu `can-nguoi` không có tệp trả lời:

- `plugins/dispatch/scripts/mau/LUAT.md` dòng 55: «`can-nguoi` không có tệp trả lời — chủ kho trả lời trong phiên của
  dãy, nên đừng giăng lệnh chờ cho nó.»
- `plugins/dispatch/scripts/yeu-cau.mjs` dòng 10 (`CAU_KHONG_CHO_TRA_LOI`): lệnh `yeu-cau can-nguoi` in câu ấy làm dòng
  hai, ngay sau mã yêu cầu (`dieu-phoi.mjs` dòng 451).

Cùng gói, đường trả lời bằng tệp vẫn sống cho đúng loại yêu cầu ấy:

- `plugins/dispatch/scripts/tin.mjs`, hàm `dapYeuCauCu`: giám sát gõ `tin XONG <mã> "<câu trả lời>"` thì máy ghi
  `tra-loi/<mã>.json` với `ket_qua: da-tra-loi`, `boi: giam-sat`. Hàm không phân biệt loại yêu cầu.
- Bảng lệnh của chính `LUAT.md` (dòng 112) vẫn mời giám sát đáp yêu cầu mã `<dãy>-<số>` bằng lệnh ấy.

Lượt chấm đọc hai chỗ này là trái nhau: khi chủ kho trả lời qua giám sát, câu trả lời nằm ở một tệp mà thợ đã được dặn
là không có. Mức vừa; không mất dữ liệu, chủ kho nhắc lại trong phiên của dãy là gỡ được.

## 2. Mặt kia của cùng gốc — đo ở đợt `va-dieu-phoi-0712` (gói 3.6.0)

Khi chủ kho trả lời đúng đường được dạy (gõ trong phiên của dãy), không lệnh nào ghi `tra-loi/<mã>.json`. Sổ việc chờ
của giám sát đọc «yêu cầu chưa có tệp trả lời» (`viec-cho.mjs` dòng 31, 51), nên yêu cầu ấy mở mãi.

| Yêu cầu | Ghi lúc (08/12, UTC) | Chủ kho trả lời | Tệp trả lời lúc 18:00Z |
|---|---|---|---|
| D1-1 | 09:30:09 | trong phiên D1, trước 09:57 | không có |
| D2-1 | 09:32:46 | trong phiên D2, trước 09:57 | không có |
| D1-2 | 09:38:44 | trong phiên D1, trước 09:57 | không có |
| D1-3 | 09:48:32 | trong phiên D1, 14:30:58 | không có |

- Chín nhịp thức liên tiếp của giám sát (09:57Z → 17:58Z) đều đếm bốn yêu cầu này là việc chờ («4 việc chờ — cũ nhất:
  D1 xin can-nguoi»). Từ 14:31Z cả bốn đã được trả lời; con số không đổi.
- Lệnh đánh thức lấy chính con số ấy làm lý do gọi giám sát («4 việc chờ, giám sát thức cũ hơn 40′»), khoảng một giờ
  một lần suốt đợt.
- Bốn yêu cầu còn lại của đợt (ba `cham-tep`, một `viec-phu`) đều có tệp trả lời và rời sổ đúng lúc.
- Giám sát không đóng bốn mục kia được bằng đường sẵn có mà không ghi một câu trả lời nó không viết: `tin XONG` đòi
  câu trả lời và ghi `boi: giam-sat`. Luật riêng của đợt (mục 30) cấm ghi trả lời giả, nên bốn mục nằm nguyên.

Lớp này đã được một kho tiêu thụ báo ở `2026-11-29-hat-giong-goi-phan-hoi-2-37-0-onehub-invest.md` (dòng 7: «`xem` vẫn
đếm chờ người sau khi yêu cầu `can-nguoi` đã được trả lời»), lúc ấy ghi «chưa đối chiếu hết». Số đo trên là lần đối
chiếu đầu ở kho kit.

## 3. Gốc chung

Một yêu cầu `can-nguoi` có hai đường trả lời, mỗi đường chỉ khép một phía:

| Đường trả lời | Thợ nhận được | Sổ của giám sát khép |
|---|---|---|
| Chủ kho gõ trong phiên của dãy | có | không — không ai ghi tệp trả lời |
| Giám sát `tin XONG <mã>` | không chắc — thợ được dặn không có tệp | có |

BO1 và BO2 sửa đúng phía thợ (không giăng lệnh chờ một tệp sẽ không tới) và không đổi phía sổ. Hồ sơ ấy không sai trong
phạm vi của nó; quyết «yêu cầu cần-người được trả lời ở đâu và ai ghi nó đã xong» nằm ngoài phạm vi, nên chủ kho tách ra.

## 4. Hình dạng nghiệm — ghi để cân, chưa chọn

1. **Một đường duy nhất: chủ kho trả lời trong phiên của dãy, thợ ghi lại.** Thợ nhận câu trả lời thì gọi một lệnh
   đóng yêu cầu của chính mình (chép nguyên câu chủ kho gõ, `boi` là chủ kho). `tin XONG` từ chối mã thuộc loại
   `can-nguoi` kèm câu chỉ đường. Sổ khép đúng lúc; lời dạy ở `LUAT.md` thành đúng trọn.
2. **Giữ hai đường, nối phía thợ.** Thợ không giăng lệnh chờ nhưng đọc `tra-loi/<mã>.json` ở mỗi lần thức; câu ở
   `LUAT.md` đổi thành «không chờ, nhưng có thể có». Không gỡ mặt ở mục 2.
3. **Sổ việc chờ thôi đếm `can-nguoi` sau một dấu của dãy** (dãy qua cổng, hoặc sự kiện kế của dãy sau yêu cầu). Suy
   ra «đã trả lời» từ hành vi; có thể sai khi dãy đi tiếp việc khác trong lúc câu còn treo.

Nghiệm 1 trừ một đường và thêm một lệnh nhỏ; nghiệm 2 và 3 giữ nguyên bề mặt và thêm luật đọc. Cả ba chạm khuôn
`LUAT.md` giao cho mọi đợt, nên đi qua một vòng có Cổng Phạm vi.

## 5. Cân trên mọi kho

- Kho không dùng gói Điều phối: không chạm.
- Kho chạy đợt một dãy, chủ kho ngồi cùng: mặt ở mục 1 gần như không gặp (chủ kho trả lời thẳng trong phiên); mặt ở
  mục 2 vẫn gặp ở mọi yêu cầu `can-nguoi`.
- Hành vi cũ có ai đang dựa: giám sát của đợt đang chạy có thể đã quen đáp `can-nguoi` bằng `tin XONG`. Nghiệm 1 đổi
  lệnh ấy từ «ghi» sang «từ chối kèm chỉ đường» — đổi mặc định, mọi kho trả giá một lần đọc câu báo.
- Đường đọc-cũ: thư mục đợt mở trước bản sửa còn yêu cầu `can-nguoi` không tệp trả lời; bộ đọc phải nhận chúng như hôm
  nay (cờ vàng, không đỏ).

## 6. Giới hạn của số đo

1. Một đợt, hai dãy, một ngày, bốn yêu cầu. Chủ kho ngồi cùng suốt đợt.
2. Mặt ở mục 1 chưa xảy ra lần nào ở đợt này: giám sát không đáp yêu cầu `can-nguoi` nào bằng `tin XONG`. Nó là phát
   hiện đọc mã của lượt chấm, chưa có ca ngoài đời.
3. Đợt chạy trên bản chép 3.6.0, tức trước BO1 và BO2. Sau PR #104, lệnh nối lại không còn xếp dãy vào «giăng lại lệnh
   chờ» vì yêu cầu `can-nguoi`; con số việc chờ thì `viec-cho.mjs` vẫn đếm như cũ (đọc mã trên `main` ở `580d242b1`,
   chưa chạy một đợt nào trên bản mới).
4. Giờ chủ kho trả lời ba câu đầu chỉ biết «trước 09:57Z» (dòng đầu của sổ báo oan trong báo cáo đợt); báo cáo đợt nằm
   ngoài git.

## 7. Ngưỡng mở thành hàng lộ trình

**≥ 1 lần thợ đứng chờ hoặc đi tiếp sai vì một câu trả lời `can-nguoi` đã nằm ở `tra-loi/<mã>.json` mà nó không đọc**
(mặt ở mục 1 — đếm hôm nay: 0), **hoặc ≥ 2 đợt nữa đóng với yêu cầu `can-nguoi` đã được trả lời mà sổ còn đếm**
(mặt ở mục 2 — đếm hôm nay: 1 đợt, 4 yêu cầu).

**Người hưởng nếu làm:** chủ kho và phiên giám sát — con số «việc chờ anh» trên khung đợt chỉ còn việc thật, và lệnh
đánh thức thôi gọi giám sát vì việc đã xong.

## Không thuộc hạt giống này

- Báo oan «mo-chip» và «giăng lại lệnh chờ» của lệnh nối lại: phần đã làm ở hồ sơ gốc, phần còn lại vào hạt giống khe
  của đợt lúc đóng đợt.
- Câu hỏi giám sát tự ghi bằng lệnh `hoi` (kiểu `hoi-chu-kho`): đã có lệnh đóng riêng `hoi-xong`.
- Chọn nghiệm nào trong ba nghiệm ở mục 4: chưa chọn.
