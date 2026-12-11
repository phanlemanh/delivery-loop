# Lệnh gộp không chặn vì đỏ sẵn trên nhánh chính — thiết kế (hàng NM7)

Hồ sơ: `_acceptance/lenh-gop-khong-chan-vi-do-san/` · hàng `NM7` của `docs/plans/lo-trinh-kit.json` · bản phạm vi
`docs/plans/pham-vi-nhieu-may-gop-chung-1012.md` (mã `GD1`, `GD2`; mục 2c, 2d và «NM7» ở mục 3) · đợt
`nhieu-may-buoc-2-1112`, dãy D2. Gốc vòng: `main` ở `907c91df4` (gói 3.7.0).

## 1. Cơn đau và người hưởng

Lệnh gộp của đợt coi mọi ô CI chưa xanh là «chờ CI». Kho mang nợ đỏ ở một ô không bắt buộc thì mọi PR đã ký nhận «chờ
CI», và chạy lại vẫn đỏ: việc gộp quay về một lượt gọi chủ kho mà câu trả lời duy nhất là «gộp». Lối gộp nhanh (khoá
`gop_khong_chay_lai_ci`) có cùng lớp lỗi ở tầng nhánh chính: mọi luồng CI đỏ ở đỉnh nhánh chính, kể cả luồng không đọc
mã, làm lối nhanh quay về lối cũ. Số đo và nguồn: ô cơ hội của hồ sơ.

Người hưởng: chủ kho của kho có nợ đỏ, thôi bị gọi sau chữ ký cho một câu chỉ có một lối trả lời. Trace: nguyên tố 3
(khoảnh khắc quyết thật — cổng mà câu trả lời hợp lý duy nhất là «ừ» là trạm thu phí).

Nghiệm đúng tầng đứng trước vẫn là kho làm xanh ô đang đỏ. Hàng này là lưới cho lúc nợ đỏ còn hoặc quay lại.

## 2. Phần CỘNG — hai khoá bật thêm ở `dieu-phoi.config.json`, mặc định TẮT

| Khoá | Kiểu | Vắng nghĩa là |
|---|---|---|
| `gop_tha_o_do_san` | `true` / `false` | tắt: mọi ô chưa xanh là «chờ CI», như bản trước |
| `luoi_gop_nhanh` | danh sách tên luồng CI, không rỗng | mọi luồng đỏ ở đỉnh nhánh chính đều tính, như bản trước |

Cả hai là CỘNG (ADR 0018): chủ kho phê đích danh ở Cổng Phạm vi của vòng này. Không phê thì cắt sang hạt giống.

### 2.1 `gop_tha_o_do_san` (mã `GD1`)

Chỗ sửa: bước xét CI của `xetGop` (`plugins/dispatch/scripts/gop.mjs`) — bước chung của lối theo hàng, lối theo quyền
và lối ngoài hàng — và bước xét từng PR của chuyến gộp (`chuyen-gop.mjs`), qua MỘT hàm dùng chung.

Khi khoá bật và bảng kiểm của đầu PR chưa xanh:

1. PR chưa có ô nào, hoặc còn ô chưa xong (đang chạy, xếp hàng, `PENDING`) → «chờ CI» như bản trước. Chờ thêm thì có thể
   xanh; chưa tới lúc xét tha.
2. Mọi ô chưa xanh đều đã xong và mang kết cục ĐỎ theo bảng dưới; còn ô xong với kết cục khác (bị huỷ, hết giờ, lỗi
   khởi động, chờ người, cũ, StatusContext `ERROR`) → «chờ CI» như bản trước, không xét tha. Đủ điều kiện thì lệnh lấy `origin/<nhánh chính>` rồi đọc bằng MỘT lời gọi `gh api graphql`: cờ «bắt
   buộc» của từng ô trên đầu PR (`isRequired(pullRequestNumber:)` — phủ cả bộ luật nhánh lẫn luật bảo vệ nhánh kiểu cũ),
   và bảng kiểm của commit ở đỉnh nhánh chính. Câu hỏi gửi số PR và sha 40 ký tự của đỉnh (đã `rev-parse` ở máy), không
   gửi tên ref.
