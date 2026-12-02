---
schema_version: 1
feature: Phát hành kit 3.4.0 — Mốc B, mang bốn hồ sơ được ký sau thẻ v3.3.0 của đợt moc-b-2911 (AN1 ảnh ui-check trên thẻ ký, DP9 vá điều phối sau đợt nen, V2a sổ khoá một nguồn, DL5 sổ giới hạn có ngưỡng) tới kho tiêu thụ; chiến dịch ghim lại của mốc; kho chờ nhận onehub-inventory
slug: release-3-4-0
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: 5 tệp khai + câu khớp-phiên-bản của GUIDE + CHANGELOG + lộ trình + hồ sơ mốc + sổ chạy và báo cáo của hồ sơ được ghim lại + bản đồ — KHÔNG dính t3_paths
surfaces: [cli]
status: signed-off
approved_by: Phan Le Manh
approved_at: 2026-12-02
---

# Acceptance Contract: release-3-4-0

## Context

**Lời giao:** chủ kho gõ «Mở vòng Mốc B» ở phiên điều phối của đợt `moc-b-2911` sau khi đợt đóng (01/12/2026, thẻ đóng
đợt «duyệt»). Mục mốc trên lộ trình: `docs/plans/lo-trinh-kit.json`, mốc «Mốc B (số đặt lúc cắt)», hàng AN1 · V2a · DL5 ·
DP9, ngày ước 07/12, kho nhận Inventory — crm và Quỹ hàng nhận hay chờ do chủ kho quyết ở Cổng Phạm vi của mốc. Lời mở
phiên không phải lời duyệt cổng nào.

**Kho chờ nhận:** `onehub-inventory` (đang ghim `v3.3.0`). Đo 02/12 trên nhánh chính từng kho: `crm` ghim `v3.3.0`,
`onehub-quy-hang` ghim `v3.0.0`. Vòng này KHÔNG đụng kho tiêu thụ nào.

**Cửa sổ này có gì** — suy từ kho bằng quan hệ (AC-3), không chép tay. **Bốn hồ sơ được ký** sau thẻ `v3.3.0`
(`c3db0a5c`), hai do chủ kho ký, hai do máy thông làn V:

| Hồ sơ | Hàng | PR · commit gộp | Trạng thái | Gói có tệp đổi |
|---|---|---|---|---|
| `anh-ui-check-tren-the-ky` (T2) | AN1 | #69 · `215a772b` | `machine-cleared` | `acceptance-gate` |
| `va-dieu-phoi-sau-dot-nen` (T2) | DP9 | #71 · `07ef2561` | `signed-off` | `dispatch` |
| `so-khoa-mot-nguon` (T3) | V2a | #73 · `0c562e50` | `signed-off` | `acceptance-gate`, `feature-loop`, `dispatch` |
| `so-gioi-han-co-nguong` (T2) | DL5 | #75 · `6e43aa40` | `machine-cleared` | `acceptance-gate`, `feature-loop` |

Mười một PR khác gộp trong cửa sổ không mang hồ sơ được ký mới: #21 (chuyển nhà — tệp `migration/`), #61 (chuẩn bị đợt),
#62, #63, #66, #72, #74 (hạt giống), #64 (ô Cổng Đáng của đợt), #67, #68, #70 (lộ trình) — chỉ tài liệu và hồ sơ. So thẻ
`v3.3.0` với đỉnh `6e43aa40`: `acceptance-gate` đổi 13 tệp, `feature-loop` 4, `dispatch` 18; `roadmap`, `knowledge`,
`diagram-design` không đổi.

**Vật của mốc** (trên nền `6e43aa40`):

1. Năm gói `acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` lên số mốc; `diagram-design` giữ `3.0.0`.
   Luật đánh số là ca vĩnh viễn P200: năm gói lõi CÙNG một số, nên `roadmap` và `knowledge` lên số dù thư mục không đổi
   (tiền lệ 3.2.0, 3.3.0). Mô tả hai gói lõi đổi mục của số mới; câu «Khớp phiên bản» của GUIDE đổi theo.
2. Mục mới của `CHANGELOG.md`: đổi gì, ai bị ảnh hưởng, kho tiêu thụ làm gì khi nhận, lớp chép CI, giới hạn đã khai, năm
   dòng số, dòng «khoá đã phát hành: k/N kho bật», dự báo, điều kiện tin cậy, dòng hiệu chuẩn — một nguồn, hồ sơ không chép
   lại.
