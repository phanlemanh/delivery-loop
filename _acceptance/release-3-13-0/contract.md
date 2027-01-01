---
schema_version: 1
feature: Phát hành kit 3.13.0 — kho có danh sách tệp dài hơn 1 MiB chạy lại được trọn vòng nghiệm thu, và hỏi giám sát «tiến độ» thì nhận đủ mọi việc chưa gộp, việc nào đang chờ gì
slug: release-3-13-0
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: scripts của ba gói (một tham số mỗi chỗ gọi) + tệp khai năm gói + GUIDE + CHANGELOG + lộ trình + hai tệp ca + hồ sơ — KHÔNG dính t3_paths
surfaces: [cli]
status: signed-off
approved_by:
approved_at:
veto_state: mo
veto_opened_at: 2027-01-01T12:46:53Z
---

# Acceptance Contract: release-3-13-0

## Context

**Lời giao:** chủ kho gõ 01/01/2027 «Vá và mở PR», trả lời câu máy hỏi về vá lỗi 1 MiB trên một nhánh riêng, đẩy lên GitHub và mở PR
nháp cho bản 3.12.1. Cùng tối, PR #177 vào nhánh chính lúc PR của bản vá vừa mở; máy hỏi có cho #177 đi cùng bản vá trong một bản 3.13.0
không, chủ kho gõ «Đi cùng». Lời giao không gồm ký, gộp, gắn thẻ hay nâng kho nào.

