# Hạt giống — một mảnh CI đỏ làm đỏ cả ba khoá bộ test mjs

Gốc: `_acceptance/muc-trong-hop-dong-chan-pass/` — vòng gộp 14/12 (PR #145). Cấu hình liên quan: `_acceptance/config.yaml`
khối `feature_loop.suites_from_ci`.

Đây là SỔ, không phải ô: mở lại khi đạt ngưỡng dưới, hoặc khi chủ kho gọi tên.

## 1. Người dùng gặp gì

Kho kit ánh xạ ba khoá `executors.test.scripts_mjs_1/2/3` cùng một mẫu tên ô CI «tests · scripts mjs *» (bảy mảnh trên
CI ứng với ba mảnh tại máy). `plugins/feature-loop/scripts/doc-ci.mjs` đọc mỗi khoá là đỏ khi BẤT KỲ ô nào khớp mẫu đỏ,
nên một mảnh đỏ hiện ba dòng đỏ trên báo cáo và thẻ — người đọc thấy ba bộ test hỏng trong khi chỉ một ca hỏng.

## 2. Hướng nghĩ (chưa phải quyết)

Hoặc mỗi khoá khai mẫu hẹp đúng các mảnh của nó (việc của cấu hình kho, không đổi mã), hoặc `doc-ci` gộp các khoá cùng
mẫu thành một dòng. Lối đầu đúng tầng hơn; cần thử phép chia mảnh của CI có ổn định theo tên tệp không.

## 3. Ngưỡng mở lại

≥1 lần nữa một báo cáo hay thẻ in ≥2 khoá bộ test đỏ mà chỉ một ô CI đỏ.

## 4. Giá nếu để nguyên

Nhiễu trên thẻ, đọc chậm hơn; phán quyết đúng (đỏ vẫn là đỏ), không lượt gọi người.
