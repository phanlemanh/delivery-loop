# Thiết kế — Thẻ Cổng Phạm vi nói thật về thứ tự

Hồ sơ: `_acceptance/the-cong-pham-vi-noi-that-thu-tu/`. Ô cơ hội: `opportunity.md` cùng thư mục. Hạng T2 (không chạm
`plugins/acceptance-gate/lib/**`, móc hay lưới trước-gộp). Loại: CỘNG — chủ kho phê đích danh ở Cổng Phạm vi.

## 1. Vấn đề trong một đoạn

Thẻ Cổng Phạm vi của một hàng trong đợt Điều phối – Thợ không đọc hai điều máy đã biết: (a) hàng này còn chờ hàng nào chưa
gộp — hàng đợi ghi `sau`, bảng đợt ghi hàng đã gộp; (b) hàng này cùng chạm tệp giao diện nào với hàng đang mở khác mà tệp ấy
không thuộc nhóm khuôn nào — hàng đợi ghi vùng của từng hàng, bản đồ khuôn ghi nhóm nhận tệp. Ca 29/11 ở onehub-inventory: bốn
hàng cùng vẽ lên hồ sơ căn ngoài bản đồ, một hàng còn chờ «Tin rao» chưa gộp; thẻ im, chủ kho hỏi bốn câu ngoài cổng.

## 2. Hình dạng

Một bộ đọc mới, chỉ đọc: `plugins/acceptance-gate/scripts/thu-tu-dot.cjs`, hàm `theCong1({ root, slug })` trả `null` hoặc
`{ khoa, co }`. Thẻ Cổng Phạm vi (`gate-card.js`, nhánh Cổng 1) gọi nó trong `try`, đẩy từng mục `co` vào khối ĐÃ CÓ «Cần chú
ý trước khi duyệt», và — chỉ khi kết quả khác `null` — thêm khoá `thu_tu_dot` vào `--extract`. Bộ đọc đọc thẳng
`hang-viec.json` và `trang-thai.json` của thư mục đợt, không gọi lệnh của lõi đợt (Hỏi-3: lối gọi lõi một nguồn sự thật hơn,
giá là tiến trình con mỗi lần dựng thẻ và thẻ phụ thuộc bản lõi trong thư mục đợt).

### 2.1 Khi nào trả `null` (thẻ không đổi một byte)

- Kho không có thư mục đợt: không có liên kết `.acceptance-runs/dieu-phoi-hien-tai` ở gốc kho chính (giải bằng
  `git rev-parse --git-common-dir`, như `trong-dot.mjs` và `tro-ly-quyet-dinh.cjs`). Tên liên kết là hằng `TEN_LIEN_KET` —
  ca đo so nó với hằng cùng tên của `plugins/dispatch/scripts/dot.mjs`.
- Hàng đợi của đợt không có hàng mang `slug` này.
- Hồ sơ đã khép (hợp đồng không ở `draft`): trạng thái đợt là trạng thái SỐNG, thẻ đã khép không còn quyết định nào chờ.

### 2.2 Dòng (a) — «còn chờ»

Với mỗi phần tử của `sau` của hàng: tìm hàng đích theo mã rồi theo slug (đúng luật `chonHangKe` của `lich.mjs`). Hàng đích
đã gộp ⟺ slug của nó có trong `gop_da_bao` của `trang-thai.json` (bộ phát lịch thêm vào tập này khi một hàng lần đầu sang gộp
— chỗ duy nhất tập đã gộp được lưu). Hàng chưa gộp vào dòng, kèm tình trạng: «đang làm ở dãy X» / «đã ký, chưa gộp» (bảng
đợt `day[]`) / «chưa mở». Một cờ vàng:

> Còn chờ: 3h «tin-rao-giu-gia-tri-rieng» — đang làm ở dãy R. Hàng này không gộp được trước các hàng ấy (bảng đợt, nhịp 13:41).

Biên, không im: `sau` trỏ mã không có hàng → «… — không có hàng mang mã này». Bộ phát lịch ghi `gop_da_bao` ở MỌI nhịp
(mảng rỗng khi chưa hàng nào gộp), nên tập rỗng nghĩa là «chưa hàng nào gộp» — mọi hàng chờ vào dòng. Chỉ khi chưa có
`trang-thai.json` (đợt mới, bộ phát lịch chưa chạy nhịp nào) hoặc tệp không có khoá ấy → «chưa biết đã gộp chưa — bộ phát
lịch chưa chạy nhịp nào», và dòng (b) không tính (chưa biết hàng nào đang mở). Hàng chờ đã gộp hết → không dòng.

