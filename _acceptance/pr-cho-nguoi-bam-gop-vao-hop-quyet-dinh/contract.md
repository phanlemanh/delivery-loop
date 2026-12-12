---
schema_version: 1
feature: Trong một đợt Điều phối – Thợ, PR đã ký mà chỉ người được bấm gộp (chạm tệp CI, thư mục quyền, luật sản phẩm) sinh đúng một mục chờ người trên bảng của đợt, kèm tệp chạm vùng cấm và lệnh bấm gộp soạn sẵn, và mục ấy tự gỡ khi PR đã vào nhánh chính
slug: pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: plugins/dispatch/scripts/{gop,phat-lich}.mjs · plugins/dispatch/README.md · tests/dieu-phoi/** — KHÔNG khớp t3_paths
surfaces: [cli]
status: signed-off
design_doc: docs/superpowers/specs/2026-12-11-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-design.md
approved_by: Manh Phan
approved_at: 2026-12-11
---

# Acceptance Contract: pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh

## Context

Gốc: `onehub-inventory/_acceptance/nang-kit-3-7-0/` (issue 114 của kho kit, khe 2) · hàng NM8 của
`docs/plans/lo-trinh-kit.json` · bản phạm vi `docs/plans/pham-vi-nhieu-may-gop-chung-1012.md` (mã `GN1`) · ô Cổng Đáng
đã quyết `build` (chủ kho, 11/12).

**Cơn đau:** PR #265 ở Inventory ký 22:32 UTC, vào nhánh chính sau 5 giờ 16 phút, hai lượt gọi chủ kho, 0 mục chờ người:
nó chạm tệp CI nên chỉ người được bấm gộp, và chỉ được xếp sau khi chủ kho tự hỏi. Cả tháng 31 / 210 lần gộp chạm vùng
cấm. **Người hưởng:** chủ kho — nút vốn của mình được đưa tới hộp quyết định đúng lúc, kèm lệnh bấm sẵn.

**Kho không có sự cố này được gì, mất gì:** kho không có PR chạm vùng cấm và vòng chạy lẻ ngoài đợt không đổi byte nào;
không khoá cấu hình mới. Kho có thì hộp quyết định thêm một mục cho mỗi PR loại ấy, và bộ phát lịch thêm vài lời gọi
`gh` mỗi nhịp khi có hàng đã ký.

Thư mục đợt mẫu và lệnh `gh` giả trong mọi ca do mã của tệp ca sinh trong chính lần chạy; bộ lọc vùng cấm là
`tepChamVungCam` của gói (không chép danh sách tay).

## Criteria

- **AC-1** — Given một đợt cho tự gộp, giám sát gọi lối gộp theo quyền (hay lối gộp ngoài hàng) cho một PR đã ký, CI xanh,
  mà đổi `.github/workflows/gate.yml` và `governance/delegation.yaml`; When lệnh trả câu «bấm gộp là của người»; Then thư
  mục đợt có đúng một tệp `cho-nguoi/gop-<n>.json` mang `loai: bam-gop`, `pr`, `sha` bằng đầu PR, `tep_cam` bằng đúng hai
  tệp xếp theo chữ, `lenh` bằng `gh pr merge <n> --merge --match-head-commit <sha>`, `hang` (lối ngoài hàng: `null`) và
  `nguon`; `tin` chứa số PR, hai tệp và nguyên lệnh; 0 lời gọi `gh pr merge`.
- **AC-2** — Given mục của AC-1 đã có; When lệnh gộp chạy lại cho cùng PR, cùng đầu (rồi một lần với đầu mới); Then vẫn
  đúng một tệp mục, `luc` giữ giá trị lần ghi đầu; lần đầu mới thì `sha` và `lenh` theo đầu mới; bộ phát lịch chạy hai
  nhịp sau đó ghi đúng một sự kiện `cho-nguoi` mang `PR #<n>`. Given mục do bộ phát lịch ghi ở đầu X, nhánh nhận thêm một
  commit gộp nhánh chính (đầu Y), PR vẫn chạm vùng cấm; When bộ phát lịch chạy một nhịp; Then `sha`, `lenh` theo Y, `tin`
  nêu «đầu PR đổi từ X», `luc` giữ nguyên, vẫn một sự kiện `cho-nguoi`; ca đầu Y hết chạm vùng cấm thì tệp mục bị xoá.
- **AC-3** — Given một hàng của đợt ở tiến độ đã ký, nhánh của dãy có PR mở mà đổi một tệp vùng cấm, không ai gọi lệnh
  gộp; When bộ phát lịch chạy một nhịp; Then có đúng mục như AC-1 với `nguon: phat-lich`, `hang` bằng slug hàng, và
  `trang-thai.json` mang mục ấy trong `cho_nguoi`. Given nhánh chính có một commit đổi `.github/workflows/ci.yml` đã được
  gộp sang nhánh PR, PR không tự đổi tệp vùng cấm nào, ref nhánh chính ở bản sao của bộ phát lịch để cũ; When bộ phát lịch
  chạy một nhịp và lối gộp theo quyền xét cùng PR; Then hai bên kể cùng một danh sách tệp vùng cấm, danh sách ấy rỗng, và
  không có tệp mục.
- **AC-4** — Given một mục đang có; When bộ phát lịch chạy một nhịp và `gh pr view` trả `MERGED` (ca khác: `CLOSED`);
  Then tệp mục bị xoá và `cho_nguoi` không còn nó. Đối chứng cùng kho thử: trả `OPEN`, lời gọi thoát khác 0, hay chuỗi
  không phải JSON → mục giữ nguyên từng byte.
- **AC-5** — Given cùng kho thử nhưng PR chỉ đổi tệp ngoài vùng cấm; When lối gộp theo quyền chạy và bộ phát lịch chạy
  một nhịp với hàng đã ký; Then lệnh gộp như bản trước (gộp, mã 0) và thư mục `cho-nguoi/` không có tệp `gop-*`.
- **AC-6** — Given PR chạm vùng cấm mà chưa tới bước được gộp — hồ sơ chưa ký, CI đỏ, khoá merge đang bận — hoặc hàng ở
  tiến độ đang làm; When lệnh gộp hay bộ phát lịch chạy; Then không có tệp `gop-*`, và bộ phát lịch không gọi
  `gh pr list` cho hàng chưa ký. Given hàng đã ký mà đọc lỗi — `gh pr list` thoát khác 0 · trả chuỗi không phải JSON ·
  nhánh không có merge-base với nhánh chính; When bộ phát lịch chạy một nhịp; Then nhịp thoát 0, không có tệp `gop-*`,
  và `trang-thai.json` bằng bản của gói gốc vòng trên cùng đợt sau khi bỏ dấu giờ.
- **AC-7** — Given vòng chạy lẻ ngoài đợt (lối `--theo-loi`, không có thư mục đợt) với PR chạm vùng cấm; When lệnh gộp
  chạy; Then cây kho thử bằng nhau từng byte trước và sau. Given một đợt không có PR nào chạm vùng cấm, có một hàng đã ký
  với PR mở chỉ đổi tệp thường; When bộ phát lịch
  của cây đang kiểm và của bản gói gốc vòng chạy cùng chuỗi nhịp trên hai bản sao của cùng đợt; Then `trang-thai.json`
  và `su-kien.jsonl` bằng nhau sau khi bỏ dấu giờ.
- **AC-8** — Given mục của AC-1; When bảng đợt (`bang.html`) và lệnh `xem` được dựng; Then khối «Hộp quyết định» và dòng
  chờ người của mục chứa số PR, CẢ HAI tệp chạm vùng cấm và nguyên lệnh bấm gộp; đợt không có mục thì không dòng nào
  mang «PR #»; README của gói nêu tên tệp mục, ba bên viết, luật gỡ
  và cách tắt (gỡ phép ghi).

## Coverage

Quét theo bốn trục (bỏ quét hình thái đầy đủ — xem sổ quyết định):

| Trục | Giá trị | AC |
|---|---|---|
| Bên viết | lối theo quyền · lối ngoài hàng · bộ phát lịch | AC-1, AC-3 |
| Vòng đời mục | ghi · ghi lại cùng đầu · ghi lại đầu mới (lối gộp · bộ phát lịch) · đầu mới hết chạm · gỡ khi gộp · gỡ khi đóng · giữ khi đọc lỗi | AC-1, AC-2, AC-4 |
| Đối chứng không ghi | không vùng cấm · tệp CI chỉ đến từ nhánh chính · chưa ký · CI đỏ · khoá bận · hàng đang làm · đọc lỗi khi ghi · ngoài đợt | AC-3, AC-5, AC-6, AC-7 |
| Hiện cho người | bảng · `xem` · README | AC-8 |

## Đường đo

- Mỗi PR loại này có đúng một mục, chậm nhất một nhịp sau lần lệnh gộp chặn — đọc từ sự kiện `cho-nguoi` mang `PR #<n>` và
  sự kiện `gop` chặn cùng số PR trong `su-kien.jsonl`; AC-1, AC-2, AC-3 bảo đảm.
- Số lần chủ kho tự hỏi «PR này ai gộp»: đếm tay ở báo cáo đợt kế; không có vật máy đọc — khai giới hạn.

## Out of scope

- Thêm phép kiểm vùng cấm vào lối gộp của dãy (`gop <n>` của thợ) — đổi hành vi gộp, không thuộc hàng này.
- «Vị trí trong hàng gộp» trên mục — gói chưa có hàng gộp chung (nối `NM2`).
- PR ngoài hàng mà không ai gọi lệnh gộp lên — đợt không biết nó tồn tại.
- Đợt tắt tự gộp: không sinh mục cho từng PR.

## Notes

- Known limits — chọn ở Cổng Bằng chứng 2026-12-12:
  - Ngoài-1: Ở kho bật phép tha ô đỏ sẵn, PR chạm vùng cấm chỉ đỏ ở ô được tha không có mục nhắc nếu chưa ai gọi lệnh gộp.
  - Ngoài-2: README nói bộ phát lịch xét CI giống lệnh gộp, nhưng nó không đi qua phép tha ô đỏ sẵn.
  - Ngoài-3: PR đang xung đột với nhánh chính vẫn có thể nhận mục mời bấm một lệnh gộp mà GitHub sẽ từ chối.
  - Ngoài-4: Đợt tắt tự gộp có thể có mục bấm gộp thừa (đã sửa ở lượt 5, giữ dòng cho tới khi lượt sau xác nhận).
  - Ngoài-6: Đợt tắt tự gộp có thể tính mục bấm gộp thành một lượt gọi người (cùng gốc Ngoài-4).
  - Ngoài-7: Bộ nhớ hãm nhịp nằm ở mức module, ca kiểm thử dựng lại đợt cùng chỗ có thể bỏ qua một lời gọi.
  - Ngoài-8: Phép hãm lời hỏi trạng thái PR của mục chưa có ca đo riêng.
  - Ngoài-9: Bộ phát lịch có thể hỏi GitHub dày hơn cần cho các hàng đã ký (đã hãm 60″ ở lượt 2).
  - Ngoài-11: Nhiều PR đã ký chờ cùng lúc có thể ăn vào hạn mức gọi GitHub của đợt.
  - Ngoài-12: Hai hàng «CI đỏ» và «khoá bận» của ca AC-6 phía lệnh gộp từng không ghim lý do chặn.
- Ngoài-10 — chọn «mở hợp đồng mới» ở Cổng Bằng chứng 2026-12-12, ghi thành hạt giống `docs/plans/2026-12-12-hat-giong-muc-bam-gop-khong-danh-thuc-giam-sat.md`.
- Đường đảo: gỡ ba lời gọi `ghiMucBamGop`; lệnh gộp vẫn trả câu chặn như hôm nay.
- Ngoài-1 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Ở kho bật phép tha ô đỏ sẵn, một PR chạm vùng cấm mà chỉ đỏ ở ô được tha sẽ không hiện trong hộp quyết định nếu chưa ai gọi lệnh gộp. Chủ kho phải tự nhớ bấm gộp như trước đây. — `plugins/dispatch/scripts/phat-lich.mjs`
- Ngoài-2 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Tài liệu hướng dẫn nói bộ nhắc xét CI giống lệnh gộp, nhưng ở kho bật phép tha ô đỏ sẵn thì không giống. Chủ kho có thể tin rằng mọi PR gộp được đều sẽ được nhắc. — `plugins/dispatch/README.md`
- Ngoài-3 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Hộp quyết định có thể mời chủ kho bấm một lệnh gộp mà GitHub sẽ từ chối vì PR đang xung đột. Chủ kho mất một lượt thử rồi phải xử lý xung đột trước. — `plugins/dispatch/scripts/phat-lich.mjs`
- Ngoài-4 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Ở đợt tắt tự gộp, người dùng vẫn có thể thấy trong hộp quyết định một mục mời bấm gộp cho PR chạm vùng cấm, dù tài liệu nói đợt đó không có mục như vậy. Mục này thừa, nhưng chỉ là thêm một dòng chờ người và không làm gộp nhầm gì. — `plugins/dispatch/scripts/phat-lich.mjs`
- Ngoài-6 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Ở đợt tắt tự gộp, hộp quyết định vẫn có thể hiện mục mời bấm gộp và tính thành một lượt gọi người, trái với lời tài liệu. Người dùng chỉ thấy thêm một mục thừa. — `plugins/dispatch/scripts/phat-lich.mjs`
- Ngoài-7 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Khi chạy thật, người dùng không thấy khác gì. Chỉ có nguy cơ về sau: một ca kiểm thử dựng lại đợt cùng chỗ mà quên dời đồng hồ thì có thể bỏ qua âm thầm một lời gọi và cho kết quả xanh hoặc đỏ sai. — `plugins/dispatch/scripts/phat-lich.mjs`
- Ngoài-8 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Nếu ai đó gỡ mất giới hạn một lần mỗi phút khi hỏi trạng thái của các PR đang chờ người bấm, bộ kiểm thử vẫn xanh. Khi đó máy có thể hỏi GitHub hàng trăm lần mỗi giờ cho mỗi PR chờ lâu, tốn lượt gọi mà người dùng không biết. — `tests/dieu-phoi/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh.test.mjs`
- Ngoài-9 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Khi đợt có PR đã ký đang chờ gộp, máy lấy dữ liệu từ GitHub liên tục mỗi vài giây thay vì thưa hơn. Người dùng không thấy sai kết quả, nhưng tốn công máy và có thể chạm giới hạn gọi GitHub nếu nhiều PR chờ cùng lúc. — `plugins/dispatch/scripts/phat-lich.mjs`
- Ngoài-11 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Với mỗi PR đã ký đang chờ, máy gọi GitHub và tải nhánh chính ở từng nhịp ngắn, nên vài PR chờ cùng lúc có thể ăn hết hạn mức gọi GitHub của đợt. Lúc đó các thao tác khác của đợt có thể lỗi mà không ai được báo. — `plugins/dispatch/scripts/phat-lich.mjs`
- Ngoài-12 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Bộ kiểm tra có thể báo xanh cho trường hợp CI đỏ hay khoá bận dù lệnh bị chặn vì lý do khác. Người dùng không bị ảnh hưởng trực tiếp, nhưng độ tin của bộ kiểm tra kém hơn ở hai trường hợp này. — `tests/dieu-phoi/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh.test.mjs`
