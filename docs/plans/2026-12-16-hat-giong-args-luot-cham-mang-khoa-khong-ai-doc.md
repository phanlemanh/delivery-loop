# Hạt giống — args lượt chấm mang khoá không ai đọc, và không nhận đường tệp

**Ngày:** 2026-12-16 · **Gốc:** `_acceptance/release-3-9-0/` — dòng sổ S4-r1 `d-20261216T084503Z-21` · **Trạng thái:**
SỔ, không phải ô. Chỉ thành ô khi có neo ngoài (luật 18/09) hoặc chủ kho gọi tên.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

## 1. Người dùng gặp gì

Không ai gặp trực tiếp. Phiên phải tự lược args trước mỗi lượt chấm, và mỗi lần lược là một chỗ có thể bỏ nhầm một khoá
mà lượt chấm có đọc.

## 2. Số đo

Args lượt 1 của release-3-9-0 do `plugins/feature-loop/scripts/s4-args.mjs` sinh nặng 193 KB. Khoá `thuocChup` chiếm
149 KB, và `cayChup` cũng có mặt, nhưng `plugins/feature-loop/workflows/acceptance-verify.js` không đọc hai khoá ấy (grep:
0 chỗ). Danh sách tệp đổi còn mang 56 tệp sổ chạy và báo cáo của các hồ sơ được ghim lại. Cả 56 tệp khớp mẫu ngoài vật
nên không vào vùng soát. Sau khi lược, args còn 30 KB.

Workflow nhận args trực tiếp, không nhận đường tới một tệp args. Vì thế cả khối phải đi qua ngữ cảnh của phiên.

## 3. Hướng nghĩ (chưa phải quyết)

- `s4-args.mjs` tách phần chỉ các bước sau chấm đọc (`thuoc-vat`, `so-gioi-han`) ra một tệp riêng.
- Workflow nhận thêm một khoá đường tệp và tự đọc.

Cả hai đều là bên viết và bên đọc của một seam, nên cần một ca khứ hồi rút từ bên viết và đọc bằng bên đọc.

## 4. Ngưỡng mở lại

≥1 lượt chấm sai vì một khoá bị lược nhầm, hoặc args vượt giới hạn cỡ của công cụ Workflow.

## 5. Giá nếu để nguyên

Mỗi lượt chấm của hồ sơ lớn tốn vài phút phiên để lược, cộng ≈ 160 KB ngữ cảnh.