### 2.3 Dòng (b) — cùng tệp giao diện ngoài bản đồ khuôn

Chỉ tính khi kho có bản đồ khuôn (`design/patterns/`, đọc bằng `ban-do-khuon.cjs`) VÀ khai `design.surface_globs`; thiếu một
trong hai → không có dòng (b), không cờ. «Tệp giao diện ngoài bản đồ» theo ĐÚNG luật bước chấm khuôn đang dùng
(`design-floor-khuon.mjs`, `chamKho`): khớp `design.surface_globs` và không thuộc nhóm nào có `don_vi: man`. Bộ đọc GỌI
CHÍNH `docThuMuc` + `nhomCuaTep` của `ban-do-khuon.cjs` (gồm luật «khai tệp rời nhóm» của `ngoai_le`) và đọc
`design.surface_globs` bằng cùng `resolveConfigList` — không chép luật; ca đo so tập tệp của bộ đọc với tập bước chấm đếm.

Hàng đang mở khác = mục `day[]` của `trang-thai.json` có `hang` khác slug này và `tien_do` là `dang` hay `ky`. Tập tệp =
`git ls-files` của cây đang trình, giữ tệp khớp ít nhất một glob vùng của hàng này VÀ ít nhất một glob vùng của hàng kia (bỏ
glob dưới `_acceptance/`), rồi lọc «giao diện ngoài bản đồ». Khớp glob bằng bản chép đúng `khop` của
`plugins/dispatch/scripts/glob.mjs` — cùng nghĩa với phép xét trùng tệp của bộ phát lịch; ca đo so hai bản trên một ma trận.
Mỗi hàng kia có tệp chung → một cờ đỏ:

> Cùng tệp giao diện ngoài bản đồ khuôn với hàng 12 «them-can» (dãy P, đang làm): <n> tệp — <tệp 1>, <tệp 2>, <tệp 3>
> … Chọn một trước khi dựng màn: tạo nhóm khuôn cho bề mặt này trước (một tệp trong design/patterns/), hoặc chỉ định một hàng
> làm chủ tệp — hàng kia chờ nó gộp.

Tên tệp in tối đa ba, xếp theo số hàng đang mở cùng chạm (nhiều trước), rồi theo chữ. Đây là chỗ nối sự kiện «trùng tệp lúc
Cổng Phạm vi» (hôm nay chỉ báo, chỉ mang cặp glob) với phép đếm «tệp giao diện ngoài bản đồ» của bước chấm khuôn: cùng hai
nguồn, đọc lúc trình thẻ, ra tệp thật thay vì cặp glob.

### 2.4 Lỗi

Đọc hỏng (JSON hỏng, `git ls-files` lỗi, bộ đọc bản đồ ném) → MỘT cờ vàng «không dựng được dòng thứ tự đợt: <lý do>», thẻ
vẫn dựng — cùng nếp khối «Khuôn» (`loiKhuon`).

### 2.5 Không đổi đường đi của cổng

Hai dòng là cờ trong khối đã có. Khoá `routing` của `--extract` không đổi; bản ghi mốc định tuyến (LM20) không trôi. Câu hỏi
chủ kho: dòng đỏ có nên chặn làn V không — Hỏi-2.

## 3. Rủi ro đã biết (khai trong hợp đồng)

- **Dòng (b) chỉ sắc khi hàng khai vùng hẹp ở Cổng Phạm vi.** Ở Inventory 19/74 hàng khai cả `src/modules/listings/ui/**`:
  dòng đỏ đúng, nhưng liệt hàng chục tệp và không tách được màn. Lệnh khai vùng chỉ thêm, không thay (hạt giống tổng kết
  đợt nền, ca thứ hai 29/11) nên vùng rộng không tự hẹp lại.
- Khớp glob theo luật của bộ phát lịch: glob không ký tự đại diện chỉ khớp đúng chuỗi ấy — `…/record-parts/` (gạch cuối)
  không khớp tệp nào. Đúng nghĩa với lịch, không phải lỗi của vòng này; dòng đỏ không bịa thêm.
