---
schema_version: 1
feature: Khuôn luật đợt của gói Điều phối nói đúng điều gói chạy được — mỗi lối gộp một chỗ nhắc, kho chưa có bản uỷ quyền biết ai gộp gì, không câu nào trỏ tới mục trống, và một đoạn dặn đủ ba bước khi thêm khoá của bản mới vào đợt đang chạy
slug: khuon-luat-dot-khop-goi
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: plugins/dispatch/scripts/mau/LUAT.md · plugins/dispatch/README.md · tests/dieu-phoi/** — KHÔNG khớp t3_paths
surfaces: [cli]
status: signed-off
design_doc: docs/superpowers/specs/2026-12-11-khuon-luat-dot-khop-goi-design.md
approved_by: Manh Phan
approved_at: 2026-12-11
---

# Acceptance Contract: khuon-luat-dot-khop-goi

## Context

Gốc: onehub-inventory/_acceptance/nang-kit-3-7-0/ · hàng NM9 của `docs/plans/lo-trinh-kit.json` · bản phạm vi
`docs/plans/pham-vi-nhieu-may-gop-chung-1012.md` (mục 2d điều 2, 5, 6; mục NM9) · ô Cổng Đáng đã quyết `build` (chủ kho,
11/12) · đợt `nhieu-may-buoc-2-1112`, dãy D3.

**Cơn đau:** hai giám sát đọc khuôn luật đợt rồi viết rằng một PR «không nằm trong thứ tự», và sổ đợt có 0 dòng dùng
quyền: câu luật cấm đúng việc chủ kho đã giao bằng lời. Khuôn ghi giám sát không gộp «bằng cách nào khác hai lệnh trên»
trong khi gói có lối thứ ba; không nói giám sát làm gì ở kho chưa có bản uỷ quyền; trỏ mã thoát 4 tới một mục trống; và
không tài liệu nào dặn thứ tự khi thêm khoá của bản gói mới vào đợt đang chạy. **Người hưởng:** phiên giám sát ở mọi kho
chạy đợt (đọc luật là làm được việc được giao) và chủ kho (không bị hỏi lại).

Việc này chỉ sửa chữ ở hai tệp của gói Điều phối: khuôn luật đợt và sách hướng dẫn của gói. Chữ mới: design doc §2.

**Vật được đo** là bản luật do chính hàm ghép của gói phát ra khi mở đợt (khuôn + luật riêng), và sách hướng dẫn của gói.

## Criteria

- **AC-1** — Given bản luật đợt do gói phát ra, When đọc mục «Quyền của giám sát», Then mục ấy có một bảng lối gộp trong đó mỗi cờ chế độ mà lệnh gộp của gói nhận (rút từ mã: `--theo-quyen`, `--ngoai-hang`, `--theo-loi`, `--xet`) và lối không cờ của dãy có đúng một hàng; không dòng nào ngoài bảng nêu một cờ chế độ của lệnh gộp; và bản luật không còn câu cấm giám sát gộp ngoài «hai lệnh trên».
- **AC-2** — Given một kho chưa có bản uỷ quyền ở nhánh chính, đợt đang chạy, ô tự gộp bật, When phiên chạy từng lối trong đợt (lối của dãy, lối theo quyền, lối PR ngoài hàng, xem quyết định) và lệnh xếp lại thứ tự gộp, Then lối nào bị chặn vì thiếu bản uỷ quyền đúng là lối mà bảng ghi «chặn» ở cột «Kho chưa có bản uỷ quyền», lối bảng ghi «chạy» không bị chặn vì lý do ấy (lối PR ngoài hàng gộp được, mã thoát 0), và bản luật có một đoạn nói bằng lời: hàng do dãy gộp, PR ngoài hàng do giám sát gộp bằng lối ngoài hàng khi ô tự gộp bật, lệnh xếp thứ tự chặn, chủ kho muốn giao thêm thì viết bản uỷ quyền. Đối chứng: ở kho có bản uỷ quyền nhận đủ hai quyền, không lối nào bị chặn vì bản uỷ quyền.
- **AC-3** — Given bản luật đợt do gói phát ra, When một câu trỏ tới một mục bằng tên đặt trong «…», Then mục ấy có nội dung; riêng câu về mã thoát 4 của lệnh gộp trỏ đúng tên mục «Thứ tự gộp khi tranh chấp», và mục ấy nêu thứ tự cấp khoá gộp mặc định đúng như bộ phát lịch xếp (theo mốc của hàng, cùng mốc thì theo giờ xin) cùng việc phải làm khi lệnh gộp thoát 4, kể cả việc khoá gộp vẫn của dãy trong lúc ấy.
- **AC-4** — Given khuôn luật đợt và sách hướng dẫn của gói, When đọc đoạn dặn thêm khoá của bản gói mới vào đợt đang chạy, Then cả hai tệp có cùng một đoạn (chữ giống nhau) gồm đúng ba bước theo thứ tự — nâng lõi của đợt, mở lại mọi phiên dãy và dựng lại lịch 30 phút trên gói mới, rồi mới thêm khoá — kèm câu nói làm ngược thì sao và câu nói bước hai là lời dặn; và hai tiền đề của đoạn còn đúng trên mã: bộ đọc cấu hình của gói từ chối một khoá nó không biết, và lệnh `chay` chép đè lõi của đợt bằng lõi của gói đang cài khi bộ phát lịch không chạy.
- **AC-5** — Given các kho thử của AC-2, When chạy cùng các lối bằng bản gói mới và bằng bản gói ở gốc vòng, Then mã thoát và lý do của từng lối giống nhau từng chữ — không lệnh nào đổi hành vi; và bộ test của kho xanh trên CI ở đúng commit được chấm.

## Coverage

Bỏ quét không gian tiêu chí: bốn chỗ sửa chữ đã chốt ở bản phạm vi (mục NM9), không phải bài toán liệt kê cho đủ — xem
dòng sổ «bỏ coverage-scan» trong `decisions.jsonl`. Đổi lại không có bằng chứng độ phủ ngoài bốn chỗ ấy.

## Đường đo

- Ngưỡng của ô cơ hội — «mỗi lối gộp của gói có đúng một chỗ nhắc» → AC-1; «có đoạn nói giám sát làm gì ở kho chưa có bản
  uỷ quyền» → AC-2; «câu trỏ mã thoát 4 dẫn tới một mục có nội dung» → AC-3; «đoạn dặn đủ ba bước ở cả khuôn luật và
  sách hướng dẫn của gói» → AC-4; «bộ thử của gói Điều phối xanh như bản trước — không lệnh nào đổi hành vi» → AC-5. Số
  đọc: kết quả từng ca của `tests/dieu-phoi/khuon-luat-dot-khop-goi.test.mjs` ở lượt chấm; vế «bộ thử xanh như bản
  trước» đọc từ bộ test của kho mà lượt chấm lấy trên CI ở đúng commit (các khoá `feature_loop.suite_keys`, trong đó có
  trọn `tests/dieu-phoi/**`) — không eval riêng.

## Out of scope

- Phép kiểm «phiên đang chạy gói cũ hơn lõi của đợt» — thuộc mục chờ NM4; ở đây vế ấy chỉ là lời dặn.
- Mọi tệp mã của gói (`plugins/dispatch/scripts/*.mjs`, hook, lệnh `commands/`): không sửa, không thêm khoá, không thêm cờ.
- Bản luật của đợt đang chạy và gói đợt của các kho (`LUAT-rieng.md`): giữ nguyên; chỉ đợt mở sau bản vá nhận khuôn mới.
- `GUIDE.md` ở gốc kho và tài liệu của các gói khác.
- Đổi số phiên bản, đầu mục CHANGELOG, ghim lại hồ sơ cũ (luật đợt mục 9, 10).

## Notes

- **Cân trên mọi kho.** Kho không có sự cố này: khuôn dài thêm một bảng và hai đoạn, không lệnh nào đổi hành vi. Kho đã
  có bản uỷ quyền: quyền không đổi. Kho chỉ chạy một máy, một đợt: hành vi không đổi. Thư mục đợt mở bằng bản gói cũ vẫn
  đọc được — khuôn chỉ được chép lúc mở đợt.
- **Lời dặn, không phải điều gói tự kiểm.** Vế «phiên mở từ trước giữ bộ chặn của gói cũ cho tới khi mở lại» là lời của
  giám sát đợt Mac Studio ở Inventory (10/12), chưa tái hiện trên máy; AC-4 chỉ đo đoạn dặn có mặt, đúng thứ tự, và tiền
  đề «khoá lạ thì bộ đọc từ chối».
- **Ngoại lệ của luật chiều rộng (b).** Vòng sửa kit `khuon-luat-dot-khop-goi` là một trong năm vòng của bước 2 sau Mốc
  E; chủ kho xác nhận ngoại lệ trong câu duyệt Cổng Phạm vi (luật đợt mục 6).
- Đường đảo: hoàn commit sửa khuôn.
- Known limits — chọn ở Cổng Bằng chứng 2026-12-11:
  - Ngoài-3: phép đo chỉ thấy bản luật có nhắc lệnh xếp thứ tự ở đoạn kho chưa có bản uỷ quyền, chưa kiểm câu ấy nói đúng là chặn.
  - Ngoài-4: phép đo so bảng lối gộp với mã theo hai nhãn «chạy»/«chặn»; ô mang nhãn khác hai nhãn ấy thì phép đo không bắt.
