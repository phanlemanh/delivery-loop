---
schema_version: 1
feature: Người chấm giao diện chờ lệnh máy xong mới ghi vào hồ sơ — khung ui lưu chỗ tạm, chép sang evidence/ sau lệnh máy cuối
slug: anh-ui-cho-lenh-may-xong
owner: phanlemanh@gmail.com
risk_tier: T2
surfaces: [cli]
status: signed-off
approved_by: Manh Phan
approved_at: 2026-12-07
design_doc: docs/superpowers/specs/2026-12-07-anh-ui-cho-lenh-may-xong-design.md
---

# Acceptance Contract: anh-ui-cho-lenh-may-xong

## Context

onehub-inventory, hồ sơ `so-chu-nha` lượt 3 (06/12): khối ui-check của lượt chấm chạy song song với lệnh máy và lưu
khung hình thẳng vào `_acceptance/<slug>/evidence/`; lưới của kho chụp `git status` của `_acceptance/` quanh bộ test
có đăng nhập nên năm tiêu chí đỏ oan. Lần thứ hai cùng họ lỗi (07/12, hàng 15 lượt 1, commit 8111ef1b): bốn tiêu chí
đỏ vì hai người chấm ui ghi `E4-step*.png`, `E11-step*.png`, `E4-network.txt` và ảnh tên tự đặt `e4-…`/`e11-…` vào
`evidence/` song song — nên phạm vi là MỌI tệp người chấm ui ghi, không chỉ khung từng bước. Vòng này dời nơi người chấm ui ghi sang chỗ tạm dưới `.acceptance-runs/` và
chép vào `evidence/` sau khi lệnh máy cuối cùng xong, giữ nguyên thứ người đọc hồ sơ thấy.

Source input: docs/superpowers/specs/2026-12-07-anh-ui-cho-lenh-may-xong-design.md

## Criteria

- AC-1: Given một lượt chấm có một eval ui-check và một lệnh máy chạy đồng thời, và tác tử ui ghi tệp đúng vào đường đề bài của nó gọi tên, When lệnh máy chụp cây `_acceptance/` lúc bắt đầu và lúc kết thúc (sau khi tác tử ui đã ghi xong), Then hai lần chụp bằng nhau, đường lưu khung nằm ngoài `_acceptance/`, và bước chép chạy sau lệnh máy bằng tác tử `cham-lenh`.
- AC-2: Given cùng lượt ấy, When lượt chấm xong, Then `evidence/E<id>-step1.png` và `evidence/E<id>-network.txt` có mặt dưới hồ sơ, nội dung đúng từng byte tệp tác tử ui đã lưu, và chỗ tạm tự bỏ khỏi git (`.acceptance-runs/.gitignore`).
- AC-3: Given cùng lượt ấy, When bước tổng hợp nhận kết quả máy, Then khối ui mang `screenshotPath` tương đối `evidence/E<id>-step1.png` và không nhắc đường chỗ tạm.
- AC-4: Given tác tử chép chết (không trả kết quả), When lượt chấm xong, Then khung không có trong `evidence/`, báo cáo giữ đường chỗ tạm thật kèm đúng một nhãn «khung chưa vào evidence/ của hồ sơ» và không khai một `evidence/…` không có trên đĩa, lượt không vỡ.
- AC-5: Given kết quả ui không nhắc chỗ tạm (bản tác tử cũ, người chấm ghi thẳng vào hồ sơ trái đề bài, mọi ca kiểm hiện có của kit), When lượt chấm chạy, Then không tác tử chép nào được gọi, đường tuyệt đối dưới hồ sơ vẫn đổi sang tương đối như trước, kết quả nhắc `evidence/` của hồ sơ bằng đường tuyệt đối mang nhãn «người chấm ui ghi thẳng vào evidence/ của hồ sơ», và toàn bộ bộ kiểm workflow của kit xanh mà không ca hiện có nào bị xoá hay sửa.
- AC-6: Given năm bản sao đột biến trong bộ nhớ — chỗ tạm trỏ lại `evidence/` · bỏ bước chép · «một tên khớp là đủ» thay «mọi tên khớp» · nhóm chạy riêng không được chờ · gỡ điều kiện «kết quả nhắc chỗ tạm» — When chạy ca tương ứng (AC-1/AC-2, AC-7, AC-8, AC-5), Then mỗi bản làm ca của nó đỏ (cửa sổ thấy đổi · khung vắng · khai `evidence/E2-step1.png` dù E2 chép lệch · bước chép gọi khi còn lệnh máy treo · lượt kiểu cũ gọi bước chép); kim của mỗi đột biến khớp đúng một lần trong nguồn thật.
- AC-7: Given một lượt có hai eval ui-check và tệp mạng của eval thứ hai chép lệch (có trong chỗ tạm nhưng không khớp), When lượt chấm xong, Then eval thứ nhất mang `evidence/E1-step1.png` tương đối, eval thứ hai giữ đường chỗ tạm của mọi tệp kèm đúng một nhãn «khung chưa vào», báo cáo không khai `evidence/E2-step1.png`, và cửa sổ lệnh máy vẫn thấy `_acceptance/` đứng yên.
- AC-8: Given một lượt có ba nhóm lệnh máy (lệnh eval song song · bộ test tuần tự · nhóm chạy riêng), mỗi lệnh chỉ trả về sau khi người chấm ui đã ghi, When bước chép được gọi, Then cả ba lệnh đã trả về tại thời điểm gọi, cửa sổ từ lúc lệnh đầu bắt đầu tới lúc lệnh cuối xong thấy `_acceptance/` đứng yên, và khung có mặt trong `evidence/`.