3. **Chiến dịch ghim lại của mốc** (GUIDE mục 7.1): một làn máy `--tung-ho-so` tại commit đã nâng số cho mười một hồ sơ
   (danh sách và lý do chọn ở Notes «Kế hoạch chiến dịch ghim lại») (AC-7). Hồ sơ không ghim được: nêu tên và lý do ở Notes.
4. Mục Mốc B trên `docs/plans/lo-trinh-kit.json` mang số và ngày thật; `PRODUCT-MAP.md` và `LO-TRINH.html` vẽ lại bằng máy.
5. Hồ sơ này với `chay.sh` (nhóm `cua-so` rút theo quan hệ, nhận cả `machine-cleared` — Notes), gọi lại
   `goi-chi-doi-so.sh` và `lop-chep-doi.sh` (release-3-1-0) với mốc `v3.3.0`, và nhóm `ghim-lai` (vị từ «bằng chứng còn
   mới» sẵn có của kit); dòng 1 của luật (c) đo bằng `do-dong-1.sh` của hồ sơ release-3-1-1 (kết quả `do-dong-1.md`).

Số đề xuất **3.4.0** (minor — Hỏi-1): cửa sổ thêm bề mặt mới — sổ khoá một nguồn cùng lệnh kiểm chỉ đọc, tên khoá tiếng
Anh có đường đọc-cũ, khoá `review_skill`, ảnh ui-check nhúng trên trang bằng chứng và dòng «Khung ảnh ui-check» trên thẻ,
sổ giới hạn có hạn và ngưỡng (ba khoá `known_limits.*`, hai cột `due`/`item_key`), lệnh `rut` và cờ `gop --ngoai-hang` của
gói điều phối — theo nếp «minor cho bề mặt mới» (tiền lệ 3.1.0, 3.2.0, 3.3.0). Không gỡ bề mặt nào, không đổi khuôn hồ sơ;
các đổi hành vi không qua khoá khai ở Notes «Cân trên mọi kho».

Source input: `git log v3.3.0..origin/main --first-parent` · nếp phát hành `_acceptance/release-3-3-0/` · Notes của bốn hồ
sơ trong cửa sổ · báo cáo đợt `moc-b-2911` (mục «Số đo cho hồ sơ Mốc B»; thư mục đợt không vào git — số chép vào CHANGELOG).

## Criteria

Mọi lệnh `chay.sh <nhóm>` đo ở HEAD: thẻ `v<số>` gắn vào commit gộp PR mốc (Notes «Thẻ gắn vào đâu»).

