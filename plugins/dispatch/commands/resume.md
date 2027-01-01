---
description: Nối lại đợt Điều phối – Thợ sau khi app khởi động lại, phiên giám sát hết ngữ cảnh, Monitor hết hạn hay đổi tài khoản — nhận vai giám sát, chạy lại bộ phát lịch nếu chết, giăng lại Monitor và lịch 30′, và chỉ mở phiên cho dãy không còn phiên sống. Dạng --nhe cho mỗi lần thức.
argument-hint: [--nhe]
---

Chạy được từ bất kỳ phiên nào trong kho: phiên gọi lệnh này trở thành **phiên giám sát** của đợt. Phần tính
được do CLI làm; phiên chỉ làm việc mà chỉ công cụ của app làm được, và làm ĐÚNG hành động CLI trả cho từng
dãy — không tự suy dãy nào cần mở phiên. Lệnh không tự đổi pha của đợt: đợt đang `tam-dung` chờ chữ «chạy tiếp»
của người, đợt `nhap` chờ thẻ khởi tạo; chỉ khi đợt đang bàn giao tài khoản thì CLI rời hai pha bàn giao về đúng
pha trước đó. CLI: `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" <lệnh con>`.

Các bước, đúng thứ tự:

0. **Đọc mức dùng.** Gọi `get_usage` (công cụ phiên của app), rồi
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" han-muc --nguon get-usage --phien <mã phiên này> --doc '<kết quả get_usage>'`.
   `--phien` là mã app `local_…` như bước 1 — lần đọc mức dùng gắn với đúng mã mà bước 1 nhận vai.
   Kho không có đợt thì lệnh in `khong-co-dot` — đi tiếp bước 1 (bước 1 sẽ dừng).
1. **CLI tiếp tục.** Lấy mã phiên này bằng công cụ phiên của app, rồi
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" tiep-tuc --phien <mã phiên này> --json $ARGUMENTS`.
   Mã phiên này là mã app `local_…` mà công cụ phiên của app trả — đánh thức nhắn giám sát bằng mã ấy; máy tự ghi mã CLI
   của phiên (biến `CLAUDE_CODE_SESSION_ID`) vào vai để đọc nhịp. Ngoài app (không có công cụ phiên) dùng mã CLI.
   CLI nhận vai giám sát (dạng `--nhe` chỉ ghi lúc thức), chạy lại bộ phát lịch nếu đã chết, và trả
   `ke_hoach` cho từng dãy. Thoát 1 «không có đợt» → nói một dòng và DỪNG.
2. **Phiên đã thôi vai.** Kết quả có `thoi_vai: true` → dừng Monitor đang giăng của phiên này, không ghi gì
   vào thư mục đợt, báo đúng một dòng «phiên này đã thôi giám sát đợt <tên>» và DỪNG.
   Đợt đang bàn giao tài khoản thì kết quả có thể mang:
   - `can_doc_han_muc`: phiên này chưa có lần đọc mức dùng còn hiệu lực — làm lại bước 0 rồi bước 1, một lần.
   - `doi_soat`: đối soát bản bàn giao với hiện trạng từng dãy — nói lại cho chủ kho NGUYÊN VĂN từng dòng của
     `doi_soat.dong`, đúng thứ tự, TRƯỚC mọi việc ở bước 3 và bước 4; không tóm tắt, không bỏ dòng. Một dòng là khớp hết;
     dòng «CHƯA ĐẨY» là dãy có commit chỉ nằm ở máy cũ. Không tự sửa chỗ lệch nào: sửa là việc của dãy hoặc của người.
   - `khuyen_cho`: tài khoản hiện tại đã quá ngưỡng báo trước — nói các dòng `doi_soat` như trên, rồi báo chủ kho một
     dòng «tài khoản này đã dùng <pct>% cửa sổ <cua_so>, đặt lại lúc <dat_lai> — chờ đặt lại, hoặc đổi tài khoản khác rồi
     gõ lại /dispatch:resume» và DỪNG: không làm bước 3, bước 4, bước 5; `ke_hoach` rỗng nên không có phiên nào để mở.
   - `ban_giao` với `trang_thai: da-tiep-tuc`: đợt đã rời bàn giao về pha trước; nói một dòng kèm mã bàn giao.
   Kết quả có `hook_thieu: true` (cả dạng `--nhe`): phiên này mở trước khi cài hay nâng gói nên hook của gói không nạp —
   đánh thức không thấy nhịp của nó. Nói nguyên `hook_thieu_cau` một dòng cho chủ kho rồi đi tiếp; việc đúng là mở phiên
   giám sát mới và gõ lại `/dispatch:resume`.
