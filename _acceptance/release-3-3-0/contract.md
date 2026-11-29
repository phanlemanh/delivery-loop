---
schema_version: 1
feature: Phát hành kit 3.3.0 — mốc gom, mang hai hồ sơ được ký sau thẻ v3.2.0 (vòng vá va-loi-dot-nen và vòng gốc xanh-phai-duoc-chung) tới kho tiêu thụ; chiến dịch ghim lại của mốc; kho chờ nhận onehub-inventory
slug: release-3-3-0
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: 5 tệp khai + câu khớp-phiên-bản của GUIDE + CHANGELOG + hồ sơ mốc + sổ chạy và báo cáo của hồ sơ được ghim lại + bản đồ — KHÔNG dính t3_paths
surfaces: [cli]
status: signed-off
approved_by: Phan Le Manh
approved_at: 2026-11-29
---

# Acceptance Contract: release-3-3-0

## Context

**Lời giao:** chủ kho 29/11/2026 ở phiên giữ đợt, nguyên văn «Mở mốc» — cắt MỘT mốc sau khi vòng gốc gộp, để
`onehub-inventory` nâng kit một lần (kế hoạch xử lý issue tồn đọng mục 5.3, chủ kho «Duyệt kế hoạch» cùng ngày). Đề bài
đầy đủ: `migration/de-bai-moc-gom-va-va-goc.md` trên nhánh `chuyen-nha` (không chép vào hồ sơ này). Lời mở phiên không
phải lời duyệt cổng nào.

**Kho chờ nhận:** `onehub-inventory` (đang ghim `v3.1.1`, chưa nhận `v3.2.0`) — nó có một hồ sơ trình ký dính cùng lúc
issue #48 và #49, hai lỗi vòng gốc đã sửa; đó là neo ngoài của mốc. Vòng này KHÔNG đụng kho tiêu thụ nào.

**Cửa sổ này có gì** — suy từ kho bằng quan hệ (AC-3), không chép tay. **Hai hồ sơ được ký** sau thẻ `v3.2.0` (`c3ecef50`):

| Hồ sơ | PR · commit gộp | Gói có tệp đổi |
|---|---|---|
| `va-loi-dot-nen` (vòng vá, T3) | #56 · `ce86ecd7` | `acceptance-gate`, `feature-loop`, `dispatch` |
| `xanh-phai-duoc-chung` (vòng gốc, T3) | #59 · `9a3a1ef8` | `acceptance-gate`, `feature-loop` |

Ba PR khác gộp vào nhánh chính trong cửa sổ không mang hồ sơ được ký mới: #40 (tổng kết đợt `nen`, hạt giống), #57 (hạt
giống năm issue tồn đọng), #58 (hạt giống «thứ tự và khuôn») — chỉ tài liệu. So thẻ `v3.2.0` với gốc vòng `9a3a1ef8`:
`acceptance-gate` đổi 10 tệp, `feature-loop` 2, `dispatch` 1; `roadmap`, `knowledge`, `diagram-design` không đổi.

**Vật của mốc** (trên nền `9a3a1ef8`):

1. Năm gói `acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` lên `3.3.0`; `diagram-design` giữ `3.0.0`.
   Luật đánh số của kho là ca vĩnh viễn P200: năm gói lõi mang CÙNG một số, `diagram-design` theo bản skill vendored — nên
   `roadmap` và `knowledge` lên số dù thư mục không đổi (tiền lệ 3.1.0 → 3.2.0). Mô tả hai gói lõi đổi mục `v3.3.0`; câu
   «Khớp phiên bản» của GUIDE đổi theo.
2. Mục `3.3.0` của `CHANGELOG.md`: đổi gì, ai bị ảnh hưởng, kho tiêu thụ làm gì khi nhận, lớp chép CI, giới hạn vòng gốc
   đã khai, năm dòng số, dự báo, điều kiện tin cậy, dòng hiệu chuẩn — một nguồn, hồ sơ không chép lại.
3. **Chiến dịch ghim lại của mốc** (GUIDE mục 7.1): một làn máy tại commit đã nâng số cho bảy hồ sơ (danh sách và lý do chọn ở Notes «Kế hoạch chiến dịch ghim lại») (AC-7). Hồ sơ không
   ghim lại: nêu tên và lý do ở Notes «Hồ sơ không ghim lại».
