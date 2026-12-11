## Trong hợp đồng

- **Bộ phát lịch ghi mục kèm lệnh bấm gộp soạn sẵn cho PR CI đỏ hoặc đang chờ khoá merge — trái AC-6 («lệnh gộp HAY bộ phát lịch»)** — `plugins/dispatch/scripts/phat-lich.mjs:578` · medium · AC: AC-6
  AC-6 của contract ghi: «Given PR chạm vùng cấm mà chưa tới bước được gộp — hồ sơ chưa ký, CI đỏ, khoá merge đang bận … When lệnh gộp hay bộ phát lịch chạy; Then không có tệp gop-*». Ở bộ phát lịch, điều kiện duy nhất là tiến độ `ky` (hợp đồng mang trạng thái đã thông, xem `tienDoCua` dòng 425). Lời gọi `gh pr list --head … --json number,headRefOid` không lấy `statusCheckRollup`, và hàm không xét `khoa/merge`. Vì vậy một PR đã ký, chạm vùng cấm mà CI đỏ (hoặc khoá merge đang do phiên khác giữ) vẫn nhận mục `bam-gop` với `lenh: gh pr merge <n> --merge --match-head-commit <sha>` và tin «bấm gộp là của người». Người được mời bấm gộp một PR CI đỏ bằng một lệnh đã soạn sẵn. Lệnh gộp của giám sát thì không ghi mục trong ca này, vì `chanVungCam` chỉ chạy khi `xetGop` đã cho gộp. Lỗ không được đo: ca `AC-6 chua-toi-buoc-gop` (test dòng 599–626) chỉ gọi `gopL` cho ba hàng chưa ký/CI đỏ/khoá bận, không chạy `nhip` nào. Nên hàng «CI đỏ» xanh dù bộ phát lịch, chạy trên cùng kho thử, sẽ ghi mục. Cách sửa: lấy thêm `statusCheckRollup` (hoặc đi qua bộ xét CI mà `xetGop` dùng) và bỏ qua PR chưa xanh. Nếu phạm vi cố ý không xét CI ở đường này thì phải sửa AC-6 cho khớp, và ca đo phải chạy cả bộ phát lịch.
- **Hình dạng 5 — tuyên quét lớp «chưa tới bước gộp» trên mọi bên viết, nhưng ma trận AC-6 chỉ có điểm-case ở một bên (lệnh gộp theo quyền)** — `tests/dieu-phoi/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh.test.mjs:599` · medium · AC: AC-6
  Hợp đồng AC-6 hứa: «PR chạm vùng cấm mà chưa tới bước được gộp — hồ sơ chưa ký, CI đỏ, khoá merge đang bận … When lệnh gộp HAY bộ phát lịch chạy; Then không có tệp gop-*». Bảng Coverage xếp «chưa ký · CI đỏ · khoá bận» vào trục «Đối chứng không ghi», trục này cắt ngang ba bên viết (theo quyền · ngoài hàng · bộ phát lịch). card-plain AC-6 cũng hứa với người đọc, không kèm điều kiện: «Sẽ KHÔNG sinh mục cho PR chưa ký, CI đỏ, đang chờ khoá gộp». Thế nhưng ma trận `kiemChuaToiBuoc` (dòng 599–626) chỉ chạy `gopL(goi, k, g, QUYEN, T)`, tức một bên viết duy nhất là lệnh gộp theo quyền. Hai hàng «CI đỏ» (`{ rollup: DO }`) và «khoá merge đang do phiên khác giữ» (`chuKhoa: 'P1'`) không lần nào được chạy qua `nhip(...)` của bộ phát lịch, và cũng không chạy qua lối ngoài hàng. Phía bộ phát lịch, `kiemDangLam` chỉ phủ hàng «đang làm». Bộ phát lịch chưa hề có ca nào cho hàng đã ký mà CI đỏ hay khoá đang bận. Tôi đã thử trên cây đang kiểm: dùng đúng `khoThu({ tep: TEP_AC1 })` + `dungDot(k, { chuKhoa: 'P1' })` (hoặc `ghGia({ rollup: DO })`) rồi chạy một `nhip(GOI, …)`. Kết quả cả hai ca đều ra `cho-nguoi/gop-7.json`, nhịp không ném lỗi. Lý do: trong `xetMucBamGop` không có chỗ nào đọc `statusCheckRollup` hay `khoa/merge`. Vậy là phép đo tuyên phủ một lớp (điều kiện × bên viết) nhưng chỉ có các điểm-case của một bên viết. Hàng còn thiếu trong ma trận đúng là chỗ vật làm trái lời hứa, nên E6 xanh mà không đo được vế «hay bộ phát lịch chạy» của AC-6. Thiếu ma trận viết trước kiểu P105: 3 điều kiện × 3 bên viết, số assert bằng số phần tử.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Bộ phát lịch ghi mục bấm gộp cả khi đợt tắt tự gộp, trái với README, thiết kế và mục ngoài phạm vi của hợp đồng**
  Người dùng thấy gì: Ở đợt tắt tự gộp, người dùng vẫn có thể thấy trong hộp quyết định một mục mời bấm gộp cho PR chạm vùng cấm, dù tài liệu nói đợt đó không có mục như vậy. Mục này thừa, nhưng chỉ là thêm một dòng chờ người và không làm gộp nhầm gì.
  Căn cứ: Hậu quả nhẹ: chỉ thêm một dòng nhắc thừa ở đợt tắt tự gộp, không mất hay lộ dữ liệu, người dùng bỏ qua được, và hợp đồng đã đặt trường hợp này ngoài phạm vi.
  file: `plugins/dispatch/scripts/phat-lich.mjs`
  severity: medium
  Đề xuất: known-limits

