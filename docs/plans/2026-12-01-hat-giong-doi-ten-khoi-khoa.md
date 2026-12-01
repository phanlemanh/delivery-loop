# Hạt giống — đổi tên các khối cấu hình tiếng Việt (sau V2a)

**Ngày:** 2026-12-01 · **Gốc:** `_acceptance/so-khoa-mot-nguon/` (Hỏi-1 ở Cổng Phạm vi 01/12: chủ kho nhận lối A — vòng V2a
chỉ đổi ba khoá `feature_loop` và `tu_merge`) · **Trạng thái:** SỔ, không phải ô. Chỉ thành ô khi có neo ngoài (luật
18/09) hoặc chủ kho gọi tên.

## 1. Việc còn lại

V2a dựng sẵn cơ chế: `plugins/acceptance-gate/scripts/so-khoa.cjs` — `chuanHoa(text)` đổi tên cũ thành tên mới đúng dưới
khối cha (kể cả khi khối cha cũng đổi tên: ngăn xếp giữ tên đã chuẩn hoá), đọc qua `resolveConfigKey`/`resolveConfigList`
và bộ đọc bash của `pre-merge-check.sh`. Mỗi dòng sổ dưới đây đã mang `doi_ten_sau` (tên tiếng Anh đề nghị):

| Khối hôm nay | Tên đề nghị | Bộ đọc phải chuyển sang `chuanHoa` (kiểm kê 01/12) |
|---|---|---|
| `lo_trinh.tep` · `lo_trinh.chan` | `roadmap.file` · `roadmap.block` | `lo-trinh-khoa.cjs`, `chan-lo-trinh.cjs` (`giaTriChan`), `dispatch/tin-kenh.mjs`, bash `grep '^  chan:'` của pre-merge, bộ ghi `lo-trinh-khoi-tao.mjs`, thẻ `[only-if-declared: lo_trinh]` của danh sách chép CI và `duong-nen.mjs` |
| `tin_hieu.nguon` · `tin_hieu.gom` | `signals.sources` · `signals.collect_dir` | `tin-hieu-khoa.cjs` + hai bản chép (`dispatch/cua-tin-hieu.mjs`, `hop-thu/cua-tin-hieu.mjs`), phép có-mặt ở `product-map.mjs`, thẻ `[only-if-declared: tin_hieu]` |
| `tri_thuc.*` | `knowledge.*` | `tri-thuc-khoa.cjs`, phép có-mặt ở `gate-card.js` và `cat-luot.mjs`, thẻ `[only-if-declared: tri_thuc]` |
| `dieu_phoi.goi_dot` · `dieu_phoi.lich_su` | `dispatch.batch_pack` · `dispatch.history` | `dispatch/goi-dot.mjs`, `dispatch/kiem-chuyen.mjs` (`docDanhSachKhoa`) |
| `tro_ly_quyet_dinh.*` | `decision_assistant.*` | `tro-ly-quyet-dinh.cjs` (qua `resolveConfigKey` — chỉ thêm `ten_cu` là đủ) |
| `ban_do.ngoai_git` · `ban_do.nhanh_ve` | `product_map.outside_git` · `product_map.branch` | `workspace-record.cjs` `banDo` (qua `resolveConfigKey`) |
| `design_floor.niem_phong` · `design_floor.sinh_lai` | `design_floor.sealed` · `design_floor.regen_cmds` | `design-floor-bac.mjs`, `design-floor-s3.mjs` (qua bộ đọc chung) |
| `production.nhanh` | `production.branch` | `ho-so-tom-tat.cjs` (regex riêng) |

Khối đọc qua bộ đọc chung (`tro_ly_quyet_dinh`, `ban_do`, `design_floor.*`) chỉ cần thêm `ten_cu` vào sổ và đổi hằng ở bộ
đọc riêng. Khối có bộ cắt tay (`lo_trinh`, `tin_hieu`, `tri_thuc`, `dieu_phoi`, `production`) cần mỗi bộ cắt gọi `chuanHoa`
trước khi cắt. Ước: ~20 tệp, một lượt chấm.

## 2. Lỗ phụ đo được trong vòng V2a

**Đường nền tính tệp của chính vòng vào bước kiểm bản đồ.** Đường nền chạy song song với bước thiết kế (S1 bước 0); tệp hồ
sơ mới của vòng chưa commit nằm trong cây làm `PRODUCT-MAP.md` lệch, nên ba chân đỏ (`scripts_mjs_1` ca KT-8,
`plugins_vung_1` ca P122/P126, `product_map`). Mục «Dòng vàng» đã gọi đúng các tệp ấy là của vòng nhưng không lật màu các
chân đã đỏ vì chúng. Kiểm lại trên bản sạch `07ef2561` 01/12: bản đồ khớp, KT-8 xanh. Ngưỡng mở ô: ≥1 lần nữa một vòng
phải giải thích tay ba chân đỏ của đường nền là do tệp của chính nó.