3. **Việc của app — chỉ tạo cái còn thiếu.** Giăng Monitor (timeout 30′):
   `tail -n0 -F <thư mục đợt>/su-kien.jsonl | grep --line-buffered '"can_phan":true'`. Lịch 30′ của đợt
   chưa có thì tạo theo khuôn dưới (cùng khuôn với bước 6 của `/dispatch:open`).
<!-- <<<LICH-30 -->
   Mỗi lần lịch 30′ chạy: gọi `get_usage` rồi
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" han-muc --nguon get-usage --phien <mã phiên ngắn> --doc '<kết quả>'`,
   rồi `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" danh-thuc --json`
   rồi làm đúng `hanh_dong` — `nhan-giam-sat`: gửi tin liên phiên tới phiên `phien` với nguyên văn `cau` ·
   `bao-chu-kho`: đẩy thông báo cho chủ kho với nguyên văn `cau` · `khong`: không làm gì.
<!-- LICH-30>>> -->
   Nhóm «Đợt <tên>» ở thanh bên chưa có (sau đổi tài khoản thanh bên tách) thì dựng lại và ghim phiên này.
4. **Mỗi dãy theo `ke_hoach`** — một hành động, một việc:
   - `mo-chip`: tự mở phiên cho dãy ngay trong lượt này — gọi công cụ mở phiên của app, mỗi dãy một phiên trong worktree
     riêng, lời giao là nguyên văn `ghi_danh` CLI dựng (thư mục đợt, «đọc LUAT.md», lệnh
     `/feature-loop:feature-loop <slug>`). Nếu app không mở được phiên (không có công cụ ấy, hay lời gọi bị từ chối) thì
     in nguyên văn `ghi_danh` của từng dãy chưa mở và số dãy còn chờ. Dãy có `da_ban_giao: true` mà KHÔNG đổi tài khoản, và phiên cũ của dãy
     còn trong nhóm «Đợt <tên>» ở thanh bên → nhắn phiên đó «tiếp tục» thay vì mở phiên mới.
   - `nhan-giang-lai`: nhắn phiên của dãy «tiếp tục: giăng lại lệnh chờ» — lệnh nền chờ khoá chết theo app.
   - `khong`: không làm gì.
   - `worktree-mat`: báo người — dựng lại worktree hay cho dãy nghỉ (`hang nghi`; lệnh ngược `hang chay-lai <dãy>`) là quyết định của người.
   - `cho-nguoi`: không mở phiên; đưa vào «việc chờ anh» ở bước 5.
   - `chua-biet`: không mở phiên; nói người kiểm thanh bên xem dãy còn phiên không (đợt chưa có nhịp sống).
   - `khong-hang`: không mở phiên; nói một dòng «dãy <id>: <ly_do>» (nghỉ, hết hàng, chờ phụ thuộc hay Cổng Đáng).
5. **Chẩn đoán lại.** `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" chan-doan --json --chi-tiet --phien <mã phiên này>`
   (mã app `local_…` như bước 1; mã CLI cũng nhận).
   Báo người đúng một khối: «đợt <tên> chạy lại · k phiên đã mở · việc chờ anh: …» — k = số phiên
   bước 4 đã mở (dãy còn mang hành động `mo-chip` là phiên ấy chưa ghi danh xong: mục `du`, không mở lại; dãy app không
   mở được thì thêm « · m dãy còn chờ mở»); «việc chờ anh» lấy từ mục `viec-chu-kho`, đủ mọi việc, cũ nhất
   trước, không có mục ấy thì nói «không»; mục `viec-cho` là việc của chính phiên này, không đọc nó thành việc của chủ kho. Mục `may-phu` mang `vang` (máy chấm phụ chưa dùng được) → thêm đúng câu `viec` của nó thành một dòng trong khối
   báo người; đó là thông tin, không phải việc phiên làm tiếp hay lý do dừng, và phiên không tự sửa khoá `may_phu`.
   Còn mục `thieu` mà phiên làm được → làm tiếp mục đó, không báo xong.
   Kết lượt chờ người bằng chữ thường, không qua nút: lượt có trang thẻ (`card.html`; Cổng Bằng chứng thêm `evidence-page.html`) thì gửi trang ấy bằng công cụ gửi tệp của phiên (`SendUserFile`), phiên không có công cụ ấy thì in đường dẫn trang; dòng lệnh hay dòng trả lời mẫu nằm trong một khối `` ```text ``, chép đúng như thẻ in — ô thẻ để `___` thì giữ `___`, máy không tự điền chữ quyết; hộp «bước kế» của app (`wrap_up`) ở lượt này chỉ mang phần tóm tắt, không câu hỏi và không nút, vì app bỏ nút mở đầu «/» hay «!» hoặc chứa «@», cắt tin của nút ở 300 ký tự, và bỏ nút khuyến nghị thì mất luôn câu hỏi.

6. **Câu hỏi chủ kho trong chat.** Mỗi câu phiên này hỏi chủ kho rồi chờ trả lời (xác nhận một chẩn đoán, chọn
   một lối) phải vào sổ của đợt TRƯỚC khi kết lượt, để khung đợt đếm nó vào «cần anh». Câu đi trong heredoc CÓ
   NHÁY nên nháy, `$` và backtick được ghi nguyên văn; `--phien` là mã app `local_…` như bước 1; lệnh in `hoi: <mã>`:
   ```
   node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" hoi --phien <mã phiên này> --cau - <<'CAU_HET'
   <câu hỏi>
   CAU_HET
   ```
   Câu xoay quanh một hồ sơ chưa ký thì thêm `--ho-so <slug>`: hồ sơ ký xong thì câu tự rời bảng, khỏi `hoi-xong`.
   Chủ kho đã trả lời → `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" hoi-xong <mã>`. Câu mang kiểu
   `hoi-chu-kho` và `can_phan:false`, nên Monitor của phiên này không thức vì nó — không ghi câu của chính mình
   bằng `yeu-cau` hay bất kỳ sự kiện nào mang `can_phan:true`. Quên `hoi-xong` thì khung báo dư kèm tuổi câu.