- **xetMucBamGop tự dò nhánh của dãy bằng git rev-parse, bỏ qua bộ dò dùng chung `bo.nhanhDay()` của cùng nhịp**
  Người dùng thấy gì: Mỗi nhịp, hệ thống tốn thêm một chút công để dò nhánh làm việc, và hai nơi có thể trả lời lệch nhau trong hiếm trường hợp. Người dùng không thấy khác biệt nào.
  Căn cứ: Hậu quả rất nhẹ: chỉ thêm chút thời gian máy mỗi nhịp, không ảnh hưởng kết quả người dùng thấy, và sửa không đem lại lợi ích tương xứng.
  file: `plugins/dispatch/scripts/phat-lich.mjs`
  severity: low
  Đề xuất: wont-fix

- **Bộ phát lịch vẫn sinh mục bấm gộp ở đợt TẮT tự gộp — trái README và phần ngoài phạm vi của hợp đồng**
  Người dùng thấy gì: Ở đợt tắt tự gộp, hộp quyết định vẫn có thể hiện mục mời bấm gộp và tính thành một lượt gọi người, trái với lời tài liệu. Người dùng chỉ thấy thêm một mục thừa.
  Căn cứ: Hậu quả nhẹ: một mục nhắc thừa, không mất dữ liệu, người dùng bỏ qua được, và hợp đồng đã loại trường hợp này khỏi phạm vi.
  file: `plugins/dispatch/scripts/phat-lich.mjs`
  severity: medium
  Đề xuất: known-limits

- **Bộ nhớ hãm nhịp đặt ở mức module, không theo mẫu trạng thái-trong-tiến-trình đã có (closure của taoVong), nên rò giữa các lần gọi motNhip (r2)**
  Người dùng thấy gì: Khi chạy thật, người dùng không thấy khác gì. Chỉ có nguy cơ về sau: một ca kiểm thử dựng lại đợt cùng chỗ mà quên dời đồng hồ thì có thể bỏ qua âm thầm một lời gọi và cho kết quả xanh hoặc đỏ sai.
  Căn cứ: Hậu quả nhẹ, chỉ ảnh hưởng người viết kiểm thử về sau, không mất dữ liệu và không đổi hành vi thật; sửa được sau với giá rẻ.
  file: `plugins/dispatch/scripts/phat-lich.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 — tuyên hãm cả LỚP lời gọi gh nhưng chỉ có điểm-case cho `gh pr list --head`; nhánh hãm `gh pr view` của mục không có phép đo nào (r2)**
  Người dùng thấy gì: Nếu ai đó gỡ mất giới hạn một lần mỗi phút khi hỏi trạng thái của các PR đang chờ người bấm, bộ kiểm thử vẫn xanh. Khi đó máy có thể hỏi GitHub hàng trăm lần mỗi giờ cho mỗi PR chờ lâu, tốn lượt gọi mà người dùng không biết.
  Căn cứ: Hậu quả là tốn lượt gọi GitHub chứ không mất dữ liệu hay làm sai kết quả gộp, nên chấp nhận được và ghi lại; thêm một ca đo bù sau cũng rẻ.
  file: `tests/dieu-phoi/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Bộ phát lịch gọi git fetch, gh pr list và git diff mỗi nhịp 5 giây cho mọi hàng đã ký, lách qua nhịp hãm fetch có sẵn (r1)**
  Người dùng thấy gì: Khi đợt có PR đã ký đang chờ gộp, máy lấy dữ liệu từ GitHub liên tục mỗi vài giây thay vì thưa hơn. Người dùng không thấy sai kết quả, nhưng tốn công máy và có thể chạm giới hạn gọi GitHub nếu nhiều PR chờ cùng lúc.
  Căn cứ: Hậu quả nhẹ với người dùng vì kết quả vẫn đúng và tự hết khi PR gộp; chỉ tốn tài nguyên máy, và chỉnh lại sau này không đắt.
  file: `plugins/dispatch/scripts/phat-lich.mjs`
  severity: medium
  Đề xuất: known-limits

