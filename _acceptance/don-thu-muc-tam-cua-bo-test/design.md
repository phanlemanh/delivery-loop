# Thiết kế: mọi lượt kiểm tự dọn thư mục tạm

## Bài toán

Ca kiểm gọi `mkdtemp` ở hơn 280 tệp, phần lớn không xoá. Kịch bản được đo và `mktemp` của bash cũng để lại rác. Đo trước khi
sửa, mỗi tệp chạy với `TMPDIR` riêng, tất cả xanh: `gop-theo-loi` để lại 54 thư mục (21 MB), `nhieu-may-phu` 78,
`lop-nhin-thay` 262 (53 MB).

## Cách làm

- Một mô-đun `tests/thu-muc-tam.mjs`. Nạp nó là tạo gốc riêng `<thư mục tạm>/kit-tam/run-XXXXXX`, trỏ `TMPDIR` vào đó và
  xoá gốc khi tiến trình thoát. Mọi `mkdtemp` của ca, của tiến trình con và của git rơi vào gốc mà không phải sửa từng ca.
- Tệp ca nạp mô-đun ở dòng import đầu tiên bằng `await import(…)`, và chỉ bỏ qua lỗi «không có tệp». Nhiều ca tiêm lỗi chép riêng
  tệp ca sang cây khác, không kèm mô-đun: bản chép ấy vẫn chạy, và `TMPDIR` nó thừa hưởng đã là gốc của lượt gọi nó. Lỗi khác
  (đĩa đầy) vẫn làm ca đỏ.
- Import tĩnh chạy trước mọi `await import` của tệp ca. Vì thế thư viện dùng chung tạo thư mục ngay lúc được nạp phải tự mang
  dòng nạp; TMT-1 đòi điều đó.
- Bốn bộ chạy bash gọi `bc_tam_mo` trong `tests/bo-chay.sh`; phần dọn nằm ở trap EXIT.
- `mktemp` của macOS bỏ qua `TMPDIR` khi không có khuôn tên, nên `tests/bin-tam/mktemp` đứng đầu `PATH` và thêm khuôn.
- Chrome trên macOS cũng bỏ qua `TMPDIR`; nó đọc `MAC_CHROMIUM_TMPDIR`, nên mô-đun đặt cả biến ấy. Lượt trọn bộ đầu tiên trên
  macOS (22/12) lộ ra điều này: `xem-trang-lo-trinh` để lại bốn mục mỗi lượt ở thư mục tạm thật. Linux không thấy được.
- Lượt bị giết không kịp dọn. Gốc ghi số tiến trình chủ ở `.chu`; lượt nào đóng sau thì xoá gốc có chủ đã chết. Gốc không có
  `.chu` chỉ bị xoá sau một giờ; ghi `.chu` hỏng (đĩa đầy) thì lượt dừng ngay. Lượt đóng cuối cùng gỡ luôn `kit-tam` khi rỗng,
  và lượt đang mở gặp cảnh ấy thì dựng lại.
- Gốc của các lượt nằm phẳng cạnh nhau, không lồng theo tầng gọi, vì đường dẫn socket trên macOS tối đa 104 ký tự.

## Lối đã bỏ

- Thêm `rmSync` vào từng tệp ca: ca ném lỗi giữa chừng vẫn để lại rác, và tệp mới lại quên.
- Chỉ dọn ở bộ chạy: người và lượt chấm thường chạy thẳng `node tests/scripts/<ca>.test.mjs`, không qua bộ chạy.
- `node --import` toàn cục: mỗi khoá executor trong cấu hình phải đổi lệnh, và chạy thẳng một tệp vẫn không được dọn.

- Nạp bằng `import` tĩnh và đòi ca nào chép tệp ca thì chép kèm mô-đun: lượt CI đầu tiên (22/12) đỏ ở chín tệp ca vì lối này, và
  mỗi ca tiêm lỗi mới lại phải nhớ luật ấy.

## Giới hạn

- Lượt bị giết để lại gốc của nó tới khi một lượt khác kết thúc trên cùng máy.
- Số tiến trình bị hệ điều hành dùng lại thì gốc chết được dọn chậm hơn, không bao giờ xoá nhầm gốc đang dùng.
- Rác đã có trong thư mục tạm của máy không thuộc vòng này.
