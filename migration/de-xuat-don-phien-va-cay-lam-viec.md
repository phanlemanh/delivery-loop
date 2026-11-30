# Đề xuất — dọn phiên, cây làm việc và nhánh trên máy

> Viết 30/11/2026 ở phiên giữ đợt, theo lời chủ kho: «Phân tích phiên, và các repo đang có trong hệ thống tôi muốn dọn để
> giảm khả năng phức tạp trong vận hành và đưa về phiên bản mới nhất của kit … Các phiên nào đang đóng được dọn được thì đề
> xuất. Tôi sẽ mở lại sau khi dọn.» **ĐÃ LÀM 30/11 13:01** theo lời chủ kho «Dọn cả, gồm design-assembly» — kết quả ở sổ đợt cùng ngày. Kiểm kê chỉ đọc lúc khoảng 12:50; số cây «22» ở mục 2 đếm sai, đúng là 24.

## 0. Phần đã xong trước đó

Máy đã về một bản kit: chợ `delivery-loop` ghim `v3.3.0`, chợ cũ đã gỡ, sổ cài sạch (lớp A và lớp D của
`ke-hoach-don-ve-mot-phien-ban.md`). Inventory đã ở `v3.3.0`; crm đang nâng; Quỹ hàng dừng phát triển; ba kho ngủ hoãn.

## 1. Phiên trong ứng dụng (22 phiên chưa lưu trữ, không tính phiên giữ đợt)

### Lưu trữ được — việc đã xong, không còn gì chờ (12 phiên)

Lưu trữ đảo được (mở lại từ danh sách đã lưu trữ).

| Phiên | Vì sao xong |
|---|---|
| Vòng kit V1 — đổi tên khoá bản uỷ quyền | PR #39 đã gộp |
| Vòng kit Mốc A | PR #42 đã gộp, thẻ `v3.2.0` |
| Vòng kit — vá lỗi đợt nen | PR #56 đã gộp |
| Kiểm và đánh giá 22 issue còn mở | PR #57 đã gộp, 12 issue đã đóng |
| Vòng kit gốc — xanh phải được chứng | PR #59 đã gộp |
| Vòng kit mốc gom | PR #60 đã gộp, thẻ `v3.3.0` |
| Inventory — nâng kit lên v3.3.0 | PR #148 của Inventory đã gộp, CI xanh |
| Đợt Điều phối — tới Mốc B (giám sát) | PR #61 đã gộp; việc mở đợt đã chuyển sang phiên «Mở đợt moc-b-2911» chủ kho mở |
| Kiểm tra phiên bản kit (Inventory) | việc một lần |
| Đồng bộ GitHub mới nhất (Inventory) | việc một lần |
| Đồng bộ từ GitHub (Inventory) | việc một lần |
| Cài đặt Figma MCP (`dev/Test/saleforce`) | ngoài hệ thống kit, im từ 25/11 |

### Giữ — đang chạy hoặc đang chờ chủ kho

| Phiên | Vì sao giữ |
|---|---|
| crm — nâng kit lên v3.3.0 | đang chạy |
| Mở đợt moc-b-2911 (kit v3.3.0) | chờ chủ kho chạy lệnh mở đợt; bản kéo `delivery-loop-main` đã về `main` sáng nay nên không cần câu «chuyển nhánh» nó hỏi |
| Dispatch moc-b-2911 | phiên chủ kho mở, khởi chạy phiên trên; giữ tới khi đợt mở xong |
| Phiên giữ đợt (phiên này) | tới chặng II.4 (02/12); giữ chuông hằng ngày |

### Thuộc dự án khác — chủ kho tự quyết ở phiên của dự án ấy

| Phiên | Ghi chú |
|---|---|
| design assembly, và bốn phiên lát 14.1, 14.2, 14.3, 14.4 | cây làm việc của cả bốn lát đã nằm trong `main` của kho ấy; PR 195 nói giai đoạn 14 đã đóng — bốn lát lưu trữ được, phiên điều phối của kho ấy nên xác nhận |
| repo-standards, và «UX: the plugin consults like an expert» | phiên con còn MỘT commit chưa gộp (22/11) — đừng lưu trữ trước khi biết commit ấy có cần không |

## 2. Cây làm việc

Cột «đổi» chỉ đếm tệp đã theo dõi. Trước khi gỡ, từng cây được kiểm lại cả tệp chưa theo dõi; cây nào còn tệp thì không gỡ.

### Gỡ được — nhánh đã nằm trong nhánh mặc định, không tệp đổi (22 cây)

