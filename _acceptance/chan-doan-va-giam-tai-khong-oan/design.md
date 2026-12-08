# Thiết kế — chẩn đoán và giảm tải không oan (hàng DP11)

Hàng DP11 của đợt `va-dieu-phoi-0712`, ba mã `BO1`, `BO2`, `BO3` của `docs/plans/pham-vi-va-dieu-phoi-0712.md`. Ô Cổng
Đáng: `opportunity.md` cùng thư mục (chủ kho `build` 08/12). Bản này nằm trong thư mục hồ sơ, không ở `docs/`, vì vùng tệp
của hàng không gồm `docs/`.

## Ba lỗi, một gốc

Cả ba là cùng một lớp: một tín hiệu đứng một mình được đọc như một sự thật về trạng thái.

- `BO1` — «yêu cầu chưa có tệp trả lời» được đọc như «dãy đang chờ máy». Yêu cầu `can-nguoi` không bao giờ có tệp trả lời
  của giám sát, nên dãy đang chờ chủ kho bị xếp «giăng lại lệnh chờ».
- `BO2` — thợ được dặn «trả lời ở `tra-loi/<mã>.json`» cho mọi yêu cầu, nên giăng lệnh chờ một tệp không bao giờ đến.
- `BO3` — cờ áp lực bộ nhớ của macOS được đọc như «máy hết chỗ». Ca 01/12: cờ kẹt mức 2 từ 03:39Z tới 07:15Z, máy trống
  49 %, chỗ trống khoảng 17 GB, swap-in 0 MB/phút; lượt chấm của hàng V2a không được cấp.

## BO1 — chẩn đoán không tính yêu cầu cần-người là «còn chờ»

`tiep-tuc.mjs`, hàm `xetDay`: `conCho` hôm nay đếm mọi `yeu-cau/<dãy>-*.json` chưa có `tra-loi/` cùng tên. Sửa: yêu cầu
loại `can-nguoi` không tính. Vị từ «yêu cầu này còn chờ máy hay giám sát trả lời» đặt MỘT chỗ ở `yeu-cau.mjs` (cạnh
`xetYeuCau`, nơi đã định nghĩa `can-nguoi` → `dich: 'owner'`), `tiep-tuc.mjs` gọi nó.

- Dãy sống hoặc giữ khoá mà chỉ còn yêu cầu `can-nguoi` → `khong`. Không xếp `cho-nguoi`: bảng đợt đã đưa mọi yêu cầu
  `can-nguoi` chưa trả lời vào hàng chờ chủ kho (`khung.mjs`, `canAnh`), xếp thêm là đếm hai lần.
- Còn một yêu cầu loại khác chưa trả lời → `nhan-giang-lai` như cũ.
- Tệp yêu cầu không đọc được → vẫn tính là còn chờ (như cũ): bỏ qua tệp hỏng là để một yêu cầu thật biến khỏi chẩn đoán.

Không sửa `hook-cho-nguoi.mjs` (ngoài vùng): thông báo rảnh của thợ khi chỉ còn yêu cầu `can-nguoi` vẫn trả `cho-tra-loi`
và không ghi tệp chờ người. Hệ quả còn lại ghi ở hợp đồng (Out of scope).

## BO2 — lệnh yêu cầu nói thẳng «không chờ tệp trả lời» cho loại cần-người

Lệnh `dieu-phoi.mjs yeu-cau can-nguoi …` in mã ở dòng một như cũ, thêm dòng hai: không chờ tệp trả lời — giám sát không
trả lời loại này, chủ kho trả lời ở chính phiên của dãy; kết lượt bằng lời mời người. Câu ấy là hằng ở `yeu-cau.mjs`
(một nguồn cho lệnh và cho ca đo). Loại khác in đúng một dòng mã như cũ, từng byte: `tests/dieu-phoi/tiep-tuc.test.mjs`
ghim `'P1-1'` cho loại `khac`, và người gọi cũ đọc dòng đầu.

Chỗ in nằm ở nhánh `yeu-cau` của `plugins/dispatch/scripts/dieu-phoi.mjs` — NGOÀI vùng tệp của hàng. Cổng Phạm vi hỏi chủ
kho có mở vùng thêm tệp ấy không (Hỏi trong sổ). Không mở thì chỉ sửa câu trong khuôn `mau/LUAT.md` — đó là chữa bằng lời
dặn, và `BO2` còn nguyên ở đầu ra lệnh.

Khuôn `mau/LUAT.md`: câu «lệnh in mã yêu cầu `<dãy>-<số>`; trả lời ở `tra-loi/<mã>.json`» thêm ngoại lệ cho `can-nguoi`.

## BO3 — cờ áp lực là một phiếu, số đo bác được nó

