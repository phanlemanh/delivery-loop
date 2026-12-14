---
schema_version: 1
slug: eval-chay-dung-moi-truong
feature: Lượt chấm chạy mỗi eval trong đúng môi trường kho đã khai — lệnh máy không nhận biến lọt từ phiên chấm, eval cơ sở dữ liệu không giẫm nhau, tác tử chấm giao diện biết lối đăng nhập thử — để lượt đỏ chỉ khi vật đỏ
owner: phanlemanh@gmail.com
stage: decided                # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-14T07:35:05Z     # ISO UTC — chủ kho gõ «Theo khuyến nghị» cho phiếu Cổng Đáng năm ô ở phiên mở ô 14/12, máy chép
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
---

# Cơ hội: eval chạy đúng môi trường

**Mở:** 2026-12-14, chủ kho gọi tên «mở ô cho việc 3» sau bản đối chiếu 12 issue mở với v3.8.0 (việc 3 trong năm việc;
nhóm có số máy lớn nhất đo được). Ô gom ba issue vì cả ba là MỘT lớp — *thước chạy ở chỗ khác chỗ vật chạy*: lượt chấm
đỏ hay chặn không vì vật, mà vì môi trường bên chấm dựng cho eval khác môi trường kho đã khai. Ngả biến lọt còn có chiều
ngược: một biến lọt vào cũng có thể làm eval **xanh** — đó là lỗ của nguyên tố 2 (bằng chứng không tự dối).

## Vấn đề & ai gặp

Gốc: onehub-inventory/_acceptance/ghi-cuoc-goi/

Vì sao: hàng 14a của đợt studio 12/12 (kit 3.7.0) tốn hai lượt chấm vì môi trường, không vì vật. Lượt 1: E2 và E2A đỏ vì
lệnh eval nhận `DATABASE_URL` từ `.env.local` trong shell của bên chấm. Lượt 2: E7U BLOCKED vì tác tử chấm giao diện
không biết lối đăng nhập thử của kho (lượt 1 cùng eval lại đăng nhập được), ~90′ trên đường găng. Số của cả lớp, đợt studio
06–11/12 (93 lượt chấm, 32 hồ sơ đã gộp): 12 lượt không đạt mà không sửa dòng mã sản phẩm nào trước lượt kế, trong đó
**6 lượt** là eval chạy sai môi trường hoặc giẫm nhau; loại lượt «eval của hồ sơ đỏ khi bộ bài chung xanh» giữ khoá chấm
**671′** (trung vị 41′ mỗi lượt). Ca còn lại: `onehub-inventory/_acceptance/nhap-tep-khi-may-chu-loi/` (hàng 11a lượt 6,
BLOCKED vì `ECONNREFUSED 127.0.0.1:5597`), `onehub-inventory/_acceptance/anh-va-san-sang-ban/` (PR #204, dòng sổ
`d-20261207T032513Z-51`) và `onehub-inventory/_acceptance/lien-he-tren-luoi/` (PR #221, BLOCKED «cơ sở dữ liệu tạm của
các ca song song đụng tên»).

**Người trả giá: chủ kho — qua giờ máy và đường găng; và người ký — qua một màu xanh có thể không do vật.** Lượt đỏ vì
môi trường đếm vào dòng «số vòng bị hạ-tầng-kit đốt lượt chấm» và «phút máy/lượt chấm» của luật (c); mỗi hồ sơ mới lại
tự viết `rang/chay.sh` và tự xếp hàng ca cơ sở dữ liệu, nên lỗi cùng họ lặp ở hồ sơ kế.

