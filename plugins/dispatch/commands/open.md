---
description: Mở một đợt Điều phối – Thợ bằng một lệnh — dựng thư mục đợt từ gói đợt của kho, trình thẻ khởi tạo, rồi (khi người duyệt) chạy bộ phát lịch, giăng Monitor, lịch 30′, nhóm thanh bên và mở phiên cho từng dãy.
argument-hint: <tên đợt> [--goi <thư mục gói đợt>]
---

Phiên gọi lệnh này trở thành **phiên giám sát** của đợt. Mọi phần tính được do CLI của gói làm; phiên
chỉ làm việc mà chỉ công cụ của app làm được. Lệnh chạy lại được: chẩn đoán trước, làm đúng phần thiếu,
chẩn đoán lại. CLI: `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" <lệnh con>`, chạy ở gốc kho.

<!-- <<<CHU-QUYET-CUA-NGUOI -->
Chữ quyết chỉ nhận từ người gõ: chữ duyệt thẻ khởi tạo, chữ `build` cho từng hàng chờ Cổng Đáng, và
quyền tự merge. Máy CHÉP đúng chữ người đã gõ vào `decided_by` của ô và vào `--ly-do` của lệnh `pha`;
máy không bao giờ tự sinh chữ ấy, không điền sẵn chữ quyết vào dòng mời.
Kết lượt chờ người bằng chữ thường, không qua nút: lượt có trang thẻ (`card.html`; Cổng Bằng chứng thêm `evidence-page.html`) thì gửi trang ấy bằng công cụ gửi tệp của phiên (`SendUserFile`), phiên không có công cụ ấy thì in đường dẫn trang; dòng lệnh hay dòng trả lời mẫu nằm trong một khối `` ```text ``, chép đúng như thẻ in — ô thẻ để `___` thì giữ `___`, máy không tự điền chữ quyết; hộp «bước kế» của app (`wrap_up`) ở lượt này chỉ mang phần tóm tắt, không câu hỏi và không nút, vì app bỏ nút mở đầu «/» hay «!» hoặc chứa «@», cắt tin của nút ở 300 ký tự, và bỏ nút khuyến nghị thì mất luôn câu hỏi.
<!-- CHU-QUYET-CUA-NGUOI>>> -->

Các bước, đúng thứ tự:

1. **Chẩn đoán.** `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" chan-doan --json --mo $ARGUMENTS`
   (`--mo <tên>` cho chẩn đoán biết đợt sắp mở; `--goi` trong đối số đi kèm nguyên). Có đợt khác đang
   chạy → nói một dòng và DỪNG. Đợt cùng tên đã mở → đi tiếp từ mục đầu tiên còn `thieu`; không còn mục nào
   `thieu` mà phiên này chưa làm bước 6 → làm từ bước 6. Chưa có đợt
   và mục `goi-dot` là `thieu` → DỪNG NGAY, TRƯỚC khi gọi `mo`, và nói đúng việc khai trong `viec`: thêm
   khoá `dieu_phoi.goi_dot` vào `_acceptance/config.yaml` của kho (hoặc gọi lại với `--goi`); không mở
   đợt dựng tay thay.
2. **Mở.** `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" mo $ARGUMENTS --phien <mã phiên này>`.
   Mã phiên này là mã app `local_…` mà công cụ phiên của app trả — đánh thức nhắn giám sát bằng mã ấy; máy tự ghi mã CLI
   của phiên (biến `CLAUDE_CODE_SESSION_ID`) vào vai để đọc nhịp. Ngoài app (không có công cụ phiên) dùng mã CLI.
   Mỗi dòng cảnh báo `mo:` in ra (ví dụ không đọc được tệp lộ trình) → nói lại nguyên văn. Chẩn đoán lại
   (không cần `--mo` nữa). `hang-viec.json` của đợt chưa có khoá `muc_tieu` → thêm một câu mục tiêu đợt bằng
   tiếng sản phẩm (chuỗi; lấy từ gói đợt hay câu chủ kho giao đợt) — dòng đầu của khung đợt đọc nó, vắng thì
   khung hiện cờ vàng «chưa khai mục tiêu đợt».