<!-- <<<TIEN-DO -->
**Chủ kho hỏi «tiến độ»** (hay hỏi bao giờ gộp, còn việc gì): trả lời bằng khối máy in, không tự viết danh sách. Máy liệt đủ
việc chưa gộp, việc nào đang chạy, việc nào đứng và đứng vì gì; giờ là phần của bạn, máy không bao giờ tự điền.

1. Xem khối: `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" tien-do`.
2. Dòng nào ghi «chưa rõ vì sao» mà bạn biết lý do thì khai trước. Điều máy tự biết lúc xong:
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" cho <việc> --toi gop:<hồ sơ>` (hoặc `ky:`, `duyet:`). Điều khác:
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" cho <việc> --cau '<điều đang chờ>' --ai '<ai gỡ>'`, xong thì `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" cho-xong <mã>`.
   Không biết thì để nguyên chữ ấy; không hỏi chủ kho chỉ để khai. Câu chủ kho phải trả lời vẫn ghi bằng `hoi`, không bằng `cho`.
3. Điền rồi in lại. Việc đang chạy dùng `gop`, việc đang đứng dùng `con`; việc không ước được thì bỏ dòng ấy. Gần đúng là được:

```
node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" tien-do --dien - <<'DIEN_HET'
gop | <việc đang chạy> | <gộp khoảng mấy giờ> | <muộn là mấy giờ>
con | <việc đang đứng> | <số giờ còn lại sau khi gỡ> | <số giờ muộn nhất>
ke | <việc kế và điều kiện để nó bắt đầu>
may | <vì sao máy trống, hoặc máy đang nhường ai>
DIEN_HET
```

4. Trong câu trả lời, dán nguyên khối vừa in. Chủ kho hỏi thêm điều khác thì trả lời bên dưới khối.

Mỗi lần được hỏi thì ước lại từ đầu: giờ của câu trước không được máy giữ. Lệnh báo đợt chưa có khối này thì trả lời theo luật của đợt.
<!-- TIEN-DO>>> -->

**Việc chưa ai nói vì sao đứng.** Kết quả bước 1 có khoá `viec_chua_khai` (cả dạng `--nhe`) thì mỗi mục là một việc đang đứng mà máy
không biết lý do, kèm `lenh` điền sẵn tên việc: biết lý do thì thay hai ô `<…>` rồi chạy, không biết thì bỏ qua — không hỏi chủ kho
chỉ để khai. Khoá mang `loi` thì máy không đọc đủ các PR đang mở nên danh sách có thể thiếu; đó là thông tin, không phải việc phải làm.

**Dạng `--nhe`** (mỗi lần phiên giám sát thức): bước 0 (đọc mức dùng: `get_usage` rồi `han-muc`), bước 1 với `--nhe`, bước 2, phần Monitor của bước 3, và
bước 5 — không dựng lại lịch, nhóm, không mở phiên. Ở dạng này phiên KHÔNG nói lại câu máy phụ của mục `may-phu`: chủ kho
đã nghe nó lúc mở đợt và lúc nối lại đầy đủ, nhắc mỗi lần thức chỉ thành tiếng ồn. Nhờ vậy Monitor hết hạn được giăng lại ngay ở lần thức kế.
