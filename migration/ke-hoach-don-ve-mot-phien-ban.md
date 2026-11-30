# Kế hoạch — dọn máy và các kho về một phiên bản kit

> Viết 30/11/2026 ở phiên giữ đợt, theo lời chủ kho: «Hiện nay đang chạy nhiều phiên bản phức tạp trong việc vận hành tôi
> muốn dọn dẹp đưa về phiên bản mới nhất». **CHƯA LÀM bước nào.** Mỗi lớp dưới đây chờ lời chủ kho; lớp nào sửa cấu hình
> máy thì có sao lưu trước.

## 1. Đích

- Một chợ: `delivery-loop`, ghim một thẻ (hôm nay `v3.3.0`).
- Mọi kho có dùng kit ghim cùng thẻ ấy, ở tệp cài đặt của kho và ở CI.
- Sổ cài của máy không còn bản ghi trỏ thư mục đã mất; bộ đệm chỉ còn bản đang dùng.
- Khi có mốc mới: mọi kho nhận trong một chiến dịch, máy đổi thẻ một lần (đề xuất, chờ chủ kho xác nhận ở mục 5).

## 2. Hiện trạng (kiểm kê chỉ đọc, 30/11 khoảng 12:30)

**Máy.** Sổ cài có 107 bản ghi gói kit, thuộc hai chợ, 11 phiên bản đang nằm trong bộ đệm (2.15.0, 2.19.0, 2.33.0, 2.33.1,
2.35.0, 2.36.0, 2.37.0, 2.38.1, 3.0.0, 3.1.1, 3.3.0).

| Chợ | Bản ghi | Thư mục còn sống | Bản ghi mồ côi (thư mục đã mất) |
|---|---|---|---|
| `acceptance-gate-kit` (cũ, không ghim thẻ) | 82 | 16 | 30, ở 10 thư mục |
| `delivery-loop` (ghim `v3.3.0` từ 12:17 hôm nay) | 25 | 3 | 9, ở 2 thư mục |

Ba gói của chợ cũ còn cài ở mức người dùng (2.38.1), đang bị tắt trong cài đặt người dùng.

**Kho.** Cột «trên GitHub» đọc ở nhánh mặc định; cột «bản kéo trên máy» là thư mục chính của kho.

| Kho | Chợ đang bật | Ghim trên GitHub | Bản kéo trên máy |
|---|---|---|---|
| `onehub-inventory` | `delivery-loop` | `v3.3.0` | khớp nhánh chính; còn 3 bản ghi chợ cũ thừa |
| `delivery-loop` (bản sao `delivery-loop-main`) | `delivery-loop` | không ghim | đứng ở một nhánh cũ, sau `main` 301 commit; 9 cây làm việc |
| `crm-onehub` | `delivery-loop` | `v3.1.1` | sau nhánh `onehub` 14 commit; 6 cây làm việc; còn bản ghi chợ cũ thừa |
| Quỹ hàng | `delivery-loop` | `v3.0.0` | sau `main` 2 346 commit, tệp cài đặt trên máy còn bật chợ cũ; bản ghi cài trỏ đường cũ đã mất |
| `delivery-loop` (thư mục phiên giữ đợt, nhánh `chuyen-nha`) | chợ cũ | — | đổi khi đợt chuyển nhà đóng (từ 02/12) |
| `acceptance-gate-kit` (kho cũ, đóng băng) | chợ cũ | — | lưu trữ ở chặng II.4 |
| `policy-graph-hub` | chợ cũ | không ghim | cài 2.15.0; đang ở nhánh tính năng, có 3 tệp chưa commit |
| `aes` | chợ cũ | không ghim | cài 2.19.0 |
| `floorplanstudio` | chợ cũ | không ghim | cài 2.19.0; đang ở nhánh tính năng |
| `design-assembly` | bật ba gói `delivery-loop`, không khai chợ | — | không có bản ghi cài ở thư mục chính |

## 3. Bốn lớp việc, theo thứ tự đề nghị

### Lớp A — dọn máy (không đổi kho nào trên GitHub; đảo được bằng tệp sao lưu)

1. Gỡ 39 bản ghi mồ côi khỏi sổ cài (30 của chợ cũ, 9 của chợ mới). Sao lưu sổ trước; tiền lệ: các tệp sao lưu «dọn mồ
   côi» tháng 9 đã có trên máy.
2. Gỡ ba gói chợ cũ ở mức người dùng (đang tắt) và các bản ghi chợ cũ thừa ở Inventory và crm (hai kho đã bật chợ mới).
3. Đưa bản kéo trên máy về nhánh mặc định mới nhất: `delivery-loop-main`, `crm`, Quỹ hàng. Cả ba hiện không có tệp chưa
   commit. Không đụng các cây làm việc dưới `.claude/worktrees/`.
