---
schema_version: 1
feature: Lúc mở đợt và lúc nối lại đợt, gói Điều phối soát máy chấm phụ đã khai bằng một lệnh SSH ngắn — vào được kho ở đường đã khai, kho là bản clone git, có node, cùng bản gói — và báo chỗ thiếu bằng một dòng cờ vàng trên thẻ khởi tạo và trong chẩn đoán, không chặn; kho không khai máy phụ thì không đổi gì
slug: soat-may-phu-luc-mo-dot
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: plugins/dispatch/scripts/{may-phu,the,chan-doan}.mjs · hai tệp lệnh của gói — KHÔNG khớp t3_paths
surfaces: [cli]
status: machine-cleared
design_doc: docs/superpowers/specs/2026-12-11-soat-may-phu-luc-mo-dot-design.md
approved_by: Manh Phan
approved_at: 2026-12-11
---

# Acceptance Contract: soat-may-phu-luc-mo-dot

## Context

Gốc: `_acceptance/soat-may-phu-luc-mo-dot/opportunity.md` (ô Cổng Đáng đã quyết `build`, chủ kho 11/12) · hàng NM12 của
`docs/plans/lo-trinh-kit.json` · issue 130 của kho kit.

**Cơn đau:** máy chấm phụ khai sai (đường kho của máy chính, thiếu node, khác bản gói) chỉ lộ khi lượt ghim lại đầu tiên đã
gửi sang máy phụ. Người mở đợt không thấy gì lúc mở; lỗi hiện ra sau đó, ở sự kiện `may-phu-hong`.

**Người hưởng:** chủ kho và phiên giám sát lúc mở hay nối lại một đợt có máy phụ — biết ngay máy phụ dùng được chưa và thiếu
đúng điều gì, trước khi lượt nặng đầu tiên chạy.

Mọi ca dựng máy phụ giả bằng một lệnh `ssh` giả đặt đầu `PATH`: nó chạy kịch bản soát ngay trên máy thử bằng `bash`, với
`HOME` và `PATH` riêng của «máy phụ» (thư mục tạm). Kịch bản soát vì thế chạy thật trên hệ tệp thật; chỉ đường mạng là giả.

## Criteria

- **AC-1** — *Given* đợt khai máy phụ `ten` «Mini M6», `ssh` «mini», `kho` là một đường tuyệt đối KHÔNG có trên máy phụ, và
  `PATH` của máy phụ không có `node` · *When* chạy `the khoi-tao --json` rồi `chan-doan --json` · *Then* `canh_bao` của thẻ có
  đúng MỘT phần tử mang `may_phu` «Mini M6», `thieu` `["kho","node"]`, và `ly_do` một dòng nêu «không vào được kho «<kho>»»,
  «đường tuyệt đối tới bản clone của kho TRÊN máy phụ», «không có node trong zsh -l»; `hoi` của thẻ bằng `hoi` của cùng đợt
  khi không khai máy phụ; chẩn đoán có mục `may-phu` trạng thái `vang` mang đúng câu ấy, và tập mục `thieu` của chẩn đoán
  bằng tập ấy của cùng đợt khi không khai máy phụ.
- **AC-2** — *Given* máy phụ đủ điều kiện: kho là bản clone git ở đường có dấu cách và dấu nháy đơn, `PATH` có `node`, và tệp
  `dung-cay.mjs` của bản gói có ở đúng đường mà lượt thật đòi · *When* chạy hai lệnh · *Then* `canh_bao` của thẻ không có phần
  tử `may_phu` nào (bằng `canh_bao` của cùng đợt khi không khai máy phụ); chẩn đoán có mục `may-phu` trạng thái `du`; `ssh`
  giả được gọi đúng một lần mỗi lệnh, với bí danh «mini».
- **AC-3** — *Given* đợt KHÔNG khai `may_phu` · *When* bản cây và bản gốc vòng (`44def674e`) cùng chạy `the khoi-tao --json`
  và `chan-doan --json` trên cùng thư mục đợt · *Then* hai bản in giống nhau từng byte, và `ssh` giả không được gọi lần nào.
- **AC-4** — *Given* kho có ở đường đã khai nhưng không phải bản clone git, các điều khác đủ · *When* chạy thẻ khởi tạo · *Then*
  phần tử `may_phu` có `thieu` `["git"]` và `ly_do` nêu «không phải bản clone git».
