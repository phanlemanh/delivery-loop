# Hạt giống — vệ sinh trước ghim ghi đè bản `.env*` đã cất khi chỗ cũ có tệp mới

Gốc: `_acceptance/lenh-gop-di-tron-duong/` — mục Ngoài-15 ở Cổng Bằng chứng của hồ sơ (`review-findings.md`, phát hiện
của lượt chấm 2, mang sang lượt 3); chủ kho chọn «mở hợp đồng mới» ở dòng sổ `d-20261209T002816Z-44`.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô: mở vòng khi chủ kho gọi tên. Phiên giám sát của đợt `va-dieu-phoi-0712` ghi tệp này theo việc
phụ D1-5 của đợt, sau khi PR #107 gộp.

## 1. Phát hiện ở Cổng Bằng chứng

`plugins/dispatch/scripts/ve-sinh-ghim.mjs` cất tạm mọi tệp `.env*` git không theo dõi vào
`<git-dir>/ve-sinh-ghim/env/` trước lệnh ghim rồi trả lại sau. Lượt trước bị giết giữa chừng thì bản cất còn nằm đó, và
lượt sau trả nó về trước khi dọn. Bản phát hiện ghi: nếu chỗ cũ đã có một tệp mới, bản cất cũ bị xoá âm thầm dù lệnh
báo là giữ.

Phiên giám sát đọc lại mã ở nhánh chính (commit `a21f4ca64`) và thấy đúng chuỗi ấy trong một lượt gọi `veSinhGhim`:

1. Dòng 151 gọi `traLai`. Với mỗi tệp còn cất, nếu chỗ cũ đã có tệp thì hàm in «chỗ cũ đã có tệp — giữ bản cất ở …» và
   bỏ qua (dòng 74–77). Lời chú ở dòng 69 nói ý định: «giữ cả hai».
2. Dòng 153 gọi `donRac`. Hàm cất tệp `.env*` đang ở chỗ cũ bằng `fs.renameSync(<chỗ cũ>, <chỗ cất>)` (dòng 92).
   Chỗ cất của tệp mới trùng đường với bản cất cũ vừa được «giữ», và `renameSync` ghi đè không báo.
3. Khối `finally` (dòng 163–165) trả tệp mới về chỗ cũ.

Kết thúc lượt: tệp mới còn nguyên, bản cất cũ mất, và dòng thông báo duy nhất về nó nói rằng nó được giữ.

**Chưa tái hiện bằng một lượt chạy.** Mục gốc chưa qua bác bỏ đối kháng; phần trên là đọc mã.

## 2. Vì sao đáng ghi dù hiếm

- Tệp `.env*` không theo dõi thường mang khoá bí mật của máy ấy; không có bản thứ hai trong git để lấy lại.
- Mất trong im lặng, và lời máy in ra nói điều ngược lại. Người đọc dòng «giữ bản cất ở …» sẽ không đi tìm bản sao khác.
- Điều kiện để xảy ra hẹp: lượt trước bị giết giữa lệnh ghim (tín hiệu không bắt được), VÀ trước lượt sau có người hay
  công cụ tạo lại tệp cùng tên ở chỗ cũ. Bước 1 của chính bộ vệ sinh sinh ra để chữa vế đầu; vế sau là việc người làm
  tự nhiên khi thấy tệp cấu hình biến mất.

## 3. Hình dạng nghiệm — ghi để cân, chưa chọn

- **Không ghi đè ở chỗ cất.** `donRac` thấy chỗ cất đã có tệp cùng đường thì đổi tên bản cũ kèm dấu thời gian trước khi
  cất bản mới; lời báo nêu cả hai đường.
- **Hoặc dừng trước khi dọn.** Còn bản cất mà chỗ cũ đã có tệp thì thoát với mã riêng và một dòng chỉ việc, không chạy
  lệnh ghim. Đắt hơn cho lượt ghim, rẻ hơn cho dữ liệu.

Răng cho cả hai: ca dựng bản cất và tệp mới bằng mã trong chính lần chạy, khẳng định nội dung CẢ HAI còn sau lượt; kèm
đối chứng dương (không có tệp mới ở chỗ cũ thì bản cất về đúng chỗ).

## 4. Cân trên mọi kho

- Kho không có tệp `.env*` ngoài git: không đi qua đường này.
- Kho có: hành vi bình thường (cất → ghim → trả) không đổi ở nghiệm đầu. Nghiệm sau thêm một lối thoát mới cho lượt
  ghim; kho nào dựa vào «lượt ghim luôn chạy tới lệnh» sẽ thấy khác.

## 5. Giới hạn của số đo

- Đọc mã, chưa chạy. Số lần xảy ra đếm được ở kho kit và trong sổ các đợt: 0.
- Mức «vừa» là của bản phát hiện, chủ kho chưa cân lại.

## 6. Ngưỡng mở thành hàng lộ trình

**≥ 1 lượt ghim in dòng «chỗ cũ đã có tệp — giữ bản cất ở …» trong một đợt thật.** Dòng ấy là dấu hiệu duy nhất máy để
lại; thấy nó nghĩa là bản cất cũ đã bị ghi đè ở chính lượt đó. Đếm hôm nay: 0.

**Người hưởng nếu làm:** người giữ máy chạy lượt ghim — tệp cấu hình mang bí mật của họ không mất vì một lượt bị ngắt.

## Không thuộc hạt giống này

- Năm mục về máy chấm phụ cùng Cổng Bằng chứng: hạt giống
  `2026-12-09-hat-giong-may-cham-phu-khi-hong-va-khi-ap-ket-qua.md`.
- Chọn nghiệm nào ở mục 3: chưa chọn.
