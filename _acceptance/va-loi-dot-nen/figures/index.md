# Hình tại điểm quyết định — va-loi-dot-nen (Cổng Phạm vi)

| Điểm | Đếm | Hình |
|---|---|---|
| Hỏi — C8 nửa hẹp sửa thẳng cho mọi kho hay khoá bật theo lựa chọn | 4 bước nối tiếp (PR → hồ sơ trong diff → chỉ tệp chữ → diff chạm `paths`) + 2 nhánh rẽ | `c8-xet-lai.html` |
| Sổ S1 — khuôn một chỗ cho C2/C3, hàm dùng chung cho C1/C6/C7 | 3 bên viết · 5 bên đọc, nhánh theo dạng eval | `ai-viet-ai-doc.html` |
| Hỏi — ngoại lệ luật chiều rộng (b) | dưới ngưỡng: 1 bước, 2 lối | — |
| Hỏi — phê đích danh từng CỘNG | dưới ngưỡng: danh sách, mỗi mục 2 lối | — |
| Hỏi — số lượt đo dài | dưới ngưỡng: 1 con số | — |
| Sổ S1 còn lại (một vòng, không đường nền, C1 đuôi lạ, bỏ đặc tả UX, bỏ ui-observed, hạt giống) | dưới ngưỡng: mỗi dòng 1 lựa chọn, 1 lối chết | — |

## Đề bài hình

### c8-xet-lai — luồng phán của cổng trước-gộp cho một hồ sơ đã ký (flowchart)

- Nút: PR gộp · «hồ sơ có tệp trong diff?» · «chỉ `opportunity.md`/`decisions.jsonl` (không `paths` nào phủ)?» · «diff chạm
  tệp NGOÀI hồ sơ khớp `paths` của hồ sơ?» (nút MỚI, tô nổi) · «xét bằng chứng cũ (như trước #468)» · «NOTE: sửa tệp chữ,
  không xét» · «không đụng (ngoài diff)».
- Nhãn cạnh: có / không. Ghi chú: «crm 74a29a68 và một lần ở Quỹ hàng lọt qua nhánh NOTE — nay đi nhánh xét».
- AC liên quan: AC-5.

### ai-viet-ai-doc — bên viết và bên đọc của bảy chỗ (architecture / data flow)

- Bên viết: `s4-args.mjs` (ref C1, cảnh báo C6/C7) · workflow `acceptance-verify.js` (ô mang sang C2 theo
  `CARRY-VERDICT-CELL`, mục trong hợp đồng C3 theo `IN-CONTRACT-ITEM-TEMPLATE`, câu «không có nguồn») · `nhaKhoa` (sự kiện
  `nha` C4).
- Bên đọc: `lib/evidence-core.cjs` `isAuthenticVerifier` (L2) · `gate-card.js` (đếm C2, khối C3, dòng C6/C7) ·
  `lib/out-of-contract.cjs` · `pre-merge-check.sh` + `phanTepHoSo` (C8) · `dem`/`the`/`hoi`/`viec-cho` (sổ đợt).
- Một nguồn: `lib/tep-lenh.cjs` (`tepLenhCua`, `pathsVang`, dò `merge-base`) nối vào cả `s4-args.mjs` lẫn `gate-card.js`.
- AC liên quan: AC-1, AC-2, AC-3, AC-4, AC-6, AC-7.
