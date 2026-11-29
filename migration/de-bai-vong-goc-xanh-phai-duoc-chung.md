# Đề bài vòng gốc «xanh phải được chứng» — lát A và lát B bước 1 (SẴN SÀNG — vòng vá đã gộp 29/11)

Viết 28/11/2026, phiên giữ đợt (Mac Studio). Chủ kho bảo 28/11 ở phiên giữ đợt: «Làm vòng gốc» — trả lời câu «Sau vòng vá,
làm một vòng gốc (lát A và B bước 1) trước Mốc B?». **Trạng thái: SẴN SÀNG, chưa mở** — PR #56 của vòng vá gộp 29/11 07:13 (commit gộp `ce86ecd7`); phiên của vòng mở khi chủ
kho gõ «Mở vòng gốc» ở phiên giữ đợt. Điều kiện gốc: phiên của vòng chỉ mở sau khi PR của vòng vá lỗi
đợt `nen` (hồ sơ `va-loi-dot-nen`) đã gộp vào `main`: hai vòng cùng sửa `gate-card.js` và `acceptance-verify.js`, không
chạy song song. Gốc nhánh là `origin/main` lúc ấy.

Nguồn, đọc trước mọi việc (`git fetch origin chuyen-nha` rồi `git show origin/chuyen-nha:<tệp>`):
`migration/truy-nguyen-goc-re-tu-issue.md` — bản truy nguyên, có số đo và giới hạn của chính nó.

## Bối cảnh

- Kho kit có 13 issue mới #43–#55 (28/11) từ đợt `nen` của `onehub-inventory`. Truy nguyên trên mã ở thẻ `v3.2.0`: chín
  issue là MỘT lớp — kit tính màu xanh bằng phép trừ. «Đạt» là thứ còn lại khi không chuông nào đã biết kêu; «không có gì»
  và «không đọc được gì» ra cùng một kết quả.
- Lớp ấy hiện ở ba chỗ: **G1** luật phán quyết là năm nhánh rồi `else verdict = 'PASS'`
  (`plugins/feature-loop/workflows/acceptance-verify.js:2009–2023`) · **G2** thẻ đọc 44 chỗ qua một hàm trả chuỗi rỗng cho
  cả «vắng · quá 1 MB · lỗi» (`plugins/acceptance-gate/scripts/gate-card.js:63`) · **G3** bước tổng hợp giao tác tử chép
  lại dữ liệu mã đã có (`acceptance-verify.js:531`).
- Vòng vá `va-loi-dot-nen` sửa bảy chỗ theo từng chỗ; trong đó ba dòng cờ mới trên thẻ (C3, C6, C7) là ba hàng của đúng
  cái bảng vòng này dựng.
- Số dòng trên đo ở `c3ecef50` và SẼ trôi sau khi vòng vá gộp. Vòng tự đo lại mọi con số và mọi chỗ mã trước khi viết.

## Việc

Chạy vòng sửa kit theo quy trình của kho (`/feature-loop:feature-loop`). Trả lời chủ kho bằng tiếng Việt.

**Bước đầu, trước mọi việc khác:** kéo `origin/main` mới nhất làm gốc nhánh và xác nhận commit gộp của vòng vá đã nằm trên
nó; kiểm phiên nạp đúng plugin `@delivery-loop` và KHÔNG nạp plugin `@acceptance-gate-kit` nào. Thấy khác thì dừng, báo.

### Lát A — bên đọc của thẻ có ba trạng thái (G2)

