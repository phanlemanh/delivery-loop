# Vá gói điều phối sau đợt nen (DP9) — thiết kế

Hồ sơ: `_acceptance/va-dieu-phoi-sau-dot-nen/` · hàng `DP9` của `docs/plans/lo-trinh-kit.json` · đợt `moc-b-2911`, dãy D2.
Phạm vi đã chốt ở `docs/plans/pham-vi-moc-b-2911.md` (khối `PHAM-VI-MA`): tám mã `#4-1`, `#4-2`, `#4-3`, `#4-4`, `#4-6`,
`#4-16`, `#9`, `#53`. Mỗi mã đã đo lại trên `main` `c3db0a5c` và còn đúng.

## Vì sao

Đợt `nen` của Inventory (gói 2.38.0): mười lần giám sát phải phán trong 2 giờ 45 phút đầu, sáu lần cùng gốc mục 1 và 5
của issue #4; tin gửi giám sát rơi nhầm phiên ít nhất chín lần. #53 báo động oan hai lần 28/11. #9 đưa tin HỎI chặn vào
phiên dãy G. Người chịu: phiên giám sát, qua đó là chủ kho. Neo: `onehub-inventory/_acceptance/so-do-moi-vong/`, quyết định
`d-20261111T021131Z-23`.

## Tám chỗ sửa

| Mã | Chỗ | Cách sửa |
|---|---|---|
| `#4-2` | `tin-dua.mjs` `cacMinh` | Khi «mình» là `G` và hook mang `session_id`, so với mã CLI của giám sát trong `vai.json` (`phien_cli`, bộ ghi vai chỉ ghi khi lệnh chạy trong app). Khác → bỏ vai G: không đưa tin «→ G», không ghi «đã đưa», không ghi `da-den`. Vai không có `phien_cli` (ngoài app, đợt dựng tay) hay hook không mang `session_id` → hành vi cũ — giới hạn đã khai: các ca đã ký của gói dùng nhãn tuỳ ý làm `phien`, nên `phien` không được coi là mã CLI. Đường tắt «không có gì mới» của hook nhịp và hook chờ người khoá theo cwd VÀ mã phiên (băm FNV tại chỗ — không nạp `node:crypto` trên đường nóng, ca GT-07 (h) đo độ trễ), để phiên khác đi trước không làm giám sát thật bỏ lỡ tin vừa tới. Hook dừng (`hook-tin.mjs`) đối chiếu cùng cách. |
| `#53` | `tiep-tuc.mjs` `xetDay` | Đơn `xin/<dãy>-<loại>.json` không còn tính là «còn chờ» khi lệnh chờ khoá của chính đơn ấy đang chạy trên máy: một tiến trình có dòng lệnh chứa đường `khoa/<tài nguyên>/chu.json` của đợt VÀ `.phien=="<dãy>"`. Đọc bằng `ps -A -o args=` (POSIX). `ps` lỗi → coi như không có lệnh sống (hành vi cũ). Lệnh chờ không đổi một byte — ca KN-5 của hồ sơ `lenh-cho-khoa-nhay-duong-dan` ghim nó. |
| `#4-4` | `tiep-tuc.mjs` `xetDay` | Dãy đã ghi danh (worktree là thư mục), không phiên sống, có hàng kế, và hợp đồng của hàng kế trong worktree ở `draft` (Cổng Phạm vi) hay `verified` (Cổng Bằng chứng) → `cho-nguoi` kèm `ly_do`, không `mo-chip`. |
| `#9` | `goi-dot.mjs` `docGoi` | Gói có `day[].id === 'G'` → `mo` thoát 1, lỗi nêu «mã G trùng đích giám sát của tin», không tạo thư mục đợt. Bộ đọc `hang-viec.json` của đợt đang chạy KHÔNG từ chối (đường đọc-cũ: đợt mở bằng bản gói cũ vẫn đọc được). |
| `#4-3` | `goi-dot.mjs` `apNguonHang`, `nguon-hang.mjs` `docHangLoTrinh` | Bộ đọc lộ trình trả thêm `dung_tren` của hàng; `apNguonHang` nối vào `sau` của hàng thi công những mã `dung_tren` có mặt trong đợt (cùng tệp lộ trình). Mã ngoài đợt bỏ (hàng ấy không do đợt giao). `sau` khai tay giữ nguyên, hợp không trùng. |
| `#4-1` | `hang.mjs` `ghiDanhWorktree`, `commands/open.md` | Ghi danh xong (kể cả khi đã ghi danh), chép `_acceptance/<slug>/opportunity.md` của mỗi hàng thuộc dãy từ gốc kho vào worktree khi worktree chưa có và ô ở gốc mang `stage: decided` + `decision: build`. Không đè ô đã có. Lời ghi danh in một dòng nêu các ô đã chép. `open.md` bước 4 nói ô đã quyết tới worktree qua `ghi-danh` và vẫn lên nhánh chính bằng PR riêng. |
| `#4-6` (CỘNG) | `gop.mjs`, `dieu-phoi.mjs` | `gop <số PR> --ngoai-hang --phien <mã giám sát>`: chỉ giám sát của đợt; đợt cho tự gộp (`tu_merge`); giữ khoá `merge` bằng `mkdir` như lối theo quyền; bỏ bước xét hồ sơ; còn lại đúng `xetGop` (CI xanh trên đầu nhánh, nhánh chứa đỉnh nhánh chính hay không trùng tệp); PR chạm vùng cấm (`tepChamVungCam`) → chặn, bấm gộp là của người; ghi sự kiện `gop` mang `ngoai_hang: true`; nhả khoá trong `finally` (cả khi `gh pr merge` lỗi). |
| `#4-16` (CỘNG) | `ghi.mjs`, `dieu-phoi.mjs` | `rut <loại>` từ worktree của dãy: xoá `xin/<dãy>-<loại>.json` khi khoá chưa cấp cho dãy, ghi sự kiện `rut`. Không có đơn → «không có đơn — không làm gì», thoát 0. Khoá đã cấp cho dãy → thoát 1, bảo dùng `nha`. Loại lạ → thoát 1. |

