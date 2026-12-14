---
schema_version: 1
slug: co-diem-re-nhanh-doc-vai
feature: Cờ «tệp lệnh tự tính điểm rẽ nhánh» đọc VAI của điểm rẽ chứ không đọc CHỮ — không báo oan phép kiểm tổ tiên, chữ trong thông điệp hay ca so tương đối, và không bỏ lọt lệnh lấy điểm rẽ qua một hàm ở tệp khác
owner: phanlemanh@gmail.com
stage: decided                # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-14T07:35:05Z     # ISO UTC — chủ kho gõ «Theo khuyến nghị» cho phiếu Cổng Đáng năm ô ở phiên mở ô 14/12, máy chép
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
---

# Cơ hội: cờ điểm rẽ nhánh đọc vai, không đọc chữ

**Mở:** 2026-12-14, chủ kho gọi tên «mở ô cho việc 4» sau bản đối chiếu 12 issue mở với v3.8.0 (việc 4 trong năm việc:
#138 mục 6). Bản đối chiếu xếp việc này là nhỏ, hợp đi chung với việc 1 hay việc 3; khi mở ô, đọc lại số đo cho thấy lớp
rộng hơn issue và có một chiều bỏ lọt — xem bảng và phần «Sửa số của bản đối chiếu».

## Vấn đề & ai gặp

Gốc: onehub-inventory/_acceptance/e2e-main-het-gio/

Vì sao: ở hồ sơ ấy (PR #217, đợt studio 12/12, kit 3.7.0), quyết định `d-20261212T035234Z-17` ghi kho phải viết lại dòng
kiểm tổ tiên từ `git merge-base --is-ancestor` sang `git rev-list` chỉ để tắt cờ, vì «bộ dò "tự tính điểm rẽ nhánh" của
kit (lib/tep-lenh.cjs) khớp chữ merge-base ở dòng kiểm tổ tiên» và cờ ấy làm bảng điều kiện của PASS ghi eval là «chạy mà
rỗng» thay vì «đạt»; issue ghi ~10′. Cùng hồ sơ, quyết định `d-20261212T034909Z-16` ngay trước là ca cờ bắt ĐÚNG (`chay.sh`
tự tính điểm rẽ làm mốc chiều đỏ, kho đổi sang mốc ghim) — nên ô này giữ chiều đỏ ấy, không gỡ cờ.

Ca thứ hai, trên chính 3.8.0: vòng `nang-kit-3-8-0` của cùng kho (nhánh `claude/nang-kit-3-8-0-719877`, hồ sơ chưa gộp),
dòng `bang-dieu-kien` lượt 1 ở `run-log.jsonl` — 4/14 eval mang «chạy mà rỗng» vì cờ này (E6, E7, E10, E14).

**Người trả giá: người ký Cổng Bằng chứng và người viết eval của kho.** Cờ không đổi phán quyết (khối `DUNG-BANG` chỉ đọc),
nhưng mỗi lần báo oan là một dòng «điều chưa đạt» màu vàng trên thẻ của một PASS — người ký đọc rồi bỏ qua, đúng dạng thẻ
ồn mà luật «lời mời cổng chỉ chứa điều-chỉ-người-biết» cấm — hoặc người viết eval sửa lệnh cho cờ im. Chiều bỏ lọt thì
ngược: một phép đo xanh rỗng sau gộp đi qua mà không ai được báo — lỗ của nguyên tố 2.

| Ngả | Đo được | Chỗ trong mã ở v3.8.0 (`5c653064`) | Issue |
|---|---|---|---|
| **Báo oan phép kiểm tổ tiên** (`merge-base --is-ancestor`, `--fork-point`) | `e2e-main-het-gio` `d-…-17`: viết lại lệnh, ~10′ | `plugins/acceptance-gate/lib/tep-lenh.cjs:58` — `/\bmerge-base\b/` trên từng dòng không phải chú thích; không phân biệt lệnh con | #138 mục 6 |
| **Báo oan chữ trong chuỗi hay chú thích cuối dòng** | `nang-kit-3-8-0` E6, E7, E14: chữ «(merge-base)» nằm trong thông điệp in ra | cùng `:58` — chỉ bỏ dòng BẮT ĐẦU bằng `#` hay `//` | phát hiện khi mở ô |
| **Báo oan ca so tương đối** — điểm rẽ là cây được đo, không phải mốc chiều đỏ | `nang-kit-3-8-0` E6, E7, E14 so kit cũ với kit mới trên cùng cây điểm rẽ; chủ kho đã quyết dạng này «giữ merge-base sống và xanh rỗng sau gộp như thiết kế» (`_acceptance/phan-du-bo-cuc-moi-vong-ba/` `d-20261116T075920Z-3`) | cờ không có khái niệm vai; `plugins/feature-loop/workflows/acceptance-verify.js:2303`, `:2335` ghi mọi eval mang cờ là `chay-ma-rong` | phát hiện khi mở ô |
| **Bỏ lọt lệnh lấy điểm rẽ qua hàm ở tệp khác** | cả bốn eval của `nang-kit-3-8-0` gọi `mergeBase()` của `rang/kit.mjs`; cờ chỉ lên vì chữ tình cờ nằm trong thông điệp — bỏ chữ ấy đi thì cờ im. Chạy thử 14/12 trên `tep-lenh.cjs` ở `5c653064`: `import { mergeBase } from './kit.mjs'; mergeBase()` → im | `tep-lenh.cjs:49` `moiTepLenh` chỉ đọc tệp có tên trong `cmd`, không theo `import`/`require` | phát hiện khi mở ô |

Chạy thử cùng ngày trên `tuTinhMergeBase` ở `5c653064`: `--is-ancestor` → cờ · chữ trong thông điệp → cờ · chú thích cuối
dòng → cờ · gọi hàm nhập không có chữ → im · `git merge-base HEAD origin/main` → cờ. Ba ngả đầu là đặc hiệu (cờ phải IM
mà không im), ngả 4 là độ nhạy (cờ phải ĐỎ mà im) — đúng hai chiều của nghi thức kiểm nhanh trong CLAUDE.md.

### Sửa số của bản đối chiếu

Bản đối chiếu 14/12 ghi «4/15 eval bị gắn oan». Đọc lại: bảng có 14 eval; cả bốn eval mang cờ đều thật sự tính điểm rẽ
lúc chạy (qua `kit.mjs`). Ba (E6, E7, E14) là ca so tương đối — theo tiền lệ chủ kho thì cờ là nhiễu; E10 lấy tệp ở điểm
rẽ làm chiều đỏ — đúng loại cờ nhắm tới. Vậy «oan» ở vòng này là 3/14 theo vai, 0/14 theo định nghĩa chữ của bộ dò.

## Giả định chốt sinh tử

| # | Giả định | Nếu sai thì | Phép thử rẻ nhất | Trạng thái |
|---|---|---|---|---|
| 1 | Phân biệt được bằng máy «điểm rẽ là mốc chiều đỏ» với «điểm rẽ là cây được đo» mà không cần tác tử đọc nghĩa | ngả 3 chỉ sửa được bằng khai tay mỗi eval — thêm một khoá mới (CỘNG) | đọc mọi tệp lệnh mang cờ trên bộ hồ sơ các kho đang cài 3.8.0, xếp vai bằng tay, rồi thử một luật máy trên đúng bộ ấy | Chưa thử |
| 2 | Theo `import`/`require` tương đối một tầng đủ bắt ngả 4 mà không kéo cờ lên mọi tệp dùng chung | cờ ồn hơn hôm nay | chạy bộ dò mới trên bộ hồ sơ trên; đếm cờ mới, đọc từng ca | Chưa thử |
| 3 | Nghiệm gốc «kit đưa mốc so cho lệnh» (hạt giống 28/11) chưa tới, nên sửa bộ dò vẫn có giá trị riêng | làm hai lần một việc | hỏi ở Cổng Đáng: hạt giống ấy có vào lộ trình trước ô này không | Chưa thử |

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: cờ «tự tính điểm rẽ nhánh» có lên đúng và chỉ đúng ở eval mà điểm rẽ tính lúc chạy là mốc của chiều đỏ không?
- Kết quả nào là SỐNG: ma trận ca rút từ hai hồ sơ thật (`e2e-main-het-gio` d-16 và d-17; `nang-kit-3-8-0` E6, E7, E10, E14) cộng năm dòng chạy thử ở trên → ca d-16 và E10 vẫn cờ, ca d-17, E6, E7, E14 im, ca gọi hàm nhập lên cờ; trên bộ hồ sơ đã ký của các kho số cờ mới đọc được từng ca
- Kết quả nào là CHẾT: ngả 3 chỉ sửa được bằng một khoá khai tay mới mỗi eval — khi ấy làm ngả 1, 2, 4 và để ngả 3 cho hạt giống «đưa mốc so cho lệnh»
- Timebox: 2026-12-21 — một hàm và bộ đọc tệp lệnh, một tuần; quá hạn mà ngả 3 chưa xong thì để ngả 3 cho hạt giống «đưa mốc so cho lệnh»

## Kết quả prototype

Chưa dựng.

## Nguồn ngoài & phạm vi kế thừa

| Món vật liệu | Nguồn (đường dẫn/tên gói) | Phân loại | Kế thừa? | Người ký |
|---|---|---|---|---|
| Ca thật PR #217, đợt studio 12/12 | kho `onehub-inventory`, hồ sơ `_acceptance/e2e-main-het-gio/` (`decisions.jsonl` dòng 16, 17) | bằng chứng thực địa | có | — |
| Ca thật vòng nâng kit 3.8.0 | kho `onehub-inventory`, nhánh `claude/nang-kit-3-8-0-719877`, `_acceptance/nang-kit-3-8-0/run-log.jsonl` dòng 23 và `rang/kit.mjs` | bằng chứng thực địa (hồ sơ chưa gộp) | có | — |
| Tiền lệ «ca so tương đối giữ merge-base sống» | kho này, `_acceptance/phan-du-bo-cuc-moi-vong-ba/decisions.jsonl` `d-20261116T075920Z-3` | quyết định của chủ kho | có | — |
| Nguồn gốc cờ (C7) | kho này, `_acceptance/va-loi-dot-nen/`; test `tests/scripts/va-loi-dot-nen.test.mjs:206-207` | đề bài + răng hiện có | có | — |
| Issue | `phanlemanh/delivery-loop` #138 mục 6 | đề bài | có | — |

## Cổng 0

- **decision = build** — làm riêng, không gom vào `muc-trong-hop-dong-chan-pass`. Căn cứ: chủ kho gõ «Theo khuyến nghị» cho phiếu Cổng Đáng năm ô ở phiên mở ô 14/12, máy chép. Quá Timebox mà ngả 3 chưa xong thì để ngả 3 cho hạt giống `docs/plans/2026-11-28-hat-giong-dua-moc-so-cho-lenh.md`.
  hạt giống `docs/plans/2026-11-28-hat-giong-dua-moc-so-cho-lenh.md` là nghiệm gốc (kit đưa mốc so thì kho khỏi tự tính);
  bản đối chiếu cũng gợi ý gom vào ô `muc-trong-hop-dong-chan-pass`. Cổng Đáng chọn: làm riêng, gom, hay park chờ hạt giống.
- **disposition** — không áp: chưa dựng prototype.
- **Ngưỡng chốt cùng lúc ký:** đã gỡ tiền tố `[đề xuất]`, giữ nguyên chữ và số ở section Ngưỡng.

## Thước đo thành công → ứng viên criterion

- Ma trận ca thật: chiều đỏ (d-16, E10, gọi hàm nhập) lên cờ trên bản sau vòng; chiều im (d-17, E6, E7, E14, chữ trong
  thông điệp, chú thích cuối dòng) im trên bản sau vòng và lên cờ trên bản trước vòng — chiều đỏ nằm trong lịch sử.
- Test hiện có `va-loi-dot-nen.test.mjs:206-207` xanh nguyên.
- Bộ hồ sơ đã ký: không hồ sơ nào đổi phán quyết (cờ chỉ đọc); số dòng `chay-ma-rong` vì cờ này đếm trước và sau.

## Out of scope từ khám phá

- Không dựng biến môi trường đưa mốc so cho lệnh — đó là hạt giống 28/11, bề mặt CỘNG cần chủ kho phê riêng.
- Không đổi khối `DUNG-BANG` hay để cờ chạm phán quyết — cờ vẫn chỉ đọc.
- Không theo chuỗi `import` quá một tầng, không đọc gói ngoài kho.
