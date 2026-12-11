# PR chờ người bấm gộp tự vào hộp quyết định — thiết kế

Hàng NM8 của `docs/plans/lo-trinh-kit.json` · mã phạm vi `GN1` (`docs/plans/pham-vi-nhieu-may-gop-chung-1012.md`, mục NM8) ·
ô Cổng Đáng `_acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/opportunity.md` (chủ kho «build cả năm», 11/12).

## Vấn đề

Hai lối gộp của giám sát (`gop --theo-quyen`, `gop --ngoai-hang`) trả câu «PR chạm vùng cấm: … — bấm gộp là của người»
rồi dừng. Câu ấy về tay phiên gọi lệnh; hộp quyết định trên bảng của đợt không có gì. Ở Inventory, PR #265 ký 22:32 UTC
và vào nhánh chính sau 5 giờ 16 phút, hai lượt gọi chủ kho, 0 mục chờ người. Một hàng đã ký mà PR chạm vùng cấm thì
không ai gọi lệnh gộp cả: dãy thấy câu chặn, giám sát không thấy gì.

## Cách làm

**Một mục cho mỗi PR, một tệp.** Mục là tệp `cho-nguoi/gop-<số PR>.json` trong thư mục đợt. Thư mục `cho-nguoi/` đã là
nguồn của hộp quyết định: bộ phát lịch đọc mọi tệp ở đó vào `cho_nguoi` của `trang-thai.json`, và bảng, lệnh `xem`, lệnh
đếm cùng đọc danh sách ấy. Vì thế không cần đường hiển thị mới. Tên tệp theo số PR thì hai lần ghi cho cùng PR chỉ đè
một tệp. Tệp của hook chờ người mang tên `<dãy>.json` nên không chạm nhau; hook xoá tệp của dãy khi người gõ, còn tệp
`gop-<n>.json` thì không bị xoá theo.

Khuôn mục (thêm vào khuôn sẵn có `phien · loai · tin · luc`):

| Khoá | Giá trị |
|---|---|
| `phien` | `PR #<n>` — không phải mã dãy, để bảng không báo dãy làm hàng ấy là «chờ anh» khi dãy đã sang hàng kế |
| `loai` | `bam-gop` |
| `tin` | `PR #<n> chạm vùng cấm: <tệp, …> — bấm gộp là của người: «gh pr merge <n> --merge --match-head-commit <sha>»` |
| `luc` | lần ghi ĐẦU; lần ghi sau giữ nguyên, để sự kiện `cho-nguoi` (khoá `phien|luc`) chỉ bắn một lần |
| `pr`, `sha`, `tep_cam`, `lenh`, `hang`, `nguon` | số PR · đầu PR lúc ghi · tệp chạm vùng cấm (xếp theo chữ) · lệnh bấm gộp · slug hàng (PR ngoài hàng: `null`) · `gop-theo-quyen` / `gop-ngoai-hang` / `phat-lich` |

Lệnh bấm gộp ghim `--match-head-commit`: PR đẩy thêm commit thì lệnh cũ bị GitHub từ chối, không gộp nhầm bản chưa ký.
Lần ghi sau với `sha` khác thì đè `sha`, `lenh`, `tin`, `tep_cam`, giữ `luc`.

**Ba bên viết, một hàm.** `ghiMucBamGop(thuMuc, {pr, sha, tepCam, hang, nguon})` và `goMucBamGop` sống trong `gop.mjs`;
bộ phát lịch nạp chúng.

1. *Lối gộp theo quyền* và *lối gộp ngoài hàng* — đúng chỗ đang dựng câu «PR chạm vùng cấm» (sau khi `xetGop` đã cho
   gộp: CI xanh trên đầu nhánh, hồ sơ đã ký với lối theo quyền) → ghi mục. Lần xét không tới bước ấy (hồ sơ chưa ký, CI
   đỏ, khoá merge bận) thì không ghi.
