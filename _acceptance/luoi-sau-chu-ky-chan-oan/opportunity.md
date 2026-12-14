---
schema_version: 1
slug: luoi-sau-chu-ky-chan-oan
feature: Lưới chạy sau chữ ký không chặn oan hồ sơ đã ký — chỉ đỏ khi vật hay thước của hồ sơ thật sự lệch, và khi chặn thì lời chặn chỉ đúng lối ra máy tự đi được
owner: phanlemanh@gmail.com
stage: decided                # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-14T07:35:05Z     # ISO UTC — chủ kho gõ «Theo khuyến nghị» cho phiếu Cổng Đáng năm ô ở phiên mở ô 14/12, máy chép
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
---

# Cơ hội: lưới sau chữ ký chặn oan

**Mở:** 2026-12-14, chủ kho gọi tên «mở ô cho việc 2» sau bản đối chiếu 12 issue mở với v3.8.0 (việc 2 trong năm việc
xếp theo ký→gộp và lượt gọi người). Ô gom bốn mục vì cả bốn là MỘT lớp — *thước lệch ở đoạn ký → gộp*: sau khi người đã
ký, một lưới của kit (móc trước khi đẩy, `pre-merge-check`, `s4-args`) chặn hay để lọt một thứ mà vật của hồ sơ không đổi,
và cái giá rơi đúng vào đoạn North Star đo là đắt nhất.

## Vấn đề & ai gặp

Gốc: onehub-inventory/_acceptance/e2e-main-het-gio/

Vì sao: PR #217 của đợt studio 12/12 (kit 3.7.0) — sau chữ ký, CI của kho đỏ vì eval E6 là judgment có `inputs` mà không
khai `paths`; `s4-args` đã thấy kiểu khai ấy từ lúc chấm mà không lên cờ. Cùng đợt, hàng 14a
(`onehub-inventory/_acceptance/ghi-cuoc-goi/`) đỏ lần thứ hai sau ký vì `paths: record-parts/` có gạch chéo cuối. Ba ca
còn lại của lớp, mỗi ca một hồ sơ đã ký: `onehub-inventory/_acceptance/mot-cho-cai-dat/` (PR #219, 07/12 — luật
cross-layer đỏ oan), `onehub-inventory/_acceptance/so-do-moi-vong/` (hàng 1h đợt `nen` 11/11 — ghi tệp phụ vào hai hồ sơ
đã ký, hai lượt chấm ngoài kế hoạch), và `_acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/` của kho này (hàng NM8 đợt
`nhieu-may-buoc-2-1112` — một lượt gọi người ngoài thiết kế sau chữ ký). Hạt giống cùng lớp:
`docs/plans/2026-12-12-hat-giong-khe-kit-tu-dot-nhieu-may-buoc-2-1112.md` mục C (ngưỡng «≥ 1 lần nữa», đếm 1).

**Người trả giá: chủ kho, ở đoạn ký → gộp.** Mốc 3.8.0 tự đo đoạn này là đắt nhất (ba hàng 1 g 55, 3 g 14, 6 g 39). Mỗi
lần lưới chặn oan sau chữ ký là một trong ba thứ North Star đếm vào chính vòng: lượt gọi người ngoài thiết kế, một lượt
chấm hay ghim lại ngoài kế hoạch, hoặc một vòng CI đỏ. Không mục nào làm mất dữ liệu — giá là giờ và lượt gọi.

