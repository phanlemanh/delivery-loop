# Soát máy chấm phụ lúc mở đợt và lúc nối lại — thiết kế

Hồ sơ: `_acceptance/soat-may-phu-luc-mo-dot/` · hàng NM12 của `docs/plans/lo-trinh-kit.json` · issue 130 của kho kit.

## Vấn đề

Đợt khai `may_phu` thì bộ phát lịch gửi lượt ghim lại và đường nền sang máy phụ qua SSH. Hình dạng của khoá đã được soát lúc
đọc cấu hình (`hinh-dang.mjs`): `ten`, `ssh`, `kho` là chuỗi, `ssh` không phải một cờ, `kho` là đường tuyệt đối. Nhưng các
điều máy phụ thật sự cần thì chưa ai soát trước lượt nặng đầu tiên: kho có ở đường đã khai không, đó có phải bản clone git
không, `zsh -l` có `node` không, và có cùng bản gói Điều phối với máy chính không (lượt chạy `dung-cay.mjs` của gói ở máy phụ).

Hôm nay các lỗi ấy chỉ lộ ở dòng `cd <kho> || hong …` hay `[ -e <gói> ] || hong …` trong kịch bản của `may-phu.mjs`, tức là
khi lượt ghim lại đầu tiên đã đẩy commit sang máy phụ. Lượt ấy không mất (máy phụ bị đánh dấu chết rồi lượt chạy ở máy chính),
nhưng người mở đợt không biết máy phụ hỏng cho tới khi đọc sự kiện `may-phu-hong`. Ca gốc: một kho tiêu thụ khai đường dẫn
kho của máy CHÍNH cho máy phụ, bắt được nhờ đọc mã trước khi bật khoá.

## Cách làm

**Một lệnh SSH ngắn, cùng chỗ với lượt thật.** `may-phu.mjs` có thêm `kichBanSoat(may)` và `soatMayPhu(cfg, {tranMs})`.
Kịch bản soát dùng đúng các mảnh mà lượt thật dùng: `nhayCung(may.kho)` cho đường kho, `duongDungCay()` cho đường gói trên
máy phụ, cờ `SSH_CO` và `zsh -lc` của `ioThat.ssh`. Mỗi điều soát in một dòng `soat-may-phu:<mục>:co|thieu`; bộ đọc trong
cùng tệp tách các dòng ấy. Bốn mục: `kho` (vào được thư mục), `git` (thư mục là bản clone, chỉ soát khi vào được), `node`
(`command -v node` trong `zsh -l`), `ban-goi` (tệp `dung-cay.mjs` của đúng bản gói có trên máy phụ).

**Một dòng cờ vàng, không chặn.** Kết quả có điều thiếu thì gộp thành MỘT câu: «máy phụ «<tên>» chưa dùng được: <điều
thiếu>; <điều thiếu> — đợt vẫn mở; lượt ghim lại và đường nền chạy ở máy chính khi máy phụ hỏng». Câu ấy lên hai chỗ:

- thẻ khởi tạo (`the khoi-tao`): một phần tử `{ may_phu, thieu, ly_do }` thêm vào `canh_bao`. `hoi` không đổi — đây không
  phải câu hỏi;
- chẩn đoán (`chan-doan`): mục `may-phu` mang `vang` và đúng câu ấy. Máy phụ đủ điều kiện thì mục mang `du`.

Chẩn đoán chạy ở bước 1 và 7 của `/dispatch:open` và ở bước 5 của `/dispatch:resume` (cả dạng `--nhe` mỗi lần thức); thẻ khởi tạo chạy ở bước 3 của
`/dispatch:open`. Vì thế mở đợt thấy câu trên thẻ, nối lại thấy câu trong chẩn đoán. Hai tệp lệnh được sửa một câu mỗi tệp
để phiên giám sát nói nguyên văn câu ấy cho chủ kho, như một dòng thông tin. Dạng `--nhe` của lệnh nối lại (mỗi lần thức
30′) KHÔNG nói lại câu: máy phụ hỏng suốt đợt thì chủ kho nghe một lần lúc mở và một lần mỗi lần nối lại đầy đủ, không mỗi
nửa giờ. Giá đã cân: dạng `--nhe` vẫn chạy chẩn đoán nên mỗi lần thức tốn một lệnh SSH (thường dưới 1 giây; máy phụ không
tới thì tới 10 giây theo `ConnectTimeout`); chẩn đoán không biết mình đang ở dạng nào và vòng không thêm cờ.

**Không bao giờ `thieu`.** Mục `thieu` của chẩn đoán làm `/dispatch:open` đi tiếp «từ mục đầu tiên còn thieu» và làm
`/dispatch:resume` không báo xong. Máy phụ hỏng không phải việc phiên giám sát làm được, và đợt vẫn chạy được ở máy chính.

**Không treo.** Lệnh soát có trần: đúng trần của các lệnh kiểm môi trường trong chẩn đoán (`TRAN_MAC_DINH_MS` của
`moi-truong.mjs`, 30 giây, và `--tran-giay` của chẩn đoán đổi nó như đã đổi cho kiểm môi trường). CLI `the khoi-tao`
không có cờ trần: nó dùng mặc định ấy, và AC-7 đo chính đường CLI. Hết trần thì tiến trình
`ssh` bị giết và câu nói «ssh «<bí danh>» không trả lời trong <n>″». `ssh` thoát 255 (không nối được) thì câu mang dòng lỗi
cuối của `ssh`.

**Kho không khai máy phụ thì không đổi gì.** Không gọi `ssh`, thẻ và chẩn đoán giống bản trước từng byte.

## Đánh đổi đã cân

- *Đánh dấu máy phụ chết khi soát hỏng* (để bộ phát lịch không gửi lượt đầu sang) — không làm. Ô nói «báo, không chặn»; lượt
  đầu đã tự chuyển về máy chính khi máy phụ hỏng, nên cái mất chỉ là một lần đẩy commit. Đổi hành vi lịch là việc riêng.
- *Soát lúc bộ phát lịch nạp `may_phu` lần đầu* (lối thứ ba của issue) — không làm. Bộ phát lịch chạy nền, không có thẻ nào
  để đặt câu; sự kiện `may-phu-hong` đã là đường báo của nó.
- *Chạy `lenh_chuan_bi` khi soát* — không làm: lệnh ấy có tác dụng phụ (cài phụ thuộc, dựng dịch vụ) và lượt thật đã soát nó.
- *Soát `thu_muc_worktree`* — không làm: lượt thật tự `mkdir -p`.

## Đặc tả UX

Bỏ — vòng không có màn hình; hai bề mặt là JSON của thẻ và của chẩn đoán, phiên giám sát đọc thành chữ.