## Coverage

Bỏ coverage-scan — ma trận viết thẳng, ba trục (thay dòng sổ cũ, theo phản biện context sạch 07/12): số eval ui {1, ≥2} × kết cục chép {khớp, lệch một phần, chết, không có chỗ tạm} × số nhóm lệnh máy {1, 3}. Phủ: 1×khớp×1 (AC-1..AC-3) · 1×chết×1 (AC-4) · 1×không-chỗ-tạm×1 (AC-5) · ≥2×{khớp, lệch}×1 (AC-7) · 1×khớp×3 (AC-8). Ô bỏ trống có chủ ý: lệch/chết × 3 nhóm — bước chép chỉ chạy một lần sau barrier nên kết cục chép không phụ thuộc số nhóm (AC-8 đo barrier, AC-4/AC-7 đo kết cục). Chiều đỏ của từng ô: AC-6.

## Out of scope

- Không đổi lưới hay cấu hình của kho tiêu thụ; không thêm khoá cấu hình.
- Không đổi dạng `evals.yaml`, `s4-args.json`, báo cáo hay trang bằng chứng.
- Không xếp hàng khối ui sau lệnh máy (lối bị loại — cộng đường găng).
- Không thêm chốt công cụ cho tác tử tìm lỗi (họ vẫn có Bash; lời dặn chỉ đọc là chốt duy nhất).
- Không sửa hồ sơ `so-chu-nha` hay hàng 15 của onehub-inventory.

## Notes

- Bên ghi khác đã soát (bản thiết kế, mục «Bên ghi khác»): chỉ khối ui ghi vào `_acceptance/` trong cửa sổ lệnh máy.
- Bản sửa chỉ có hiệu lực ở máy chạy kho tiêu thụ khi bản chép kit ở đó mang commit của vòng này.
- **Giới hạn đã khai (hiến pháp cấm dặn-bằng-lời làm nghiệm):** nơi người chấm ui (một LLM) lưu khung chỉ do lời dặn trong đề bài giữ — các ca kiểm dùng tác tử giả luôn tuân thủ. Máy không chặn được, nhưng tự xưng: kết quả nhắc `evidence/` của hồ sơ bằng đường tuyệt đối mang nhãn «người chấm ui ghi thẳng vào evidence/ của hồ sơ» trên báo cáo (AC-5). Ngưỡng mở lại: ≥1 báo cáo của kho tiêu thụ mang nhãn ấy — lúc đó mở vòng cho chốt máy (ví dụ chụp `_acceptance/` quanh lane máy). Đếm: `grep -l "nguoi cham ui ghi thang vao evidence/" _acceptance/*/evidence-report.md` ở mỗi kho.
- Ngoài-1 (máy định tuyến 2026-12-07, đề xuất S4 known-limits): Khi một lượt chấm có nhiều tiêu chí giao diện và chỉ một người chấm ghi thẳng vào hồ sơ trái lời dặn, báo cáo không báo điều đó. Người ký có thể không biết hồ sơ vẫn bị ghi song song với lệnh máy. — `plugins/feature-loop/workflows/acceptance-verify.js`
- Ngoài-2 (máy định tuyến 2026-12-07, đề xuất S4 known-limits): Một bài kiểm thử có thể báo đã bắt được lỗi trong khi thật ra lượt chạy bị hỏng giữa chừng. Người dùng cuối không bị ảnh hưởng, nhưng độ tin của bài kiểm này thấp hơn vẻ ngoài. — `tests/workflows/ui-anh-ngoai-ho-so.test.mjs`
- Ngoài-3 (máy định tuyến 2026-12-07, đề xuất S4 known-limits): Nếu người chấm giao diện kết thúc câu bằng dấu chấm ngay sau tên ảnh, ảnh đã chép xong vẫn bị báo là chưa vào hồ sơ. Người ký sẽ thấy cảnh báo sai và đường dẫn tạm thay vì đường trong hồ sơ. — `plugins/feature-loop/workflows/acceptance-verify.js`
- Ngoài-4 (máy định tuyến 2026-12-07, đề xuất S4 known-limits): Khi một người chấm giao diện làm đúng lời dặn còn người kia ghi thẳng vào hồ sơ, vi phạm của người thứ hai không được báo. Dấu hiệu để mở vòng khoá máy tiếp theo cũng bị đếm thiếu. — `plugins/feature-loop/workflows/acceptance-verify.js`
- Ngoài-7 (máy định tuyến 2026-12-07, đề xuất S4 known-limits): Bài kiểm chỉ xác nhận tệp loại trừ có tồn tại, không xác nhận git thật sự bỏ qua thư mục tạm. Nếu nội dung tệp sai, ảnh tạm có thể lọt vào git của kho. — `tests/workflows/ui-anh-ngoai-ho-so.test.mjs`
- Known limits — chọn ở Cổng Bằng chứng 2026-12-07:
  - Ngoài-5: Chưa có bài kiểm chứng minh bước so từng byte sau khi chép biết đỏ — ca «chép lệch» giả lập kết quả chứ không làm tệp lệch thật; hỏng bước so sau này thì ảnh lệch có thể vào hồ sơ mà vẫn xanh.
  - Ngoài-6: Một bản hỏng cố ý chưa ghim «lượt chấm chạy tới cuối», nên nếu bản ấy ném lỗi thì ca vẫn báo đỏ đúng — đã kiểm 07/12: hôm nay nó chạy tới cuối, không ném lỗi.
