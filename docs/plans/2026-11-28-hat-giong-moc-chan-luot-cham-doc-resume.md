# Hạt giống C5 — móc chặn lượt chấm chặn cả lần chạy tiếp cùng lượt (`resumeFromRunId`)

Gốc: `_acceptance/va-loi-dot-nen/contract.md` (Out of scope, dòng C5) · đề bài `migration/de-bai-va-chin-loi-dot-nen.md`
ở nhánh `chuyen-nha` · hạt giống tổng kết đợt `nen` của Inventory (PR #40, lỗi C5).

## Người dùng gặp gì

Trong đợt điều phối, lượt chấm (Workflow S4) đứt giữa chừng. Chỉ dẫn của kit (`plugins/feature-loop/skills/feature-loop/SKILL.md`
mục S4 bước 4) bảo chạy tiếp CÙNG lượt bằng `resumeFromRunId`. Móc chặn lượt chấm của gói điều phối
(`plugins/dispatch/scripts/hook-chan-s4.mjs`, `laS4Workflow` và `quyet`) không đọc trường ấy: nó coi lần chạy tiếp là
một lượt chấm mới, đòi khoá `s4` đã nhả hoặc đã bị thu hồi khi lượt gốc chết, nên thợ phải xin lượt lại và chờ — hoặc
chạy lượt mới từ đầu, tốn lại toàn bộ token của lượt đã chạy được.

## Vì sao chưa sửa

Móc không biết lần chạy tiếp còn bước nặng nào, nên «cho đi khi có `resumeFromRunId`» một dòng là mở lối né khoá. Hướng
đúng là thiết kế: lượt mang mã lần chạy (run id) khi được cấp; lần chạy tiếp cùng mã, còn hạn thuê, thì cho đi. Nó đi cùng
B6 «khoá biết lượt đã chết» và cần số đo nhả khoá — vòng `va-loi-dot-nen` (C4) mới bắt đầu ghi sự kiện `nha` vào sổ đợt.

## Ngưỡng mở ô

Sau khi mốc mang C4 được một kho chạy đợt nhận: sổ đợt đầu tiên có ≥ 1 cặp «lượt chấm đứt → lần chạy tiếp bị móc chặn»
(đếm bằng dòng `cap`/`nha` của tài nguyên `s4` cùng phiên, cách nhau dưới hạn thuê, và một lời chặn `chan-s4` sau đó).