| Kho | Cây |
|---|---|
| `delivery-loop-main` (8) | `adr-dl6-uy-quyen-giam-sat`, `danh-gia-issue-ton-dong`, `dl2-bang-chung-cu-theo-dau-vao`, `dl6-giam-sat-uy-quyen`, `dot-moc-b-chuan-bi`, `moc-a-release`, `moc-gom-va-goc`, `v1-doi-ten-ban-uy-quyen` |
| `onehub-inventory` (1) | `upgrade-design-assembly-0-7-1` (vòng nâng 3.3.0 đã gộp) |
| `crm` (2) | `nguong-gia-tri-mat-giao-dien`, `sua-9-ca-api-do-san` — cây sau còn bật chợ cũ, gỡ nó bớt một chỗ làm chợ cũ quay lại |
| `onehub-quy-hang` (1) | `chuyen-cho-delivery-loop-3-0` |
| `acceptance-gate-kit` — kho cũ (3) | `phan-du-b2-bo-cuc-moi`, `the-luot-cat`, `unruffled-goldstine` |
| `design-assembly` (9) | mọi cây dưới `.claude/worktrees/` — chỉ khi chủ kho đồng ý lưu trữ các phiên lát của kho ấy |

Các phiên đã lưu trữ phải đi trước việc gỡ cây của chúng.

### Giữ — cần chủ kho quyết hoặc còn việc

| Kho | Cây | Vì sao |
|---|---|---|
| `crm` | `cua-toi-don-vi-dan-khi-cay-loi` | phiên nâng kit của crm đang dùng |
| `crm` | `dot-ban-do-khuon-3010` | nhánh đã gộp nhưng còn 1 tệp đổi |
| `crm` | `.acceptance-runs/…/ma-tran-65508` (lồng trong cây trên) | 2 commit chưa gộp, 10 tệp đổi — đồ thừa của một lượt chấm 20/11; cần xem trước |
| `acceptance-gate-kit` — kho cũ | bốn cây `agent-*`, `great-mclean` | còn commit chưa gộp (1–16); kho cũ đóng băng — quyết ở II.4 |
| `delivery-loop` | cây tạm của PR #62 (thư mục tạm của phiên giữ đợt) | gỡ khi PR #62 gộp |
| `repo-standards` | `ux-expert-consult` | 1 commit chưa gộp |
| `policy-graph-hub`, `floorplanstudio` | mọi cây | kho ngủ, có commit chưa gộp; lớp C đã hoãn |

## 3. Nhánh cục bộ đã gộp

`git branch -d` chỉ xoá nhánh đã nằm trong nhánh mặc định, từ chối nhánh chưa gộp.

| Kho | Nhánh cục bộ | Đã gộp |
|---|---|---|
| `delivery-loop-main` | 18 | 17 |
| `onehub-inventory` | 14 | 14 |
| `crm` | 14 | 11 |

Không xoá nhánh trên GitHub ở bước này.

## 4. Khi mở lại sau khi dọn

- Việc của kit (đợt, vòng, mốc) mở ở `~/dev/delivery-loop-main` (nhánh `main`), KHÔNG ở `~/dev/delivery-loop`. Thư mục sau
  đứng ở nhánh `chuyen-nha`, tệp cài đặt ở đó còn bật bốn gói chợ cũ 2.38.1, nên mọi phiên mở ở đó kéo chợ cũ quay lại. Nó
  chỉ dành cho phiên giữ đợt tới 02/12.
- Phiên «Dispatch moc-b-2911» chạy ở `~/dev/delivery-loop`: vì lý do trên, sau khi đợt mở nên dùng phiên giám sát ở
  `delivery-loop-main`.
- Bốn bản bộ đệm chợ cũ còn trên máy là do hai phiên đang chạy ở `~/dev/delivery-loop` giữ; chúng hết khi các phiên ấy đóng.

## 5. Thứ tự làm, nếu chủ kho đồng ý

1. Lưu trữ 12 phiên ở mục 1 (đảo được).
2. Gỡ các cây ở mục 2 «Gỡ được», trừ nhóm `design-assembly` nếu chủ kho chưa đồng ý; mỗi cây kiểm lại tệp chưa theo dõi
   ngay trước khi gỡ, bỏ qua cây nào còn tệp.
3. Xoá nhánh cục bộ đã gộp ở ba kho mục 3.
4. Kiểm lại: số cây, số nhánh, phép kiểm bản cài trên máy; ghi sổ.
