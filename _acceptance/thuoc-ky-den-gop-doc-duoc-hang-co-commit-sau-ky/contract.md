---
schema_version: 1
feature: Thước «ký → gộp» của gói Điều phối trả đủ giờ ký, giờ gộp và số phút cho hồ sơ có commit nằm sau chữ ký trên nhánh (ghim lại, kéo nhánh chính vào, cập nhật bằng chứng), không chỉ cho hồ sơ gộp ngay sau chữ ký; hồ sơ thước đang đọc đúng thì ra đúng số cũ
slug: thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: plugins/dispatch/scripts/do-gop.mjs · một tệp ca — KHÔNG khớp t3_paths
surfaces: [cli]
status: machine-cleared
design_doc: docs/superpowers/specs/2026-12-11-thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky-design.md
approved_by: Manh Phan
approved_at: 2026-12-11
---

# Acceptance Contract: thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky

## Context

Gốc: `_acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/opportunity.md` (ô Cổng Đáng đã quyết `build`, chủ kho
11/12) · hàng NM10 của `docs/plans/lo-trinh-kit.json` · issue 128 của kho kit.

**Cơn đau:** thước «ký → gộp» là thước của đích «gộp được», nhưng nó trả rỗng cho mọi hàng có commit sau chữ ký. Đó là hàng
có ghim lại, hàng kéo nhánh chính vào nhánh, hàng cập nhật bằng chứng, tức đúng các hàng chậm. Ở một kho tiêu thụ, phần lớn
hồ sơ đã gộp ra rỗng và các hồ sơ đọc được đều là hàng nhanh (số đo ở issue 128). Các khoá đang
nhắm đoạn ký → gộp không có thước để thấy đoạn ấy ngắn lại.

**Người hưởng:** chủ kho và phiên giám sát đọc báo cáo đợt, vì trung vị ký → gộp thôi chỉ đếm các hàng nhanh. Cùng với họ là
người đánh giá các khoá ghim lại và máy phụ, vì có số trước và sau.

## Criteria

- **AC-1** — *Given* một hồ sơ ký trên nhánh lúc 11:48, sau chữ ký nhánh có hai commit thường (cập nhật bằng chứng 12:30,
  ghim lại 13:10), và nhánh đã kéo nhánh chính vào một lần lúc 10:00, trước chữ ký; nhánh gộp `--no-ff` vào nhánh chính lúc
  15:03 · *When* thước đo hồ sơ ấy trên `origin/main` · *Then* nó trả đúng `ky_luc` 11:48, `gop_luc` 15:03,
  `ky_den_gop_phut` 195, `gop_vao_nhanh` 1 — số tính tay từ giờ đã đặt.
- **AC-2** — *Given* như AC-1, nhưng sau chữ ký nhánh còn kéo nhánh chính vào thêm một lần lúc 13:30, rồi một commit ghim
  lại 14:00 · *When* thước đo · *Then* nó trả 11:48 · 15:03 · 195 phút, và `gop_vao_nhanh` 2: đếm cả lần trước lẫn lần sau
  chữ ký.
- **AC-3** — *Given* bốn hình dạng lịch sử mà thước đang đọc đúng, cùng một khung: nhánh mở hồ sơ lúc 09:00, nhánh chính
  có một commit lúc 09:30, nhánh kéo nhánh chính vào MỘT lần lúc 10:00, ký 11:48 là commit cuối của nhánh; rồi (a) gộp `--no-ff`
  lúc 15:03; (b) như (a), nhưng hồ sơ đã có trên nhánh chính từ 16:00 ngày 22/10; (c) gộp squash lúc 15:03; (d) không có
  nhánh — hồ sơ mở 09:00 và ký 11:48 bằng commit thẳng trên nhánh chính, thêm một commit 12:00 · *When* bản cây và bản gốc vòng
  (`65b4ce4a1`) cùng đo bốn kho ấy · *Then* hai bản trả kết quả bằng nhau từng byte, và bằng số tính tay: (a)(b) 11:48 ·
  15:03 · 195 · 1 (một lần kéo lúc 10:00); (c) `ky_luc` null, `gop_luc` 15:03, phút null, `gop_vao_nhanh` null; (d) `ky_luc`
  null, `gop_luc` 11:48 (chính commit ký), phút null, `gop_vao_nhanh` null. Ca cũ của hồ sơ ky-den-gop
  (`tests/dieu-phoi/loi/do-gop.test.mjs`) và tệp nhát tiêm của nó (`tests/dieu-phoi/ky-den-gop-mutants.test.mjs`) xanh trên
  bản cây mà không sửa dòng nào.