- **AC-5** — *Given* bản gói Điều phối chạy từ một đường bộ nhớ gói đã cài (`…/.claude/plugins/…/dispatch/<bản>/scripts/`),
  `HOME` của máy phụ không có tệp `dung-cay.mjs` ở cùng đường tương đối, các điều khác đủ · *When* chạy thẻ khởi tạo · *Then*
  phần tử `may_phu` có `thieu` `["ban-goi"]` và `ly_do` nêu «thiếu bản gói dieu-phoi <bản của plugin.json>» cùng đường
  `~/.claude/plugins/…/scripts/dung-cay.mjs`. Đối chứng: đặt tệp ấy vào `HOME` của máy phụ thì phần tử biến mất.
- **AC-6** — *Given* `ssh` giả thoát 255 với dòng lỗi «Connection refused» · *When* chạy thẻ khởi tạo và chẩn đoán · *Then*
  phần tử `may_phu` có `thieu` `["ket-noi"]`, `ly_do` nêu «không nối được qua ssh «mini»» kèm dòng lỗi ấy; chẩn đoán mang câu
  ấy ở mục `may-phu` trạng thái `vang`; thẻ vẫn có đủ các khoá như khi không khai máy phụ; tập mục `thieu` của chẩn đoán
  bằng tập ấy của cùng đợt khi không khai máy phụ.
- **AC-7** — *Given* `ssh` giả không trả lời (ngủ 45 giây, lâu hơn mọi trần) · *When* (a) chạy chẩn đoán với `--tran-giay 1`;
  (b) chạy CLI `the khoi-tao --json` không cờ nào, như bước 3 của lệnh mở đợt · *Then* (a) trả về dưới 5 giây; (b) trả về dưới
  40 giây (trần mặc định 30 giây của lệnh kiểm môi trường); cả hai có `thieu` `["ket-noi"]` và câu nêu «ssh «mini» không trả
  lời trong <n>″» với n là trần đã dùng (1 và 30); tập mục `thieu` của chẩn đoán bằng tập ấy của cùng đợt khi không khai máy
  phụ.
- **AC-8** (judgment) — *Given* `plugins/dispatch/commands/open.md`, `plugins/dispatch/commands/resume.md` và bảng từ kit
  `CONTEXT.md` · *When* phiên giám sát làm theo bước 3 của lệnh mở đợt, bước 5 của lệnh nối lại đầy đủ, và dạng `--nhe` của
  lệnh nối lại (mỗi lần thức 30′) · *Then* hai tệp dặn nói nguyên văn câu máy phụ của `canh_bao` (thẻ) hay của mục `may-phu`
  mang `vang` (chẩn đoán) cho chủ kho thành một dòng thông tin — không thành câu hỏi, không dừng đợt, không tự sửa cấu hình;
  dạng `--nhe` KHÔNG nói lại câu ấy (chỉ lần nối lại đầy đủ nói); câu dặn dùng đúng term của bảng từ kit, không dùng từ
  trong `_Avoid_`.

Mọi tiêu chí máy (AC-1…AC-7) có ca «-do» trong cùng tệp ca: bản sao trọn `plugins/dispatch` bị tiêm đúng một chỗ phải làm đúng
ca của tiêu chí đỏ với thông điệp ghim, sau khi bản lành xanh trên cùng đợt.

## Coverage

Ma trận viết trước (`morphological-scan`, preset test-matrix). Chân sản phẩm: lượt thật trên máy phụ
[SUY-TỪ-REPO: plugins/dispatch/scripts/may-phu.mjs], soát hình dạng khoá [SUY-TỪ-REPO: plugins/dispatch/scripts/hinh-dang.mjs],
thẻ [SUY-TỪ-REPO: plugins/dispatch/scripts/the.mjs], chẩn đoán [SUY-TỪ-REPO: plugins/dispatch/scripts/chan-doan.mjs]. Chân
ngành: kiểm sẵn sàng của nút chạy phụ trước khi giao việc [NGÀNH: GitHub Actions self-hosted runner — runner báo «offline»
trên trang cấu hình trước khi job nào được xếp; Jenkins agent — «launch agent via SSH» kiểm kết nối và Java khi nối, báo trên
trang nút, không chặn controller].

Trục A × B — trạng thái máy phụ × bề mặt:

