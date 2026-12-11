---
slug: khoa-cham-cap-may-co-hang-cho
at: 2026-12-11T03:24:00Z
verdict: findings
p0: 0
p1: 4
p2: 1
---

# Phản biện độ phủ — khoá chấm cấp máy có hàng chờ

## Findings

| Sev | Artifact | Thiếu gì | Kịch bản fail | Thước đo | Xử lý |
|---|---|---|---|---|---|
| P1 | evals.yaml E4, E5 · contract AC-4, AC-5 | Gốc vòng suy từ merge-base với nhánh chính — trôi sau khi vòng gộp | Sau gộp, merge-base đã chứa vật: «bản gốc vòng» là bản mới, AC-4/AC-5 so mới với mới mà vẫn xanh | Ca đọc tệp khoá máy của bản gốc: phải khác bản cây và không mang `cho-s4` | fixed: ghim sha 907c91df4 trong tệp ca + chân vi phân, đỏ «bản gốc vòng trùng bản cây» |
| P1 | contract AC-6 · evals.yaml E6 | Thiếu hàng «đợt chờ hạn mức đặt lại» ở tự gỡ dấu; không đo đợt kia được cấp | Đợt chờ hạn mức giữ dấu sống → đợt kia nhường mãi tới khi hạn mức đặt lại | Hàng thứ tư của «AC-6 tu-go-dau» + assert đợt kia được cấp ở nhịp kế | fixed: thêm hàng, số assert = số hàng, chiều đỏ «bo-tu-go» phủ cả hàng này |
| P1 | thiết kế mục 2.2 · contract | Lời hứa «giờ xin không đọc được thì bỏ qua phép so» không có AC | Tệp dấu cụt (ghi dở, đĩa đầy) làm nhịp ném lỗi → bộ phát lịch chết cả đợt | Ba hàng (e)(f)(g) của «AC-6 dau-chet» trên tệp dấu do bộ phát lịch thật ghi | fixed: thêm hàng (e)(f)(g) + mutant «AC-6-do bo-nhanh-dau-hong», đỏ «dấu chờ đọc dở mà nhịp ném lỗi» |
| P1 | contract Notes · sổ d-4 | «Vòng này bỏ được ca chờ 344 phút» không có số k lượt đợt kia xin trước | Người ký đọc thành «không còn chờ dài» trong khi k lượt vẫn chờ | Dòng giới hạn kèm số | fixed: ghi «k chưa đo» (sổ đợt kia là dữ liệu kho tiêu thụ) + chặn trên theo cấu trúc 2 × số dãy |
| P2 | contract Đường đo · evals.yaml E7 | Đo một quãng chờ; vế đối chứng «xin sớm hơn → lấy lại» không có dòng đường đo | Bản chỉ ghi dòng `cho-may` lần đầu của đợt vẫn qua AC-7 | Kịch bản hai quãng chờ của cùng đợt, đúng hai dòng | fixed: E7 hai quãng + mutant «AC-7-do chi-ghi-lan-dau»; Đường đo thêm dòng vế đối chứng (đo ở AC-3, sổ không tách được) |
