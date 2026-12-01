---
slug: so-gioi-han-co-nguong
at: 2026-12-01T14:55:00Z
verdict: findings
p0: 2
p1: 2
p2: 1
---

# Gap probe — so-gioi-han-co-nguong

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P0 | design | Dòng sổ bộ đếm quay lại ghi một-lối mà lối «hàng quay lại giữ song, đếm theo mã mục» còn sống; chọn trung làm giới hạn quay lại không bao giờ quá hạn, không vào số ngưỡng | Giới hạn K đóng ở A rồi quay lại ở B: hàng trung trỏ hàng chet, sổ không còn hàng song nào của K — khối hạn và khối ngưỡng không thấy nó, mọi eval vẫn xanh | Ca sau-chet đòi hàng song mới vào số lớp; mutant ghi trung thì đỏ | fixed: đổi thiết kế §3.7 — hàng quay lại ghi song, đếm = số hàng cùng mã trừ một; AC-6 và E6 sửa theo; dòng sổ mới thay d-20261201T144258Z-6 |
| P0 | design | Dòng sổ bước ghi sau lượt chấm trích một câu chỉ kể cơn đau, không quyết chỗ đặt, mọi verdict, cùng commit; không khai sổ có làm bằng chứng hoá cũ không | Lượt PASS sinh mục, bước ghi sổ sau verdict đổi tệp trong paths của E9 — nếu sổ tính vào vật thì bằng chứng hoá cũ, vòng phải ghim lại | Ca: PASS → ghi sổ → kiểm tươi vẫn mới; sửa vật → cũ | fixed: design §3.3 khai docs/** là t1_skip_globs nên sổ không làm bằng chứng cũ; ca SG-02 con-moi thêm vào E2; dòng sổ mới (một-lối, lối chết nêu được) thay d-20261201T144258Z-2 |
| P1 | contract | Không AC nào ghim kho kit thật khai ba khoá với giá trị đã chọn và --kiem chạy trên cây thật; chưa nói --kiem làm gì khi khoá vắng; quan hệ theo từng hồ sơ có thể đỏ ngay trên sổ cũ | Khoá sót hay --kiem tôn trọng khoá vắng thì P179 xanh rỗng ở kho kit; luật theo hồ sơ đỏ ngay vì hồ sơ cũ thiếu hàng được hồ sơ khác bù | Ca p179-that trên cây HEAD với số hồ sơ khác 0; đối chứng gỡ khoá thì đỏ | fixed: AC-2 thêm vế kho kit khai ba khoá + --kiem xanh trên cây thật (SG-02 kho-kit); --kiem khoá vắng thoát 2 đỏ (SG-03-do khong-khoa); đo 01/12 thấy 60 hồ sơ cũ thiếu theo hồ sơ → luật theo hồ sơ chỉ áp hồ sơ thời mới, hồ sơ cũ giữ quan hệ tổng (design §3.4, dòng sổ mới) |
| P1 | contract | AC-8/E8 so thẻ mã mới có sổ với thẻ mã mới không sổ — hai bên cùng đổi khi gate-card đổi vô điều kiện | Thêm một khoảng trắng vô điều kiện ở gate-card: hai bên cùng đổi, ca xanh, kho tiêu thụ nhận thẻ khác byte | So với gate-card của commit neo bằng git archive trọn thư mục | fixed (đổi thước): thẻ nạp mô-đun sổ lười khi khoá có; E8 so thẻ của bản kit cây với bản sao kit (git archive trọn thư mục) đã xoá hẳn tệp lệnh sổ — bắt mọi byte mà mô-đun sổ thêm. Không so với neo b243c9e2: ca sẽ đỏ theo mọi thay đổi chính đáng về sau của gate-card ở vòng khác (ràng buộc chéo hồ sơ); thay đổi vô điều kiện NGOÀI mô-đun sổ thuộc lưới thẻ chung của kho, không thuộc vòng này |
| P2 | evals | Vế «kể cả hồ sơ mốc phát hành» của AC-5 không có ca ở trạng thái thật của thẻ mốc (verified, machine-cleared) | Hồ sơ mốc machine-cleared bị coi là đã ký thì khối bị ẩn đúng trên thẻ mốc | Ca the-moc hai trạng thái + đối chứng đã ký | fixed: AC-5 nói rõ «chưa có chữ ký người» (verified hay machine-cleared); ca SG-05 the-moc thêm vào E5 |
