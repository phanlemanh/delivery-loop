# Thiết kế — vòng «vá lỗi đợt nen» (`va-loi-dot-nen`)

*2026-11-28 · hạng T3 · gốc nhánh `c3ecef50` (thẻ `v3.2.0`).*

Gốc: đề bài `migration/de-bai-va-chin-loi-dot-nen.md` và đề xuất `migration/de-xuat-sua-chin-loi-dot-nen.md` (nhánh
`chuyen-nha`, đọc bằng `git show origin/chuyen-nha:<tệp>`); hạt giống tổng kết đợt `nen` của Inventory (PR #40); hạt
giống KY3 `docs/plans/2026-10-20-hat-giong-the-pass-giau-muc-trong-hop-dong.md`; ngưỡng mở lại (a) của ADR 0028. Chủ kho
mở vòng ở phiên giữ đợt: «Mở sau Mốc A», rồi «Mở vòng vá» khi thẻ đã có.

## 1. Vòng làm gì

Bảy chỗ sửa hẹp trong chín lỗi kit C1–C9 của đợt `nen`: năm chỗ sửa (C1, C2, C3 phần thẻ, C4, C8 nửa hẹp) và hai cờ vàng
(C6, C7). Không làm: C9 (vòng sổ khoá V2a), C5 (chỉ ghi hạt giống), C8 nửa rộng (thiết kế «ghim lại theo mốc»). Không chỗ
nào đổi mặc định của kit: mọi chỗ là sửa đúng tầng, bộ đọc khoan dung hoặc cờ vàng.

Người hưởng: người ký Cổng Bằng chứng ở mọi kho (C1, C2, C3, C6, C7, C8 — nguyên tố 2: màu xanh phải từng chạy chiều đỏ)
và giám sát đợt (C4 — số đo cho «khoá biết lượt đã chết»).

## 2. Từng chỗ sửa

### C1 — eval lệnh chữ có `ref` là tệp lệnh mà bên đọc nhận

**Hôm nay.** `s4-args.mjs` chỉ đặt `ref` cho eval `cmd: config:…`. Eval lệnh chữ (`bash _acceptance/<slug>/rang/chay.sh
AC-1`, `node tests/scripts/x.test.mjs`) đi vào args không có `ref`, trong khi lời giao bước tổng hợp bảo «verifier =
field ref». Bước tổng hợp tự điền — DL2 lượt 2–3 ghi `verifier: script` và L2 bác ở CI.

**Sửa.** Trong `s4-args.mjs`, với eval có `cmd` không bắt đầu `config:`:
1. eval tự khai `ref:` trong `evals.yaml` → giữ nguyên (thêm `ref` vào danh sách khoá bộ đọc lấy);
2. ngược lại → `ref` = token ĐẦU TIÊN của lệnh mà **chính bên đọc bằng chứng** nhận: hàm mới `tepLenhCua(cmd, root)` ở
   `lib/tep-lenh.cjs` thử từng token qua `isAuthenticVerifier` của `lib/evidence-core.cjs` (cùng hàm L2 dùng) và trả
   đường tương đối gốc kho. Bên viết hỏi bên đọc, không chép regex;
3. không token nào được nhận → một dòng cảnh báo `s4-args: cảnh báo: eval <id> là lệnh chữ không trỏ tệp lệnh nào bên
   đọc nhận — verifier sẽ ghi «không có nguồn»`, args mang `refKhongNguon: true`; lời giao bước tổng hợp đổi một câu:
   eval có `refKhongNguon` ghi `verifier: không có nguồn` (L2 bác — đúng sự thật, không bịa).

Eval `config:` giữ nguyên từng byte (ca kiểm so tệp args cũ/mới trên cùng hồ sơ).

### C2 — ô «PASS (mang từ vòng N)» được đếm

**Hôm nay.** Hàng bảng của eval mang sang do tác tử tổng hợp viết; ca Inventory VP10 lượt 7 ghi `PASS (mang từ vòng 3)`,
`gate-card.js` so đúng chữ `PASS` nên đếm 0 đạt.

**Sửa, hai đầu một khuôn.** Khuôn ô đặt MỘT chỗ có marker `CARRY-VERDICT-CELL` trong `acceptance-verify.js`:
`PASS (mang từ vòng {N})`. (a) Bên viết: sau khi tác tử trả báo cáo, MÃ chuẩn hoá ô phán quyết của hàng mỗi eval mang
sang về đúng khuôn (cùng chỗ đang chèn khung ui-check — `chenKhungCarry`), N lấy từ `carriedForReport`. (b) Bên đọc:
`gate-card.js` nhận ô bắt đầu bằng `PASS` theo sau là dấu mang sang (`mang từ vòng N`) là đạt, và in một cờ vàng
«k eval mang sang từ lượt trước, lượt này không chạy lại». Ô khác (`FAIL`, `UNCERTAIN`, `PASS?`) vẫn không đếm. Báo cáo
cũ đã có ô ấy cũng được đếm (đường đọc cũ). Ca khứ hồi: khuôn rút từ bên viết, báo cáo do workflow chạy thật qua
`tests/workflows/harness.mjs` sinh, đọc bằng `gate-card.js --extract`.

### C3 — thẻ in mục trong hợp đồng mức vừa (KHÔNG đổi luật phán quyết)

**Hôm nay.** Phán quyết chỉ REJECT theo mục trong hợp đồng mức nặng (`triageHighInContract`). Mục mức vừa để PASS;
`review-findings.md` có chúng ở `## Trong hợp đồng`, thẻ in «0 mục cần mắt người» (hạt giống KY3).

**Sửa.** (a) Bên viết: workflow dựng mục `## Trong hợp đồng` của `review-findings.md` bằng MÃ từ `triaged` (khuôn
`IN-CONTRACT-ITEM-TEMPLATE` một chỗ có marker), thay phần tác tử viết. (b) Bên đọc: `lib/out-of-contract.cjs` thêm bộ đọc
mục ấy (khoan dung: báo cáo cũ viết tự do vẫn đọc từng gạch đầu dòng mức ngoài cùng); `gate-card.js` ở Cổng Bằng chứng,
khi phán quyết thuộc họ PASS và có mục, in khối «Trong hợp đồng — còn N mục mức vừa máy không tự trả lại» liệt từng mục
(tiêu đề · tệp:dòng · AC). Không có mục → thẻ như cũ từng byte.

### C4 — nhả khoá ghi sự kiện

**Hôm nay.** `nhaKhoa` (`dispatch/scripts/ghi.mjs`) xoá thư mục khoá, không ghi sổ. crm: 692 sự kiện `cap`, 0 nhả.

**Sửa.** Sau khi xoá khoá, `ghiSuKien(thuMuc, { loai: 'nha', tai_nguyen, phien, slug, ma })` (`luc` do `ghiSuKien` đặt).
Khoá không có → không ghi. Bên đọc sổ hiện có (`dem`, `the`, `hoi`, `viec-cho`) lọc theo `loai` nên không vỡ — ca kiểm
chạy chúng trên sổ có dòng `nha`; sổ cũ không có dòng `nha` đọc như cũ.

### C8 nửa hẹp — PR chạm `paths` của hồ sơ đã ký thì xét lại

**Hôm nay.** `phanTepHoSo` (`lib/evidence-core.cjs`) chỉ nhìn tệp dưới `_acceptance/<slug>/`; PR đổi `decisions.jsonl`
của hồ sơ X cùng mã mà eval của X đo thì X được miễn xét. Câu NOTE nói «đổi … tệp eval trỏ tới — thì xét lại như
thường» mà mã không làm. Đã lọt ở crm (`74a29a68`) và ở Quỹ hàng — đúng ngưỡng mở lại (a) của ADR 0028.

**Sửa.** Trong `phanTepHoSo`: diff của PR có một tệp NGOÀI thư mục hồ sơ khớp một mục `paths` của chính hồ sơ ấy → coi
là đổi vật, trả tệp ấy vào `vat` (pre-merge xét lại như trước #468). Hồ sơ không có tệp nào trong diff vẫn không bị đụng
(`slug_in_diff` không đổi; STALE-DIFF-SCOPE-GUARD giữ nguyên). ADR 0028 thêm mục «Sửa 2026-11-28», không viết lại lịch sử.

### C6 (cờ vàng) — mục `paths` không khớp tệp nào

`lib/tep-lenh.cjs` thêm `pathsVang(evalsText, slug, cay)` dùng lại `dungCayPaths` + `phanLoaiMucPaths` của hồ sơ
`loc-paths-dong-mac-dinh`; mục mang mã `paths-khong-tro-toi-tep` là vắng; bỏ qua `_acceptance/<slug>/evidence/**` của
chính hồ sơ. `s4-args.mjs` in một dòng cảnh báo mỗi mục; thẻ Cổng Bằng chứng in một dòng gộp «mục paths không khớp tệp
nào: E2 → `src/x.ts`, …». Không chặn.

### C7 (cờ vàng) — tệp lệnh tự tính điểm rẽ nhánh

Cùng `tepLenhCua` của C1 (với eval `config:` thì dò trên lệnh đã giải): tệp lệnh có dòng (không phải chú thích) chứa
`merge-base` → cờ vàng «E<n>: tệp lệnh `<tệp>` tự tính điểm rẽ nhánh — sau khi gộp phép đo có thể xanh rỗng; đưa mốc so
vào lệnh». Tệp lệnh dùng mốc được đưa (đối số, sha ghim) → im. Luật chữ ở `eval-executors.md:275` thêm một câu trỏ cờ.
**Không** dựng biến môi trường đưa mốc so cho lệnh ở vòng này (CỘNG, ghi hạt giống — Hỏi-2).

### Một nguồn cho C6/C7 trên thẻ

Thẻ tự tính hai cờ bằng cùng hàm của `lib/tep-lenh.cjs` trên cây đang được ký, thay vì đọc một trường mới do `s4-args`
truyền qua workflow: không thêm khe viết→đọc nào, và dòng trên thẻ phản ánh đúng cây sẽ được gộp. Lệch nhỏ so với chữ
đề bài («`s4-args.mjs` soát … lên một dòng trên thẻ»): `s4-args` vẫn soát và in cảnh báo lúc chấm; thẻ soát lại bằng
cùng hàm lúc ký.

## 3. Cân trên mọi kho (luật 26/09)

| Chỗ | Kho không có sự cố được gì / mất gì | Hành vi cũ ai đang dựa |
|---|---|---|
| C1 | Không đổi byte nào với eval `config:`; eval lệnh chữ nay có verifier là đường tệp thay vì chữ tác tử tự điền | Không ai dựa vào chữ bịa; L2 đã bác nó |
| C2 | Không lượt mang sang → báo cáo và thẻ như cũ | Không ai dựa vào việc ô mang sang bị đếm 0 |
| C3 | Không mục mức vừa → thẻ như cũ từng byte; có thì thêm một khối đọc | Luật phán quyết không đổi |
| C4 | Sổ đợt thêm một dòng mỗi lần nhả; kho không chạy đợt không đổi | Bên đọc lọc theo `loai` (đã kiểm từng bên đọc) |
| C8 | PR chỉ đổi tệp chữ mà không chạm `paths` → im như cũ; chạm `paths` → xét lại như trước #468 | Đo lịch sử: số lần gộp bị kéo ở mục 5 |
| C6 | Cờ vàng, không chặn; kho có nhiều `paths` cũ vắng sẽ thấy dòng trên thẻ Cổng Bằng chứng của hồ sơ đang ký | Không |
| C7 | Cờ vàng, không chặn | Không |

## 4. Giới hạn khai

- C7 chỉ dò chuỗi `merge-base` trong tệp lệnh trực tiếp; tệp lệnh gọi tệp khác tự tính điểm rẽ, hay `A...HEAD` với `A` là
  tên nhánh, không bị bắt. Ngưỡng nâng: ≥ 1 làn ghim lại đỏ vì lớp này sau một mốc mà cờ không bật.
- C6 là cờ ở thẻ của hồ sơ đang ký; không quét hồ sơ đã ký.
- C1 không kiểm tệp lệnh tìm được có thật là thứ đo AC (chỉ chứng đường tồn tại và được bên đọc nhận).

## 5. Số đo đối chiếu

Xem mục «Đo lại 28/11» của hợp đồng (điền từ lượt đo chỉ-đọc bốn kho trước Cổng Phạm vi).
