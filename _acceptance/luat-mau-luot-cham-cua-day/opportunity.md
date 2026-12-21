---
schema_version: 1
slug: luat-mau-luot-cham-cua-day
feature: Luật mẫu của gói Điều phối dặn dãy và giám sát cách đi quanh một lượt chấm — chạy thử trước khi xin khoá, và sau một lượt đạt thì mục ngoài hợp đồng lên thẻ trước — để lượt chấm và lượt gọi người không bị đốt vì bộ đo
owner: phanlemanh@gmail.com
stage: decided                # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-21T00:00:00Z     # ISO UTC — chủ kho gõ «Đưa vào luật mẫu» ở phiên giám sát đợt studio ngày 21/12, phiên ấy giao vòng này; máy chép, giờ không ghi lại được nên để đầu ngày
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
---

# Cơ hội: luật mẫu cho lượt chấm của dãy

**Mở:** 2026-12-21. Chủ kho đọc bản nháp bốn điều ở hạt giống
`docs/plans/2026-12-21-hat-giong-luot-cham-dot-vi-thuoc-va-hang-cho-gop-18d.md` (mục 13; tệp đang ở PR 159, chưa vào
nhánh chính) và trả lời «Đưa vào luật mẫu». Ô này là cam kết của hạt giống ấy.

Hạt giống sinh từ Cổng Phạm vi của vòng này (chủ kho nêu ý định «điều phối chủ động», 21/12 — sổ, chưa phải cam kết):
`docs/plans/2026-12-21-hat-giong-dieu-phoi-chu-dong-han-ngan-sach-quyen.md`.

Hạt giống của điều thứ tư trong bản nháp (chủ kho trả lời «để sau» ở Cổng Phạm vi, 21/12 — sổ, chưa phải cam kết):
`docs/plans/2026-12-21-hat-giong-trinh-lai-cong-pham-vi-khi-nghia-doi.md`.

Hạt giống của mục Ngoài-1 (chủ kho chọn «mở hợp đồng mới» sau khi PR 161 gộp, 21/12 — sổ, chưa phải cam kết):
`docs/plans/2026-12-21-hat-giong-luat-luot-cham-khop-dinh-tuyen-may.md`.

## Vấn đề & ai gặp

Gốc: onehub-inventory/_acceptance/nhan-can-va-doi-nguoi-giu/

Vì sao: hàng 18d của đợt studio chạy mười hai lượt chấm trong hai ngày (19–21/12). Vật không đổi sau lượt 2; mười lượt
sau là bộ đo đỏ ở lần chạy đầu, hoặc là dãy và giám sát tự sửa theo một mục ngoài hợp đồng sau khi lượt đã đạt rồi xin
chấm lại. Mỗi lượt giữ khoá `s4` độc quyền, nên các dãy khác của đợt xếp hàng sau nó.

Lớp này không riêng một kho. Đếm thô trên `run-log.jsonl` của năm kho đang cài kit (21/12, mọi dòng `round-tally`):

| Kho | Hồ sơ | Lượt chấm | Lượt chạy sau một lượt đã đạt | Lượt 1 có eval máy đỏ |
|---|---|---|---|---|
| crm | 354 | 844 | 130 (15 %) | không có số (bản kit cũ) |
| delivery-loop | 229 | 561 | 115 (20 %) | 5 / 33 (15 %) |
| onehub-inventory | 199 | 616 | 112 (18 %) | 36 / 109 (33 %) |
| onehub-quy-hang | 172 | 359 | 71 (20 %) | không có số (bản kit cũ) |
| inventory-plug-run | 135 | 402 | 61 (15 %) | 18 / 45 (40 %) |

Trong các lượt chạy sau một lượt đã đạt, từ 55 % tới 79 % không có dòng sổ nào của Cổng Bằng chứng nằm giữa hai lượt —
tức không người nào định tuyến trước khi lượt mới chạy. Ở kho kit, chính sổ của các hồ sơ trước ghi lại thói quen ấy:
`_acceptance/release-2-9-0/decisions.jsonl` («Đóng hai mục ngoài hợp đồng bằng chữ của chính hồ sơ TRƯỚC khi trình
thẻ, thay vì để người quyết rồi mở vòng») và `_acceptance/trang-thai-dot-dieu-phoi-tho/decisions.jsonl` («Hai nhát sửa
sau lượt 1 … do MÁY quyết theo luật đã khai, không hỏi chủ kho»).

Một kho đã thử lời dặn «chạy thử trước lượt» trong luật riêng của đợt: ở onehub-inventory, lượt bị trả lại chỉ vì hạ
tầng đi từ 51 / 260 (19,6 %) trước lời dặn xuống 13 / 110 (11,8 %) sau lời dặn (hạt giống mục 11). Ba điều còn lại chưa
có số trước và sau.

**Người trả giá:** các dãy chờ khoá `s4` trong một đợt (giờ máy), và chủ kho (lượt gọi người sau một lượt đã đạt mà
không quyết định nào được hỏi).

