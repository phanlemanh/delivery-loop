# Người chấm giao diện chờ lệnh máy xong mới ghi vào hồ sơ — thiết kế

Hồ sơ: `_acceptance/anh-ui-cho-lenh-may-xong/` · hạng T2 · ngày 07/12/2026

## Sự cố

onehub-inventory, hồ sơ `so-chu-nha`, lượt chấm 3 (06/12): mọi ca hành vi xanh, nhưng năm tiêu chí chạy bộ trình
duyệt có đăng nhập đỏ. Kho có một lưới (`tests/e2e-db/canh-ho-so.ts`, từ 29/11) chụp `git status` của cả
`_acceptance/` ở globalSetup và globalTeardown; tệp nào đổi giữa lượt thì đỏ. Thủ phạm là bộ chấm của kit: trong
`acceptance-verify.js`, khối ui-check chạy SONG SONG với lệnh máy, và tác tử `cham-ui` lưu `E<id>-stepN.png` và
`E<id>-network.txt` thẳng vào `_acceptance/<slug>/evidence/` trong lúc bộ test còn chạy. Va chạm có tính cấu trúc:
mọi hồ sơ vừa có ui-check vừa có lệnh chạy bộ có đăng nhập đều dính. Hàng 13 phải xin vòng 4 mới qua; hàng 15 (hai
tiêu chí ui-check) sắp tới lượt chấm.

## Lối đã loại (từ phiên giám sát)

Nới lưới của kho tiêu thụ hay miễn mẫu tên tệp của người chấm (làm yếu một phép kiểm) · đi vòng lưới bằng biến môi
trường · xếp tiêu chí có đăng nhập vào `feature_loop.model_evals` (khoá ấy làm làn ghim lại không chạy lại lệnh đó).

## Hai lối còn sống

1. **Xếp hàng:** khối ui chỉ bắt đầu khi lệnh máy cuối cùng xong. Một dòng sửa, bất biến do lịch chạy giữ. Giá:
   đường găng lượt chấm cộng thêm trọn thời gian khối ui. Ở `so-chu-nha`, lệnh `make e2e` đã chiếm 1 179 giây của
   lượt 1 469 giây; khối ui hai tiêu chí cộng thêm vài phút mỗi lượt, mỗi kho, mãi mãi.
2. **Chỗ tạm + chép sau (khuyến nghị, đã dựng):** người chấm lưu vào `.acceptance-runs/<slug>/s4-ui/<nhãn lượt>/` — vùng kit đã
   dùng cho nhật ký lệnh dài và đối chứng, tự bỏ khỏi git, và lưới của kho tiêu thụ gọi tên là chỗ được ghi. Sau
   barrier (mọi lệnh máy xong), một tác tử `cham-lenh` chạy lệnh chép do kit sinh. Giá: một tác tử nhỏ (model của
   vai máy) mỗi lượt có ui-check, đường găng cộng vài chục giây.

Đây là đánh đổi khẩu vị — phút máy trên đường găng ↔ bất biến không dựa lời dặn người chấm — nên là câu hỏi cho chủ
kho ở Cổng Phạm vi (dòng sổ `chi-nguoi`, theo phản biện context sạch). Khuyến nghị giữ lối 2: thước đo của kit tính
phút máy trên đường găng; lệch đề bài tự xưng bằng nhãn trên báo cáo, có ngưỡng mở lại. Đảo sang lối 1 là một dòng.

## Thiết kế

- `UI_TAM = <repoRoot>/.acceptance-runs/<slug>/s4-ui/<NHAN_LUOT>` (nhãn lượt từ `invokedAt`, như `s4-baseline`) —
  mỗi lượt một thư mục, khung lượt cũ không bị chép nhầm.
- Đề bài ui: trước khi lưu chạy nguyên văn lệnh dựng chỗ tạm (kèm `.acceptance-runs/.gitignore`); mọi tệp bằng
  chứng vào `UI_TAM`; cấm ghi hay `mkdir` dưới `_acceptance/`.
- Sau `await parallel([...])` — điểm mà nhánh song song, chuỗi bộ test và nhóm chạy riêng đều đã xong — nếu có kết
  quả ui nhắc `UI_TAM/`, gọi tác tử `chep-anh:ui` (loại `cham-lenh`, model vai máy) chạy:
  `mkdir -p evidence && cp -Rp UI_TAM/. evidence/` rồi với mỗi tệp `cmp -s` và in `__ANH_CHEP <tên>` khi khớp.
- JS đọc dòng dấu, không tin lời khai. Xét TỪNG kết quả ui: chỉ đổi `UI_TAM/` → `evidence/` (mọi trường chuỗi) khi MỌI
  tên nó nhắc đã chép khớp; `neoAnh` cũ đổi tiếp sang đường tương đối `evidence/…` (AC-9 của `cham-khong-tu-dot-luot`).
  Thiếu hay lệch một tệp → kết quả ấy giữ đường chỗ tạm thật, đuôi `outputTail` mang nhãn «khung chưa vào evidence/
  của hồ sơ», báo cáo không khai tệp không có; kết quả khác của cùng lượt vẫn vào `evidence/`.
- Kết quả ui không nhắc chỗ tạm (bản tác tử cũ, ca kiểm cũ) → không gọi tác tử nào. Nếu nó nhắc `evidence/` của hồ sơ
  bằng đường tuyệt đối (người chấm ghi thẳng trái đề bài), đuôi mang nhãn «người chấm ui ghi thẳng vào evidence/ của
  hồ sơ» — giới hạn tự xưng, ngưỡng mở lại ở contract Notes.
- Lệnh chép không qua `CD_GUARD`: mọi đường đều tuyệt đối (ca RS5 ghim đúng ba chỗ gọi `CD_GUARD`).

## Bên ghi khác trong lượt chấm (đã soát)

- Hội đồng (`cham-doc`): không có công cụ ghi — không thể ghi.
- Tác tử tìm lỗi (`review:*`, `cham-lenh`): chạy song song lệnh máy; đề bài chỉ đọc diff, «Khong tu fix», không gọi
  tên tệp nào để ghi. Giới hạn: có Bash nên lời dặn là chốt duy nhất — cùng mức tin như mọi vai khác.
- Đối chứng (`baseline:`): song song, nhưng ghi dưới `.acceptance-runs/<slug>/s4-baseline/` và chạy trong worktree cô
  lập — không chạm `_acceptance/` của cây chính.
- Lệnh dài: nhật ký ở `.acceptance-runs/<slug>/s4-lenh-dai/`.
- Phân loại phạm vi, phản bác, xuất xứ, tổng hợp: chạy SAU barrier (sau lệnh máy cuối); xuất xứ chỉ đọc
  `config.yaml`; tổng hợp trả nội dung, vòng chính ghi báo cáo sau khi Workflow trả về.

## Đường đọc cũ

Hồ sơ, `evals.yaml`, tham số chấm (`s4-args.json`) và báo cáo không đổi dạng. Hồ sơ cũ có khung ở `evidence/` vẫn đọc
như trước; ui-check mang sang giữ khung cũ. Kho tiêu thụ không phải làm gì.

## Đặc tả UX

Bỏ — kit không có mặt giao diện người dùng cho vòng này (dòng `descope` trong sổ).