**Nền:** thẻ trước `v3.12.0` = `5d38d52f5`. Nhánh vòng cắt từ thẻ ấy rồi gộp `c6a8c709d` (đỉnh nhánh chính, gộp PR #177) vào. Một hồ sơ
mang cả bản vá lẫn lần cắt số.

**Cửa sổ này có gì.** Một PR gộp trên lối cha-đầu `5d38d52f5..c6a8c709d`: #177 «trả lời tiến độ đủ việc, đủ lý do» — đổi vật, chỉ gói
`dispatch`, hồ sơ `gio-gop-ca-dot` · `signed-off`. Cộng bản vá của chính vòng này.

**Kho chờ nhận:** một kho tiêu thụ đang chạy đợt, danh sách tệp sắp vượt 1 MiB (đọc 01/01: còn khoảng 13 000 byte, tăng cỡ ấy mỗi ngày).
Một kho tiêu thụ khác đã vượt từ trước 01/11.

**Lỗi được vá.** `execFileSync` và `spawnSync` của Node giữ tối đa 1 048 576 byte đầu ra khi lời gọi không đặt `maxBuffer`; quá mức thì
ném `spawnSync git ENOBUFS`. Lớp lỗi này đã được vá một lần ở hồ sơ `va-design-floor-kho-lon-nhanh-chinh` (31/10), chỉ ở các tệp của sàn
thiết kế. Trên mã 3.12.0 có 38 lời gọi đọc đầu ra dài theo kho mà không đặt trần, trong 32 tệp; #177 thêm một lời gọi nữa, ca quét của
vòng này bắt được ngay khi gộp.

**Dựng lại được trên 3.12.0**, bằng cặp kho mẫu dưới trần và trên trần: bước kiểm trước thẻ thoát 3; bước soạn đầu vào lượt chấm
thoát 2 khi hồ sơ khai `carry_inputs`; `loop-health.mjs --at` đếm 0 thay vì số thật khi sổ chạy vượt 1 MiB, và nói «không đọc được
cây» khi danh sách hồ sơ vượt 1 MiB. Lưới trước-gộp và phép kiểm trước khi đẩy vẫn chạy ở kho trên trần.

**Vật của vòng:**

1. 30 lời gọi trong 26 tệp nhận `maxBuffer: 1 << 28` (256 MiB, mức gói đã dùng ở chỗ khác).
2. Tệp ca mới `tests/workflows/tran-doc-danh-sach.test.mjs`, bốn ca TD-1…TD-4, chạy trong bộ bài `workflows` của CI.
3. Ca GC-7 của `gio-gop-ca-dot` thôi đỏ vì lên số phiên bản: gói gốc vòng trong ca mang số của gói đang kiểm.
4. Năm gói lên `3.13.0`, câu «Khớp phiên bản» của GUIDE, mục `## 3.13.0` của CHANGELOG, Mốc K của lộ trình thành mốc này, bản đồ và
   trang lộ trình vẽ lại.

## Criteria

- AC-1: Given cặp kho mẫu có danh sách tệp ngay dưới và ngay trên 1 MiB, kho khai `stale_scope: paths`, When chạy bước kiểm bằng chứng còn mới (`pr-san-sang.mjs --chi-xet`), Then cả hai thoát 0 «bằng chứng còn mới»; trên kho lớn, tệp ngoài `paths` đổi thì vẫn thoát 0, tệp trong `paths` đổi thì thoát 2 và gọi tên đúng tệp ấy.
- AC-2: Given cùng cặp kho và một hồ sơ có eval khai `carry_inputs`, When chạy bước soạn đầu vào lượt chấm (`s4-args.mjs`), Then cả hai thoát 0 và eval ấy mang băm đầu vào; ở kho dưới trần, băm bằng băm của bản gỡ trần.
- AC-3: Given một hồ sơ có sổ chạy vượt 1 MiB và một kho có danh sách hồ sơ vượt 1 MiB, When đo sức khoẻ vòng tại một commit (`loop-health.mjs --at`), Then số lượt bị hạ tầng đốt bằng đúng số dòng ghim lại trong sổ, và lệnh không nói «không đọc được cây».
- AC-4: Given mọi tệp mã của các gói (trừ `vendor/` và `evals/`), When quét lời gọi git đồng bộ đọc đầu ra dài theo kho, Then mọi lời gọi đặt trần từ 16 MiB, trừ tám tệp để lại có tên và lý do; tệp để lại nào không còn thiếu trần thì ca cũng đỏ.
- AC-5: Given cây đã sửa, When chạy vùng 3 của suite plugins (ca vĩnh viễn P200), Then lệnh thoát 0 — năm gói lõi mang CÙNG một số hợp semver, mô tả `acceptance-gate` có mục của đúng số ấy, mô tả `feature-loop` khai cặp `acceptance-gate >= <số>`, và câu «Khớp phiên bản» của GUIDE dựng từ số trong tệp khai.
- AC-6: Given cây đã sửa, When chạy mọi lệnh suite của lượt chấm (`feature_loop.suite_keys` — các khoá đọc từ CI theo `suites_from_ci` của kho kit) cộng bộ test gói Điều phối tại máy, Then mọi lệnh XANH trên đúng commit lượt chấm.
- AC-7: Given nhánh chính `c6a8c709d` và thẻ `v3.12.0`, When so cây `plugins/` (`chay.sh pham-vi`), Then (i) từ `c6a8c709d` tới HEAD, ngoài năm tệp khai, 26 tệp đổi trùng byte với mốc so sau khi bỏ đúng chuỗi trần bộ đệm, và năm tệp khai chỉ đổi dòng `version` và `description`; (ii) từ `v3.12.0` tới `c6a8c709d` chỉ `plugins/dispatch/` đổi; (iii) tập hồ sơ được ký từ `v3.12.0` tới HEAD bằng đúng `gio-gop-ca-dot`.
- AC-8: Given khối INIT-CI-COPY-LIST của `acceptance-init` và gạch «Lớp chép CI» của mục 3.13.0, When so tệp nào của lớp chép đổi từ `v3.12.0` (`chay.sh lop-chep`), Then tập đổi rỗng và gạch nói đúng chữ «không chép gì».
- AC-9: Given mục 3.13.0 của `CHANGELOG.md` cùng nguồn nó chép, When đọc MỌI đoạn của mục, Then (i) mục con của bản vá nói đúng ba chỗ hỏng đã dựng lại, không rộng hơn; (ii) mục con của #177 nói đúng điều hợp đồng của nó và README của gói Điều phối nói, kèm giới hạn đã ký; (iii) một kho đọc xong biết mình có bị ảnh hưởng không và phải làm gì khi nhận; (iv) năm dòng số khớp `do-dong-1.md`, `usage-report.md` của #177 và sổ quyết định, ô đếm tay nói rõ; (v) căn cứ chọn số, câu kho nhận, điều kiện tin cậy, dự báo và dòng hiệu chuẩn khớp Notes và hợp đồng của #177. (judgment)
- AC-10: Given số trong tệp khai `acceptance-gate` ở HEAD khác gốc vòng, When chạy khoá `kiem_ban_cai_moc`, Then lệnh chạy TRỌN kiểm bản cài trên HEAD và thoát 0 với «TỔNG KẾT: ĐẠT … — HEAD (<sha>) cài đúng tag»; đỏ thì KHÔNG cắt mốc.

## Coverage

- Trục A · cỡ đầu ra của git: dưới trần | ngay trên trần `[thước CE: mặc định maxBuffer của Node]` · Trục B · hậu quả khi vượt: dừng
  có lời (AC-1, AC-2) | im lặng, số sai (AC-3) `[thước CE: dựng lại trên 3.12.0]` · Trục C · lời gọi: gọi thẳng lệnh liệt kê | hàm
  bọc | lệnh dạng chuỗi | trần quá nhỏ (AC-4) `[thước CE: quét toàn bộ mã gói]`. Vật của lần cắt số theo nếp release-3-12-0: tệp khai →
  AC-5 · bộ kiểm → AC-6 · phạm vi diff và cửa sổ hồ sơ → AC-7 · lớp chép → AC-8 · ghi chú → AC-9 · bản cài → AC-10.

## Đường đo

- bỏ đường-đo — mốc phát hành không có hồ sơ cơ hội; ngưỡng của #177 sống ở hồ sơ của nó.

## Out of scope

- Ba tệp lõi hạng T3 (`lib/chan-lo-trinh.cjs`, `lib/do-san-tren-nen.cjs`, `lib/workspace-record.cjs`). Hai tệp sau chỉ đọc vài dòng. Tệp
  đầu còn chạm trần khi kho bật `lo_trinh.chan` và riêng danh sách dưới `_acceptance/` vượt 1 MiB; vá nó cần một vòng T3.
- Bốn tệp thuộc lớp chép CI (`ho-so-tom-tat.cjs`, `product-map.mjs`, `tin-hieu.mjs`, `tri-thuc.mjs`): đổi chúng thì mọi kho chép tay
  phải chép lại. Ba tệp sau chỉ đọc đầu ra nhỏ. Tệp đầu đọc danh sách commit: kho có từ khoảng 25 nghìn commit trên nhánh chính thì dải
  tóm tắt hồ sơ ghi sai ngày bản đã chấm tới nhánh chính (dựng lại 01/01 trên kho mẫu 25 000 và 26 000 commit).
- Mười hai giới hạn chủ kho đã nhận khi ký #177: không sửa ở mốc này.
- Nâng kho tiêu thụ nào lên 3.13.0, dời thư mục kit trên máy nào, chiến dịch ghim lại của mốc.
- Các hàng DP16, KV1, CN1 và mọi lỗi kit khác mới báo trong tối 01/01: vào sổ, không vào mốc.

> Out of scope = scope-truth (Gate 1 duyệt mục này). Rationale/trade-off từng mục → 1 entry `descope` trong `decisions.jsonl`.

## Notes

- Hạng T2: không tệp nào của PR khớp `t3_paths`. Trần 3 lượt gọi người; dự kiến 3 (lời giao, «Đi cùng», Cổng Bằng chứng).
- **Cân trên mọi kho.** Kho dưới 1 MiB: bản vá không đổi gì — Node chỉ dùng bộ đệm tới cỡ đầu ra thật, trần cao hơn không tốn thêm bộ
  nhớ. Kho trên 1 MiB: lệnh đang dừng thì chạy, số đang đếm thiếu thì đủ. Không thấy ai dựa vào việc lệnh dừng. #177: kho không chạy đợt
  không đổi gì.
- **Chiều đỏ nằm trong lịch sử:** commit `ddd5aa878` mang bốn ca đỏ trên mã 3.12.0; commit `18561d46b` mang bản vá và bốn ca xanh. Mỗi ca
  TD-1…TD-3 còn tự gỡ trần trên một bản sao gói và đòi đúng triệu chứng cũ. Ca TD-4 đỏ thật một lần nữa ở `d36284f72`, khi #177 vào.
- **Danh sách chỗ gọi có hai nguồn:** máy này quét, và một phiên khác ở máy khác lập riêng danh sách 38 chỗ; hai bên khớp.
- **Ca GC-7** so từng byte với gói ở gốc vòng của nó, kể cả câu in số phiên bản, nên mọi lần lên số đều làm nó đỏ. Sau khi sửa, đổi thử một
  câu chẩn đoán thì ca vẫn đỏ «đợt cũ bị đổi».
- **Thẻ gắn vào đâu.** Thẻ `v3.13.0` có chú thích, gắn TAY vào commit gộp của PR này sau khi CI trên chính commit ấy xanh, chỉ sau chữ ký
  Cổng Bằng chứng và chữ của chủ kho. Gộp bằng commit gộp, không squash, không bật tự gộp.
- **Năm dòng số:** bảng ở mục 3.13.0 của CHANGELOG là bản đầy đủ. Ô «3 g 17» đếm tay từ commit `89a44734b` (16:25, trước lượt chấm 1) tới
  chữ ký `7bbe77594` (19:42). Dòng 2 đếm theo lần ngồi: Cổng Đáng (31/12), Cổng Phạm vi, trả lại ở Cổng Bằng chứng, ký — 4. Dòng 3: hai
  lượt chấm đều không bị chặn. Dòng 4–5 cộng từ `usage-report.md`: vật 35 036, tìm-lỗi 78 734, tổng hợp 26 097. Ký chưa gộp: 0.
- **Lượt chấm sai do phép-đo-tự-dối: 0** — đếm tay 01/01 trên sổ quyết định của `gio-gop-ca-dot`.
- **Dòng hiệu chuẩn:** `ĐẠT đã ký → prod đỏ: 0 / 1` (01/01), N không tăng nên vô hiệu.
- **Luật chiều rộng (b):** #177 là vòng meta chủ kho gọi tên bằng chữ dựng tối 31/12, sau khi một kho tiêu thụ nhận mốc 3.12.0. Bản vá là
  lỗi một kho tiêu thụ sắp vấp, không phải vòng đo thước của thước.
- **Hồ sơ đổi tên:** vòng mở với tên `release-3-12-1`; đổi sang `release-3-13-0` khi chủ kho gõ «Đi cùng». Các commit trước đó giữ tên cũ.
- Known limits — chọn ở Cổng Bằng chứng 2027-01-01:
  - Ngoài-1: ở kho trên 1 MiB, bài kiểm chưa chứng minh dấu vân tay đầu vào của lượt chấm tính đủ mọi tệp.
  - Ngoài-2: lưới canh tái phát không thấy lời gọi mới nằm trong tám tệp được miễn, hay dùng lệnh git ngoài danh sách nó biết.
  - Ngoài-3: cùng điểm với Ngoài-1, lượt chấm 1 tìm ra và được mang sang.
  - Ngoài-4: cùng điểm với Ngoài-2, lượt chấm 1 tìm ra và được mang sang.
- Ngoài-1 (máy định tuyến 2027-01-01, đề xuất S4 known-limits): Bài kiểm cho kho rất lớn chỉ xác nhận có sinh ra dấu vân tay nội dung, không xác nhận dấu đó tính đủ mọi tệp. Nếu sau này danh sách tệp bị cắt cụt, người dùng có thể nhận kết quả chấm cũ được dùng lại dù tệp đã đổi mà bài kiểm vẫn xanh. — `tests/workflows/tran-doc-danh-sach.test.mjs`
- Ngoài-2 (máy định tuyến 2027-01-01, đề xuất S4 known-limits): Lưới canh lỗi kho lớn không bắt được mọi chỗ mới thêm về sau, ví dụ thêm vào tệp đang được miễn hoặc dùng một loại lệnh lưới chưa biết. Khi đó người dùng kho lớn có thể lại gặp lệnh dừng giữa chừng mà không được báo trước lúc phát hành. — `tests/workflows/tran-doc-danh-sach.test.mjs`
- Ngoài-3 (máy định tuyến 2027-01-01, đề xuất S4 known-limits): Bài kiểm chưa chứng minh được rằng ở kho rất lớn, dấu vân tay của các tệp được chấm tính đủ mọi tệp. Nếu sau này việc đọc danh sách bị cắt cụt mà không báo lỗi, bài kiểm vẫn xanh và một thay đổi ở tệp có thể không được nhận ra. — `tests/workflows/tran-doc-danh-sach.test.mjs`
- Ngoài-4 (máy định tuyến 2027-01-01, đề xuất S4 known-limits): Lưới canh để lỗi kho lớn không quay lại còn hở: một chỗ đọc mới viết sau này, nằm trong phần được miễn hoặc thuộc loại lệnh lưới không nhìn tới, vẫn qua được kiểm tra. Khi đó người dùng kho lớn có thể lại gặp lệnh dừng giữa chừng. — `tests/workflows/tran-doc-danh-sach.test.mjs`