2. *Bộ phát lịch*, mỗi nhịp, với mỗi hàng ở tiến độ `ky` (hồ sơ ở worktree của dãy đã thông) mà chưa có mục: đọc nhánh
   của worktree, tìm PR mở của nhánh (`gh pr list --head <nhánh> --state open --json number,headRefOid`), rồi gọi
   `tepCamCuaPr` — MỘT hàm của `gop.mjs` mà cả hai lối gộp cũng gọi: `git fetch origin <nhánh chính>`, merge-base của đầu
   PR với `origin/<nhánh chính>`, `git diff --name-only --no-renames`, lọc bằng `tepChamVungCam` của `uy-quyen.mjs`. Một
   hàm cho ba bên nên bộ phát lịch và lệnh gộp kể cùng một danh sách tệp; lấy nhánh chính mới trước khi so để một tệp CI
   đã vào nhánh chính rồi được gộp sang nhánh làm việc không bị kể là PR chạm vùng cấm. Chạm thì ghi mục với
   `nguon: phat-lich`. Không PR hay không chạm → không ghi. Đọc lỗi ở bất kỳ bước nào (`gh` thoát khác 0, chuỗi không phải
   JSON, không có merge-base, worktree đã dọn) → bỏ hàng ấy ở nhịp này, không ghi, không ném: nhịp vẫn ghi
   `trang-thai.json` cho mọi dãy khác như cũ.
3. *Rà mục*: mỗi nhịp, với mỗi tệp `gop-<n>.json`, đọc `gh pr view <n> --json state,headRefOid`.
   - `MERGED` hay `CLOSED` → xoá tệp.
   - `OPEN` mà đầu PR khác `sha` của mục (dãy đẩy thêm commit, thường là gộp nhánh chính vào nhánh) → tính lại
     `tepCamCuaPr` trên đầu mới: còn chạm thì đè `sha`, `lenh`, `tep_cam`, `tin` (thêm «đầu PR đổi từ <sha cũ>»), giữ
     `luc` — sự kiện `cho-nguoi` không bắn lại; hết chạm thì xoá tệp, lối gộp của máy nhận lại PR.
   - Đọc lỗi hay câu trả lời lạ → GIỮ mục nguyên byte (đóng-khi-ngờ: mất một mục là mất một nút của người; giữ thừa một
     nhịp chỉ là một dòng thừa trên bảng).

   Giữ lệnh trỏ đầu cũ thì chắc chắn bị GitHub từ chối khi người dán — thêm một lượt gọi người. Làm mới theo đầu mới thì
   lệnh trỏ một đầu mà lần xét hồ sơ chưa thấy; chấp nhận, vì người là bên bấm và luật nhánh chính của kho (CI bắt buộc)
   vẫn chặn ở GitHub. Ghi trong sổ quyết định.

**Ngoài đợt không đổi byte.** Lối `--theo-loi` và mọi lời gọi không có thư mục đợt không đi qua hàm ghi. Đợt không có
PR nào chạm vùng cấm thì bộ phát lịch ghi `trang-thai.json` và `su-kien.jsonl` như bản trước (đo bằng ca so với bản gói
gốc vòng).

**Không khoá cấu hình mới.** Ghi mục là hành vi mặc định của gói trong đợt: phạm vi xếp nó là CỘNG nhỏ không khoá, và
đường đảo là gỡ phép ghi.

## Giá

- Bộ phát lịch thêm lời gọi `gh` mỗi nhịp: một `gh pr list` cho mỗi hàng `ky` chưa có mục, một `gh pr view` cho mỗi mục
  đang mở. Đợt năm dãy: thường 0–2 lời gọi mỗi nhịp.
- Mục là một lần gọi người — đúng nút vốn của người. Không thêm cổng.

## Giới hạn đã khai

- PR ngoài hàng mà không ai gọi lệnh gộp lên thì vẫn không có mục (đợt không biết nó tồn tại).
- «Vị trí trong hàng gộp» chưa có — gói chưa có hàng gộp chung (nối `NM2`).
- Lối gộp của dãy (`gop <n>` của thợ) không kiểm vùng cấm hôm nay; hàng ấy được bộ phát lịch ghi mục khi đã ký. Thêm
  phép kiểm vùng cấm vào lối của dãy là đổi hành vi gộp, không thuộc hàng này.
- Đợt tắt tự gộp (`auto_merge`) thì mọi PR là của người bấm; hàng này không sinh mục cho từng PR trong đợt ấy.

## Đặc tả UX

Không có màn mới: mục hiện ở khối «Hộp quyết định» sẵn có của `bang.html` và dòng `chờ người` của lệnh `xem`, bằng
chữ của `tin`. Bỏ đặc tả UX có tên ở sổ quyết định.
