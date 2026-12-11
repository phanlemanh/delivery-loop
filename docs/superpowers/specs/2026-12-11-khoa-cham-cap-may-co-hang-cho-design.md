# Khoá chấm cấp máy có hàng chờ theo giờ xin — thiết kế (NM3, mã `KC1`)

Hồ sơ: `_acceptance/khoa-cham-cap-may-co-hang-cho/` · hàng NM3 của `docs/plans/lo-trinh-kit.json` · bản phạm vi
`docs/plans/pham-vi-nhieu-may-gop-chung-1012.md` (mục NM3) · hạt giống
`docs/plans/2026-12-09-hat-giong-khe-kit-tu-dot-va-dieu-phoi-0712.md` (mục A).

## 1. Cơn đau

Một máy chạy hai đợt Điều phối – Thợ thì hai đợt dùng chung một khoá chấm cấp máy. Khoá ấy không có hàng chờ: ai tạo
thư mục khoá trước thì được. Mỗi nhịp, bộ phát lịch của đợt đang giữ nhả khoá rồi cấp phát ngay sau; hễ nó còn một đơn
chấm thì nó lấy lại khoá trong chính nhịp ấy. Đợt kia không có khe nào, dù đơn của nó xin trước. Đợt `va-dieu-phoi-0712`
đo bốn quãng chờ 48–344 phút và mười một lần «nhả rồi lấy lại» khi đợt kia đang chờ.

## 2. Nghiệm

Hàng chờ theo giờ xin giữa các đợt cùng máy, dựng bằng **dấu chờ** đặt cạnh khoá máy.

### 2.1 Dấu chờ

- Chỗ: `<thư mục khoá máy>/cho-s4/<mã đợt>.json`; `<mã đợt>` là 16 ký tự đầu của sha1 đường thật của thư mục đợt.
  Thư mục `cho-s4` chỉ được tạo khi có dấu chờ đầu tiên.
- Nội dung: `{ kho, dot, xin_luc, ghi_luc }` — `xin_luc` là giờ xin của đơn mà đợt muốn cấp kế; `ghi_luc` là giờ nhịp
  vừa ghi.
- Mỗi đợt chỉ ghi và gỡ dấu của CHÍNH nó, mỗi nhịp một lần, sau bước cấp phát:
  nhịp này có một đơn chấm đứng chờ khoá máy → ghi (hoặc ghi lại, làm mới `ghi_luc`); không có → gỡ.
  Đợt tạm dừng, đợt đang giảm tải, đợt chờ hạn mức đặt lại không xét đơn chấm nên không ghi dấu, và dấu cũ của nó tự mất
  (AC-6 đo cả bốn hàng).
- Chỉ đợt mở từ gói mới có dấu chờ — đúng tập đợt đang dùng khoá máy (sổ `dieu-phoi-mo-dot-mot-lenh`, dòng 4).

### 2.2 Luật lấy khoá

Trước khi lấy khoá máy cho một đơn chấm, bộ phát lịch đọc dấu chờ SỐNG của các đợt khác:

1. Có dấu chờ xin sớm hơn đơn này → không lấy khoá ở nhịp này (nhường), đơn ở lại hàng, đợt ghi dấu chờ của mình.
2. Không có → lấy khoá như trước (`mkdir`); không được vì đợt khác đang giữ → đơn ở lại hàng, đợt ghi dấu chờ.

Hai đơn cùng giờ xin: đợt có đường thư mục đứng trước theo thứ tự chữ đi trước — luôn có đúng một bên được đi.
Tệp dấu không đọc được (rỗng, cụt, giờ xin không phải một giờ) hay đơn không có giờ xin đọc được thì bỏ qua phép so ấy
và hành xử như bản trước; nhịp không ném lỗi, tệp dấu để nguyên cho chủ nó ghi lại. Không có đường nào làm hai đợt cùng
nhường mãi (AC-6, hàng e–g).

Luật này phủ luôn ca «đợt vừa nhả»: nhịp nó nhả, đơn kế của nó xin muộn hơn dấu chờ của đợt kia nên nó nhường; đợt kia
lấy khoá ở nhịp kế của mình (nhịp mặc định 5 giây).

### 2.3 Dấu chờ sống hay chết

Dấu chờ chỉ được tính khi cả ba điều đúng — hai điều đầu là đúng luật thu hồi khoá máy đang có (`thuHoiMayChet`):

- thư mục đợt của dấu còn;
- liên kết «đợt hiện tại» của kho ấy còn trỏ đúng đợt đó (đợt chưa đóng);
- `ghi_luc` không cũ quá 60 giây — bộ phát lịch của đợt ấy còn chạy. 60 giây là hằng số đang dùng cho thư mục khoá rỗng
  (`KHOA_TRONG_MS`), không thêm số mới.

Dấu của đợt đã vắng hay đã đóng thì đợt nào thấy cũng gỡ. Dấu cũ quá 60 giây thì bỏ qua mà không gỡ: bộ phát lịch của
chủ nó sống lại thì ghi tiếp hoặc tự gỡ. Hướng hỏng là hướng cũ: dấu bị coi là chết oan thì đợt kia lấy lại khoá như
hôm nay, không ai đứng mãi.

### 2.4 Sổ sự kiện — đường đo

