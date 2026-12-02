# Đường nền một lần cho một commit — thiết kế

Hồ sơ: `_acceptance/duong-nen-mot-lan-cho-mot-commit/` · hàng NV2 (`B4a`, `B4b`) của `docs/plans/lo-trinh-kit.json` ·
đợt `moc-c-0212`, dãy D2.

## Vấn đề (từ ô cơ hội)

Đợt `moc-b-2911`, 30/11: D2 chạy đường nền 35 phút trên commit gốc `cb0306df`, rồi D1 chạy lại trọn bộ test trên CÙNG commit
106 phút. Hồ sơ của D1 đủ để hỏi Cổng Phạm vi từ 09:12Z nhưng thẻ tới 11:17Z mới trình, vì phiên chờ nền xong; chủ kho trả lời
trong 2 phút. Hai lỗi tách được:

- **B4a** — `duong-nen.mjs` không tra kết quả theo commit gốc: mỗi vòng, mỗi dãy chạy lại trọn bộ test.
- **B4b** — tệp nền chỉ xuất hiện khi nền xong; trong lúc chạy, thẻ không có trạng thái «đang đo», và bước 0 của S1 không nói
  thẻ được trình khi nền còn chạy.

## Lựa chọn

### 1. Kết quả bộ test gắn với commit gốc, đọc lại qua thư mục git chung

Chân `suite` (thứ duy nhất tốn hàng chục phút) là tính chất của cây đang đứng. Khi cây bằng đúng một commit, kết quả là tính
chất của commit ấy. Script ghi kết quả XANH vào `<git common dir>/duong-nen/<sha>.json` — thư mục git chung mà mọi worktree
của một bản clone cùng thấy, không bao giờ hiện trong `git status`. Mục mang danh sách `[khoá, lệnh]` bộ test đã giải và phiên
bản Node đã chạy. Lần nền sau, ở bất kỳ worktree nào của bản clone, cùng commit, cùng danh sách lệnh, cùng Node → không chạy
lệnh nào của bộ test; tệp nền ghi `doc_lai: <lúc> · <hồ sơ gốc>`.

Ba chân còn lại (`cong_cu`, `luoi`, `engine`) chạy lại mỗi lần: chúng rẻ, và chúng đo trạng thái máy hoặc hồ sơ của chính vòng
(lưới phân loại vi phạm theo slug).

Điều kiện đọc VÀ ghi — mọi điều kiện đều kiểm bằng máy, không dặn bằng lời:

| Điều kiện | Vì sao |
|---|---|
| kho bật `feature_loop.duong_nen_doc_lai: true` | xem mục 2 |
| `git status --porcelain --untracked-files=all` lúc bắt đầu chỉ có tệp của chính vòng theo vị từ `lib/tep-cua-vong.mjs` (thư mục hồ sơ, tệp thiết kế và kế hoạch mang slug, thư mục mới mang slug), TRỪ `_acceptance/config.yaml` | tệp của chính vòng là thứ đường nền vốn không tính (mục «Dòng vàng»); tệp mã hay cấu hình sửa dở thì kết quả không còn là tính chất của commit |
| mục ở `<sha>.json`; danh sách `[khoá, lệnh]` và phiên bản Node trong mục bằng đúng lần này | khác lệnh hay khác Node → chạy lại, stderr nêu trường khác |
| chỉ GHI khi chân suite xanh và cây không bẩn sau suite | đỏ thường là hạ tầng của máy lúc ấy (thiếu phụ thuộc, tải); bước 0 bảo máy tự gỡ rồi chạy lại — đọc lại một kết quả đỏ cũ sẽ trả đúng cái đỏ đã gỡ |
| cờ `--chay-lai` bỏ qua phần đọc, chạy lại, ghi đè | đường đảo rẻ khi người nghi kết quả cũ |

Mục hỏng (JSON không đọc được, thiếu trường) coi như không có: chạy lại, in một dòng lý do ra stderr.

Lối «chỉ thư mục hồ sơ được bẩn» đã cân và chết: S1 viết tệp thiết kế ở `docs/superpowers/specs/<ngày>-<slug>-design.md`
trước khi dãy thứ hai giành được khoá nền — đúng ca neo 30/11 — nên lối ấy không bao giờ đọc lại được (phản biện P0-1).

### 2. Bật theo lựa chọn, không đổi mặc định (luật «cân trên mọi kho», 26/09)

Kho tiêu thụ thường có thư mục phụ thuộc bị git bỏ qua theo TỪNG worktree (`node_modules/`, môi trường ảo). Hai worktree cùng
commit có thể khác hẳn nhau ở đó: worktree mới chưa cài phụ thuộc thì bộ test đỏ — đúng loại đỏ hạ tầng mà đường nền sinh ra để
bắt trước lượt chấm. Đọc lại kết quả xanh của worktree kia sẽ giấu nó. Không có cách tổng quát nào để biết thư mục bị bỏ qua nào
là phụ thuộc, nên phép đọc lại là một lựa chọn kho tự bật:

- kho không bật: chân suite chạy y như trước; tệp nền cuối bằng từng byte tệp bản trước vòng (trừ dòng `at`) — tiền lệ
  «khoá vắng là hành vi cũ từng byte» (hồ sơ `so-gioi-han-co-nguong`); thứ duy nhất đổi là mục 3 (tệp nền có từ lúc bắt
  đầu);
- kho kit bật: kho kit không có thư mục phụ thuộc bị bỏ qua mà bộ test đọc; mọi dãy của một đợt chạy trên worktree của cùng
  một bản clone.

Khoá mới là CỘNG (ADR 0018, luật đợt mục 5): cần chủ kho phê ở Cổng Phạm vi. Dòng bật trong `_acceptance/config.yaml` của
kho kit nằm ngoài vùng của dãy — đã xin bằng yêu cầu `cham-tep` D2-1.

### 3. Tệp nền có từ lúc bắt đầu: `nen: dang-do`

Ngay sau các phép kiểm «không chạy được» (mã 2 vẫn không ghi gì), script ghi `duong-nen.md` theo đúng khuôn với `nen: dang-do`,
bốn chân `dang-do`, `at` = lúc bắt đầu, hai mục rỗng. Lần ghi cuối thay toàn bộ tệp như trước. Khuôn thêm giá trị `dang-do` và
khoá `doc_lai`; bên viết và bên đọc vẫn rút từ một chỗ (`duong-nen-template.md`).

Thẻ Cổng Phạm vi đọc `nen: dang-do` thành khối «Nền hạ tầng» ghi «đang đo — bắt đầu <lúc> trên commit <sha ngắn>»; cờ vàng
«chưa có số liệu nền» không hiện. Tệp vắng vẫn đi đường cũ (cờ vàng ấy). Thẻ đọc `doc_lai` thành một dòng «bộ kiểm đọc lại
từ lần <lúc> (<hồ sơ>)».

Bước 0 của S1 trong SKILL `feature-loop` nói thẳng: thẻ Cổng Phạm vi trình ngay khi hồ sơ đủ, KHÔNG chờ nền; nền xong đỏ sau
khi thẻ đã trình thì dòng đỏ lên thẻ Cổng Bằng chứng.

### 4. Dòng đỏ của nền trên thẻ Cổng Bằng chứng

Thẻ Cổng Bằng chứng của hồ sơ `verified` hay `machine-cleared` in khối «Nền hạ tầng» (cùng bộ đọc `docNen`) khi tệp nền mang
`nen: do` hoặc vẫn `dang-do`. Nền xanh, tệp vắng, hay hồ sơ đã có chữ ký người: thẻ không đổi — thẻ dựng lại của hồ sơ đã ký
là sử liệu của lần ký, thêm khối làm nó khác thẻ người đã ký.

Vòng T3 có Gate 1.5 giữa hai cổng; Gate 1.5 là bản tóm kế hoạch trong hội thoại, không có thẻ máy dựng. SKILL dặn trình kèm
dòng đỏ hay «đang đo» của tệp nền ở đó — giới hạn đã khai, kèm ngưỡng ở hợp đồng.

Đã cân lối «chỉ in khi nền xong SAU lúc duyệt phạm vi» (so `at` với `approved_at`): lối ấy chết vì `approved_at` không cho biết
người đã nhìn thẻ nào — nền có thể xong đỏ giữa lúc thẻ được dựng và lúc người gõ duyệt, và người đã duyệt trên thẻ «đang đo».

## Không làm

- Gói điều phối không đổi: khoá `duong-nen` vẫn xếp hàng hai dãy. Dãy thứ hai chờ phần còn lại của lần nền đang chạy (không
  chạy lại trọn), rồi lấy kết quả trong vài giây. Bỏ qua khoá khi đã có kết quả đọc lại là việc khác, ghi hạt giống nếu đo
  được chỗ chờ.
- Không có hạn tuổi cho kết quả đọc lại (Hỏi-3 ở Cổng Phạm vi): sha bất biến; Node nằm trong mục; công cụ gỡ và engine lệch
  do ba chân rẻ đo lại mỗi lần; ai nghi thì `--chay-lai`. Công cụ nâng bản giữa hai dãy thì không ai đo — giới hạn đã khai.
- Không ghi trạng thái «chờ lượt» khi dãy còn chờ khoá `duong-nen`: thẻ đi đường «chưa có số liệu nền» như cũ.

## Bàn giao (máy làm vật tự phát ra)

Test do mã sinh trên kho fixture của `tests/scripts/duong-nen-fixture.mjs`; tên ca mang mã AC.