| Máy phụ × bề mặt | thẻ khởi tạo | chẩn đoán |
|---|---|---|
| không khai | AC-3 | AC-3 |
| đủ điều kiện | AC-2 | AC-2 |
| kho vắng | AC-1 | AC-1 |
| kho không phải bản clone git | AC-4 | Later |
| không có node | AC-1 | AC-1 |
| thiếu bản gói | AC-5 | Later |
| không nối được | AC-6 | AC-6 |
| không trả lời | AC-7 | AC-7 |

Trục phụ:

| Trục | Giá trị | AC |
|---|---|---|
| Số điều thiếu cùng lúc | một · hai | AC-4, AC-5 · AC-1 |
| Đường kho | thường · có dấu cách và nháy đơn | AC-1 · AC-2 |
| Gói chạy từ | bản sao kho · bộ nhớ gói đã cài | AC-1…AC-4 · AC-5 |
| Lời dặn phiên giám sát | mở đợt · nối lại đầy đủ · nối lại nhẹ (`--nhe`) | AC-8 |

Later: chẩn đoán cho «không phải bản clone git» và «thiếu bản gói» — cùng một câu, cùng một hàm dựng câu với thẻ; hai ô
chẩn đoán đã phủ (AC-1, AC-6) giữ đường chung. Never: soát `lenh_chuan_bi` và `thu_muc_worktree` (xem Out of scope).

## Đường đo

Ngưỡng của ô cơ hội: «Máy phụ khai đường dẫn kho không tồn tại: thẻ khởi tạo có một dòng cờ vàng nêu đúng điều thiếu, đợt vẫn
mở; máy phụ đủ điều kiện: không có dòng nào; không khai máy phụ: thẻ giống hệt trước; không nối được máy phụ: một dòng cờ vàng,
không treo».

- Kho vắng → một dòng cờ vàng, đợt vẫn mở · số từ `the khoi-tao --json` và `chan-doan --json` thật trên đợt dựng trong ca,
  `ssh` giả chạy kịch bản thật · AC-1
- Đủ điều kiện → không dòng nào · cùng hai lệnh, máy phụ đủ · AC-2
- Không khai → giống hệt trước · bản cây và bản gốc vòng so từng byte · AC-3
- Không nối được → một dòng, không treo · cùng hai lệnh, `ssh` thoát 255 hay ngủ quá trần, đo giờ — cả CLI thẻ không cờ ·
  AC-6, AC-7

## Out of scope

- Đánh dấu máy phụ chết khi soát hỏng, hay đổi cách bộ phát lịch cấp khe phụ: vòng chỉ báo; lượt đầu tự chuyển về máy chính
  như hôm nay.
- Soát lúc bộ phát lịch nạp `may_phu` lần đầu (lối thứ ba của issue): bộ phát lịch chạy nền, không có thẻ để đặt câu.
- Chạy `lenh_chuan_bi` hay soát `thu_muc_worktree` khi soát: lệnh chuẩn bị có tác dụng phụ, thư mục worktree được lượt thật tự
  dựng.
- Thêm khoá cấu hình hay cờ lệnh mới; đổi hình dạng khoá `may_phu`.

## Notes

- Vùng của hàng: `plugins/dispatch/scripts/{may-phu,hinh-dang,the,chan-doan}.mjs`, tệp ca của hồ sơ, hồ sơ, spec và plan.
  Thiết kế khai thêm `plugins/dispatch/commands/open.md` và `plugins/dispatch/commands/resume.md` (mục 14 của luật đợt) và
  không đổi `hinh-dang.mjs`.
- Dạng `--nhe` của lệnh nối lại vẫn chạy chẩn đoán, nên mỗi lần thức tốn một lệnh SSH soát (thường dưới 1 giây; máy phụ
  không tới thì tới 10 giây theo `ConnectTimeout`; trần 30 giây). Phiên không nói lại câu máy phụ ở dạng ấy.
- Ngoài-1 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Nếu thư mục kho khai cho máy phụ chỉ là một thư mục thường nhưng nằm trong một kho git khác trên máy đó, lúc mở đợt sẽ không có cờ vàng nào. Lỗi chỉ lộ ở lượt nặng đầu tiên. — `plugins/dispatch/scripts/may-phu.mjs`
- Ngoài-2 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Trong lời dặn cho phiên giám sát ở dạng nối lại nhẹ, một câu «Nhờ vậy» đọc như hệ quả của việc không nhắc câu máy phụ. Hành vi vẫn đúng, chỉ lời giải thích hơi lệch. — `plugins/dispatch/commands/resume.md`