| Ngả | Đo được | Chỗ trong mã ở v3.8.0 (`5c653064`) | Issue |
|---|---|---|---|
| **Lệnh máy của eval chạy với môi trường nguyên của phiên chấm** | 14a lượt 1 (E2, E2A đỏ vì `DATABASE_URL` từ `.env.local`); 11a lượt 6 (BLOCKED 34,6′ — lane Postgres mặc định của `chay.sh` không ai dựng, lần chạy thử trước lượt đi dưới lane khác); chẩn đoán 14a ~15′ | `plugins/feature-loop/workflows/acceptance-verify.js:976` — `BOC_LENH` chạy lệnh trong shell nguyên của phiên; `:1128` liên kết `.env`, `.env.local` vào worktree đường nền; danh sách biến trống `repin_ci_blank_env` chỉ áp cho suite của làn ghim lại (`plugins/feature-loop/scripts/repin-lane.mjs:224`, chú thích ngay trên: «Eval luôn chạy env đầy đủ»); không bước nào chạy thử nguyên văn từng `cmd` trước lượt | #138 mục 3 |
| **Eval cơ sở dữ liệu chạy song song đụng tên cơ sở dữ liệu tạm** | 2 hàng ngày 07/12 đỏ hay BLOCKED lượt 1, không ca nghiệp vụ nào đỏ; bình luận 07/12 thêm một họ lỗi trong bộ xếp hàng tự viết của kho (bẫy `EXIT` xoá khoá của tiến trình khác) | `acceptance-verify.js:914` — lệnh không thuộc bộ bài chung và không khai chạy riêng đi nhóm song song; khoá đợt `lan_db` (3.7.0) dựng MỘT lane cho cả lượt (`plugins/dispatch/scripts/giu-nhip.mjs:69-77`), không đặt tên theo eval, không xếp hàng eval | #95 phần a |
| **Tác tử chấm giao diện không biết lối đăng nhập thử của kho** | 14a lượt 2: BLOCKED 39′ + sửa thước ~18′ + chấm lại 36′ ≈ 90′ | `acceptance-verify.js:1418-1420` và `:1564-1578` — lời gọi tác tử chỉ mang URL bản dev; không trường nào nói về máy thử, người dùng thử do kho gieo hay lối đăng nhập | #138 mục 1 |

Lớp gần, KHÔNG gom vào ô này: #138 mục 2 (tác tử chấm giao diện tự bật máy chủ ở cổng của chủ kho và để lại tiến trình
lạc ~25′) — cùng khối mã với ngả 3, giá đo được thấp hơn; Cổng Đáng có thể gom vào nếu chọn sửa ngả 3.

## Giả định chốt sinh tử

