# Kế hoạch: muc-trong-hop-dong-chan-pass

Hợp đồng: `_acceptance/muc-trong-hop-dong-chan-pass/contract.md` (duyệt 14/12, Hỏi-1 và Hỏi-2 theo khuyến nghị).
Thứ tự TDD: commit ca đo đứng trước commit vật — chiều đỏ nằm trong lịch sử.

| # | Việc | Tệp | Verify | Phục vụ | independent |
|---|---|---|---|---|---|
| 1 | Ca đo MT-1…MT-7 + fixture ca thật (chép nguyên văn dòng run-log/findings của onehub-inventory, dòng đầu ghi nguồn + sha); chạy trên mã gốc → đỏ đúng chỗ | `tests/workflows/muc-trong-hop-dong-chan-pass.test.mjs`, `tests/fixtures/muc-trong-hop-dong-chan-pass/**` | `node --test` tệp ca: MT-1, MT-4, MT-5, MT-6(a,b), MT-7 đỏ; MT-2, MT-3, MT-6(c) xanh | E1–E7 | false |
| 2 | Phán quyết: mục trong hợp đồng vừa/thấp (đã bác bỏ) → PENDING-JUDGMENT, đặt SAU BLOCKED / lệnh đỏ / mục nặng / triage hỏng; dòng «còn N mục trong hợp đồng chưa định đoạt — người quyết ở Cổng Bằng chứng» do máy chèn vào báo cáo sau bước tổng hợp | `plugins/feature-loop/workflows/acceptance-verify.js` | MT-1, MT-2, MT-3, MT-7 xanh; `tests/workflows/acceptance-verify.test.mjs` xanh | E1, E2, E3, E7 | false |
| 3 | Thẻ: khối «Trong hợp đồng» và bảng điều kiện đọc cả `machine-cleared`; tiêu đề khối nêu hai lối của người | `plugins/acceptance-gate/scripts/gate-card.js` | MT-4 xanh; ca thẻ hiện có xanh | E4 | true |
| 4 | Carry theo lần chấm: nguồn = lần chấm gần nhất có `bang-dieu-kien` cùng `ts` với `round-tally`; sổ không có dòng ấy → `round − 1` như cũ | `plugins/feature-loop/scripts/carry-plan.mjs` | MT-5, MT-6, MT-7 xanh; `tests/workflows/carry-plan.test.mjs` xanh | E5, E6, E7 | true |
| 5 | Chữ người đọc: CHANGELOG (chưa phát hành), mục S4 + GATE 2 của skill feature-loop, việc của kho ở #44 | `CHANGELOG.md`, `plugins/feature-loop/skills/feature-loop/SKILL.md` | đọc lại theo AC-8 | E8 | true |

Lựa chọn load-bearing: không sửa bộ thông máy hay lưới trước-gộp (sổ `d-20261214T094536Z-3`); việc 2 đặt nhánh mới
sau mọi nhánh cũ để ma trận AC-2 (e)(f)(g) trùng từng byte.