## Giả định chốt sinh tử

| # | Giả định | Nếu sai thì | Phép thử rẻ nhất | Trạng thái |
|---|---|---|---|---|
| 1 | Một lời dặn trong luật đợt đủ để dãy chạy thử trước khi xin khoá | Lượt 1 vẫn đỏ vì bộ đo như cũ; phải dựng bước máy | Đếm lượt 1 có eval máy đỏ ở các đợt mở bằng khuôn mới | Chưa thử ở kho thứ hai |
| 2 | Chạy thử ngoài khoá không làm máy nghẹt tới mức sinh đỏ giả | Lời dặn tự đẻ lượt đỏ | Dặn chạy lần lượt, eval khai `long_running` không chạy thử; đọc nhãn «dưới tải» của đợt kế | Chưa thử |
| 3 | Dãy và giám sát giữ được lời «lên thẻ trước» khi không máy nào chặn | Lượt sau đạt vẫn chạy mà không ai định tuyến | Đếm lượt sau một lượt đạt không có dòng sổ Cổng Bằng chứng ở giữa | Chưa thử |

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: ở các đợt mở bằng khuôn mới, lượt chấm có còn bị đốt vì bộ đo đỏ ở lần chạy đầu, và có còn lượt chạy sau một lượt đã đạt mà không người nào định tuyến không?
- Kết quả nào là SỐNG: trong mười lượt 1 đầu tiên của các đợt mở bằng khuôn mới, dưới ba lượt có eval máy đỏ; và dưới năm lượt chạy sau một lượt đã đạt mà không có dòng sổ Cổng Bằng chứng ở giữa
- Kết quả nào là CHẾT: từ ba lượt 1 trở lên có eval máy đỏ (lời dặn không đủ, mở hạt giống bước máy), hoặc từ năm lượt sau đạt trở lên không có dòng sổ ở giữa (lời dặn không đủ, dựng răng — một thay đổi CỘNG cần chủ kho duyệt)
- Timebox: 2027-01-31 — cần ít nhất một đợt ở một kho tiêu thụ mở bằng khuôn mới sau khi kho ấy cài mốc mang vòng này

## Kết quả prototype

Không dựng prototype. Bản chạy thật duy nhất là luật riêng của đợt studio ở onehub-inventory (luật 42, 44, 47 của tệp
luật đợt ấy); chữ ở đó mang tên hàng và tên máy của kho ấy nên không chép sang khuôn.

## Nguồn ngoài & phạm vi kế thừa

| Món vật liệu | Nguồn (đường dẫn/tên gói) | Phân loại | Kế thừa? | Người ký |
|---|---|---|---|---|
| Luật riêng của đợt studio (luật 42, 44, 47) | `onehub-inventory/.acceptance-runs/dieu-phoi-studio/LUAT.md` | triết-lý/logic | có — ý của luật; không chép chữ, tên hàng, tên máy | — |
| Bản nháp bốn điều | hạt giống 21/12 mục 13 (PR 159) | triết-lý/logic | có | — |

## Cổng 0

- **decision = build** Căn cứ: chủ kho gõ «Đưa vào luật mẫu» ngày 21/12 sau khi đọc bản nháp bốn điều; phiên giám sát
  chép lời ấy vào đề bài của vòng. Đây là thay đổi CỘNG vào khuôn giao đi, nên phần duyệt đích danh từng điều nằm ở
  Cổng Phạm vi của vòng này.
- **disposition** — không áp: chưa dựng prototype.
- **Ngưỡng chốt cùng lúc ký:** giữ nguyên chữ và số ở section Ngưỡng.

## Thước đo thành công → ứng viên criterion

- Lượt 1 có eval máy đỏ ở các đợt mở bằng khuôn mới — lệnh đếm của hồ sơ.
- Lượt chạy sau một lượt đã đạt mà không có dòng sổ Cổng Bằng chứng ở giữa — lệnh đếm của hồ sơ.
- Lượt gọi người mỗi vòng — đọc ở hồ sơ mốc phát hành kế; vòng này không thêm cổng nào.

## Out of scope từ khám phá

- Bước máy chạy thử từng lệnh eval trong `s4-args` — hạt giống
  `docs/plans/2026-12-15-hat-giong-chay-thu-lenh-eval-truoc-luot.md` đã cân và xếp sau «vật của kho tự lo»; vòng này
  không sửa hành vi máy nào.
- Răng «lượt chấm mới sau một lượt đạt đòi một dòng sổ Cổng Bằng chứng chọn sửa» — là thay đổi CỘNG, chỉ dựng khi
  ngưỡng ở trên chạm.
- Sửa bốn lỗi lượt chấm của issue 156 — việc khác, không thuộc vòng này.
- Chép luật riêng của một kho sang khuôn nguyên chữ — khuôn chỉ mang từ của kit.
