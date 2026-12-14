# Hạt giống — đo chỗ tốn của một làn (từng lệnh, đường cong tải) và ba khe còn lại của máy chấm phụ

Gốc: `_acceptance/soat-may-phu-luc-mo-dot/` — hồ sơ gần nhất của kit về máy chấm phụ (NM12, gói 3.8.0). Ca thật nằm ở
kho tiêu thụ `onehub-inventory`, đợt studio 11–14/12/2026: sổ sự kiện của đợt và một buổi đo trên máy chấm phụ ngày
14/12 (12 nhân, 16 GB). Chủ kho chọn «Theo khuyến nghị» ngày 14/12 cho việc ghi tệp này.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô: mở vòng khi chủ kho gọi tên. Mã đọc ở nhánh chính, commit `62dc825b1` (gói điều phối 3.8.0).
**Chưa mục nào được tái hiện bằng một lượt chạy ở kho kit.**

Đã có sổ hay đã chữa, không ghi lại ở đây: máy phụ nhìn nhánh chính cũ (mục Ngoài-7 của
`2026-12-09-hat-giong-may-cham-phu-khi-hong-va-khi-ap-ket-qua.md`) · hai máy khác bản gói (hồ sơ
`soat-may-phu-luc-mo-dot` soát lúc mở đợt).

## A. Kit ghi thời gian cả làn, không ghi từng lệnh và không ghi đường cong tải

**Người dùng gặp gì.** Một làn chấm ở kho tiêu thụ dài khoảng 27 phút. Người giữ kho tin rằng máy chấm phụ «thiếu sức»
và định đổi công cụ. Không sổ nào của kit nói lệnh nào ăn thời gian, hay máy bận thật bao nhiêu phần của làn.

**Đọc mã.** Làn ghim lại ghi một số `wall_s` cho cả làn (`plugins/feature-loop/scripts/repin-lane.mjs` dòng 775, 892).
Sổ đo của điều phối ghi nhu cầu bộ nhớ của cả lượt và ba chặng của khe phụ: đẩy, chạy, kéo về
(`plugins/dispatch/scripts/do-lan.mjs` dòng 115, 149). `plugins/feature-loop/scripts/tai-may.mjs` đọc tải máy một lần,
cho dấu lượt đỏ. Không chỗ nào ghi giây của từng lệnh, hay tải máy theo thời gian trong lúc lệnh chạy.

**Buổi đo 14/12 thấy gì** (một commit, máy rảnh, sổ sự kiện không có lượt nào của khe phụ chồng vào):

| Phép đo | Số | Điều nó loại hay chỉ ra |
|---|---|---|
| Bấm giờ 12 chân của lệnh kiểm chung | bộ bài đơn vị 132 s · lint 21 s · kiểm kiểu 3 s · còn lại 9 s | Đổi công cụ lint và kiểm kiểu sang bản biên dịch tiết kiệm nhiều nhất 24 s. Loại, không cần thử. |
| Bốn bộ bài trình duyệt chạy chồng, rồi lệnh kiểm chung | 95 phút, không bộ nào xong, 23–37 bài đỏ mỗi bộ; chạy nối đuôi là 105 phút, xanh | Chạy chồng việc nặng trên một máy không thêm sản lượng. Loại. |
| Bộ bài đơn vị dùng lại tiến trình | 128 s so với 123 s, thêm 22 bài đỏ | Lời gợi ý của chính công cụ không đúng với kho này. Loại. |
| Đường cong tải của một bộ bài trình duyệt chạy một mình (26,4 phút, mẫu mỗi 5 s) | phút 0–16: tải 9–15 · phút 18–26: tải 2–3,6 | **Một phần ba đồng hồ, máy 12 nhân ngồi chờ một tệp bài chạy nối đuôi 577 s.** Đây là chỗ tốn thật. |
| Chia đôi bộ bài theo số bài cho hai máy | 7,8 phút và 21,9 phút | Chỉ rút 17 %, vì phần nặng là cái đuôi ấy. Loại cách chia theo số bài. |
| Cắt tệp bài nối đuôi ấy ra bốn tệp theo nhóm màn (bản vá thử, cùng commit, cùng 6 tiến trình, một lượt) | 20,4 phút so với 26,4 phút, cùng 2320 bài đạt và 0 bài đỏ · tải 13–17 suốt lượt · phần đồng hồ mà các tiến trình có bài để chạy: 89 % so với 61 % | Rút 23 % đồng hồ mà không đổi máy, không đổi công cụ. Cái giá: máy bận hơn nên tổng giây của các bài tăng 12 %. Đường cong tải chỉ đúng chỗ. |

Ba hướng tối ưu nghe hợp lý bị loại bằng số trước khi sửa dòng mã nào, và chỗ tốn thật hiện ra từ một đường cong tải.
Buổi đo làm bằng hai kịch bản viết tay và khoảng bốn giờ máy.