3. Một ô đỏ được tha khi đủ HAI điều: không ô cùng tên nào trên đầu PR mang cờ bắt buộc; và ở đỉnh nhánh chính có ít
   nhất một ô cùng tên, MỌI ô cùng tên ở đó đã xong và mang kết cục ĐỎ theo cùng bảng.

   | Loại ô | ĐỎ (tha được, và «đỏ sẵn» ở đỉnh) | Xanh | Chưa xong | Mọi kết cục khác |
   |---|---|---|---|---|
   | CheckRun | `conclusion: FAILURE` | `SUCCESS`, `NEUTRAL`, `SKIPPED` (như bản trước) | `status` khác `COMPLETED` | `CANCELLED`, `TIMED_OUT`, `STARTUP_FAILURE`, `ACTION_REQUIRED`, `STALE` |
   | StatusContext | `state: FAILURE` | `SUCCESS` | `PENDING`, `EXPECTED` | `ERROR` |

   Ở đầu PR, «kết cục khác» → chờ CI (bước 2). Ở đỉnh, ô cùng tên chưa xong → không tha, lý do «ô cùng tên ở đỉnh nhánh
   chính chưa xong» (chờ thêm thì có thể tha); xong mà xanh hay «kết cục khác» → không tha, lý do «không đỏ ở đỉnh nhánh
   chính». Chỉ thất bại thật mới là nợ đỏ: ô bị huỷ hay hết giờ ở nhánh chính không chứng gì về ô của PR.
4. Mọi ô đỏ đều được tha → lệnh đi tiếp các bước sau như khi CI xanh (hồ sơ đã ký, cửa proof, nhánh đã chứa đỉnh nhánh
   chính hay lối nhanh). Kết quả mang `tha_o` (tên các ô, xếp theo chữ, không lặp) và câu lý do nối thêm tên các ô.
5. Còn một ô đỏ không được tha → «chờ CI» (mã thoát 4) như bản trước, câu lý do nối thêm tên ô và vì sao không tha
   («bắt buộc» · «không đỏ ở đỉnh nhánh chính» · «ô cùng tên ở đỉnh nhánh chính chưa xong»).
6. Không đọc được bảng kiểm (lệnh `gh` lỗi · câu trả lời không phải JSON · JSON đúng mà thiếu bảng kiểm của PR hay của
   đỉnh · đầu PR trong câu trả lời khác commit đang xét · commit đỉnh trong câu trả lời khác sha đã gửi · bảng kiểm của PR
   hay của đỉnh quá một trang 100 ô) → không tha ô nào: «chờ CI», câu lý do nêu vì sao không xét được. Chiều an toàn.

Khuôn câu trả lời ghim bằng một mẫu THẬT: lúc dựng, chạy đúng chuỗi câu hỏi mô-đun xuất lên một PR của kho kit (kho công
khai), lưu câu trả lời làm hằng trong tệp ca kèm lệnh chụp và ngày; một ca cho chính bộ đọc đọc mẫu ấy. GitHub đổi khuôn
sau ngày chụp thì lệnh rơi về hàng «không đọc được» — chiều an toàn, chủ kho bị gọi như bản trước.

Lối theo lời ký (`--theo-loi`, chạy ngoài đợt) không có cấu hình đợt nên không đọc khoá: ngoài phạm vi.

### 2.2 `luoi_gop_nhanh` (mã `GD2`)

Chỗ sửa: đoạn đọc CI nhánh chính của lối nhanh trong `xetGop`. Lời gọi `gh run list` giữ nguyên từng đối số; tên luồng
so với trường `name` của câu trả lời.

- Kho khai danh sách → chỉ lượt đỏ của luồng TRONG danh sách đưa lối nhanh về lối cũ. Lượt đỏ của luồng ngoài danh sách
  bị bỏ qua; kết quả mang `luong_bo_qua` (tên các luồng) và câu lý do nối thêm tên chúng.
- Luồng trong danh sách mà đỉnh nhánh chính không có lượt nào (kể cả lượt đang chạy) → về lối cũ, câu lý do «luồng lưới
  <tên> không có lượt ở đỉnh nhánh chính — không đọc được lưới». Cùng luật với hàng «không đọc được» của 2.1: tên gõ sai
  hay luồng bị lọc đường dẫn không thành lối nhanh không lưới. Lượt đang chạy của luồng lưới thì như bản trước: không chặn.
- Không khai → mọi luồng đều tính, như bản trước, không thêm trường nào.
- Danh sách rỗng, không phải danh sách chuỗi, hay có chuỗi rỗng → bộ đọc cấu hình từ chối, nêu tên khoá. Lối nhanh dựa
  trên «lưới: CI trên nhánh chính sau gộp»; kho không có lưới nào thì không bật lối nhanh, không khai lưới rỗng.

### 2.3 Dòng sự kiện