- **AC-4** — *Given* bản clone thước đọc đang đứng trên chính nhánh của hồ sơ (như worktree của một dãy), và ba kho đều có
  nhánh đã đẩy lên `origin`, có commit sau chữ ký, chưa gộp: (a) chỉ commit thường sau chữ ký; (b) nhánh đã gộp vào nhánh chính
  một lần lúc 10:30, TRƯỚC chữ ký; (c) nhánh kéo nhánh chính vào lúc 13:30, SAU chữ ký · *When* thước đo · *Then* cả ba trả bốn
  số null — thước đọc lịch sử của `origin/<nhánh chính>`, không đọc nhánh đang đứng.
- **AC-5** — *Given* nhánh gộp sớm vào nhánh chính lúc 10:30 (trước chữ ký), rồi ký 11:48, có commit sau chữ ký, rồi gộp
  lần hai lúc 15:03 · *When* thước đo · *Then* `gop_luc` là 15:03 (lần gộp đầu tiên mang chữ ký vào), `ky_den_gop_phut` 195,
  không phải lần gộp sớm 10:30.
- **AC-6** — *Given* như AC-1, và sau commit gộp 15:03, lối cha-đầu của nhánh chính có một commit mang giờ sớm hơn (13:00),
  rồi một nhánh khác cắt từ commit gộp gộp vào lúc 16:30 · *When* thước đo · *Then* `gop_luc` là 15:03: commit gộp chọn
  theo quan hệ cha con trên đồ thị, không theo giờ commit.
- **AC-7** — *Given* đợt có một hàng đã gộp theo hình dạng AC-2 · *When* bộ phát lịch chạy một nhịp rồi lệnh đếm đọc sổ · *Then*
  dòng `hang-gop` của hàng mang `ky_den_gop_phut` 195 và `gop_vao_nhanh` 2; lệnh đếm có hàng ấy trong `theo_hang` với 195,
  `chua_do` rỗng, và `gop_vao_nhanh.tong` là 2.

Mọi tiêu chí có ca «-do» trong cùng tệp ca: bản sao trọn `plugins/dispatch` bị tiêm đúng một chỗ phải làm đúng ca của tiêu
chí đỏ với thông điệp ghim, sau khi bản lành xanh trên cùng kho (luật «Thước phải gắn vào vật được giao»).

## Coverage

Ma trận viết trước (`morphological-scan`, preset test-matrix). Chân sản phẩm: thước đang có
[SUY-TỪ-REPO: plugins/dispatch/scripts/do-gop.mjs], nơi ghi [SUY-TỪ-REPO: plugins/dispatch/scripts/phat-lich.mjs], nơi đọc
[SUY-TỪ-REPO: plugins/dispatch/scripts/dem.mjs], ca cũ [SUY-TỪ-REPO: tests/dieu-phoi/loi/do-gop.test.mjs]. Chân ngành: đo
thời gian từ duyệt tới gộp của PR [NGÀNH: DORA «lead time for changes» · GitHub API `merged_at` của PR] — giờ gộp là commit
gộp trên nhánh đích, không phải commit cuối của nhánh nguồn; chỗ hỏng kinh điển là chọn theo giờ commit thay vì theo đồ
thị (AC-6) và đếm nhầm PR chưa gộp (AC-4).

Trục A × B — commit sau chữ ký × cách vào nhánh chính:

