---
schema_version: 1
feature: Bản vá kit 3.12.1 — lệnh của kit đọc được danh sách tệp dài hơn 1 MiB, nên kho lớn chạy được bước soạn lượt chấm, bước kiểm trước thẻ và số đo sức khoẻ
slug: release-3-12-1
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: scripts của ba gói + tệp khai năm gói + GUIDE + CHANGELOG + một tệp ca + hồ sơ — KHÔNG dính t3_paths
surfaces: [cli]
status: approved
approved_by:
approved_at:
veto_state: mo
veto_opened_at: 2027-01-01T12:46:53Z
---

# Acceptance Contract: release-3-12-1

## Context

**Lời giao:** chủ kho gõ 01/01/2027 «Vá và mở PR», trả lời câu máy hỏi về vá lỗi này trên một nhánh riêng, đẩy lên GitHub và mở PR
nháp cho bản 3.12.1. Lời giao không gồm ký, gộp, gắn thẻ hay nâng kho nào.

**Nền:** gốc vòng `5d38d52f5` = thẻ `v3.12.0` = đỉnh nhánh chính lúc mở vòng. Một hồ sơ mang cả bản vá lẫn lần cắt số, vì bản vá chỉ
có một việc và cửa sổ không có gì khác.

**Kho chờ nhận:** một kho tiêu thụ đang chạy đợt, danh sách tệp sắp vượt 1 MiB (đọc 01/01: còn khoảng 13 000 byte, tăng cỡ ấy mỗi ngày).
Một kho tiêu thụ khác đã vượt từ trước 01/11.

**Lỗi.** `execFileSync` và `spawnSync` của Node giữ tối đa 1 048 576 byte đầu ra khi lời gọi không đặt `maxBuffer`; quá mức thì ném
`spawnSync git ENOBUFS`. Lớp lỗi này đã được vá một lần ở hồ sơ `va-design-floor-kho-lon-nhanh-chinh` (31/10), chỉ ở các tệp của sàn
thiết kế. Máy đếm lại trên mã 3.12.0: 38 lời gọi đọc đầu ra dài theo kho mà không đặt trần, trong 32 tệp.

**Dựng lại được trên 3.12.0**, bằng cặp kho mẫu dưới trần và trên trần: bước kiểm trước thẻ thoát 3; bước soạn đầu vào lượt chấm
thoát 2 khi hồ sơ khai `carry_inputs`; `loop-health.mjs --at` đếm 0 thay vì số thật khi sổ chạy vượt 1 MiB, và nói «không đọc được
cây» khi danh sách hồ sơ vượt 1 MiB. Lưới trước-gộp và phép kiểm trước khi đẩy vẫn chạy ở kho trên trần.

**Vật của vòng:**

1. 29 lời gọi trong 25 tệp nhận `maxBuffer: 1 << 28` (256 MiB, mức gói đã dùng ở chỗ khác).
2. Một tệp ca `tests/workflows/tran-doc-danh-sach.test.mjs`, bốn ca TD-1…TD-4, chạy trong bộ bài `workflows` của CI.
3. Năm gói lên `3.12.1`, câu «Khớp phiên bản» của GUIDE, mục `## 3.12.1` của CHANGELOG, bản đồ vẽ lại.

## Criteria

- AC-1: Given cặp kho mẫu có danh sách tệp ngay dưới và ngay trên 1 MiB, kho khai `stale_scope: paths`, When chạy bước kiểm bằng chứng còn mới (`pr-san-sang.mjs --chi-xet`), Then cả hai thoát 0 «bằng chứng còn mới»; trên kho lớn, tệp ngoài `paths` đổi thì vẫn thoát 0, tệp trong `paths` đổi thì thoát 2 và gọi tên đúng tệp ấy.
- AC-2: Given cùng cặp kho và một hồ sơ có eval khai `carry_inputs`, When chạy bước soạn đầu vào lượt chấm (`s4-args.mjs`), Then cả hai thoát 0 và eval ấy mang băm đầu vào; ở kho dưới trần, băm bằng băm của bản gỡ trần.
- AC-3: Given một hồ sơ có sổ chạy vượt 1 MiB và một kho có danh sách hồ sơ vượt 1 MiB, When đo sức khoẻ vòng tại một commit (`loop-health.mjs --at`), Then số lượt bị hạ tầng đốt bằng đúng số dòng ghim lại trong sổ, và lệnh không nói «không đọc được cây».
- AC-4: Given mọi tệp mã của các gói (trừ `vendor/` và `evals/`), When quét lời gọi git đồng bộ đọc đầu ra dài theo kho, Then mọi lời gọi đặt trần từ 16 MiB, trừ tám tệp để lại có tên và lý do; tệp để lại nào không còn thiếu trần thì ca cũng đỏ.
- AC-5: Given cây đã sửa, When chạy vùng 3 của suite plugins (ca vĩnh viễn P200), Then lệnh thoát 0 — năm gói lõi mang CÙNG một số hợp semver, mô tả `acceptance-gate` có mục của đúng số ấy, mô tả `feature-loop` khai cặp `acceptance-gate >= <số>`, và câu «Khớp phiên bản» của GUIDE dựng từ số trong tệp khai.
- AC-6: Given cây đã sửa, When chạy mọi lệnh suite của lượt chấm (`feature_loop.suite_keys` — các khoá đọc từ CI theo `suites_from_ci` của kho kit) cộng bộ test gói Điều phối tại máy, Then mọi lệnh XANH trên đúng commit lượt chấm.
- AC-7: Given mốc `5d38d52f5` (thẻ `v3.12.0`), When so cây `plugins/` với HEAD (`chay.sh pham-vi`), Then ngoài năm tệp khai, 25 tệp đổi trùng byte với mốc sau khi bỏ đúng chuỗi trần bộ đệm; năm tệp khai chỉ đổi dòng `version` và `description`; không hồ sơ nào khác được ký trong cửa sổ.
- AC-8: Given khối INIT-CI-COPY-LIST của `acceptance-init` và gạch «Lớp chép CI» của mục 3.12.1, When so tệp nào của lớp chép đổi từ mốc (`chay.sh lop-chep`), Then tập đổi rỗng và gạch nói đúng chữ «không chép gì».
- AC-9: Given mục 3.12.1 của `CHANGELOG.md` cùng hợp đồng này và tệp ca, When đọc mọi đoạn của mục, Then (i) phần lỗi nói đúng ba chỗ hỏng và không rộng hơn điều đã dựng lại; (ii) phần ai bị ảnh hưởng, giới hạn và phần kho làm gì khi nhận đủ để một kho tự quyết có cần nâng không; (iii) căn cứ chọn số, câu kho nhận, năm dòng số và dòng hiệu chuẩn khớp Notes và sổ quyết định. (judgment)
- AC-10: Given số trong tệp khai `acceptance-gate` ở HEAD khác gốc vòng, When chạy khoá `kiem_ban_cai_moc`, Then lệnh chạy TRỌN kiểm bản cài trên HEAD và thoát 0 với «TỔNG KẾT: ĐẠT … — HEAD (<sha>) cài đúng tag»; đỏ thì KHÔNG cắt mốc.

