# Hạt giống — kit đưa mốc so cho lệnh đo qua biến môi trường (phần CỘNG của C7)

Gốc: `_acceptance/va-loi-dot-nen/contract.md` (Out of scope, dòng «Biến môi trường đưa mốc so») · đề bài
`migration/de-bai-va-chin-loi-dot-nen.md` ở nhánh `chuyen-nha` (dòng C7) · hạt giống
`docs/plans/2026-11-28-hat-giong-eval-vung-vat-chan-ghim-lai.md`.

## Người dùng gặp gì

Phép đo «từ điểm rẽ nhánh» (tệp lệnh tự tính `git merge-base origin/main HEAD`) xanh trên nhánh làm việc, nhưng sau khi
gộp, điểm rẽ trùng HEAD nên phép đo xanh rỗng — hoặc đỏ ở làn ghim lại của mốc sau. Vòng `va-loi-dot-nen` chỉ thêm cờ
vàng (C7) gọi tên tệp lệnh; kit vẫn không đưa cho lệnh một mốc so chuẩn, nên người viết eval phải tự ghim sha.

## Hướng

Lượt chấm và làn ghim lại đặt một biến môi trường (ví dụ mốc so của lượt: `diffBase` ở lượt chấm, pin cũ ở làn ghim lại)
cho mọi lệnh eval; chỉ dẫn viết eval bảo đọc biến ấy thay vì tự tính. Đây là bề mặt mới (CỘNG, ADR 0018) — cần chủ kho
phê, và cần một ca hai chiều ở cả hai làn.

## Ngưỡng mở ô

Sau một mốc phát hành mang cờ C7: còn ≥ 1 làn ghim lại đỏ vì lớp «tệp lệnh tự tính điểm rẽ nhánh» ở bất kỳ kho nào.