`suc-khoe.mjs`. Hôm nay `danhGiaSucKhoe` đặt `giamTai` chỉ vì `apLuc >= ap_luc_muc`; `lich.mjs` bỏ mọi đơn khác `merge`
khi giảm tải. Lớp chặn theo chỗ trống (`vuaLan`: chỗ trống so với nhu cầu × hệ số) đã có và đứng riêng.

Luật mới, chỉ khi đợt khai `suc_khoe.ap_luc_can_so_do: true`:

- Cờ áp lực **bị bác** khi trong cùng nhịp đọc được chỗ trống (`kern.memorystatus_level` × RAM) VÀ tốc độ swap-in, và tốc
  độ swap-in không vượt ngưỡng yên — `suc_khoe.swapin_mb_phut` khi đợt khai, vắng thì `0`.
- Bị bác → cờ không đặt giảm tải; chặn từng lượt còn ở `vuaLan` như lúc không có áp lực: chỗ trống thiếu so nhu cầu đã
  hiệu chuẩn thì không cấp (sự kiện `thieu-cho`), nhu cầu chưa hiệu chuẩn thì cấp như lúc không áp lực.
- Không bị bác (swap-in vượt ngưỡng, chưa có mẫu swap-in trước — nhịp đầu —, hay không đọc được chỗ trống) → giảm tải như
  cũ.
- Nhãn «dưới tải» của lượt đang chạy (`dieuKienDuoiTai`) theo cùng luật bác: cùng một nhịp không được ra hai phán đoán trái
  nhau về cùng một cờ.
- `trang-thai.json` mang thêm trường `apLucBiBac` (mức cờ, chỗ trống, tốc độ swap-in) chỉ khi khoá bật và cờ bị bác — để
  giám sát đọc được vì sao máy không giảm tải.

Khoá vắng hay khác `true` → hành vi cũ, từng byte. Dòng đặt lý do áp lực trong `danhGiaSucKhoe` giữ nguyên từng byte, phép
bác chạy sau nó: các ca tiêm của `tests/dieu-phoi/loi/suc-khoe-nhip.test.mjs` tìm đúng dòng ấy.

### Vì sao khoá mới, và vì sao khuôn không bật (câu hỏi cho chủ kho)

Luật đợt mục 8: đổi `ap_luc_muc` ở khuôn hay đổi nghĩa của khoá ấy là mọi kho trả giá. Ba lối:

| Lối | Kho đang dựa vào cờ làm phanh | Kho bị cờ kẹt như 01/12 | Giá |
|---|---|---|---|
| (a) Khoá mới, khuôn KHÔNG bật — máy khuyên | giữ nguyên phanh tới khi tự bật | hưởng khi gói đợt của kho thêm một dòng | không ca cũ nào đổi; kho kit cần một dòng ở gói đợt kế |
| (b) Khoá mới, khuôn bật | gói đợt mới dựng từ khuôn mất phanh-cờ-một-mình | gói đợt mới hưởng ngay | các ca sức khoẻ cũ dựng đợt từ khuôn và giả swap-in 0 (vd SK-02) sẽ đỏ; phải mở vùng tệp ca cũ và sửa chúng |
| (c) Không khoá, đổi nghĩa `ap_luc_muc` | mọi đợt, kể cả đợt đang chạy, đổi luật dưới chân | mọi đợt hưởng | phạm luật «khoá vắng là hành vi cũ»; phải kèm cờ vàng |

«Kho đang dựa vào cờ làm phanh được gì, mất gì» với lối (a): được — không gì đổi khi không bật; khi bật, mất phanh trong
đúng ca cờ báo mà swap-in yên và chỗ trống đọc được — ca 01/12. Còn phanh: chỗ trống thiếu so nhu cầu đã hiệu chuẩn, và
swap-in vượt ngưỡng. Mất hẳn: lượt có nhu cầu CHƯA hiệu chuẩn chạy lúc cờ báo mà swap yên (giới hạn khai ở hợp đồng).

## Phép đo

Một tệp ca `tests/dieu-phoi/chan-doan-va-giam-tai-khong-oan.test.mjs`, tên ca «CD-<n> » = AC-<n>; `rang/chay.sh` ghim dòng
TAP. Thư mục đợt thử do mã sinh: BO1 và BO2 mở đợt bằng lệnh `mo` thật từ gói đợt khai qua cấu hình, chạy `chan-doan
--json` và `yeu-cau` bằng CLI thật; BO3 chạy `motNhip` thật của `phat-lich.mjs` với `io` giả trả đúng khuôn lệnh macOS
(bộ dựng `tests/dieu-phoi/loi/suc-khoe-chung.mjs` có sẵn). Mỗi ca mang đối chứng trên cùng thư mục đợt và ghim thông điệp.
Ca tương thích so bằng từng byte với gói ở gốc vòng lấy trọn thư mục bằng `git archive`.