- AC-1: Given cây đã sửa, When chạy vùng 3 của suite plugins (ca vĩnh viễn P200), Then lệnh thoát 0 — P200 đòi năm gói lõi mang CÙNG một số hợp semver, `diagram-design` hợp semver, mô tả `acceptance-gate` có mục của đúng số ấy, mục ấy của `feature-loop` tự khai cặp `acceptance-gate >= <số>`, và câu «Khớp phiên bản» của GUIDE dựng từ số trong tệp khai.
- AC-2: Given cây đã sửa, When chạy mọi lệnh suite của lượt chấm (bốn mảnh scripts, hooks, ba vùng plugins, workflows) và `product-map --check`, Then mọi lệnh XANH.
- AC-3: Given tập hồ sơ ĐƯỢC KÝ (`signed-off`, `machine-cleared`, `da-cham-boi-thuc-te`) sau thẻ `v3.3.0` tới HEAD, suy từ kho (`_acceptance/release-3-4-0/chay.sh cua-so`), When so với bốn hồ sơ kể trong Context, Then hai tập BẰNG NHAU.
- AC-4: Given mốc `c3db0a5c` (thẻ `v3.3.0`), When so thư mục `plugins/diagram-design/` và số của nó với HEAD (`chay.sh dd-giu`), Then thư mục KHÔNG có dòng đổi VÀ số bằng số ở mốc — `diagram-design` giữ `3.0.0` là đúng.
- AC-5: Given mốc `c3db0a5c`, When liệt tệp đổi dưới `plugins/roadmap/` và `plugins/knowledge/` tới HEAD (`chay.sh goi-doi`), Then tập tệp đổi BẰNG đúng hai tệp khai VÀ mọi dòng đổi là dòng `"version"`.
- AC-6: Given khối INIT-CI-COPY-LIST của `acceptance-init`, gạch «Lớp chép CI» của mục mới trong CHANGELOG và mốc `c3db0a5c`, When so tệp nào của lớp chép đổi byte tới HEAD (`chay.sh lop-chep`), Then tập tệp đổi BẰNG tập ghi chú kể — ở mốc này là năm tệp `lib/do-san-tren-nen.cjs`, `lib/evidence-core.cjs`, `scripts/hop-thu/hinh-dang.mjs`, `scripts/pre-merge-check.sh` và tệp MỚI `scripts/so-khoa.cjs` (lớp chép 39 → 40 tệp).
- AC-7: Given các hồ sơ mà chiến dịch ghim lại đã ghim, kể trong Context, When hỏi vị từ «bằng chứng còn mới» của kit cho từng hồ sơ ở HEAD (`chay.sh ghim-lai`), Then mọi hồ sơ trả «còn mới» và lệnh thoát 0 với «XANH: <n>/<n> hồ sơ của chiến dịch ghim lại còn mới ở HEAD».
- AC-8: Given mục mới của `CHANGELOG.md` cùng nguồn nó chép, When đọc từng phần, Then (i) mỗi mục con của bốn hồ sơ (dòng «Gốc:», gạch «Vật:», giới hạn trích) là chữ của hợp đồng hồ sơ ấy, không nói rộng hơn, và số giới hạn khớp Notes và sổ quyết định của hồ sơ; (ii) năm dòng số khớp nguồn đếm (sổ chạy, `usage-report.md`, sổ quyết định, `do-dong-1.md`, mục «Số đo cho hồ sơ Mốc B» của báo cáo đợt chép vào), mọi ô máy không đo được nói rõ là đếm tay hay rỗng; (iii) phần «Kho tiêu thụ làm gì khi nhận» nêu đủ sáu điều, mỗi điều nói đúng phạm vi tiêu chí nó dẫn — không nói «từng byte» rộng hơn phép đo: lớp chép CI (năm tệp, một tệp mới; thiếu `so-khoa.cjs` thì CI đọc cấu hình như trước) · tên khoá tiếng Anh (ba khoá đổi tên, tên cũ đọc được kèm cờ vàng, hai tên khác giá trị nay đỏ, kho mới được khuôn init mở sẵn `route_out_of_contract`) · khoá `review_skill` (kho khai mà lượt chấm thiếu thì không PASS và lưới trước-gộp ra VIOLATION; kho không khai không đổi) · trang bằng chứng và thẻ của hồ sơ có khung ui-check (ảnh nhúng, trang nặng thêm, khung hiện cùng lúc theo số bước, dòng «Khung ảnh ui-check») — áp cả hồ sơ đã ký khi vẽ lại, hồ sơ không khung giữ từng byte · gói điều phối (`mo` từ chối dãy `G`, tin «→ G» chỉ tới phiên giám sát trong app, `dung_tren` thành `sau`, ô đã quyết chép tới worktree, lệnh `rut` và `gop --ngoai-hang` kèm giới hạn đã khai; nâng kit khi không có đợt đang chạy) · sổ giới hạn (kho không khai `known_limits.*` không đổi); (iv) dòng «khoá đã phát hành: k/N kho bật» khớp đầu ra lệnh kiểm sổ khoá trên cấu hình nhánh chính của các kho đã kể, và dòng hiệu chuẩn khớp lệnh `hieu-chuan-moc`. (judgment)
- AC-9: Given số trong tệp khai `acceptance-gate` ở HEAD khác gốc vòng, When chạy khoá `kiem_ban_cai_moc`, Then lệnh chạy TRỌN kiểm bản cài trên HEAD và thoát 0 với «TỔNG KẾT: ĐẠT … — HEAD (<sha>) cài đúng tag»; đỏ thì KHÔNG cắt mốc.

## Coverage

- Quét theo hai trục của nếp release-2-1-0 → 3.3.0, không quét lại: Trục A · vật của một lần cắt số (tệp khai | dòng
  khớp-phiên-bản | mô tả người-dùng-nhận-gì | phạm vi diff | gói đổi/không đổi | lớp chép CI | bản cài khớp thẻ) `[thước
  CE: bốn mươi mốt mốc trước đã dùng thật]` · Trục B · hành trình hồ sơ (bằng chứng | biên merge | chiến dịch ghim lại)
  `[thước CE: xanh_sach_check + ADR 0012 + GUIDE mục 7.1]`. Ô Core → AC-1 · AC-2 · AC-3; gói giữ số → AC-4; gói chỉ đổi số →
  AC-5; lớp chép CI khớp ghi chú → AC-6; chiến dịch ghim lại → AC-7; ghi chú nhận chép đúng chữ nguồn và cân trên mọi kho →
  AC-8 (judgment); bản cài khớp thẻ → AC-9 (khoá KC1). Ô mới của mốc này: trạng thái đã ký gồm cả `machine-cleared` (AC-3);
  lời ghi chú không rộng hơn thước (AC-8 iii — hạt giống `docs/plans/2026-11-30-hat-giong-ghi-chu-phat-hanh-rong-hon-thuoc.md`).