- **Mục bam-gop rơi vào «việc chờ» của giám sát: lịch 30′ nhắn giám sát lặp lại về việc chỉ người làm được (r1)**
  Người dùng thấy gì: PR chỉ người được bấm gộp có thể khiến máy nhắn đánh thức giám sát lặp lại mỗi nửa giờ về việc giám sát không được làm, và báo chẩn đoán thiếu suốt thời gian đó. Người dùng chịu thông báo thừa và tốn công máy cho tới khi tự bấm gộp.
  Căn cứ: Gây nhiễu và tốn token lặp lại nhưng không mất dữ liệu và tự hết khi PR được gộp; sửa đúng chỗ khá rẻ nhưng là hành vi ngoài hợp đồng nên cần việc riêng.
  file: `plugins/dispatch/scripts/viec-cho.mjs`
  severity: medium
  Đề xuất: new-contract

- **Bộ phát lịch gọi `gh pr list` và `git fetch origin <nhánh chính>` cho mỗi hàng đã ký ở MỌI nhịp 5 giây, không có bộ đệm hay giới hạn tần suất (r1)**
  Người dùng thấy gì: Với mỗi PR đã ký đang chờ, máy gọi GitHub và tải nhánh chính ở từng nhịp ngắn, nên vài PR chờ cùng lúc có thể ăn hết hạn mức gọi GitHub của đợt. Lúc đó các thao tác khác của đợt có thể lỗi mà không ai được báo.
  Căn cứ: Rủi ro thật nhưng chỉ xảy ra khi nhiều PR chờ lâu cùng lúc; người dùng thử lại hoặc chờ hạn mức hồi được, không mất dữ liệu, nên ghi giới hạn và theo dõi là đủ.
  file: `plugins/dispatch/scripts/phat-lich.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 — Assertion âm-tính-một-mình: hai hàng «CI đỏ» và «khoá merge đang do phiên khác giữ» của AC-6 chua-toi-buoc-gop không ghim lý do chặn (r1)**
  Người dùng thấy gì: Bộ kiểm tra có thể báo xanh cho trường hợp CI đỏ hay khoá bận dù lệnh bị chặn vì lý do khác. Người dùng không bị ảnh hưởng trực tiếp, nhưng độ tin của bộ kiểm tra kém hơn ở hai trường hợp này.
  Căn cứ: Không ảnh hưởng người dùng cuối, chỉ làm bằng chứng kiểm thử lỏng hơn; có thể bổ sung sau với chi phí thấp.
  file: `tests/dieu-phoi/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 — Ma trận có «số hàng kiểm» tự đúng: so = ROWS.length được so với chính hằng số của nó (r1)**
  Người dùng thấy gì: Một con số đếm trong bộ kiểm tra luôn tự đúng nên không bắt được lỗi nếu thiếu hàng kiểm. Người dùng không bị ảnh hưởng vì các trường hợp thiếu hiện vẫn báo đỏ bằng đường khác.
  Căn cứ: Hậu quả gần như không có với người dùng và các nhánh thiếu hàng vẫn đỏ; sửa không đáng công.
  file: `tests/dieu-phoi/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh.test.mjs`
  severity: low
  Đề xuất: wont-fix

## Chưa adversarial-verify (refuter chết)

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
