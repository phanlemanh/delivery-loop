---
schema_version: 1
feature: Kho khai một lần thời lượng của từng bộ bài chung theo tên trong danh sách bộ bài của vòng (khoá feature_loop.suite_long_running), và lượt chấm chạy bộ bài ấy theo đường lệnh dài đã có; kho không khai thì lượt chấm không đổi gì
slug: bo-bai-chung-khai-duoc-lenh-dai
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: plugins/feature-loop/workflows/acceptance-verify.js · plugins/feature-loop/scripts/s4-args.mjs · plugins/acceptance-gate/scripts/so-khoa.cjs · GUIDE.md — KHÔNG khớp t3_paths
surfaces: [cli]
status: signed-off
design_doc: docs/superpowers/specs/2026-12-11-bo-bai-chung-khai-duoc-lenh-dai-design.md
approved_by: Manh Phan
approved_at: 2026-12-11
---

# Acceptance Contract: bo-bai-chung-khai-duoc-lenh-dai

## Context

Gốc: kit/_acceptance/lenh-dai-chay-rieng/ — hồ sơ ấy khai giới hạn «Suite KHÔNG khai được `long_running`». Hàng NM11 của
`docs/plans/lo-trinh-kit.json` · issue 129 · ô Cổng Đáng đã quyết `build` (chủ kho, 11/12) · đợt `nhieu-may-buoc-2-1112`,
dãy D3. Ở một kho tiêu thụ (06–11/12) ít nhất 10 trong 13 lượt chấm bị chặn vì bộ bài `e2e` 24 phút vượt trần 600 giây
của công cụ chạy lệnh. Thiết kế ở `design_doc`. Vòng này CỘNG một khoá cấu hình; khoá vắng = hành vi của gốc vòng.

Cân trên mọi kho: kho không có bộ bài dài không khai gì, không được gì, không mất gì (AC-7); kho có bộ bài dài khai một
dòng mỗi bộ và trả giá bằng thời gian chờ tới số phút khai trước khi lượt kết luận «quá hạn».

## Criteria

- AC-1: Given `_acceptance/config.yaml` của một kho mẫu có `feature_loop.suite_long_running: ["executors.script.e2e 25"]`
  và `executors.script.e2e` nằm trong `feature_loop.suite_keys`, When chạy `s4-args.mjs`, Then tệp args có
  `suitesLongRunning: [{ key: "executors.script.e2e", cmd: <lệnh đã giải>, phut: 25 }]` và `suiteCommands` giống tệp sinh
  khi không khai (lệnh không bị tách hay đổi chữ); và When khoá vắng, Then tệp args không có `suitesLongRunning` và —
  trừ `invokedAt` — bằng hệt tệp do `s4-args.mjs` ở gốc vòng (`65b4ce4a1`, đỉnh nhánh chính lúc mở vòng) sinh trên cùng kho; chiều đỏ: bản sao luôn ghi
  `suitesLongRunning: []` → ghim «khoá vắng mà args đổi».
- AC-2: Given mỗi dòng trong bảng viết trước {`e2e 0`, `e2e 241`, `e2e 2.5`, `e2e abc`, `e2e -3`, `e2e` (thiếu phút),
  `e2e 25 30` (thừa chữ)} (7 ca, `e2e` là khoá bộ bài có trong `suite_keys`), When chạy `s4-args.mjs`, Then thoát 2, stderr
  nêu `feature_loop.suite_long_running` và nguyên văn dòng, KHÔNG sinh tệp — 7/7; đối chứng dương: `e2e 1` và `e2e 240` sinh
  tệp; chiều đỏ trên CÙNG bảng: bản sao bỏ bước kiểm khoảng → ca `e2e 0` sinh tệp, ghim «giá trị sai lọt».
- AC-3: Given ba cấu hình viết trước, mỗi cấu hình so với CHÍNH nó khi bỏ dòng `suite_long_running` (stderr trừ stderr đối
  chứng), When chạy `s4-args.mjs`: (a) dòng khai một khoá KHÔNG có trong `suite_keys` → tệp sinh, khoá không có trong
  `suitesLongRunning`, stderr thêm ĐÚNG một dòng nêu `feature_loop.suite_long_running`, tên khoá và `feature_loop.suite_keys`
  (cảnh báo rồi bỏ qua — cùng lệ `suite_paths`); (b) khoá khai nằm trong `feature_loop.suites_from_ci` → tệp sinh, khoá không
  có trong `suitesLongRunning`, stderr thêm ĐÚNG một dòng nêu `feature_loop.suite_long_running`, tên khoá và «CI»; (c) một
  khoá khai hai lần → thoát 2, stderr nêu «hai lần», không sinh tệp; chiều đỏ: bản sao bỏ dòng cảnh báo của (a) → ghim «bỏ
  qua im lặng».