## Đường đo

- bỏ đường-đo — mốc phát hành không có hồ sơ cơ hội; ngưỡng của từng vòng sống ở hồ sơ của nó.

## Out of scope

- Đổi dòng mã cổng hay mã gói — mốc phát hành KHÔNG dựng răng mới và không sửa engine (GUIDE mục 7.1); thấy lỗi engine
  thì dừng và báo.
- Cài số mới lên kho tiêu thụ nào, soạn đề bài nâng kit hay bảng khoá của từng kho — vòng khác, sau khi thẻ có.
- Sửa sử cũ: mục CHANGELOG 3.3.0 trở về trước giữ nguyên (kể cả câu «từng byte» của 3.3.0 mà hạt giống
  `2026-11-30-hat-giong-ghi-chu-phat-hanh-rong-hon-thuoc.md` nêu — mục mới nói đúng phạm vi, mục cũ không sửa).
- Sửa `_acceptance/release-2-39-0/cua-so.sh` (hồ sơ mốc khác) — `chay.sh cua-so` của mốc này rút theo cùng quan hệ.
- Sửa thước ký→gộp của gói điều phối (`hang-gop` rỗng ở ba hàng), lệnh đo vòng `do-vong.mjs`, hay các khe kit của đợt —
  hạt giống đã có (`2026-12-01-hat-giong-khe-kit-tu-dot-moc-b-2911.md`, `2026-12-01-hat-giong-ba-cho-ho-sau-dp9.md`).
- Ghim lại hồ sơ hoá cũ từ TRƯỚC thẻ `v3.3.0` mà mốc 3.3.0 đã không ghim — xem Notes «Hồ sơ không ghim lại».
- Vòng kit `the-cong-pham-vi-noi-that-thu-tu` (nhánh `origin/claude/the-cong-pham-vi-noi-that-thu-tu`) — theo câu trả lời
  Hỏi-3 ở Cổng Phạm vi.

> Out of scope = scope-truth (Gate 1 duyệt mục này). Rationale/trade-off từng mục → 1 entry `descope` trong `decisions.jsonl`.

## Notes

- Hạng T2: không tệp nào của PR mốc khớp `t3_paths`. Trần 3 lượt gọi người; dự kiến 2 (Cổng Phạm vi, Cổng Bằng chứng).
  Cổng Phạm vi dừng chờ người vì có câu thật (Hỏi-1 … Hỏi-4).
- `.claude-plugin/marketplace.json` không mang số kit nào nên không đổi.
- **Thẻ gắn vào đâu.** Thẻ `v<số>` gắn vào commit gộp PR mốc, sau khi job `tests` trên chính commit gộp ấy xanh — nếp của
  mọi mốc trừ 3.1.1. Lối B của 3.1.1 (thẻ vào commit cuối nhánh mốc) chỉ dùng khi một PR đổi `plugins/` hoặc mang hồ sơ
  được ký gộp vào nhánh chính giữa vòng. PR chỉ tài liệu gộp giữa vòng thì gộp nhánh chính vào nhánh, không ghim lại.
- **Nhóm `cua-so` không gọi `release-2-39-0/cua-so.sh`.** Tệp ấy chỉ nhận `status: signed-off`; cửa sổ này là cửa sổ đầu
  có hồ sơ máy thông làn V (`machine-cleared`), và trên nó tệp cũ thoát 1 «mốc kể hồ sơ KHÔNG được ký trong cửa sổ:
  anh-ui-check-tren-the-ky so-gioi-han-co-nguong» (đo 02/12). `chay.sh cua-so` giữ đúng phép rút theo quan hệ, tập trạng
  thái đã ký lấy đúng danh sách của `release-3-1-1/do-dong-1.sh`. Chiều đỏ, đo 02/12 trên `6e43aa40`: `chay.sh cua-so
  c3ecef50` (mốc lùi về thẻ `v3.2.0`) thoát 1 «hồ sơ ĐƯỢC KÝ trong cửa sổ mà mốc KHÔNG kể: va-loi-dot-nen
  xanh-phai-duoc-chung».