Dòng `gop` (cả ba lối ghi nó, cả khi `--xet`) mang thêm `tha_o` cùng `tha_dinh` (sha đỉnh nhánh chính đã so), và
`luong_bo_qua` — mỗi khoá CHỈ có mặt khi lần xét có tha hay có bỏ qua. Dòng đã có `pr` và `sha` (đầu PR): cùng `tha_dinh`
là đủ để đối chiếu về sau một lần tha với PR và hai commit cụ thể. Dòng `chuyen` mang `tha_o: [{pr, o: […]}]` khi có PR của chuyến được tha. Không tha gì thì
dòng sự kiện có đúng tập khoá của bản trước.

Thước sau của ô cơ hội đọc từ đây: số dòng `gop` mang `tha_o` trong `su-kien.jsonl` của đợt là số lần lệnh gộp đi lối
tha; tên ô nằm ngay trong dòng.

### 2.4 Sổ khoá và tài liệu

Thêm khoá cấu hình đợt kéo theo bốn tệp ngoài vùng đã giao, khai thêm ở Cổng Phạm vi bằng `hang vung`:
`plugins/acceptance-gate/scripts/so-khoa.cjs` (sổ khoá một nguồn — ca SK-01 đòi mọi khoá của bộ đọc có dòng sổ),
`plugins/acceptance-gate/scripts/hop-thu/hinh-dang.mjs` (bản chép nguyên văn của `hinh-dang.mjs` — ca GN-2 so từng
byte), `GUIDE.md` (khối bảng khoá máy sinh từ sổ — ca SK so từng byte), `plugins/dispatch/README.md` (mục «Gộp dưới khoá
merge»). Khuôn `mau/dieu-phoi.config.json` KHÔNG đổi: khoá vắng là tắt, như mọi khoá bật thêm trước nó.

## 3. Cân trên mọi kho (luật 26/09)

- **Kho không bật khoá được gì, mất gì.** Không được gì, không mất gì: khoá vắng hay `false` thì lệnh gộp, chuyến gộp
  và dòng sự kiện giống bản trước từng byte — cùng chuỗi lời gọi `gh` và `git`, không lời gọi `graphql` nào (ca so với
  bản gói ở gốc vòng). Kho chỉ chạy một máy, một đợt: hành vi không đổi.
- **Kho bật `gop_tha_o_do_san`: ô đỏ THẬT do PR gây ra còn bị chặn bằng gì.** Ô bắt buộc đỏ luôn chặn. Ô không bắt buộc
  đỏ mà đỉnh nhánh chính không đỏ ô cùng tên (xanh, đang chạy, hay không có) vẫn chặn. **Chỗ không chặn được:** PR làm
  gãy thêm một bài trong ô vốn đã đỏ ở nhánh chính — phép so theo TÊN ô, không theo từng bài thử; lưới «CI trên nhánh
  chính bắt» cũng không bắt vì ô ấy đang đỏ. Dấu vết còn lại là dòng sự kiện nêu tên ô. Nợ đỏ càng lâu, vùng mù càng
  rộng.
- **Kho bật `luoi_gop_nhanh`:** khai thiếu một luồng có đọc mã thì lối nhanh gộp chồng lên nhánh chính đỏ thật, lỗi khó
  quy về một PR. Dấu vết: `luong_bo_qua` trong dòng sự kiện.
- **Ai đang dựa vào hành vi cũ:** mọi đợt chưa khai khoá. Thư mục đợt mở bằng bản gói cũ (cấu hình không có hai khoá)
  đọc được như cũ.
- **Đường đảo:** xoá khoá hay đổi `gop_tha_o_do_san` thành `false`; xoá `luoi_gop_nhanh`.

## 4. Lựa chọn và căn cứ (sổ quyết định giữ bản máy đọc)

| # | Lựa chọn | Nguồn căn cứ |
|---|---|---|
| 1 | Hạng T2: không tệp nào của vật khớp `risk_tiers.t3_paths`; hàng lộ trình cũng ghi T2 | mục tiêu + quy tắc đã khai |
| 2 | Khai danh sách luồng LÀ lưới (không khai danh sách luồng bỏ qua) — ô cơ hội đã chốt chữ này | mục tiêu (ô đã ký) |
| 2b | Luồng lưới không có lượt ở đỉnh → về lối cũ (thay lối «vẫn đi, đánh dấu» của bản nháp, sau phản biện) | một lối sống: cùng luật «không đọc được thì không tha» |
| 10 | Chỉ kết cục thất bại thật (`FAILURE`) là đỏ tha được và đỏ sẵn ở đỉnh; huỷ, hết giờ, lỗi khác không tha | một lối sống: ô huỷ hay hết giờ ở nhánh chính không chứng gì về ô của PR |
| 3 | So ô ở ĐỈNH nhánh chính, không lùi tìm lượt gần nhất của ô — chữ của ô cơ hội | mục tiêu (ô đã ký) |
| 4 | Không đọc được bảng kiểm thì không tha | một lối sống: tha khi không đọc được là mở lệnh gộp theo lỗi mạng |
| 5 | Còn ô đang chạy thì chưa xét tha | một lối sống: ô đang chạy có thể là ô bắt buộc sắp đỏ |
| 6 | Lối theo lời ký ngoài đợt không tha | một lối sống: lối ấy không có cấu hình đợt để đọc khoá |
| 7 | Danh sách lưới rỗng bị từ chối | mục tiêu (`gop.mjs`: «Lưới của lối nhanh là CI nhánh chính — đọc nó, không dặn bằng lời») |
| 8 | Không sửa khuôn luật đợt (`mau/LUAT.md`, vùng của NM9): mã thoát của lệnh gộp không đổi nghĩa | một lối sống trong vùng đã giao |
| 9 | Tên hai khoá theo lệ của tệp (tiếng Việt không dấu, như `gop_khong_chay_lai_ci`) | mục tiêu (lệ của tệp) |