## Coverage

- Trục A · cỡ đầu ra của git: dưới trần | ngay trên trần `[thước CE: mặc định maxBuffer của Node]` · Trục B · hậu quả khi vượt: dừng
  có lời (AC-1, AC-2) | im lặng, số sai (AC-3) `[thước CE: dựng lại trên 3.12.0]` · Trục C · lời gọi: gọi thẳng lệnh liệt kê | hàm
  bọc | lệnh dạng chuỗi | trần quá nhỏ (AC-4) `[thước CE: quét toàn bộ mã gói]`. Vật của lần cắt số theo nếp release-3-12-0: tệp khai →
  AC-5 · bộ kiểm → AC-6 · phạm vi diff → AC-7 · lớp chép → AC-8 · ghi chú → AC-9 · bản cài → AC-10.

## Đường đo

- bỏ đường-đo — bản vá không có hồ sơ cơ hội; giá trị đọc bằng việc một kho tiêu thụ cài thẻ.

## Out of scope

- Ba tệp lõi hạng T3 (`lib/chan-lo-trinh.cjs`, `lib/do-san-tren-nen.cjs`, `lib/workspace-record.cjs`). Hai tệp sau chỉ đọc vài dòng. Tệp
  đầu còn chạm trần khi kho bật `lo_trinh.chan` và riêng danh sách dưới `_acceptance/` vượt 1 MiB; vá nó cần một vòng T3.
- Bốn tệp thuộc lớp chép CI (`ho-so-tom-tat.cjs`, `product-map.mjs`, `tin-hieu.mjs`, `tri-thuc.mjs`): đầu ra nhỏ, mà đổi chúng thì mọi
  kho chép tay phải chép lại.
- Nâng kho tiêu thụ nào lên 3.12.1, dời thư mục kit trên máy nào, chiến dịch ghim lại của mốc.
- Lộ trình: bản vá không có hàng; không đổi mốc nào của đợt đang chạy.

> Out of scope = scope-truth (Gate 1 duyệt mục này). Rationale/trade-off từng mục → 1 entry `descope` trong `decisions.jsonl`.

## Notes

- Hạng T2: không tệp nào của PR khớp `t3_paths`. Trần 3 lượt gọi người; dự kiến 2 (lời giao, Cổng Bằng chứng).
- **Cân trên mọi kho.** Kho dưới 1 MiB: không đổi gì — Node chỉ dùng bộ đệm tới cỡ đầu ra thật, trần cao hơn không tốn thêm bộ nhớ.
  Kho trên 1 MiB: lệnh đang dừng thì chạy, số đang đếm thiếu thì đủ. Không thấy ai dựa vào việc lệnh dừng.
- **Chiều đỏ nằm trong lịch sử:** commit `ddd5aa878` mang bốn ca đỏ trên mã 3.12.0; commit `18561d46b` mang bản vá và bốn ca xanh. Mỗi ca
  TD-1…TD-3 còn tự gỡ trần trên một bản sao gói và đòi đúng triệu chứng cũ.
- **Danh sách chỗ gọi có hai nguồn:** máy này quét, và một phiên khác ở máy khác lập riêng danh sách 38 chỗ; hai bên khớp.
- **Thẻ gắn vào đâu.** Thẻ `v3.12.1` gắn TAY vào commit gộp của PR này sau khi CI trên chính commit ấy xanh, chỉ sau chữ ký Cổng Bằng
  chứng và chữ của chủ kho. Gộp bằng commit gộp, không squash, không bật tự gộp.
- **Nếu một PR đổi vật khác vào nhánh chính trước PR này** thì AC-7 đỏ sau khi gộp nhánh chính vào nhánh: khi ấy gắn thẻ vào commit cuối
  của nhánh trước lần gộp, theo tiền lệ 3.1.1, hoặc kể thêm hồ sơ kia vào mốc.
- **Năm dòng số:** cửa sổ không có vòng đã ký và gộp; mẫu số rỗng. **Dòng hiệu chuẩn:** `ĐẠT đã ký → prod đỏ: 0 / 1` (01/01), N không tăng
  nên vô hiệu.
- **Luật chiều rộng (b):** bản vá cho lỗi một kho tiêu thụ sắp vấp, chủ kho gọi tên; không phải vòng đo thước của thước.