| # | Giả định | Nếu sai thì | Phép thử rẻ nhất | Trạng thái |
|---|---|---|---|---|
| 1 | Chạy lệnh eval với môi trường kho khai (biến trống tường minh, như `repin_ci_blank_env`) không làm eval nào đang xanh ĐÚNG thành đỏ — chỉ đỏ những eval vốn xanh nhờ biến lọt | đổi mặc định là mọi kho trả giá; luật «sửa kit vì sự cố của một kho phải cân trên mọi kho» | chạy lại lệnh eval của bộ hồ sơ đã ký trên hai kho đang cài 3.8.0 dưới môi trường sạch, đếm eval đổi màu và đọc từng ca | Chưa thử |
| 2 | Một bước chạy thử nguyên văn từng `cmd` trước lượt bắt được ca 11a mà không thêm phút đáng kể vào đường găng | thêm giờ máy cho mọi lượt để bắt một ca hiếm | đo trên lượt chấm thật: thời gian chạy thử so với thời gian lượt; dựng lại ca 11a xem bước ấy có đỏ trước lượt không | Chưa thử |
| 3 | Kit đặt tên cơ sở dữ liệu tạm theo eval và lượt (hay xếp hàng eval khai `db`) mà không phải biết công cụ cơ sở dữ liệu của từng kho | kit chứa product context của kho tiêu thụ — vi phạm «kit là engine» | đọc `rang/chay.sh` của các hồ sơ đã ký trên các kho: có điểm chung nào kit khai được (biến tên, khoá cấu hình) mà không viết lệnh thay kho | Chưa thử |
| 4 | Một khoá cấu hình trỏ tới lối đăng nhập thử của kho đủ để tác tử chấm giao diện đăng nhập, không cần đưa bí mật vào lời gọi | tác tử vẫn từ chối, hoặc lời gọi phải mang mã thật | dựng lại 14a lượt 2 với khoá mới trên dữ liệu thử do kho gieo | Chưa thử |

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: trong một lượt chấm, eval có còn đỏ, BLOCKED hay xanh vì môi trường bên chấm khác môi trường kho khai — biến lọt từ phiên, cơ sở dữ liệu tạm đụng nhau, tác tử không đăng nhập được — không?
- Kết quả nào là SỐNG: dựng lại năm ca thật (14a lượt 1 và 2, 11a lượt 6, PR #204, PR #221) → không ca nào đỏ hay BLOCKED vì môi trường; một ca đối chứng mà vật đỏ thật vẫn đỏ; ở đợt kế của kho tiêu thụ, số lượt «đỏ không sửa mã sản phẩm» vì môi trường từ 6 xuống 0–1; 0 lượt gọi người thêm
- Kết quả nào là CHẾT: phép thử giả định 1 cho thấy môi trường sạch làm đỏ eval đang xanh đúng trên ≥1 kho mà không có đường đọc-cũ, hoặc ngả cơ sở dữ liệu chỉ sửa được bằng cách kit viết lệnh cơ sở dữ liệu thay kho
- Timebox: 2027-01-11 — rộng nhất trong năm ô (ba ngả, đổi mặc định phải đo trên mọi kho đang cài), bốn tuần

## Kết quả prototype

Chưa dựng.

## Nguồn ngoài & phạm vi kế thừa

| Món vật liệu | Nguồn (đường dẫn/tên gói) | Phân loại | Kế thừa? | Người ký |
|---|---|---|---|---|
| Ca thật hàng 14a, đợt studio 12/12 | kho `onehub-inventory`, hồ sơ `_acceptance/ghi-cuoc-goi/` | bằng chứng thực địa | có | — |
| Ca thật hàng 11a | kho `onehub-inventory`, hồ sơ `_acceptance/nhap-tep-khi-may-chu-loi/` (`run-log.jsonl`) | bằng chứng thực địa | có | — |
| Ca thật PR #204 và #221, 07/12 | kho `onehub-inventory`, hồ sơ `_acceptance/anh-va-san-sang-ban/`, `_acceptance/lien-he-tren-luoi/` | bằng chứng thực địa | có | — |
| Số đo cả lớp, đợt studio 06–11/12 | bình luận trên issue #95 (93 lượt, 671′) — soát tay theo tiêu đề commit | đo | có, kèm giới hạn đã khai ở bình luận | — |
| Ba issue | `phanlemanh/delivery-loop` #138 mục 1 và 3, #95 phần a | đề bài + đo | có | — |
| Bản đối chiếu 12 issue với v3.8.0 (14/12) | ghi chú của phiên phân tích, ngoài git | đo | có, phần căn cứ tệp:dòng | — |

## Cổng 0

- **decision = build** Căn cứ: chủ kho gõ «Theo khuyến nghị» cho phiếu Cổng Đáng năm ô ở phiên mở ô 14/12, máy chép — khuyến nghị «làm»; ngả 1 đổi mặc định trên mọi kho, nên đi đường đọc-cũ + cờ vàng và quyết lại ở Cổng Phạm vi.
- **disposition** — không áp: chưa dựng prototype.
- **Ngưỡng chốt cùng lúc ký:** đã gỡ tiền tố `[đề xuất]`, giữ nguyên chữ và số ở section Ngưỡng.

## Thước đo thành công → ứng viên criterion

- Ca dựng lại của mỗi ngả đỏ hay BLOCKED trên bản trước vòng và đạt trên bản sau vòng (chiều đỏ nằm trong lịch sử).
- Ca đối chứng: eval có vật đỏ thật vẫn đỏ; eval xanh nhờ biến lọt thành đỏ (chiều xanh-giả bị bắt).
- Bộ hồ sơ đã ký của các kho: số eval đổi màu dưới môi trường sạch được đếm và đọc từng ca trước khi đổi mặc định.
- Dòng 3 và dòng 5 của luật (c) ở mốc phát hành kế: số lượt bị hạ tầng đốt vì môi trường giảm.

## Out of scope từ khám phá

- Không viết lệnh dựng hay hạ cơ sở dữ liệu thay kho — kit chỉ cấp tên hay thứ tự; `lan_db` vẫn là lệnh kho khai.
- Không đưa mã đăng nhập thật hay bí mật vào lời gọi tác tử — chỉ trỏ tới lối thử do kho gieo trên máy cục bộ.
- Không gom #138 mục 2 (máy chủ lạc) trừ khi Cổng Đáng chọn — xem «Lớp gần».
- Không làm tham số lượt chấm đọc từ tệp (#138 mục 7, #95 phần b) — đã có hạt giống
  `docs/plans/2026-10-01-hat-giong-tham-so-luot-cham-bang-tep.md`.
