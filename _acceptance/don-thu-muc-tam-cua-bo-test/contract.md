---
schema_version: 1
feature: Mọi lượt kiểm của kho kit tự dọn thư mục tạm nó tạo, kể cả khi ca đỏ hay bị giết giữa chừng
slug: don-thu-muc-tam-cua-bo-test
owner: phanlemanh@gmail.com
risk_tier: T2      # chỉ tests/** và khoá executor trong _acceptance/config.yaml — không tệp nào khớp t3_paths
surfaces: [ci]
design_doc: _acceptance/don-thu-muc-tam-cua-bo-test/design.md
status: implemented
approved_by:
approved_at:
veto_state: mo
veto_opened_at: 2026-12-22T10:01:23Z
---

# Acceptance Contract: don-thu-muc-tam-cua-bo-test

## Context

Bộ kiểm của kit tạo thư mục bằng `mkdtemp` ở thư mục tạm của máy và phần lớn không xoá. Đo 22/12 trên Mac Studio: khoảng
128 nghìn mục, chừng 37 nghìn mục chưa đầy một ngày tuổi; dọn tay xong đĩa lại đầy, và đĩa dưới 20 GB trống thì máy ấy
không nhận lượt chấm. Người hưởng: chủ kho (không phải dọn đĩa) và các phiên chấm trên máy ấy.

Source input: chủ kho đặt việc dọn đĩa Mac Studio ngày 22/12 · tiền lệ `tests/support/temp-root.ts` ở kho onehub-inventory.

## Criteria

- AC-1: Given mọi tệp ca dưới `tests/` và mọi kịch bản chạy thẳng tự tạo thư mục tạm, When quét dòng import đầu tiên, Then
  tệp nào cũng nạp `thu-muc-tam.mjs` ở đó, trừ tệp trong danh sách miễn có tên; tệp được miễn chạy thật và không để lại gì.
  Chiều đỏ: gỡ dòng nạp, hay đặt nó sau một import khác, thì phép quét nêu đúng tên tệp.
- AC-2: Given thư mục tạm rỗng, When chạy một lượt Node xanh · ném lỗi · `process.exit(1)` · `node:test` đỏ · gọi `mktemp` của
  bash · có tiến trình con bị giết, và chạy tệp ca thật `gop-theo-loi` qua `node --test`, Then mã thoát giữ nguyên, mọi thứ lượt
  tạo nằm trong thư mục tạm của lượt, và thư mục ấy lại rỗng. Chiều đỏ: bản sao gỡ phần dọn thì cả sáu lượt còn rác; trên macOS,
  gỡ `bin-tam` khỏi `PATH` thì ca `mktemp` nêu đường dẫn nằm ngoài gốc.
- AC-3: Given bốn bộ chạy bash, When một lượt dùng `bc_tam_mo` kết thúc xanh hay đỏ, Then thư mục tạm rỗng; cả bốn bộ đều gọi hàm
  ấy, và bộ nào đặt trap EXIT riêng thì trap ấy vẫn gọi phần dọn. Chiều đỏ: bản sao gỡ trap thì còn rác; gỡ lời gọi hay thêm một
  trap đè ở từng bộ thì phép kiểm nêu đúng lỗi.
- AC-4: Given một lượt bị SIGKILL và một lượt khác đang chạy, When một lượt thứ ba kết thúc, Then gốc của lượt bị giết mất và
  gốc của lượt đang chạy còn; gốc không ghi chủ chỉ mất khi đã quá một giờ; mười hai lượt mở và đóng cùng lúc không lượt nào lỗi.
  Chiều đỏ: gỡ phần quét thì gốc chết còn đó; bỏ phép hỏi tiến trình thì gốc đang dùng bị xoá; bỏ hạn một giờ thì gốc mới bị xoá.

## Coverage

- Trục A — cách lượt kết thúc: xanh | ca đỏ | ném lỗi | `process.exit` | bị giết. Trục B — cửa chạy: `node <tệp>` | `node --test` |
  bộ chạy bash. Trục C — bên tạo: `mkdtemp` của Node | `mktemp` của bash | tiến trình con.
- Bỏ quét hình thái đầy đủ: ba trục trên kê tay, một mô-đun.

## Đường đo

- Chạy trọn bộ kiểm trên macOS khi khoá chấm rảnh, chụp cả `TMPDIR` lẫn thư mục tạm mặc định của máy trước và sau. Số mục mới do bộ
  kiểm tạo phải là 0. Mục mới của phiên khác được loại theo nội dung và giờ tạo, và nêu tên trong mô tả PR.

## Out of scope

- Xoá rác đã có trong thư mục tạm của máy.
- Bản sao tệp ca nằm ngoài cây: ca nào chép tệp ca đi chạy nơi khác thì chép kèm `thu-muc-tam.mjs` và `bin-tam`.
- Bộ kiểm của `migration/`: không nằm trong `make test`.
- Rác do chính kịch bản của gói để lại khi chạy ngoài bộ kiểm (`may-phu.mjs`, lệnh chấm dùng `mktemp` không khuôn).

## Notes

- Lượt bị giết để lại gốc của nó tới khi một lượt khác kết thúc trên cùng máy.
- Số tiến trình bị hệ điều hành dùng lại chỉ làm việc dọn gốc chết chậm đi.