3. **Thẻ khởi tạo.** `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" the khoi-tao --json`. Trình
   bằng tiếng sản phẩm: bảng dãy và hàng; mục máy đi tiếp có cửa phản đối (ưu tiên khi tranh chấp, làn V);
   mục cảnh báo (hàng có ô đã quyết khác `build` — không vào đợt). Phần tử cảnh báo mang `may_phu` (đợt khai máy chấm
   phụ mà máy phụ chưa dùng được) → nói nguyên văn `ly_do` của nó thành một dòng thông tin; không đưa vào câu hỏi, không
   dừng đợt, không tự sửa khoá `may_phu` — đợt vẫn chạy ở máy chính. Thẻ có `han_muc` → in một dòng thông tin
   «ngưỡng hạn mức: báo trước <bao_truoc_pct>% · bàn giao <ban_giao_pct>%», kèm chỗ sửa (`dieu-phoi.config.json`
   của gói đợt), không thành câu hỏi. Thẻ có `uy_quyen` (kho có `governance/delegation.yaml` ở đỉnh nhánh chính — bản
   uỷ quyền chủ kho viết một lần, ADR 0030) → trình nó như MỤC MÁY ĐI TIẾP có cửa phản đối, KHÔNG thành câu hỏi: quyền
   máy nhận (`nhan`), quyền vẫn hỏi chủ kho kèm câu của từng quyền (`van_hoi`), cờ vàng, và lỗi đọc nếu có (có lỗi thì
   không quyền nào được nhận). Mỗi quyền trình bằng nghĩa tiếng Việt ở `uy_quyen.nghia`, tên tiếng Anh trong ngoặc — vd
   «gộp PR theo quyền (`merge`)»; không đọc trơn tên tiếng Anh cho chủ kho. Kèm đúng một dòng «quyền gộp chỉ dùng khi anh
   bật quyền tự merge ở thẻ này». Chủ kho
   phản đối thì sửa tệp ở nhánh chính của kho — không có câu trả lời nào ghi quyền ở đây. Câu hỏi cho người CHỈ gồm `hoi`:
   quyền tự merge, và mỗi hàng `build:<slug>` chờ Cổng Đáng. Với mỗi hàng chờ, mở ô `stage: discovery`
   trước bằng bộ ghi lộ trình của acceptance-gate: giải đường gói bằng `resolve-plugin.mjs` của feature-loop
   (`--plugin acceptance-gate --require scripts/lo-trinh.mjs`, như bước 1 của
   `/acceptance-gate:acceptance-card`) thành `$AG`, rồi
   `node "$AG/scripts/lo-trinh.mjs" --root . --hang '<tệp>:<mã>' --mo-o --owner "$(git config user.email)"`.
4. **Chờ người duyệt.** Một câu hỏi đóng kèm một dòng trả lời mẫu, ô chữ quyết để trống. Người gõ
   `build <slug…>` thì ghi `decision: build`, `decided_by` = tên người gõ, `decided_at` vào từng ô, đúng
   chữ người gõ. Ô đã quyết nằm ở checkout chính, chưa commit: lệnh `ghi-danh` của phiên thợ tự chép
   `_acceptance/<slug>/opportunity.md` mang `stage: decided` + `decision: build` vào worktree của dãy khi worktree
   chưa có (không đè ô đã có), nên thợ thấy ô ngay ở S0. Các ô vẫn lên nhánh chính bằng một PR riêng của giám sát
   (commit gộp) — lối gộp: `gop <số PR> --ngoai-hang --phien <mã giám sát>` (mã như bước 2) khi đợt cho tự gộp.
5. **Chạy.** `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" pha dang-chay --boi <tên người duyệt> --tu-merge <co|khong theo chữ người gõ> --ly-do "<chữ duyệt nguyên văn>"`,
   rồi `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" chay`. Người không nói gì về quyền tự merge thì
   bỏ cờ `--tu-merge`: phiên thợ đọc là không tự merge (bấm merge là của người).
6. **Việc của app.** Giăng Monitor (timeout 30′):
<!-- <<<MONITOR-LOC -->
   `tail -n0 -F <thư mục đợt>/su-kien.jsonl | grep --line-buffered '"can_phan":true'`.
<!-- MONITOR-LOC>>> -->
   Tạo lịch 30′ theo
   khuôn dưới — cùng khuôn với `/dispatch:resume`, nên đợt mở bằng lệnh này cũng bàn giao chủ động khi gần
   hết hạn mức.
<!-- <<<LICH-30 -->
   Mỗi lần lịch 30′ chạy: gọi `get_usage` rồi
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" han-muc --nguon get-usage --phien <mã phiên ngắn> --doc '<kết quả>'`,
   rồi `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" danh-thuc --json`
   rồi làm đúng `hanh_dong` — `nhan-giam-sat`: gửi tin liên phiên tới phiên `phien` với nguyên văn `cau` ·
   `bao-chu-kho`: đẩy thông báo cho chủ kho với nguyên văn `cau` · `khong`: không làm gì.
<!-- LICH-30>>> -->
   Dựng nhóm «Đợt <tên>» ở thanh bên, ghim phiên này. Chạy
   `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" chan-doan --json --chi-tiet` rồi, ngay trong lượt này, tự mở
   phiên cho đúng các dãy có mục `day:<id>` mang `chi_tiet.hanh_dong` là `mo-chip`: gọi công cụ mở phiên của app, mỗi
   dãy một phiên trong worktree riêng, lời giao là nguyên văn `chi_tiet.ghi_danh` (thư mục đợt, mã dãy, «đọc LUAT.md
   trước S1», lệnh `/feature-loop:feature-loop <slug hàng kế của dãy>`). Chủ kho đã gõ lệnh mở đợt nên không hỏi lại và
   không để lại nút cho ai bấm. Nếu app không mở được phiên (không có công cụ ấy, hay lời gọi bị từ chối) thì in nguyên
   văn `chi_tiet.ghi_danh` của từng dãy chưa mở và số dãy còn chờ. Dãy `khong-hang` (nghỉ, hết hàng, chờ phụ thuộc hay
   Cổng Đáng) không mở phiên.
7. **Chẩn đoán lại.** `node "${CLAUDE_PLUGIN_ROOT}/scripts/dieu-phoi.mjs" chan-doan --json --chi-tiet`. Dãy
   còn mang hành động `mo-chip` là phiên vừa mở ở bước 6 chưa ghi danh xong — mục ấy `du`, không mở lại. Không còn mục
   `thieu` → báo người đúng một dòng: «đợt <tên> chạy · k phiên đã mở», k = số phiên bước 6 đã mở; còn dãy app không mở
   được thì thêm « · m dãy còn chờ mở». Còn mục thiếu → làm tiếp mục đó, không báo xong.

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