4. Sau bước 1–2, bộ đệm còn bản nào không bản ghi nào trỏ tới thì xoá.

Lớp này không gỡ chợ cũ và không đụng ba kho ngoài kế hoạch.

### Lớp B — hai kho trong kế hoạch lên `v3.3.0` (mỗi kho một vòng, một PR)

Đề bài đã có: `de-bai-crm-quy-hang-3-3-0.md`. **Sửa 30/11: chỉ crm.** Chủ kho: «Quỹ hàng không còn phát triển tiếp nên
bỏ nó ra khỏi danh sách chỉ mở phiên nâng cấp cho CRM» — Quỹ hàng giữ nguyên ở `v3.0.0`, không mở vòng nâng. Phiên crm mở
30/11. Sau khi PR của crm gộp: cập nhật gói theo dự án cho crm trên máy.

### Lớp C — ba kho ngoài kế hoạch rời chợ cũ

**Hoãn 30/11.** Chủ kho: «Lớp C không cần thiết khi nào phát triển tiếp nâng sau». Ba kho giữ chợ cũ và bản đang cài; kho nào
phát triển tiếp thì nâng lúc ấy, theo GUIDE §5.4 và quy trình đổi thẻ chợ đã chạy thật ở lớp A.

`policy-graph-hub`, `aes`, `floorplanstudio` đang ở kit 2.15–2.19, cách bản mới một lần đổi bố cục và đổi tên gói, khoá
(mốc 3.0.0). Mỗi kho cần một lần chuyển như crm và Quỹ hàng đã làm ở chặng II.2 (công cụ `migration/chuyen-kho/`, hướng
dẫn GUIDE §5.4), hoặc chủ kho quyết kho ấy thôi dùng kit. Ngày 21/11 chủ kho quyết «Giữ chợ cũ» vì chính ba kho này; lớp C
là việc đổi quyết định ấy. Chưa đo cỡ từng kho.

### Lớp D — gỡ chợ cũ

**ĐÃ LÀM 30/11 12:45** theo lời chủ kho «Gỡ ngay» — không đợi lớp C (xem sổ đợt cùng ngày). Đoạn «hệ quả của việc hoãn lớp C» dưới
đây hết hiệu lực. Chợ cũ tự quay lại khi mở phiên mới ở nơi còn khai nó cho tới khi II.4 xong.

**Hệ quả của việc hoãn lớp C:** chợ cũ còn ba kho bật nên CHƯA gỡ được; lớp D chờ tới khi kho cuối cùng rời chợ cũ. Bộ đệm
chợ cũ (khoảng 420 MB) ở lại tới lúc ấy.

Chỉ làm khi không còn kho nào bật chợ cũ: sau lớp C, sau khi đợt chuyển nhà đóng (thư mục phiên giữ đợt rời nhánh
`chuyen-nha`), và sau khi kho cũ lưu trữ (II.4). Khi ấy: gỡ khai báo chợ cũ khỏi cài đặt người dùng và gỡ chợ — lệnh gỡ
chợ xoá luôn mọi gói và bộ đệm 2.x, lúc ấy là điều muốn có.

`design-assembly`: kho bật ba gói kit mà không có bản ghi cài; cần chủ kho nói kho ấy có dùng kit không, rồi cài `v3.3.0`
hoặc tắt ba dòng ấy (sửa ở kho ấy, qua PR của kho ấy).

## 4. Điều không làm trong kế hoạch này

- Không gỡ chợ nào khi còn kho bật nó.
- Không sửa tệp cài đặt của một kho trực tiếp trên nhánh chính; mọi đổi ghim đi qua PR của kho ấy.
- Không đụng cây làm việc của các vòng, không xoá nhánh, không đụng kho cũ trước II.4.
- Không ghim lại hồ sơ hàng loạt ở kho nào.

## 5. Chờ chủ kho

1. Cho làm lớp A ngay hay chưa.
2. Lớp B: mở crm, rồi Quỹ hàng — lúc nào.
3. Lớp C: ba kho ngoài kế hoạch chuyển sang kit mới, hay thôi dùng kit ở kho nào.
4. `design-assembly` có dùng kit không.
5. Luật vận hành từ nay: «mỗi mốc mới, mọi kho nhận trong một chiến dịch» — xác nhận hay sửa. Luật này đổi câu «kho nhận
   mốc có chủ đích, không buộc nhận mọi mốc» của lộ trình 28/11.

## 6. Chưa kiểm

- Cỡ của lần chuyển ở ba kho ngoài kế hoạch (số khoá, số tệp phải đổi).
- Ba kho ấy còn vòng nào đang dở trên kit cũ không.
- Lệnh gỡ một bản ghi cài của thư mục đã mất bằng CLI có chạy được không; nếu không thì sửa sổ cài có sao lưu.
- Các máy khác của chủ kho (MacBook Pro) đang ở bản nào.