Lúc dấu chờ của một đợt được TẠO (không phải lúc ghi lại), sổ sự kiện của đợt ấy nhận một dòng:

```
{"loai":"cho-may","phien":"<dãy>","slug":"<hồ sơ>","xin_luc":"<giờ xin>","vi":"dang-giu|xin-truoc","kho":"<kho đang giữ hoặc xin trước>","can_phan":false}
```

Quãng chờ khoá máy của một đơn = giờ của dòng `cap` khoá chấm kế tiếp trừ giờ của dòng `cho-may`, đọc trong sổ của chính
đợt chờ. Số lần một đợt nhường = số dòng `cho-may` mang `vi: "xin-truoc"` trong sổ của nó. Máy chỉ có một đợt không
bao giờ có dòng này.

### 2.5 Chỗ sửa

| Tệp | Sửa gì |
|---|---|
| `plugins/dispatch/scripts/may.mjs` | thêm đọc dấu chờ sống của đợt khác (kèm gỡ dấu của đợt chết), tìm dấu xin trước một giờ xin, ghi và gỡ dấu của chính đợt |
| `plugins/dispatch/scripts/phat-lich.mjs` | `capPhat`: xét dấu xin trước rồi mới `giuMay`; ghi lại đơn đứng chờ vào `may.dau`. Nhịp: sau cấp phát, cập nhật dấu của chính đợt và ghi dòng `cho-may` khi dấu mới được tạo |
| `tests/dieu-phoi/khoa-cham-cap-may-co-hang-cho.test.mjs` | tệp ca mới, tên ca mở đầu bằng mã tiêu chí |

Không khoá cấu hình, không cờ lệnh, không đổi dạng tệp nào đang có.

## 3. Cân trên mọi kho

- **Kho chỉ chạy một đợt trên máy:** không có dấu chờ nào, thư mục `cho-s4` không được tạo, sổ sự kiện và trạng thái
  bằng từng byte với bản trước (AC-4 đo bằng chính bản gói ở gốc vòng).
- **Hai đợt cùng bản mới:** hàng chờ theo giờ xin. Đợt đang được lợi vì giữ khoá liên tục mất phần lợi ấy.
- **Một đợt bản cũ, một đợt bản mới:** đợt bản cũ không ghi và không đọc dấu chờ, vẫn lấy và nhả khoá như trước, kể cả
  lấy lại ngay khi đợt bản mới đang chờ; đợt bản mới chịu như hôm nay. Thư mục `cho-s4` không làm bản cũ lỗi (AC-5).
- **Hành vi cũ ai đang dựa:** ca DP2-10 «hai kho» của `tests/dieu-phoi/mo-dot.test.mjs` (A giữ → B chờ, A nhả → B được)
  vẫn đúng nguyên văn; `trang-thai.cho_may` vẫn là kho mà đợt đang chờ.

## 4. Giới hạn khai ngay

- **«Không đợt nào chờ quá một lượt của đợt kia» đúng khi đợt kia không có đơn nào xin TRƯỚC.** Hàng chờ theo giờ xin
  nghĩa là đợt kia còn k đơn xin trước thì đợt này chờ k lượt. Bản phạm vi đã gạt lối «công bằng theo lượt». Số k của
  bốn quãng đã đo chưa đo; chặn trên theo cấu trúc là 2 × số dãy của đợt kia (mỗi dãy nhiều nhất một đơn chấm và một đơn
  ghim lại đang xếp).
- **Hai đợt cùng xin lần đầu trong một nhịp, lúc khoá đang trống:** chưa bên nào có dấu chờ, bên `mkdir` trước được,
  dù đơn của nó xin muộn hơn. Lệch tối đa một lượt, một lần; từ lượt kế là theo giờ xin.
- **Đợt đóng mà không chạy thêm nhịp nào:** dấu của nó còn tới khi một đợt khác thấy và gỡ (liên kết đợt đã đổi), hoặc
  bị bỏ qua sau 60 giây.
- **Khoá của máy chấm phụ** (`phu-<tên>`) cùng hình dạng không hàng chờ; vòng này không chạm.
- **Chữ trên bảng đợt** vẫn là «kho đang giữ» cả khi đợt đang nhường cho một đơn xin trước (`bang.mjs`, `mo-hinh.mjs`
  ngoài vùng của hàng).

## 5. Đã gạt

- «Đợt vừa nhả bỏ một nhịp» và «đơn ngắn đi trước» — gạt ở bản phạm vi.
- Ghi dấu chờ TRƯỚC khi thử lấy khoá (báo trước rồi mới xét): bịt được ca hai đợt cùng xin lần đầu, nhưng máy một đợt sẽ
  có thư mục `cho-s4` và tệp dấu sinh rồi mất ở mỗi lần cấp — phạm điều «một đợt thì không đổi byte».
- Dùng `nhip_cuoi` trong `trang-thai.json` của đợt kia làm dấu sống: phải đọc tệp trạng thái của đợt khác, mà dạng tệp ấy
  theo bản gói của đợt kia. Dấu chờ tự mang `ghi_luc` nên chỉ đọc đúng tệp mình định nghĩa.
- Gỡ dấu chờ trong lệnh đóng đợt (`dieu-phoi.mjs`, ngoài vùng): luật sống/chết ở 2.3 đã phủ.
