---
schema_version: 1
feature: Mọi lượt kiểm của kho kit tự dọn thư mục tạm nó tạo, kể cả khi ca đỏ hay bị giết giữa chừng
slug: don-thu-muc-tam-cua-bo-test
owner: phanlemanh@gmail.com
risk_tier: T2      # chỉ tests/** và khoá executor trong _acceptance/config.yaml — không tệp nào khớp t3_paths
surfaces: [ci]
status: draft
approved_by:
approved_at:
---

# Acceptance Contract: don-thu-muc-tam-cua-bo-test

## Context

Bộ kiểm của kit tạo thư mục bằng `mkdtemp` ở thư mục tạm của máy và phần lớn không xoá. Đo 22/12 trên Mac Studio: khoảng
128 nghìn mục, chừng 37 nghìn mục chưa đầy một ngày tuổi; dọn tay xong đĩa lại đầy, và đĩa dưới 20 GB trống thì máy ấy
không nhận lượt chấm. Người hưởng: chủ kho (không phải dọn đĩa) và các phiên chấm trên máy ấy.

Source input: chủ kho đặt việc dọn đĩa Mac Studio ngày 22/12 · tiền lệ `tests/support/temp-root.ts` ở kho onehub-inventory.

## Criteria

- AC-1: Given mọi tệp ca dưới `tests/` và mọi kịch bản chạy thẳng tự tạo thư mục tạm, When quét dòng import đầu tiên, Then
  tệp nào cũng nạp `thu-muc-tam.mjs` ở đó. Chiều đỏ: gỡ dòng nạp, hay đặt nó sau một import khác, thì phép quét nêu đúng tên tệp.
- AC-2: Given thư mục tạm rỗng, When chạy một lượt Node xanh · ném lỗi · `process.exit(1)` · `node:test` đỏ · gọi `mktemp` của
  bash · có tiến trình con bị giết, và chạy tệp ca thật `gop-theo-loi`, Then mã thoát giữ nguyên và thư mục tạm lại rỗng.
  Chiều đỏ: bản sao gỡ phần dọn thì cả sáu lượt còn rác.
- AC-3: Given bốn bộ chạy bash, When một lượt dùng `bc_tam_mo` kết thúc xanh hay đỏ, Then thư mục tạm rỗng; bộ nào đặt trap
  EXIT riêng thì trap ấy vẫn gọi phần dọn. Chiều đỏ: bản sao gỡ trap thì còn rác.
- AC-4: Given một lượt bị SIGKILL và một lượt khác đang chạy, When một lượt thứ ba kết thúc, Then gốc của lượt bị giết mất và
  gốc của lượt đang chạy còn. Chiều đỏ: gỡ phần quét thì gốc chết còn đó; bỏ phép hỏi tiến trình thì gốc đang dùng bị xoá.

## Coverage

- Trục A — cách lượt kết thúc: xanh | ca đỏ | ném lỗi | `process.exit` | bị giết. Trục B — cửa chạy: `node <tệp>` | `node --test` |
  bộ chạy bash | bản sao tệp ca nằm ngoài cây. Trục C — bên tạo: `mkdtemp` của Node | `mktemp` của bash | tiến trình con.
- Bỏ quét hình thái đầy đủ: ba trục trên kê tay, một mô-đun.

## Đường đo

- Chạy trọn bộ kiểm trên macOS rồi so danh sách thư mục tạm trước và sau: số mục mới do bộ kiểm tạo phải là 0.

## Out of scope

- Xoá rác đã có trong thư mục tạm của máy.
- Bộ kiểm của `migration/`: không nằm trong `make test`.
- Rác do chính kịch bản của gói để lại khi chạy ngoài bộ kiểm (`may-phu.mjs`, lệnh chấm dùng `mktemp` không khuôn).

## Notes

- Lượt bị giết để lại gốc của nó tới khi một lượt khác kết thúc trên cùng máy.
- Số tiến trình bị hệ điều hành dùng lại chỉ làm việc dọn gốc chết chậm đi.