| Ngả | Đo được | Chỗ trong mã ở v3.8.0 (`5c653064`) | Issue |
|---|---|---|---|
| **Hồ sơ đã ký vừa gộp nhánh chính bị móc trước khi đẩy chặn; lệnh `commit && push` một dòng bị chặn** | NM8: phép đo chờ một lượt CI không thể xuất hiện, dãy giữ khoá chấm cấp máy 72′, 33′ chờ người đẩy tay, một lượt ghim lại chạy lại trọn. NM7 (nhẹ hơn): commit và đẩy viết một dòng bị chặn, tách hai lệnh thì qua | `plugins/feature-loop/scripts/truoc-khi-day.mjs:227` đọc `HEAD` lúc lệnh CHƯA chạy (trước commit nằm trong chính lệnh); `:136` chỉ miễn «bằng chứng cũ» khi `human_signoff` còn trống, nên hồ sơ đã ký không vào lớp «dở theo thiết kế»; lời chặn không gợi ý tách lệnh | #138 mục 10 |
| **Ghi tệp phụ vào hồ sơ đã ký kéo hồ sơ vào «bằng chứng cũ»** | hàng 1h ghi `so-do-vong.json` vào hai hồ sơ đã ký → CI chặn, lách bằng hai lượt `s4` ngoài kế hoạch | `plugins/acceptance-gate/lib/evidence-core.cjs:592` — `TEP_CHU_HO_SO` chỉ miễn `opportunity.md` và `decisions.jsonl` (hồ sơ `chi-tep-vat-keo-xet-lai` đã sửa một phần #468); tệp khác dưới hồ sơ là vật theo luật an toàn | #4 mục 18 |
| **Luật cross-layer chỉ đọc mã tiêu chí đứng đầu danh sách** | PR #219: «AC-3 (cross-layer) không eval nào khai layer: backend-effect» dù E2 khai `criterion: AC-1, AC-2, AC-3`; hàng lách bằng đưa AC-3 lên đầu | `plugins/acceptance-gate/scripts/pre-merge-check.sh:1296` — neo đầu chuỗi `^${xac}` trên giá trị `criterion` giữ nguyên văn | #93 |
| **Khai `paths` sai dạng không lên cờ lúc chấm, nổ ở CI sau ký** | hai lần CI đỏ sau ký (PR #217 E6, 14a E1K); tóm tắt issue ghi ~40′, phần lớn là việc của kho | `plugins/acceptance-gate/lib/tep-lenh.cjs:86` — cờ vàng chỉ mã `paths-khong-tro-toi-tep`; `evidence-core.cjs:527` (`dang-khai-la`, gạch chéo cuối) và `:559` (judgment/ui-check không khai `paths`) im | #138 mục 4 |

Hai ngả sau là thước của kit đọc lệch dạng khai (sửa vài dòng); hai ngả đầu là lưới không phân biệt «vật đổi» với «hồ sơ
được chạm». Ngả 4 phần lớn thuộc phép soát vùng của chính kho — phần của kit chỉ là cờ lúc chấm.

## Giả định chốt sinh tử

| # | Giả định | Nếu sai thì | Phép thử rẻ nhất | Trạng thái |
|---|---|---|---|---|
| 1 | Cho hồ sơ đã ký vừa gộp nhánh chính đi qua móc trước khi đẩy không để bằng chứng cũ lọt vào nhánh chính — `pre-merge-check` trên CI vẫn chặn gộp | móc thành lỗ: hồ sơ đã ký mang bằng chứng cũ gộp được | dựng lại ca NM8 trong kho thử: móc cho đẩy, kiểm `gate` trên CI vẫn đỏ tới khi ghim lại xong | Chưa thử |
| 2 | Lời chặn «tách commit và đẩy thành hai lệnh» đủ để máy tự đi tiếp, không cần đổi cách móc xét lệnh | còn lượt gọi người ở ca một dòng | chạy lại ca NM7 với lời chặn mới, đếm số lần phiên dãy hỏi người | Chưa thử |
| 3 | Mở rộng tệp chữ (theo danh sách kho khai, hay theo tệp do lệnh của kit ghi) mà không kho nào mất răng bằng chứng cũ ở tệp vật | luật an toàn «tệp lạ là vật» thủng | chạy bộ đọc mới trên bộ hồ sơ đã ký của các kho đang cài 3.8.0, đếm hồ sơ đổi phán quyết khi vật không đổi | Chưa thử |
| 4 | Đọc mọi mã trong `criterion` (tách theo dấu phẩy) không đẻ xanh-giả kiểu «AC-1» khớp «AC-16» | luật cross-layer để lọt eval UI-only (P183) | ma trận ca: danh sách nhiều mã, mã có chữ mô tả, AC-1 cạnh AC-16 — cả chiều đỏ và chiều im | Chưa thử |

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: sau chữ ký, khi vật và thước của hồ sơ không đổi, lưới của kit còn chặn hồ sơ hay đẻ ra lượt gọi người, lượt chấm hoặc vòng CI ngoài kế hoạch nào không?
- Kết quả nào là SỐNG: dựng lại sáu ca thật (NM8, NM7, hàng 1h, PR #219, PR #217 E6, 14a E1K) → ca chặn oan qua, ca khai sai lên cờ ngay ở lượt chấm; mỗi ca có đối chứng đỏ (vật đổi thật sau ký vẫn bị chặn) xanh nguyên như bản trước vòng; 0 lượt gọi người thêm
- Kết quả nào là CHẾT: một ca đối chứng đỏ thành xanh (bằng chứng cũ lọt), hoặc phải đổi mặc định trên mọi kho ngay mới qua được các ca thật
- Timebox: 2026-12-28 — sáu ca thật đã có sẵn để dựng ma trận, hai tuần

## Kết quả prototype

Chưa dựng.

## Nguồn ngoài & phạm vi kế thừa

| Món vật liệu | Nguồn (đường dẫn/tên gói) | Phân loại | Kế thừa? | Người ký |
|---|---|---|---|---|
| Ca thật PR #217 và hàng 14a, đợt studio 12/12 | kho `onehub-inventory`, hồ sơ `_acceptance/e2e-main-het-gio/`, `_acceptance/ghi-cuoc-goi/` | bằng chứng thực địa | có | — |
| Ca thật PR #219, 07/12 | kho `onehub-inventory`, hồ sơ `_acceptance/mot-cho-cai-dat/` | bằng chứng thực địa | có | — |
| Ca thật hàng 1h, đợt `nen` 11/11 | kho `onehub-inventory`, hồ sơ `_acceptance/so-do-moi-vong/` | bằng chứng thực địa | có | — |
| Ca NM7 và NM8, đợt `nhieu-may-buoc-2-1112` | kho này, `_acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/` + hạt giống 12/12 mục C | đo | có | — |
| Bốn issue | `phanlemanh/delivery-loop` #138 mục 4 và 10, #4 mục 18, #93 | đề bài + đo | có | — |
| Bản đối chiếu 12 issue với v3.8.0 (14/12) | ghi chú của phiên phân tích, ngoài git | đo | có, phần căn cứ tệp:dòng | — |

## Cổng 0

- **decision = build** Căn cứ: chủ kho gõ «Theo khuyến nghị» cho phiếu Cổng Đáng năm ô ở phiên mở ô 14/12, máy chép — khuyến nghị «làm»: đánh thẳng vào đoạn ký→gộp, sáu ca thật.
- **disposition** — không áp: chưa dựng prototype.
- **Ngưỡng chốt cùng lúc ký:** đã gỡ tiền tố `[đề xuất]`, giữ nguyên chữ và số ở section Ngưỡng.

## Thước đo thành công → ứng viên criterion

- Ca dựng lại của mỗi ngả đỏ trên bản trước vòng và xanh trên bản sau vòng (chiều đỏ nằm trong lịch sử).
- Mỗi ngả có ca đối chứng: vật đổi thật sau ký vẫn bị chặn, phán quyết giống bản trước vòng.
- Bộ hồ sơ đã ký của các kho: số hồ sơ đổi phán quyết khi vật không đổi = 0 ở ngả 2 và 3.
- Mốc phát hành kế: hàng «ký chưa gộp» và nửa ký → gộp của dòng 1 không còn ca nào mà nguyên nhân là một trong bốn ngả.

## Out of scope từ khám phá

- Không sửa phép soát vùng của kho tiêu thụ — ngả 4 chỉ thêm cờ lúc chấm ở phía kit.
- Không dựng hàng đợi gộp cho hàng đã ký (#4 mục 17) — đó là thứ tự gộp của gói điều phối, không phải lưới chặn oan.
- Không đổi nghi thức ký để commit chữ ký khỏi kéo thêm một vòng CI — đã có hạt giống
  `docs/plans/2026-11-26-hat-giong-chu-ky-khong-keo-vong-ci.md`.
- Không làm phép đo đọc CI thoát sớm khi commit chưa lên máy chủ (hình dạng nghiệm (b) của mục C) trừ khi Cổng Đáng chọn
  nó thay cho (a) — ô chỉ mở lớp, chưa chọn nghiệm.
