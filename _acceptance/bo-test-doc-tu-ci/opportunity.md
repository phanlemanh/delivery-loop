---
schema_version: 1
slug: bo-test-doc-tu-ci
feature: "Kho bật một khoá thì lượt chấm S4 không chạy bộ test tại máy: nhánh được đẩy cuối S3, CI chạy bộ test song song với lượt chấm, và thẻ Cổng Bằng chứng chỉ dựng khi lượt CI trên đúng commit đã xong, đọc kết quả ấy; kho không bật thì lượt chấm chạy như bản trước"
owner: phanlemanh@gmail.com
stage: decided              # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-05T04:22:06Z     # ISO UTC
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: TC10
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Mở từ hàng TC10 của «Lộ trình kit nghiệm thu — từ 2.24.0» (`docs/plans/lo-trinh-kit.json`).
Mốc: chưa gắn — việc này chưa thuộc mốc nào của kế hoạch; gắn nó vào một mốc, hoặc ghi vì sao chưa.

Kho bật một khoá thì lượt chấm S4 không chạy bộ test tại máy: nhánh được đẩy cuối S3, CI chạy bộ test song song với lượt chấm, và thẻ Cổng Bằng chứng chỉ dựng khi lượt CI trên đúng commit đã xong, đọc kết quả ấy; kho không bật thì lượt chấm chạy như bản trước

Vì sao: Gốc: kit/_acceptance/anh-ui-check-tren-the-ky/ — hàng AN1, dãy D1 của đợt moc-b-2911 ngày 30/11: dãy mở 7 giờ 37 phút mà tự làm việc khoảng 37 phút; chờ khoá 190 phút (duong-nen 35, s4 87 và 68) vì mỗi lượt chấm giữ khoá 73 phút, trong đó 61 phút là bốn mảnh bộ test chạy nối tiếp. Cùng commit cb0306df: đường nền tại máy đỏ ba khoá của bộ test, CI trên main xanh — máy là bàn đo nhiễu hơn CI. CI của kit, Inventory và crm đã chạy đúng bộ test mà lượt chấm chạy. Người chịu: chủ kho của kho chạy đợt nhiều dãy, chờ hàng sau khoá.

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] đã đạt «Kho mẫu bật khoá: lượt chấm không sinh tác tử nào chạy lệnh của bộ test; lượt CI trên đúng commit xanh → thẻ ghi bộ test xanh kèm mã lượt CI; lượt CI đỏ → verdict REJECT gọi tên ô đỏ; chưa có lượt CI nào xong trên commit ấy → thẻ không dựng, in một dòng đang chờ gì (không đọc lượt của commit khác — đối chứng); có hai lượt CI trên cùng commit → đọc lượt đã xong mới nhất; kho không bật khoá → lượt chấm như bản trước từng byte» chưa?
- Kết quả nào là SỐNG: [đề xuất] Kho mẫu bật khoá: lượt chấm không sinh tác tử nào chạy lệnh của bộ test; lượt CI trên đúng commit xanh → thẻ ghi bộ test xanh kèm mã lượt CI; lượt CI đỏ → verdict REJECT gọi tên ô đỏ; chưa có lượt CI nào xong trên commit ấy → thẻ không dựng, in một dòng đang chờ gì (không đọc lượt của commit khác — đối chứng); có hai lượt CI trên cùng commit → đọc lượt đã xong mới nhất; kho không bật khoá → lượt chấm như bản trước từng byte
- Kết quả nào là CHẾT: [đề xuất] chưa đạt «Kho mẫu bật khoá: lượt chấm không sinh tác tử nào chạy lệnh của bộ test; lượt CI trên đúng commit xanh → thẻ ghi bộ test xanh kèm mã lượt CI; lượt CI đỏ → verdict REJECT gọi tên ô đỏ; chưa có lượt CI nào xong trên commit ấy → thẻ không dựng, in một dòng đang chờ gì (không đọc lượt của commit khác — đối chứng); có hai lượt CI trên cùng commit → đọc lượt đã xong mới nhất; kho không bật khoá → lượt chấm như bản trước từng byte» khi hết timebox
- Timebox: một vòng T2 (≤ 3 lượt chấm), đi mốc riêng ngay sau Mốc C (`v3.5.0`); quá trần thì dừng ở Cổng Bằng chứng với lối ra có giá, không mở vòng thứ hai trong cùng mốc.

## Số đo trước Cổng Đáng (máy tự đo 05/12, chỉ đọc)