## Lựa chọn và căn cứ

- **#53 đọc bảng tiến trình, không đổi lệnh chờ.** Lối «lệnh chờ chạm tệp nhịp mỗi vòng» chết: KN-5 ghim lệnh chờ từng
  byte, đổi nó là đổi lời một tiêu chí đã ký của hồ sơ khác. Giới hạn: lệnh chờ chạy ở máy khác (dãy chấm từ xa) không
  thấy được — rơi về hành vi cũ, không tệ hơn hôm nay.
- **#4-4 suy từ trạng thái hồ sơ.** Đề xuất của issue là «mọi lần kết lượt ở một cổng ghi dấu `cho-nguoi`» — cần một
  hook mới biết phiên đang dừng ở cổng nào; trạng thái hợp đồng đã là nguồn sự thật duy nhất của vòng (feature-loop,
  bảng trạng thái) nên đọc nó rẻ và đúng tầng. Giới hạn đã khai: Gate 1.5 (T3, `approved` chờ duyệt kế hoạch) và lối ra
  sau trần lượt (`implemented`) không phân biệt được với «đang làm mà phiên chết» chỉ từ trạng thái — vẫn `mo-chip`
  như cũ. Ngưỡng mở lại: một lần giám sát mở chip trùng ở hai trạng thái ấy.
- **#9 từ chối ở `mo`, không đổi đích giám sát.** Đổi đích sang `GS` là đổi giao thức tin của mọi kho; từ chối dãy `G`
  lúc mở là một dòng, đúng đề xuất 1 của issue.
- **#4-1 chép ở `ghi-danh`.** `tin-giao.mjs` đã đọc ô ở gốc kho khi worktree chưa có; khối S0 của feature-loop thì
  chưa (vùng ngoài ranh giới của hàng). Chép ô vào worktree ở `ghi-danh` sửa đúng chỗ thợ đọc mà không chạm
  feature-loop. Ô chép là tệp chưa theo dõi; khi PR ô của giám sát đã gộp, nội dung trùng nên gộp không xung đột.
- **#4-6 dùng CI làm lưới, không thêm danh sách tệp được phép.** PR ngoài hàng vẫn qua `pre-merge-check.sh` trong CI —
  nó đã chặn PR chạm đường cần hồ sơ mà không có hồ sơ. Lệnh không đọc `ngoai_hang_merge` (khoá giữ nguyên trong khuôn;
  ghi giới hạn ở hợp đồng).

## Cân trên mọi kho (luật 26/09)

Kho không có sự cố: được — hook tin không còn đưa nhầm khi có phiên thứ hai ở gốc kho; tiep-tuc bớt báo động oan. Mất —
một lần `ps` mỗi dãy có đơn chờ khi `tiep-tuc`/`chan-doan` chạy (mili giây). Hành vi cũ có ai dựa: gói có dãy `G` sẽ
không mở được nữa — chưa kho nào đang chạy đợt có dãy G (đợt `dau-khach-nhap` đã đóng); đợt đang chạy vẫn đọc được.
Kho không có đợt: mọi hook im từng byte như cũ.

## Đặc tả UX

Bỏ — vòng không chạm mặt người nhìn (dòng sổ `descope` «bỏ đặc-tả-UX — …»).