| Việc | Chỗ trong mã (`c3ecef50`) | Ràng buộc hai chiều |
|---|---|---|
| Hàm đọc tệp của thẻ tách ba trạng thái: có nội dung · tệp vắng · không đọc được (quá cỡ, lỗi đọc), kèm lý do | `gate-card.js:62–63`; 44 chỗ gọi | Tệp quá cỡ hay lỗi đọc thì thẻ có dòng gọi tên tệp · tệp vắng hợp lệ (hồ sơ chưa tới bước ấy) thì thẻ như cũ từng byte |
| Thẻ in MỘT khối «thẻ không đọc được» liệt từng tệp và phần thẻ bị ảnh hưởng — không rải cờ theo từng chỗ gọi | cùng tệp | Không tệp nào hỏng thì không có khối · khối có thì nêu đúng tệp và lý do |
| Sổ chạy quá 1 MB (#48): tối thiểu vào khối trên; vòng cân thêm lối đọc theo dòng để không mất dòng ghim, dòng định tuyến | `gate-card.js:324`, `:1057`, `:1066`, `:1088`, `:1183` | Sổ 2 MB do mã sinh trong ca kiểm: thẻ hoặc đọc được, hoặc nói rõ không đọc được — không bao giờ im |
| Thẻ áp luật `supersedes` của thư viện khi in sổ quyết định (#50) | bên đọc ở `gate-card.js:417–421`; luật có sẵn ở `plugins/acceptance-gate/lib/workspace-record.cjs:187–192`, `:332–349` | Dòng đã bị thay thì thẻ không in như dòng còn hiệu lực · dòng không bị thay vẫn in như cũ · MỘT luật dùng chung, không viết luật thứ mười một |
| Rà 31 chỗ bắt lỗi của thẻ: chỗ nào trả mặc định rỗng mà không đặt cờ thì nối vào khối trên, hoặc khai vì sao im là đúng | `gate-card.js` | Bảng rà nằm trong hồ sơ; mỗi chỗ một kết cục |

### Lát B bước 1 — bảng điều kiện của PASS, CHỈ IN, không đổi phán quyết (G1)

Mã của lượt chấm ghi một bảng có khuôn (MỘT chỗ, có marker; không qua tay tác tử): mỗi thứ lượt chấm PHẢI làm là một hàng,
mang đúng một trạng thái trong danh sách đóng.

- **Hàng:** từng eval · từng làn của lượt chấm (máy, giao diện, hội đồng, đường nền, tìm lỗi, phản bác, phân loại, quy
  trình soát của kho) · các mục còn mở, gộp theo trong/ngoài hợp đồng và mức nặng/vừa/thấp.
- **Trạng thái:** đạt · đỏ · mang sang từ vòng N · không chạy (kèm lý do đã khai) · chạy mà rỗng · không đọc được.
- **Thẻ Cổng Bằng chứng** dựng một khối từ bảng: mọi hàng KHÔNG phải «đạt». Không hàng nào như vậy thì thẻ như cũ.
- **Luật phán quyết giữ nguyên.** Bước này không đổi mặc định của kho nào.

Điều bảng phải làm lộ ra (mỗi cái là một ca kiểm hai chiều):

| Issue | Hôm nay | Sau bước 1 |
|---|---|---|
| #43 (C3) | PASS khi còn mục trong hợp đồng mức vừa hoặc THẤP; thẻ không in | Hàng «mục còn mở — trong hợp đồng» nêu cả hai mức |
| #44 (C9) | Thiếu quy trình soát của kho vẫn PASS, không dấu vết | Hàng «quy trình soát của kho: không chạy — thiếu tham số» |
| #45 | Mục ngoài hợp đồng mức nặng không hiện thành điều người phải nhìn | Hàng «mục còn mở — ngoài hợp đồng, mức nặng», đứng đầu khối |
| #51 | Hoãn phép nhìn hay phán xét thì phải xoá phép khỏi `evals.yaml` | Phép khai không chạy vẫn là một hàng có tên (cần mở lối khai — câu hỏi ở Cổng Phạm vi) |
| C6, C7 | Hai dòng cờ rời do vòng vá thêm | Thành hai trạng thái «chạy mà rỗng» của đúng eval ấy; không in hai lần cùng một điều |

**Số phải đo cho chủ kho, giao kèm vòng:** chạy bảng trên các báo cáo PASS đã có của bốn kho (kit, Inventory, crm, Quỹ
hàng — Quỹ hàng chỉ nêu số đếm): bao nhiêu lượt PASS có ít nhất một hàng không phải «đạt», tách theo loại hàng. Đây là số
gốc để chủ kho quyết bước 2 (đảo mặc định). Vòng này KHÔNG làm bước 2.

## Đầu vào thêm từ vòng vá (ghi 29/11 lúc PR #56 chưa gộp; đo lại ở mục kế)

Lượt chấm của vòng `va-loi-dot-nen` để lại mười mục ngoài hợp đồng (`_acceptance/va-loi-dot-nen/review-findings.md`). Bốn
mục dưới đây cùng gốc với vòng này; nêu ở Cổng Phạm vi là nhận vào hay để nguyên là giới hạn đã biết. Con trỏ dòng phải đo
lại sau khi PR #56 gộp.

| Mục của vòng vá | Gốc | Vào lát nào |
|---|---|---|
| `coVangEval`: `git ls-files` hỏng thì mọi mục `paths` bị báo «không có trong kho» (hai mục, Ngoài-4 và Ngoài-8) | G2 — «không đọc được» bị trình như một phát hiện | lát A: trạng thái «không đọc được» của bên đọc |
| Lỗi khi tính cờ vàng C6/C7 bị nuốt im trên thẻ (Ngoài-7) | G2 — `catch` im | lát A: soát các `catch` |
| Bộ sinh hàng sổ giới hạn `tools/so-gioi-han.mjs` và ca P179 so SỐ LƯỢNG, không so nội dung | G1 — xanh nhờ đếm đủ | ứng viên; công cụ chỉ có ở kho kit |

Ca thật của hàng cuối, phiên giữ đợt đo 29/11 trên đầu nhánh `10ac3fe0`: lượt chấm 3 thêm một mục mới ở ĐẦU danh sách
(tệp args của lượt trước bị xếp là vật). Bộ sinh thấy thiếu một hàng và thêm hàng cho mục CUỐI danh sách. Kết quả: mười mục,
mười hàng, P179 xanh — nhưng mục mới không có hàng nào, còn mục «VN-05 ngoai-diff» có hai hàng (`may-9`, `may-10`).

## Đo lại trên commit gộp `ce86ecd7` (29/11, sau khi PR #56 gộp)

Phiên giữ đợt đo bằng `git show ce86ecd7:<tệp>`; các bảng phía trên vẫn ghi số dòng của `c3ecef50`. Vòng tự đo lại lần nữa
trên gốc nhánh của mình.

| Chỗ | Ở `c3ecef50` | Ở `ce86ecd7` |
|---|---|---|
| G1 — chuỗi nhánh phán quyết tới `else verdict = 'PASS'` | `acceptance-verify.js:2009–2023` | `:2079–2094` (tệp 2202 → 2273 dòng) |
| G2 — hàm đọc của thẻ | `gate-card.js:62–63` | không đổi (tệp 1630 → 1647 dòng) |
| G3 — bước tổng hợp giao tác tử | `acceptance-verify.js:531` | `:602` |
| Đọc sổ chạy | `gate-card.js:324`, `:1057`, `:1066`, `:1088`, `:1183` | bốn chỗ đầu không đổi; `:1183` → `:1196` |
| Bên đọc sổ quyết định · luật `supersedes` của thư viện | `gate-card.js:417–421` · `workspace-record.cjs:187–192`, `:332–349` | không đổi |
| Điều kiện «đạt» dùng chung, do vòng vá thêm | — | `gate-card.js:1164–1165` (`O_MANG_SANG_RE`, `laDat`) |
| `catch` im quanh cờ vàng C6/C7 (Ngoài-7) | — | `gate-card.js:1175–1179` |
| `git ls-files` hỏng bị nuốt (Ngoài-4, Ngoài-8) | — | `plugins/acceptance-gate/lib/tep-lenh.cjs:64`; `coVangEval` ở `:87` |
| Bộ sinh hàng sổ giới hạn · ca P179 | — | `tools/so-gioi-han.mjs:8` (lời khai «thêm k − h hàng ở cuối sổ») · `tests/plugins/run-tests.sh:8924` |

Số đếm bằng grep của phiên giữ đợt, khác cách đếm của bản truy nguyên nên không so trực tiếp với «44 chỗ gọi» và «31 chỗ
bắt lỗi» ở trên: chuỗi `read(` trong `gate-card.js` 48 → 51; chuỗi `catch (` 30 → 31.

Sổ giới hạn trên `ce86ecd7` vẫn lệch như đã ghi: mười hàng `va-loi-dot-nen#may-1…may-10`
(`docs/research/known-limits-ledger.tsv:1443–1452`), không hàng nào cho mục Ngoài-1, hai hàng cho «VN-05 ngoai-diff».

## Câu phải nêu ở Cổng Phạm vi (cùng một lượt)

- **Bảng sống ở đâu:** một tệp mới của hồ sơ hay một khối trong tệp đã có. Tệp mới là CỘNG và là đổi dạng hồ sơ: nêu
  người hưởng, đường đọc cũ (hồ sơ không có bảng vẫn dựng thẻ như hôm nay), và lối không làm.
- **CỘNG cần phê đích danh (ADR 0018):** bảng · khối mới trên thẻ · khối «thẻ không đọc được» · lối khai «không chạy» cho
  phép nhìn và phán xét (#51).
- **Ba dòng cờ của vòng vá (C3, C6, C7):** gộp vào bảng hay giữ song song. Giữ song song là in một điều hai lần.
- **#45 và khoá máy tự định tuyến:** `plugins/acceptance-gate/scripts/dinh-tuyen-may.cjs` không chứa chữ nào về mức nặng
  nhẹ (đo 28/11 bằng grep). Vòng đo: khi khoá `feature_loop.ngoai_n_tu_dinh_tuyen` bật, mục ngoài hợp đồng mức nặng có bị
  máy tự ghi giới hạn không. Nếu có, đây là việc khó-đảo rơi khỏi tay người — nêu thành câu hỏi, không tự sửa.
- **#47 và #52:** hai chỗ sửa hẹp ngoài lớp này. Làm kèm, hay ghi hạt giống. Nêu giá từng lối.
- **Ngoại lệ luật chiều rộng (b):** thêm một vòng sửa kit giữa Mốc A và Mốc B. Chủ kho đã bảo «Làm vòng gốc» ở phiên giữ
  đợt; lời xác nhận phải gõ ở chính phiên của vòng.
- **Cân trên mọi kho (luật 26/09):** với lát A và lát B, kho KHÔNG có sự cố được gì, mất gì; hành vi cũ có ai dựa không.
- **Hạng của vòng** (chạm `plugins/acceptance-gate/lib/**` thì T3, trần 4 lượt gọi) và số lượt đo dài — xin một lần.
- **Một vòng hay tách:** vượt 12 tiêu chí thì đề xuất tách lát A và lát B thành hai vòng nối tiếp, kèm giá từng lối.

## Không làm

- Lát B bước 2 (đảo mặc định: hàng lạ ra «chờ người») và lát C (báo cáo do mã dựng): cần số đo của bước 1, lời phê đích
  danh và một ADR. Vòng này ghi MỘT hạt giống cho mỗi cái, có dòng `Gốc:`.
- Thư viện đọc hồ sơ dùng chung cho mọi bên đọc: chỉ chuyển những bên đọc mà lát A chạm.
- #46, #54 (đơn vị kế toán của bằng chứng cũ và vùng khai tay), #53 và C5 (điều phối), #55 (chiều đỏ của bài đã ký chết —
  bảng không bắt được; ghi hạt giống nếu chưa có).
- Cắt thẻ, phát hành, cài lên hay sửa kho tiêu thụ nào.

## Luật phải giữ (CLAUDE.md của kit)

- Không chỗ sửa nào đổi mặc định của kit. Thứ tự chọn nghiệm: sửa đúng tầng → bộ đọc khoan dung và cờ vàng → bật thêm theo
  lựa chọn → đổi mặc định.
- Assertion âm-tính-một-mình không sống: mỗi ca đỏ có đối chứng dương và ghim đúng thông điệp. Nghi thức hai chiều cho mọi
  phép đo mới.
- Khuôn của bảng đặt MỘT chỗ có marker; ca kiểm khứ hồi rút từ bên viết, đọc bằng bên đọc. Fixture do mã sinh trong chính
  lần chạy; đường dẫn suy từ vị trí script.
- Đổi dạng hồ sơ phải có đường đọc cũ. Thẻ của hồ sơ đã ký không đổi (theo nếp AC-9 của `va-loi-dot-nen`).
- Chữ hiện cho người theo bản luật ngôn ngữ mặt người (N1–N6) và `CONTEXT.md`; term mới chỉ thêm khi thật cần.
- Ô phải có dòng `Gốc:` trỏ một hồ sơ `_acceptance/` có thật (đề nghị: `_acceptance/va-loi-dot-nen/`).
- Kho công khai: không chép chi tiết nội bộ của kho riêng tư `onehub-quy-hang` vào tệp hay PR nào.
- Ghi hàng sổ giới hạn cho mọi mục «ghi giới hạn» TRƯỚC khi trình thẻ Cổng Bằng chứng. Rà ca kiểm mới có chạy được TRÊN
  NHÁNH CHÍNH sau khi gộp không. Không thu hẹp hay nới tiêu chí sau Cổng Phạm vi mà không duyệt lại.
- PR được ghi «liên quan #43, #44, #45, #48, #50, #51» nhưng KHÔNG dùng từ khoá tự đóng issue: chủ kho quyết việc đóng.

## Môi trường và bẫy

- Vòng chạy ở bản sao `~/dev/delivery-loop-main`, trong cây làm việc riêng cắt từ `origin/main`. Thư mục gốc bản sao đang ở
  nhánh `va-chu-ky-giu-cho-lenh-gop` — không đụng. Ứng dụng có thể cấp lại một thư mục cây làm việc cũ: kiểm nhánh và đỉnh.
- Công cụ kit chạy dưới Node 24: `export PATH=/opt/homebrew/opt/node@24/bin:$PATH`.
- `s4-args` lấy nhánh `main` cục bộ (cũ) làm gốc so: truyền `--diff-base <mã origin/main>`.
- Chờ CI dài bằng MỘT truy vấn GraphQL mỗi phút; không dùng `gh run watch`. Ô `tests` trên commit gộp chạy khoảng 50 phút.
- Kho kit bật `gop_theo_loi_ky: true` và `feature_loop.ngoai_n_tu_dinh_tuyen: true`.
- Không gộp chung lệnh `grep -n` với `git commit` trong một lệnh (móc của máy chặn).

## Ràng buộc

- Chỉ gộp vào `main` qua PR bằng commit gộp, khi chủ kho bảo ở chính phiên của vòng; không gộp dồn, không đẩy đè, không bật
  tự gộp. Không chạy `/repo-setup:github`, không đổi cài đặt GitHub.
- Không đụng nhánh `chuyen-nha`, thư mục `migration/`, PR #21, PR #40, thư mục gốc bản sao, các cây làm việc cũ.
- Không sửa `~/.claude/settings.json`, cấu hình plugin của máy, hay tệp cấu hình shell. Không in nội dung `.env*`.
- Lời duyệt cổng do chủ kho gõ ở CHÍNH phiên của vòng; không phiên nào chuyển lời duyệt.
- Lượt gọi người theo trần thiết kế của hạng. Sắp vượt trần thì dừng và báo.

## Xong là

PR gộp vào `main` bằng commit gộp VÀ CI trên chính commit gộp xanh ở ô `tests`. Báo cáo cuối: số PR, commit gộp, hạng, số
lượt gọi người, số lượt chấm; từng việc của lát A và từng hàng của lát B đã làm hay để lại và vì sao; **bảng số «lượt PASS
cũ có hàng không đạt» trên bốn kho**; tên hai hạt giống (bước 2, lát C); issue nào đã được phủ và phủ tới đâu; và điều kho
tiêu thụ sẽ thấy khác khi nhận mốc sau.