- AC-4: Given args có `suiteCommands: [s-a, e2e, s-c]` và `suitesLongRunning: [{ cmd: e2e, phut: 40 }]` (số phút vượt 30 —
  mức mặc định của luật TOOL-KILL), When workflow chạy (tác tử giả ghi cờ bắt đầu/kết thúc), Then có ĐÚNG một lời gọi máy
  cho `e2e`, prompt của nó là đường lệnh dài (câu mở nêu «40 phut», nhật ký ở `<repoRoot>/.acceptance-runs/<slug>/s4-lenh-dai/`,
  lệnh chờ mang `HAN_PHUT=40` — hạn do vòng chờ của máy giữ, không do tác tử tự quyết —, `TRAN_LAN` ≤ 110, chứa MỌI dòng của
  khối luật TOOL-KILL, không có khung bọc thường); prompt của `s-a`, `s-c` giữ khung bọc thường và không có `HAN_PHUT`; ba bộ
  bài vẫn tuần tự đúng thứ tự khai (`e2e` bắt đầu sau khi `s-a` kết thúc, `s-c` sau khi `e2e` kết thúc); dry-run có
  `commandGroups.tuanTu` = `[s-a, e2e, s-c]` và `longRunningPerCommand` = `{ e2e: 40 }`; chiều đỏ: bản sao workflow bỏ qua
  `suitesLongRunning` → ghim «bộ bài dài đi đường thường».
- AC-5: Given lệnh `e2e` vừa là bộ bài khai 25 phút vừa là lệnh của một eval khai `longRunning: 40`, When workflow dựng
  prompt, Then `HAN_PHUT=40`; và Given eval khai 10, Then `HAN_PHUT=25` (lấy số lớn nhất); chiều đỏ: bản sao lấy số nhỏ
  nhất → ghim «HAN_PHUT lệch».
- AC-6: Given args mang `suitesLongRunning` hỏng theo bảng viết trước {`phut: 0`, `phut: 300`, `phut: "30"`, `phut: 2.5`,
  `cmd` không có trong `suiteCommands`, phần tử không phải object, `suitesLongRunning` không phải mảng} (7 ca), When workflow
  chạy, Then BLOCKED `(args)`, lý do nêu `suitesLongRunning` và giá trị hỏng, 0 tác tử — 7/7; chiều đỏ: hai bản sao riêng —
  bỏ kiểm số nguyên (ca `2.5` lọt) và bỏ kiểm mảng (ca không phải mảng lọt) — mỗi bản ghim «args hỏng lọt: <ca>».
- AC-7: Given CÙNG một bộ args KHÔNG có `suitesLongRunning` (eval thường, một eval `longRunning`, hai bộ bài, judgment,
  ui-check), When chạy workflow của cây đang kiểm và workflow ở gốc vòng (`git show 65b4ce4a1:plugins/feature-loop/workflows/acceptance-verify.js`;
  nguồn base phải KHÁC nguồn cây, trùng → ĐỎ ghim «base trùng cây»; commit không giải được → ĐỎ ghim tên hạ tầng), Then dãy
  lời gọi máy theo thứ tự (nhãn + prompt), nhóm lệnh của dry-run (`distinctCommands`, `commandGroups`, `evalsPerCommand`,
  `runsPerCommand`) và verdict/failedEvals/blocked BẰNG HỆT, và cả hai đạt kết cục ghim trước (verdict PASS, đủ số lời gọi
  `machine:` viết trước) — bằng nhau mà kết cục sai là ĐỎ ghim «vi phân rỗng»; chiều đỏ: bản sao coi mọi bộ bài là dài 30
  phút → ghim «lời gọi máy khác base».
