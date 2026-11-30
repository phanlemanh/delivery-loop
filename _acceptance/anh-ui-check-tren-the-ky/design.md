# Thiết kế — anh-ui-check-tren-the-ky (hàng AN1)

## Vấn đề

Người ký Cổng Bằng chứng của một hồ sơ có ui-check không thấy ảnh. Ba chỗ hở, đọc từ mã ở `cb0306df`:

1. **Trang không tự chứa.** `scripts/evidence-page.js` in `<img src="evidence/<tệp>">` — đường tương đối, chủ ý
   «không base64» ghi ở đầu tệp. Trang gửi sang máy khác (công cụ gửi tệp của phiên, thư điện tử, bản chép) mất mọi
   ảnh. Ca gốc: crm `truong-tep` vòng 3 (issue #7); Inventory dãy K dựng tay một trang tự chứa sáu ảnh (issue #4 mục 12).
2. **Thẻ không nói ảnh nào.** `scripts/gate-card.js` chỉ in «N eval ui-check đạt (E10) — xem frame ở trang bằng
   chứng». Người đọc thẻ không biết có mấy khung, tên gì.
3. **Thứ tự sai và ảnh bị giấu.** `khungAnh` của `scripts/anh-ho-so.cjs` sắp tên theo chữ: `E10-step10.png` đứng trước
   `E10-step2.png`. Trang dựng nhiều khung thành trình chiếu tự chạy — mỗi lúc một khung, không tên tệp. Mục «Bằng
   chứng» gập sẵn.

## Thiết kế

- **Bộ xét một nguồn giữ nguyên luật** (`anh-ho-so.cjs`): ảnh chỉ được tính khi là tệp có thật dưới `evidence/` của
  hồ sơ. Thêm hai thứ: (a) `khungAnh` sắp MỌI khung (kể cả ảnh khai ở `screenshot:`) theo **thứ tự tự nhiên** — phần
  số so như số (`step2` < `step10`); (b) `nhungAnh(dir, rel)` trả data URI (`data:image/png;base64,…`, kiểu theo
  đuôi) của một khung đã qua bộ xét, hoặc `null` khi không đọc được.
- **Trang bằng chứng nhúng khung** (`evidence-page.js`): mỗi khung là một `<img src="data:…">` mang `data-tep="evidence/<tệp>"`,
  đứng trong một danh sách có thứ tự hiện MỌI khung cùng lúc, chú thích «Bước i/N · `evidence/<tệp>`». Không đọc
  được tệp lúc nhúng (chỉ xảy ra khi bộ xét bị phá) → `src` tương đối như cũ, để phép đo thấy ngay. Hồ sơ có ít nhất
  một khung → mục «Bằng chứng» mở sẵn và đầu trang có thêm một khối CSS nhỏ cho danh sách khung.
- **Thẻ liệt khung** (`gate-card.js`): ngay sau dòng «Bằng chứng lớp nhìn-thấy: … đạt …» (giữ nguyên chữ — chuỗi ghim
  của hồ sơ đã ký `anh-co-that-trong-ho-so`, ca LNT7) thêm một dòng `finfo` «Khung ảnh ui-check — E10: evidence/…, …»
  liệt mọi khung của từng eval đạt theo thứ tự bước. `--extract` không đổi.
- **Không đổi byte khi không có khung.** Mọi thay đổi trên thẻ và trang chỉ chạy khi có ít nhất một khung: CSS mới
  in có điều kiện; khối CSS và mã trình chiếu cũ giữ nguyên từng byte dù danh sách khung không còn dùng chúng.
- **Tài liệu** `commands/acceptance-card.md` bước 6: trang nhúng ảnh, gửi riêng một tệp là đủ; bỏ câu «CSS slideshow».

## Lựa chọn đã loại

| Lối | Vì sao loại |
|---|---|
| Giữ `src` tương đối, thêm cờ `--nhung` | Mặc định vẫn mất ảnh khi gửi đi — đúng ca gốc; phiên phải nhớ cờ. |
| Nhúng có trần dung lượng | «Hiện đủ tám ảnh» của ngưỡng không còn đúng khi vượt trần; tám ảnh thật ~490 KB. Trang nặng thêm là giá đã khai (Notes). |
| Giữ trình chiếu, thêm tên tệp | Mỗi lúc một khung, tự chạy — người ký không «thấy ngay» khung cần xem. |
| Sửa dòng «đạt — xem frame» cũ | Đổi chuỗi ghim của hồ sơ đã ký; thêm một dòng mới đạt cùng mục tiêu. |
| Nhúng cả ảnh vào thẻ | Ngưỡng chỉ đòi thẻ liệt đường; thẻ là trang quyết, ảnh sống ở trang bằng chứng. |

## Cân trên mọi kho

Kho không có ui-check: thẻ, `--extract`, trang giống từng byte. Kho có ui-check: trang nặng thêm đúng cỡ các ảnh
(base64 ≈ 4/3), đổi lại trang chép hay gửi đi vẫn đủ ảnh; thẻ có thêm một dòng. Không ai đọc `src` tương đối của trang
(trang là lớp trình bày, mọi bên đọc máy đọc `evidence-report.md`).

## Đo

Ca LNT11–LNT14 trong `tests/plugins/lop-nhin-thay.test.mjs` (kho thử do code sinh, ảnh có bytes khác nhau từng
khung); LNT7/LNT9 sẵn có đổi phép so `src` thành quan hệ «ảnh nhúng bằng bytes tệp có thật». LNT8 thu phép so byte
của fixture `anh-that` (có khung — vòng này đổi nó theo thiết kế) về `--extract`; sáu fixture không khung giữ so cả
ba đầu ra. Mẫu nhìn: `_acceptance/anh-ui-check-tren-the-ky/rang/dung-mau.mjs` dựng hồ sơ tám khung có hình khác nhau.