4. Hồ sơ này với `chay.sh` gọi lại `cua-so.sh` (release-2-39-0), `goi-chi-doi-so.sh` và `lop-chep-doi.sh` (release-3-1-0)
   với mốc `v3.2.0`, và nhóm `ghim-lai` (vị từ «bằng chứng còn mới» sẵn có của kit); dòng 1 của luật (c) đo bằng
   `do-dong-1.sh` của hồ sơ release-3-1-1 (kết quả `do-dong-1.md`); rà bộ kiểm trên commit gộp thử bằng `gop-thu.sh` của
   hồ sơ release-3-1-1; vẽ lại bản đồ và trang lộ trình.

Số là **3.3.0** (minor): cửa sổ thêm bề mặt mới trên thẻ Cổng Bằng chứng — khối «Trong hợp đồng» mức vừa/thấp, hai cờ
vàng (`paths` vắng, tệp lệnh tự tính điểm rẽ), khối «thẻ không đọc được», bảng «Điều kiện của PASS» — và một luật mới ở
lưới trước-gộp (PR chạm `paths` của hồ sơ đã ký thì hồ sơ ấy bị xét lại), theo nếp «minor cho bề mặt mới» (tiền lệ 3.1.0,
3.2.0). Không gỡ bề mặt nào, không đổi khuôn hồ sơ, không khoá cấu hình mới.

Source input: `git log v3.2.0..origin/main --first-parent` · nếp phát hành `_acceptance/release-3-2-0/` · Notes của hai
hồ sơ trong cửa sổ.

## Criteria

Mọi lệnh `chay.sh <nhóm>` đo ở HEAD: thẻ `v3.3.0` gắn vào commit gộp PR mốc (xem Notes «Thẻ gắn vào đâu»).