**Hướng nghĩ (chưa phải quyết).** (a) Dòng sổ của làn mang thêm, cho từng lệnh: giây và đỉnh bộ nhớ. (b) Trong lúc
một lệnh dài chạy, lấy mẫu tải máy thưa (ví dụ mỗi 30 s) và ghi ba con số: phần thời gian tải dưới một phần tư số nhân,
tải trung vị, tải đỉnh. (c) Thẻ hay báo cáo đợt nêu một dòng khi một lệnh có «đuôi rảnh» dài. Không thêm thước mới cho
hàng đợi; chỉ thêm cột vào dòng sổ đã có.

## B. Ba khe còn lại của máy chấm phụ

Cả ba có ca ở sổ sự kiện của đợt studio. Trong ba ngày (11–14/12), sổ ghi 34 lượt khe phụ xong và 5 lượt `may-phu-hong`.

| Khe | Người dùng gặp gì | Đọc mã ở nhánh chính | Ca |
|---|---|---|---|
| B1 | Lệnh có một đường tuyệt đối ngoài worktree (ví dụ thư mục tạm cho tệp ra) bị từ chối; lượt chuyển về máy chính và chờ khoá chính. | `plugins/dispatch/scripts/may-phu.mjs` dòng 78–79: `dichLenh` chỉ dịch đường trong worktree và trong gói, từ chối mọi đường tuyệt đối khác. Lời từ chối không nói cách viết lại lệnh. | 14/12, một lượt `may-phu-hong`. |
| B2 | Lượt có làn DB chạy trên máy chính vào trang đăng nhập thay vì dữ liệu của làn, đỏ giả. Trên máy phụ thì xanh, chỉ vì máy phụ không có tệp môi trường riêng. | `plugins/dispatch/scripts/dung-cay.mjs` dòng 185: `envLan` đặt `DB_LANE` và `DB_PORT`, không chạm `DATABASE_URL` có sẵn trong môi trường của máy. | 13/12, 140 phút đỏ giả. |
| B3 | Dãy muốn một lượt chỉ chạy ở máy phụ (máy chính đang giữ khoá chấm cho dãy khác). Khi khe phụ bận, lịch cấp khe của máy chính; dãy phải nhả ngay. | `plugins/dispatch/scripts/lich.mjs` dòng 23: đơn chỉ có cờ `khong_phu` (đừng dùng máy phụ), không có cờ ngược lại. | 14/12, một lượt cấp rồi nhả. |

**Hướng nghĩ (chưa phải quyết).** B1: nhận một thư mục ra đã khai của máy phụ và dịch đường tạm về đó, hoặc giữ từ chối
nhưng câu báo nêu cách viết lại. B2: `lan_db` nhận khoá `env` do kho khai, hoặc lượt có làn DB bỏ `DATABASE_URL` thừa
hưởng. B3: cờ «chỉ máy phụ» trên đơn xin; đơn mang cờ ấy đứng chờ khe phụ.

## C. Khoá vào máy phụ chưa thu hẹp được

Khe phụ chạy `ssh <bí danh> zsh -lc '<kịch bản>'` (`may-phu.mjs` dòng 145), nên khoá của máy chính phải là khoá đầy
quyền trên máy phụ. Cụm máy của một kho khác trong cùng tổ chức dùng khoá hẹp (`restrict,command=`) cho từng việc.
Chủ kho 14/12: gửi yêu cầu cho kit, đổi khoá khi kit có cổng.

**Hướng nghĩ (chưa phải quyết).** Kit giao một lệnh cổng cho `command=` trong `authorized_keys` của máy phụ: chỉ nhận
`git-receive-pack` và `git-upload-pack` vào đúng kho đã khai, và đúng kịch bản của khe phụ. Chủ kho cũng đã quyết
(14/12) rằng gói dùng chung cho các cụm máy là mở rộng `may_phu`, không dựng gói mới.

## Ngưỡng mở lại

- A: một kho tiêu thụ thứ hai cần một buổi đo tay để biết làn của nó tốn ở đâu; hoặc ở kho đã đo, sửa cái đuôi nối tiếp
  cho đồng hồ của bộ bài trình duyệt giảm từ một phần tư trở lên (đo lại bằng chính hai kịch bản ấy).
- B: thêm một lượt `may-phu-hong` hay một lượt đỏ giả thuộc đúng một trong ba khe, ở bất kỳ đợt nào.
- C: chủ kho gọi tên, hoặc một máy phụ thứ hai vào cụm.

## Giá nếu để nguyên

A: mỗi kho tự đoán chỗ tốn; ở kho đã đo, lời đoán («máy thiếu sức») sai và cái đuôi một phần ba đồng hồ nằm đó không ai
thấy. B: mỗi khe là một lượt chuyển về máy chính hay một lượt đỏ giả, trên đường găng của đợt. C: mọi phiên trên máy
chính có toàn quyền trên máy phụ.

## Giới hạn của số đo

Một kho, một máy (12 nhân, 16 GB), một buổi, một commit. Mỗi phép đo chạy một lần. Nguyên nhân của cái đuôi đọc từ nhật
ký và đường cong tải. Lượt xác nhận là một bản vá thử chạy một lần, chưa phải bản sửa của kho ấy: nó rút 23 %, dưới
ngưỡng một phần tư của mục A, và nhóm bài nhạy thời gian chưa được chạy lặp để loại chập chờn.