Câu chỉ chủ kho trả lời được, lên thẻ Cổng Phạm vi:

- **Phê CỘNG** hai khoá của mục 2 (ADR 0018), kèm xác nhận vòng `lenh-gop-khong-chan-vi-do-san` là ngoại lệ có tên của
  luật chiều rộng (b) (luật đợt, mục 6).
- **Trần tuổi cho nợ đỏ** (ô đỏ sẵn quá N ngày thì khoá hết tác dụng). Khuyến nghị: KHÔNG đặt ở vòng này. Trần cần lần
  ngược lịch sử nhánh chính ở mỗi lần gộp và thêm một khoá thứ ba. Nói thẳng điều đổi lại: không máy nào đếm được một lỗi
  thật lọt qua ô được tha — ô ấy đỏ cả trước lẫn sau, nên lần lọt chỉ lộ ra khi kho trả xong nợ đỏ mà ô vẫn đỏ. Lúc ấy
  dòng sự kiện (`pr`, `sha`, `tha_dinh`, `tha_o`) cho người đối chiếu ngược về từng PR đã được tha. Ngưỡng mở hạt giống
  đặt trần: từ 1 lần đối chiếu như vậy tìm ra một lỗi thật. Lối khác: đặt trần ngay — thêm một khoá, một tiêu chí, và mỗi
  lần gộp ở kho bật khoá đọc thêm lịch sử ô trên nhánh chính.

## 5. Ngoài phạm vi

- Lối gộp theo lời ký ngoài đợt (`--theo-loi`).
- So theo từng bài thử trong một ô.
- Trần tuổi nợ đỏ (trừ khi chủ kho chọn lối khác ở Cổng Phạm vi).
- Lệnh đếm của đợt in riêng số lần tha: số đọc thẳng từ `su-kien.jsonl`.
- Lõi đợt cũ gặp khoá mới thì bộ đọc ném «khoá lạ»: lời dặn nâng lõi trước khi thêm khoá là việc của NM9.
- Ô chỉ chạy trên nhánh chính (không có trên PR) không thuộc `GD1`; nó là một luồng của `GD2`.

## 6. Phép đo

Một tệp ca `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`, tên ca mở đầu bằng mã tiêu chí. Kho thử do mã sinh
trong lượt (origin trần + bản clone, git thật), thư mục đợt dựng trong kho thử, chỉ `gh` là giả: nó ghi mọi lời gọi và
trả bảng kiểm, cờ bắt buộc, bảng kiểm đỉnh nhánh chính theo kịch bản của ca — và chỉ trả bảng «đỏ sẵn» khi biến của câu
hỏi mang đúng số PR và đúng sha `origin/<nhánh chính>` của kho thử; hỏi commit khác thì trả bảng xanh. Khuôn câu trả
lời giả rút từ mẫu thật đã chụp (mục 2.1), không viết tay theo bộ đọc. Mỗi tiêu chí có ca lành và ca «-do»: ca
«-do» chạy CHÍNH hàm kiểm trên bản sao trọn `plugins/dispatch` bị tiêm một lỗi, sau khi bản lành xanh trên cùng loại kho
thử, kiểm bước tiêm đã đổi tệp, và ghim thông điệp của đúng lỗi được tiêm. Ca «khoá tắt» dựng bản gói ở gốc vòng bằng
`git archive <gốc vòng> plugins/dispatch` (trọn thư mục) và so chuỗi lời gọi cùng dòng sự kiện với cây đang kiểm.
`_acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-n` chạy đúng các ca của một tiêu chí và đòi từng tên ca có
dòng «ok». Mọi đường dẫn suy từ vị trí tệp.