- Hàng đã ký mà dãy của nó đã sang hàng kế không còn trên bảng đợt → không tính là «đang mở».
- Bảng đợt cũ tới một nhịp (bộ phát lịch ghi mỗi nhịp); dòng (a) in giờ nhịp để người biết.
- **Điểm mù: tệp mới chỉ có trên nhánh hàng kia.** Tập tệp lấy từ cây đang trình; hai hàng cùng TẠO một tệp con mới trên hai
  nhánh thì thẻ không thấy tệp ấy (Hỏi-4). Lối khác còn sống: đọc thêm `nhanh_mo` của bảng đợt (tệp mỗi PR mở tự thêm) và nối
  nhánh → dãy → hàng — thêm một nguồn và một phép nối. Ngưỡng mở: ≥ 1 lần hai hàng cùng tạo một tệp giao diện mới mà thẻ im.

## 3b. Ca 29/11 — dựng lại mà không đưa dữ liệu kho tiêu thụ vào kho công khai

Kho kit công khai và không chứa product context của kho tiêu thụ (`CLAUDE.md`). Nên ca chứng chính KHÔNG commit bản phát lại:
- `_acceptance/<slug>/rang/ca-2911.sh` đọc (chỉ đọc) thư mục đợt và bản đồ khuôn của onehub-inventory trên máy này
  (`KHO_INVENTORY`, mặc định `~/dev/onehub-inventory`), dựng một kho tạm ngoài cả hai kho — tệp rỗng đúng đường của danh sách
  tệp nhánh chính, bản sao bốn tệp bản đồ, `design.surface_globs`, liên kết đợt tới bản sao `hang-viec.json` +
  `trang-thai.json` — rồi dựng thẻ Cổng 1 của hàng mang khuôn hồ sơ căn và của hàng «Lịch sử của căn». Phép kiểm là QUAN HỆ,
  chịu được đợt tiến lên: mỗi hàng tính năng còn mở trên bảng đợt cùng vùng với hàng khuôn phải có một cờ đỏ chứa tệp hồ sơ
  căn; «Còn chờ» của hàng lịch sử căn gọi hàng tin rao khi và chỉ khi tin rao chưa có trong tập đã gộp. Kho vắng, hay không còn
  hàng nào trong bốn hàng đang mở → thoát 2 «không dựng lại được ở đây» (mù, không phải xanh). Lệnh không vào
  `feature_loop.suite_keys` (tiền lệ các ca đọc kho tiêu thụ trên máy).
- Trong bộ kiểm có một ca CÙNG HÌNH DẠNG do mã sinh (bốn hàng khai cả mô-đun giao diện, một hàng khai thêm vùng hẹp, một hàng
  chờ hàng chưa gộp, bốn nhóm khuôn không nhóm nào nhận mô-đun), tên giả — chạy ở mọi máy.

## 4. Đặc tả UX

Bỏ — vòng không chạm giao diện người dùng cuối (thẻ cổng là mặt CLI/HTML của kit, surfaces `cli`). Dòng sổ `descope` mang
chuỗi «bỏ đặc-tả-UX».

## 5. Ngoài phạm vi

- Ghi lựa chọn của người (nhóm khuôn mới / hàng làm chủ) thành `sau` hay tệp nhóm tự động.
- Sửa `hang vung` (chỉ thêm) · sửa `chonHangKe` (trả hàng đang làm bất kể `sau`) · đổi sự kiện `trung-tep`.
- Thẻ Cổng Bằng chứng · bảng đợt · lệnh `xem` của điều phối.
- Bảng bề mặt lúc cắt lượt (hạt giống `2026-11-29-hat-giong-bang-be-mat-luc-cat-luot.md`) · «Later» mồ côi (hạt giống
  `2026-11-29-hat-giong-khong-co-later-mo-coi.md`).

## 6. Dự báo năm dòng (luật (c))

Dòng 1 (làm xong → gộp) ↓ ở kho nhận: bớt vẽ lại sau khi khuôn đổi · dòng 2 (gọi người) ↓: câu về thứ tự ngoài cổng thành
dòng trên thẻ đã có, không thêm lượt · dòng 3 (hạ tầng đốt lượt) = · dòng 4 (token) = · dòng 5 (phút máy) = (thẻ thêm một
`git ls-files`). Điều kiện tin cậy: đường verdict không đổi thành phần.
