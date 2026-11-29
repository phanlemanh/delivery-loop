# Bản phạm vi — đợt Điều phối – Thợ «tới Mốc B» (đợt `moc-b-2911`)

Chủ kho quyết ngày 29/11/2026 ở phiên giữ đợt: chạy **một đợt** tới Mốc B thay vì gõ «Mở …» cho từng vòng; DL3 và Mốc C
đi riêng. Đầu vào: đề bài `migration/de-bai-dot-toi-moc-b.md` (nhánh `chuyen-nha`), đề xuất lộ trình sau DL6 đã phê 28/11
(`migration/de-xuat-sau-dl6.md`, «Phê cả bốn») và kế hoạch xử lý issue đã duyệt 29/11
(`migration/ke-hoach-xu-ly-issue-ton-dong.md`, «Duyệt kế hoạch»). Ba tệp ấy là SỔ của đợt chuyển nhà, sẽ dời sang
`docs/plans/` khi đợt chuyển nhà đóng.

Mỗi mã dưới đây đã đo lại trên `main` ở `c3db0a5c` (mốc 3.3.0 vừa gộp): còn đúng, và có một hồ sơ `_acceptance/` thật làm
neo — trừ `V2b` (xem cuối tệp).

<!-- <<<PHAM-VI-MA -->
```
dot: moc-b-2911
dang: lan-va
nguon: issue #7 #44 #12 #4 #9 #53 của phanlemanh/delivery-loop · migration/de-xuat-sau-dl6.md (phê 28/11) · migration/ke-hoach-xu-ly-issue-ton-dong.md (duyệt 29/11) trên nhánh chuyen-nha

- `#7` — người ký Cổng Bằng chứng không thấy ảnh ui-check: trang bằng chứng gắn ảnh bằng đường tương đối, thẻ chỉ ghi «xem frame ở trang bằng chứng», slideshow nhiều frame không in tên tệp, khung xếp theo chữ (step10 trước step2)
- `V2a` — sổ khoá một nguồn: tên khoá tiếng Anh, tên cũ vẫn đọc được kèm cờ vàng, lệnh kiểm chỉ đọc in lợi ích · đánh đổi · cách đảo, làn «máy bật» ghi khoá vào cấu hình kho; khoá tu_merge đổi tên ở đây
- `#44` — lượt chấm thiếu quy trình soát của kho (reviewSkillPath) vẫn ghi PASS: kho chưa có khoá cấu hình để khai quy trình soát của mình
- `#12` — khuôn cấu hình kho mới (acceptance-init) thiếu khoá model_carry_cmd
- `DL5` — sổ giới hạn có ngưỡng theo lớp, có hạn cho từng hàng, đếm lần một giới hạn quay lại; lượt chấm tự ghi hàng sổ để P179 không còn đốt lượt
- `V2b` — nửa «đặt lại» của lệnh cấu hình: sửa và gỡ khoá đang sống, có bản sao lưu và tự kiểm sau khi ghi
- `#4-1` — ô Cổng Đáng mở lúc mở đợt nằm ở checkout chính, không commit, nên worktree của dãy không thấy
- `#4-2` — phiên nào đứng ở gốc kho cũng được coi là giám sát: tin gửi giám sát bị đưa nhầm phiên và đánh dấu đã đưa
- `#4-3` — lệnh mở đợt không ghi phụ thuộc dung_tren của lộ trình vào sau
- `#4-4` — dãy đang đứng chờ người ở một cổng bị chẩn đoán xếp mo-chip
- `#4-6` — lệnh gộp không có lối cho PR ngoài hàng của giám sát; khoá ngoai_hang_merge có trong khuôn mà không mã nào đọc
- `#4-16` — phiên của dãy không rút được một đơn đã xếp hàng
- `#9` — mã dãy «G» trùng đích «G» (giám sát) của tin
- `#53` — tiep-tuc báo nhan-giang-lai khi lệnh chờ khoá của dãy vẫn sống
```
<!-- PHAM-VI-MA>>> -->

## Đo lại trên `main` hôm nay (`c3db0a5c`)

| Mã | Còn đúng? | Chỗ trong mã |
|---|---|---|
| `#7` | còn | `plugins/acceptance-gate/scripts/evidence-page.js` gắn `<img src>` tương đối, đầu tệp ghi chủ ý «không base64»; `gate-card.js` chỉ in «xem frame ở trang bằng chứng»; `anh-ho-so.cjs` xếp khung bằng `.sort()`; `commands/acceptance-card.md` vẫn gọi trang là «self-contained» |
| `#44` | còn | `plugins/feature-loop/workflows/acceptance-verify.js` khai `reviewSkillPath` là tuỳ chọn; vòng gốc (PR #59) chỉ in hàng «không chạy», chưa có khoá cấu hình |
| `#12` | còn | `plugins/acceptance-gate/commands/acceptance-init.md` không có `model_carry_cmd`; khoá dùng thật ở `repin-lane.mjs` |
| `DL5` | còn | `tools/so-gioi-han.mjs` chỉ sinh hàng theo SỐ LƯỢNG; P179 đốt lượt ở bốn hồ sơ trong ba ngày (bảng neo dưới) |
| `#4-1` | còn | `plugins/dispatch/commands/open.md` bước 3–4 mở ô và ghi `decision: build` ở checkout chính, không commit, không PR |
| `#4-2` | còn | `plugins/dispatch/scripts/tin-noi-chua.mjs` `minhTrongDot` trả `'G'` theo worktree của `vai.json`, không đối chiếu mã phiên |
| `#4-3` | còn | `dung_tren` chỉ xuất hiện ở `nguon-hang.mjs` (danh sách khoá), không mã nào ghi nó vào `sau` |
| `#4-4` | còn | `tiep-tuc.mjs` chỉ trả `cho-nguoi` khi có dấu `cho-nguoi/<dãy>.json` |
| `#4-6` | còn | `ngoai_hang_merge` chỉ có ở bộ kiểm hình dạng `hinh-dang.mjs`; `gop.mjs` không có lối ngoài hàng |
| `#4-16` | còn | `dieu-phoi.mjs` không có lệnh rút đơn |
| `#9` | còn | `hinh-dang.mjs` nhận `day[].id === 'G'`; `tin.mjs` dùng `G` làm đích giám sát |
| `#53` | còn | `tiep-tuc.mjs` `xetDay`: dãy giữ khoá hay có phiên sống mà còn tệp trong `xin/` → `nhan-giang-lai`; tệp `xin/` tồn tại đúng trong lúc lệnh chờ khoá đang sống |

## Neo của từng hàng (luật «ô chỉ mở khi có neo ngoài»)

| Hàng | Neo (`Gốc:`) | Đã kiểm |
|---|---|---|
| AN1 (`#7`) | `crm-onehub/_acceptance/truong-tep/` — tám ảnh `evidence/E10-step1..8.png` đã commit mà thẻ không cho thấy | có trên nhánh `onehub` của crm |
| V2a (`V2a`, `#44`, `#12`) | `onehub-inventory/_acceptance/nhap-excel/` — quyết định `d-20261128T050401Z-98`: vòng chấm 7 ghi PASS khi thiếu quy trình soát, lỗi mất dữ liệu trong hợp đồng chỉ lộ khi chạy lại đủ tham số | có trên `main` của Inventory, đã ký 28/11 |
| DL5 (`DL5`) | `kit/_acceptance/bang-chung-cu-theo-dau-vao/` — quyết định `d-20261127T011057Z-22`: lượt chấm 2 REJECT chỉ vì P179 | có trên `main` kho này; cùng lớp: `va-loi-dot-nen` lượt 2 REJECT chỉ vì P179 (`3619201f`), `giam-sat-doc-ban-uy-quyen` thêm sáu hàng sổ SAU chữ ký (`6949a32e` sau `f8dc53b2`), `xanh-phai-duoc-chung` ghi sổ P179 ở lượt 2 (`a0c3e924`) |
| DP9 (`#4-*`, `#9`, `#53`) | `onehub-inventory/_acceptance/so-do-moi-vong/` — quyết định `d-20261111T021131Z-23`: PR việc chung của giám sát đợt `nen` bị cổng chặn vì không có lối gộp ngoài hàng, bản sửa phải đi nhờ hồ sơ hàng 1h | có trên `main` của Inventory |

Hai điều khai thẳng về neo:

- **Neo của DL5 nằm ở chính kho kit.** P179 và sổ giới hạn chỉ có ở kho này, nên DL5 là việc meta theo North Star (không
  có neo ở kho tiêu thụ). Nó vào đợt vì chủ kho đã gọi tên: «Phê cả bốn» (28/11) và «Đợt tới Mốc B» (29/11). Tiền lệ neo
  `kit/_acceptance/…`: hàng KH2.
- **#9 và #53 không có hồ sơ `_acceptance/` riêng.** Số đo của chúng nằm ở sổ đợt (`.acceptance-runs/`, không commit) của
  Quỹ hàng và Inventory, và ở hạt giống `docs/plans/2026-10-20-hat-giong-nam-loi-kit-tu-dot-lo-trinh-tin-hieu.md`. Chúng đi
  cùng DP9 vì cùng tệp, cùng người chịu; neo của hàng là hồ sơ `so-do-moi-vong`.

## Không vào đợt

- **`V2b` — chưa có neo ngoài.** Đã dò hồ sơ của crm, Inventory, Quỹ hàng: không hồ sơ nào ghi một lần người phải sửa hay
  gỡ tay một khoá đang sống vì `config-patch.mjs` từ chối. Nó vào mục chờ điều kiện `V2b` của lộ trình kèm điều kiện mở
  lại. Mốc B vì thế gom bốn hàng, không phải năm.
- **#43** — đổi phán quyết khi còn mục mức vừa hoặc thấp chờ chủ kho quyết bằng ADR.
- **#11** — chờ điều kiện đã ghi ở kế hoạch xử lý issue (một ca đỏ giả thứ hai, hoặc kho thứ hai khai ui-check trong
  `model_evals`).
- **Các mục khác của #4** (5, 7–11, 13–15, 17) — mục CỘNG hay chưa đối chiếu; issue #4 để mở làm sổ.
- **DL3 và Mốc C** — mốc riêng, theo quyết định ba mốc ngày 28/11.

## Ra khỏi kho (việc của người, không vào lộ trình)

- Nâng Inventory lên `v3.3.0` — vòng nâng kit ở kho Inventory, chủ kho mở (điều kiện 2 của đề bài).
- Gộp hay gác vòng `the-cong-pham-vi-noi-that-thu-tu` — chủ kho quyết (điều kiện 3 của đề bài).
- Viết `governance/delegation.yaml` cho kho kit — việc của chủ kho, ngoài đợt.