1. **Bản kit của phiên:** `kiem-ban-cai.mjs --may --ref v3.5.0` — ĐẠT: acceptance-gate, feature-loop, dispatch 3.5.0 khớp `v3.5.0` (`1d35cf2b`); skill feature-loop nạp từ bộ đệm 3.5.0.
2. **CI của kit trên đúng commit — ghi chú của hàng SAI về số, đúng về nguồn:**

   | Lượt `gate` (18/11→05/12) | n | trung vị | p75 | max |
   |---|---|---|---|---|
   | sự kiện `pull_request`, phút thật | 139 | 7,8′ | 10,7′ | 13,6′ |
   | — tổng phút máy mọi job (20 lượt gần nhất) | 20 | 72′ | | |
   | — job dài nhất (đường găng, thường `scripts mjs 1/7`) | 20 | 10,5′ | | |
   | sự kiện `push` lên `main`, phút thật | 58 | 53′ | 60′ | 72′ |

   «53–62 phút» là số của lượt `push` lên `main` (job `tests` chạy nối đuôi, `gate.yml` dòng 111–131), không phải của lượt CI trên PR. Lượt PR đã tách 13 mảnh song song từ hồ sơ `luot-kiem-nhe`. Hệ quả: ở kho kit, việc này RÚT NGẮN cả một lượt đơn lẻ — chặng bộ test của lượt chấm (~61′ trên ~73′ giữ khoá s4) đổi thành chờ một lượt CI ~8–11′ chạy song song với eval và hội đồng. Giới hạn ghi ở hàng («không rút ngắn một lượt đơn lẻ») không còn đúng.
   - CI phủ mọi khoá `suite_keys` TRỪ `kiem_ban_cai_moc` (chủ ý: chỉ chạy trọn ở hồ sơ cắt mốc) → khoá không có trên CI vẫn phải chạy tại máy.
   - Cấu hình chia `scripts_mjs` 3 mảnh, CI chia 7 → không ánh xạ được khoá↔job một-một bằng tên; kho phải khai job nào phủ bộ test.
   - `on: pull_request` không khai `types` → `ready_for_review` KHÔNG mở lượt mới ở kho kit; 0/139 commit có ≥ 2 lượt `gate`. Bẫy «chuyển sẵn sàng mở thêm lượt» có thật ở crm và Inventory (khai `ready_for_review`).
   - **47 % lượt PR kết luận `failure`, và trong 25 lượt đỏ gần nhất có 11 lượt CHỈ ô `gate` (kiểm hồ sơ bằng chứng) đỏ, mọi job bộ test xanh.** Đọc kết luận cả workflow là sai — bộ đọc phải đọc kết luận TỪNG JOB bộ test.
   - Lệnh: `gh run list --workflow gate.yml --event pull_request --limit 400 --json databaseId,headSha,createdAt,updatedAt,startedAt,status,conclusion,event` · `gh api repos/phanlemanh/delivery-loop/actions/runs/<id>/jobs`.
3. **Điều kiện thừa hưởng «tầng CI của Repo Standards (RS3) đã dùng thật ở Inventory»: CHƯA chứng độc lập — nghiêng về đạt.** Không tệp nào ở Inventory gọi tên RS3; dấu vết thật là CI do repo-setup dựng (`8fc24ecd` 09/11 dựng `ci.yml`, `fd53ac96` nâng 0.9.0, PR #153 nâng 0.11.0) với tầng `quick`/`e2e-db`/`check`/`gate`. Lời «đạt, tra soát 26/11» chỉ là lời tự khai của kit (`docs/plans/2026-11-28-de-xuat-sau-dl6.md:112`). Vòng này KHÔNG phụ thuộc vào nó: thứ vòng cần là CI chạy đủ bộ test của lượt chấm — đo ở mục 4.
4. **Kho bật được khoá:**

   | Kho | khoá `suite_keys` | CI trên PR không chạy | phút CI PR (trung vị) | bật được ngay? |
   |---|---|---|---|---|
   | kit (`delivery-loop`) | 11 | `kiem_ban_cai_moc` (chủ ý) | 7,8′ | được — khoá ngoài CI chạy tại máy |
   | Quỹ hàng | 7 | — (cả 7 trong job `check`) | 8,1′ | được |
   | crm | 7 | `build_khong_cache` (CI không build) | 17,1′ (n = 4) | được nếu khoá ngoài CI chạy tại máy |
   | Inventory | 3 | `e2e` (chỉ trên `main`), `check` chạy một phần | 8,1′ | chưa — hai trên ba khoá không có trên PR |

   Kho mẫu của vòng: chính kho kit (dogfood). Thiết kế phải cho kho khai «khoá nào đọc từ CI, job nào phủ nó»; khoá không khai thì chạy tại máy như cũ — nhờ vậy crm bật được với một khoá ngoài CI.

## Hai câu chỉ chủ kho trả lời

- **(a) Đánh đổi:** tốn phút CI và phụ thuộc GitHub, đổi lấy khoá s4 chỉ giữ chặng nhanh. Số của kho kit: CI trên PR đã chạy ở mỗi lần đẩy (đã tốn ~72 phút máy GitHub mỗi lượt); phần TĂNG là mỗi lượt chấm lại sau REJECT đẩy thêm một lần (+~72 phút máy GitHub, +0 phút người). Phụ thuộc GitHub: GitHub hỏng thì thẻ không dựng — đường đảo là tắt khoá (lượt chấm về như cũ). Lợi: khoá s4 giữ phần eval + hội đồng (~12–24′, ước từ lượt 72–85′ trừ ~61′ bộ test — chưa đo riêng) thay vì ~73′ mỗi lượt; trong đợt nhiều dãy, chờ khoá giảm tương ứng (dãy D1: 190′ chờ khoá). Khuyến nghị: **làm**.
- **(b) Phần hai của DL3** — ô bằng chứng đổi tên khỏi `gate`, kéo theo luật bảo vệ nhánh từng kho (bước của chủ kho ở GitHub, khó đảo giữa chừng vì PR đang mở đổi tên ô bắt buộc). Bộ đọc của vòng này đọc TỪNG JOB bộ test nên không cần đổi tên ô để đúng. Khuyến nghị: **tách ra** — ghi hạt giống, không vào vòng này.

## Quyết ở Cổng Đáng (05/12)

Chủ kho gõ trong phiên của vòng: «Cổng Đáng TC10: build · (a) làm · (b) tách ra thành hạt giống · hạng T2».
- (a) làm — nhận tốn phút CI và phụ thuộc GitHub, đổi lấy khoá s4 chỉ giữ chặng nhanh.
- (b) phần hai của DL3 (ô bằng chứng đổi tên khỏi `gate` + luật bảo vệ nhánh từng kho) tách khỏi vòng: hạt giống `docs/plans/2026-12-05-hat-giong-o-bang-chung-doi-ten-khoi-gate.md`.
- Hạng T2 (trần 3 lượt gọi người).