- AC-8: Given ma trận kho mẫu viết trước — (i) chỉ khai `"executors.script.e2e 35"`; (ii) như (i) cộng `suite_paths` cho
  `e2e` và lượt 2 mang `e2e` sang (lần sửa không chạm glob của nó); (iii) `e2e` khai dài, một khoá khác nằm trong
  `suites_from_ci` cũng khai dài; (iv) hai khoá giải ra CÙNG một lệnh, khai 20 và 50 —, When tệp args do `s4-args.mjs` THẬT
  sinh được `acceptance-verify.js` THẬT đọc, Then không hàng nào BLOCKED `(args)`; (i) prompt máy của `e2e` mang
  `HAN_PHUT=35`; (ii) không lời gọi máy nào cho `e2e`; (iii) không có `HAN_PHUT` cho lệnh của khoá đọc từ CI; (iv) đúng một
  lời gọi máy cho lệnh chung, `HAN_PHUT=50`; chiều đỏ: bản sao đổi tên trường ở bên viết → ghim «bên viết bên đọc trôi»; bản
  sao bỏ lọc khoá đọc từ CI ở bên viết → hàng (iii) ghim «lệnh dài không có trong đề bài».
- AC-9: Given sổ khoá một nguồn (`plugins/acceptance-gate/scripts/so-khoa.cjs`), When chạy ca của sổ
  (`tests/scripts/so-khoa.test.mjs`), Then sổ có đúng một dòng `feature_loop.suite_long_running` và bảng khoá ở `GUIDE.md`
  khớp sổ từng byte (mọi ca của tệp xanh); và (judgment) Given mục hướng dẫn khoá ở `GUIDE.md`, When người viết cấu hình ở
  một kho tiêu thụ đọc nó, Then họ biết: khuôn dòng `"<khoá bộ test> <phút>"`, khoảng 1–240, khi nào cần (bộ bài chạy quá
  ~9 phút), khoá vắng = như cũ, khoá thuộc `suites_from_ci` hay khoá không có trong `suite_keys` bị bỏ qua kèm cảnh báo, giá trị sai hay khoá khai
  hai lần làm lượt chấm dừng có tên,
  làn ghim lại không đổi.

## Coverage

Quét theo khuôn test-matrix (máy tự quét trong phiên — không gian nhỏ, ba trục).

| Trục | Giá trị | AC |
|---|---|---|
| A. Khai | vắng · một bộ bài · bộ bài trùng lệnh eval dài · khoá đọc từ CI · bộ bài mang sang · hai khoá một lệnh | AC-7/AC-1 · AC-1/4/8 · AC-5 · AC-3/8 · AC-8 · AC-8 |
| B. Giá trị | hợp lệ (biên 1, 240) · ngoài khoảng · không nguyên · sai khuôn dòng · khoá lạ · trùng khoá · args hỏng | AC-2 · AC-3 · AC-6 |
| C. Đường | bên viết (s4-args) · bên đọc (workflow) · bên viết→bên đọc · tài liệu và sổ khoá | AC-1/2/3 · AC-4/5/6/7 · AC-8 · AC-9 |

- Later: lane baseline dùng đường lệnh dài; câu «trần tổng» trong tệp luật TOOL-KILL nhắc bộ bài.
- Never: kit tự đo thời lượng bộ bài để đoán (workflow không có đồng hồ — hồ sơ gốc).

## Out of scope

- Làn ghim lại (`repin-lane.mjs`): chạy bộ bài không qua công cụ có trần.
- Sửa cấu hình hay hồ sơ của bất kỳ kho tiêu thụ nào; kho kit không tự khai khoá cho bộ bài của chính nó.
- Đổi tệp luật TOOL-KILL và lane baseline (giới hạn đã khai ở design doc).
- Mục nhật ký thay đổi (`CHANGELOG.md`): vòng cắt mốc viết từ hồ sơ đã ký.

## Notes

- Known limits — chọn ở Cổng Bằng chứng 2026-12-11:
  - Ngoài-1: Khai thời lượng bộ bài theo dạng «tên: số phút» thay vì dạng danh sách thì hệ thống lặng lẽ bỏ qua; bộ bài dài vẫn bị cắt như trước, không có lời nhắc.
  - Ngoài-2: Bài kiểm hai bộ bài chung một lệnh chưa phân biệt được «lấy số phút lớn nhất» với «lấy dòng khai sau cùng»; chức năng đang đúng, chỉ phép kiểm còn yếu.