- AC-1: Given cây đã sửa, When chạy vùng 3 của suite plugins (ca vĩnh viễn P200), Then lệnh thoát 0 — P200 đòi năm gói lõi mang CÙNG một số hợp semver, `diagram-design` hợp semver, mô tả `acceptance-gate` có mục của đúng số ấy, mục ấy của `feature-loop` tự khai cặp `acceptance-gate >= <số>`, và câu «Khớp phiên bản» của GUIDE dựng từ số trong tệp khai.
- AC-2: Given cây đã sửa, When chạy mọi lệnh suite của lượt chấm (bốn mảnh scripts, hooks, ba vùng plugins, workflows) và `product-map --check`, Then mọi lệnh XANH.
- AC-3: Given tập hồ sơ ĐƯỢC KÝ sau thẻ `v3.2.0` tới HEAD, suy từ kho (`_acceptance/release-3-3-0/chay.sh cua-so`), When so với hai hồ sơ kể trong Context, Then hai tập BẰNG NHAU.
- AC-4: Given mốc `c3ecef50` (thẻ `v3.2.0`), When so thư mục `plugins/diagram-design/` và số của nó với HEAD (`chay.sh dd-giu`), Then thư mục KHÔNG có dòng đổi VÀ số bằng số ở mốc — `diagram-design` giữ `3.0.0` là đúng.
- AC-5: Given mốc `c3ecef50`, When liệt tệp đổi dưới `plugins/roadmap/` và `plugins/knowledge/` tới HEAD (`chay.sh goi-doi`), Then tập tệp đổi BẰNG đúng hai tệp khai VÀ mọi dòng đổi là dòng `"version"`.
- AC-6: Given khối INIT-CI-COPY-LIST của `acceptance-init`, gạch «Lớp chép CI» của mục `3.3.0` trong CHANGELOG và mốc `c3ecef50`, When so tệp nào của lớp chép đổi byte tới HEAD (`chay.sh lop-chep`), Then tập tệp đổi BẰNG tập ghi chú kể — ở mốc này là ba tệp `lib/evidence-core.cjs`, `lib/out-of-contract.cjs`, `lib/workspace-record.cjs`.
- AC-7: Given các hồ sơ mà chiến dịch ghim lại đã ghim, kể trong Context, When hỏi vị từ «bằng chứng còn mới» của kit cho từng hồ sơ ở HEAD (`chay.sh ghim-lai`), Then mọi hồ sơ trả «còn mới» và lệnh thoát 0 với «XANH: <n>/<n> hồ sơ của chiến dịch ghim lại còn mới ở HEAD».
- AC-8: Given mục `3.3.0` của `CHANGELOG.md` cùng nguồn nó chép, When đọc từng phần, Then (i) mỗi mục con của hai hồ sơ (dòng «Gốc:», gạch «Vật:», giới hạn trích) là chữ của hợp đồng hồ sơ ấy, không nói rộng hơn, và số giới hạn khớp Notes và sổ quyết định của hồ sơ; (ii) năm dòng số khớp nguồn đếm (sổ chạy, `usage-report.md`, sổ quyết định, `do-dong-1.md`); (iii) phần «Kho tiêu thụ làm gì khi nhận» nêu đủ năm điều: thẻ Cổng Bằng chứng đổi gì ở kho KHÔNG có sự cố nào (hồ sơ đã ký giữ thẻ như cũ; hồ sơ đang trình ký có thêm khối nào, khi nào khối vắng) · hồ sơ đang GIỮA VÒNG lúc nâng kit (số phép đạt đổi thế nào, kèm số đo «20/24 · 4 CHƯA đạt» → «24/24 đều đạt» và số nền 46/333) · cổng trước-gộp xét lại hồ sơ đã ký khi PR chạm `paths` của nó (kho nào thấy đỏ chỗ trước đây xanh, lối gỡ) · máy tự định tuyến không còn tự ghi mục mức nặng (kèm ước lượng tần suất từ lịch sử kho kit) · lớp chép CI (tệp nào đổi, có phải chép lại không); (iv) phần ấy mang sang đủ bốn giới hạn vòng gốc đã khai (bảng có mặt thì không in bốn cờ rời; bảng ghi «không điều nào chưa đạt» khi mục ngoài hợp đồng mang sang nằm ở dòng xám; bảng chỉ in, chưa đổi phán quyết nên issue #43 ở lại; hồ sơ có báo cáo đời cũ không có bảng). (judgment)
- AC-9: Given số trong tệp khai `acceptance-gate` ở HEAD khác gốc vòng, When chạy khoá `kiem_ban_cai_moc`, Then lệnh chạy TRỌN kiểm bản cài trên HEAD và thoát 0 với «TỔNG KẾT: ĐẠT … — HEAD (<sha>) cài đúng tag»; đỏ thì KHÔNG cắt mốc.

## Coverage

- Quét theo hai trục của nếp release-2-1-0 → 3.2.0, không quét lại: Trục A · vật của một lần cắt số (tệp khai | dòng
  khớp-phiên-bản | mô tả người-dùng-nhận-gì | phạm vi diff | gói đổi/không đổi | lớp chép CI | bản cài khớp thẻ) `[thước
  CE: bốn mươi mốc trước đã dùng thật]` · Trục B · hành trình hồ sơ (bằng chứng | biên merge | chiến dịch ghim lại)
  `[thước CE: xanh_sach_check + ADR 0012 + GUIDE mục 7.1]`. Ô Core → AC-1 · AC-2 · AC-3; gói giữ số → AC-4; gói chỉ đổi số →
  AC-5; lớp chép CI khớp ghi chú → AC-6; chiến dịch ghim lại → AC-7; ghi chú nhận chép đúng chữ nguồn và cân trên mọi kho →
  AC-8 (judgment); bản cài khớp thẻ → AC-9 (khoá KC1). Biên merge (bộ kiểm xanh trên commit gộp thử) rà riêng bằng
  `gop-thu.sh` ngoài lượt chấm — xem Notes.

## Đường đo

- bỏ đường-đo — mốc phát hành không có hồ sơ cơ hội; ngưỡng của từng vòng sống ở hồ sơ của nó.

## Out of scope

- Đổi dòng mã cổng hay mã gói — mốc phát hành KHÔNG dựng răng mới và không sửa engine (GUIDE mục 7.1); thấy lỗi engine
  thì dừng và báo.
- Cài 3.3.0 lên kho tiêu thụ nào, soạn đề bài nâng kit hay bảng khoá của từng kho — việc của phiên giữ đợt và phiên của kho
  nhận, sau khi thẻ có.
- Sửa sử cũ: mục CHANGELOG 3.2.0 trở về trước giữ nguyên.
- Sửa sổ giới hạn bằng tay (hàng sổ của `va-loi-dot-nen` lệch một hàng — Notes) và sửa lệnh đo vòng `do-vong.mjs` (dòng
  `gio-may` đếm sai phiên và cửa sổ) — hai hạt giống đã có, vòng riêng.
- Ghim lại hồ sơ hoá cũ từ TRƯỚC cửa sổ mà làn không nhận — xem Notes «Hồ sơ không ghim lại».
- Vòng kit `the-cong-pham-vi-noi-that-thu-tu` (nhánh `claude/the-cong-pham-vi-noi-that-thu-tu`, chưa có PR) — theo câu trả
  lời Hỏi-2 ở Cổng Phạm vi.

> Out of scope = scope-truth (Gate 1 duyệt mục này). Rationale/trade-off từng mục → 1 entry `descope` trong `decisions.jsonl`.

## Notes

- Hạng T2: không tệp nào của PR mốc khớp `t3_paths`. Trần 3 lượt gọi người; dự kiến 2 (Cổng Phạm vi, Cổng Bằng chứng).
  Mốc đi làn V ở Cổng Phạm vi khi không còn câu chỉ-người-biết (tiền lệ 2.5.0/2.7.0); mốc này có câu thật (Hỏi-1, Hỏi-2)
  nên Cổng Phạm vi dừng chờ người.
- `.claude-plugin/marketplace.json` không mang số kit nào nên không đổi.
- **Thẻ gắn vào đâu.** Thẻ `v3.3.0` gắn vào commit gộp PR mốc, sau khi job `tests` trên chính commit gộp ấy xanh — nếp của
  mọi mốc trừ 3.1.1. Lối B của 3.1.1 (thẻ vào commit cuối nhánh mốc) chỉ dùng khi một PR đổi `plugins/` hoặc mang hồ sơ
  được ký gộp vào nhánh chính giữa vòng — ca thật duy nhất có thể xảy ra là vòng `the-cong-pham-vi-noi-that-thu-tu` (sửa
  `gate-card.js`), xem Hỏi-2. PR chỉ tài liệu gộp giữa vòng thì gộp nhánh chính vào nhánh, không ghim lại.
- **Kế hoạch chiến dịch ghim lại** (đo 29/11 trên `9a3a1ef8` bằng vị từ `pr-san-sang.mjs --chi-xet` cho mọi hồ sơ đã ký, ở
  thẻ `v3.2.0` và ở gốc vòng): ở thẻ còn mới 4 hồ sơ (`dac-ta-ux-doc-so-man`, `doi-ten-ban-uy-quyen`,
  `giam-sat-doc-ban-uy-quyen`, `release-3-2-0`); ở gốc vòng còn mới 2 (`s4-scope-triage`, `xanh-phai-duoc-chung`), 250 cũ.
  Hoá cũ TRONG cửa sổ: ba hồ sơ 3.2.0 đã ghim, `va-loi-dot-nen` (vòng gốc sửa tiếp `gate-card.js`, `tep-lenh.cjs` sau chữ
  ký của nó) và hồ sơ mốc `release-3-2-0`; commit nâng số sẽ làm cũ nốt `s4-scope-triage` và `xanh-phai-duoc-chung`. Làn
  máy chạy MỘT lần với cờ `--tung-ho-so` tại commit nâng số cho bảy hồ sơ: sáu hồ sơ ấy (trừ hồ sơ mốc) và
  `tep-chung-khong-chan-gop` (đề bài gợi tên: PR #56 đổi ca TCG-7 trong `paths` của hai eval của nó; đo cho thấy nó đã cũ từ
  trước thẻ `v3.2.0`, nên làn quyết). Hồ sơ làn không ghim được thì AC-7 thu lại và Notes «Hồ sơ không ghim lại» nêu lý do.
- **Hồ sơ không đưa vào làn** (đề bài gợi tên ba hồ sơ đầu; vòng đo lại):
  - `bang-chung-cu-theo-dau-vao`, `doi-soat-ban-giao`: tiêu chí «vùng vật» (E7, E9) so `origin/main..HEAD` với danh sách tệp
    của vòng ấy — đỏ theo định nghĩa trên mọi nhánh khác nhánh chính, kể cả nhánh mốc (làn của mốc 3.2.0 đã đỏ đúng chỗ
    ấy). Ghim được bằng một làn chạy trên chính nhánh chính — việc để lại từ mốc 3.2.0, vẫn để lại. Hạt giống
    `docs/plans/2026-11-28-hat-giong-eval-vung-vat-chan-ghim-lai.md`.
  - `nang-repo-setup-0-10-4`: tiêu chí AC-7 của nó so với một gốc ghi cứng `87a392cd`, đỏ ở mọi nhánh khi nhánh chính đã
    tiến.
  - Hồ sơ mốc (`release-3-0-0` … `release-3-2-0`): đo một thời điểm, eval cửa sổ đổi kết quả khi nhánh chính tiến; các mốc
    trước không ghim lại hồ sơ mốc.
  - Bốn hồ sơ còn lại của cửa sổ 3.1.0–3.1.1 (`loi-gop-trong-cau-ky`, `mac-ky-co-phu-quyet`, `chuyen-gop`,
    `va-chu-ky-giu-cho-lenh-gop`): hoá cũ từ trước thẻ `v3.2.0`, mốc 3.2.0 không ghim; không ai gọi tên, không hồ sơ nào bị
    chặn vì chúng — lưới trước-gộp chỉ xét bằng chứng cũ của hồ sơ có tệp trong diff của PR.
  - 236 hồ sơ ghim trước thẻ `v3.0.0`: hoá cũ từ lần đổi bố cục `plugins/<tên>/` của 3.0.0 — nợ đã biết.
- **Lượt đo dài** (chạy trọn bộ kiểm; đề bài cho hai lượt không hỏi): làn ghim lại · lượt chấm · rà commit gộp thử. Đường
  nền đầu vòng không chạy (tiền lệ release-3-1-1, release-3-2-0): nền đối chiếu bằng CI push trên chính gốc vòng
  `9a3a1ef8` (job `tests` và `gate` SUCCESS, đọc 29/11 bằng một truy vấn GraphQL). Lượt thứ ba trở đi theo Hỏi-3.
- **Máy quá tải lúc mở vòng:** load average 133 trên 14 nhân (29/11 17:54, phần lớn do phiên khác chạy bộ kiểm). Một lượt
  sàng lọc trước — chạy eval riêng của 14 hồ sơ ứng viên — dừng sau 6/106 lệnh (cả 6 thoát 0); làn ghim lại với
  `--tung-ho-so` tự quyết từng hồ sơ nên không cần sàng lọc. Lệnh dài có thể chạm trần thời gian của công cụ: kết cục ấy là
  hạ tầng (nhãn `chet`/`mu`), không phải lỗi vòng.
- **Giới hạn của dòng 4–5** (token, phút máy): bảng năm dòng lấy out-token và phút S4 từ `usage-report.md` của từng hồ sơ.
  Dòng `gio-may` của `do-vong` KHÔNG dùng làm số: nó cộng cả phiên chỉ nhắc tên vòng, mở cửa sổ ở commit đầu của hồ sơ và
  đo trước khi gộp (hạt giống `docs/plans/2026-11-28-hat-giong-do-vong-dem-sai-phien-va-cua-so.md`). Hai vòng của cửa sổ
  đều có dòng `gio-may` mang bản ghi của phiên khác (`dl2-…`, `dl6-…`, `danh-gia-issue-…`) — đúng lỗi hạt giống ghi.
- **Rà biên merge** (ngoài lượt chấm): `_acceptance/release-3-1-1/gop-thu.sh` dựng một cây tách rời, HEAD = gộp `--no-ff`
  nhánh vòng vào `origin/main`, chạy đúng các lệnh suite của lượt chấm; kết quả ghi `gop-thu.md` và lên thẻ Cổng Bằng chứng.
  Cây gộp thử trùng byte cây đã chấm thì không chạy lại (lối chủ kho chọn ở mốc 3.2.0, đo và ghi vì sao).
- **Sổ giới hạn lệch một hàng** (ghi kèm, không làm — đề bài): bộ sinh hàng sổ giới hạn so SỐ LƯỢNG, không so nội dung,
  nên hàng sổ của `va-loi-dot-nen` trên nhánh chính không có hàng cho Ngoài-1 mà có hai hàng cho «VN-05 ngoai-diff». Mốc
  không sửa sổ bằng tay; hạt giống `docs/plans/2026-11-29-hat-giong-so-gioi-han-so-noi-dung.md`.
- **Cân trên mọi kho** — chi tiết ở mục 3.3.0 của CHANGELOG (AC-8 soi). Lớp chép CI ĐỔI ba tệp (đo 29/11:
  `lib/evidence-core.cjs`, `lib/out-of-contract.cjs`, `lib/workspace-record.cjs` trong 39 tệp của INIT-CI-COPY-LIST), nên
  kho nhận phải chép lại lớp CI — khác 3.2.0. Luật C8 nửa hẹp của lưới trước-gộp (vòng vá AC-5) đo trên lịch sử bốn kho
  (`va-loi-dot-nen` Notes): 2 lần gộp bị kéo xét lại trên 392 lần gộp từ 01/11 (kit 0/57, Inventory 0/117, crm 1/19, kho
  riêng tư 1/199). Máy tự định tuyến không còn tự ghi mục mức nặng (vòng gốc AC-9) — ước lượng trên lịch sử kho kit, đo
  29/11 bằng chính bộ đọc `out-of-contract.cjs` và hàm `laNang` của bên ghi trên 237 hồ sơ đã ký: 1 554 mục ngoài hợp đồng
  máy đề xuất ghi giới hạn hay chấp nhận, 98 mục (6,3 %) mức nặng, rải ở 62 hồ sơ (26 %) — ở kho bật khoá, khoảng một
  phần tư hồ sơ T2 xanh sẽ có thêm ít nhất một câu ở Cổng Bằng chứng.
- Điều kiện tin cậy (i) của dòng 4–5: `git diff --stat v3.2.0 HEAD -- plugins/feature-loop/workflows/
  plugins/feature-loop/agents/` KHÔNG rỗng — `acceptance-verify.js` +202/−3 (khối dựng bảng «Điều kiện của PASS» của vòng
  gốc). Đường phán quyết đổi thành phần KÈM răng cả hai chiều: tiêu chí AC-6 của `xanh-phai-duoc-chung` chạy workflow trên
  bản lành và trên bản bỏ khối dựng bảng, đòi verdict, `failedEvals`, `rejectFindings` bằng nhau ở mọi ô, và bản sao để
  hàng `do` kéo verdict về REJECT thì ca đỏ. Nên điều kiện (i) giữ theo vế «đổi kèm răng cả hai chiều».
- Chiều đỏ của các lệnh riêng, đo 29/11 trước Cổng Phạm vi trên `9a3a1ef8` (cây chưa nâng số, chưa ghim lại):
  `chay.sh cua-so 1193bc22` (mốc lùi về thẻ `v3.1.1`) thoát 1 «hồ sơ ĐƯỢC KÝ trong cửa sổ mà mốc KHÔNG kể:
  bang-chung-cu-theo-dau-vao dac-ta-ux-doc-so-man doi-soat-ban-giao doi-ten-ban-uy-quyen giam-sat-doc-ban-uy-quyen
  nang-repo-setup-0-10-4»; `chay.sh dd-giu 0c4e503b` (thẻ `v2.39.0`) thoát 1 «mốc … không có
  plugins/diagram-design/.claude-plugin/plugin.json»; `chay.sh goi-doi` thoát 1 «tập tệp đổi khác hai tệp khai»;
  `chay.sh lop-chep` thoát 2 «mục «## 3.3.0» của CHANGELOG không có gạch «- **Lớp chép CI:…»»; `chay.sh ghim-lai` thoát 1
  với năm dòng «ĐỎ: bằng chứng của <hồ sơ> không còn mới ở HEAD (mã 2)» (`dac-ta-ux-doc-so-man`, `doi-ten-ban-uy-quyen`,
  `giam-sat-doc-ban-uy-quyen`, `tep-chung-khong-chan-gop`, `va-loi-dot-nen`) và hai dòng «còn mới» (`s4-scope-triage`,
  `xanh-phai-duoc-chung`); đối chứng dương `GHIM_LAI=xanh-phai-duoc-chung chay.sh ghim-lai` thoát 0 «XANH: 1/1 …».
- Ngoài-1 (máy định tuyến 2026-11-29, đề xuất S4 known-limits): Bước kiểm tra bảy hồ sơ đã ghim lại dùng một danh sách gõ tay. Nếu sau này chiến dịch ghim thêm hoặc bớt hồ sơ mà danh sách không đổi theo, kiểm tra vẫn báo xanh. Hiện bảy hồ sơ khớp đúng nên người dùng chưa thấy kết quả sai nào. — `_acceptance/release-3-3-0/chay.sh`
- Known limits — chọn ở Cổng Bằng chứng 2026-11-29:
  - Ngoài-1: Phép kiểm «mọi hồ sơ làn ghim lại đã ghim còn mới» (E7) lặp trên danh sách bảy tên gõ tay, không rút từ commit ghim lại; một chiến dịch sau đổi tập hồ sơ mà danh sách không đổi theo thì phép kiểm vẫn xanh.