| Sau chữ ký × cách vào | gộp `--no-ff` một lần | gộp sớm rồi gộp lại | squash | ký thẳng nhánh chính | chưa gộp |
|---|---|---|---|---|---|
| không có | AC-3a, AC-3b | — | AC-3c | AC-3d | — |
| commit thường | AC-1, AC-6 | AC-5 | Later | — | AC-4a, AC-4b |
| kéo nhánh chính vào | AC-2, AC-7 | Later | Later | — | AC-4c |

Trục phụ:

| Trục | Giá trị | AC |
|---|---|---|
| Hồ sơ trên nhánh chính trước giờ ký | không · có | mọi AC · AC-3b |
| Giờ commit trên lối cha-đầu | thuận · lệch | mọi AC · AC-6 |
| Danh sách đã thông thiếu trạng thái hồ sơ | đủ · thiếu | mọi AC · Never (ca DG-1 cũ đã giữ) |
| Đường đọc | hàm đo · bộ phát lịch + lệnh đếm | AC-1…AC-6 · AC-7 |

Later: squash có commit sau chữ ký — squash không đo được giờ ký ở mọi hình dạng, đã là giới hạn của hồ sơ ky-den-gop.
Gộp sớm rồi kéo nhánh chính vào rồi gộp lại — tổ hợp của AC-2 và AC-5, cùng câu truy vấn, không thêm nhánh mã.

## Đường đo

Ngưỡng của ô cơ hội: trên kho dựng bằng mã trong lượt chạy, hồ sơ có commit sau chữ ký ra đủ bốn số khớp số tính tay; hồ sơ
thước đang đọc đúng ra đúng số cũ; hồ sơ chưa gộp vẫn rỗng.

| Thước | Số từ đâu | AC bảo đảm |
|---|---|---|
| Đủ bốn số, khớp số tính tay | `soDoGop` trên kho git dựng trong ca, giờ commit đặt tay | AC-1, AC-2, AC-5, AC-6 |
| Số cũ giữ nguyên | bản cây và bản gốc vòng cùng đo bốn kho, so từng byte; ca cũ của hồ sơ ky-den-gop chạy trên bản cây | AC-3 |
| Chưa gộp vẫn rỗng | `soDoGop` trên nhánh đã đẩy chưa gộp | AC-4 |
| Vào mẫu số của báo cáo đợt | `motNhip` + `demDot` trên thư mục đợt dựng trong ca | AC-7 |

Số trên kho tiêu thụ thật (trung vị ký → gộp sau khi cài) đọc ở báo cáo đợt kế của kho đã cài bản này — ngoài vòng.

## Out of scope

- Tính lại số cho sổ của đợt đã chạy: dòng `hang-gop` cũ giữ rỗng, không có lệnh tính hồi tố.
- Đổi định nghĩa giờ ký (commit đầu tiên đưa trạng thái sang đã thông) hay giờ gộp; đo giờ ký của PR gộp squash.
- Đổi lệnh đếm (`dem.mjs`), thêm khoá cấu hình hay cờ lệnh mới.
- Sửa `tests/dieu-phoi/ky-den-gop-mutants.test.mjs`: vật giữ nguyên hai chuỗi mà tệp ấy tiêm.

## Notes

- Vùng của hàng: `plugins/dispatch/scripts/do-gop.mjs`, `plugins/dispatch/scripts/dem.mjs`, tệp ca của hồ sơ, hồ sơ, spec và
  plan. Thiết kế chỉ đổi `do-gop.mjs`.
- Ngoài-1 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Phép so sánh số cũ với số mới có thể đỏ nhầm trong tương lai nếu kho lớn thêm và hai mã trùng đầu. Khi đó người dùng thấy báo lỗi mà thước ký → gộp vẫn đúng. — `tests/dieu-phoi/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky.test.mjs`
- Ngoài-2 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Người đọc hồ sơ có thể tin rằng bước phá thử xác nhận chuỗi gốc đã biến mất, trong khi thực tế nó chỉ xác nhận tệp đã đổi. Số do thước ký → gộp báo ra không bị ảnh hưởng. — `tests/dieu-phoi/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky.test.mjs`