- **Kế hoạch chiến dịch ghim lại** (đo 02/12 trên `6e43aa40` bằng vị từ `pr-san-sang.mjs --chi-xet` cho mọi hồ sơ đã ký):
  còn mới 1 trên 257 (`so-gioi-han-co-nguong`), 256 cũ. Hoá cũ TRONG cửa sổ: ba hồ sơ của cửa sổ (`anh-ui-check-tren-the-ky`,
  `va-dieu-phoi-sau-dot-nen`, `so-khoa-mot-nguon` — các PR gộp sau chúng đổi tệp vật của chúng) và bảy hồ sơ mà làn của
  mốc 3.3.0 đã ghim (`dac-ta-ux-doc-so-man`, `doi-ten-ban-uy-quyen`, `giam-sat-doc-ban-uy-quyen`, `s4-scope-triage`,
  `tep-chung-khong-chan-gop`, `va-loi-dot-nen`, `xanh-phai-duoc-chung`); commit nâng số sẽ làm cũ nốt
  `so-gioi-han-co-nguong`. Làn máy chạy MỘT lần với cờ `--tung-ho-so` tại commit nâng số cho mười một hồ sơ ấy (trừ hồ sơ
  mốc `release-3-3-0`). Hồ sơ làn không ghim được thì AC-7 thu lại và Notes nêu lý do.
- **Hồ sơ không đưa vào làn** (giữ lý do của mốc 3.3.0, không đo lại): `bang-chung-cu-theo-dau-vao`, `doi-soat-ban-giao`
  (tiêu chí «vùng vật» đỏ theo định nghĩa trên mọi nhánh khác nhánh chính — hạt giống
  `docs/plans/2026-11-28-hat-giong-eval-vung-vat-chan-ghim-lai.md`) · `nang-repo-setup-0-10-4` (gốc ghi cứng) · hồ sơ mốc
  `release-3-0-0` … `release-3-3-0` (đo một thời điểm) · bốn hồ sơ cửa sổ 3.1.x (`loi-gop-trong-cau-ky`,
  `mac-ky-co-phu-quyet`, `chuyen-gop`, `va-chu-ky-giu-cho-lenh-gop`) và các hồ sơ ghim trước thẻ `v3.0.0` — nợ đã biết,
  lưới trước-gộp chỉ xét bằng chứng cũ của hồ sơ có tệp trong diff của PR.
- **Đường nền đầu vòng không chạy** (tiền lệ release-3-1-1 → release-3-3-0): nền đối chiếu bằng CI push trên chính gốc
  vòng `6e43aa40` (báo cáo đợt 01/12 21:50Z: «CI main xanh trên 6e43aa40»). Bộ kiểm toàn kho chạy trong làn ghim lại và
  lượt chấm — không chạy thêm lần riêng.
- **Hạn mức tuần** của tài khoản 84 % lúc mở vòng (đặt lại 02/12 23:59 UTC, báo cáo đợt): lượt chấm gọn, không chạy lại
  thứ đã biết; rà commit gộp thử chỉ chạy khi cây gộp thử khác byte cây đã chấm.
- **Bẫy đã đo ở đợt** (vòng chạy trên gói ĐÃ CÀI `v3.3.0`, chưa có bản vá DL5): sau MỖI lượt chấm chạy
  `tools/so-gioi-han.mjs --slug release-3-4-0 --write` nếu sổ giới hạn thiếu dòng, đưa sổ vào CÙNG commit bằng chứng (P179).
  Trước khi trình Cổng Bằng chứng: CI trên PR xanh, bản đồ đã vẽ lại, nhánh đã gộp `origin/main` mới nhất.
- **Cân trên mọi kho** — chi tiết ở mục mới của CHANGELOG (AC-8 soi). Ca đo sẵn: `so-khoa-mot-nguon` AC-9 so bộ đọc trước
  và sau vòng trên cấu hình bốn kho (kit · Inventory · Quỹ hàng · crm) — cùng giá trị ở mọi khoá, cờ vàng bằng số tên cũ
  từng kho viết. `anh-ui-check-tren-the-ky` AC-5: mọi fixture không khung ra từng byte như cũ; Out of scope của nó nói thẻ
  và trang của hồ sơ đã ký «đổi khi được vẽ lại bằng bản mới» — mục mới phải nói đúng điều ấy (bài học hạt giống 30/11).
- Known limits — chọn ở Cổng Bằng chứng 2026-12-02:
  - Ngoài-1: Thẻ Cổng Phạm vi đã duyệt của mốc này hiện tiêu chí AC-8 (ghi chú phát hành) bằng chữ thô của hợp đồng thay vì câu thường — khó đọc hơn, không mất nội dung.
