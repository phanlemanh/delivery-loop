# CHANGELOG — acceptance-gate kit

> Mỗi release một mục, nói tiếng người: đổi gì · ai bị ảnh hưởng · làm gì khi
> update. Sử chi tiết từng bản 1.x từng sống trong `description` của manifest
> (`.claude-plugin/plugin.json`); từ 2.39.0 nó được chép nguyên văn ở
> `docs/reference/su-mo-ta-plugin-toi-2-38-1.md`. Các mục số bắt đầu từ 2.13.0.
>
> Tệp này dựng lại 14/09/2026 (owner gọi tên). Bản gốc ra đời ở đợt tái lập
> 2.0.0 nhưng nằm trên một nhánh không gộp vào nhánh chính, nên lịch sử
> 2.0.0 → 2.12.0 **không** có ở đây: chuyện của mười hai mốc đó sống trong
> `_acceptance/release-<x-y-0>/contract.md` và `evidence-report.md`. Mục đầu
> tiên dưới đây là phần CHƯA phát hành.

## 3.13.0 — 01/01/2027

Mốc 3.13.0 mang tới kho tiêu thụ hai việc: **kho có danh sách tệp dài hơn 1 MiB chạy lại được trọn vòng nghiệm thu** (bản vá, hồ sơ của
chính mốc này) và **hỏi giám sát «tiến độ» thì nhận đủ mọi việc chưa gộp, việc nào đang đứng và chờ gì** (#177, hồ sơ
`gio-gop-ca-dot`, chủ kho ký). Cửa sổ từ thẻ `v3.12.0` không có hồ sơ nào khác được ký. Năm gói `acceptance-gate`, `feature-loop`,
`dispatch`, `roadmap`, `knowledge` cùng lên `3.13.0` (ba gói đầu đổi vật, `roadmap` và `knowledge` chỉ đổi số); `diagram-design` giữ
`3.0.0`. Thẻ `v3.13.0` gắn vào commit gộp của PR mốc.

**Vì sao 3.13.0** (minor, theo nếp «minor cho bề mặt mới»): #177 thêm ba lệnh của gói Điều phối `tien-do`, `cho`, `cho-xong` và khoá
`viec_chua_khai` của `tiep-tuc`. Kho không phải đổi gì để chạy tiếp. Mốc này không thêm khoá cấu hình, không đổi mặc định của khoá nào
đã có, không đổi khuôn hồ sơ.

### Lệnh của kit đọc được danh sách tệp dài hơn 1 MiB (hồ sơ `release-3-13-0`, T2)

Từ 3.12.0 trở về trước, nhiều lệnh của kit đọc đầu ra của git bằng bộ đệm mặc định 1 MiB (1 048 576 byte). Đầu ra vượt mức ấy thì lệnh
dừng với dòng `spawnSync git ENOBUFS`, hoặc coi như không đọc được gì mà không báo.

- **Ai bị ảnh hưởng:** kho mà `git ls-files -z | wc -c` in số lớn hơn 1 048 576 — cỡ mười nghìn tệp khi đường dẫn dài trung bình
  một trăm ký tự — hoặc kho có một sổ chạy vượt 1 MiB. Kho dưới cả hai mức ấy không thấy bản vá đổi gì.
- **Ba chỗ hỏng đã dựng lại được, nay chạy:**
  - Bước kiểm trước thẻ dừng ở mã 3 khi kho khai `risk_tiers.stale_scope: paths`. Vòng đang chạy vẫn trình được thẻ, nhưng máy không
    tự đẩy nhánh và chuyển PR sang sẵn sàng; phiên mở lại một hồ sơ đã chấm xong thì dừng ở câu hỏi bằng chứng còn mới hay không.
  - Bước soạn đầu vào lượt chấm dừng ở mã 2 khi hồ sơ có eval khai `carry_inputs`, nên lượt chấm không mở được.
  - Số đo sức khoẻ vòng (`loop-health.mjs --at`) đếm thiếu mà không báo: sổ chạy của một hồ sơ vượt 1 MiB thì số lượt bị hạ tầng
    đốt của hồ sơ ấy đọc thành 0; danh sách hồ sơ vượt 1 MiB thì lệnh nói không đọc được cây.
- **Vật:** 30 lời gọi git trong 26 tệp nhận trần bộ đệm 256 MiB. Ngoài chuỗi ấy và số phiên bản, bản vá không đổi dòng nào dưới `plugins/`.
- **Chặn tái phát:** một ca của bộ bài `workflows` quét mọi lời gọi git trong gói và đỏ khi có lời gọi đọc danh sách mà không đặt trần.
- **Số đo cũ:** kho có sổ chạy vượt 1 MiB sẽ thấy số lượt bị hạ tầng đốt tăng ở lần đo sau. Đó là phần trước đây đếm thiếu, không
  phải sự cố mới.
- **Giới hạn đã khai:** tám tệp để lại, có tên và lý do trong ca quét. Hai trong số đó còn chạm trần thật, bản này chưa vá:
  - `chan-lo-trinh.cjs`: kho bật `lo_trinh.chan` mà riêng danh sách dưới `_acceptance/` vượt 1 MiB thì bước kiểm hồ sơ mới của lưới
    trước-gộp còn hỏng. Tệp thuộc lõi, hạng T3, nên đi vòng riêng.
  - `ho-so-tom-tat.cjs`: kho có khoảng 25 nghìn commit trên nhánh chính trở lên thì dải tóm tắt hồ sơ ghi sai ngày bản đã chấm tới nhánh
    chính — nó ghi ngày của chính commit đã chấm, và không báo. Tệp thuộc lớp chép CI; vá nó thì mọi kho chép tay phải chép lại.

### Hỏi «tiến độ» là nhận đủ việc, đủ lý do (hồ sơ `gio-gop-ca-dot`, #177, T2)

- **Khối «tiến độ»:** giám sát chạy `tien-do`, máy in mỗi việc chưa gộp một dòng — đang chạy hay đang đứng, đứng thì chờ gì, ai gỡ được
  và từ lúc nào. Khối có cả việc ngoài sổ của đợt, đọc từ các PR đang mở, kèm giờ tải bản mới lần cuối; có dòng việc kế và dòng «Máy».
- **Giờ là của giám sát:** máy không đoán giờ gộp. Giám sát điền bằng `tien-do --dien -` ở mỗi lần được hỏi; giờ của câu trước không được
  in lại. Điền sai thì lệnh thoát 2, không in khối.
- **Khai điều đang chờ:** `cho <việc> --toi gop:<hồ sơ>` (hay `ky:`, `duyet:`) cho điều máy tự biết lúc xong, `cho <việc> --cau … --ai …`
  cho điều khác, `cho-xong <mã>` để đóng. Việc đứng mà chưa ai nói vì sao thì khối ghi đúng như thế, và `tiep-tuc` trả khoá
  `viec_chua_khai` để giám sát khai; không sinh thêm lần gọi nào.
- **Ai bị ảnh hưởng:** kho chạy đợt Điều phối, ở đợt chạy lõi bản này. Đợt chạy lõi chép từ bản trước: ba lệnh ấy in một dòng rồi thôi,
  các mặt nhìn khác giữ nguyên. Kho không chạy đợt: không đổi gì. Đợt mới tốn thêm một lần hỏi GitHub mỗi lần giám sát thức.
- **Giới hạn đã khai** (đủ danh sách ở Notes của hồ sơ, gồm mười hai mục chọn ở Cổng Bằng chứng): việc chạy một bước dài hơn 10 phút mà
  không giữ khoá thì bị coi là đứng · việc ngoài sổ coi là đang chạy tới bốn giờ sau bản ghi cuối · việc ở máy khác chưa mở PR thì không
  thấy · điều khai bằng câu mà quên đóng thì còn treo · việc đợi một hồ sơ hạng T1 đã gộp có thể mất giờ xong hoặc mang giờ của việc
  khác · chờ duyệt hay ký lại một hồ sơ từng bị rút thì dòng ghi «chưa rõ vì sao».

**Kho tiêu thụ làm gì khi nhận:**

- **Cài:** đổi ghim kit sang thẻ `v3.13.0` (khuôn GUIDE §5.3; kho có biến `KIT_TAG` thì đổi nó), cài sáu gói theo ĐÚNG THẺ `v3.13.0`
  rồi `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v3.13.0 --root <bản clone kit đã git fetch --tags>` —
  `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI. Đợt Điều phối đang chạy: nâng gói trên MỌI máy của đợt trong một cửa giữa hai lượt chấm, dừng bộ
  phát lịch (`dung`) rồi chạy lại `chay` để bản lõi mới vào `<đợt>/loi/`, và mở lại các phiên dãy. Chỉ nối lại đợt khi bộ phát lịch còn
  sống thì lõi cũ vẫn chạy; khối «tiến độ» chỉ có từ lúc lõi mới vào.
- **Lớp chép CI: không chép gì** — không tệp nào của khối INIT-CI-COPY-LIST đổi từ `v3.12.0`.
- **Lên thẳng từ `v3.11.0` trở về trước:** đọc cả mục 3.12.0 bên dưới; mốc này không thêm việc nào vào đó.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref v3.13.0` (KC1).

**Kho nhận:** một kho tiêu thụ đang chạy đợt, danh sách tệp sắp vượt mức 1 MiB. Mốc chỉ tính là «được kho nhận» khi có một commit ở
nhánh chính của một kho tiêu thụ kéo kit ở thẻ `v3.13.0`.

**Không có chiến dịch ghim lại ở mốc này** — cùng căn cứ mục 3.12.0. Hồ sơ của kho kit hoá cũ vì mốc này ở lại «bằng chứng cũ».

**Năm dòng số của luật (c)** — MỘT vòng trong mẫu số; dòng 1 máy đo (`_acceptance/release-3-13-0/do-dong-1.md`) trừ ô ghi «đếm tay»,
dòng 4–5 từ bảng vai trò của `usage-report.md`, dòng 2–3 **đếm tay, chưa xác nhận** từ sổ quyết định và dòng `round-tally`:

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `gio-gop-ca-dot` (#177, T2) | 1 g 52 (từ lần làm-xong cuối; từ trước lượt chấm 1 là 3 g 17, đếm tay) · 0 g 16 · 2 | 4 (3) | 0 | 139 867 · 25,0 / 56,3 / 18,7 | 15,2 · 14,5 |

Vòng ấy vượt trần một lượt vì chủ kho trả lại ở Cổng Bằng chứng để sửa hai lỗi ngay trong vòng. Số của bản vá vào bảng của mốc kế.
**Ký chưa gộp: 0.**

**Điều kiện tin cậy:** (i) đường phán quyết không đổi thành phần — không tệp nào của `plugins/feature-loop/workflows/` và `agents/` đổi từ
`v3.12.0`. (ii) Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** ghi được trên sổ của `gio-gop-ca-dot`, đếm tay; không đếm lượt chấm ở
kho tiêu thụ.

**Dự báo năm dòng:** #177 (hợp đồng của nó) — dòng 1 = · dòng 2 ↓ · dòng 3 = · dòng 4 ↑ nhẹ, giám sát chạy thêm lệnh khai · dòng 5 =. Bản
vá — cả năm dòng = ở kho dưới 1 MiB; ở kho vượt mức, dòng 3 đọc cao hơn trước vì hết đếm thiếu.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs
--root .` (01/01). N không tăng so mốc 3.12.0 — dòng vô hiệu cho cửa sổ này, cấm đọc thành «0 sự cố».

## 3.12.0 — 31/12/2026

Mốc 3.12.0 mang tới kho tiêu thụ hai vòng được ký sau thẻ `v3.11.0`: **giám sát của đợt chỉ được gọi khi có việc thật**
(#173) và **lượt chấm lại không giữ màu xanh hết đúng, không đánh rơi lỗi đã tìm ra** (#160). Tập hồ sơ, đối chiếu bằng
`_acceptance/release-3-12-0/chay.sh cua-so` (AC-3 của hồ sơ mốc), bằng đúng hai hồ sơ: `viec-cho-bao-dung` và
`luot-cham-khong-xanh-gia`, cả hai chủ kho ký. Sáu PR còn lại của cửa sổ (#169, #170, #171, #172, #174, #175) chỉ là tài
liệu. Không PR nào đổi vật mà không kèm hồ sơ. Năm gói `acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge`
cùng lên `3.12.0` (`acceptance-gate`, `feature-loop`, `dispatch` đổi vật; `roadmap`, `knowledge` chỉ đổi số — AC-5);
`diagram-design` giữ `3.0.0` (AC-4). Thẻ `v3.12.0` gắn vào commit gộp của PR mốc.

**Vì sao 3.12.0** (minor, máy quyết theo nếp — Cổng Phạm vi đi làn V, cửa phủ quyết mở): theo nếp «minor cho bề mặt mới»,
cửa sổ thêm khoá `suc_khoe.dot_dung_phut`, hai loại dòng sổ `dot-dung` và `xin-luot`, mục `viec-chu-kho` của chẩn đoán đợt,
khoá `viec` của `danh-thuc --json`, lệnh `yeu-cau-xong` và cờ `hoi --ho-so`. Kho không phải đổi gì để chạy tiếp nên không phải major (nếp «Vì sao 3.0.0»). Mốc này KHÔNG đổi mặc
định của khoá nào đã có, không gỡ bề mặt nào, không đổi khuôn hồ sơ.

### Giám sát của đợt chỉ được gọi khi có việc thật (hồ sơ `viec-cho-bao-dung`, #173)

Gốc: ở một đợt đang chạy của kho tiêu thụ, 81 trong 129 lần gọi giám sát là gọi thừa; chiều ngược lại, ngày 01/12 một đợt
đứng 3 giờ 36 phút mà không ai được gọi.

- **Đổi gì:**
  - *Máy tự giảm tải thì không gọi giám sát:* việc ấy tự hết khi máy nhẹ.
  - *Đợt đứng thật thì gọi:* máy báo nặng, có đơn nặng đang chờ mà không lượt nặng nào chạy, liền quá
    `suc_khoe.dot_dung_phut` phút (không khai thì 20). Gọi một lần, việc còn trong danh sách tới khi hết đứng. Không gọi khi
    đợt đang bàn giao, đang chờ đặt lại hạn mức, một đợt khác giữ khoá chấm của máy, hay chỉ còn đơn ghim lại chưa tới lượt
    gộp. Đây là phần CỘNG, chủ kho phê ở Cổng Phạm vi 29/12.
  - *Câu chỉ chủ kho trả lời được:* gọi giám sát một lần, sau đó chỉ nằm trên bảng của chủ kho; dãy đóng câu của chính nó
    bằng `yeu-cau-xong <mã>`. Dãy đã được trả lời mà quên đóng câu rồi đứng rảnh thì giám sát được gọi, một lần cho mỗi lần
    rảnh.
  - *Câu giám sát hỏi về một hồ sơ chưa ký* (`hoi … --ho-so <slug>`) tự rời bảng khi hồ sơ ấy được ký.
  - *PR chờ người bấm gộp* nằm ở bảng của chủ kho, không gọi giám sát.
  - *Chẩn đoán đợt có mục `viec-chu-kho`:* đủ câu hỏi, hộp xin quyền, nút gộp và lời báo máy đang chờ chủ kho; lời báo khi
    nối lại đợt đọc ở đó.
  - *Mở và nối lại đợt:* phiên giám sát tự mở phiên cho đúng các dãy mà chẩn đoán báo cần mở; dãy đang nghỉ, hết hàng hay còn chờ
    thì không mở. App không mở được thì in lời ghi danh và số dãy còn chờ.
  - *Tin quá hạn* in kèm lệnh đóng chạy được ngay; mỗi đơn xin lượt có một dòng `xin-luot` ghi giờ xin.
- **Ai bị ảnh hưởng:** kho chạy đợt Điều phối. Kho không chạy đợt: không đổi gì.
- **Làm gì khi update:** không phải khai gì. Thư mục đợt do bản gói cũ dựng vẫn đọc được. Muốn tắt việc gọi khi đợt đứng thì
  khai `suc_khoe.dot_dung_phut` bằng một số rất lớn.
- **Giới hạn đã khai:** lần lấy nhánh chính hỏng rồi tự thông và lần khoá được thu hồi vẫn gọi giám sát như trước (14 trong 129
  lần gọi đã đo) · đợt đứng vì đường nền của một đợt khác trên cùng máy thì luật không thấy, có thể gọi oan · máy không
  phân biệt lời chủ kho với tin của phiên khác, nên mỗi lần rảnh chỉ gọi một lần · mười hai mục bài kiểm còn lỏng ghi ở Notes
  của hồ sơ (chẳng hạn chưa ca nào giữ riêng việc máy hết nặng trong khi đơn vẫn chờ, hay lời báo máy trong mục
  `viec-chu-kho`).

### Lần mang sang không nhận màu xanh hết đúng, không đánh rơi lỗi đã tìm ra (hồ sơ `luot-cham-khong-xanh-gia`)

Phần 3.11.0 còn hở ở lần mang sang. Eval không được mang vì tệp chưa commit, vì kết quả đạt không trọn hay vì lệnh đã đổi thì có
một dòng `s4-args: <mã> không mang sang — <lý do>`.

- **Lỗi trong hợp đồng của lần bị chặn không rơi ở lần thử lại.** Mục đã qua bác bỏ được mang sang khi thử lại cùng lượt:
  mức vừa/thấp giữ lượt ở `PENDING-JUDGMENT`, mức nặng cho `REJECT`. *Được:* làn tìm lỗi không thấy lại mục thì lượt không
  còn ra `PASS`. *Mất:* mức vừa/thấp cần người phán mục, mức nặng thêm một lượt sửa, thay vì tự ra `PASS`. `--no-carry` vẫn bỏ mọi thứ mang sang, kể cả mục.
- **Chấm lại cùng lượt vì cây đổi cũng giữ lỗi trong hợp đồng.** Lần chấm ra `REJECT` hay `PENDING-JUDGMENT` mà mang nhãn
  «cây đổi trong lượt chấm» thì lần chấm lại cùng lượt mang mục của nó. *Được:* lần chấm lại không còn ra `PASS` vì làn tìm
  lỗi không thấy lại mục. *Mất:* như gạch trên.
- **Chấm lại cùng lượt vì chỉ thước đổi cũng giữ lỗi trong hợp đồng.** `REJECT` có mục vừa/thấp, bước sửa chỉ chạm phép đo:
  lần chấm lại cùng lượt mang mục ấy và ra `PENDING-JUDGMENT`. *Được:* lỗi của sản phẩm chưa ai sửa không biến mất khỏi lần
  chấm lại. *Mất:* lượt ấy cần người phán mục, thay vì tự ra `PASS`.
- **Danh sách «Trong hợp đồng» không giấu lỗi mới khi bước phân loại trả thiếu.** Khối ấy của bản findings liệt mục mang sang
  cùng mục mới đã gắn hợp đồng và đã qua bác bỏ, mỗi mục một lần; phán quyết giữ luật cũ. *Được:* người ký thấy cả mục
  mang sang lẫn mục mới ấy; mục mà bước phân loại bỏ sót không vào khối này. *Mất:* không.
- **Lệnh `config:<khoá>` viết dạng khối cũng được so khi cấu hình đổi.** Khoá của eval đọc bằng bộ đọc eval chung, nên phép so
  lệnh của 3.11.0 thấy cả lệnh viết dạng `>-` hay `|`; dòng «cmd:» trong thân một khối chữ mô tả không thay lệnh của eval.
  *Được:* lệnh mới luôn được chạy. *Mất:* eval có lệnh đổi thì chạy lại, ở cả lượt thường.
- **Tệp chưa commit và tệp tên có dấu tính là tệp đổi.** *Được:* eval có `paths` khớp tệp sửa dở, tệp chưa theo dõi hay tệp
  tên tiếng Việt không còn giữ màu xanh cũ; tệp đổi tên rồi khai `git add -N` tính cả đường gốc. *Mất:* cây còn tệp dở
  khớp `paths` thì eval ấy chạy lại; hai tệp lượt chấm tự ghi không tính.
- **Kết quả đạt không trọn không được mang khi chấm lại cùng lượt.** Eval nhiều lần chạy chỉ đạt một phần (vd 4/5) chạy lại.
  *Được:* không giữ một màu xanh lúc đạt lúc không. *Mất:* lần chấm lại sau ca ấy chạy lâu hơn.
- **Ai bị ảnh hưởng:** kho gặp một trong các ca trên. **Làm gì khi update:** không gì.
- **Giới hạn đã khai** (đủ danh sách, kèm ngưỡng ở mục nào có, trong Notes của hồ sơ): mục mà bước phân loại của lần trước bỏ sót thì không được mang
  · phép so lệnh chỉ so chữ của lệnh, không so nội dung tệp lệnh gọi mà eval không khai trong `paths`,
  cũng không so khoá `feature_loop.eval_blank_env` · eval khai
  `carry_inputs` vẫn lấy được kết quả của lần chấm có nhãn cây đổi · tệp sửa dở lúc chấm rồi trả lại thì eval vẫn được mang ·
  sang lượt kế thì mục trong hợp đồng không được mang, kể cả khi vật không đổi · mục đã sửa trước lần chấm lại vẫn được giữ,
  sai về phía chấm thêm hay hỏi thêm · `--no-carry` bỏ cả mục trong hợp đồng · thấy lại một lỗi cũ ở mức nặng hơn mà bản mới
  bị xếp ra ngoài hợp đồng hay chưa bác bỏ được, thì lỗi ấy hiện hai lần với hai mức; phán quyết vẫn chờ người (AC-6) · hai gói
  lệch phiên bản có thể làm bước tính mang sang dừng, cập nhật cả hai là hết · khi bước phân loại trả thiếu, câu
  «còn N mục chưa định đoạt» có thể ghi ít hơn danh sách, danh sách vẫn đủ · các chỗ bài kiểm còn lỏng ghi ở Notes.

**Kho tiêu thụ làm gì khi nhận:**

- **Cài:** đổi ghim kit sang thẻ `v3.12.0` (khuôn GUIDE §5.3; kho có biến `KIT_TAG` thì đổi nó), cài sáu gói theo ĐÚNG THẺ
  `v3.12.0` rồi `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v3.12.0 --root <bản clone kit đã git
  fetch --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI. Đợt Điều phối đang chạy: nâng gói trên MỌI máy của đợt trong một cửa
  giữa hai lượt chấm, rồi mở lại đợt hay nối lại để bản lõi mới vào `<đợt>/loi/`.
- **Lớp chép CI: chép lại ba tệp** — `scripts/hop-thu/cau-hinh.mjs`, `scripts/hop-thu/dot.mjs`,
  `scripts/hop-thu/hinh-dang.mjs` — chỉ khi kho khai `tin_hieu`. Các tệp còn lại của khối INIT-CI-COPY-LIST không đổi từ
  `v3.11.0`. Kho mà CI kéo trọn cây kit theo thẻ không phải chép gì.
- **Lên thẳng từ `v3.10.0`:** kho bỏ qua 3.11.0 nhận cả hai mốc một lần, nên đọc cả mục 3.11.0 bên dưới. Phần phải làm nằm ở
  đó: năm khoá nay bật khi kho không khai (chạy `so-khoa.cjs --nang --root .` để thấy khoá nào vừa bật vì mặc định, khai giá
  trị tắt nếu không muốn), và kho chép tay lớp CI thì chép thêm bốn tệp mục ấy kể. Khoá kho đã khai giữ nguyên giá trị.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref v3.12.0` (KC1). Khi
HEAD đã chứa thẻ `v3.12.0`, bốn nhóm `cua-so`, `dd-giu`, `goi-doi`, `lop-chep` của `_acceptance/release-3-12-0/chay.sh` đo tới
thẻ, không tới HEAD. Hồ sơ mốc sau chép tệp ấy rồi đổi mốc và tập cửa sổ; đừng gọi bản này để đo cửa sổ sau.

**Kho nhận** (theo lời chủ kho 31/12, «Làm gói này» — Cổng Phạm vi đi làn V, cửa phủ quyết mở): một kho tiêu thụ đang chạy
đợt, nâng trước khi mở đợt mới. Mốc chỉ tính là «được kho nhận» khi có một commit ở nhánh chính của một kho tiêu thụ kéo kit
ở thẻ `v3.12.0`.

**Không có chiến dịch ghim lại ở mốc này** — thẻ có hạn trong ngày, mà chiến dịch được đo ở mốc 3.11.0 là 6–9 giờ máy. Ba mươi
sáu hồ sơ mốc 3.11.0 để lại (danh sách ở biến `GHIM` của `_acceptance/release-3-11-0/chay.sh`) vẫn là «bằng chứng cũ», cộng
những hồ sơ hoá cũ thêm vì cửa sổ này. Kho tiêu thụ không bị ảnh hưởng; PR kit sau chạm một hồ sơ như vậy thì ghim lại riêng
nó.

**Năm dòng số của luật (c)** — HAI vòng trong mẫu số; dòng 1 máy đo (`_acceptance/release-3-12-0/do-dong-1.md`) trừ ô ghi
«đếm tay», dòng 4–5 từ bảng vai trò của `usage-report.md` mỗi hồ sơ, dòng 2–3 **đếm tay, chưa xác nhận** từ sổ quyết định và
dòng `round-tally`:

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `viec-cho-bao-dung` (#173, T2) | 14 g 33 (đếm tay, từ commit mã cuối) · 0 g 14 · 2 | 4 (3) | 1 | 198 163 · 27,2 / 51,7 / 21,1 | 14,0 · 15,4 (bị chặn) · 5,3 |
| `luot-cham-khong-xanh-gia` (#160, T3) | 50 g 27 (từ lần làm-xong đầu; từ lần cuối 15 g 19, đếm tay) · 190 g 59 · 6 | 10 (4) | 0 | 432 995 · 15,5 / 63,6 / 21,0 | 10,7 · 9,7 · 8,4 · 6,5 · 83,3 · 14,7 |

Hai vòng đều vượt trần gọi người. #173 thêm một lượt vì chủ kho trả lại ở Cổng Bằng chứng để sửa hai lỗi ngay trong vòng. #160
vượt sáu lượt: chủ kho trả lại hai lần, thu phạm vi một lần sau mốc 3.11.0, và mỗi lần phạm vi đổi là một lần duyệt lại. Phần
lớn quãng ký→gộp của #160 là thời gian PR chờ mốc này, không phải giờ máy. **Ký chưa gộp: 0.**

**Khoá đã phát hành: k/N kho bật** (N = 3 kho tiêu thụ trên máy): `suc_khoe.dot_dung_phut` mới ở mốc này, 0/3 kho khai — không
khai thì ngưỡng là 20 phút. Năm khoá của mốc 3.11.0 không đổi giá trị mặc định; số kho khai chúng đọc ở mục 3.11.0 (22/12),
lần này không đọc lại nên không ghi số mới.

**Điều kiện tin cậy:**
- **(i)** Đường phán quyết ĐỔI THÀNH PHẦN ở #160: lần chấm lại cùng lượt nhận thêm một nguồn, là lỗi trong hợp đồng của lần
  trước đã qua bác bỏ. Răng cả hai chiều: chiều đỏ là các ca mà bản trước vòng cho `PASS` còn bản này cho `PENDING-JUDGMENT`
  hay `REJECT` (AC-6, AC-11, AC-13, AC-14 của hồ sơ ấy), và mục mang sang rơi khỏi danh sách «Trong hợp đồng»
  (AC-12); chiều im là năm kho mẫu không gặp ca nào: hai bản
  cho cùng lượt, cùng eval, cùng danh sách mang sang ở cả năm, và cùng phán quyết ở bốn kho; kho thứ năm (sổ đời cũ) không so
  phán quyết (AC-9). #173 không sửa tệp nào của lượt chấm.
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** ghi được (đếm tay trên sổ quyết định của hai hồ sơ; không đếm
  lượt chấm ở kho tiêu thụ).

**Dự báo năm dòng cho thay đổi của mốc này:** #160 (design của nó) — dòng 1 = · dòng 2 ↑ nhẹ ở lượt có lỗi mức vừa hay thấp
trong hợp đồng, vì trước đó lượt ấy ra xanh giả · dòng 3 = · dòng 4 = · dòng 5 = , thêm một eval chạy lại khi eval ấy chỉ đạt
một phần. #173 (hợp đồng của nó, chỉ ở kho chạy đợt) — dòng 1 = · dòng 2 ↓ · dòng 3 = · dòng 4 ↓ vì giám sát thức ít hơn · dòng 5
=.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs
--root .` (31/12). N không tăng so mốc 3.11.0 — dòng vô hiệu cho cửa sổ này, cấm đọc thành «0 sự cố».

## 3.11.0 — 22/12/2026

Mốc I: mang tới kho tiêu thụ ba vòng sinh từ hàng 18d và issue 156 của onehub-inventory — **lượt chấm chỉ sinh khi vật
đổi** (#165), **bốn lỗi lượt chấm của issue 156** (#164) và **luật mẫu lượt chấm của dãy** (#161). Tập hồ sơ được ký sau
thẻ `v3.10.0`, đối chiếu bằng `_acceptance/release-3-11-0/chay.sh cua-so` (AC-3 của hồ sơ mốc), bằng đúng ba hồ sơ:
`luat-mau-luot-cham-cua-day` (máy thông), `va-loi-luot-cham-issue-156` và `luot-cham-chi-sinh-khi-vat-doi` (chủ kho ký).
Hai PR còn lại của cửa sổ — #159, #162 — chỉ là tài liệu (hạt giống). Không PR nào đổi vật mà không kèm hồ sơ. Năm gói
`acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` cùng lên `3.11.0` (`acceptance-gate`, `feature-loop`,
`dispatch` đổi vật; `roadmap`, `knowledge` chỉ đổi số — AC-5); `diagram-design` giữ `3.0.0` (AC-4). Cửa sổ thêm năm hạt
giống (sổ, chưa là ô). Thẻ `v3.11.0` gắn vào commit gộp của PR mốc.

**#165 ĐỔI MẶC ĐỊNH — mọi kho trả giá.** Năm khoá làn «máy bật sẵn» nay **bật khi kho không khai**, giá trị lấy từ MỘT
nguồn `plugins/acceptance-gate/lib/khoa-mac-dinh.cjs`: `feature_loop.repin_retry: 1` · `feature_loop.red_on_base: true` ·
`risk_tiers.stale_scope: paths` · `feature_loop.suites_after_evals: true` · `feature_loop.cung_luot_khi_vat_khong_doi:
true`. Trước mốc này, khoá vắng là hành vi cũ. **Kho muốn giữ hành vi cũ khai giá trị tắt tường minh** trong
`_acceptance/config.yaml`: `repin_retry: 0`, `red_on_base: false`, `stale_scope: all`, `suites_after_evals: false`,
`cung_luot_khi_vat_khong_doi: false`. Khoá kho đã khai — bật hay tắt — giữ đúng giá trị kho khai.

**Vì sao 3.11.0** (minor, máy quyết theo nếp — Cổng Phạm vi đi làn V, cửa phủ quyết mở): theo nếp «minor cho bề mặt mới»,
cửa sổ thêm lệnh `so-khoa.cjs --nang` (và `--bat <khoá,…> --write`), khoá `cung_luot_khi_vat_khong_doi`, tệp
`lib/khoa-mac-dinh.cjs` trong lớp chép CI, và đổi giá trị mặc định của năm khoá. Kho không phải đổi gì để chạy tiếp — kho
muốn giữ hành vi cũ khai thêm khoá, không sửa khuôn nào — nên không phải major (nếp «Vì sao 3.0.0»). Không gỡ bề mặt nào;
không đổi khuôn hồ sơ.

### Lượt chấm chỉ sinh khi vật đổi (hồ sơ `luot-cham-chi-sinh-khi-vat-doi`, #165)

Gốc: hàng 18d ở onehub-inventory — chín lần chấm, 0 eval mang sang, bốn bước sửa không chạm vật mà vẫn đốt lượt.

- **Đổi gì:**
  - *Mốc mang sang máy tự tính* từ `run-log.jsonl` (sha của lần chấm sạch gần nhất, kể cả lần chấm BLOCKED hạ tầng khi thử
    lại cùng lượt); stderr in `mốc mang sang <sha> — tự tính từ run-log (lượt N)`. `--carry-anchor` vẫn nhận; khai khác
    mốc máy tính thì máy in một dòng và dùng mốc máy tính. Sổ không có `sha` thì chạy lại mọi eval. SKILL bỏ luật «lượt ≥ 2
    PHẢI khai đường carry».
  - *Lần chấm xấu không làm nguồn mang sang:* lần chấm mang dòng `cay-doi` hay `thuoc-lech` bị bỏ, nguồn là lần sạch cùng
    lượt.
  - *Nhánh chính giải bằng remote:* `diffBase` là merge-base với `origin/main` khi có, `main` cục bộ khi không; stderr nói
    giải bằng nguồn nào.
  - *Mục `paths` là thư mục trần* (`tests/thu-muc`) đọc như `tests/thu-muc/**`, kèm một dòng vàng.
  - *Eval không mang sang khi thước của nó đổi:* tệp lệnh eval gọi, hay lệnh của khoá `config:` nó dùng.
  - *Chấm lại CÙNG lượt khi vật không đổi* (khoá `cung_luot_khi_vat_khong_doi`): lượt REJECT mà bước sửa sau đó chỉ chạm
    thước, hồ sơ hay cấu hình thì lần chấm kế giữ cùng lượt, một lần, không đếm vào trần ba lượt; không áp khi lượt ấy có
    lỗi nặng trong hợp đồng. Vật = lớp `vat` của `scripts/lib/phan-loai.mjs`.
  - *Sổ khoá:* làn «máy bật sẵn» đúng năm khoá trên, mỗi bộ đọc đọc qua `docKhoa` của `lib/khoa-mac-dinh.cjs`; lưới
    trước-gộp (`pre-merge-check.sh`) và lệnh xét bằng chứng cũ (`pr-san-sang.mjs --chi-xet`) đọc mặc định mới của
    `red_on_base` và `stale_scope`. Lệnh mới `so-khoa.cjs --nang`: mỗi khoá chờ quyết (làn người quyết hay chính sách, kho
    chưa khai) một dòng năm ô «khoá · lợi · đánh đổi · cách đảo · khuyến nghị»; mỗi khoá máy bật kho chưa khai một dòng
    «đang bật mặc định» kèm cách tắt; mỗi khai báo của lớp lượt chấm còn thiếu (`suite_paths`, `suites_from_ci`,
    `model_carry_cmd`) một dòng nhắc. `--bat <khoá,…> --write` ghi giá trị bật qua `config-patch.mjs`, kiểm mọi khoá trước
    khi ghi (khoá lạ thì thoát 2, không ghi khoá nào); khoá sống ở `dieu-phoi.config.json` chỉ in chỗ sửa tay. `--bat-san`
    cũ còn chạy nhưng không ghi gì.
  - *Làn sổ khoá xếp lại:* `repin_parallel_suites`, `route_out_of_contract`, `lo_trinh.chan` sang «chính sách rủi ro»;
    `gap_probe`, `gop_khong_chay_lai_ci`, `gop_tha_o_do_san` sang «người quyết» (hai khoá gộp mang nhãn khó đảo). Sổ đòi
    mọi khoá khó đảo ở làn người quyết.
  - Khối `LUAT-LUOT-CHAM` của LUAT mẫu: điều 1 nay có răng `vat-khong-doi`; chỉ điều 2, 3 còn là lời dặn.
- **Ai bị ảnh hưởng:** mọi kho nhận thẻ. Khoá kho đã khai — bật hay tắt — giữ nguyên; kho đã khai bật bốn khoá cũ mà chưa
  khai `cung_luot_khi_vat_khong_doi` thấy thêm lượt chấm cùng lượt khi vật không đổi; kho chưa khai khoá nào thấy cả năm bật
  cùng lúc. Mốc mang sang tự tính ở mọi kho.
- **Làm gì khi update:** chạy `node <gốc gói acceptance-gate>/scripts/so-khoa.cjs --nang --root .`, đọc dòng «đang bật mặc
  định», khai tắt khoá nào kho không muốn. Không phải khai `--carry-anchor` nữa.
- **Giới hạn đã ký** (Known limits, Cổng Bằng chứng 22/12): ma trận LS-7 chưa có ô «kho không khai `stale_scope`», nên cảnh
  báo đường dẫn sai ở mặc định mới chưa được bài kiểm nào đo trọn (Ngoài-1) · bản sửa chỉ thêm một tệp mã hay tệp thử mới chưa commit có
  thể bị coi là «vật không đổi» và chấm lại cùng lượt — trần ba lượt nới ra trong ca hẹp này (Ngoài-2, Ngoài-4) · ở môi
  trường in cảnh báo phụ, lưới trước-gộp có thể đọc nhầm khoá xét bằng chứng cũ và chặn gộp giả (Ngoài-3) · kho chưa có tệp
  cấu hình: bước sẵn sàng có thể báo «còn mới» trong khi lưới trước-gộp chặn — lệch về phía chặn (Ngoài-5) · dòng
  `cay-doi`, `thuoc-lech`, dòng lỗi, dòng tổng kết lượt và dòng ghim lại trong bài thử dựng tay, nên khuôn ghi thật đổi
  thì bài thử vẫn xanh (Ngoài-6, Ngoài-7) · phép quét «không tệp nào đọc thẳng năm khoá» mới chứng bắt được một trong bốn
  cách đọc sai (Ngoài-8).

### Luật mẫu của gói Điều phối về lượt chấm của dãy (hồ sơ `luat-mau-luot-cham-cua-day`, #161)

Gốc: hàng 18d của onehub-inventory — mười hai lượt chấm trong hai ngày.

- **Đổi gì:** LUAT mẫu của gói Điều phối thêm mục «Lượt chấm của dãy» (khối `LUAT-LUOT-CHAM`), đứng trước mục «Mời người ở
  cuối lượt», ba điều: (1) **chạy thử trước khi xin khoá `s4`** — từng eval `test`/`script` đúng nguyên văn lệnh, trên đúng
  commit sẽ chấm; `ui-check` và `judgment` không chạy thử, eval `long_running` không chạy thử trừ khi giám sát bảo; chạy
  thử không phải lượt chấm, không ghi `run-log.jsonl` hay `evidence/` (khối `CHAY-THU-KHONG-CHAM`, cùng thân ở khối `TRONG-DOT` của SKILL feature-loop); (2)
  **sau một lượt chấm đạt, mục ngoài hợp đồng lên thẻ trước** — chỉ câu «nâng phạm vi sửa ngay» sinh lượt mới, «ghi Known
  limits» và «mở hợp đồng mới» không; (3) **giám sát không đổi một giới hạn thành việc**. Điều 1 thì luật riêng của đợt bỏ
  được; điều 2, 3 chỉ lời chủ kho đổi được. Từ #165, điều 1 có răng `vat-khong-doi`; điều 2, 3 vẫn là lời dặn — số đo là số
  lượt chấm sau một lượt đạt, đọc từ dòng `round-tally`. Câu «KHÔNG tự chạy evals» của SKILL nay nói rõ không cấm chạy thử.
- **Ai bị ảnh hưởng:** đợt Điều phối. Không lệnh, hook hay khoá nào đổi hành vi — vòng chỉ đổi chữ của khuôn luật và một
  gạch đầu dòng của SKILL.
- **Làm gì khi update:** không phải làm gì. Chỉ đợt mở sau khi nâng nhận khuôn mới; đợt đang chạy giữ bản luật cũ. Đợt mới
  muốn bỏ điều 1 thì nói ra ở luật riêng của đợt.

### Vá bốn lỗi lượt chấm của issue 156 (hồ sơ `va-loi-luot-cham-issue-156`)

Kho onehub-inventory gửi issue 156 sau đợt chạy 20/12. Vòng này sửa bốn mục là lỗi thuần (mục 3, 5a, 5b, 1 + 4); mục 2 và
mục 6 thêm hành vi nên chờ chủ kho duyệt riêng. Với từng bản sửa, kho **không** gặp sự cố được gì, mất gì:

- **Lượt đối chứng dựng phụ thuộc bằng bản sao chép-khi-ghi (mục 3).** Mỗi `node_modules` vào worktree đối chứng
  bằng `cp -R --reflink=always`, hoặc `cp -cR` trên macOS khi cùng ổ đĩa; trần sao 60 giây cho cả lượt, tính trong
  trần tổng 480 giây; không sao được thì nối liên kết như trước. *Được:* lượt đối chứng chạy trên thư mục thật, lệnh
  ghi vào `node_modules/.cache` không chạm cây đang kiểm. *Mất:* trên máy chép-khi-ghi được, làn đối chứng (làn phụ,
  chạy song song) thêm khoảng 10–30 giây; kho trên khoảng 290 nghìn tệp đốt đủ 60 giây mỗi lượt rồi vẫn về liên kết.
- **Đỏ trên phụ thuộc liên kết thành «không so được» (mục 3).** Lệnh đỏ trên code cũ khi phụ thuộc nối liên kết hay
  không dựng được ghi `baseline: n-a` với lý do ở «Baseline khong do», và thẻ Cổng Bằng chứng nói «chạy trọn nhưng có
  lệnh không so được». *Được:* nhãn đỏ chỉ còn khi môi trường đối chứng đáng tin. *Mất:* kho có `node_modules` chạy ở
  máy không chép-khi-ghi được (Linux ext4, CI) mất nhãn đỏ của lượt đối chứng. Phán quyết không đổi.
- **Thử lại cùng lượt mang eval xanh của lần bị chặn (mục 5a).** Nguồn mang sang là lần chấm gần nhất có dòng eval;
  `carry-plan` nhận `--round` từ 1; dòng «thử lại CÙNG round» của `s4-args` in sha để khai `--carry-anchor`.
  *Được:* lần thử lại sau BLOCKED hạ tầng không chạy lại eval và bộ test đã xanh. *Mất:* không — không khai
  `--carry-anchor` thì như trước. *Trong cùng bản 3.11.0, #165 đã thay phần khai tay này:* máy tự tính mốc mang sang, không
  phải khai `--carry-anchor`.
- **Mang sang xét cả tệp đổi từ sha gốc (mục 5b).** Eval và bộ test chỉ được mang khi `paths` (hay `suite_paths`)
  không chạm tệp đổi từ neo lẫn từ sha nơi kết quả thật sự chạy. *Được:* xanh mang sang luôn chứng cho cây hiện tại.
  *Mất:* lượt delta sau ghim lại chạy lại eval có `paths` đổi giữa sha gốc và neo.
- **Eval giao diện không khai `ref` có nguồn do máy chốt (mục 1).** `s4-args` đặt `ref` bằng khoá đầu tiên trong
  `config:executors.ui-check`, `config:executors.design.ui_check`, `config:capture.ui` mà lưới đọc bằng chứng nhận.
  *Được:* báo cáo mang `verifier:` đúng, lưới không chặn. *Mất:* không — eval tự khai `ref` giữ nguyên; kho không có
  khoá nào nhận một dòng cảnh báo.
- **Tệp chạy lạc vào hồ sơ được gọi tên (mục 4).** Lời giao tác tử chấm giao diện nêu đích danh tệp chạy phải ở chỗ
  tạm; tệp chưa theo dõi mới xuất hiện dưới `evidence/` lên nhãn, log và một dòng máy chèn vào báo cáo. *Được:* người
  ký thấy tệp lạ trước khi commit hồ sơ. *Mất:* không — nhãn không chặn lượt chấm.

**Kho tiêu thụ làm gì khi nhận:**

- **Cài:** đổi ghim kit sang thẻ `v3.11.0` (khuôn GUIDE §5.3; kho có biến `KIT_TAG` thì đổi nó), cài sáu gói theo ĐÚNG THẺ
  `v3.11.0` rồi `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v3.11.0 --root <bản clone kit đã git
  fetch --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI. Đợt Điều phối đang chạy: nâng gói trên MỌI máy của đợt trong một cửa
  giữa hai lượt chấm, rồi mở lại đợt hay nối lại để bản lõi mới vào `<đợt>/loi/`.
- **Lớp chép CI: chép lại bốn tệp** — `lib/do-san-tren-nen.cjs`, `lib/khoa-mac-dinh.cjs` (MỚI — bộ đọc của
  `pre-merge-check.sh` nạp nó), `scripts/pre-merge-check.sh`, `scripts/so-khoa.cjs`. Khối INIT-CI-COPY-LIST lên 42 tệp;
  các tệp còn lại không đổi từ `v3.10.0`. Kho mà CI kéo trọn cây kit theo thẻ không phải chép gì. Bản chép thiếu
  `lib/khoa-mac-dinh.cjs` thì lưới trước-gộp đọc `stale_scope` như cũ (`all`) và in một dòng `NOTE [config]`.
- **Năm khoá bật mặc định** (đoạn mở): chạy `so-khoa.cjs --nang` để thấy khoá nào đang bật vì kho không khai, kèm cách tắt.
  Cái giá khi để bật: `repin_retry` — làn ghim lại chạy lại một lệnh đỏ một lần (thêm phút máy khi đỏ); `red_on_base` — đỏ
  có sẵn trên nhánh chính ở ô hồ sơ không chạm không chặn gộp; `stale_scope: paths` — tệp ngoài `paths` của mọi eval không
  làm bằng chứng cũ (eval thiếu `paths` thì luôn tính); `suites_after_evals` — bộ test chỉ chạy sau nhánh eval, không chạy
  khi một eval đỏ (lượt REJECT sớm hơn, đường găng dài hơn khi xanh); `cung_luot_khi_vat_khong_doi` — lượt chấm lại khi vật
  không đổi không đếm vào trần (Known limits Ngoài-2, Ngoài-4 ở trên).

**Ghi chú nâng cho onehub-inventory** (nhánh chính `d1ddb5d94`, đọc 22/12; mốc không ghi gì vào kho ấy — nâng là vòng
riêng bên đó):

1. **Nâng `KIT_TAG`** từ `v3.9.0` thẳng lên `v3.11.0` (PR #374 nâng `v3.10.0` chưa gộp — đóng nó hay đổi số trong nó là việc
   của kho). Bước này mang luôn phần của 3.10.0: hai tệp `hop-thu` của lớp chép chỉ cần khi kho khai `tin_hieu` — Inventory
   không khai, và CI của nó kéo trọn cây kit theo thẻ (`git fetch … refs/tags/$KIT_TAG`), nên không chép tay tệp nào;
   `may_phu` dạng danh sách và `loai` là tuỳ chọn. Đợt đang chạy: nâng gói trên mọi máy của đợt trong một cửa giữa hai lượt
   chấm.
2. **Chạy `so-khoa.cjs --nang`** ở gốc kho, đọc ba nhóm dòng nó in (khoá chờ quyết · khoá đang bật mặc định · nhắc khai báo).
   Inventory đã khai bật `repin_retry: 1`, `red_on_base: true`, `stale_scope: paths`, `suites_after_evals: true`; khoá
   duy nhất mới bật vì mặc định là `cung_luot_khi_vat_khong_doi`.
3. **Tự khai ba mảnh khai báo của lớp lượt chấm** mà kit không đoán thay: `feature_loop.suite_paths` (glob của từng khoá bộ
   test — vắng thì bộ test luôn chạy lại), `feature_loop.suites_from_ci` (khoá bộ test đọc từ CI thay vì chạy tại máy) và
   `feature_loop.model_carry_cmd` (dấu vân tay môi trường model — vắng thì eval model không dùng lại theo băm). Inventory
   chưa khai cả ba.
4. **Khoá đang khai tắt giữ tắt** — mặc định mới không ghi đè giá trị kho khai. Hôm nay Inventory không khai tắt khoá nào
   trong năm; muốn giữ hành vi cũ ở khoá nào thì khai giá trị tắt (đoạn mở) trước khi nâng.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref v3.11.0` (KC1).
Đối chiếu tập hồ sơ của mốc sau bằng `_acceptance/release-3-11-0/chay.sh cua-so <mốc-trước>`. Khi HEAD đã chứa thẻ
`v3.11.0`, bốn nhóm `cua-so`, `dd-giu`, `goi-doi`, `lop-chep` của hồ sơ mốc đo tới thẻ, không tới HEAD.

**Kho nhận** (theo lời chủ kho 22/12, «Cắt mốc phát hành kit cho Inventory» — Cổng Phạm vi đi làn V, cửa phủ quyết mở):
`onehub-inventory`, từ `v3.9.0`. Mốc H (3.10.0) chưa được kho nào nhận. `crm` và `onehub-quy-hang` không nhận mốc này. Mốc
chỉ tính là «được kho nhận» khi có một commit ở nhánh chính kho ấy kéo kit ở thẻ `v3.11.0`.

**Không có chiến dịch ghim lại ở mốc này** — chủ kho bỏ nó 22/12 ở cửa phủ quyết của Cổng Phạm vi (giá đo lại 6–9 giờ
máy). **Ba mươi sáu hồ sơ** của kho kit ở lại «bằng chứng cũ» tới chiến dịch của mốc kế: ba mươi ba trong ba mươi tư
hồ sơ mốc 3.10.0 để lại (`co-qua-timebox-nhom-da-xong` đã còn mới nhờ mặc định `stale_scope: paths`), hai hồ sơ của cửa sổ
hoá cũ ở commit nâng số (`luat-mau-luot-cham-cua-day`, `va-loi-luot-cham-issue-156`) và `release-3-10-0`. Danh sách rút bằng
vị từ «bằng chứng còn mới» (`pr-san-sang.mjs --chi-xet`) trên 290 hồ sơ đã ký, giữ ở biến `GHIM` của
`_acceptance/release-3-11-0/chay.sh`. Kho tiêu thụ không bị ảnh hưởng; PR kit sau chạm một hồ sơ trong danh sách thì ghim lại
riêng hồ sơ ấy.

**Năm dòng số của luật (c)** — BA vòng trong mẫu số; dòng 1 máy đo (`_acceptance/release-3-11-0/do-dong-1.md`), dòng 4–5
từ bảng vai trò của `usage-report.md` mỗi hồ sơ, dòng 2–3 **đếm tay, chưa xác nhận** từ sổ quyết định và dòng `round-tally`:

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `luat-mau-luot-cham-cua-day` (#161, T2) | 0 g 47 · 0 g 30 · 3 | 2 (3) | 2 | 226 964 · 20,9 / 67,6 / 11,5 | 33,6 · 10,6 · 4,2 |
| `va-loi-luot-cham-issue-156` (#164, T2) | 1 g 53 · 0 g 17 · 2 | 2 (3) | 1 | 153 117 · 23,5 / 63,4 / 13,1 | 5,1 · 4,7 |
| `luot-cham-chi-sinh-khi-vat-doi` (#165, T3) | 3 g 27 · 0 g 12 · 2 | 5 (4) | 0 | 109 600 · 19,5 / 64,9 / 15,6 | 8,4 · 1,6 |

Vòng #165 vượt trần T3 một lượt gọi người: Cổng Phạm vi trình hai lần (13:03Z và 13:23Z, 21/12 — trình lại khi nghĩa đổi,
hạt giống `2026-12-21-hat-giong-trinh-lai-cong-pham-vi-khi-nghia-doi`). Dòng 3: lượt bị đốt của #161 và #164 là ca P161 không
dựng được thẻ của chính hồ sơ, và một lượt BLOCKED vì lệnh vượt giờ dưới tải máy. **Ký chưa gộp: 0.**

**Khoá đã phát hành: k/N kho bật** (N = 3 kho tiêu thụ trên máy, nhánh chính 22/12, khai tường minh): `repin_retry` 2/3
(Inventory, crm) · `red_on_base` 2/3 (Inventory; crm bằng tên cũ `do_san_tren_nen`) · `stale_scope: paths` 2/3 (Inventory,
crm) · `suites_after_evals` 1/3 (Inventory) · `cung_luot_khi_vat_khong_doi` 0/3. Sau khi kho nhận thẻ, cả năm bật ở mọi kho
không khai tắt — không kho nào khai tắt hôm nay. Thẻ kit đang ghim: Inventory `v3.9.0` · Quỹ hàng `v3.0.0` · crm không có
biến `KIT_TAG` trên CI.

**Điều kiện tin cậy:**
- **(i)** Đường phán quyết KHÔNG đổi thành phần: thứ tự tìm lỗi → phản bác → REJECT giữ nguyên. #164 CÓ sửa
  `acceptance-verify.js` — cách dựng phụ thuộc của lượt đối chứng, nhãn «không so được», và lời nêu tên tệp lạ trong hồ sơ —
  chỉ chạm nhãn, sổ chạy và chữ của báo cáo; phán quyết và danh sách mục giống nhau ở mọi biến thể đo (AC-8 của
  `va-loi-luot-cham-issue-156`). #165 và #161 không sửa tệp ấy. #165 đổi mặc định của lưới trước-gộp, đo cả hai chiều (mặc định bật ·
  khai `all`/`false` thì như trước vòng — AC-11 của hồ sơ ấy).
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** ghi được.

**Dự báo năm dòng cho thay đổi của mốc này** (từ design của #165): dòng 1 — làm-xong→ký ↓, ký→gộp = · dòng 2 ↓ (thẻ «Lối
ra» chỉ khi bước sửa chạm vật) · dòng 3 ↓ (đỏ không do vật không thành lượt) · dòng 4 ↓ và dòng 5 ↓ (eval xanh mang sang,
lần chấm lại chỉ chạy eval chưa xanh). Kho khai tắt cả năm khoá: cả năm dòng =.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs
--root .` (22/12). N không tăng so mốc 3.10.0 — dòng vô hiệu cho cửa sổ này, cấm đọc thành «0 sự cố».

## 3.10.0 — 19/12/2026

Mốc H: mang tới kho tiêu thụ việc nhiều máy phụ và bộ suite của lượt chấm chạy ở máy phụ (#153), cùng bản sửa chẩn đoán
lệnh chờ bọc lại (#154) — cả hai sinh từ đợt `dieu-phoi-studio` của onehub-inventory. **Cửa sổ không có hồ sơ được ký** sau
thẻ `v3.9.0` — tập đối chiếu bằng `_acceptance/release-3-10-0/chay.sh cua-so` (AC-3 của hồ sơ mốc) là tập rỗng. Ba PR: #152
chỉ là tài liệu (năm hạt giống gặp ở mốc 3.9.0); **#153 và #154 đổi vật mà không kèm hồ sơ** — ca kiểm viết trước (đỏ rồi
xanh trong lịch sử nhánh), CI xanh, chủ kho cho gộp theo lời («gộp và nâng ngay» cho #153, «Cho gộp #154 cùng bản phát
hành», 19/12), nhưng không hợp đồng, không lượt chấm, không chữ ký Cổng Bằng chứng cho hai vật ấy. Mốc không chấm lời hứa
của chúng theo tiêu chí; lượt chấm của mốc chỉ chạy lại bộ test của kho, thêm bộ test gói Điều phối tại máy. Năm gói
`acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` cùng lên `3.10.0` (`dispatch`, `feature-loop`,
`acceptance-gate` đổi vật; `roadmap`, `knowledge` chỉ đổi số — AC-5); `diagram-design` giữ `3.0.0` (AC-4). Cửa sổ thêm bảy
hạt giống (sổ, chưa là ô). Thẻ `v3.10.0` gắn vào commit gộp của PR mốc.

**Vì sao 3.10.0** (minor, máy quyết theo nếp — Cổng Phạm vi đi làn V, cửa phủ quyết mở): theo nếp «minor cho bề mặt mới»,
cửa sổ thêm dạng danh sách của `may_phu`, khoá con `loai`, cờ `--xuat-xu` của `may-phu.mjs`, khoá args `mayPhuS4` của lượt
chấm và trường run-log `may_chay`. Kho không khai chúng chạy như bản trước. Không gỡ bề mặt nào; không đổi khuôn hồ sơ.

### Nhiều máy phụ, và bộ suite của lượt chấm trên máy phụ (hạt giống `2026-12-19-hat-giong-nhieu-may-phu-va-s4-tren-may-phu`)

- **Đổi gì:** `may_phu` trong `dieu-phoi.config.json` của gói đợt nhận thêm danh sách 1–4 máy; máy thứ i giữ khe
  `phu`, `phu-2`, `phu-3`, `phu-4`, mỗi máy một khoá máy, máy chết bị bỏ qua riêng. Khoá con `loai` (vắng = ghim lại +
  đường nền) cho phép một máy nhận cả đơn chấm `s4`: khi ấy lượt chấm vẫn chạy ở phiên trên máy chính, nhưng bộ suite
  (và lệnh chạy-riêng) được kit tự bọc qua `may-phu.mjs --xuat-xu` để chạy ở máy phụ; khoá `s4` của máy chính để trống
  cho lượt chấm thứ hai. Dòng run-log của bộ suite mang `may_chay` (máy nào chạy). `may-phu.mjs` có cờ mới `--xuat-xu`.
- **Ai bị ảnh hưởng:** đợt có máy phụ thứ hai, hoặc muốn chấm trên máy phụ. Đợt khai một object không `loai` thấy y như
  cũ (khe, lệnh chờ, sổ đo); lượt chấm không có `mayPhuS4` cho lời gọi tác tử và run-log trùng từng byte bản trước.
- **Làm gì khi update:** không gì. Muốn dùng: đổi `may_phu` thành danh sách, thêm `"loai": ["ghim-lai", "duong-nen",
  "s4"]` cho máy muốn nhận lượt chấm (cài cùng bản kit trên máy ấy, và dựng ở đó thứ bộ suite cần mà git không theo dõi,
  như `.env.local`, qua `lenh_chuan_bi`), rồi chép phần mới của LUAT mẫu vào LUAT của đợt (một câu về khe `phu`, `phu-2`…
  và một mục «Lượt chấm ở máy phụ»).

### Lệnh bọc máy phụ chạy từ bản lõi của đợt gửi đúng đường gói (sửa lỗi gặp ở đợt studio 19/12)

- **Đổi gì:** `may-phu.mjs` chạy từ `<đợt>/loi/` từng gửi sang máy phụ đường `dung-cay.mjs` của máy chính, nên mọi lượt
  trên khe phụ hỏng «thiếu …/loi/dung-cay.mjs trên máy phụ» và chạy lại ở máy chính. Nay đường lấy từ
  `loi/PHIEN-BAN.json` (gói đã cài), theo `$HOME` của máy phụ. Soát máy phụ lúc mở đợt đọc cùng đường (`kichBanSoat` gọi
  cùng `thuMucGoi`).
- **Ai bị ảnh hưởng:** đợt có `may_phu` mà lượt ghim lại / đường nền gọi lệnh bọc từ `loi/`.
- **Làm gì khi update:** không gì; mở lại đợt (hay nối lại) để bản lõi mới vào `loi/`.

### Chẩn đoán nhận lệnh chờ bọc trong `bash -c` (sửa lỗi gặp ở đợt studio 19/12, hạt giống `2026-12-19-hat-giong-lenh-cho-boc-lai-bi-bao-giang-lai`)

- **Đổi gì:** thợ hay bọc lệnh chờ của `xin` trong `giu-nhip.mjs -- bash -c '…'` và viết lại bộ lọc jq bằng nháy kép đã
  thoát; jq vẫn chờ đúng, nhưng dòng lệnh của tiến trình mang `.phien==\"<dãy>\"` nên chẩn đoán báo dãy mất nhịp và mời
  «giăng lại lệnh chờ» dù dãy đang chờ (dãy U, trước đó L và A). Nay chẩn đoán bỏ `\` khỏi dòng lệnh trước khi so; lệnh chờ
  `xin` in không đổi một byte.
- **Ai bị ảnh hưởng:** đợt Điều phối mà thợ bọc lại lệnh chờ. Đợt chạy lệnh chờ nguyên văn thấy y như cũ.
- **Làm gì khi update:** không gì; mở lại đợt (hay nối lại) để bản lõi mới vào `loi/`.
- **Giới hạn đã khai:** chẩn đoán vẫn nhận lệnh chờ bằng chữ trên dòng lệnh — đây là hình dạng thứ hai của cùng lớp lỗi
  (lần đầu: Ngoài-1 của hạt giống 09/12). Nghiệm đúng tầng (lệnh chờ tự ghi dấu sống) mở khi gặp hình dạng thứ ba.

**Kho tiêu thụ làm gì khi nhận:**

- **Cài:** đổi ghim kit sang thẻ `v3.10.0` (khuôn GUIDE §5.3; kho có biến `KIT_TAG` thì đổi nó), cài sáu gói theo ĐÚNG THẺ
  `v3.10.0` rồi `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v3.10.0 --root <bản clone kit đã git
  fetch --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI. Đợt Điều phối đang chạy: nâng gói trên MỌI máy của đợt (máy chính và
  từng máy phụ) trong một cửa giữa hai lượt chấm, rồi mở lại đợt hay nối lại để bản lõi mới vào `<đợt>/loi/` — máy phụ
  chạy `dung-cay.mjs` từ gói đã cài của chính nó, nên lệch số giữa hai máy là lệch hành vi.
- **Lớp chép CI: chép lại hai tệp, chỉ khi kho khai `tin_hieu`** — `scripts/hop-thu/cau-hinh.mjs`, `scripts/hop-thu/hinh-dang.mjs`
  (bản sao từng byte của tệp gói Điều phối; hằng `CAC_KHE_PHU` dời về `cau-hinh.mjs`). Các tệp còn lại của khối
  INIT-CI-COPY-LIST không đổi từ `v3.9.0`, không có tệp mới. Kho không khai `tin_hieu` bỏ qua hai tệp này.
- **Hành vi khi không khai gì:** không đổi — đợt khai `may_phu` một object không `loai` giữ khe, lệnh chờ và sổ đo; lượt
  chấm không có `mayPhuS4` cho lời gọi tác tử và run-log trùng từng byte bản trước.
- **Khoá mới và cái giá khi bật:** `may_phu` dạng danh sách — mỗi máy một khe và một khoá máy, máy chết bị bỏ qua riêng; giá là
  phải cài cùng bản kit trên mọi máy. `loai: [..., "s4"]` — bộ suite của lượt chấm chạy ở máy phụ, khoá `s4` máy chính để
  trống cho lượt thứ hai; giá: (i) suite cần lane cơ sở dữ liệu không chạy được ở máy phụ (máy phụ không tự dựng lane; đo
  trên 109 lượt chấm của onehub-inventory, ba lệnh suite không cần lane, chiếm 86,8 % thời gian chấm); (ii) hai lượt chấm
  đồng thời chạy eval trên cùng lane của máy chính (47 lệnh eval trên 7 lane ở onehub-inventory) — chưa có răng, ngưỡng mở
  là một lượt đỏ vì va lane; (iii) thứ git không theo dõi mà suite cần (vd `.env.local`) phải dựng ở máy phụ qua
  `lenh_chuan_bi`. Chép phần mới của LUAT mẫu (khe nhiều máy phụ, lượt chấm ở máy phụ) vào LUAT của đợt.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref v3.10.0` (KC1).
Đối chiếu tập hồ sơ của mốc sau bằng `_acceptance/release-3-10-0/chay.sh cua-so <mốc-trước>`. Khi HEAD đã chứa thẻ
`v3.10.0`, bốn nhóm `cua-so`, `dd-giu`, `goi-doi`, `lop-chep` của hồ sơ mốc đo tới thẻ, không tới HEAD.

**Kho nhận** (theo lời chủ kho ở phiên G 19/12 — Cổng Phạm vi đi làn V, cửa phủ quyết mở): `onehub-inventory`, nâng từ
`v3.9.0` lên `v3.10.0` cho đợt `dieu-phoi-studio` (Studio và hai máy mini). `crm` và `onehub-quy-hang` không nhận mốc này. Mốc
chỉ tính là «được kho nhận» khi có một commit ở nhánh chính kho ấy kéo kit ở thẻ `v3.10.0`.

**Không có chiến dịch ghim lại ở mốc này** — chủ kho bỏ nó 19/12 để có thẻ sớm (cửa phủ quyết của Cổng Phạm vi). Danh
sách đã rút bằng quan hệ — vị từ «bằng chứng còn mới» (`pr-san-sang.mjs --chi-xet`) đo ở thẻ `v3.9.0` (286 hồ sơ đã ký, 34 còn
mới) và ở commit nâng số `2ddd45a2` (0 còn mới): **ba mươi tư hồ sơ** (ba mươi ba của chiến dịch 3.9.0 và chính
`release-3-9-0`) ở lại «bằng chứng cũ» tới chiến dịch của mốc kế (`_acceptance/release-3-10-0/chay.sh`, biến `GHIM`). Kho tiêu
thụ không bị ảnh hưởng; PR kit sau chạm một hồ sơ trong danh sách thì ghim lại riêng hồ sơ ấy.

**Năm dòng số của luật (c)**: mẫu số RỖNG — cửa sổ không có vòng nào mang hồ sơ, nên năm dòng không có hàng và không có số
trung vị nào để so với Mốc G. Ghi riêng, ngoài mẫu số, cho PR đổi vật không qua vòng: #153 mở → gộp **1 g 21** (02:51Z →
04:12Z, 19/12, đọc từ `gh pr view 153`); #154 mở → gộp **0 g 48** (04:12Z → 05:00Z, `gh pr view 154`); mỗi PR 0 lượt chấm, 0 chữ ký; lượt gọi người là lời giao
và hai câu cho gộp ở phiên G — **đếm tay, chưa xác nhận** từ phiên chat; token và phút máy của hai PR không đo (không có
`usage-report.md`). **Ký chưa
gộp: 0.**

**Khoá đã phát hành: k/N kho bật** (N = 3 kho tiêu thụ trên máy, nhánh chính 19/12): `may_phu` dạng danh sách và `loai` 0/3 —
mười lăm `dieu-phoi.config.json` đã commit (Inventory 3, crm 8, Quỹ hàng 4), chỉ `dot-studio` của Inventory khai `may_phu`,
ở dạng object một máy không `loai`. Thẻ kit đang ghim: Inventory `v3.9.0` · Quỹ hàng `v3.0.0` · crm không có biến `KIT_TAG`
trên CI.

**Điều kiện tin cậy:**
- **(i)** Đường phán quyết KHÔNG đổi thành phần: `acceptance-verify.js` chỉ thêm lớp bọc lệnh suite qua máy phụ khi args mang
  `mayPhuS4` và trường `may_chay`; thứ tự tìm lỗi → phản bác → REJECT giữ nguyên. Răng: ca kiểm của #153 (`may-phu-s4.test.mjs`)
  ghim lời gọi tác tử và run-log trùng từng byte khi không có `mayPhuS4` — chiều im; chiều đỏ là ca bọc khi có.
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** ghi được — cửa sổ không có lượt chấm nào.

**Dự báo năm dòng cho thay đổi của mốc này** (đợt bật `loai: s4` trên máy phụ): dòng 1 — nửa ký → gộp ↓ (khoá `s4` máy chính
rảnh cho lượt thứ hai, bớt xếp hàng) · dòng 2 = · dòng 3 ↑ có thể (thêm một lớp hạ tầng: ssh, máy phụ chết — kit rơi về máy
chính) · dòng 4 = · dòng 5 ↓ ở đường găng của máy chính (đo: phần dời sang máy phụ là 86,8 % thời gian chấm ở Inventory).
Đợt không bật: cả năm dòng =.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs
--root .` (19/12). N không tăng so mốc 3.9.0 — dòng vô hiệu cho cửa sổ này, cấm đọc thành «0 sự cố».

## 3.9.0 — 15/12/2026

Mốc G: bốn vòng sửa kit của Cổng Đáng 14/12, mỗi vòng neo vào một ca thật của Inventory, đã gộp vào nhánh chính sau thẻ
`v3.8.0`. Có **bốn hồ sơ được ký** trong cửa sổ — tập đối chiếu bằng `_acceptance/release-3-9-0/chay.sh cua-so` (AC-3 của
hồ sơ mốc): `muc-trong-hop-dong-chan-pass` (#145) · `luoi-sau-chu-ky-chan-oan` (#147) · `eval-chay-dung-moi-truong`
(#148) · `co-diem-re-nhanh-doc-vai` (#149). Cả bốn do chủ kho ký; không hồ sơ nào máy thông. **Không PR nào đổi vật mà
không kèm hồ sơ.** Sáu PR còn lại của cửa sổ chỉ là tài liệu và ô: #139, #140, #141, #142, #143, #144 — năm ô mở rồi qua
Cổng Đáng 14/12, bốn ô làm, ô `phat-lich-chet-co-nguoi-thay` xếp về hạt giống
`2026-12-14-hat-giong-phat-lich-chet-co-nguoi-thay`; cửa sổ thêm mười hạt giống (sổ, chưa là ô). Năm gói `acceptance-gate`,
`feature-loop`, `dispatch`, `roadmap`, `knowledge` cùng lên `3.9.0` (`acceptance-gate`, `feature-loop` đổi vật; `dispatch`,
`roadmap`, `knowledge` chỉ đổi số — AC-5); `diagram-design` giữ `3.0.0` vì thư mục của nó không đổi từ thẻ trước (AC-4).
Thẻ `v3.9.0` gắn vào commit gộp của PR mốc.

**Vì sao 3.9.0** (minor, máy quyết theo nếp — Cổng Phạm vi đi làn V, cửa phủ quyết mở): theo nếp «minor cho bề mặt mới»,
cửa sổ thêm ba khoá bật theo lựa chọn — `tep_chu_ho_so`, `feature_loop.eval_blank_env`, `dev_server.login` — và trường eval
`chay_rieng`. Kho không khai chúng chạy như bản trước, TRỪ các đổi hành vi không qua khoá ở «Kho tiêu thụ làm gì khi nhận» —
trong đó một đổi hành vi mặc định đổi phán quyết, không có khoá tắt (`PENDING-JUDGMENT`). Không gỡ bề mặt nào; không đổi
khuôn hồ sơ.

### Cờ «tệp lệnh tự tính điểm rẽ nhánh» nhận lời gọi, không nhận chữ (hồ sơ `co-diem-re-nhanh-doc-vai`, T3)

- **Đổi gì:** phép kiểm tổ tiên (`--is-ancestor`, `--independent`) không còn lên cờ; `--fork-point`, `--octopus` vẫn lên ·
  chữ trong thông điệp, chú thích cuối dòng, khối `/* */`, chuỗi `merge-base` không đứng đầu lời gọi và khoá đối tượng không
  lên cờ · eval mà tệp lệnh nhập ĐÚNG TÊN một hàm tính điểm rẽ từ tệp cùng thư mục (hay thư mục con) nay lên cờ; dòng
  `s4-args`, dòng thẻ và lý do ở bảng điều kiện nêu «qua hàm <hàm> của <tệp>», bản trích thẻ thêm khoá `qua`. Ca trực tiếp:
  chữ như trước từng byte. Cờ vẫn chỉ đọc — không phán quyết nào đổi.
- **Ai bị ảnh hưởng:** kho có tệp lệnh gọi hàm phụ tính điểm rẽ — số dòng vàng có thể TĂNG (đo S1: onehub-inventory 157 → 191;
  kho kit 710 → 660). Ca so tương đối (điểm rẽ là cây được đo) VẪN mang cờ — phân vai ngoài vòng, về hạt giống
  `docs/plans/2026-11-28-hat-giong-dua-moc-so-cho-lenh.md`. Giới hạn đã khai: lời gọi không phải git mà chuỗi đầu là
  `merge-base` (`.includes('merge-base')`) vẫn lên cờ; không theo nhập hai tầng, `../`, `source` của shell, nhập của Python,
  tiến trình con; cờ vẫn theo tệp (tệp chạy chung có ca tính điểm rẽ làm mọi eval gọi nó mang cờ).
- **Kho tiêu thụ làm gì khi nhận:** không bắt buộc. Muốn xem trước số cờ đổi trên hồ sơ đã ký của kho: từ bản kit chạy
  `node _acceptance/co-diem-re-nhanh-doc-vai/rang/dem-co.mjs --root <kho>`. Dòng vàng mới «qua hàm …» ở ca mốc chiều đỏ → đưa
  mốc so vào lệnh (đối số hay sha ghim) thay vì gọi hàm tính điểm rẽ lúc chạy.
- **Giới hạn đã khai** (Cổng Bằng chứng 15/12): chủ kho ký kèm một mục trong hợp đồng còn mở (AC-3) — tệp nhập viết hàm
  mũi tên một dòng không dấu chấm phẩy rồi lấy điểm rẽ nhánh ở cấp tệp thì cờ có thể không hiện, hoặc gắn nhầm vào hàm ấy.
  Known limits: cờ còn báo oan ở vài kiểu kiểm chuỗi dùng chữ làm từ khoá tìm (Ngoài-1), thông điệp bắt đầu bằng lệnh git
  (Ngoài-2), thông điệp nhiều dòng nhắc tên lệnh (Ngoài-9), chú thích có chữ về điểm rẽ ở vài loại tệp ít gặp — trước đây
  không báo (Ngoài-3, 11), tệp ở thư mục con hay cờ chỉ nêu tên tệp (Ngoài-10); cờ còn sót khi một mẫu tìm có ký tự đặc biệt
  đứng trước lệnh thật (Ngoài-4), khi lệnh ghép từ nhiều đoạn chữ (Ngoài-7), khi lời gọi có tiền tố đặt biến hay bọc
  timeout (Ngoài-8); sáu mục về độ chắc của phép kiểm và bộ đếm trước/sau (Ngoài-5, 6, 12, 13, 14, 16). Ngoài-15 chủ kho
  chọn «chấp nhận, không sửa».

### Eval chạy đúng môi trường kho đã khai (hồ sơ `eval-chay-dung-moi-truong`, T2)

- **Đổi gì:** ba khai báo mới, **đều bật theo lựa chọn** — kho không khai thì lượt chấm và làn ghim lại như trước từng
  byte.
  - **`feature_loop.eval_blank_env: [TÊN, …]`** (`_acceptance/config.yaml`): lệnh eval `test`/`script` chạy với các biến
    ấy **gán rỗng, không xoá** (xoá thì bộ nạp `.env` điền lại giá trị từ tệp) — ở cả ba đường của lượt chấm (thường ·
    lệnh dài · đường nền, để hai bên so cùng môi trường) và ở làn ghim lại. Dòng run-log của eval máy mang `env_trong`,
    dòng `repin` mang `evals_env_trong`. Bộ test không đổi (làn ghim lại giữ `repin_ci_blank_env` cho bộ test). Tên sai
    khuôn hay giá trị không phải danh sách → `s4-args` dừng nêu khoá và giá trị. Không khai mà gốc kho có `.env` hay
    `.env.local` → `s4-args` in một dòng cảnh báo và báo cáo bằng chứng mang một dòng do máy chèn: «lệnh eval chạy với
    môi trường của phiên chấm — kho chưa khai feature_loop.eval_blank_env».
  - **Trường eval `chay_rieng: true`** (`evals.yaml`, eval `test`/`script`): hồ sơ tự nói eval dựng tài nguyên chung (cơ
    sở dữ liệu thử, thư mục tạm, cổng) — lệnh của nó vào chuỗi chạy riêng đã có, tuần tự và sau mọi lệnh máy khác, cùng
    chỗ với eval trong `feature_loop.model_evals`. Chỉ nhận `true`/`false`. Kit chỉ cấp thứ tự; dựng và đặt tên cơ sở dữ
    liệu vẫn là lệnh của kho.
  - **`dev_server.login: <đường tương đối gốc kho>`**: con trỏ tới một tệp của kho mô tả lối đăng nhập thử (hàm thử,
    người dùng gieo, hộp thư thử trên máy cục bộ) — khoá và tệp không chứa mã hay bí mật. Hồ sơ có eval ui-check thì lời
    gọi người chấm giao diện thêm một dòng bảo đọc tệp ấy để đăng nhập; tệp không có → `s4-args` dừng nêu khoá.
- **Ai bị ảnh hưởng:** chỉ kho khai một trong ba khai báo. Kho không khai mà gốc kho có `.env`/`.env.local`: thêm một
  dòng cảnh báo ở lượt chấm và một dòng trong báo cáo, phán quyết không đổi. Ca thật: onehub-inventory 14a lượt 1
  (`DATABASE_URL` từ `.env.local` làm eval đỏ), PR #204 và #221 (hai eval song song đụng tên).
- **Kho tiêu thụ làm gì khi nhận:** không bắt buộc. Kho có lệnh eval tự nạp `.env.local` mà CI chạy không có biến đó thì
  khai `feature_loop.eval_blank_env: [DATABASE_URL]`; eval dùng chung cơ sở dữ liệu thử thì khai `chay_rieng: true`; kho
  có tệp mô tả đăng nhập thử thì khai `dev_server.login`.
- **Giới hạn đã khai** (Known limits chọn ở Cổng Bằng chứng 15/12): eval có lệnh trùng lệnh bộ test chạy trong khung bộ
  test ở lượt chấm (biến không gán rỗng) còn làn ghim lại chạy nó với biến gán rỗng — hai lần chấm có thể lệch nhau, và
  không phép kiểm nào giữ cách xử lý ca ấy (Ngoài-1, 6); dòng ghim lại đỏ không ghi rằng eval đỏ đã chạy với biến gán rỗng
  (Ngoài-2); vừa khai khoá, làn ghim lại có thể dùng lại kết quả eval model cũ (tối đa bảy ngày) dù kết quả ấy chạy khi biến
  còn lọt (Ngoài-4); một hàng kiểm khai sai dạng chưa chứng thông điệp lỗi nêu đúng giá trị người khai (Ngoài-5). Ngoài-3
  chủ kho chọn «mở hợp đồng mới»; hạt giống `2026-12-15-hat-giong-mang-sang-sau-khi-khai-bien-rong`, sổ, chưa là ô.

### Lưới sau chữ ký không chặn oan (hồ sơ `luoi-sau-chu-ky-chan-oan`, T3)

- **Đổi gì:** bốn chỗ sau chữ ký mà một lưới của kit chặn hay để lọt một thứ khi vật của hồ sơ không đổi.
  - **Móc trước khi đẩy nhận lớp «đã ký, chờ ghim lại».** Hồ sơ đã ký vừa gộp nhánh chính không còn bị chặn đẩy — với điều
    kiện mọi tệp bằng chứng cũ có nội dung ở cây gộp trùng đỉnh nhánh chính (nhánh không tự đổi vật nào sau ký). Móc in
    khối dưới «dở theo thiết kế» với nhãn `[da-ky-cho-ghim-lai]` và lối ra: ghim lại hồ sơ rồi đẩy commit ghim lại. **CI
    vẫn chặn gộp** với cùng dòng bằng chứng cũ tới khi ghim lại xong. Nhánh tự đổi vật sau ký, hay hồ sơ chưa ký: như trước.
  - **Lệnh commit và đẩy viết một dòng** bị móc chặn thì lời chặn thêm một dòng bảo tách thành hai lệnh (móc xét cây
    TRƯỚC commit). Lệnh đẩy đơn: chữ như trước từng byte.
  - **Khoá mới `tep_chu_ho_so`** (cấp gốc `_acceptance/config.yaml`): tên tệp chữ riêng của kho ở gốc thư mục hồ sơ —
    PR chỉ đổi chúng không kéo hồ sơ đã ký vào xét bằng chứng cũ. Mục phải là tên tệp trơn, không trùng tệp khuôn vật của
    kit; mục sai bị bỏ kèm một dòng NOTE gọi tên. Lưới đọc khoá ở nhánh chính; eval có `paths` phủ tệp thì tệp vẫn là vật.
    **Kho không khai: không đổi byte nào.**
  - **Luật cross-layer đọc mọi mã** trong `criterion` dạng danh sách, không chỉ mã đứng đầu (ca PR #219); `AC-1` vẫn
    không khớp `AC-16`.
  - Ở kho khai `risk_tiers.stale_scope: paths`, lượt chấm (`s4-args`) và thẻ Cổng Bằng chứng **cảnh báo** khai `paths`
    làm CI sau ký coi mọi vật đổi là cũ — mục sai dạng, hay eval `judgment`/`ui-check` thiếu `paths` mà không tự khai
    `not-run` (ca 14a, PR #217). Không chặn. Kho để mặc định không chạy bộ lọc này nên không thấy cảnh báo.
- **Ai bị ảnh hưởng:** kho bật `feature_loop.pre_push_premerge` (móc). Kho có eval `backend-effect` khai `criterion` dạng
  danh sách: một dòng VIOLATION giả có thể biến mất; không hồ sơ nào thêm dòng đỏ. Khoá `tep_chu_ho_so` chỉ đổi hành vi ở
  kho khai nó. Kho khai `stale_scope: paths` mà có eval thiếu `paths` hay mục sai dạng: thêm một dòng cảnh báo ở lượt
  chấm và một cờ vàng trên thẻ.
- **Kho tiêu thụ làm gì khi nhận:** không cần làm gì. Kho ghi tệp đo riêng vào hồ sơ đã ký (onehub-inventory:
  `so-do-vong.json`) thêm một dòng `tep_chu_ho_so: [so-do-vong.json]`.
- **Giới hạn đã khai** (Known limits chọn ở Cổng Bằng chứng 15/12): luật cross-layer tách mã theo mọi dấu phẩy, nên một
  chú thích có dấu phẩy nhắc tên tiêu chí khác có thể làm tiêu chí ấy được coi là đã đo (Ngoài-5); khai `tep_chu_ho_so`
  thành một giá trị đơn thay vì danh sách thì bị bỏ qua mà không có dòng nhắc (Ngoài-6); không bài kiểm nào đo cờ vàng khai
  sai dạng thật sự hiện trên thẻ Cổng Bằng chứng (Ngoài-8); năm mục về độ chắc của bài kiểm (Ngoài-1, 2, 3, 7, 9). Ngoài-4 —
  ghim lại dời mốc của ca kiểm neo vào `verified_commit` — chủ kho chọn «mở hợp đồng mới»; hạt giống
  `2026-12-15-hat-giong-ghim-lai-doi-moc-cua-ca-kiem-neo-verified-commit`, sổ, chưa là ô.

### Mục trong hợp đồng chưa định đoạt không còn để PASS đi qua (hồ sơ `muc-trong-hop-dong-chan-pass`, T2)

- **Đổi gì:** lượt chấm còn **mục trong hợp đồng mức vừa hoặc thấp** (lỗi thật trên một tiêu chí đã duyệt, đã qua bác
  bỏ) nay ra **`PENDING-JUDGMENT`** — chờ người quyết — thay vì `PASS`. Mục mức nặng vẫn `REJECT` như cũ; mọi lối phán
  quyết khác (lệnh đỏ, mục chặn, phân loại hỏng, không mục) giữ nguyên từng byte. Báo cáo mang một dòng do máy chèn:
  «còn N mục trong hợp đồng chưa định đoạt — người quyết ở Cổng Bằng chứng». Vì bộ thông máy chỉ nhận `PASS`, hồ sơ như
  thế không còn tự sang `machine-cleared`.
- **Ở Cổng Bằng chứng:** thẻ in khối «Trong hợp đồng» (tên · tệp · AC) ở hồ sơ `verified` và cả `machine-cleared`, tiêu
  đề nêu hai lối của người — **trả lại để máy sửa** · **ghi giới hạn rồi ký**. Câu cũ «chỉ lỗi mức nặng mới kéo phán quyết
  về trả lại» đã bỏ. Hồ sơ có chữ ký người giữ thẻ như trước.
- **Lần chạy lại không làm rơi mục:** lần chấm lại — cùng lượt sau `BLOCKED` hay lượt kế — mang mọi mục ngoài hợp đồng
  của lần chấm gần nhất đã tới bước phân loại, kể cả mục mới của lần `BLOCKED`; lượt có hai lần chấm chỉ góp lần cuối;
  lần chết sớm bị bỏ qua — cả ở lượt 1. Sổ đời cũ (không có dòng `bang-dieu-kien`) đọc theo lượt trước như cũ. Lượt bị chặn
  vì hạ tầng mà chỉ còn mục trong hợp đồng mức vừa/thấp được thử lại cùng lượt, không đếm vào trần; máy không tự sửa
  các mục ấy.
- **Ai bị ảnh hưởng:** mọi kho. Đếm 14/12 trên nhánh chính: hồ sơ `PASS` còn mục trong hợp đồng — onehub-inventory 13/170,
  crm 42/375, kho kit 53/281 — các vòng như thế từ nay dừng ở Cổng Bằng chứng; vòng đang chạy được ghim lại sau khi nâng có
  thể đổi phán quyết dù vật không đổi. Hồ sơ đã ký không bị đánh giá lại.
- **Kho tiêu thụ làm gì khi nhận:** không cần sửa hồ sơ. Kho có quy trình soát riêng mà chưa khai thì khai
  `feature_loop.review_skill` trong `_acceptance/config.yaml` (ngả #44 ra khỏi kit theo quyết định của chủ kho 14/12;
  onehub-inventory cần một dòng cấu hình).
- **Giới hạn đã khai** (Known limits chọn ở Cổng Bằng chứng 14/12): thẻ có thể ghi «N điều chưa đạt» mà không liệt dòng
  nào vì các dòng đã sang khối «Trong hợp đồng» (Ngoài-3, 6); hết lượt mà còn lỗi nặng thì thẻ có thể liệt cùng một lỗi
  nặng hai lần và mời «ghi giới hạn rồi ký» cho lỗi lẽ ra phải trả lại (Ngoài-2); lượt bị chặn vì hạ tầng rồi chạy lại có
  thể làm rơi mục trong hợp đồng mức vừa/thấp nếu lần chạy lại không thấy chúng nữa (Ngoài-4); ở lần chạy lại của lượt đầu,
  mục mang sang không có nhãn báo tệp của nó đã được sửa (Ngoài-5); lượt chấm kế có thể đọc một tệp ghi chép do máy sinh
  như phần vật vừa đổi — kết quả vẫn đúng, chỉ chậm và nhiễu hơn (Ngoài-1); lần sửa hợp lệ kế của hai công cụ thông máy sẽ
  làm bộ kiểm thường trực đỏ dù vật đúng (Ngoài-9); bốn mục về độ chắc của bài kiểm (Ngoài-7, 8, 13, 14). Ngoài-12 chủ kho
  chọn «chấp nhận, không sửa». Ngoài-10 và Ngoài-11 chủ kho chọn «mở hợp đồng mới»; hạt giống
  `2026-12-14-hat-giong-lenh-ky-ghi-lua-chon-gioi-han` và `2026-12-14-hat-giong-an-danh-du-lieu-mau-kho-tieu-thu`, sổ, chưa
  là ô.

**Kho tiêu thụ làm gì khi nhận:**

- **Cài:** đổi ghim kit sang thẻ `v3.9.0` (khuôn GUIDE §5.3; kho có biến `KIT_TAG` thì đổi nó), cài sáu gói theo ĐÚNG THẺ
  `v3.9.0` rồi `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v3.9.0 --root <bản clone kit đã git
  fetch --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI; đợt Điều phối đang chạy thì làm đoạn dặn ba bước (nâng lõi · mở lại phiên
  dãy và lịch 30 phút · rồi mới thêm khoá). **Kho đang ở 3.7.0** (Inventory) làm thêm phần «Kho tiêu thụ làm gì khi nhận»
  của mục 3.8.0 — thứ tự «nâng kit trước, bật khoá gói đợt sau» và mục bấm gộp mặc định của NM8; kho ở 3.6.0 trở về trước
  làm thêm phần nhận của từng mục ở giữa.
- **Lớp chép CI: chép lại ba tệp** — `lib/evidence-core.cjs`, `scripts/pre-merge-check.sh`, `scripts/so-khoa.cjs`; 38 tệp
  còn lại của khối INIT-CI-COPY-LIST (41 tệp) không đổi từ `v3.8.0`, không có tệp mới. `pre-merge-check.sh` gọi hàm mới
  `tepChuKhoKhai` của `evidence-core.cjs` khi kho khai `tep_chu_ho_so` — chép hai tệp cùng nhau; `so-khoa.cjs` thêm dòng
  sổ khoá cho ba khoá mới. Kho từ 3.7.0 chép thêm tệp hình dạng hộp thư của 3.8.0 (gạch «Lớp chép CI» của mục 3.8.0).
- **Đổi hành vi MẶC ĐỊNH ở mọi kho, không qua khoá, không có khoá tắt:** lượt chấm còn mục trong hợp đồng mức vừa hoặc thấp
  ra `PENDING-JUDGMENT` thay vì `PASS`, nên không tự sang `machine-cleared` — vòng như thế dừng ở Cổng Bằng chứng; vòng đang
  chạy được ghim lại sau khi nâng có thể đổi phán quyết dù vật không đổi (đếm 14/12: Inventory 13/170, crm 42/375, kho kit
  53/281 hồ sơ `PASS` còn mục như thế). Hồ sơ đã ký không bị đánh giá lại.
- **Đổi hành vi không qua khoá khác:** (1) kho bật `feature_loop.pre_push_premerge`: móc trước khi đẩy nhận lớp «đã ký, chờ
  ghim lại» — CI vẫn chặn gộp tới khi ghim lại xong; lời chặn lệnh commit-và-đẩy viết một dòng thêm một dòng bảo tách hai
  lệnh; (2) luật cross-layer đọc mọi mã trong `criterion` dạng danh sách; (3) kho khai `risk_tiers.stale_scope: paths`: một
  dòng cảnh báo `paths` sai dạng ở lượt chấm và một cờ vàng trên thẻ, không chặn; (4) cờ «tệp lệnh tự tính điểm rẽ nhánh»
  đọc lời gọi, không đọc chữ — số dòng vàng có thể tăng (đo S1: onehub-inventory 157 → 191), phán quyết không đổi; (5) gốc
  kho có `.env`/`.env.local` mà chưa khai `eval_blank_env`: một dòng cảnh báo ở lượt chấm và một dòng trong báo cáo, phán
  quyết không đổi; (6) thẻ Cổng Bằng chứng in khối «Trong hợp đồng» cả ở hồ sơ `machine-cleared`, và lần chấm lại mang
  mục ngoài hợp đồng của lần chấm gần nhất.
- **Ba khoá bật theo lựa chọn, trường `chay_rieng`, và cái giá khi bật:** `tep_chu_ho_so` — tệp khai tên ở đây mà thật ra
  là thứ phép đo đọc thì sửa nó không kéo xét lại, trừ khi `paths` của eval phủ nó; khai một giá trị đơn thay vì danh sách
  thì bị bỏ qua không nhắc. `feature_loop.eval_blank_env` — eval có lệnh trùng lệnh bộ test có thể chấm lệch giữa lượt chấm
  và làn ghim lại; vừa khai, làn ghim lại có thể dùng lại kết quả eval model cũ (tối đa bảy ngày) chạy khi biến còn lọt.
  `dev_server.login` — khai mà tệp không có thì `s4-args` dừng lượt chấm nêu khoá; sổ khoá ghi không có đánh đổi (khoá chỉ mô
  tả kho). `chay_rieng: true` — eval vào chuỗi chạy riêng, tuần tự và sau mọi lệnh máy khác, nên lượt chấm dài thêm; kit chỉ
  cấp thứ tự, dựng và đặt tên cơ sở dữ liệu thử vẫn là lệnh của kho.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref v3.9.0` (KC1).
Đối chiếu tập hồ sơ của mốc sau bằng `_acceptance/release-3-9-0/chay.sh cua-so <mốc-trước>`; ba gói chỉ đổi số so bằng
`_acceptance/release-3-9-0/chay.sh goi-doi`. Khi HEAD đã chứa thẻ `v3.9.0`, bốn nhóm `cua-so`, `dd-giu`, `goi-doi`,
`lop-chep` của hồ sơ mốc đo tới thẻ, không tới HEAD.

**Kho nhận** (chủ kho chốt trong phiên 15/12 — Cổng Phạm vi đi làn V, cửa phủ quyết mở): `onehub-inventory`, nâng MỘT lần
từ `v3.7.0` lên `v3.9.0` (bỏ qua 3.8.0 — Mốc F chưa được kho nào nhận). Inventory là kho duy nhất đã nhận Mốc D và Mốc E, và
là gốc ca thật của cả bốn vòng. `crm` (đang ghim `v3.3.0`) và `onehub-quy-hang` (`v3.0.0`) không nhận mốc này. Mốc chỉ tính
là «được kho nhận» khi có một commit ở nhánh chính kho ấy kéo kit ở thẻ `v3.9.0`.

**Chiến dịch ghim lại của mốc** (GUIDE §7.1): danh sách rút bằng quan hệ, không chọn tay — vị từ «bằng chứng còn mới»
(`pr-san-sang.mjs --chi-xet`) đo trên mọi hồ sơ đã ký ở hai điểm, thẻ `v3.8.0` (281 hồ sơ, 29 còn mới) và nhánh mốc sau
commit nâng số `9bc72b0a` (285 hồ sơ, 0 còn mới): **hai mươi chín hồ sơ còn mới ở thẻ đều hoá cũ trong cửa sổ**, trong đó có
`release-3-7-0` và `release-3-8-0`; 252 hồ sơ đã cũ từ trước thẻ giữ lý do của các mốc trước. Danh sách gồm **ba mươi ba hồ
sơ** — bốn hồ sơ của cửa sổ và hai mươi chín hồ sơ còn mới ở thẻ (`_acceptance/release-3-9-0/chay.sh`, biến `GHIM`).
Kết cục ở lúc khép bước làm: **hai mươi tám hồ sơ đã ghim lại** bằng làn `repin-20261215T215835Z-35855` tại `fa5ceb38`
(xanh, 233 lệnh, 132,8 phút, 0 chập chờn) — sau hai làn đỏ không vì vật: một ca đo giờ của bộ test chạy quá trần khi máy
đang tải đường nền đầu vòng (`repin-20261215T105430Z-66103`, `repin-20261215T190755Z-29852`; mỗi ca xanh khi chạy riêng).
Năm hồ sơ chưa ghim: `lenh-gop-khong-chan-vi-do-san` và `pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh` đọc ô CI của đúng commit
nên chỉ ghim được sau khi nhánh đã đẩy; `va-loi-dot-nen` đỏ ở E8 vì thước của nó đọc ba dòng sau chữ «merge-base» trong
`eval-executors.md`, mà một commit của cửa sổ (vòng `co-diem-re-nhanh-doc-vai`) xuống dòng lại nên chữ «cờ» trôi sang dòng
thứ tư — vật không đổi nghĩa, chờ chủ kho quyết; `release-3-7-0` và `release-3-8-0` ghim sau cùng vì E7 của chúng đọc độ
mới của chính danh sách có ba hồ sơ trên. **Mốc sửa một thước** trên đường đi: nhóm `lop-chep` của `release-3-8-0` (E6) đo tới HEAD nên đỏ sau thẻ
vì hai tệp lớp chép đổi ở cửa sổ này — neo đỉnh cửa sổ vào thẻ của chính mốc qua bản sao `release-3-9-0/lop-chep-doi.sh` của lệnh
dùng chung, có thêm tham số đỉnh — tệp chung của `release-3-1-0` giữ nguyên để hồ sơ đã ký ấy không hoá cũ (dòng `fix` ở
sổ quyết định của hồ sơ mốc, hiện ở Cổng Bằng chứng).

**Năm dòng số của luật (c)**: BỐN vòng trong mẫu số (giờ VN). Định nghĩa giữ như mốc 3.8.0, đo bằng
`_acceptance/release-3-1-1/do-dong-1.sh` (bảng ở `_acceptance/release-3-9-0/do-dong-1.md`); nguồn từng ô và cách đếm:
`_acceptance/release-3-9-0/so-lieu.md`. Không đợt Điều phối nào chạy trong cửa sổ nên không có lệnh đếm đợt: nửa ký → gộp lấy
từ bộ đo của kit (`do-gop.mjs`) mà lệnh đo dòng 1 in kèm, dòng 2 đếm tay từ hợp đồng, sổ quyết định và lịch sử commit. Dòng
4–5 lấy từ bảng vai trò của `usage-report.md`: vật = baseline + machine + judge + ui · tìm-lỗi = review + refute · tổng hợp
= triage + capture + synthesize.

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người trong thiết kế (trần) · ngoài thiết kế | 3 · lượt bị hạ tầng đốt (đếm tay) | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `muc-trong-hop-dong-chan-pass` (#145, T2) | 2 g 47 · 0 g 22 · 3 | 3 (3) · chưa xác nhận | 1 | 170 542 · 21,7 / 60,0 / 18,3 | 5,9 · 4,0 · 1,6 |
| `luoi-sau-chu-ky-chan-oan` (#147, T3) | 5 g 19 · 0 g 17 · 3 | 4 (4) · chưa xác nhận | 0 | 130 929 · 23,3 / 56,1 / 20,7 | 5,3 · 2,9 · 1,1 |
| `eval-chay-dung-moi-truong` (#148, T2) | 0 g 29 · 0 g 16 · 2 | 3 (3) · chưa xác nhận | 0 | 91 888 · 32,8 / 50,8 / 16,4 | 3,8 · 1,0 |
| `co-diem-re-nhanh-doc-vai` (#149, T3) | 1 g 38 · 0 g 16 · 3 | 4 (4) · chưa xác nhận | 1 | 171 053 · 12,2 / 69,2 / 18,6 | 4,4 · 4,1 · 4,6 |

- **Máy đo được cả tám ô của dòng 1** — lần đầu từ mốc 3.6.0 không ô nào đếm tay. Riêng `luoi-sau-chu-ky-chan-oan`: lượt
  chấm 1 chạy khi hợp đồng còn `approved`, nên làm-xong là commit sửa sau lượt 1; tính từ lượt 1 thì là 5 g 34.
- **Ký → gộp:** trung vị 16,5 phút, lớn nhất 0 g 22 (Mốc F: trung vị 13 phút, lớn nhất 6 g 39). Trong đoạn ký → gộp không
  vòng nào gộp nhánh chính vào nhánh hay ghim lại; `muc-trong-hop-dong-chan-pass` có hai commit sau chữ ký (hai hạt giống và hợp đồng
  trỏ chúng — VC8). `do-gop.mjs` lệch lệnh đo dòng 1 một phút ở cả bốn hàng (làm tròn khác nhau). **Ký chưa gộp: 0.**
- **Gọi người: 14 lượt trong thiết kế trên bốn vòng** (trần 14), không vòng nào vượt trần. Cổng Đáng của bốn vòng là MỘT phiếu
  chung cho năm ô (14/12); đếm theo lần ngồi thì tổng là 11. `luoi-sau-chu-ky-chan-oan` chạm trần T3 = 4 bằng lượt Cổng Bằng
  chứng thứ hai (chủ kho trả AC-7 về cho máy sửa); vòng ấy không có dòng sổ duyệt kế hoạch. **Ngoài thiết kế: chưa xác
  nhận** — báo cáo phiên của bốn vòng không đọc được từ hồ sơ, ô để trống chờ chủ kho, không ghi 0.
- **Lượt bị hạ tầng đốt: ít nhất 2 / 11, đếm tay** (Mốc F: ít nhất 8 / 23; Mốc E: 0 / 8). Cả hai mang ca soát chung P161 —
  thẻ của chính hồ sơ không dựng được khi lượt CI chưa được đọc; `muc-trong-hop-dong-chan-pass` còn thêm bản đồ sản phẩm
  chưa vẽ lại.
- **Token và phút gộp bốn hồ sơ: 564 412 out-token, 21,0 / 60,4 / 18,6 %, 2 318 giây ≈ 39 phút qua 11 lượt.** Cả bốn hồ sơ
  có `usage-report.md` đủ mọi lượt.

**Khoá đã phát hành: k/N kho bật** (N = 3 kho tiêu thụ trên máy, nhánh chính 15/12; bảng đủ ở `so-lieu.md`): ba khoá mới
của cửa sổ và trường `chay_rieng` 0/3 · ba khoá của 3.8.0 0/3 (chưa kho nào nhận 3.8.0) · khoá của 3.7.0 `pre_push_premerge`,
`repin_scope`, `ghim_lai_chi_dau_hang_gop`, `may_phu`, `lan_db` 1/3 (Inventory) · `suites_after_evals` (3.5.0) 1/3
(Inventory) · `suites_from_ci`, `duong_nen_doc_lai`, `suite_paths` 0/3. Thẻ kit đang ghim: Inventory `v3.7.0` · crm `v3.3.0`
· Quỹ hàng `v3.0.0`.

**Đọc số:**
- **Ký → gộp không còn là đoạn đắt của cửa sổ này**: bốn vòng gộp trong 16–22 phút sau chữ ký, không vòng nào phải gộp
  nhánh chính vào nhánh hay ghim lại — bốn vòng chạy nối nhau, không song song. Đoạn đắt là làm-xong → ký (trung vị 2 g 13).
- **Lượt bị hạ tầng đốt giảm từ ít nhất 8 / 23 xuống ít nhất 2 / 11**, nhưng lớp còn lại vẫn là P161 — ứng viên chi phí cho
  cửa sổ kế.
- **Tỉ lệ tìm-lỗi 60,4 %** (Mốc F: 58,7 %; Mốc E: 62,4 %).

**Điều kiện tin cậy:**
- **(i)** Đường phán quyết ĐỔI ở làn máy: `git diff --stat v3.8.0 HEAD -- plugins/feature-loop/workflows/
  plugins/feature-loop/agents/` không rỗng — `acceptance-verify.js` (72 dòng thêm): mục trong hợp đồng mức vừa/thấp →
  `PENDING-JUDGMENT` (`muc-trong-hop-dong-chan-pass`); cùng tệp nhận gán rỗng biến cho lệnh eval, chỉ dẫn đăng nhập cho người
  chấm giao diện (`eval-chay-dung-moi-truong`) và dòng «qua hàm» của cờ điểm rẽ (`co-diem-re-nhanh-doc-vai`). Răng: chiều đỏ
  AC-1 và chiều im AC-2 của `muc-trong-hop-dong-chan-pass`; kho không khai thì lời gọi của lượt chấm như trước từng byte
  (AC-2, AC-6, AC-7 của `eval-chay-dung-moi-truong`).
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** ghi được. Hai lượt bị hạ tầng đốt ở dòng 3 là đỏ oan đã được
  chấm lại, không phải phán quyết sai được ký.

**Dự báo năm dòng cho thay đổi của mốc này:** dòng 1 — nửa làm-xong → ký ↑ ở vòng có mục trong hợp đồng mức vừa/thấp (dừng ở
Cổng Bằng chứng thay vì máy thông), nửa ký → gộp ↓ ở kho bật `pre_push_premerge` hay khai `tep_chu_ho_so` · dòng 2 ↑ trong
thiết kế ở cùng các vòng ấy (một lượt Cổng Bằng chứng thay cho 0) · dòng 3 ↓ ở kho khai `eval_blank_env` (eval thôi đỏ vì
biến lọt) · dòng 4 = · dòng 5 ↑ ở kho khai `chay_rieng`. Kho không khai gì: dòng 1 và 2 có thể đổi vì lối `PENDING-JUDGMENT`,
các dòng khác =.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs
--root .` (15/12). N không tăng so mốc 3.8.0 — dòng vô hiệu cho cửa sổ này, cấm đọc thành «0 sự cố».

## 3.8.0 — 12/12/2026

Mốc F: đợt vá nhiều máy của gói Điều phối — tám hàng của đợt `dieu-phoi-nhieu-may-buoc-2-1112` (11–12/12), đã gộp vào nhánh
chính sau thẻ `v3.7.0`. Có **tám hồ sơ được ký** trong cửa sổ — tập đối chiếu bằng `_acceptance/release-3-8-0/chay.sh
cua-so` (AC-3 của hồ sơ mốc): `khuon-luat-dot-khop-goi` (#124, NM9) · `khoa-cham-cap-may-co-hang-cho` (#123, NM3) ·
`hang-cho-hang-may-kia-tu-vao` (#127, NM1) · `lenh-gop-khong-chan-vi-do-san` (#125, NM7) ·
`thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky` (#134, NM10) · `soat-may-phu-luc-mo-dot` (#135, NM12) ·
`bo-bai-chung-khai-duoc-lenh-dai` (#133, NM11) · `pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh` (#131, NM8). Ba hồ sơ chủ kho
ký (NM9, NM11, NM8); năm hồ sơ máy thông (`machine-cleared`). **Không PR nào đổi vật mà không kèm hồ sơ;
riêng PR mốc mang một bản sửa của gói Điều phối không có hồ sơ chấm** (mục «Lệnh bọc giữ nhịp không chết khi tín hiệu
dừng tới sớm» — chủ kho chọn sửa trong mốc 13/12). Mười một PR
còn lại của cửa sổ chỉ là tài liệu, ô và hạt giống: #115, #116, #117, #118, #119, #120, #121, #122, #126, #132, #136 — cửa
sổ thêm ba hạt giống (`2026-12-11-hat-giong-nang-loi-chay-tu-goi-dang-cai`,
`2026-12-12-hat-giong-khe-kit-tu-dot-nhieu-may-buoc-2-1112`, `2026-12-12-hat-giong-muc-bam-gop-khong-danh-thuc-giam-sat`;
sổ, chưa là ô). Năm gói `acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` cùng lên `3.8.0`
(`acceptance-gate`, `feature-loop`, `dispatch` đổi vật; `roadmap`, `knowledge` chỉ đổi số — AC-5); `diagram-design` giữ
`3.0.0` vì thư mục của nó không đổi từ thẻ trước (AC-4). Thẻ `v3.8.0` gắn vào commit gộp của PR mốc.

**Vì sao 3.8.0** (minor, chủ kho chọn ở Cổng Phạm vi 12/12): theo nếp «minor cho bề mặt mới», cửa sổ thêm ba khoá bật theo
lựa chọn — `gop_tha_o_do_san` và `luoi_gop_nhanh` trong gói đợt (NM7), `feature_loop.suite_long_running` trong `config.yaml`
(NM11). Kho không khai chúng chạy như bản trước, TRỪ các đổi hành vi không qua khoá khai ở «Kho tiêu thụ làm gì khi nhận» —
trong đó một đổi hành vi mặc định không có khoá tắt (mục bấm gộp của NM8). Không gỡ bề mặt nào; không đổi khuôn hồ sơ.

### Luật đợt nói đúng điều gói chạy được (hồ sơ `khuon-luat-dot-khop-goi`, T2 — NM9)

- **Đổi gì:** khuôn luật đợt (`LUAT.md` mẫu) và README của gói Điều phối, không đổi lệnh nào. Mục «Quyền của giám sát» có
  một bảng lối gộp — mỗi cờ chế độ mà lệnh gộp nhận (`--theo-quyen`, `--ngoai-hang`, `--theo-loi`, `--xet`) và lối không
  cờ của dãy, mỗi lối một chỗ nhắc. Kho chưa có bản uỷ quyền ở nhánh chính biết lối nào bị chặn, ai gộp gì. Câu về mã thoát
  4 của lệnh gộp trỏ đúng mục «Thứ tự gộp khi tranh chấp», mục ấy có nội dung. Khuôn luật và README có cùng một đoạn dặn ba
  bước khi thêm khoá của bản gói mới vào đợt đang chạy: nâng lõi của đợt · mở lại mọi phiên dãy và lịch 30 phút · rồi mới
  thêm khoá.
- **Ai bị ảnh hưởng:** đợt mở bằng bản này nhận khuôn mới. Thư mục đợt mở bằng bản cũ vẫn chạy — khuôn chỉ chép lúc mở đợt.
  Không lệnh nào đổi mã thoát hay lý do (AC-5).
- **Làm gì khi update:** không gì.
- **Giới hạn đã khai** (Cổng Bằng chứng 11/12): phép đo chỉ thấy bản luật có nhắc lệnh xếp thứ tự ở đoạn kho chưa có bản uỷ
  quyền, chưa kiểm câu ấy nói đúng là chặn (Ngoài-3); bảng lối gộp so với mã theo hai nhãn «chạy»/«chặn» — ô mang nhãn
  khác không bị bắt (Ngoài-4). Ngoài-1 và Ngoài-2 — bước «nâng lõi» không nói chạy `chay` từ đâu, nên chạy từ `loi/` của
  đợt vẫn là lõi cũ — chủ kho chọn «mở hợp đồng mới»; hạt giống `2026-12-11-hat-giong-nang-loi-chay-tu-goi-dang-cai`, sổ,
  chưa là ô.

### Hàng chờ khoá chấm cấp máy (hồ sơ `khoa-cham-cap-may-co-hang-cho`, T2 — NM3)

- **Đổi gì:** trên một máy chạy nhiều đợt Điều phối, đợt xin khoá chấm cấp máy mà chưa được để lại một dấu chờ mang giờ xin
  ở `<thư mục khoá máy>/cho-s4/`; đợt vừa nhả khoá chỉ lấy lại khi đơn kế của nó xin SỚM hơn mọi dấu chờ còn sống. Dấu chờ
  của đợt đã đóng, đợt không còn là «đợt hiện tại» của kho, hay ghi quá 60 giây thì bị bỏ qua. Sổ sự kiện ghi mỗi quãng chờ.
- **Ai bị ảnh hưởng:** máy chạy hai đợt trở lên dùng chung thư mục khoá máy. Máy chỉ một đợt: kịch bản cố định cho kết quả
  bằng bản gốc vòng (AC-4).
- **Làm gì khi update:** nâng mọi đợt trên máy lên bản này. Đợt chạy bản cũ vẫn chạy không lỗi cạnh đợt bản mới, nhưng vẫn
  lấy lại khoá ngay cả khi đợt bản mới đang chờ (AC-5).
- **Giới hạn đã khai** (Notes của hợp đồng): «không chờ quá một lượt» chỉ đúng khi đợt kia không còn đơn xin trước — đợt kia
  có k đơn xin trước thì đợt này chờ k lượt (k ≤ 2 × số dãy của đợt kia); hai đợt cùng xin lần đầu trong một nhịp lúc khoá
  trống thì bên tạo thư mục khoá trước được, lệch tối đa một lượt. Bốn mục máy định tuyến «ghi Known limits»: bộ phát lịch
  chết rồi chạy lại thì quãng chờ có thể tính dài hơn thực tế; bài kiểm dòng báo chờ chưa chắc đúng đơn đang nhường; vài
  bài «phá thử» có thể xanh vì lý do khác; ca hai đợt cùng giờ xin chưa thử đủ hai thứ tự chạy.

### Hàng của máy kia tự vào đợt khi hàng trước đã gộp (hồ sơ `hang-cho-hang-may-kia-tu-vao`, T2 — NM1)

- **Đổi gì:** hàng khai «sau» trỏ tới một hàng KHÔNG thuộc đợt (mã hay slug của đợt khác, máy khác) nay được bộ phát lịch
  giao ngay khi hàng kia đã vào nhánh chính của kho — hồ sơ trên nhánh chính `signed-off`, `machine-cleared` hay hồ sơ hạng T1 — không
  cần giám sát giao tay. Hàng kia có thật mà chưa gộp thì vẫn chờ; «sau» trỏ tới thứ không có ở đâu hay hàng đã đóng thì vẫn
  chờ kèm cờ vàng như trước.
- **Ai bị ảnh hưởng:** đợt có hàng khai «sau» ra ngoài đợt. Đợt không có «sau» nào trỏ ra ngoài: kịch bản cố định cho kết
  quả bằng bản gốc vòng (AC-4).
- **Làm gì khi update:** không gì. Thư mục đợt dựng bằng bản cũ đọc được ở bản mới (AC-5).
- **Giới hạn đã khai** (Notes của hợp đồng): «nhịp kế» tính từ bản kéo của bộ phát lịch (5 phút, bỏ lượt kéo khi khoá chấm
  đang giữ), nên hàng sau có thể được giao muộn hơn lúc gộp thật một chu kỳ kéo hay một lượt chấm; mã chưa có ô trên nhánh
  chính hay trùng hai ô thì chờ kèm cờ vàng như «không có ở đâu» — khai «sau» bằng slug thì tránh được (ngưỡng mở lại: ≥1
  lần giám sát phải đổi mã thành slug). Bốn mục máy định tuyến «ghi Known limits»: ô đã dừng viết khác thường (có nháy,
  viết hoa) vẫn bị coi là còn sống nên hàng sau chờ; bài kiểm chỉ thử ô viết giản lược; ca hàng sau khai bằng mã mà nhánh
  chính chỉ có ô cơ hội chưa có ca riêng; ca hợp đồng đã ký lấy trạng thái từ chính nơi nó kiểm.

### Lệnh gộp không chặn vì ô đỏ sẵn ở nhánh chính (hồ sơ `lenh-gop-khong-chan-vi-do-san`, T2 — NM7)

- **Đổi gì:** hai khoá mới trong `dieu-phoi.config.json` của gói đợt, vắng = tắt. `gop_tha_o_do_san: true` — lệnh gộp của
  đợt không trả «chờ CI» chỉ vì một ô KHÔNG bắt buộc đang đỏ cùng tên ở đỉnh nhánh chính; ô bắt buộc đỏ, ô đỏ ở PR mà xanh ở
  nhánh chính, hay không đọc được căn cứ (lời gọi `gh` lỗi, câu trả lời sai khuôn) thì vẫn chặn — không tha khi ngờ.
  `luoi_gop_nhanh: ["<tên luồng CI>", …]` — ở đợt bật `gop_khong_chay_lai_ci`, lối gộp nhanh chỉ dừng vì những luồng CI của
  nhánh chính kho đã khai là lưới của nó (vắng = mọi luồng đều tính, như cũ; danh sách rỗng bị từ chối). Mỗi lần tha để lại
  dòng sự kiện `gop` mang tên ô hay luồng (`tha_o`, `tha_dinh`, `luong_bo_qua`).
- **Ai bị ảnh hưởng:** chỉ đợt khai khoá. Đợt không khai hai khoá: ma trận viết trước cho kết quả như bản trước (AC-7).
- **Làm gì khi update:** nâng dispatch lên `3.8.0` TRƯỚC rồi mới thêm khoá vào gói đợt — dispatch `3.7.0` báo cả hai là
  «khoá lạ» lúc mở đợt. Đợt đang chạy: làm theo đoạn dặn ba bước của NM9.
- **Giới hạn đã khai** (Notes của hợp đồng): so theo TÊN ô — PR làm gãy thêm một bài trong ô vốn đã đỏ sẽ lọt, chỉ lộ khi
  kho trả xong nợ đỏ (người đối chiếu ngược bằng dòng sự kiện); khai thiếu một luồng có đọc mã trong `luoi_gop_nhanh` thì
  lối nhanh gộp chồng lên nhánh chính đỏ thật (gõ sai tên luồng thì không lọt); GitHub đổi khuôn câu trả lời sau ngày chụp
  mẫu thì lệnh thôi tha, không tha sai; đỉnh nhánh chính vừa dời thì lệnh trả «chờ CI» tới khi lượt CI mới đỏ lại; thước «0
  PR gộp vòng» chỉ đọc được ở kho bật khoá. Hồ sơ máy tự thông qua, không có chữ ký người: máy định tuyến mười chín mục vào
  Known limits theo đề xuất của lượt chấm (Ngoài-1…14, 16…20) — đáng
  nhớ: số lần tha trong sổ có thể cao hơn số PR thật sự gộp vì lần xét thử cũng đếm, và sổ có thể ghi một PR đã được tha dù
  chuyến không gộp nó (Ngoài-1, 2, 14); nhánh chính tiến đúng lúc lệnh gộp đang xét thì PR có thể được tha theo tình trạng
  cũ (Ngoài-3, 13). Ngoài-15 máy định tuyến «chấp nhận, không sửa» theo đề xuất của lượt chấm.

### Thước ký → gộp đọc được hàng có commit sau chữ ký (hồ sơ `thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky`, T2 — NM10)

- **Đổi gì:** `do-gop.mjs` của gói Điều phối — thước «ký → gộp» mà lệnh `dieu-phoi.mjs dem` in — trả đủ giờ ký, giờ gộp và
  số phút cho hồ sơ có commit nằm sau chữ ký trên nhánh (ghim lại, gộp nhánh chính vào, cập nhật bằng chứng), không chỉ cho
  hồ sơ gộp ngay sau chữ ký. Hồ sơ thước đang đọc đúng ra đúng số cũ (AC-3).
- **Ai bị ảnh hưởng:** người đọc dòng 1 của luật (c) và lệnh đếm đợt. Hàng trước đây nằm ở `chua_do` vì có commit sau chữ ký
  nay có số — chính các hàng dài nhất (mốc này đo lại NM11 và NM8 bằng nó).
- **Làm gì khi update:** không gì.
- **Giới hạn đã khai** (Known limits ở Cổng Bằng chứng): phép so số cũ với số mới có thể đỏ nhầm khi kho lớn thêm và hai mã
  trùng đầu (Ngoài-1); bước phá thử chỉ xác nhận tệp đã đổi, không xác nhận chuỗi gốc đã biến mất (Ngoài-2). Vòng gộp
  squash không tách được giờ ký — vẫn ở `chua_do`, như đã khai từ hồ sơ `ky-den-gop`.

### Soát máy phụ lúc mở đợt (hồ sơ `soat-may-phu-luc-mo-dot`, T2 — NM12)

- **Đổi gì:** lúc mở đợt (thẻ khởi tạo) và lúc nối lại đợt (chẩn đoán), đợt khai `may_phu` được soát bằng một lệnh SSH
  ngắn: vào được kho ở đường đã khai · kho là bản clone git · có `node` trong `zsh -l` · cùng bản gói. Chỗ thiếu thành MỘT
  dòng cờ vàng trên thẻ khởi tạo và một mục `may-phu` trạng thái vàng trong chẩn đoán, không chặn, không thêm câu hỏi. Máy
  phụ không nối được hay không trả lời trong trần (mặc định 30 giây) cũng thành cờ vàng.
- **Ai bị ảnh hưởng:** chỉ đợt khai `may_phu` (khoá của 3.7.0). Đợt không khai: thẻ và chẩn đoán bằng bản gốc vòng (AC-3).
- **Làm gì khi update:** không gì. Đợt khai máy phụ: mỗi lần thức `--nhe` của lệnh nối lại chạy chẩn đoán, nên tốn một lệnh
  SSH soát (thường dưới 1 giây; máy phụ không tới thì tới 10 giây; trần 30 giây).
- **Giới hạn đã khai** (Known limits ở Cổng Bằng chứng): thư mục kho khai cho máy phụ là thư mục thường nằm trong một kho git
  khác thì không có cờ vàng — lỗi chỉ lộ ở lượt nặng đầu tiên (Ngoài-1); một câu trong lời dặn dạng nối lại nhẹ đọc lệch
  nghĩa, hành vi vẫn đúng (Ngoài-2).

### Bộ bài chung khai được lệnh dài (hồ sơ `bo-bai-chung-khai-duoc-lenh-dai`, T2 — NM11)

- **Đổi gì:** khoá mới `feature_loop.suite_long_running` trong `_acceptance/config.yaml` — danh sách dòng `"<khoá bộ bài>
  <số phút>"`, phút nguyên 1..240 — khai một lần thời lượng của từng bộ bài chung. Lượt chấm chạy bộ bài ấy theo đường lệnh
  dài đã có (như eval khai `long_running`), vẫn giữ chỗ trong chuỗi tuần tự; lệnh vừa là bộ bài khai vừa là lệnh của eval
  dài thì lấy số phút lớn hơn. Giá trị sai bị `s4-args.mjs` từ chối kèm tên dòng; đối số hỏng đến tay lượt chấm thì lượt
  chấm dừng BLOCKED trước khi tung tác tử nào.
- **Ai bị ảnh hưởng:** chỉ kho khai khoá. Kho không khai: đối số của lượt chấm giữ nguyên từng byte (AC-3, AC-7).
- **Làm gì khi update:** nâng kit lên `3.8.0` TRƯỚC, rồi mới thêm khoá dưới `feature_loop:` — bản cũ bỏ qua khoá, bộ bài dài
  vẫn bị cắt như trước.
- **Giới hạn đã khai** (Known limits ở Cổng Bằng chứng): khai theo dạng «tên: số phút» thay vì dạng danh sách thì bị bỏ qua
  im lặng — bộ bài dài vẫn bị cắt, không có lời nhắc (Ngoài-1); bài kiểm hai bộ bài chung một lệnh chưa phân biệt «lấy số
  phút lớn nhất» với «lấy dòng khai sau cùng» — chức năng đúng, phép kiểm còn yếu (Ngoài-2).

### PR chỉ người được bấm gộp vào hộp quyết định (hồ sơ `pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh`, T2 — NM8)

- **Đổi gì:** trong một đợt Điều phối cho tự gộp, PR đã ký mà chỉ người được bấm gộp — chạm tệp CI, thư mục quyền, luật sản
  phẩm (vùng cấm) — sinh đúng MỘT mục chờ người `cho-nguoi/gop-<n>.json` (`loai: bam-gop`) trên bảng của đợt, kèm danh sách
  tệp chạm vùng cấm và lệnh bấm gộp soạn sẵn `gh pr merge <n> --merge --match-head-commit <sha>`. Mục sinh từ hai chỗ: lệnh
  gộp trả câu «bấm gộp là của người», hoặc bộ phát lịch thấy hàng đã ký có PR mở chạm vùng cấm mà chưa ai gọi lệnh gộp — chỉ
  khi đợt bật tự gộp, CI trên đầu PR xanh và khoá gộp trống; PR chưa ký, CI đỏ hay khoá bận không sinh mục (AC-6). Mục
  tự gỡ khi PR đã `MERGED` hay `CLOSED`; trả lời khác giữ mục nguyên. Hộp quyết định của bảng đợt và lệnh `xem` hiện mục ấy.
  Máy không bấm gộp: 0 lời gọi `gh pr merge`.
- **Ai bị ảnh hưởng:** mọi đợt cho tự gộp có PR đã ký chạm vùng cấm, CI đầu PR xanh, khoá gộp trống — **chạy mặc định, KHÔNG có khoá tắt** (đổi hành vi mặc
  định). Bộ phát lịch hỏi trạng thái PR của các hàng đã ký (một lời gọi `gh` cho mỗi PR, hãm 60 giây). Đợt không có PR nào
  chạm vùng cấm: trạng thái và sổ sự kiện bằng bản gốc vòng (AC-7). Vòng chạy lẻ ngoài đợt: không ghi gì (AC-7).
- **Làm gì khi update:** không gì. Chủ kho đọc mục trên hộp quyết định rồi chạy đúng lệnh soạn sẵn; đường đảo là gỡ ba lời
  gọi ghi mục, lệnh gộp vẫn trả câu chặn như trước.
- **Giới hạn đã khai** (Known limits chọn ở Cổng Bằng chứng 12/12): ở kho bật `gop_tha_o_do_san`, PR chạm vùng cấm chỉ đỏ ở
  ô được tha không có mục nhắc nếu chưa ai gọi lệnh gộp, và README nói bộ phát lịch xét CI giống lệnh gộp mà nó không đi
  qua phép tha (Ngoài-1, 2); PR đang xung đột với nhánh chính vẫn nhận mục mời bấm một lệnh GitHub sẽ từ chối (Ngoài-3); đợt
  tắt tự gộp có thể tính mục bấm gộp thành một lượt gọi người (Ngoài-6; mục thừa cùng gốc, Ngoài-4, đã sửa ở lượt 5 và giữ dòng
  tới khi lượt sau xác nhận); nhiều PR đã ký chờ cùng lúc có thể ăn vào
  hạn mức gọi GitHub của đợt (Ngoài-9, 11); ba mục về độ chắc của bài kiểm (Ngoài-7, 8, 12). Ngoài-5 và Ngoài-13 chủ kho
  chọn «chấp nhận, không sửa». Ngoài-10 — mục bấm gộp làm lịch 30 phút đánh thức giám sát về một việc giám sát không làm
  được — chủ kho chọn «mở hợp đồng mới»; hạt giống `2026-12-12-hat-giong-muc-bam-gop-khong-danh-thuc-giam-sat`, sổ, chưa
  là ô.

### Lệnh bọc giữ nhịp không chết khi tín hiệu dừng tới sớm (sửa trong PR mốc — không có hồ sơ chấm)

- **Đổi gì:** lệnh bọc `giu-nhip` của gói Điều phối gắn bộ nghe tín hiệu dừng TRƯỚC khi khởi lệnh con. Bản trước khởi lệnh
  con, chụp bảng tiến trình (cỡ trăm mili giây khi máy tải cao), rồi mới gắn bộ nghe; tín hiệu dừng tới trong khoảng ấy làm
  lệnh bọc chết thẳng — không trả mã 143, không dừng cây, lệnh con bị bỏ lại mồ côi. Lỗi có từ bản «dừng lượt nặng là dừng
  cả cây» (#111, 3.7.0).
- **Ai bị ảnh hưởng:** mọi đợt dùng `giu-nhip` cho lượt nặng. Lượt bị dừng ngay sau khi bắt đầu nay dừng đúng cả cây.
- **Làm gì khi update:** không gì.
- **Vì sao có trong mốc:** tìm thấy khi ghim lại 12/12 — ca `lệnh bọc: mã thoát, SIGTERM, ngoài đợt` đỏ bốn lần liền trên
  máy cắt mốc, chặn ghim lại `va-dieu-phoi-sau-dot-nen` và lần đẩy nhánh mốc. Dựng lại 12 lượt song song: bản cũ đỏ 12/12,
  bản sửa xanh 12/12. Chiều đỏ là ca có sẵn của gói; không thêm ca mới. Chủ kho chọn sửa trong mốc thay vì tách một vòng
  riêng (13/12) — giá: mốc mang một đổi vật không có hồ sơ chấm, và cả chiến dịch ghim lại chạy lại một lần.

**Kho tiêu thụ làm gì khi nhận:**

- **Cài:** đổi ghim kit sang thẻ `v3.8.0` (khuôn GUIDE §5.3; kho có biến `KIT_TAG` thì đổi nó), cài sáu gói theo ĐÚNG THẺ
  `v3.8.0` rồi `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v3.8.0 --root <bản clone kit đã git
  fetch --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI; đợt Điều phối đang chạy thì làm đoạn dặn ba bước (nâng lõi · mở lại phiên
  dãy và lịch 30 phút · rồi mới thêm khoá), chạy `chay` từ gói đang cài chứ không từ `loi/` của đợt. Kho đang ở 3.6.0 trở
  về trước làm thêm phần «Kho tiêu thụ làm gì khi nhận» của từng mục ở giữa.
- **Thứ tự: nâng kit TRƯỚC, bật khoá SAU.** Dispatch `3.7.0` từ chối `gop_tha_o_do_san` và `luoi_gop_nhanh` là «khoá lạ»,
  nên bộ phát lịch của đợt không khởi động nếu gói đợt khai chúng trước khi cài `3.8.0`. Kit cũ bỏ qua
  `suite_long_running` — khai sớm không hỏng gì mà cũng không được gì.
- **Lớp chép CI: chép lại hai tệp** — `scripts/so-khoa.cjs` và `scripts/hop-thu/hinh-dang.mjs`; 39 tệp còn lại của khối
  INIT-CI-COPY-LIST (41 tệp) không đổi từ `v3.7.0`, không có tệp mới. `so-khoa.cjs` thêm dòng sổ khoá cho ba khoá mới (lệnh
  kiểm khoá liệt thêm chúng, trạng thái «vắng — hành vi cũ»); `hop-thu/hinh-dang.mjs` nhận thêm hai khoá gói đợt
  `gop_tha_o_do_san`, `luoi_gop_nhanh` và kiểm kiểu giá trị của chúng. Hai tệp không nạp tệp nào mới — chép riêng từng tệp
  vẫn chạy.
- **Đổi hành vi không qua khoá:** (1) **mục bấm gộp của NM8 — đổi hành vi MẶC ĐỊNH, không có khoá tắt:** mọi đợt cho tự gộp
  có PR đã ký chạm vùng cấm nhận một mục chờ người trên hộp quyết định, và bộ phát lịch thêm lời gọi `gh` hỏi trạng thái PR
  (hãm 60 giây mỗi PR); kho không có PR nào chạm vùng cấm không thấy gì khác; (2) máy chạy từ hai đợt trở lên: đợt xếp hàng
  theo giờ xin khoá chấm cấp máy thay vì đợt vừa nhả lấy lại ngay (NM3) — mọi đợt trên máy nên cùng bản; (3) đợt có hàng
  khai «sau» ra ngoài đợt: hàng sau tự được giao khi hàng kia đã vào nhánh chính (NM1); (4) đợt khai `may_phu`: thẻ khởi tạo
  và chẩn đoán có thêm cờ vàng soát máy phụ, mỗi lần thức `--nhe` tốn một lệnh SSH (NM12); (5) lệnh đếm đợt: hàng có commit
  sau chữ ký nay có số ký → gộp thay vì nằm ở `chua_do` (NM10); (6) đợt mở bằng bản này nhận khuôn luật đợt mới (NM9).
- **Ba khoá bật theo lựa chọn và cái giá khi bật:** `gop_tha_o_do_san` — PR làm gãy thêm một bài trong ô vốn đã đỏ ở nhánh
  chính sẽ lọt (so theo tên ô), chỉ lộ khi kho trả xong nợ đỏ; `luoi_gop_nhanh` — khai thiếu một luồng có đọc mã thì lối
  gộp nhanh gộp chồng lên nhánh chính đỏ thật; `feature_loop.suite_long_running` — bộ bài khai dài giữ lượt chấm lâu tới số
  phút đã khai (tối đa 240), và khai sai dạng «tên: số phút» thì bị bỏ qua im lặng.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref v3.8.0` (KC1).
Đối chiếu tập hồ sơ của mốc sau bằng `_acceptance/release-3-8-0/chay.sh cua-so <mốc-trước>`; hai gói chỉ đổi số so bằng
`_acceptance/release-3-8-0/chay.sh goi-doi`.

**Kho nhận** (chủ kho chọn ở Cổng Phạm vi 12/12): `onehub-inventory` (đang ghim `v3.7.0` từ 09/12 — Mốc E đã được kho này
nhận); Inventory đã bật năm khoá của 3.7.0 và chạy hai đợt Điều phối trên hai máy — đúng hình dạng tám hàng của mốc này
nhắm tới. `crm` (đang ghim `v3.3.0`) và `onehub-quy-hang` (`v3.0.0`) chờ vòng nâng riêng. Mốc chỉ tính là «được kho nhận»
khi có một commit ở nhánh chính kho ấy kéo kit ở thẻ `v3.8.0`.

**Chiến dịch ghim lại của mốc** (GUIDE §7.1): danh sách rút bằng quan hệ, không chọn tay — vòng đo vị từ «bằng chứng còn
mới» (`pr-san-sang.mjs --chi-xet`) trên mọi hồ sơ đã ký ở hai điểm, thẻ `v3.7.0` (272 hồ sơ, 20 còn mới) và nhánh mốc sau
commit nâng số `e07a4268` (280 hồ sơ, 0 còn mới): **hai mươi hồ sơ còn mới ở thẻ đều hoá cũ trong cửa sổ**, trong đó có
`release-3-7-0`; 252 hồ sơ đã cũ từ trước thẻ giữ lý do của các mốc trước. Danh sách gồm **hai mươi tám hồ sơ** — tám hồ sơ
của cửa sổ và hai mươi hồ sơ còn mới ở thẻ (`_acceptance/release-3-8-0/chay.sh`, biến `GHIM`). **Làn chung thứ nhất** tại
`6b0c7701` (`repin-20261212T062707Z-42975`, «một phần», 24/28, 243,3 phút) bị thay bằng làn thứ hai sau khi mốc sửa lệnh bọc
`giu-nhip`: đổi một tệp gói Điều phối là cả danh sách phải ghim lại. **Làn chung thứ hai** tại `5d241c1a`
(`repin-20261212T220855Z-23515`), kết cục **«một phần»**: 11 lệnh bộ test xanh, 25/28 hồ sơ ghim, 235 lệnh khác nhau,
213,3 phút, 0 lệnh chập chờn, 0 eval gọi model. Ba hồ sơ còn lại, mỗi hồ sơ một lý do, đều KHÔNG vì vật:
`release-3-7-0` E7 đọc độ mới của các hồ sơ khác trước khi chính làn ấy ghi pin cho chúng — ghim riêng tại `8811c5c4`
(`repin-20261213T014231Z-22003`, **xanh**, 67,3 phút); `lenh-gop-khong-chan-vi-do-san` và
`pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh` E9 đọc ô CI «tests · dieu-phoi» của chính commit được ghim, nên chỉ ghim được sau
khi commit ấy lên GitHub — lưới trước khi đẩy chặn lần đẩy vì chính hai hồ sơ này còn cũ, chủ kho đẩy tay một lần, rồi ghim
tại `32dc7c09` (`repin-20261213T025346Z-48119`, **xanh**, 70,2 phút). Cả hai mươi tám hồ sơ còn mới ở HEAD (`chay.sh
ghim-lai`). **Mốc sửa một thước** trên đường đi: nhóm `cua-so` của `release-3-7-0` (E3) đo tới HEAD nên đỏ mãi sau thẻ —
neo đỉnh cửa sổ vào thẻ của chính mốc (dòng `fix` ở sổ quyết định của hồ sơ mốc, hiện ở Cổng Bằng chứng). Chín eval ngoài
làn máy của các hồ sơ đã ghim (ui-check, judgment) không được chứng lại; **không eval nào trong số đó có vật đo bị diff
chạm** (`evals_not_machine_touched` rỗng ở mọi dòng pin).

**Năm dòng số của luật (c)**: TÁM vòng trong mẫu số (giờ VN). Định nghĩa giữ như mốc 3.7.0, đo bằng
`_acceptance/release-3-1-1/do-dong-1.sh` (bảng ở `_acceptance/release-3-8-0/do-dong-1.md`); nguồn từng ô và cách đếm:
`_acceptance/release-3-8-0/so-lieu.md`. Dòng 2 lấy từ lệnh đếm của gói đợt (`demDot` trên thư mục đợt đã đóng) và phần tổng
kết của báo cáo đợt. Dòng 4–5 lấy từ bảng vai trò của `usage-report.md`: vật = baseline + machine + judge + ui · tìm-lỗi =
review + refute · tổng hợp = triage + capture + synthesize.

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người — lệnh đếm đợt (trần) | 3 · lượt bị hạ tầng đốt (đếm tay) | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `khuon-luat-dot-khop-goi` (#124, NM9) | máy không đo được · 0 g 13 · 1 | 2 (3) | 0 | 48 677 · 34,6 / 47,8 / 17,6 | 2,9 |
| `khoa-cham-cap-may-co-hang-cho` (#123, NM3) | 1 g 09 · 0 g 13 · 3 | 1 (3) | 1 | 130 688 · 11,3 / 76,3 / 12,4 | 3,5 · 3,8 · 3,1 |
| `hang-cho-hang-may-kia-tu-vao` (#127, NM1) | 0 g 36 · 0 g 13 · 3 | 1 (3) | 1 | 86 761 · 25,8 / 56,3 / 17,9 | 4,9 · 0,8 · 2,4 |
| `lenh-gop-khong-chan-vi-do-san` (#125, NM7) | máy không đo được · đếm tay 1 g 55 · 6 | 2 (3) | 4 | máy không đo được — không có `usage-report.md` | máy không đo được |
| `thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky` (#134, NM10) | 0 g 41 · 0 g 11 · 2 | 1 (3) | 1 | 61 879 · 30,6 / 50,8 / 18,6 | 3,6 · 2,0 |
| `soat-may-phu-luc-mo-dot` (#135, NM12) | máy không đo được · 0 g 12 · 1 | 1 (3) | 0 | 57 883 · 31,8 / 56,1 / 12,1 | 4,7 |
| `bo-bai-chung-khai-duoc-lenh-dai` (#133, NM11) | 5 g 34 · 3 g 14 · 2 | 2 (3) | 0 | 64 436 · 34,6 / 44,6 / 20,7 | 4,9 · 6,1 |
| `pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh` (#131, NM8) | 12 g 16 · 6 g 39 · 5 | 1 (3) | 1 | máy không đo được — không có `usage-report.md` | máy không đo được |

- **Nửa làm-xong → ký rỗng ở bộ đo cho ba hồ sơ, hai lý do.** NM9 và NM12 — khuyết đã khai ở mốc 3.6.0 và 3.7.0: kho kit
  bật `suites_from_ci`, hợp đồng không qua commit `implemented`. NM7 — mốc làm-xong không tách được vì hợp đồng đi
  `implemented` ↔ lượt chấm sáu lần (`do-dong-1.md`).
- **Ký → gộp:** lệnh đếm đợt đo được năm hàng (trung vị 13 phút, lớn nhất 14) và để ba hàng ở `chua_do` (NM7, NM11, NM8).
  `do-gop.mjs` của kit trên nhánh chính sau khi đợt khép đo thêm NM11 (195 phút) và NM8 (399 phút) — chính nhờ NM10. **NM7
  đếm tay** từ `git log` (commit ghi `machine-cleared` `8f8d6167` là một commit gộp nhánh chính vào nhánh, nên thước không
  thấy nó). Trung vị cả tám hàng 13 phút; lớn nhất **6 g 39** (NM8). Hai số lớn đều có gộp nhánh chính vào nhánh và ghim lại
  sau chữ ký; NM8 còn một lượt ghim bị ngắt. **Ký chưa gộp: 0.** Báo cáo đợt ghi NM11 «khoảng 8 giờ» — đó là làm-xong →
  gộp (8 g 49); ký → gộp đo từ git là 3 g 14.
- **Gọi người: 11 lượt trên tám hàng** theo lệnh đếm đợt (trần 24), không hàng nào vượt trần T2 = 3. **Ngoài thiết kế: ít
  nhất 3, đếm tay**, đều ở NM8 — hai lần chủ kho cho thêm vòng chấm và một lần chủ kho đẩy nhánh bằng tay; ba lượt này
  nằm ngoài con số 11, nên NM8 tính cả phần đếm tay là 4. Lệnh đếm còn ghi 4 lần dùng quyền gộp, báo cáo đợt ghi 3 — chưa
  đối chiếu.
- **Lượt bị hạ tầng đốt: ít nhất 8 / 23, đếm tay** (Mốc E: 0 / 8). Lớp chính là ca soát chung P161 (năm lượt trên bốn hàng) —
  mục E của hạt giống khe kit; phân loại chưa đối chiếu với báo cáo phiên từng hàng.
- **Token và phút gộp sáu hồ sơ đo được: 450 324 out-token, 25,2 / 58,7 / 16,0 %, 2 561 giây ≈ 43 phút qua 12 lượt.** Hai
  hàng nhiều lượt chấm nhất (NM7 sáu, NM8 năm) không có `usage-report.md`, nên con số gộp thấp hơn chi phí thật của cửa sổ;
  không ước bù.

**Khoá đã phát hành: k/N kho bật** (N = 3 kho tiêu thụ trên máy, nhánh chính 12/12; bảng đủ ở `so-lieu.md`): ba khoá mới của
cửa sổ 0/3 · khoá của 3.7.0 `pre_push_premerge`, `repin_scope`, `ghim_lai_chi_dau_hang_gop`, `may_phu`, `lan_db` 1/3
(Inventory) · `suites_after_evals` (3.5.0) 1/3 (Inventory) · `suites_from_ci`, `duong_nen_doc_lai`, `suite_paths` 0/3.
Thẻ kit đang ghim: Inventory `v3.7.0` · crm `v3.3.0` · Quỹ hàng `v3.0.0`.

**Đọc số:**
- **Ký → gộp là đoạn đắt của cửa sổ, và nó dồn vào đúng ba hàng thước cũ không thấy.** Năm hàng đi thẳng tốn 11–14 phút;
  ba hàng còn lại tốn 1 g 55, 3 g 14 và 6 g 39. Đây là lớp chi phí đích «gộp được» nhắm tới.
- **Lượt bị hạ tầng đốt tăng từ 0 / 8 lên ít nhất 8 / 23** — gần hết là một ca soát chung (P161) đỏ oan; đây là ứng viên chi
  phí rõ nhất cho cửa sổ kế, đã ghi ở hạt giống khe kit.
- **Tỉ lệ tìm-lỗi 58,7 %** (Mốc E: 62 %; Mốc D: 66 %).

**Điều kiện tin cậy:**
- **(i)** Đường phán quyết ĐỔI ở làn máy: `git diff --stat v3.7.0 HEAD -- plugins/feature-loop/workflows/
  plugins/feature-loop/agents/` không rỗng — `acceptance-verify.js` cho lệnh bộ bài khai trong `suite_long_running` đi đường
  lệnh dài, và dừng BLOCKED khi đối số ấy hỏng (NM11); phần tìm-lỗi (soát → phản bác → REJECT) không đổi. Răng: chiều đỏ —
  đối số hỏng theo bảng viết trước thì lượt chấm BLOCKED trước khi tung tác tử (AC-6 của NM11); chiều im — cùng bộ đối số
  không có `suitesLongRunning` cho kết quả như bản gốc vòng (AC-7 của NM11).
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** ghi được. Tám lượt bị hạ tầng đốt ở dòng 3 là đỏ oan đã
  được chấm lại, không phải phán quyết sai được ký.

**Dự báo năm dòng cho thay đổi của mốc này:** dòng 1 — nửa ký → gộp ↓ ở kho bật `gop_tha_o_do_san` và `luoi_gop_nhanh` (PR
không còn chờ CI vì nợ đỏ sẵn) và ở đợt có PR chạm vùng cấm (mục bấm gộp hiện việc của người ngay khi ký) · nửa làm-xong →
ký = · dòng 2 = (mục bấm gộp đưa một việc vốn của người lên hộp quyết định, không thêm việc; Ngoài-6 của NM8 khai ca đợt tắt
tự gộp tính thừa một lượt) · dòng 3 ↓ ở kho khai `suite_long_running` (bộ bài dài thôi bị cắt giữa lượt) · dòng 4 = · dòng 5
↑ ở kho khai `suite_long_running` (lượt chạy hết bộ bài dài thay vì bị cắt). Máy chạy nhiều đợt: thời gian chờ khoá chấm
cấp máy chia đều hơn giữa các đợt (NM3). Kho không khai gì: dòng 1 và 2 có thể đổi vì mục bấm gộp, các dòng khác =.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs
--root .` (12/12). N không tăng so mốc 3.7.0 — dòng vô hiệu cho cửa sổ này, cấm đọc thành «0 sự cố».

## 3.7.0 — 09/12/2026

Mốc E: mang tới kho tiêu thụ lưới chạy trước mỗi lần đẩy (C2), lệnh gộp đi trọn đường (DP10), chẩn đoán và giảm tải không
oan (DP11), và bốn bản vá gói Điều phối cho đợt có máy chấm phụ, đã gộp vào nhánh chính sau thẻ `v3.6.0`. Có **bốn hồ sơ
được ký** trong cửa sổ — tập đối chiếu bằng `_acceptance/release-3-7-0/chay.sh cua-so` (AC-3 của hồ sơ mốc):
`premerge-nhu-ci-truoc-khi-mo-pr` (#90, C2), `anh-ui-cho-lenh-may-xong` (#92, sửa sự cố), `chan-doan-va-giam-tai-khong-oan`
(#104, DP11) và `lenh-gop-di-tron-duong` (#107, DP10) — cả bốn chủ kho ký. **Bốn PR đổi vật gộp KHÔNG kèm hồ sơ:** #105,
#106, #108, #111 — vật của chúng chỉ được chứng bởi bộ test của kho và bộ test riêng của từng PR, KHÔNG qua lượt chấm nào;
mỗi mục con dưới đây nói thế ở tiêu đề. PR khác trong cửa sổ là tài liệu và ô. Năm gói `acceptance-gate`, `feature-loop`,
`dispatch`, `roadmap`, `knowledge` cùng lên `3.7.0` (`acceptance-gate`, `feature-loop`, `dispatch` đổi vật; `roadmap`,
`knowledge` chỉ đổi số — AC-5); `diagram-design` giữ `3.0.0` vì thư mục của nó không đổi từ thẻ trước (AC-4). Thẻ `v3.7.0`
gắn vào commit gộp của PR mốc.

**Vì sao 3.7.0** (minor, chủ kho chọn ở Cổng Phạm vi 09/12): theo nếp «minor cho bề mặt mới», cửa sổ thêm sáu bề mặt bật
theo lựa chọn — khoá `feature_loop.pre_push_premerge` (C2) và `feature_loop.repin_scope` (#106) trong `config.yaml`; khoá
`ghim_lai_chi_dau_hang_gop` (#105), `may_phu` (#108), `lan_db` (#111) và `suc_khoe.ap_luc_can_so_do` (DP11) trong gói đợt —
cùng trường eval `vung_toan_kho` và CLI `vung-phu-kho.cjs` (#106). Kho không khai chúng chạy như bản trước, TRỪ bốn đổi hành vi
không qua khoá, khai ở «Kho tiêu thụ làm gì khi nhận». Không gỡ bề mặt nào; không đổi khuôn hồ sơ.

**DP10 đi cùng mốc dù Cổng Phạm vi chọn «cắt không DP10»:** lúc mời cổng DP10 chưa có hợp đồng; nó ký và gộp (#107) trước
#111 trên nhánh chính, và nhánh mốc gộp nhánh chính để lấy #111 theo lựa chọn Hỏi-4 — sổ quyết định của hồ sơ mốc ghi dòng
`revisit` thay khuyến nghị Hỏi-3; người ký đảo được ở Cổng Bằng chứng.

### Hàng đã ký chỉ ghim lại một lần, ngay trước khi gộp (#105, hạt giống `2026-12-08-hat-giong-ghim-ngay-truoc-gop` — không có hồ sơ chấm)

- **Đổi gì:** khoá mới `ghim_lai_chi_dau_hang_gop` trong `dieu-phoi.config.json` của gói đợt (vắng = tắt). Bật thì bộ
  phát lịch chỉ cấp đơn `ghim-lai` cho dãy đứng đầu hàng gộp (dãy giữ khoá `merge`, hoặc dãy có đơn `merge` đứng trước),
  và cấp nó trước mọi đơn `s4`; dãy khác chờ, cột «Chờ» của bảng đợt nói lý do. `xin ghim-lai` từ chối ngay dãy không giữ
  và không xin `merge`. Script mới `ve-sinh-ghim.mjs` bọc lệnh ghim: xoá `.next` không theo dõi, cất tạm `.env*` không
  theo dõi trong lúc ghim rồi trả lại, và chạy lẻ trước các lệnh đỏ của lượt ghim đỏ gần nhất. LUAT mẫu thêm bốn bước
  «ký → xin merge → gop → giữ merge, ghim, gộp ngay».
- **Ai bị ảnh hưởng:** chỉ đợt khai khoá. Đợt không khai cấp lượt như cũ.
- **Làm gì khi update:** nâng dispatch TRƯỚC rồi mới thêm khoá vào gói đợt — dispatch cũ gặp khoá này báo «khoá lạ» lúc
  mở đợt. Kho cần `.env.local` cho bộ đo thì biết rằng bước vệ sinh cất nó đi trong lúc ghim (giới hạn đã khai của hạt giống).
- **Ước tính** (đợt studio, 06–08/12): 13 lượt ghim sau ký, 693′ → tối đa 5 lượt; tránh được tới 8 lượt, ≈ 382′. Cận
  trên — lượt ghim ở đầu hàng vẫn có thể đỏ.

### Ghim lại theo phần đổi, và cấm eval mới phủ cả kho (#106, hạt giống `2026-12-08-hat-giong-ghim-lai-theo-phan-doi` — không có hồ sơ chấm)

- **Đổi gì:** khoá mới `feature_loop.repin_scope: diff` (vắng hay `full` = như cũ). Bật thì `repin-lane.mjs` chạy mọi
  suite chung, nhưng chỉ chạy lại eval có `paths` hay tệp lệnh gọi tên giao `git diff <pin cũ>`; eval không bị chạm giữ mã
  đạt ở pin cũ, kèm vết `pham_vi: "phan-doi"` và `evals_giu` trên dòng `repin`. Không chứng được thì chạy (mười một lý do,
  khối `GHIM-PHAN-DOI-LY-DO`); `--tron-bo` chạy trọn. Ở kho khai `stale_scope: paths` hoặc `repin_scope: diff`,
  `s4-args.mjs` thoát 2 cho eval MỚI mang `paths` khớp mọi tệp, trừ khi eval khai `vung_toan_kho: "<lý do>"`; mục đã có ở
  mốc so được giữ. CLI mới `acceptance-gate/scripts/vung-phu-kho.cjs --root . --base <ref>` cho CI.
- **Ai bị ảnh hưởng:** kho không khai hai khoá trên: không gì đổi. Kho đã khai `stale_scope: paths`: eval mới mang `**`
  bị chặn ở lượt chấm, kèm lối khai ngoại lệ có tên.
- **Làm gì khi update:** nâng kit lên `3.7.0` TRƯỚC, rồi mới thêm `repin_scope: diff` dưới `feature_loop:` — bản
  cũ bỏ qua khoá và vẫn ghim trọn bộ, nên khai sớm không hỏng gì mà cũng không được gì. Chiến dịch ghim lại của mốc vẫn
  chạy `--tron-bo` — đó là lưới cuối cho phụ thuộc nằm ngoài `paths`.
- **Ước tính** (15 lượt ghim thật của đợt studio): giữ được 48 / 184 eval máy, ≈ 1–2 giờ mỗi đợt.

### Lệnh gộp đi trọn đường (hồ sơ `lenh-gop-di-tron-duong`, T2 — DP10)

- **Đổi gì:** trong gói Điều phối, lối gộp PR ngoài hàng nay đọc bản uỷ quyền và ghi một dòng dùng quyền kèm đường đảo
  TRƯỚC khi gộp, và báo cáo đợt đếm lần ấy. Lệnh gộp theo lời gặp hồ sơ máy đã thông thì gọi đúng lệnh kế thay vì từ
  chối cụt. PR nháp do máy mở mà hồ sơ đã ký hay máy đã thông được chuyển sang sẵn sàng rồi gộp; PR người tự chuyển về
  nháp thì lệnh giữ nguyên.
- **Ai bị ảnh hưởng:** mọi đợt dùng `gop`. Lối gộp ngoài hàng: kho có `governance/delegation.yaml` trên nhánh chính
  mà bản ấy không nhận `merge` (hay tệp hỏng khuôn, hay lấy về hỏng) thì lệnh chặn và trả việc bấm gộp cho người; kho
  KHÔNG có tệp ấy vẫn gộp như bản trước, chỉ ghi thêm một dòng dùng quyền (`can_cu: o-tu-gop`).
- **Làm gì khi update:** không gì. Tài liệu vận hành vẫn nói «lệnh gộp chặn mọi PR nháp» — đọc theo hành vi mới
  (Ngoài-19).
- **Giới hạn đã khai:** 16 mục Known limits chọn ở Cổng Bằng chứng 09/12; sáu mục chọn «mở hợp đồng mới» (Ngoài-1, 5, 6,
  7, 9, 15) có hạt giống từ #112 — `2026-12-09-hat-giong-may-cham-phu-khi-hong-va-khi-ap-ket-qua` (năm mục đầu) và
  `2026-12-09-hat-giong-ve-sinh-ghim-mat-ban-env-da-cat` (Ngoài-15); sổ, chưa là ô. Đáng nhớ cho kho bật `ghim_lai_chi_dau_hang_gop` (#105): dãy vừa gộp xong
  muốn ghim lại chính hồ sơ ấy bị từ chối hay bị bảo xin quyền gộp trước, dù tài liệu hứa cho qua — phải lách tay
  (Ngoài-12, Ngoài-16).

### Chẩn đoán và giảm tải không oan (hồ sơ `chan-doan-va-giam-tai-khong-oan`, T2 — DP11)

- **Đổi gì:** chẩn đoán của đợt không còn bảo dãy chỉ còn chờ chủ kho «giăng lại lệnh chờ», kể cả khi dãy giữ lượt chấm
  (BO1). `yeu-cau can-nguoi` in thêm dòng «không chờ tệp trả lời» (BO2). Khoá mới `suc_khoe.ap_luc_can_so_do: true`:
  cờ áp lực bộ nhớ bị số đo cùng nhịp bác khi đọc được chỗ trống và tốc độ swap-in không vượt `swapin_mb_phut` — lượt
  chấm và đường nền được cấp lại, lượt thiếu chỗ vẫn bị chặn riêng (BO3).
- **Ai bị ảnh hưởng:** mọi đợt nhận BO1 và BO2. BO3 chỉ ở đợt bật khoá; khoá vắng hay khác `true` thì hành vi cũ từng
  byte (AC-7).
- **Làm gì khi update:** không gì. Muốn BO3 thì nâng dispatch lên `3.7.0` TRƯỚC rồi thêm khoá vào khối `suc_khoe` của
  gói đợt.
- **Giới hạn đã khai:** (1) khoá bật mà cờ áp lực bị bác thì lượt có nhu cầu CHƯA hiệu chuẩn được cấp như lúc không áp
  lực — ngưỡng mở lại: ≥1 lượt bị giết vì hết bộ nhớ (mã 137) khi `trang-thai.json` ghi `apLucBiBac`; (2) ngưỡng swap-in
  yên mặc định là 0, nên máy luôn có swap-in nhỏ không bao giờ bác được cờ trừ khi đợt khai `swapin_mb_phut`; (3) gõ nhầm
  giá trị khoá (khác `true`) thì tính năng tắt im lặng (Ngoài-2, Known limits ở Cổng Bằng chứng). Ngoài-1 — câu «không
  chờ tệp trả lời» của BO2 trái đường trả lời đang có — chủ kho chọn «mở hợp đồng mới»; hạt giống
  `2026-12-08-hat-giong-can-nguoi-tra-loi-qua-xong`, sổ, chưa là ô.

### Dừng lượt nặng là dừng cả cây, rồi hạ lane DB (#111, hạt giống `2026-12-09-hat-giong-dung-ca-cay-va-lan-db` — không có hồ sơ chấm)

- **Đổi gì:** `giu-nhip.mjs`, `ve-sinh-ghim.mjs` và `may-phu.mjs` chạy lệnh nặng dưới một bộ dừng chung
  (`dung-cay.mjs`). Lượt bị dừng — lệnh bọc nhận TERM/INT/HUP, bộ phát lịch thu hồi khoá của phiên giữa lượt, hay kết
  nối ssh tới máy phụ đóng — thì TERM cả cây tiến trình, chờ 10″, KILL phần còn lại và kiểm lại; còn tiến trình nào thì
  dòng báo nêu pid. Trước đây chỉ tiến trình con trực tiếp nhận tín hiệu, nên `ci-db.sh` và worker vitest (lờ TERM) sống
  tiếp và giữ lane Postgres. Khoá mới `lan_db {len, xuong}` trong `dieu-phoi.config.json` (vắng = tắt): lượt mang `--db
  <lane>:<cổng>` tự dựng lane trước khi chạy và hạ nó khi xong hay bị dừng, ở đúng máy chạy lượt — không lượt nào tin
  lane mà bước trước để lại. Trên máy phụ, dừng lượt đi qua chính kết nối ssh (đóng stdin); máy phụ báo về sự kiện
  `may-phu-dung`; lượt kế trên máy phụ dừng lượt cũ còn sống trước khi đặt lại worktree.
- **Ai bị ảnh hưởng:** mọi đợt chạy lệnh qua `giu-nhip.mjs` — dừng lượt nay chậm tối đa 10″ khi có tiến trình lờ TERM, và
  không còn để sót tiến trình. Kho chạy máy phụ: máy phụ cần `node` trong `zsh -l` (đã cần cho `ve-sinh-ghim`).
- **Làm gì khi update:** không gì. Muốn lane tự dựng/hạ: nâng dispatch lên `3.7.0` TRƯỚC (dispatch `3.6.0` báo `lan_db`
  là «khoá lạ»), rồi thêm `lan_db` vào gói đợt và `--db <lane>:<cổng>` vào lệnh bọc của lượt dùng DB (LUAT mẫu ghi dòng
  lệnh; README của dispatch, mục «Dừng lượt nặng và lane DB»).
- **Giới hạn đã khai** (hạt giống, mục 4): lệnh bọc ngoài bị KILL thì không dừng được cây (trên máy phụ cây vẫn dừng khi
  đầu kia thấy kết nối đóng); ssh 255 giữa lượt thì máy chính không xác minh được cây ở máy phụ đã dừng (sự kiện
  `may-phu-hong` ghi `cay_tu_xa`); tiến trình tự tách khỏi cây (daemon, container Docker) không thuộc cây — lane do lệnh
  `xuong` hạ.

### Máy chấm phụ cho đợt (#108, hạt giống `2026-12-08-hat-giong-may-cham-phu` — không có hồ sơ chấm)

- **Đổi gì:** khoá mới `may_phu` trong `dieu-phoi.config.json` của gói đợt (mặc định tắt). Bật thì bộ phát lịch có
  khe nặng thứ hai ở một máy khác nối qua SSH: lượt ghim lại và đường nền chạy ở đó trước, khe chính của máy chính để
  cho lượt chấm. Thợ bọc lệnh nặng qua `may-phu.mjs`; máy phụ chết thì lượt tự về máy chính, không chặn đợt. Sổ đo
  máy ghi tên máy và khe của mỗi lượt.
- **Ai bị ảnh hưởng:** kho có máy thứ hai muốn dùng. Kho không khai khoá thấy y như cũ (lệnh chờ, sổ đo, khoá).
- **Làm gì khi update:** không gì. Muốn dùng: nâng dispatch lên `3.7.0` TRƯỚC (dispatch `3.6.0` báo `may_phu` là «khoá
  lạ»), cài cùng bản kit trên máy phụ, clone kho ở đó, thêm khoá `may_phu`
  vào gói đợt (README của dispatch, mục «Máy chấm phụ») và chép dòng lệnh mới của LUAT mẫu vào LUAT của đợt.

### Người chấm giao diện không ghi vào hồ sơ khi lệnh máy còn chạy (sửa, sự cố onehub-inventory `so-chu-nha` lượt 3)

- **Đổi gì:** trong lượt chấm, khung hình và tệp mạng của tiêu chí soi giao diện trước đây rơi thẳng vào
  `evidence/` của hồ sơ trong lúc các lệnh máy cùng lượt còn chạy; bộ test nào canh `_acceptance/` (lưới của
  onehub-inventory quanh bộ có đăng nhập) thấy hồ sơ đổi giữa chừng và đỏ oan. Nay người chấm lưu vào chỗ tạm
  `.acceptance-runs/<slug>/s4-ui/<nhãn lượt>/` (tự bỏ khỏi git), và máy chép sang `evidence/` cùng tên SAU khi lệnh máy
  cuối cùng xong; chỉ tệp chép khớp từng byte mới được báo cáo trỏ tới `evidence/…`. Chép hỏng thì báo cáo giữ đường
  chỗ tạm thật thay vì khai một tệp không có. Thêm một tác tử nhỏ mỗi lượt có tiêu chí soi giao diện.
- **Ai bị ảnh hưởng:** mọi kho có tiêu chí `ui-check`. Hồ sơ, `evals.yaml`, tham số chấm và báo cáo giữ nguyên dạng.
- **Làm gì khi update:** không gì. Kho nào chưa bỏ `.acceptance-runs/` khỏi git thì bước dựng chỗ tạm tự ghi
  `.acceptance-runs/.gitignore`.

### Lưới chạy trước mỗi lần đẩy (hồ sơ `premerge-nhu-ci-truoc-khi-mo-pr`, T2 — C2)

- **Đổi gì:** khoá mới `feature_loop.pre_push_premerge` (mặc định tắt). Bật thì trước mỗi lần đẩy — cả lệnh `git push`
  của phiên (móc PreToolUse của `feature-loop`) lẫn `pr-san-sang.mjs` — máy dựng cây gộp nhánh đang làm với nhánh chính
  (lấy mới nhánh chính, trần 30 giây), chạy đúng lưới trước-gộp mà CI chạy trên cây đó, và chặn lần đẩy nếu còn dòng vi
  phạm tránh được. Dòng «dở theo thiết kế» (vòng chưa chấm, chờ ký) chỉ báo, không chặn. Hồ sơ chờ ký được soi trước
  chữ ký: hai luật lưới bỏ qua khi `human_signoff` còn trống (bằng chứng cũ, đối chiếu lại bằng chứng) chạy ngay.
  Mỗi lần chạy ghi một dòng vào `<git-common-dir>/truoc-khi-day.jsonl`.
- **Ai bị ảnh hưởng:** chỉ kho khai khoá. Kho kit tự bật khoá này trong vòng thử.
- **Làm gì khi update:** muốn dùng thì thêm `pre_push_premerge: true` dưới `feature_loop:` trong
  `_acceptance/config.yaml`. Không khai thì mọi lần đẩy chạy như bản trước.

**Kho tiêu thụ làm gì khi nhận:**

- **Cài:** đổi ghim kit sang thẻ `v3.7.0` (khuôn GUIDE §5.3; kho có biến `KIT_TAG` thì đổi nó), cài sáu gói theo ĐÚNG THẺ
  `v3.7.0` rồi `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v3.7.0 --root <bản clone kit đã git
  fetch --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI. Kho đang ở 3.5.0 trở về trước làm thêm phần «Kho tiêu thụ làm gì khi
  nhận» của từng mục ở giữa.
- **Thứ tự: nâng kit TRƯỚC, bật khoá SAU.** Dispatch `3.6.0` từ chối `ghim_lai_chi_dau_hang_gop`, `may_phu` và `lan_db` là
  «khoá lạ», nên bộ phát lịch của đợt không khởi động nếu gói đợt khai chúng trước khi cài `3.7.0`.
- **Lớp chép CI: chép lại hai tệp** — `scripts/so-khoa.cjs` và `scripts/hop-thu/hinh-dang.mjs`; 39 tệp còn lại của khối
  INIT-CI-COPY-LIST (41 tệp) không đổi từ `v3.6.0`, không có tệp mới. `so-khoa.cjs` chỉ thêm dòng sổ khoá cho các khoá mới
  (lệnh kiểm khoá liệt thêm chúng, trạng thái «vắng — hành vi cũ»); `hop-thu/hinh-dang.mjs` nhận thêm ba khoá gói đợt
  `ghim_lai_chi_dau_hang_gop`, `may_phu`, `lan_db`. Hai tệp không nạp tệp nào mới — chép riêng từng tệp vẫn chạy.
- **Bốn đổi hành vi không qua khoá:** (1) kho có tiêu chí `ui-check`: người chấm giao diện ghi vào chỗ tạm
  `.acceptance-runs/<slug>/s4-ui/…` rồi máy chép sang `evidence/` sau lệnh máy cuối — hồ sơ, evals và báo cáo giữ dạng;
  (2) mọi đợt: chẩn đoán không còn bảo dãy chỉ chờ chủ kho «giăng lại lệnh chờ», và `yeu-cau can-nguoi` in thêm một dòng
  (DP11 BO1, BO2); (3) mọi đợt dùng `gop`: lối gộp PR ngoài hàng ghi dòng dùng quyền trước khi gộp, và chặn khi nhánh chính có
  bản uỷ quyền không nhận `merge` — kho không có tệp ấy vẫn gộp như cũ; PR nháp máy mở mà hồ sơ đã ký hay máy đã thông được chuyển sẵn sàng (DP10); (4) mọi đợt chạy lệnh qua `giu-nhip.mjs`:
  dừng lượt là dừng cả cây tiến trình, chậm tối đa 10″ khi có tiến trình lờ TERM (#111).
- **Sáu khoá bật theo lựa chọn và cái giá khi bật:** `pre_push_premerge` — mỗi lần đẩy dựng cây gộp và chạy lưới trước-gộp
  (khoảng 2 phút ở kit); `repin_scope: diff` — ghim lại tin `paths` đã khai, chiến dịch mốc phải chạy trọn bộ; eval mới mang
  `**` bị chặn ở kho đã khai `stale_scope: paths`; `ghim_lai_chi_dau_hang_gop` — hàng đầu giữ khoá `merge` suốt lượt ghim
  (30–90′), hàng sau chờ, và bước vệ sinh cất tạm `.env*` không theo dõi trong lúc ghim; `may_phu` — cần cài cùng bản kit và
  clone kho trên máy phụ, `node` trong `zsh -l`; `lan_db` — lượt mang `--db` tự dựng và hạ lane, không lượt nào tin lane
  bước trước để lại; `suc_khoe.ap_luc_can_so_do` — gõ khác `true` thì tắt im lặng (Ngoài-2 của DP11).
- **Lỗ đã biết đáng nhớ khi bật `ghim_lai_chi_dau_hang_gop`:** dãy vừa gộp xong muốn ghim lại chính hồ sơ ấy bị từ chối hay
  bị bảo xin quyền gộp trước, dù tài liệu hứa cho qua — phải lách tay (Ngoài-12, Ngoài-16 của DP10).

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref v3.7.0` (KC1).
Đối chiếu tập hồ sơ của mốc sau bằng `_acceptance/release-3-7-0/chay.sh cua-so <mốc-trước>`; hai gói chỉ đổi số so bằng
`_acceptance/release-3-7-0/chay.sh goi-doi`.

**Kho nhận** (chủ kho chọn ở Cổng Phạm vi 09/12): `onehub-inventory` (đang ghim `v3.6.0` từ 06/12 — Mốc D đã được kho này
nhận); phiên `bat-may-phu` của kho chờ thẻ này để bật `ghim_lai_chi_dau_hang_gop`, `may_phu` và `repin_scope: diff`. `crm`
(đang ghim `v3.3.0`) và `onehub-quy-hang` (`v3.0.0`) chờ vòng nâng riêng. Mốc chỉ tính là «được kho nhận» khi có một commit
ở nhánh chính kho ấy kéo kit ở thẻ `v3.7.0`.

**Chiến dịch ghim lại của mốc** (GUIDE §7.1): danh sách rút bằng quan hệ, không chọn tay — vòng đo vị từ «bằng chứng còn
mới» (`pr-san-sang.mjs --chi-xet`) trên mọi hồ sơ đã ký ở hai điểm, thẻ `v3.6.0` và commit nâng số `5e71d9d4`: **mười lăm hồ
sơ còn mới ở thẻ đều hoá cũ trong cửa sổ**; 198 hồ sơ đã cũ từ trước thẻ giữ lý do của các mốc trước. Danh sách gồm **mười
chín hồ sơ** (AC-7 của hồ sơ mốc): bốn hồ sơ của cửa sổ — `anh-ui-cho-lenh-may-xong`, `chan-doan-va-giam-tai-khong-oan`,
`lenh-gop-di-tron-duong`, `premerge-nhu-ci-truoc-khi-mo-pr` — và mười lăm hồ sơ còn mới ở thẻ (`anh-ui-check-tren-the-ky`,
`bo-test-doc-tu-ci`, `co-qua-timebox-nhom-da-xong`, `dac-ta-ux-doc-so-man`, `doi-ten-ban-uy-quyen`,
`duong-nen-mot-lan-cho-mot-commit`, `ghim-lai-tren-lop-cu`, `giam-sat-doc-ban-uy-quyen`, `s4-scope-triage`,
`so-gioi-han-co-nguong`, `so-khoa-mot-nguon`, `tep-chung-khong-chan-gop`, `va-dieu-phoi-sau-dot-nen`, `va-loi-dot-nen`,
`xanh-phai-duoc-chung`). **Một làn máy `--tung-ho-so`** tại `5e71d9d4`, làn `repin-20261209T015704Z-58984`, kết cục
**«một phần»**: 11 lệnh bộ test xanh, 18/19 hồ sơ ghim, 169 lệnh khác nhau, 297,7 phút, 0 lệnh chập chờn, 0 eval gọi model.
**Một hồ sơ đỏ vì THƯỚC, không vì vật:** `anh-ui-cho-lenh-may-xong` E5 — vế «không ca test nào bị xoá hay sửa» so gốc vòng
với HEAD, nên đỏ ở mọi commit sau khi nhánh chính sửa `tests/` hợp lệ (7 tệp, bởi các PR gộp sau vòng). Vòng mốc sửa răng cho vế ấy so
gốc vòng với commit vòng được chấm (`74fc6f97` — danh sách rỗng, đúng điều đã đo lúc ký), ghi sổ quyết định của hồ sơ mốc
(dòng `fix`, hiện ở Cổng Bằng chứng), rồi ghim lại riêng hồ sơ đó: làn `repin-20261209T071458Z-44968` tại `79473142` **xanh** — 11 lệnh bộ test và 8 eval máy đạt, 79,8 phút, 0 lệnh chập chờn; cả mười chín hồ sơ còn mới ở HEAD (`chay.sh ghim-lai`). Năm eval ngoài làn máy của mười tám hồ sơ đã ghim (ui-check, judgment)
không được chứng lại; **hai trong số đó có vật đo bị diff chạm** — `doi-ten-ban-uy-quyen` E8 và
`giam-sat-doc-ban-uy-quyen` E11, hai câu hỏi phán xét đọc chỉ dẫn của gói Điều phối (`LUAT.md`, `README.md`, `open.md`,
`close.md`) mà DP10, #108 và #111 sửa — chứng của chúng vẫn là lượt chấm S4 của vòng gốc; làn không chặn (luật 20/09).

**Năm dòng số của luật (c)**: BỐN vòng trong mẫu số (giờ VN). Định nghĩa giữ như mốc 3.6.0, đo bằng
`_acceptance/release-3-1-1/do-dong-1.sh` (bảng ở `_acceptance/release-3-7-0/do-dong-1.md`); nguồn từng ô và cách đếm:
`_acceptance/release-3-7-0/so-lieu.md`. Dòng 4–5 lấy từ bảng vai trò của `usage-report.md`: vật = baseline + machine +
judge + ui · tìm-lỗi = review + refute · tổng hợp = triage + capture + synthesize. Bốn PR không hồ sơ không có vòng nên
không vào mẫu số.

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `premerge-nhu-ci-truoc-khi-mo-pr` (#90, T2) | máy không đo được (đếm tay 1 g 00) · 0 g 13 · 2 (PASS, PASS) | 3 / chưa xác nhận (3) | 0 | 97 072 · 22,4 / 60,3 / 17,3 | 5,7 · 2,0 |
| `anh-ui-cho-lenh-may-xong` (#92, T2) | máy không đo được (đếm tay 0 g 19) · 0 g 11 · 1 (PASS) | 2 / chưa xác nhận (3) | 0 | 61 902 · 31,3 / 49,1 / 19,6 | 6,2 |
| `chan-doan-va-giam-tai-khong-oan` (#104, T2) | 5 g 02 · 3 g 02 · 2 (REJECT, PASS) | 3 / chưa xác nhận (3) | 0 | 86 365 · 40,1 / 44,6 / 15,3 | 75,3 · 1,9 |
| `lenh-gop-di-tron-duong` (#107, T2) | 10 g 29 · 0 g 11 · 3 (REJECT, PASS, PASS) | 3 / chưa xác nhận (3) | 0 | 208 312 · 10,4 / 74,6 / 15,0 | 4,0 · 6,0 · 7,2 |

- **Nửa làm-xong → ký RỖNG ở bộ đo cho hai hồ sơ** (C2, ảnh ui) — khuyết đã khai ở mốc 3.6.0: kho kit bật
  `suites_from_ci`, hợp đồng không qua commit `implemented`. Số trong ngoặc là đếm tay từ dòng `round-tally` lượt 1 tới ký.
- **Ký → gộp lớn nhất là DP11, 3 g 02:** hai lần gộp nhánh chính vào nhánh và một lượt ghim lại SAU chữ ký. **DP10 gộp
  nhánh chính vào nhánh 6 lần trước chữ ký**; lần cuối làm bằng chứng cũ và đẻ lượt chấm 3. Đây là lớp chi phí #105 và
  #106 nhắm tới. **Ký chưa gộp: 0.**
- **Gọi người ngoài thiết kế: chưa xác nhận** ở cả bốn — báo cáo phiên không đọc được từ hồ sơ; ô để trống, không ghi 0.
- **Lượt chấm:** 8 lượt, 2 REJECT đều vì vật (DP11 AC-6, DP10 AC-5) — **0 / 8** đốt.

**Khoá đã phát hành: k/N kho bật** (N = 3 kho tiêu thụ trên máy, nhánh chính 09/12; bảng đủ ở `so-lieu.md`): sáu khoá mới
của cửa sổ 0/3 — kho kit bật `pre_push_premerge` cho chính nó · khoá của 3.6.0 `suites_from_ci` 0/3 · ba khoá của 3.5.0
`duong_nen_doc_lai`, `suite_paths`, `suites_after_evals` 0/3 — hai mốc liền 0 kho bật, đến lúc hỏi lại người hưởng (đề
xuất 28/11 §3). Mốc này có một kho chờ bật ba khoá (Inventory, phiên `bat-may-phu`).

**Đọc số:**
- **Phút máy của lượt chấm: 108 phút qua 8 lượt**, trong đó 75 phút là lượt 1 của DP11 (bộ test `tests/dieu-phoi/**` chạy
  tại máy, không thuộc khoá nào đọc từ CI); bảy lượt còn lại 2–7 phút.
- **Tỉ lệ tìm-lỗi 62 %** (Mốc D: 66 %), riêng DP10 75 %: lượt 3 chỉ chạy 2 eval mà phần soát vẫn soát lại cả vật.
- **Ký → gộp đo được ở cả bốn hồ sơ** — lần đầu từ khi có dòng này; trung vị 0 g 12, đuôi 3 g 02.

**Điều kiện tin cậy:**
- **(i)** Đường phán quyết ĐỔI ở làn máy: `git diff --stat v3.6.0 HEAD -- plugins/feature-loop/workflows/
  plugins/feature-loop/agents/` không rỗng — `acceptance-verify.js` thêm bước chép ảnh ui sau lệnh máy cuối (hồ sơ ảnh ui);
  phần tìm-lỗi (soát → phản bác → REJECT) không đổi. Răng: chiều đỏ — ca ui-anh-ngoai-ho-so (ảnh ghi thẳng vào hồ sơ thì
  đỏ); chiều im — hồ sơ không có tiêu chí giao diện chạy như cũ. Giới hạn đã khai: bước so từng byte sau khi chép chưa có
  ca đỏ thật (Ngoài-5 của hồ sơ ấy).
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** ghi được.

**Dự báo năm dòng cho thay đổi của mốc này:** dòng 1 — nửa ký → gộp ↓ ở kho bật `ghim_lai_chi_dau_hang_gop` và
`repin_scope` (ít lượt ghim lại, lượt ngắn hơn) · nửa làm-xong → ký = · dòng 2 = · dòng 3 ↓ ở kho bật `may_phu` và `lan_db`
(lượt không còn đỏ vì lane bỏ lại) · dòng 4 = · dòng 5 = (lượt chấm không đổi; phút ghim lại nằm ngoài lượt chấm). Kho
không khai gì: cả năm dòng =.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs
--root .` (09/12). N không tăng so mốc 3.6.0 — dòng vô hiệu cho cửa sổ này, cấm đọc thành «0 sự cố».

## 3.6.0 — 05/12/2026

Mốc D: mang tới kho tiêu thụ hàng TC10 — lượt chấm đọc bộ test từ CI thay vì chạy lại ở máy —, đã gộp vào nhánh chính sau
thẻ `v3.5.0`. Có **ba hồ sơ được ký** trong cửa sổ — tập đối chiếu bằng `_acceptance/release-3-6-0/chay.sh cua-so` (AC-3
của hồ sơ mốc): `bo-test-doc-tu-ci` (#86, TC10, chủ kho ký), cùng `co-qua-timebox-nhom-da-xong` và `ghim-lai-tren-lop-cu`
(#85, hai ô chờ từ tháng 9 mà vật đã giao qua đường khác — PR rà 16 ô chờ ghim lại chúng rồi đổi `verified` →
`machine-cleared`; không mang vật mới, không vào năm dòng số). PR khác gộp trong cửa sổ: #87 (hạt giống — tài liệu). Năm
gói `acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` cùng lên `3.6.0` (`acceptance-gate`,
`feature-loop` đổi vật; `dispatch`, `roadmap`, `knowledge` chỉ đổi số — AC-5); `diagram-design` giữ `3.0.0` vì thư mục của
nó không đổi từ thẻ trước (AC-4). Thẻ `v3.6.0` gắn vào commit gộp của PR mốc.

**Vì sao 3.6.0** (minor, chủ kho chọn ở Cổng Phạm vi 05/12): theo nếp «minor cho bề mặt mới», cửa sổ thêm một bề mặt bật
theo lựa chọn — khoá `feature_loop.suites_from_ci` cùng `feature_loop.suites_from_ci_workflow` (TC10) — và cờ mới
`pr-san-sang.mjs --cuoi-s3`. Kho không khai khoá thì lượt chấm chạy như bản trước. Lớp chép CI có một tệp MỚI, không chỉ
tệp đổi byte. Không gỡ bề mặt nào; không đổi khuôn hồ sơ.

### Bộ test đọc từ CI (hồ sơ `bo-test-doc-tu-ci`, T2 — TC10)

Gốc: ô `_acceptance/bo-test-doc-tu-ci/opportunity.md` (Cổng Đáng `build`, chủ kho 05/12, hàng TC10) — neo «hàng AN1, dãy
D1 của đợt moc-b-2911 ngày 30/11: dãy mở 7 giờ 37 phút mà tự làm việc khoảng 37 phút; chờ khoá 190 phút (duong-nen 35, s4
87 và 68) vì mỗi lượt chấm giữ khoá 73 phút, trong đó 61 phút là bốn mảnh bộ test chạy nối tiếp.»

- **Vật:** Kho khai khoá thì lượt chấm S4 không chạy các khoá bộ test đã khai tại máy, một bước sau lượt chấm đọc kết quả
  từng job CI trên đúng commit; thẻ Cổng Bằng chứng chỉ dựng khi đã đọc; kho không khai chạy như bản trước từng byte
- **Giới hạn đã khai:** 9 mục chọn ở Cổng Bằng chứng 05/12 — 8 ghi Known limits, 1 mở hợp đồng mới (Ngoài-4 — CI chạy lại
  cùng lượt thì thẻ có thể nói ngược báo cáo; hạt giống `docs/plans/2026-12-05-hat-giong-doc-ci-chay-lai-cung-luot.md`);
  sau chữ ký thêm một hạt giống (lệnh gộp đọc CI của đầu nhánh cũ ngay sau khi đẩy —
  `docs/plans/2026-12-05-hat-giong-gop-doc-ci-cu-ngay-sau-day.md`, PR #87). Đáng nhớ nhất: «Kho có nhiều quy trình CI mà
  chưa khai quy trình nào chạy bộ test có thể bị hạ nhầm thành bị chặn và mất một lượt chấm; khai
  `suites_from_ci_workflow` để tránh.» (Ngoài-1)

**Kho tiêu thụ làm gì khi nhận:**

- **Cài:** đổi ghim kit sang thẻ `v3.6.0` (khuôn GUIDE §5.3; kho có biến `KIT_TAG` thì đổi nó), cài sáu gói theo ĐÚNG THẺ
  `v3.6.0` rồi `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v3.6.0 --root <bản clone kit đã git
  fetch --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI. Kho đang ở 3.4.0 trở về trước làm thêm phần «Kho tiêu thụ làm gì khi
  nhận» của từng mục ở giữa.
- **Lớp chép CI: chép lại ba tệp** — `scripts/doc-ci-trang-thai.cjs` (MỚI — khối INIT-CI-COPY-LIST nay 41 tệp),
  `scripts/khong-can-nguoi.mjs` và `scripts/so-khoa.cjs`; 38 tệp còn lại không đổi từ `v3.5.0`. **Chép cả ba cùng lượt:**
  `khong-can-nguoi.mjs` mới nạp `doc-ci-trang-thai.cjs` ở bước máy đã thông KHÔNG điều kiện, nên chép nó mà thiếu tệp mới thì
  bước ấy hỏng ở MỌI kho, kể cả kho không bật khoá (dòng ghi chú của tệp mới trong `acceptance-init.md` nói «hỏng ở kho bật
  khoá» — hẹp hơn mã; kiểm lại 05/12 ở S3 của mốc). `gate-card.js` nạp tệp ấy có kiểm tồn tại trước. `so-khoa.cjs` chỉ thêm
  hai dòng sổ khoá: chép thì lệnh kiểm khoá liệt thêm `suites_from_ci` và `suites_from_ci_workflow`, trạng thái «vắng — hành
  vi cũ».
- **Khoá `feature_loop.suites_from_ci` bật theo lựa chọn** (mỗi dòng «<khoá bộ test> <mẫu tên job>»; khoá kèm
  `feature_loop.suites_from_ci_workflow` chọn workflow CI để đọc). Kho không khai: tệp args S4, lượt chấm giả, thẻ Cổng Bằng
  chứng và bước máy đã thông giống bản trước từng byte (AC-1 của TC10). Hồ sơ chấm trước khi kho bật khoá đi đường đọc cũ —
  thẻ in «không áp», không phải chấm lại.
- **Cái giá khi bật:** vòng chờ lượt CI trên đúng commit lượt chấm sau lượt chấm (`doc-ci.mjs --write --cho <phút>`); GitHub
  hỏng thì vòng BLOCKED, KHÔNG tự chạy bộ test tại máy; cuối S3 phải đẩy nhánh và mở PR nháp (`pr-san-sang.mjs --cuoi-s3`)
  để CI có lượt mà đọc. Sau mỗi lần đẩy, chờ lượt CI mới của đúng đầu nhánh trước khi đọc — hai hạt giống ở trên là bẫy
  đã biết của bước này.
- **Known limits đáng nhớ của TC10:** kho có nhiều workflow CI mà chưa khai `suites_from_ci_workflow` có thể bị hạ nhầm
  thành BLOCKED và mất một lượt chấm (Ngoài-1); CI chờ quá lâu hai lần liền thì người được gọi mà không có thẻ để đọc và ký
  (Ngoài-2); dòng bộ test đọc từ CI không lên ô cạnh gãy của thẻ khi lượt bị hạ thành BLOCKED (Ngoài-3). Năm mục còn lại là
  độ chặt của phép kiểm trong bộ test của kit (Ngoài-5 … Ngoài-9), không đổi hành vi ở kho.
- **Hai hồ sơ của PR #85 không đổi gói nào:** kho tiêu thụ nhận engine như cũ ở phần này.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref v3.6.0` (KC1).
Đối chiếu tập hồ sơ của mốc sau bằng `_acceptance/release-3-6-0/chay.sh cua-so <mốc-trước>`; ba gói chỉ đổi số so bằng
`_acceptance/release-3-6-0/chay.sh goi-doi`.

**Kho nhận** (chủ kho chọn ở Cổng Phạm vi 05/12; lộ trình không ghi kho nhận cho mốc này): `onehub-inventory` (đang ghim
`v3.5.0` — kho duy nhất đã nhận Mốc C). `crm` (đang ghim `v3.3.0`) và `onehub-quy-hang` (đang ghim `v3.0.0`) chờ vòng nâng
riêng. Mốc chỉ tính là «được kho nhận» khi có một commit ở nhánh chính kho ấy kéo kit ở thẻ `v3.6.0`.

**Chiến dịch ghim lại của mốc** (GUIDE §7.1): danh sách rút bằng quan hệ, không chọn tay — vòng đo vị từ «bằng chứng còn
mới» (`pr-san-sang.mjs --chi-xet`) trên mọi hồ sơ đã ký ở hai điểm, thẻ `v3.5.0` và commit nâng số: **mười ba hồ sơ còn mới
lúc cắt Mốc C đều hoá cũ trong cửa sổ** (mười hai hồ sơ làn mốc 3.5.0 đã ghim, và `release-3-5-0` — hồ sơ này không vào làn
vì eval của nó so với thẻ của chính nó); hồ sơ đã cũ từ trước thẻ giữ lý do của các mốc trước. Danh sách gồm **mười lăm hồ sơ** (AC-7 của hồ sơ mốc): ba hồ sơ của cửa sổ — `bo-test-doc-tu-ci`,
`co-qua-timebox-nhom-da-xong`, `ghim-lai-tren-lop-cu` — và mười hai hồ sơ làn mốc 3.5.0 (`anh-ui-check-tren-the-ky`,
`dac-ta-ux-doc-so-man`, `doi-ten-ban-uy-quyen`, `duong-nen-mot-lan-cho-mot-commit`, `giam-sat-doc-ban-uy-quyen`,
`s4-scope-triage`, `so-gioi-han-co-nguong`, `so-khoa-mot-nguon`, `tep-chung-khong-chan-gop`, `va-dieu-phoi-sau-dot-nen`,
`va-loi-dot-nen`, `xanh-phai-duoc-chung`). **Một làn máy `--tung-ho-so`** tại commit `ca4e353c` (sau commit nâng số), làn
`repin-20261205T125926Z-28592` **xanh**: 11 lệnh bộ test và 149 eval máy đều đạt, 136 lệnh khác nhau, 178,1 phút, 0 lệnh
chập chờn, 0 eval gọi model; cả mười lăm còn mới ở HEAD (`chay.sh ghim-lai`). Không hồ sơ nào ra khỏi làn. Năm eval ngoài làn
máy (ui-check, judgment) không được chứng lại; một trong số đó có vật đo bị diff chạm — vẫn là
`duong-nen-mot-lan-cho-mot-commit` E9 (AC-9, «AC không có chốt máy»), như ở mốc 3.5.0; chứng của nó vẫn là lượt chấm S4 của
vòng NV2. Làn chạy bộ test ở máy, không đọc từ CI: khoá `suites_from_ci` của TC10 chỉ đổi lượt chấm, không đổi làn ghim lại.

**Năm dòng số của luật (c)**: MỘT vòng trong mẫu số — `bo-test-doc-tu-ci` (giờ VN). Định nghĩa giữ như mốc 3.5.0, đo bằng
`_acceptance/release-3-1-1/do-dong-1.sh` (bảng ở `_acceptance/release-3-6-0/do-dong-1.md`); nguồn từng ô và cách đếm:
`_acceptance/release-3-6-0/so-lieu.md`. Dòng 4–5 lấy từ bảng vai trò của `usage-report.md`: vật = baseline + machine +
judge + ui · tìm-lỗi = review + refute · tổng hợp = triage + capture + synthesize.

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `bo-test-doc-tu-ci` (#86, T2) | máy không đo được (đếm tay 1 g 37) · 0 g 23 · 3 (REJECT, REJECT, PASS) | 3 / chưa xác nhận (3): Đáng, Phạm vi, Bằng chứng | 0 (đếm tay) | 219 987 · 15,7 / 66,1 / 18,1 | 4,9 · 5,3 · 5,3 |

- **Nửa làm-xong → ký RỖNG ở bộ đo:** `do-dong-1.sh` lấy làm-xong là commit đầu đưa hợp đồng sang `implemented`; khối
  `DOC-CI` của TC10 để `implemented` ở cây và commit cùng gói bằng chứng, nên hợp đồng đi `approved` → `verified` không có
  commit `implemented`. 1 g 37 là ĐẾM TAY từ commit lượt chấm 1 (`48b77400`, 12:53) tới ký (`c020ddee`, 14:30). Hệ quả: kho bật
  `suites_from_ci` có nửa này rỗng ở bộ đo hiện tại.
- **Ký → gộp 0 g 23** có một commit sau chữ ký (`01ef02f6` — hợp đồng trích tên hạt giống cho ca VC8, đỏ SAU chữ ký lần thứ
  hai liền sau `release-3-5-0`); `do-gop.mjs` của kit trả rỗng vì commit gộp không mang đúng commit chữ ký ở đầu nhánh.
  **Ký chưa gộp: 0.**
- **Gọi người ngoài thiết kế: chưa xác nhận** — lượt sửa VC8 sau chữ ký không có dòng sổ người, báo cáo phiên TC10 không đọc
  được từ hồ sơ; ô để trống chờ chủ kho, không ghi 0.
- **Lượt chấm:** cả ba đọc bộ test từ CI — ba lượt đầu ở kho kit. Hai lượt REJECT đều vì vật (lượt 1: tệp chép CI mới chưa
  khai, lượt CI `47487391311` đỏ năm khoá; lượt 2: ca KM-8), không vì hạ tầng — **0 / 3** đốt.
- **Giới hạn của dòng 4–5:** phút `wall` của lượt chấm KHÔNG gồm bộ test (mười khoá đọc từ CI; chỉ `kiem_ban_cai_moc` và 12
  lệnh răng của hồ sơ chạy trong lượt), và thời gian chờ CI nằm NGOÀI lượt chấm — dòng `gio-may` cuối của vòng: 2 giờ máy,
  0,89 giờ chờ, 2,65 % hạn mức tuần.

**Khoá đã phát hành: k/N kho bật** (N = 3 kho tiêu thụ trên máy, nhánh chính 05/12; bảng đủ ở `so-lieu.md`): khoá mới của
cửa sổ `suites_from_ci` (+ `suites_from_ci_workflow`) 0/3 — kho kit bật cho chính nó · ba khoá của 3.5.0
`duong_nen_doc_lai`, `suite_paths`, `suites_after_evals` 0/3. Khoá 0 kho bật sau hai mốc thì hỏi lại người hưởng (đề xuất
28/11 §3).

**Đọc số:**
- **Phút máy của lượt chấm: 15,5 phút qua 3 lượt** ở kho kit, cạnh 231 phút qua 3 lượt của Mốc C — phần lớn khác biệt là bộ
  test không còn chạy trong lượt. Một vòng là mẫu nhỏ, chưa phải số đo trước–sau.
- **Tỉ lệ tìm-lỗi 66 %** (Mốc C: 47 %) vì phần vật nhỏ đi, không vì tìm-lỗi to ra.
- **Ca VC8 đỏ SAU chữ ký hai vòng liền** (`release-3-5-0`, `bo-test-doc-tu-ci`) — mốc này chạy nó ở máy trước khi mời ký
  (AC-10 của hồ sơ mốc).

**Điều kiện tin cậy:**
- **(i)** Đường phán quyết ĐỔI thành phần ở làn máy: `git diff --stat v3.5.0 HEAD -- plugins/feature-loop/workflows/
  plugins/feature-loop/agents/` không rỗng (`acceptance-verify.js` +8: một dòng sổ `suites-from-ci` nói khoá nào không chạy
  tại máy); phán quyết cuối thêm một bước sau lượt chấm (`doc-ci.mjs` hạ PASS thành REJECT hay BLOCKED); phần tìm-lỗi (soát →
  phản bác → REJECT) không đổi. Đổi KÈM răng cả hai chiều: chiều im — AC-1 của TC10 (kho không khai: args, lượt chấm giả,
  thẻ, bước máy đã thông bằng bản trước từng byte); chiều đỏ — AC-9 của TC10 (bản tiêm lần lượt bỏ lọc sha, chọn lượt đầu,
  đọc kết luận cả lượt, gỡ chốt của thẻ…, mỗi bản đỏ). Điều kiện giữ, trừ các giới hạn đã khai ở trên.
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** ghi được.

**Dự báo năm dòng cho thay đổi của mốc này:** dòng 1 — nửa làm-xong → ký RỖNG ở bộ đo cho kho bật khoá (khuyết của bộ đo,
không phải số) · nửa ký → gộp = · dòng 2 = · dòng 3 ↑ ở kho bật khoá khi GitHub hỏng (vòng BLOCKED thay vì chạy tại máy) ·
dòng 4 = · dòng 5 ↓ ở kho bật khoá (lượt chấm không chạy bộ test đã khai). Kho không khai gì: cả năm dòng =.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs
--root .` (05/12). N không tăng so mốc 3.5.0 — dòng vô hiệu cho cửa sổ này, cấm đọc thành «0 sự cố».

## 3.5.0 — 03/12/2026

Mốc C: mang tới kho tiêu thụ ba hàng của đợt Điều phối – Thợ `moc-c-0212` (02/12–03/12), đã gộp vào nhánh chính sau thẻ
`v3.4.0`. Có **ba hồ sơ được ký** trong cửa sổ — tập đối chiếu bằng `_acceptance/release-3-5-0/chay.sh cua-so` (AC-3 của
hồ sơ mốc): `bo-test-im-truoc-ho-so-cua-vong` (#80, TC9, máy thông), `duong-nen-mot-lan-cho-mot-commit` (#79, NV2, chủ kho
ký) và `luot-cham-khong-chay-lai-dieu-da-biet` (#81, TC7, chủ kho ký). Ba PR khác gộp trong cửa sổ không mang hồ sơ được ký
mới: #77 (chuẩn bị đợt — tài liệu), #78 (ô Cổng Đáng của ba hàng), #82 (hạt giống cho Ngoài-1 của TC7 — gộp giữa vòng mốc,
trước Cổng Phạm vi). Năm gói `acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` cùng lên `3.5.0`
(`acceptance-gate`, `feature-loop` đổi vật; `dispatch`, `roadmap`, `knowledge` chỉ đổi số — AC-5); `diagram-design` giữ
`3.0.0` vì thư mục của nó không đổi từ thẻ trước (AC-4). Thẻ `v3.5.0` gắn vào commit gộp của PR mốc.

**Vì sao 3.5.0** (minor, chủ kho chọn ở Cổng Phạm vi 03/12): theo nếp «minor cho bề mặt mới», cửa sổ thêm bốn bề mặt bật
theo lựa chọn — khoá `feature_loop.duong_nen_doc_lai` (NV2), khoá `feature_loop.suite_paths` và
`feature_loop.suites_after_evals` (TC7), trường eval `carry_inputs` (TC7). Kho không khai chúng thì lượt chấm chạy như bản
trước. Không gỡ bề mặt nào; không đổi khuôn hồ sơ. NV2 có đổi hành vi chạm mọi kho mà không qua khoá — khai thẳng ở «Kho
tiêu thụ làm gì khi nhận», mỗi câu nói đúng phạm vi tiêu chí nó dẫn. Mốc mang theo **một lỗ đã biết mức nặng** của chính
TC7 (Ngoài-1) — xem cùng chỗ.

### Bộ test im trước hồ sơ của vòng (hồ sơ `bo-test-im-truoc-ho-so-cua-vong`, T2 — TC9)

Gốc: «Hàng TC9 của lộ trình kit, đợt `moc-c-0212`; Cổng Đáng ký build ở thẻ khởi tạo 02/12.» Bộ test của kho kit đổi kết
quả khi chỉ hồ sơ của vòng đang chấm đổi, nên lượt chấm đỏ vì chính báo cáo cũ của vòng.

- **Vật:** Bộ test mà lượt chấm S4 chạy không đổi kết quả khi chỉ hồ sơ của vòng đang chấm đổi — bài quét hồ sơ thật bỏ qua
  báo cáo cũ của hồ sơ chưa chấm xong, và vẫn quét hồ sơ ấy ngay khi nó mang báo cáo hiện hành
- **Giới hạn đã khai:** 2 mục máy định tuyến 02/12 (máy thông làn V), cả 2 ghi ở Notes hợp đồng; cộng ba giới hạn khai sẵn
  trong Notes — đáng nhớ nhất: «hồ sơ đỗ ở `implemented` trên nhánh chính với báo cáo cũ thoát bài quét.» Vòng không đổi
  tệp nào dưới `plugins/` — đổi ở bộ test của kho kit.

### Đường nền một lần cho một commit (hồ sơ `duong-nen-mot-lan-cho-mot-commit`, T2 — NV2)

Gốc: ô `_acceptance/duong-nen-mot-lan-cho-mot-commit/opportunity.md` (Cổng Đáng `build`, chủ kho 02/12, hàng `NV2`, mã
`B4a` và `B4b` của `docs/plans/pham-vi-moc-c-0212.md`).

- **Vật:** Kết quả đường nền gắn với commit gốc và được dùng chung — vòng hay dãy thứ hai trên cùng commit đọc lại kết quả
  bộ test thay vì chạy lại (kho tự bật); tệp nền có từ lúc bắt đầu với trạng thái «đang đo», thẻ Cổng Phạm vi không chờ
  nền, và dòng đỏ của nền xong muộn lên thẻ Cổng Bằng chứng
- **Giới hạn đã khai:** 8 mục chọn ở Cổng Bằng chứng 03/12 — 5 ghi ở Notes hợp đồng, 1 chấp nhận không sửa, 2 mở hợp đồng
  mới (Ngoài-4, Ngoài-6 — tệp nền «đang đo» không có đường phát hiện nền đã chết; hạt giống ở PR #83); cộng hai giới hạn khai
  sẵn trong Notes — đáng nhớ nhất: «mục đọc lại không mang phiên bản công cụ ngoài Node mà bộ test gọi; công cụ nâng bản
  giữa hai dãy trên cùng commit thì dãy hai đọc lại kết quả xanh cũ.»

### Lượt chấm không chạy lại điều đã biết (hồ sơ `luot-cham-khong-chay-lai-dieu-da-biet`, T2 — TC7)

Gốc: «Hàng TC7 của lộ trình kit, đợt `moc-c-0212`; Cổng Đáng ký build 02/12. Neo: crm `nang-kit-3-3-0` (ba lượt chấm 30/11,
bộ test chạy trọn ở lượt đã chắc REJECT, phép đo cây cố định chạy ở cả ba lượt) và hồ sơ kit `anh-ui-check-tren-the-ky`
(lượt 2 sửa chín dòng một tệp test mà chạy lại đủ 11 lệnh).»

- **Vật:** Lượt chấm S4 không chạy lại điều đã biết — khoá bộ test mang sang theo paths của nó, eval đỏ thì bộ test không
  chạy, eval khai đầu vào mang sang theo băm; kho không khai gì chạy như bản trước từng byte
- **Giới hạn đã khai:** 9 mục chọn ở Cổng Bằng chứng 03/12 — 6 ghi ở Notes hợp đồng, 2 chấp nhận không sửa, 1 mở hợp đồng
  mới (Ngoài-1, mức nặng — hạt giống `docs/plans/2026-12-03-hat-giong-mang-sang-giu-ma-mong-doi.md`); cộng ba giới hạn khai
  sẵn trong Notes — đáng nhớ nhất: «kho khai `suite_paths` thiếu một tệp mà bộ test thật sự đọc thì lượt mang sang màu
  xanh cũ trên cây mới.»

**Kho tiêu thụ làm gì khi nhận:**

- **Cài:** đổi ghim kit sang thẻ `v3.5.0` (khuôn GUIDE §5.3; kho có biến `KIT_TAG` thì đổi nó), cài sáu gói theo ĐÚNG THẺ
  `v3.5.0` rồi `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v3.5.0 --root <bản clone kit đã git
  fetch --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI. Kho đang ở 3.3.0 trở về trước làm thêm phần «Kho tiêu thụ làm gì khi
  nhận» của từng mục ở giữa — với 3.4.0 là nâng khi kho không có đợt Điều phối nào đang chạy, và chép năm tệp lớp CI của nó.
- **Lớp chép CI: chép lại một tệp** — `scripts/so-khoa.cjs` (khối INIT-CI-COPY-LIST vẫn 40 tệp; 39 tệp còn lại không đổi từ
  `v3.4.0`). Tệp chỉ thêm ba dòng sổ khoá (`feature_loop.suite_paths`, `feature_loop.suites_after_evals`,
  `feature_loop.duong_nen_doc_lai`), không đổi dòng logic nào: chép thì lệnh kiểm khoá liệt thêm ba khoá, trạng thái «vắng
  — hành vi cũ»; không chép thì CI vẫn chạy như 3.4.0.
- **Ba khai báo mang sang của TC7 bật theo lựa chọn** (tiêu chí AC-7 của TC7): khoá `feature_loop.suite_paths` (mỗi dòng
  «<khoá bộ test> <glob>» — lượt có `--carry-anchor` mang kết quả bộ test sang khi lần sửa không chạm glob của nó), khoá
  `feature_loop.suites_after_evals` (bộ test chạy sau nhánh eval và không chạy khi eval đỏ) và trường eval `carry_inputs`
  trong `evals.yaml` (eval mang kết quả sang theo băm đầu vào, hạn 7 ngày). Kho không khai cả ba thì args của lượt chấm,
  các lời gọi tác tử, dòng sổ chạy và phán quyết giống bản trước từng byte — AC-7 đo đúng đường lượt chấm ấy, ở ca mọi lệnh
  xanh và ca một eval đỏ. Ngoài đường đó: lệnh kiểm khoá liệt thêm hai khoá «vắng».
- **LỖ ĐÃ BIẾT của `carry_inputs` — mốc cắt với lỗ này, chủ kho chọn không giữ mốc (Cổng Phạm vi 03/12):** eval khai CẢ
  `expected_exit` khác 0 LẪN `carry_inputs`, khi được mang sang, bị ghi vào sổ chạy `exit_code: 0` và mất dòng Known limits
  — phép đo vốn khai là có giới hạn trông như đạt bình thường, người ký không còn thấy lời khai giới hạn (Ngoài-1 của TC7,
  mức nặng; chủ kho chọn «mở hợp đồng mới», sổ `d-20261203T072043Z-33`; hạt giống
  `docs/plans/2026-12-03-hat-giong-mang-sang-giu-ma-mong-doi.md`). **Đường lui:** không khai `carry_inputs` cho eval có
  `expected_exit` khác 0; hoặc chạy lượt chấm với `--no-carry` (cờ của `s4-args.mjs`, tắt cả nhánh mang sang theo băm). Cùng
  loại, nhẹ hơn: glob `carry_inputs` gõ sai không bị bắt — kết quả xanh cũ có thể được mang sang tới 7 ngày dù tệp thật đã
  đổi (Ngoài-3 của TC7, ghi Known limits). Đo 03/12: 0 trong 3 kho tiêu thụ khai `carry_inputs` (`so-lieu.md`) — lỗ chỉ chạm
  kho tự khai.
- **Khoá `feature_loop.duong_nen_doc_lai` của NV2 bật theo lựa chọn** (tiêu chí AC-5, AC-7 của NV2): bật thì vòng hay dãy thứ
  hai trên cùng commit đọc lại kết quả bộ test của đường nền thay vì chạy lại; vắng thì bộ test chạy cả hai lần, tệp nền
  cuối giống tệp của bản 3.4.0 sau khi bỏ dòng `at:`, và khối «Nền hạ tầng» của tệp nền đời 3.4.0 giống khối của bản ấy
  từng byte. **Đổi hành vi KHÔNG qua khoá, chạm mọi kho:** (1) tệp nền được
  ghi ngay lúc đường nền bắt đầu với `nen: dang-do`, và trong lúc nền chạy thẻ Cổng Phạm vi hiện «Nền: đang đo» thay cho cờ
  «Chưa có số liệu nền hạ tầng» (AC-6 của NV2; AC-5 chỉ bảo đảm tệp CUỐI bằng bản cũ); (2) phiên trình thẻ Cổng Phạm vi ngay
  khi hồ sơ đủ, không chờ nền (AC-9 của NV2); (3) nền chết giữa chừng để tệp «đang đo» mãi và thẻ bảo không có gì phải làm —
  Ngoài-4, Ngoài-6 của NV2, chủ kho chọn «mở hợp đồng mới», chưa sửa trong mốc này; gỡ tay bằng `duong-nen.mjs --chay-lai`;
  (4) thẻ Cổng Bằng chứng của hồ sơ `verified` hay `machine-cleared` in khối «Nền hạ tầng» khi tệp nền đỏ hay đang đo —
  AC-8 của NV2 chỉ đo `verified`.
- **TC9 không đổi gói nào** (tiêu chí AC-5 của TC9: không tệp nào dưới `plugins/`, `.github/` hay `_acceptance/config.yaml`):
  kho tiêu thụ nhận engine như cũ ở phần này.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref v3.5.0` (KC1).
Đối chiếu tập hồ sơ của mốc sau bằng `_acceptance/release-3-5-0/chay.sh cua-so <mốc-trước>`; ba gói chỉ đổi số so bằng
`_acceptance/release-3-5-0/chay.sh goi-doi`.

**Kho nhận** (chủ kho chọn ở Cổng Phạm vi 03/12): `onehub-inventory` (đang ghim `v3.4.0` — đã nhận Mốc B) và `crm` (đang
ghim `v3.3.0` — nhảy thẳng lên `v3.5.0`, vì TC7 sinh ra từ ba lượt chấm của crm). `onehub-quy-hang` (đang ghim `v3.0.0`)
chờ một vòng nâng riêng. Mốc chỉ tính là «được kho nhận» khi có một commit ở nhánh chính kho ấy kéo kit ở thẻ `v3.5.0`.
Hạt giống: #82 gộp trước mốc; #83 (hai hạt giống của đợt) chưa gộp lúc cắt — vào sau mốc.

**Chiến dịch ghim lại của mốc** (GUIDE §7.1): vòng tự đo lại vị từ «bằng chứng còn mới» (`pr-san-sang.mjs --chi-xet`) trên
mọi hồ sơ đã ký — ở `dc775d65` còn mới 1 trên 262 —, rồi chạy **một làn máy `--tung-ho-so`** tại commit `5ddc9528` (sau
commit nâng số) cho **mười hai hồ sơ** (AC-7 của hồ sơ mốc): `duong-nen-mot-lan-cho-mot-commit` của cửa sổ và mười một hồ sơ
làn mốc 3.4.0 đã ghim, hoá cũ trong cửa sổ vì vật của NV2 và TC7 (`anh-ui-check-tren-the-ky`, `so-gioi-han-co-nguong`,
`so-khoa-mot-nguon`, `va-dieu-phoi-sau-dot-nen`, `dac-ta-ux-doc-so-man`, `doi-ten-ban-uy-quyen`, `giam-sat-doc-ban-uy-quyen`,
`s4-scope-triage`, `tep-chung-khong-chan-gop`, `va-loi-dot-nen`, `xanh-phai-duoc-chung`). Làn `repin-20261203T182606Z-53939`
**xanh**: 11 lệnh bộ test và 118 eval máy đều đạt, 108,5 phút, 0 lệnh chập chờn; cả mười hai còn mới ở HEAD
(`chay.sh ghim-lai`). Năm eval ngoài làn máy (ui-check, judgment) không được chứng lại; một trong số đó có vật đo bị diff chạm
— `duong-nen-mot-lan-cho-mot-commit` E9 (AC-9, «AC không có chốt máy»), chứng của nó vẫn là lượt chấm S4 của vòng NV2.
**Hai hồ sơ của cửa sổ ra khỏi làn** — `bo-test-im-truoc-ho-so-cua-vong` (TC9) và `luot-cham-khong-chay-lai-dieu-da-biet`
(TC7): mỗi hồ sơ có một eval đo diff của chính nhánh đang đứng so với nhánh chính (BT5, LC10), đỏ trên nhánh mốc (18 và 17
tệp ngoài vùng) và đỏ trên nhánh chính vì diff rỗng — cùng lớp hạt giống
`docs/plans/2026-11-28-hat-giong-eval-vung-vat-chan-ghim-lai.md`. Hệ quả: **hai trong ba hồ sơ mốc mang tới đi ra với bằng
chứng ở commit đã chấm trên nhánh vòng của chính chúng (`3aad8431`, `bb894245`), không phải ở commit mốc** (sổ `d-20261203T114612Z-17`). Hồ sơ không đưa vào làn giữ lý do
của mốc 3.4.0 (Notes hợp đồng `release-3-5-0`). Lượt đầu của làn dừng giữa chừng vì đĩa máy đầy, không ghi gì; lượt này chạy
lại sau khi đĩa trống.

**Năm dòng số của luật (c)**: ba vòng trong cửa sổ (giờ VN). Định nghĩa giữ như mốc 3.4.0: làm-xong = commit đầu đưa hợp
đồng sang `implemented` · ký = commit đầu đưa `status:` sang trạng thái đã ký (`signed-off` hay `machine-cleared`) · gộp =
commit gộp sớm nhất trên lối cha-đầu của nhánh chính có commit ký là tổ tiên — đo bằng
`_acceptance/release-3-1-1/do-dong-1.sh` (bảng ở `_acceptance/release-3-5-0/do-dong-1.md`). Nguồn từng ô và cách đếm:
`_acceptance/release-3-5-0/so-lieu.md`. Dòng 4–5 lấy từ bảng vai trò của `usage-report.md`: vật = baseline + machine +
judge + ui · tìm-lỗi = review + refute · tổng hợp = triage + capture + synthesize.

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `bo-test-im-truoc-ho-so-cua-vong` (#80, T2) | 2 g 10 · 0 g 11 · 1 (PASS) | 1 / 0 (3): Phạm vi — máy thông, không có Cổng Bằng chứng | 0 (đếm tay) | 69 467 · 37,4 / 50,8 / 11,8 | 72 |
| `duong-nen-mot-lan-cho-mot-commit` (#79, T2) | 9 g 10 · 0 g 11 · 1 (PASS) | 2 / 0 (3): Phạm vi, Bằng chứng | 0 (đếm tay) | 95 865 · 39,8 / 44,8 / 15,4 | 74 |
| `luot-cham-khong-chay-lai-dieu-da-biet` (#81, T2) | 3 g 00 · 0 g 11 · 1 (PASS) | 2 / 3 (3): Phạm vi, Bằng chứng — ngoài thiết kế: ba lần sửa danh sách tệp của AC-10 | 0 (đếm tay) | 92 684 · 38,1 / 47,6 / 14,4 | 85 |

- Lời giao mở vòng và Cổng Đáng ở thẻ khởi tạo đợt không đếm, như các mốc trước. Số gọi người là ĐẾM TAY của báo cáo đợt
  `moc-c-0212`, khớp lệnh `dieu-phoi.mjs dem` (8: TC9 1 · NV2 2 · TC7 5); thư mục đợt không vào git, số chép vào
  `so-lieu.md`. Báo cáo đợt không tách số lượt cấp đợt (thẻ khởi tạo, thẻ đóng).
- **Ba lượt ngoài thiết kế của TC7 cùng một lớp:** tiêu chí phạm-vi-tệp viết thành danh sách đóng, nên mỗi tệp phát sinh
  thành một lượt gọi chủ kho sửa tiêu chí đã duyệt (tệp hạt giống, tệp ma trận, tệp sổ giới hạn do bước sau lượt chấm
  sinh). TC7 vượt trần 2 lượt.
- **Ký → gộp:** `do-dong-1.sh` và bộ đo `do-gop.mjs` của kit cùng ra số ở cả ba hồ sơ (mốc 3.4.0: `do-gop.mjs` rỗng ba trên
  bốn), lệch một phút ở hai hàng vì làm tròn; báo cáo đợt 12′ · 12′ · 11′. Không hồ sơ nào phải ghim lại sau chữ ký; một lần
  gộp nhánh chính vào nhánh làm việc (NV2).
- **Gộp ba vòng:** 258 016 out-token S4, vật 38,5 / tìm-lỗi 47,4 / tổng hợp 14,1 %; 231 phút S4 qua 3 lượt có bản ghi.
  Trung vị làm-xong → ký **3 g 00**; ký → gộp **0 g 11**. Gọi người: 5 trong thiết kế cho 3 kết quả đã gộp, 3 ngoài thiết
  kế. Hạ tầng đốt **0 / 3** lượt (đếm tay). **Ký chưa gộp: 0.** Đợt mở 02/12 05:35Z, đóng 03/12 08:07Z; đợt đứng 7 giờ 20
  phút đầu vì hạn mức tuần chạm 92 %, và PR #79 không có lượt CI từ 16:26Z tới 20:51Z 02/12 vì sự cố GitHub Actions — hai
  việc này dời lịch và CI, không chạm lượt chấm nào.
- **Giới hạn của dòng 4–5:** số token và phút là của các lượt chấm S4, đọc từ bản ghi của chính lượt. Chi phí máy ngoài lượt
  chấm (thi công, làn ghim lại, chờ CI, gộp) KHÔNG nằm trong bảng: dòng `gio-may` của sổ chạy ba hồ sơ không cộng được vì cả
  ba cửa sổ cùng bắt đầu 02/12 05:37:52Z và gom phiên của worktree dãy khác. TC7 thêm cơ chế mang sang nhưng lượt chấm của
  chính nó chạy trên bản đã cài 3.4.0 — chưa đo được lợi của nó.

**Khoá đã phát hành: k/N kho bật** (N = 3 kho tiêu thụ trên máy, nhánh chính 03/12; tên cũ tính là bật; bảng đủ ở
`so-lieu.md`): `route_out_of_contract` 3/3 · `red_on_base` 2/3 · `merge_on_signoff` 1/3 · `review_skill` 0/3 ·
`known_limits.ledger`/`.thresholds`/`.due_days` 0/3 · ba khoá mới của cửa sổ `duong_nen_doc_lai`, `suite_paths`,
`suites_after_evals` 0/3 · trường eval `carry_inputs` 0/3. Khoá 0 kho bật sau hai mốc thì hỏi lại người hưởng (đề xuất
28/11 §3).

**Đọc số:**
- **Không lượt chấm nào bị hạ tầng hay đồ đo đốt (0/3)**, sau 6/13 ở Mốc B; cả ba vòng PASS ngay lượt 1.
- **Ký → gộp 11 phút ở cả ba vòng**, kể cả hai vòng người ký: không sửa sau chữ ký, không ghim lại.
- **Lượt gọi người ngoài thiết kế dồn ở một lớp** — tiêu chí danh sách tệp đóng của TC7 (3 lượt).

**Điều kiện tin cậy:**
- **(i)** Đường phán quyết ĐỔI thành phần ở làn máy: `git diff --stat v3.4.0 HEAD -- plugins/feature-loop/workflows/
  plugins/feature-loop/agents/` không rỗng (`acceptance-verify.js` +191/−97 của TC7: không gọi tác tử cho lệnh đã mang sang,
  bỏ bộ test khi eval đỏ, hàng bảng điều kiện `mang-sang`/`khong-chay`); phần tìm-lỗi (soát → phản bác → REJECT) không đổi.
  Đổi KÈM răng cả hai chiều: chiều im — AC-7 của TC7 (kho không khai gì: args, lời gọi, sổ chạy, phán quyết bằng bản trước
  từng byte); chiều đỏ — AC-8 của TC7 (bảy bản tiêm, có hai bản tiêm thẳng vào workflow, mỗi bản đỏ với thông điệp ghim).
  Điều kiện giữ — trừ lỗ Ngoài-1 ở trên, nằm ngoài cả hai răng.
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** ghi được.

**Dự báo năm dòng cho thay đổi của mốc này:** dòng 1 = · dòng 2 = · dòng 3 = · dòng 4 ↓ ở kho khai `suite_paths` hay
`carry_inputs` (lệnh đã mang sang không gọi tác tử) · dòng 5 ↓ ở kho bật `suites_after_evals` (bộ test không chạy khi eval
đỏ) và `duong_nen_doc_lai` (dãy thứ hai đọc lại đường nền); kho không khai gì: cả năm dòng =.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs
--root .` (03/12). N = 1 từ mốc 2.36.0 và không tăng ở cửa sổ này — dòng vô hiệu, cấm đọc thành «0 sự cố».

## 3.4.0 — 02/12/2026

Mốc B: mang tới kho tiêu thụ bốn hàng của đợt Điều phối – Thợ `moc-b-2911` (30/11–01/12), đã gộp vào nhánh chính sau thẻ
`v3.3.0`. Có **bốn hồ sơ được ký** trong cửa sổ — tập đối chiếu bằng `_acceptance/release-3-4-0/chay.sh cua-so` (AC-3 của
hồ sơ mốc), lần đầu tính cả hồ sơ máy thông làn V: `anh-ui-check-tren-the-ky` (#69, AN1, máy thông),
`va-dieu-phoi-sau-dot-nen` (#71, DP9, chủ kho ký), `so-khoa-mot-nguon` (#73, V2a, chủ kho ký) và `so-gioi-han-co-nguong`
(#75, DL5, máy thông). Mười một PR khác gộp trong cửa sổ không mang hồ sơ được ký mới: #21 (chuyển nhà — tệp
`migration/`), #61, #64 (chuẩn bị đợt, ô Cổng Đáng), #62, #63, #66, #72, #74 (hạt giống), #67, #68, #70 (lộ trình). Năm gói
`acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` cùng lên `3.4.0` (`acceptance-gate`, `feature-loop`,
`dispatch` đổi vật; `roadmap`, `knowledge` chỉ đổi số — AC-5); `diagram-design` giữ `3.0.0` vì thư mục của nó không đổi từ
thẻ trước (AC-4). Thẻ `v3.4.0` gắn vào commit gộp của PR mốc.

**Vì sao 3.4.0** (minor, chủ kho chọn ở Cổng Phạm vi 02/12): theo nếp «minor cho bề mặt mới», cửa sổ thêm sổ khoá một
nguồn cùng lệnh kiểm chỉ đọc, tên khoá tiếng Anh có đường đọc-cũ, khoá `review_skill`, ảnh ui-check nhúng trên trang bằng
chứng và dòng «Khung ảnh ui-check» trên thẻ, sổ giới hạn có hạn và ngưỡng (ba khoá `known_limits.*`, hai cột
`due`/`item_key`), lệnh `rut` và cờ `gop --ngoai-hang` của gói điều phối. Không gỡ bề mặt nào; không đổi khuôn hồ sơ. Các
đổi hành vi chạm kho đang dùng mà không qua khoá khai thẳng ở «Kho tiêu thụ làm gì khi nhận» — mỗi câu nói đúng phạm vi
tiêu chí nó dẫn.

### Ảnh ui-check trên thẻ ký (hồ sơ `anh-ui-check-tren-the-ky`, T2 — AN1)

Gốc: «Hàng AN1 của lộ trình kit, đợt `moc-b-2911`; Cổng Đáng ký build ở thẻ khởi tạo đợt 30/11.» Trang bằng chứng in ảnh
ui-check bằng đường tương đối nên mất ảnh khi gửi sang máy khác; thẻ Cổng Bằng chứng không nói ảnh nào; khung sắp theo chữ
(`step10` trước `step2`).

- **Vật:** Người ký Cổng Bằng chứng mở thẻ hay trang bằng chứng của một hồ sơ có ui-check và thấy ngay ảnh từng frame kèm
  tên tệp, đúng thứ tự bước, kể cả khi trang được gửi sang máy khác
- **Giới hạn đã khai:** 8 mục máy định tuyến 30/11 (máy thông làn V) — 7 ghi ở Notes hợp đồng, 1 chấp nhận không sửa —
  đáng nhớ nhất: Ngoài-6 «Nếu một tệp ảnh bỗng không đọc được lúc dựng trang, trang vẫn tạo ra nhưng ảnh đó sẽ vỡ khi gửi
  sang máy khác mà không có cảnh báo.»

### Vá điều phối sau đợt nen (hồ sơ `va-dieu-phoi-sau-dot-nen`, T2 — DP9)

Gốc: ô `_acceptance/va-dieu-phoi-sau-dot-nen/opportunity.md` (Cổng Đáng `build`, chủ kho 30/11, hàng `DP9`); phạm vi là tám
mã của `docs/plans/pham-vi-moc-b-2911.md`: `#4-1`, `#4-2`, `#4-3`, `#4-4`, `#4-6`, `#4-16`, `#9`, `#53`.

- **Vật:** Trong một đợt Điều phối – Thợ, tin gửi giám sát chỉ tới phiên giám sát thật; dãy đang chờ khoá hay chờ người ở
  cổng không bị báo giăng lại hay mời mở chip; lệnh mở đợt đưa ô Cổng Đáng đã quyết tới worktree của dãy, ghi `dung_tren`
  thành `sau` và từ chối mã dãy `G`; giám sát gộp được PR ngoài hàng, dãy rút được đơn đã xếp
- **Giới hạn đã khai:** 47 mục chọn ở Cổng Bằng chứng 01/12 — 36 ghi ở Notes hợp đồng, 3 chấp nhận không sửa, 8 mở hợp đồng
  mới (gom thành hạt giống `docs/plans/2026-12-01-hat-giong-ba-cho-ho-sau-dp9.md`, không tạo ô); cộng ba giới hạn khai từ
  Cổng Phạm vi — đáng nhớ nhất: «`gop --ngoai-hang` không đọc khoá `ngoai_hang_merge` của `hang-viec.json` … và dựa vào CI
  của kho làm lưới cho PR chạm đường cần hồ sơ».

### Sổ khoá một nguồn (hồ sơ `so-khoa-mot-nguon`, T3 — V2a)

Gốc: `onehub-inventory/_acceptance/nhap-excel/` — quyết định `d-20261128T050401Z-98` (issue #44) · issue #12 · đề xuất
`docs/plans/2026-11-28-de-xuat-sau-dl6.md` §3, chủ kho «Phê cả bốn» 28/11 · ô cơ hội `opportunity.md` (hàng V2a, quyết
build 30/11).

- **Vật:** V2a — sổ khoá một nguồn — mọi khoá cấu hình kit đọc có một dòng trong một sổ (tên tiếng Anh, tên cũ, giải thích
  tiếng Việt, làn, lợi ích, đánh đổi, cách đảo) và một lệnh chỉ đọc in trạng thái từng khoá của kho; tên cũ đọc được kèm
  cờ vàng, khoá vắng vẫn là hành vi cũ; kho khai được quy trình soát của mình và lượt chấm thiếu nó không ghi PASS
- **Giới hạn đã khai:** 23 mục chọn ở Cổng Bằng chứng 01/12 — 13 ghi ở Notes hợp đồng, 2 chấp nhận không sửa, 8 mở hợp đồng
  mới (hạt giống `docs/plans/2026-12-01-hat-giong-sau-v2a-ngoai-hop-dong.md`, không tạo ô) — đáng nhớ nhất: Ngoài-17 «Đợt mở
  trước khi nâng gói, nếu chủ kho đổi pha bằng gói mới, sẽ mất quyền tự gộp và mọi lần gộp dở quay về chờ người bấm.»
  Hạt giống đổi tên các khối ổ cắm còn tiếng Việt: `docs/plans/2026-12-01-hat-giong-doi-ten-khoi-khoa.md`.

### Sổ giới hạn có ngưỡng (hồ sơ `so-gioi-han-co-nguong`, T2 — DL5)

Gốc: `_acceptance/bang-chung-cu-theo-dau-vao/` — quyết định `d-20261127T011057Z-22` (lượt chấm 2 REJECT chỉ vì P179) ·
hạt giống `docs/plans/2026-11-23-hat-giong-so-gioi-han-sau-luot-cham.md` và
`docs/plans/2026-11-29-hat-giong-so-gioi-han-so-noi-dung.md` · ô cơ hội `opportunity.md` (hàng DL5, quyết build 30/11).

- **Vật:** DL5 — sổ giới hạn có ngưỡng — lượt chấm tự ghi hàng sổ theo mã mục cho mục known-limits của nó, P179 so theo
  từng hồ sơ và gọi tên mục thiếu, mỗi hàng mới có hạn, mỗi lớp có ngưỡng, một giới hạn quay lại được đếm, và thẻ Cổng Bằng
  chứng in hàng quá hạn cùng lớp vượt ngưỡng; hàng cũ của sổ giữ từng byte
- **Giới hạn đã khai:** 10 mục máy định tuyến 01/12 (máy thông làn V), cả 10 ghi ở Notes hợp đồng — đáng nhớ nhất: Ngoài-7
  «Kho nào đặt sổ giới hạn ở chỗ không được miễn trừ sẽ thấy bằng chứng vừa chấm bị coi là cũ sau mỗi lượt, phải chấm lại
  không cần thiết.»

**Kho tiêu thụ làm gì khi nhận:**

- **Cài:** đổi ghim kit sang thẻ `v3.4.0` (khuôn GUIDE §5.3; kho có biến `KIT_TAG` thì đổi nó), cài sáu gói theo ĐÚNG THẺ
  `v3.4.0` rồi `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v3.4.0 --root <bản clone kit đã git
  fetch --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI. **Nâng khi kho không có đợt Điều phối nào đang chạy** — đợt mở bằng gói
  cũ mà đổi pha bằng gói mới thì mất quyền tự gộp (Ngoài-17 của V2a). Kho đang ở 3.3.0 trở về trước làm thêm phần «Kho tiêu
  thụ làm gì khi nhận» của từng mục ở giữa.
- **Lớp chép CI: chép lại năm tệp** — `lib/do-san-tren-nen.cjs`, `lib/evidence-core.cjs`, `scripts/hop-thu/hinh-dang.mjs`,
  `scripts/pre-merge-check.sh` và tệp MỚI `scripts/so-khoa.cjs` (khối INIT-CI-COPY-LIST nay 40 tệp; 35 tệp còn lại không đổi
  từ `v3.3.0`). **Chép đủ cả năm, nhất là `so-khoa.cjs`:** `evidence-core` và lưới trước-gộp đọc tên khoá CŨ qua tệp này.
  Chép các tệp mới mà thiếu `so-khoa.cjs` thì tên cũ không được đọc — khoá viết tên cũ tính là vắng; riêng
  `do_san_tren_nen` thì cổng đóng, ghim mang nhãn thành VIOLATION (khối INIT-CI-COPY-LIST của `acceptance-init`). Kho đã
  dùng tên mới không bị ảnh hưởng — nhưng cả ba kho tiêu thụ trên máy đang viết tên cũ, hai kho (Inventory, crm) bật
  `do_san_tren_nen` (đo 02/12, `_acceptance/release-3-4-0/so-lieu.md`). Phép so của tiêu chí AC-4 của V2a («thiếu
  `so-khoa.cjs` thì bash đọc như trước vòng») chỉ đối chứng trên cấu hình KHÔNG mang tên cũ. Kho không chép lại lớp CI thì
  CI chạy luật cổng của 3.3.0: không có luật «kho khai quy trình soát mà lượt chấm thiếu nó».
- **Tên khoá tiếng Anh** (tiêu chí AC-2, AC-3 của V2a): ba khoá đổi tên — `feature_loop.ngoai_n_tu_dinh_tuyen` →
  `route_out_of_contract`, `feature_loop.do_san_tren_nen` → `red_on_base`, `feature_loop.gop_theo_loi_ky` →
  `merge_on_signoff`; trong tệp điều khiển đợt `tu_merge` → `auto_merge`. Tên cũ vẫn đọc ra cùng giá trị ở mọi bên đọc, kèm
  một cờ vàng ở lệnh kiểm `node <gốc gói acceptance-gate>/scripts/so-khoa.cjs --kiem --root .` — không phải đổi tên ngay.
  **Đổi hành vi không qua khoá:** cấu hình viết CẢ tên cũ lẫn tên mới của một khoá mà khác giá trị nay ĐỎ, câu lỗi nêu cả hai
  tên — trước đây bên đọc lặng lẽ lấy dòng đầu. Đo trên nhánh chính ba kho tiêu thụ 02/12: không kho nào viết hai tên (đỏ 0).
  Kho MỚI chạy `acceptance-init` được khuôn mở sẵn `route_out_of_contract: true` — hiện trong diff, xoá một dòng là tắt; kho
  đang dùng không bị ghi gì tự động: `so-khoa.cjs --bat-san --root .` chạy thử in kế hoạch, `--write` thêm đúng các khoá làn «máy bật» đủ điều kiện và không đụng khoá đã có, kể cả `false` (AC-7 của V2a).
- **Khoá `feature_loop.review_skill`** (tiêu chí AC-8 của V2a): kho khai đường quy trình soát của mình thì lượt chấm thiếu nó
  ra BLOCKED, không PASS, và lưới trước-gộp ra VIOLATION «kho khai quy trình soát mà lượt chấm chạy thiếu nó» trên hồ sơ PASS
  thiếu hàng soát; khai mà tệp không có thì `s4-args` thoát 2. Kho không khai: không đổi.
- **Trang bằng chứng và thẻ của hồ sơ có khung ảnh ui-check** (tiêu chí AC-1…AC-5 của AN1): trang nhúng ảnh vào chính nó
  (nặng thêm khoảng 4/3 cỡ ảnh — tám ảnh của ca gốc ~490 KB), mọi khung hiện cùng lúc theo số bước (`step2` trước `step10`,
  thôi trình chiếu), thẻ thêm dòng «Khung ảnh ui-check». Áp cho MỌI hồ sơ có khung khi trang hay thẻ được vẽ lại bằng bản
  mới — kể cả hồ sơ đã ký (Out of scope của AN1: «chúng đổi khi được vẽ lại bằng bản mới»); phán quyết không đổi. Hồ sơ
  không có khung ảnh nào: thẻ, `--extract` và trang giữ từng byte (AC-5 của AN1, đo trên bảy dạng hồ sơ không khung).
- **Gói Điều phối** (DP9): `dieu-phoi.mjs mo` TỪ CHỐI gói đợt có dãy mã `G` (trùng mã giám sát) — đổi mã dãy trước khi mở;
  đợt đã mở mang dãy `G` vẫn đọc được (AC-4). Tin «→ G» chỉ tới phiên giám sát thật khi đợt chạy trong app; đợt chạy ngoài
  app vẫn như cũ (giới hạn đã khai). Mở đợt ghi `dung_tren` của lộ trình thành `sau`, và ghi danh dãy chép ô Cổng Đáng đã
  quyết từ gốc kho tới worktree của dãy. Hai lệnh mới: `rut <loại>` (dãy rút đơn đã xếp) và `gop <số> --ngoai-hang` (giám sát
  gộp PR ngoài hàng — không đọc khoá `ngoai_hang_merge`, dựa vào CI của kho làm lưới; chủ kho đã chọn «mở hợp đồng mới» cho Ngoài-23:
  «Lệnh mới bỏ qua phép kiểm quyền mà chủ kho đã viết, và các lần gộp không để lại dấu để người rà lại» — hạt giống của DP9). Kho không dùng gói Điều phối: không đổi.
- **Sổ giới hạn** (DL5, tiêu chí AC-8): kho không khai `known_limits.*` — mọi kho tiêu thụ hôm nay (0/3) — thì thẻ ra từng
  byte như cũ và bước sau lượt chấm im. Kho muốn có sổ: khai `known_limits.ledger` là có hàng sổ theo mã mục; hai khoá tuỳ
  chọn `known_limits.thresholds`, `known_limits.due_days` bật ngưỡng và hạn; đặt sổ trong `risk_tiers.t1_skip_globs` (Ngoài-7).

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref v3.4.0` (KC1).
Đối chiếu tập hồ sơ của mốc sau bằng `_acceptance/release-3-4-0/chay.sh cua-so <mốc-trước>` — `cua-so.sh` của release-2-39-0
chỉ nhận `signed-off` nên bỏ sót hồ sơ máy thông.

**Kho nhận** (chủ kho chọn ở Cổng Phạm vi 02/12): `onehub-inventory` và `crm`, cả hai đang ghim `v3.3.0`. `onehub-quy-hang`
(đang ghim `v3.0.0`) chờ một vòng nâng riêng. Mốc chỉ tính là «được kho nhận» khi có một commit ở nhánh chính kho ấy kéo kit
ở thẻ `v3.4.0`.

**Chiến dịch ghim lại của mốc** (GUIDE §7.1): vòng tự đo lại vị từ «bằng chứng còn mới» (`pr-san-sang.mjs --chi-xet`) trên
mọi hồ sơ đã ký — ở `6e43aa40` còn mới 1 trên 257 —, rồi chạy một làn máy `--tung-ho-so` tại commit đã nâng số `05337905`
(`repin-20261202T000104Z-61097`, 101,2 phút, 105 lệnh, mười một lệnh suite và 110 eval máy thoát 0, 0 lệnh chập chờn) cho
mười một hồ sơ, và ghim lại được **cả mười một** (AC-7 của hồ sơ mốc): bốn hồ sơ của cửa sổ (`anh-ui-check-tren-the-ky`,
`va-dieu-phoi-sau-dot-nen`, `so-khoa-mot-nguon` hoá cũ trong cửa sổ; `so-gioi-han-co-nguong` hoá cũ vì commit nâng số) và
bảy hồ sơ làn mốc 3.3.0 đã ghim, hoá cũ trong cửa sổ (`dac-ta-ux-doc-so-man`, `doi-ten-ban-uy-quyen`,
`giam-sat-doc-ban-uy-quyen`, `s4-scope-triage`, `tep-chung-khong-chan-gop`, `va-loi-dot-nen`, `xanh-phai-duoc-chung`). Đo
lại sau làn: 11 trên 257 hồ sơ đã ký còn mới. **Giới hạn của chiến dịch:** làn chỉ chứng lại eval máy; hai hồ sơ có một eval
ngoài làn máy mà vật của nó đổi trong cửa sổ (`evals_not_machine_touched`) — `doi-ten-ban-uy-quyen` E8 và
`giam-sat-doc-ban-uy-quyen` E11 (gói Điều phối đổi ở DP9 và V2a) — nên bằng chứng hội đồng của hai eval ấy là của bản cũ,
không được chứng lại; dòng pin nói ra điều này, làn không chặn (chủ kho quyết 20/09), lối đúng là một vòng S4 delta cho hai
hồ sơ ấy — mốc không làm. Hồ sơ không đưa vào làn giữ lý do của mốc 3.3.0 (Notes hợp đồng `release-3-4-0`).

**Năm dòng số của luật (c)**: bốn vòng trong cửa sổ (giờ VN). Định nghĩa giữ như mốc 3.3.0: làm-xong = commit đầu đưa hợp
đồng sang `implemented` · ký = commit đầu đưa `status:` sang trạng thái đã ký (`signed-off` hay `machine-cleared`) · gộp =
commit gộp sớm nhất trên lối cha-đầu của nhánh chính có commit ký là tổ tiên — đo bằng
`_acceptance/release-3-1-1/do-dong-1.sh` (bảng ở `_acceptance/release-3-4-0/do-dong-1.md`). Nguồn từng ô và cách đếm:
`_acceptance/release-3-4-0/so-lieu.md`. Dòng 4–5 lấy từ bảng vai trò của `usage-report.md`: vật = baseline + machine +
judge + ui · tìm-lỗi = review + refute · tổng hợp = triage + capture + synthesize.

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `anh-ui-check-tren-the-ky` (#69, T2) | 7 g 45 · 0 g 12 · 3 (PASS · REJECT · PASS) | 1 / 0 (3): Phạm vi — máy thông, không có Cổng Bằng chứng | 1 (lượt 2, P179 — đếm tay) | 184 313 · 50,7 / 33,5 / 15,7 | 73 · 76 · 69 = 218 |
| `va-dieu-phoi-sau-dot-nen` (#71, T2) | 13 g 55 · 1 g 34 · 5 (BLOCKED · REJECT · BLOCKED · REJECT · PASS) | 2 / 2 (3): Phạm vi, Bằng chứng — ngoài thiết kế: vượt trần lượt chấm hai lần | 2 BLOCKED hạ tầng + lượt 2 P179 (đếm tay) | 356 808 · 30,0 / 53,6 / 16,4 (thiếu bản ghi lượt 2) | 96 · 66 · 70 · 74 = 306 |
| `so-khoa-mot-nguon` (#73, T3) | 7 g 16 · 1 g 56 · 2 (lượt 1 BLOCKED rồi thử lại REJECT; lượt 2 PASS) | 3 / 0 (4): Phạm vi, kế hoạch (Gate 1.5), Bằng chứng | 1 BLOCKED hạ tầng | 288 263 · 34,8 / 52,6 / 12,6 | 80 · 81 · 79 = 240 |
| `so-gioi-han-co-nguong` (#75, T2) | 4 g 32 · 0 g 11 · 3 (REJECT · PASS · PASS) | 1 / 0 (3): Phạm vi — máy thông | 0 (lượt 1 REJECT do mã của hàng) | 228 908 · 49,0 / 37,3 / 13,8 | 73 · 77 · 80 = 230 |

- Lời giao mở vòng và Cổng Đáng ở thẻ khởi tạo đợt không đếm, như các mốc trước. Số gọi người và nguyên nhân lượt đốt là
  ĐẾM TAY của báo cáo đợt `moc-b-2911` (thư mục đợt không vào git; số chép vào `so-lieu.md`). Cấp đợt thêm 6 lượt ngoài bốn
  hồ sơ: thẻ khởi tạo 2, thẻ đóng 1, và 3 lượt chủ kho tự vào vì máy không thấy (tin gửi giám sát đi lạc · giảm tải oan 3
  giờ 38 phút · giao lại vai điều phối).
- **Ký → gộp:** bộ đo `do-gop.mjs` của kit và sự kiện `hang-gop` của gói điều phối trả RỖNG ở ba hàng (AN1, DP9, V2a — cả
  làn máy thông lẫn làn người ký); số ở bảng là của `do-dong-1.sh`, khớp số đếm tay của báo cáo đợt (13′ · 94′ · 117′ · 11′)
  trong một phút. Hai lần ký → gộp dài đều do sửa sau chữ ký rồi ghim lại (DP9: gộp nhánh chính + ghim lại; V2a: CI đỏ ở
  commit chữ ký → sửa → ghim lại 80′ → thêm một vòng CI). Hạt giống:
  `docs/plans/2026-12-01-hat-giong-khe-kit-tu-dot-moc-b-2911.md`.
- **Gộp bốn vòng:** 1 058 292 out-token S4, vật 39,0 / tìm-lỗi 46,3 / tổng hợp 14,7 %; 994 phút S4 qua 13 lượt có bản ghi.
  Trung vị làm-xong → ký **7 g 30**; ký → gộp **0 g 53**. Gọi người: 7 trong thiết kế cho 4 kết quả đã gộp, 2 ngoài thiết kế.
  Hạ tầng và đồ đo đốt **6 / 13** lượt (3 BLOCKED hạ tầng, 3 REJECT có P179 — đếm tay); cột 3 của bảng cộng ra 5 vì báo
  cáo đợt không gọi tên hàng của lượt P179 thứ ba. **Ký chưa gộp: 0.** Từ mở đợt tới
  gộp hàng cuối: 35 g 25.
- **Giới hạn của dòng 4–5:** số token và phút là của các lượt chấm S4, đọc từ bản ghi của chính lượt; `usage-report.md` của
  DP9 thiếu lượt 2. Chi phí máy ngoài lượt chấm (thi công, làn ghim lại, chờ CI, gộp) KHÔNG nằm trong bảng — báo cáo đợt đo
  tay: làn ghim lại 72–83 phút, bộ kiểm toàn kho ở thi công ~90 phút, CI trên PR 12–45 phút, CI nhánh chính 50–90 phút. Hạn
  mức tuần của tài khoản 74 % → 84 % qua đợt, có một lần đặt lại giữa đợt nên không trừ thẳng được.

**Khoá đã phát hành: k/N kho bật** (N = 3 kho tiêu thụ trên máy, nhánh chính 02/12; tên cũ tính là bật; bảng đủ ở
`so-lieu.md`): `route_out_of_contract` 3/3 · `red_on_base` 2/3 · `merge_on_signoff` 1/3 · `review_skill` 0/3 ·
`known_limits.ledger`/`.thresholds`/`.due_days` 0/3. Khoá 0 kho bật sau hai mốc thì hỏi lại người hưởng (đề xuất 28/11 §3).

**Đọc số:**
- **Đồ đo đốt gần nửa số lượt chấm (6/13)**, nửa trong đó là P179 — đúng lớp DL5 vừa chữa; lợi của DL5 chỉ tới vòng chạy
  trên bản đã cài `v3.4.0`.
- **Ký → gộp dài ở hai vòng người ký** do sửa sau chữ ký; vòng DL5 nhận lời giao kèm bẫy đã đo thì 11 phút.
- **DP9 vượt trần lượt chấm hai lần** — 5 lượt, 2 BLOCKED hạ tầng.

**Điều kiện tin cậy:**
- **(i)** Đường phán quyết ĐỔI thành phần: `git diff --stat v3.3.0 HEAD -- plugins/feature-loop/workflows/
  plugins/feature-loop/agents/` không rỗng (`acceptance-verify.js` +9/−2 của V2a: hàng soát-kho và BLOCKED khi kho khai
  quy trình soát mà args thiếu). Đổi KÈM răng cả hai chiều: tiêu chí AC-8 của `so-khoa-mot-nguon` — bản sao hàm phán quyết
  bỏ vế này thì ca ĐỎ «review_skill khai mà thiếu reviewSkillPath vẫn PASS»; args không khai → verdict như trước vòng
  (chiều im). Điều kiện giữ.
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** ghi được.

**Dự báo năm dòng cho thay đổi của mốc này** (dự báo của mốc, bốn hồ sơ có `du-bao.json` riêng): dòng 1 ↓ ký → gộp ở kho
bật sổ giới hạn (P179 không còn đỏ ở commit chữ ký) · dòng 2 = trong thiết kế, ↓ ngoài thiết kế ở đợt Điều phối (tin đi lạc,
báo giăng lại oan) · dòng 3 ↓ ở kho kit (P179 tự ghi hàng) · dòng 4 ↑ nhẹ ở kho khai `review_skill` (thêm bước soát) ·
dòng 5 =.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs
--root .` (02/12). N = 1 từ mốc 2.36.0 và không tăng ở cửa sổ này — dòng vô hiệu, cấm đọc thành «0 sự cố».

## 3.3.0 — 29/11/2026

Mốc gom (chủ kho 29/11: «Mở mốc»): mang tới kho tiêu thụ mọi thứ đã gộp vào nhánh chính sau thẻ `v3.2.0`, để
`onehub-inventory` nâng kit MỘT lần. Có **hai hồ sơ được ký** trong cửa sổ — tập đối chiếu bằng
`_acceptance/release-3-3-0/chay.sh cua-so` (AC-3 của hồ sơ mốc): `va-loi-dot-nen` (#56, vòng vá) và `xanh-phai-duoc-chung`
(#59, vòng gốc). Ba PR khác gộp trong cửa sổ không mang hồ sơ được ký mới: #40, #57, #58 (tổng kết đợt `nen` và hạt
giống — chỉ tài liệu). Năm gói `acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` cùng lên `3.3.0`
(`acceptance-gate`, `feature-loop`, `dispatch` đổi vật; `roadmap`, `knowledge` chỉ đổi số — AC-5); `diagram-design` giữ
`3.0.0` vì thư mục của nó không đổi từ thẻ trước (AC-4). Thẻ `v3.3.0` gắn vào commit gộp của PR mốc.

**Vì sao 3.3.0** (minor): theo nếp «minor cho bề mặt mới», cửa sổ thêm bề mặt mới trên thẻ Cổng Bằng chứng — khối «Trong
hợp đồng», hai cờ vàng (mục `paths` không khớp tệp nào; tệp lệnh tự tính điểm rẽ), khối «Thẻ không đọc được», dòng «đã bị
thay — không in», khối «Điều kiện của PASS» — và một luật mới ở lưới trước-gộp (PR chạm `paths` của hồ sơ đã ký thì hồ sơ
ấy bị xét lại). Không khoá cấu hình mới; không đổi khuôn hồ sơ; không đổi luật phán quyết của lượt chấm. Hai đổi hành vi
chạm kho đang dùng mà không qua khoá, khai thẳng ở «Kho tiêu thụ làm gì khi nhận»: lưới trước-gộp chặt hơn ở một ca hẹp,
và máy tự định tuyến không còn tự ghi mục ngoài hợp đồng mức nặng.

### Vá bảy lỗi kit của đợt nen (hồ sơ `va-loi-dot-nen`, T3 — vòng vá)

Gốc: `migration/de-bai-va-chin-loi-dot-nen.md` và `migration/de-xuat-sua-chin-loi-dot-nen.md` (nhánh `chuyen-nha`) · hạt
giống KY3 `docs/plans/2026-10-20-hat-giong-the-pass-giau-muc-trong-hop-dong.md` · ngưỡng mở lại (a) của
`docs/adr/0028-bang-chung-cu-chi-keo-ho-so-khi-cham-tep-vat.md` · chủ kho mở vòng ở phiên giữ đợt: «Mở sau Mốc A», «Mở
vòng vá».

- **Vật:** Vá bảy chỗ trong chín lỗi kit của đợt nen — eval lệnh chữ có ref là tệp lệnh, ô PASS mang sang được đếm, thẻ in
  mục trong hợp đồng mức vừa, nhả khoá ghi sự kiện sổ đợt, PR chạm paths của hồ sơ đã ký thì xét lại, và hai cờ vàng
  (paths vắng, tệp lệnh tự tính điểm rẽ)
- **Giới hạn đã khai:** 10 mục chọn ở Cổng Bằng chứng 29/11, cả 10 ghi ở Notes hợp đồng — đáng nhớ nhất: Ngoài-4 «Máy
  không đọc được kho git thì thẻ báo mọi mục `paths` là không có trong kho thay vì nói không kiểm được.» (vòng gốc sửa đúng
  chỗ này — tiêu chí AC-3 của `xanh-phai-duoc-chung`). Hạt giống của vòng: C5 —
  `docs/plans/2026-11-28-hat-giong-moc-chan-luot-cham-doc-resume.md` · phần CỘNG của C7 —
  `docs/plans/2026-11-28-hat-giong-dua-moc-so-cho-lenh.md`.

### Xanh phải được chứng (hồ sơ `xanh-phai-duoc-chung`, T3 — vòng gốc)

Gốc: `_acceptance/va-loi-dot-nen/` (mười mục ngoài hợp đồng, Ngoài-4/7/8 cùng gốc) · đề bài
`migration/de-bai-vong-goc-xanh-phai-duoc-chung.md` và bản truy nguyên `migration/truy-nguyen-goc-re-tu-issue.md` (nhánh
`chuyen-nha`) · issue #43, #44, #45, #48, #49, #50, #51 · chủ kho bảo ở phiên giữ đợt 28/11 «Làm vòng gốc», 29/11 «Mở vòng
gốc».

- **Vật:** Vòng gốc «xanh phải được chứng» — thẻ phân biệt tệp vắng với tệp không đọc được và in một khối cho mọi thứ không
  đọc được, áp luật supersedes dùng chung, và lượt chấm ghi một bảng điều kiện của PASS mà thẻ in mọi hàng chưa đạt, không
  đổi phán quyết
- **Issue có chỗ sửa trong mốc:** #45 (mục ngoài hợp đồng mức nặng về tay người — AC-9), #48 (tệp không đọc được lên khối
  — AC-1, AC-2), #49 (ô PASS mang sang mọi dạng được đếm — AC-11; vòng vá sửa phần hai dạng cũ), #50 (dòng sổ đã bị thay
  không in — AC-4). #43 và #44 chỉ được IN (hàng của bảng điều kiện), phán quyết chưa đổi — hai issue ấy còn mở.
- **Giới hạn đã khai:** 12 mục chọn ở Cổng Bằng chứng 29/11 — 9 ghi ở Notes hợp đồng, 2 chấp nhận không sửa, 1 thành hạt
  giống (Ngoài-3, `docs/plans/2026-11-29-hat-giong-bang-giau-co-c6-c7.md`) — đáng nhớ nhất: Ngoài-4 «Mục ngoài hợp đồng mang
  sang từ lượt trước nằm ở dòng xám «Đã khai» của bảng điều kiện bất kể mức nặng, nên bảng có thể nói «không điều nào chưa
  đạt» khi còn một mục nặng chưa ai quyết.» Hạt giống của vòng: lát B bước 2 (đảo mặc định), lát C (báo cáo do mã dựng),
  #51, #47, #52, bộ sinh hàng sổ giới hạn — tên tệp ở Notes hợp đồng.

**Kho tiêu thụ làm gì khi nhận:**

- **Cài:** đổi ghim kit sang thẻ `v3.3.0` (khuôn GUIDE §5.3; kho có biến `KIT_TAG` thì đổi nó), cài sáu gói theo ĐÚNG THẺ
  `v3.3.0` rồi `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v3.3.0 --root <bản clone kit đã git
  fetch --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI. Kho đang ở 3.1.1 (chưa nhận 3.2.0) làm thêm phần «Kho tiêu thụ làm gì
  khi nhận» của mục 3.2.0.
- **Lớp chép CI: chép lại ba tệp** — `lib/evidence-core.cjs`, `lib/out-of-contract.cjs`, `lib/workspace-record.cjs` (khối
  INIT-CI-COPY-LIST, 39 tệp; 36 tệp còn lại không đổi từ `v3.2.0`). Kho chép lớp CI mà không chép lại thì CI của kho chạy
  luật cổng của 3.2.0: không có luật xét lại C8 hẹp dưới đây và không có luật «dòng bị thay» dùng chung — không vỡ, nhưng
  lệch với thẻ.
- **Thẻ Cổng Bằng chứng ở kho KHÔNG có sự cố nào:** hồ sơ ĐÃ KÝ giữ thẻ như cũ từng byte — các khoá mới vắng ở mọi hồ sơ
  `signed-off`/`machine-cleared` (tiêu chí AC-9 của vòng vá, AC-10 của vòng gốc). Hồ sơ ĐANG TRÌNH KÝ (status
  `implemented`/`verified`) có thể thêm, mỗi khối chỉ hiện khi có điều để nói: khối «Điều kiện của PASS» khi lượt chấm cuối
  chạy bằng kit 3.3.0 có ghi bảng và còn hàng không đạt (bảng đủ «đạt» thì thẻ bằng từng byte thẻ không bảng); khối «Thẻ
  không đọc được» khi một tệp của hồ sơ có mà không đọc được (quá cỡ, không quyền, là thư mục) hay một bước dựng thẻ lỗi —
  tệp chưa có không lên khối; dòng «đã bị thay — không in» khi sổ quyết định có dòng `supersedes`; khối «Trong hợp đồng» khi
  lượt PASS còn mục trong hợp đồng mức vừa/thấp; cờ vàng `paths` vắng và cờ vàng tệp lệnh tự tính điểm rẽ (`merge-base`)
  khi có. Không khối nào đổi phán quyết: PASS vẫn là PASS.
- **Hồ sơ đang GIỮA VÒNG lúc nâng kit:** số phép đạt trên thẻ có thể TĂNG — ô eval mang sang mà báo cáo đời cũ ghi theo
  dạng khác hai dạng chuẩn (`PASS (carry-forward rN)`, `PASS (mang từ vòng N)`…, 15 dạng rút từ báo cáo thật bốn kho) nay
  được đếm là đạt (#49, tiêu chí AC-11 của vòng gốc); ô FAIL, UNCERTAIN vẫn không đếm. Ca thật: hồ sơ `nhap-excel` của
  Inventory, thẻ đổi từ «20/24 · 4 CHƯA đạt» sang «24/24 đều đạt» (phiên giữ đợt đo trên `9a3a1ef8`). Số nền (của issue #49, đếm 29/11 trên ref cục bộ của bốn kho, không đo lại trên `9a3a1ef8`): trong 333 ô eval máy mang sang ở mọi báo cáo bằng chứng, bộ đọc cũ chỉ nhận 46 — đây là số TỒN trong lịch sử báo cáo, không phải số hồ sơ đang bị ảnh hưởng; lỗi chỉ lộ ở hồ sơ giữa vòng, và hôm đo chỉ một hồ sơ đang trình ký có ô lệch. Hồ sơ đã ký giữ
  bộ đọc hai dạng cũ. Lượt chấm kế của hồ sơ giữa vòng sẽ ghi bảng điều kiện và thẻ in khối của nó.
- **Cổng trước-gộp xét lại hồ sơ đã ký khi PR chạm `paths` của nó** (C8 nửa hẹp, tiêu chí AC-5 của vòng vá; mục «Sửa
  2026-11-28» của ADR 0028): PR vừa sửa một tệp trong thư mục hồ sơ đã ký VỪA đổi tệp mà `paths` của chính hồ sơ ấy trỏ tới
  thì hồ sơ bị xét bằng chứng cũ như trước #468 — tệp đổi ngoài `_acceptance/` làm bằng chứng cũ thành VIOLATION, chặn
  gộp. Trước đây chỗ ấy xanh. Tệp dưới `_acceptance/` ngoài thư mục hồ sơ (như `_acceptance/config.yaml`) mà `paths` khai
  cũng kéo hồ sơ vào diện xét — mất dòng NOTE miễn xét — nhưng tự nó không thành VIOLATION, vì phép bằng chứng cũ bỏ qua
  mọi tệp `_acceptance/**`. Hồ sơ không có tệp nào trong diff không bị kéo (nửa rộng giữ nguyên). Tần suất đo trên lịch sử từ 01/11: 2 lần gộp bị kéo trên 392 (kit 0/57, Inventory 0/117, crm
  1/19, kho riêng tư 1/199). Lối gỡ: ghim lại hồ sơ ấy bằng làn máy (`repin-lane.mjs`) trong chính PR, hoặc tách phần sửa hồ
  sơ ra PR riêng.
- **Máy tự định tuyến mục ngoài hợp đồng không còn tự ghi mục MỨC NẶNG** (#45, tiêu chí AC-9 của vòng gốc): ở kho bật
  `feature_loop.ngoai_n_tu_dinh_tuyen`, mục mức nặng mà máy đề xuất ghi giới hạn hay chấp nhận nay in một dòng «không định
  tuyến: Ngoài-<n> mức nặng — người quyết» và nằm ở «Cần anh quyết» trên thẻ — thêm câu hỏi ở Cổng Bằng chứng. Ước lượng
  từ lịch sử kho kit (237 hồ sơ đã ký): 98 trên 1 554 mục máy đề xuất ghi hay chấp nhận là mức nặng (6,3 %), rải ở 62 hồ sơ
  (26 %) — khoảng một phần tư hồ sơ T2 xanh sẽ có thêm ít nhất một câu. Kho không bật khoá: không đổi.
- **Giới hạn vòng gốc đã khai, mang sang:**
  - Bảng «Điều kiện của PASS» có mặt thì thẻ không in bốn cờ rời đời trước (mục trong hợp đồng, eval mang sang, tệp đo
    không có, tệp lệnh tự tính điểm rẽ) — cùng điều đã ở hàng của bảng; giới hạn: bảng giấu cờ C6/C7 của eval mang sang
    (Ngoài-3, hạt giống `docs/plans/2026-11-29-hat-giong-bang-giau-co-c6-c7.md`).
  - Bảng có thể ghi «không điều nào chưa đạt» trong khi mục ngoài hợp đồng mang sang nằm ở dòng xám «Đã khai» bất kể mức
    nặng (Ngoài-4) — đọc dòng xám trước khi ký.
  - Bảng là «bước 1»: chỉ in, chưa đổi phán quyết (hạt giống
    `docs/plans/2026-11-29-hat-giong-bang-dieu-kien-buoc-2-dao-mac-dinh.md`) — vì thế issue #43 và #44 còn mở.
  - Hồ sơ có báo cáo đời cũ (sổ chạy không có dòng `bang-dieu-kien`) không có bảng; thẻ in bốn cờ cũ như trước.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref v3.3.0` (KC1).
Đối chiếu tập hồ sơ của mốc sau bằng `_acceptance/release-2-39-0/cua-so.sh <mốc-trước> <slug…>`.

**onehub-inventory**: kho nhận của mốc. Mốc chỉ tính là «được kho nhận» khi có một commit ở nhánh chính kho ấy kéo kit ở
thẻ `v3.3.0`.

**Chiến dịch ghim lại của mốc** (GUIDE §7.1): vòng tự đo lại vị từ «bằng chứng còn mới» (`pr-san-sang.mjs --chi-xet`) trên
mọi hồ sơ đã ký, rồi chạy một làn máy `--tung-ho-so` tại commit đã nâng số `3fd825e3` (`repin-20261129T111123Z-25425`,
79,5 phút, 71 lệnh, mười một lệnh suite và 74 eval máy thoát 0, 0 lệnh chập chờn) cho bảy hồ sơ, và ghim lại được **cả
bảy** (AC-7 của hồ sơ mốc): `dac-ta-ux-doc-so-man`, `doi-ten-ban-uy-quyen`, `giam-sat-doc-ban-uy-quyen`, `va-loi-dot-nen`
(hoá cũ trong cửa sổ), `s4-scope-triage`, `xanh-phai-duoc-chung` (hoá cũ vì commit nâng số) và `tep-chung-khong-chan-gop`
(đề bài gợi tên; đã cũ từ trước thẻ `v3.2.0`). Không ô nào ngoài làn máy có vật bị chạm (`evals_not_machine_touched` rỗng ở
cả bảy). Đo lại sau làn: 7 trên 252 hồ sơ đã ký còn mới, 245 cũ. Hồ sơ không đưa vào làn, kèm lý do:
- `bang-chung-cu-theo-dau-vao`, `doi-soat-ban-giao`: tiêu chí «vùng vật» so tệp đổi của HEAD với nhánh chính, đỏ theo định
  nghĩa trên mọi nhánh khác nhánh chính — việc để lại từ mốc 3.2.0, vẫn để lại (hạt giống
  `docs/plans/2026-11-28-hat-giong-eval-vung-vat-chan-ghim-lai.md`).
- `nang-repo-setup-0-10-4`: tiêu chí AC-7 của nó so với một gốc ghi cứng, đỏ ở mọi nhánh khi nhánh chính đã tiến.
- Hồ sơ mốc `release-3-0-0` … `release-3-2-0`: đo một thời điểm, các mốc trước không ghim lại hồ sơ mốc.
- Bốn hồ sơ còn lại của cửa sổ 3.1.0–3.1.1 (`loi-gop-trong-cau-ky`, `mac-ky-co-phu-quyet`, `chuyen-gop`,
  `va-chu-ky-giu-cho-lenh-gop`): cũ từ trước thẻ `v3.2.0`; lưới trước-gộp chỉ xét bằng chứng cũ của hồ sơ có tệp trong diff
  của PR, nên không PR nào bị chặn vì chúng.
- 234 hồ sơ ghim trước thẻ `v3.0.0` (trong đó 46 hồ sơ mốc 2.x): cũ từ lần đổi bố cục `plugins/<tên>/` của 3.0.0 — nợ đã
  biết. Cộng nhóm: 3 + 4 hồ sơ mốc + 4 + 234 = 245, khớp số đo.

**Năm dòng số của luật (c)**: hai vòng trong cửa sổ (giờ VN). Định nghĩa giữ như mốc 3.2.0: làm-xong = commit đầu đưa
hợp đồng sang `implemented` · ký = commit đầu đưa `status:` sang trạng thái đã ký · gộp = commit gộp sớm nhất trên lối
cha-đầu của nhánh chính có commit ký là tổ tiên — đo bằng `_acceptance/release-3-1-1/do-dong-1.sh` (bảng ở
`_acceptance/release-3-3-0/do-dong-1.md`). Bộ đo `do-gop.mjs` của kit trả 11 phút cho `va-loi-dot-nen` (do-dong-1: 10 —
làm tròn khác) và trả rỗng cho `xanh-phai-duoc-chung`, vòng có commit sau chữ ký (hạt giống
`docs/plans/2026-11-23-hat-giong-do-gop-cha-thu-hai.md`). Dòng 2 đếm từ sổ quyết định. Dòng 4–5 lấy từ bảng vai trò của
`usage-report.md`: vật = baseline + machine + judge · tìm-lỗi = review + refute · tổng hợp = triage + capture + synthesize.
Hai hồ sơ T3 (trần 4: ba cổng thiết kế cộng Gate 1.5).

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `va-loi-dot-nen` (#56, T3) | 7 g 55 · 0 g 10 · 3 (lượt 1 PASS với một mục trong hợp đồng, đã sửa; lượt 2 REJECT chỉ vì ca P179, sổ giới hạn thiếu hàng; lượt 3 PASS) | 3 / 0 (4): Phạm vi, kế hoạch (Gate 1.5), Bằng chứng | 1 (P179 ở lượt 2) | 196 776 · 44,7 / 41,5 / 13,8 | 66 · 66 · 65 = 197 |
| `xanh-phai-duoc-chung` (#59, T3) | 3 g 51 · 1 g 40 · 3 (lượt 1 REJECT: hai mục trong hợp đồng ở AC-5; lượt 2 REJECT chỉ vì ca P179; lượt 3 PASS) | 3 / 1 (4): Phạm vi, kế hoạch (Gate 1.5), Bằng chứng — ngoài thiết kế: duyệt lại phạm vi khi thêm AC-11 (#49) | 1 (P179 ở lượt 2) | 190 323 · 48,8 / 35,2 / 16,0 | 72 · 69 · 70 = 211 |

- Lời giao mở vòng không đếm, như các mốc trước. «0 ngoài thiết kế» nghĩa là «0 ghi được»: không đọc được phiên chat.
- Sau chữ ký (theo `do-dong-1.md` và ghi chú của phiên vòng): `va-loi-dot-nen` không có commit nào; `xanh-phai-duoc-chung`
  lần gộp đầu bị CI `gate` chặn vì hồ sơ `s4-scope-triage` cũ (lưới trước-gộp chạy kèm `--slug` không thấy), thêm một làn
  ghim lại 69 phút (`repin-20261129T072028Z-77787`, xanh) và gộp nhánh chính vào nhánh 1 lần — phần lớn của 1 g 40 ký →
  gộp. Không lượt gọi người nào thêm.
- **Gộp hai vòng:** 387 099 out-token S4, vật 46,7 / tìm-lỗi 38,4 / tổng hợp 14,9 %; 408 phút S4 qua 6 lượt chạy. Trung
  vị làm-xong → ký **5 g 53**; ký → gộp **0 g 55**. Gọi người: 6 trong thiết kế cho 2 kết quả đã gộp, 1 ngoài thiết kế. Hạ
  tầng đốt **2 / 6** lượt chạy (cả hai là P179). **Ký chưa gộp: 0.**
- **Giới hạn của dòng 4–5:** số token và phút ở bảng là của các lượt chấm S4, đọc từ bản ghi của chính lượt. Chi phí máy
  ngoài lượt chấm (thiết kế, thi công, làn ghim lại sau chữ ký, chờ CI, gộp) KHÔNG nằm trong bảng. Dòng `gio-may` của lệnh
  đo vòng lẽ ra phủ phần ấy nhưng vẫn đếm sai theo ba hướng (cộng cả phiên chỉ nhắc tên vòng — sổ chạy của hai vòng mang bản
  ghi của phiên `dl2-…`, `dl6-…`, `danh-gia-issue-…`; mở cửa sổ ở commit đầu của hồ sơ; đo trước khi gộp), nên mốc này không
  dùng nó làm số. Hạt giống: `docs/plans/2026-11-28-hat-giong-do-vong-dem-sai-phien-va-cua-so.md`.

**Đọc số:**
- **Ca P179 (sổ giới hạn thiếu hàng) đốt đúng một lượt chấm ở CẢ HAI vòng** — 2/6 lượt, cùng ở lượt 2. Mốc 3.2.0 ghi nó
  chạm năm trên sáu vòng. Hạt giống đã có: `docs/plans/2026-11-23-hat-giong-so-gioi-han-sau-luot-cham.md`.
- **Ký → gộp dài ở vòng gốc (1 g 40)** do một hồ sơ khác hoá cũ trong chính PR mà lưới chạy kèm `--slug` không thấy — bài
  học đã ghi vào cách chạy chiến dịch của mốc này (lưới trọn, không `--slug`).
- **Gọi người chạm trần T3 ở vòng gốc (4/4)**, một lượt ngoài thiết kế vì phạm vi nở sau Cổng Phạm vi (thêm #49).

**Điều kiện tin cậy:**
- **(i)** Đường phán quyết ĐỔI thành phần: `git diff --stat v3.2.0 HEAD -- plugins/feature-loop/workflows/
  plugins/feature-loop/agents/` không rỗng (`acceptance-verify.js` +202/−3, khối dựng bảng điều kiện). Đổi KÈM răng cả hai
  chiều: tiêu chí AC-6 của `xanh-phai-duoc-chung` chạy workflow trên bản lành và bản bỏ khối dựng bảng, đòi verdict,
  `failedEvals`, `rejectFindings` bằng nhau ở mọi ô; bản sao để hàng `do` kéo verdict về REJECT thì ca đỏ. Điều kiện giữ.
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** ghi được.

**Dự báo năm dòng cho thay đổi của mốc này** (hai hồ sơ không ghi bảng dự báo; dự báo dưới là của mốc): dòng 1 = ở kho
không sự cố, ↓ ký → gộp ở kho từng bị thẻ đếm sai ô mang sang (#49) · dòng 2 trong thiết kế ↑ nhẹ ở kho bật máy tự định
tuyến (mục mức nặng thành câu hỏi — ước lượng một phần tư hồ sơ T2 xanh), ngoài thiết kế = · dòng 3 = · dòng 4 = · dòng 5
= (khối dựng bảng là tính toán thuần, không thêm tác tử).

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs
--root .` (29/11). N = 1 từ mốc 2.36.0 và không tăng ở cửa sổ này — dòng vô hiệu, cấm đọc thành «0 sự cố».

## 3.2.0 — 28/11/2026

Mốc A của lộ trình sau DL6 (chủ kho 28/11: «Mở Mốc A»): mang tới kho tiêu thụ mọi thứ đã gộp vào nhánh chính sau thẻ
`v3.1.1`. Có **sáu hồ sơ được ký** trong cửa sổ — tập đối chiếu bằng `_acceptance/release-3-2-0/chay.sh cua-so` (AC-3 của hồ
sơ mốc): `dac-ta-ux-doc-so-man` (#27), `doi-soat-ban-giao` (#32), `nang-repo-setup-0-10-4` (#34),
`bang-chung-cu-theo-dau-vao` (#37), `giam-sat-doc-ban-uy-quyen` (#38), `doi-ten-ban-uy-quyen` (#39). Bảy PR khác gộp trong
cửa sổ không mang hồ sơ được ký mới: #29 (phần còn lại của nhánh mốc 3.1.1 sau commit thẻ), #30, #31, #33, #35, #36, #41 (tài
liệu, ADR 0030 và hạt giống; #41 gộp giữa vòng mốc). Năm gói `acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` cùng lên `3.2.0`
(`acceptance-gate`, `feature-loop`, `dispatch` đổi vật; `roadmap`, `knowledge` chỉ đổi số — AC-5); `diagram-design` giữ
`3.0.0` vì thư mục của nó không đổi từ thẻ trước (AC-4). Thẻ `v3.2.0` gắn vào commit gộp của PR mốc, như các mốc tới 3.1.0.

**Vì sao 3.2.0** (minor): theo nếp «minor cho bề mặt mới», cửa sổ thêm bề mặt mới ở ba gói — tệp
`governance/delegation.yaml` cùng lối gộp theo quyền và lệnh xếp thứ tự gộp của gói `dispatch`, khối đối soát lúc nối lại
đợt, cờ `--chi-xet` của `pr-san-sang`, lệnh đọc sổ màn `so-man.cjs`. Không khoá cấu hình mới nào trong
`_acceptance/config.yaml`; không đổi khuôn hồ sơ. Hai đổi hành vi chạm kho đang dùng mà không qua khoá, khai thẳng ở «Ai bị
ảnh hưởng»: lệnh nối lại đợt thôi trả kế hoạch mở chip khi tài khoản quá ngưỡng báo trước, và `pr-san-sang` thôi coi tệp
T1 đổi sau lượt chấm là bằng chứng cũ.

### Đặc tả UX đọc sổ màn (hồ sơ `dac-ta-ux-doc-so-man`, T2)

Gốc: `_acceptance/dac-ta-ux-vat-hoa-cau-truc/` — hồ sơ cắt phần kiểm bảng trạng thái sau năm lượt chấm hỏng và ghi điều
kiện mở lại ở `docs/plans/2026-08-24-hat-giong-khop-vong-dac-ta-ux.md`.

- **Vật:** Đặc tả UX đọc sổ màn — điền sẵn kiểm kê màn và bảng trạng thái từ lệnh đọc màn của kho, và một lệnh kiểm bảng
  trạng thái so với sổ
- **Ai thấy:** kho có lệnh đọc màn `tools/design-assembly/screen-facts.mjs` — bước thiết kế của vòng chạm giao diện gọi
  `so-man.cjs` để điền sẵn và kiểm bảng. Kho không có lệnh đọc làm như trước.
- **Giới hạn đã khai:** nhóm giới hạn khai trước chép từ bản thiết kế (ở Notes hợp đồng) và 5 mục chọn ở Cổng Bằng chứng
  23/11, 4 ghi ở Notes hợp đồng — đáng nhớ nhất: Ngoài-2 «ô mã trạng thái bọc trong dấu backtick bị lệnh kiểm báo nhầm là
  trống; bỏ backtick là hết báo.»

### Đối soát bàn giao (hồ sơ `doi-soat-ban-giao`, T2)

Gốc: `delivery-loop/_acceptance/khung-dot-dinh-vi/` — hồ sơ ấy dựng khung đợt cho vai giám sát; ranh giới của nó sinh hạt
giống `docs/plans/2026-11-24-hat-giong-giam-sat-co-quyen-va-co-so.md` (bốn lớp). Vòng này là LỚP 2 của hạt giống.

- **Vật:** Đối soát bàn giao — lúc nối lại đợt sau khi đổi tài khoản, lệnh nối lại so bản bàn giao với trạng thái hiện tại
  của từng dãy và chỉ nói ra chỗ lệch; nhánh chưa đẩy lộ ra; tài khoản quá ngưỡng thì không mở chip
- **Giới hạn đã khai:** 3 giới hạn khai trước (nhánh chính đọc từ ref cục bộ, không fetch; bảng trước/sau chỉ sống trong
  kết quả của lần nối lại ấy; `chan-doan` gọi riêng trong lúc khuyên chờ vẫn xếp `mo-chip`) và 5 mục chọn ở Cổng Bằng chứng
  24/11, 3 ghi ở Notes hợp đồng — đáng nhớ nhất: Ngoài-2 «tệp bàn giao có trường sai kiểu (ví dụ do sửa tay) làm lệnh nối
  lại báo lỗi và đợt không rời được pha bàn giao; chủ kho sửa tệp rồi chạy lại.» Ngoài-1 và Ngoài-3 thành hạt giống
  `docs/plans/2026-11-24-hat-giong-doi-soat-khi-khuyen-cho-chua-co-ban.md`.

### Nâng repo-setup của kho kit (hồ sơ `nang-repo-setup-0-10-4`, T2)

Gốc: `origin/chuyen-nha:migration/de-bai-nang-repo-setup-kit.md` — chủ kho gọi tên 26/11/2026, nguyên văn «Mở phiên Thực
hiện hạng mục kit 4 nâng repo standards».

- **Vật:** Nâng repo-setup của kho kit từ 0.5.0 lên 0.10.4 bằng đường nâng cấp của chính repo-setup, và đóng năm mục doctor
  đang trượt (agent_permissions, plugin_ci_validates, language_policy, upgrade_wall, plugin_versions)
- **Ai thấy:** chỉ kho kit. Không tệp nào dưới `plugins/` đổi, nên gói giao cho kho tiêu thụ giữ nguyên từng byte.
- **Giới hạn đã khai:** 2 giới hạn khai trước (AC-1 và AC-2 cần repo-setup 0.10.4 trên máy, nên chỉ chạy ở lượt chấm,
  không ở CI; `tools/ledgers.py` vào kho mà không có sổ nào để vẽ) và 4 mục chọn ở Cổng Bằng chứng 26/11, cả 4 ghi ở Notes hợp đồng — đáng nhớ nhất: Ngoài-3
  «`tools/upgrade_markers.py` báo sạch khi `.repo-setup.json` vắng hoặc hỏng, nên ở máy tường dấu xung đột im lặng; CI vẫn
  đỏ nhờ `plugin_lint.py`. Sửa đúng chỗ là ở kho khuôn repo-standards (tệp có băm ghim).»

### Bằng chứng cũ theo đầu vào (hồ sơ `bang-chung-cu-theo-dau-vao`, T2 — DL2)

Gốc: `origin/chuyen-nha:migration/de-bai-dl2.md` — chủ kho mở vòng DL2 ngày 26/11/2026 («Mở DL2, ngoại lệ (b)») · vấn đề
#10 của kho kit (onehub-invest, kit 2.36) · số đo K3 26/11 ở design doc §1.

- **Vật:** Bằng chứng cũ — pr-san-sang và làn ghim lại đọc bằng MỘT vị từ JS khớp luật của lưới trước-gộp (loại tệp hồ sơ,
  tệp T1 theo đúng luật glob của lưới, và — khi kho bật — tệp ngoài paths của eval); lưới bash giữ nguyên, phép vi phân
  bash↔JS giữ hai bên khớp; bước resume của feature-loop chạy cùng vị từ thay luật bằng chữ
- **Cờ mới:** `pr-san-sang.mjs --chi-xet` — chỉ xét bằng chứng còn mới hay đã cũ; không đẩy, không gọi gh, chạy được ở mọi
  trạng thái hồ sơ. Bước resume của SKILL feature-loop gọi nó (khối `STALE-GUARD`).
- **Giới hạn đã khai:** 1 giới hạn của vòng (`s4-args` lấy nhánh chính CỤC BỘ đã cũ làm gốc so — hạt giống
  `docs/plans/2026-11-27-hat-giong-s4-args-goc-so-nhanh-cuc-bo.md`) và 15 mục chọn ở Cổng Bằng chứng 27/11, 14 ghi ở Notes
  hợp đồng — đáng nhớ nhất: Ngoài-3 «kho dùng bộ máy acceptance-gate cũ thì lệnh mở PR dừng bằng lỗi khó hiểu thay vì lùi
  về luật cũ.» Ngoài-9 thành hạt giống `docs/plans/2026-11-27-hat-giong-chi-xet-thay-sua-chua-commit.md`.

### Giám sát đọc bản uỷ quyền của kho (hồ sơ `giam-sat-doc-ban-uy-quyen`, T2 — DL6, lát 1 của ADR 0030)

Gốc: `docs/adr/0030-giam-sat-doc-ban-uy-quyen-cua-kho.md` (lời phê CỘNG, chủ kho 26/11: «Phê, chọn A») · ô
`_acceptance/khung-dot-dinh-vi/` · hạt giống `docs/plans/2026-11-24-hat-giong-giam-sat-co-quyen-va-co-so.md` (lớp 1).

- **Vật:** Phiên giám sát của gói dispatch đọc bản uỷ quyền governance/delegation.yaml của kho ở đỉnh nhánh chính — danh
  sách loại đóng, vùng cấm cứng, sự kiện dung-quyen ghi trước hành động; giám sát gộp theo quyền khi ô tu_merge bật và xếp
  lại thứ tự gộp; khối uỷ quyền trên thẻ khởi tạo và dòng đếm trong báo cáo đợt (ADR 0030, lát 1)
- **Tệp của kho:** `governance/delegation.yaml` với khoá `version: 1` và `delegated: [<quyền>, …]`; gói đọc tệp ở đỉnh
  `origin/<nhánh chính>` mỗi lần dùng, không bao giờ ở cây làm việc hay nhánh PR. Bản này NHẬN hai quyền: `merge` (gộp PR
  theo quyền) và `merge-order` (xếp lại thứ tự gộp). `session`, `reassign-row`, `open-lane`, `shared-ruling`, `roadmap` đọc
  được nhưng vẫn hỏi chủ kho; `out-of-contract`, `design` bị từ chối kèm chỗ đúng; tên lạ hay tên thuộc vùng cấm cứng
  (`gate-signoff`, `release`, `delete-branch`, `push-other-repo`, `github-settings`, `workflows`, `governance`,
  `product-invariants`, `dispatch-scope`, `dispatch-rules`, `delegation`) làm cả tệp bị từ chối.
- **Hai lệnh của quyền** (tên lệnh giữ nguyên): `dieu-phoi.mjs gop <số PR> --slug <slug> --theo-quyen --phien <mã giám sát>`
  — chỉ gộp khi ô `tu_merge` của đợt bật, bản uỷ quyền nhận `merge`, và mọi phép kiểm sẵn có của lệnh gộp đạt; PR chạm
  `.github/workflows/`, `governance/` hay `PRODUCT-INVARIANTS.md` thì chặn, bấm gộp là của người. `dieu-phoi.mjs thu-tu-gop
  <dãy,…> --phien <mã giám sát>` — xếp lại thứ tự cấp khoá `merge` khi bản uỷ quyền nhận `merge-order`. Mỗi lần dùng quyền
  ghi một dòng `dung-quyen` vào sổ sự kiện TRƯỚC hành động.
- **Giới hạn đã khai:** 1 giới hạn khai trước (việc mở chip của giám sát không để lại dòng `dung-quyen`, nên quyền
  `session` chưa được nhận ở lát này) và 7 mục chọn ở Cổng Bằng chứng 27/11, 6 ghi ở Notes hợp đồng — đáng nhớ nhất:
  Ngoài-3 «Thứ tự gộp giám sát đã xếp vẫn áp cho cả đợt, kể cả sau khi chủ kho thu quyền và với đơn gộp xin sau; gỡ bằng
  cách xoá tay tệp thứ tự trong thư mục đợt.» Lệnh chuyển hàng, mở dãy và phán quyết chung để lát 2 — hạt giống
  `docs/plans/2026-11-27-hat-giong-uy-quyen-lat-2.md`.

### Bản uỷ quyền dùng khoá và tên quyền tiếng Anh (hồ sơ `doi-ten-ban-uy-quyen`, T2 — V1)

Gốc: `_acceptance/giam-sat-doc-ban-uy-quyen/` (hồ sơ đã ký của bộ đọc, ADR 0030) · quyết định của chủ kho 28/11 «Đôi trước
mốc» và «Phê cả bốn» cho đề xuất lộ trình sau DL6 (việc đầu tiên: V1) · luật chủ kho đặt cho cả kit 28/11: máy đọc tiếng
Anh, người đọc tiếng Việt.

- **Vật:** V1 — khoá và tên quyền của bản uỷ quyền governance/delegation.yaml đổi sang tiếng Anh trước mốc đầu tiên mang bộ
  đọc; tệp mang tên cũ bị từ chối cả tệp kèm câu gọi đúng tên mới; kho không có tệp chạy từng byte như trước vòng
- **Hệ quả cho người viết tệp:** mốc này là mốc ĐẦU TIÊN mang bộ đọc tới kho tiêu thụ, và nó chỉ đọc bộ tên tiếng Anh kể ở
  mục trên. Tệp còn tên cũ bị từ chối cả tệp — không quyền nào được nhận, kể cả tên mới viết cùng tệp; câu lỗi gọi đúng tên
  mới phải dùng. Không có đường đọc tên cũ. Bảng tên đủ ở mục «Sửa 28/11» của ADR 0030.
- **Nghĩa tiếng Việt cho người:** mỗi quyền mang `nghia`; thẻ khởi tạo và báo cáo đợt trình quyền bằng nghĩa ấy, tên tiếng
  Anh trong ngoặc.
- **Giới hạn đã khai:** 2 mục chọn ở Cổng Bằng chứng 28/11, 1 ghi ở Notes hợp đồng — Ngoài-1 «phần mô tả kết quả mong đợi
  của E1, E2, E3 trong `evals.yaml` nói khác điều ca kiểm thật sự in ra (E2 ghi 38 hàng trong khi ca đòi 40 hàng và chỉ in
  một dòng tổng; E3 ghi «xoá open-lane» trong khi ca đổi tên nó) — ca và hành vi đúng, chỉ lời mô tả lệch.»

**Ai bị ảnh hưởng:**

- **Kho KHÔNG có `governance/delegation.yaml`** (mọi kho hôm nay): gói `dispatch` chạy như 3.1.1 từng byte — thẻ khởi tạo,
  `xem`, `xem --json`, `dem --json` và lệnh `gop` không cờ `--theo-quyen` cho cùng đầu ra, cùng mã thoát, cùng chuỗi lời gọi
  `gh`. Hồ sơ DL6 đo ba ca chiều im: kho có remote, kho không remote, kho có remote mà lấy về hỏng; hồ sơ V1 đo lại cả ba
  với bản trước khi có bộ đọc.
- **Kho viết `governance/delegation.yaml`:** thẻ khởi tạo đợt mang khối `uy_quyen` (quyền nhận, quyền vẫn hỏi kèm câu vì
  sao, lỗi đọc), báo cáo đợt đếm số lần dùng theo từng quyền. Quyền gộp chỉ dùng được khi ô `tu_merge` của đợt bật. Tệp lỗi,
  hay tệp còn tên cũ, thì không quyền nào được nhận.
- **Kho không cài gói `dispatch`:** không nhận đổi hành vi nào của ba hồ sơ `doi-soat-ban-giao`,
  `giam-sat-doc-ban-uy-quyen`, `doi-ten-ban-uy-quyen` — cả ba chỉ chạm gói ấy.
- **Kho cài gói `dispatch` và có đợt bàn giao tài khoản:** lệnh nối lại trả thêm khoá `doi_soat` (so bản bàn giao với
  trạng thái hiện tại từng dãy, chỉ nói chỗ lệch); bàn giao mà nhánh chưa đẩy thì có chữ «CHƯA ĐẨY» ở dòng in của
  `ban-giao-xong`, ở sự kiện dừng bàn giao và ở đối soát. **Đổi hành vi mặc định:** nối lại trên tài khoản quá ngưỡng báo
  trước thì kế hoạch trả về rỗng và thân lệnh dừng — trước đây vẫn trả kế hoạch mở chip. Kho cài gói mà chưa từng bàn giao:
  lệnh nối lại như cũ từng trường; tệp bàn giao ghi bằng bản cũ thiếu trường vẫn đọc được, mỗi trường vắng một dòng vàng.
- **Phần của DL2 ở kho chưa bật khoá nào:** không có khoá mới để bật. `pr-san-sang` nay bỏ qua tệp T1 (theo
  `risk_tiers.t1_skip_globs` của kho) khi xét vật đổi sau lượt chấm — trước đây chỉ bỏ qua `_acceptance/`, nên một tệp máy
  sinh như `LO-TRINH.html` đổi là lệnh từ chối mở PR; nay PR sẵn sàng mở được lúc trình thẻ. Làn ghim lại khớp tệp T1 theo
  đúng luật glob của lưới trước-gộp. Lưới trước-gộp (`pre-merge-check.sh`) không đổi. Kho đã khai `risk_tiers.stale_scope:
  paths` thì `pr-san-sang` và bước resume cũng bỏ qua tệp ngoài `paths` của mọi eval, như lưới và làn ghim lại vốn làm.
- **Kho có lệnh đọc màn** (`tools/design-assembly/screen-facts.mjs`): bước thiết kế của vòng chạm giao diện điền sẵn kiểm
  kê màn và bảng trạng thái, và kiểm bảng so với sổ; câu đỏ lên thẻ Cổng Phạm vi. Kho không có lệnh đọc: như 3.1.1.
- **Lớp chép CI:** không chép gì — không tệp nào của khối INIT-CI-COPY-LIST đổi từ `v3.1.1`.

**Đường đọc-cũ:** không khoá cấu hình mới; hồ sơ đã có giữ nguyên. Tệp bàn giao ghi bằng bản cũ đọc được kèm dòng vàng.
Riêng `governance/delegation.yaml` KHÔNG có đường đọc tên cũ — có chủ đích: chưa kho nào có tệp lúc đổi tên (đo 28/11 ở hồ
sơ V1), nên không bản nào phải đọc mãi.

**Kho tiêu thụ làm gì khi nhận:** đổi ghim kit sang thẻ `v3.2.0` (khuôn GUIDE §5.3; kho có biến `KIT_TAG` thì đổi nó), cài
sáu gói theo ĐÚNG THẺ `v3.2.0` rồi `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v3.2.0 --root <bản
clone kit đã git fetch --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI. Lớp chép CI giữ nguyên như `v3.1.1`; kho đang ghim bản cũ
hơn 3.1.1 thì làm thêm phần «Lớp chép CI» của từng mục nó nhảy qua. Viết `governance/delegation.yaml` hay không là quyết
của kho, không phải bước nâng cấp; kho viết thì dùng đúng `version: 1` và `delegated: […]` với tên quyền tiếng Anh ở trên.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref v3.2.0` (KC1).
Đối chiếu tập hồ sơ của mốc sau bằng `_acceptance/release-2-39-0/cua-so.sh <mốc-trước> <slug…>`.

**onehub-inventory**: kho nhận của mốc. Mốc chỉ tính là «được kho nhận» khi có một commit ở nhánh chính kho ấy kéo kit ở
thẻ `v3.2.0`.

**Kho kit bật máy tự định tuyến mục ngoài hợp đồng** (chủ kho, Cổng Phạm vi của mốc, 28/11): `_acceptance/config.yaml`
của chính kho kit có thêm `feature_loop.ngoai_n_tu_dinh_tuyen: true` (AC-10 của hồ sơ mốc). Đây là cấu hình của kho kit —
KHÔNG đi theo thẻ, kho tiêu thụ không đổi gì. Số đo lúc bật: 14 hồ sơ ký từ thẻ `v3.0.0` có 117 mục ngoài hợp đồng, chủ kho
chọn trùng đề xuất của máy 117/117; 106 mục thuộc loại máy được tự ghi, 11 mục «mở hợp đồng mới» vẫn của người. Đảo: xoá
dòng ấy.

**Chiến dịch ghim lại của mốc** (GUIDE §7.1): một làn máy tại commit đã nâng số `8c3b871f`
(`repin-20261128T071601Z-73825`, 70,8 phút, 57 lệnh, mười một lệnh suite thoát 0) chạy cho năm hồ sơ của cửa sổ và ghim lại
được **ba**: `dac-ta-ux-doc-so-man`, `doi-ten-ban-uy-quyen`, `giam-sat-doc-ban-uy-quyen` (AC-7 của hồ sơ mốc). Hồ sơ không
ghim lại, kèm lý do:
- `bang-chung-cu-theo-dau-vao`, `doi-soat-ban-giao`: mỗi hồ sơ có một tiêu chí «vùng vật» so tệp đổi của HEAD với nhánh
  chính; ở nhánh chính nó xanh, trên nhánh mốc nó đỏ theo định nghĩa. Ghim được bằng một làn chạy trên chính nhánh chính sau
  khi PR mốc gộp — việc để lại.
- `nang-repo-setup-0-10-4`: tiêu chí AC-7 của nó so với một gốc ghi cứng, nhánh chính tiến thì đỏ ở mọi nhánh.
- Hồ sơ hoá cũ từ trước cửa sổ: năm hồ sơ của cửa sổ 3.1.0–3.1.1, ba hồ sơ mốc và 236 hồ sơ ghim trước thẻ `v3.0.0`.
- Hạt giống: `docs/plans/2026-11-28-hat-giong-eval-vung-vat-chan-ghim-lai.md` (tiêu chí vùng vật chặn ghim lại; dấu lượt đỏ
  của làn kéo hồ sơ vào diff của PR và lưới trước-gộp chặn PR chạy làn).

**Năm dòng số của luật (c)**: sáu vòng trong cửa sổ (giờ VN). Định nghĩa giữ như mốc 3.1.1: làm-xong = commit đầu đưa hợp
đồng sang `implemented` · ký = commit đầu đưa `status:` sang trạng thái đã ký · gộp = commit gộp sớm nhất trên lối cha-đầu
của nhánh chính có commit ký là tổ tiên — đo bằng `_acceptance/release-3-1-1/do-dong-1.sh` cho từng hồ sơ (bảng ở
`_acceptance/release-3-2-0/do-dong-1.md`). Bộ đo `do-gop.mjs` của kit (`dieu-phoi.mjs dem`, khoá `ky_den_gop`) trả số cho
đúng một vòng — `doi-ten-ban-uy-quyen`: 9 phút — và trả rỗng cho năm vòng có commit sau chữ ký (hạt giống
`docs/plans/2026-11-23-hat-giong-do-gop-cha-thu-hai.md`). Dòng 2 đếm từ sổ quyết định. Dòng 4–5 lấy từ bảng vai trò của
`usage-report.md`: vật = baseline + machine + judge · tìm-lỗi = review + refute · tổng hợp = triage + capture + synthesize.
Sáu hồ sơ T2 (trần 3).

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `dac-ta-ux-doc-so-man` (#27, T2) | 1 g 11 · 1 g 16 · 1 (PASS) | 2 / 0 (3): Phạm vi, Bằng chứng | 0 | 94 852 · 40,8 / 46,9 / 12,4 | 63 |
| `doi-soat-ban-giao` (#32, T2) | 1 g 29 · 0 g 10 · 1 (PASS) | 2 / 0 (3): Phạm vi, Bằng chứng | 0 | 85 236 · 47,2 / 38,1 / 14,7 | 62 |
| `nang-repo-setup-0-10-4` (#34, T2) | 2 g 09 · 0 g 15 · 1 (PASS) | 2 / 0 (3): Phạm vi, Bằng chứng | 0 | 68 504 · 47,4 / 39,7 / 13,0 | 68 |
| `bang-chung-cu-theo-dau-vao` (#37, T2) | 13 g 09 · 0 g 16 · 3 (lượt 1 REJECT: năm ca hồi quy đỏ do tệp vòng viết — mục trong hợp đồng; lượt 2 REJECT chỉ vì ca P179, sổ giới hạn thiếu hàng; lượt 3 PASS) | 2 / 0 ghi ở sổ (3): Phạm vi, Bằng chứng — ghi chú của phiên vòng báo thêm 2 lượt ngoài thiết kế không vào sổ (lời cho chạy lượt hai và lượt ba) | 1 (P179 ở lượt 2) | 179 501 · 44,8 / 38,7 / 16,5 | 61 · 59 · 61 = 181 |
| `giam-sat-doc-ban-uy-quyen` (#38, T2) | 1 g 26 · 0 g 15 · 1 (PENDING-JUDGMENT: một tiêu chí chờ người chấm, chủ kho chấm Đạt ở Cổng Bằng chứng) | 2 / 0 (3): Phạm vi, Bằng chứng | 0 | 99 362 · 47,8 / 38,2 / 14,0 | 58 |
| `doi-ten-ban-uy-quyen` (#39, T2) | 2 g 41 · 0 g 08 · 1 (PASS) | 2 / 0 (3): Phạm vi, Bằng chứng | 0 | 69 608 · 58,9 / 29,3 / 11,9 | 63 |

- Lời giao mở vòng không đếm, như các mốc trước. «0 ngoài thiết kế» nghĩa là «0 ghi được»: không đọc được phiên chat.
- Sau chữ ký (commit trên nhánh PR giữa ký và gộp, theo `do-dong-1.md`): `dac-ta-ux-doc-so-man` gộp nhánh chính vào nhánh
  1 lần, thêm một commit sổ giới hạn (P179) và một làn ghim lại 64,5 phút (xanh) — phần lớn của 1 g 16 ký → gộp;
  `doi-soat-ban-giao` thêm hai commit tài liệu (sổ giới hạn, một hạt giống); `nang-repo-setup-0-10-4` thêm một commit sổ
  giới hạn; `bang-chung-cu-theo-dau-vao` gộp nhánh chính vào nhánh 1 lần; `giam-sat-doc-ban-uy-quyen` thêm một commit sổ
  giới hạn (P179); `doi-ten-ban-uy-quyen` không có commit nào.
- **Gộp sáu vòng:** 597 063 out-token S4, vật 46,9 / tìm-lỗi 38,8 / tổng hợp 14,2 %; 495 phút S4 qua 8 lượt chạy. Trung vị
  làm-xong → ký **1 g 49**; ký → gộp **0 g 15**. Gọi người: 12 trong thiết kế ghi ở sổ cho 6 kết quả đã gộp, cộng 2 lượt
  ngoài thiết kế mà phiên vòng DL2 báo. Hạ tầng đốt **1 / 8** lượt chạy. **Ký chưa gộp: 0.**
- **Giới hạn của dòng 4–5:** số token và phút ở bảng là của các lượt chấm S4, đọc từ bản ghi của chính lượt. Chi phí máy
  ngoài lượt chấm (thiết kế, thi công, chờ CI, gộp) KHÔNG nằm trong bảng. Dòng `gio-may` của lệnh đo vòng lẽ ra phủ phần
  ấy nhưng đang đếm sai theo ba hướng — cộng cả phiên chỉ nhắc tên vòng, mở cửa sổ ở commit đầu của hồ sơ nên bỏ đoạn mở
  vòng và thiết kế, và đo trước khi gộp — nên mốc này không dùng nó làm số. Sáu vòng đều không có ô cơ hội nên đều mắc lỗi
  mở cửa sổ muộn. Hạt giống: `docs/plans/2026-11-28-hat-giong-do-vong-dem-sai-phien-va-cua-so.md` (phiên vòng V1 viết, gộp ở PR #41).

**Đọc số:**
- **Ký → gộp về lại mức 0 g 15** (trung vị 1 g 14 ở cửa sổ 3.1.1 → 0 g 15): năm trong sáu vòng gộp trong 8–16 phút sau chữ
  ký bằng lời gộp trong câu ký. Vòng duy nhất dài (1 g 16) là vòng phải gộp nhánh chính vào và ghim lại một làn sau chữ ký.
- **Sổ giới hạn thiếu hàng (ca P179) chạm năm trong sáu vòng:** một lần đốt một lượt chấm (DL2), bốn lần là commit thêm
  hàng sổ sau chữ ký (#27, #32, #34, #38); chỉ V1 không có commit nào sau chữ ký. Hạt giống đã có:
  `docs/plans/2026-11-23-hat-giong-so-gioi-han-sau-luot-cham.md`.
- **Làm-xong → ký của DL2 dài gấp năm lần vòng kế** (13 g 09): ba lượt chấm, hai lượt đầu REJECT.

**Điều kiện tin cậy:**
- **(i)** Đường phán quyết (tìm lỗi → phản bác trong hợp đồng → REJECT) không đổi thành phần — `git diff --stat v3.1.1 HEAD --
  plugins/feature-loop/workflows/ plugins/feature-loop/agents/` rỗng.
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** ghi được.

**Dự báo năm dòng cho thay đổi của mốc này** (chép từ bảng dự báo của hồ sơ có bảng — `doi-soat-ban-giao`,
`nang-repo-setup-0-10-4`, `giam-sat-doc-ban-uy-quyen`; ba hồ sơ còn lại không ghi bảng dự báo): dòng 1 ↓ làm-xong →
gộp-được ở đợt của kho có bản uỷ quyền và ô `tu_merge` bật, = ở kho không có tệp · dòng 2 trong thiết kế =, ngoài thiết kế
↓ (phần gộp và thứ tự gộp ở kho có bản uỷ quyền; đợt có đổi tài khoản) · dòng 3 = · dòng 4 = · dòng 5 ↑ nhẹ (thêm tệp ca
vào bước CI của gói `dispatch`).

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `node plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs
--root .` (28/11). N = 1 từ mốc 2.36.0 và không tăng ở cửa sổ này — dòng vô hiệu, cấm đọc thành «0 sự cố». Các mục
3.0.0–3.1.1 ghi «0 / 0»; mục này chép đúng số lệnh in.

## 3.1.1 — 23/11/2026

Bản vá của 3.1.0: thẻ `v3.1.0` (`0a93a5b9`, PR #24) được cắt TRƯỚC khi bản vá chữ ký giữ chỗ gộp, nên kho cài 3.1.0 vẫn để
báo cáo mang `human_signoff: pending` qua vế chữ ký của lệnh gộp theo lời. Chủ kho 23/11 «Mở phiên mới vòng mốc 3.1.1 mang
bản vá». Có **một hồ sơ được ký** sau thẻ `v3.1.0` — tập đối chiếu bằng `_acceptance/release-3-1-1/chay.sh cua-so` (AC-3
của hồ sơ mốc): `va-chu-ky-giu-cho-lenh-gop` (#26). Trong cửa sổ từ thẻ `v3.1.0` tới thẻ này không PR nào khác. Năm gói
`acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` cùng lên `3.1.1` (`acceptance-gate`, `feature-loop`,
`dispatch` đổi vật; `roadmap`, `knowledge` chỉ đổi số — AC-5); `diagram-design` giữ `3.0.0` vì thư mục của nó không đổi từ
thẻ trước (AC-4). Ngoài năm tệp khai, cây `plugins/` của thẻ trùng byte với commit gộp `1a887948` của bản vá (AC-7). Thẻ
`v3.1.1` gắn vào commit cuối của nhánh mốc TRƯỚC khi nhánh chính gộp vào nhánh, không vào commit gộp PR mốc như các mốc
trước: PR #27 (`dac-ta-ux-doc-so-man`) gộp vào nhánh chính 23/11 09:41, giữa lúc vòng mốc chạy, và đổi `plugins/`; thẻ
không mang nó — #27 vào mốc sau. Commit của thẻ vẫn nằm trong lịch sử nhánh chính sau khi PR mốc gộp.

**Vì sao 3.1.1** (patch): theo nếp «minor cho bề mặt mới», bản này không thêm khoá cấu hình, lệnh hay bề mặt mới — vòng duy
nhất siết một vế kiểm sẵn có. Lệnh gộp theo lời có thêm MỘT cờ, `--loi`, chỉ để chỉ đường tới bộ đọc chữ ký của lõi cho
chính vế kiểm ấy (mục con dưới). Một đổi hành vi chạm kho đang dùng lệnh gộp theo lời, khai thẳng ở «Ai bị ảnh hưởng» dưới.

### Lệnh gộp theo lời đọc chữ ký bằng vị từ của lõi (hồ sơ `va-chu-ky-giu-cho-lenh-gop`, T2)

Gốc: `docs/plans/2026-11-21-hat-giong-chu-ky-giu-cho-o-lenh-gop.md` — Ngoài-2 và Ngoài-4 của Cổng Bằng chứng hồ sơ
`loi-gop-trong-cau-ky` (21/11/2026), chủ kho chọn «mở hợp đồng mới».

- **Vật:** Lệnh gộp theo lời của gói điều phối đọc chữ ký bằng vị từ của lõi — chữ ký giữ chỗ («pending», «TBD»…) không
  còn qua vế chữ ký; gốc lõi đến từ bộ định vị sẵn có của kit
- **Đường tới lõi:** lệnh nhận cờ `--loi <gốc acceptance-gate>`; khối dòng lệnh `GOP-THEO-LOI-KY` ở SKILL S5 của
  feature-loop và ở lệnh ký giải gốc ấy bằng `resolve-plugin.mjs --plugin acceptance-gate --require lib/evidence-core.cjs`.
  Thiếu cờ thì chỉ thử bố cục nguồn `plugins/acceptance-gate/` cạnh gói (kho tự host kit). Không có bộ đọc dùng được → lối
  gộp theo lời chặn, không rơi về phép cũ.
- **Giới hạn đã khai:** 1 giới hạn khai trước — ai gọi `dieu-phoi.mjs gop … --theo-loi` bằng tay ở bố cục cài (ngoài kho tự
  host kit) mà không có `--loi` thì bị chặn kèm lệnh giải — và 6 mục chọn ở Cổng Bằng chứng 22/11, ở Notes hợp đồng — đáng
  nhớ nhất: Ngoài-4 «README của gói điều phối còn ghi lệnh gộp theo lời không có cờ --loi; làm theo ở bố cục cài thì bị
  chặn kèm lệnh giải.»

**Ai bị ảnh hưởng:**

- **Kho cài gói `dispatch` và bật `feature_loop.gop_theo_loi_ky`:** lệnh gộp theo lời thôi gộp báo cáo mang chữ ký giữ chỗ
  (`pending`, `TBD`…) vào nhánh chính — bảng giữ chỗ một nguồn với lõi và lưới trước-gộp. Gọi lệnh ấy bằng tay ở bố cục cài
  thì phải kèm `--loi <gốc acceptance-gate>`; thiếu thì bị chặn kèm lệnh giải. Dòng lệnh mẫu của SKILL và lệnh ký đã mang
  sẵn đuôi `--loi`.
- **Kho không cài gói `dispatch`, hoặc không bật `feature_loop.gop_theo_loi_ky`:** không chạy lệnh gộp theo lời nên không
  đổi hành vi; chỉ dòng lệnh mẫu trong khối `GOP-THEO-LOI-KY` có thêm đuôi `--loi`.
- **Kho cài gói `dispatch` mà không có lõi bên cạnh:** lối gộp theo lời chặn có tên, các lối gộp khác như cũ.
- **Lớp chép CI:** không chép gì — không tệp nào của khối INIT-CI-COPY-LIST đổi từ `v3.1.0`.

**Đường đọc-cũ:** không khoá cấu hình mới, không đổi khuôn hồ sơ; hồ sơ đã có giữ nguyên.

**Kho tiêu thụ làm gì khi nhận:** đổi ghim kit sang thẻ `v3.1.1` (khuôn GUIDE §5.3; kho có biến `KIT_TAG` thì đổi nó), cài
sáu gói theo ĐÚNG THẺ `v3.1.1` rồi `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v3.1.1 --root <bản
clone kit đã git fetch --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI. Lớp chép CI giữ nguyên như `v3.1.0`.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref v3.1.1` (KC1).
Đối chiếu tập hồ sơ của mốc sau bằng `_acceptance/release-2-39-0/cua-so.sh <mốc-trước> <slug…>`.

**onehub-inventory**: kho nhận của mốc. PR #110 của kho ấy đổi `KIT_TAG` sang `v3.1.0` — cần đổi sang `v3.1.1` để có bản
vá. Mốc chỉ tính là «được kho nhận» khi có một commit ở nhánh chính kho ấy kéo kit ở thẻ `v3.1.1`.

**Năm dòng số của luật (c)**: một vòng trong cửa sổ (giờ VN). Định nghĩa giữ như mốc 3.1.0: làm-xong = commit đầu đưa hợp
đồng sang `implemented` · ký = commit đầu đưa `status:` sang trạng thái đã ký · gộp = commit gộp sớm nhất trên lối cha-đầu
của nhánh chính có commit ký là tổ tiên — đo bằng `_acceptance/release-3-1-1/do-dong-1.sh` (bảng ở `do-dong-1.md`; bộ đo
`do-gop.mjs` của kit trả rỗng cho vòng này, xem hạt giống `docs/plans/2026-11-23-hat-giong-do-gop-cha-thu-hai.md`). Dòng
2 đếm từ sổ quyết định. Dòng 4–5 lấy từ bảng vai trò của `usage-report.md`: vật = baseline + machine + judge · tìm-lỗi =
review + refute · tổng hợp = triage + capture + synthesize. Hồ sơ T2 (trần 3).

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `va-chu-ky-giu-cho-lenh-gop` (#26, T2) | 3 g 52 · 1 g 14 · 1 (PASS) | 2 / 0 (3): Phạm vi, Bằng chứng | 0 | 80 488 · 46,4 / 41,1 / 12,6 | 64 |

- Ba làn ghim lại, ngoài lượt chấm: 59,7 phút (đỏ — ca vùng 3 của suite plugins sau khi gộp nhánh chính; sửa bằng commit «sổ
  giới hạn thêm 6 hàng … (P179)») · 66,9 phút (xanh, trước chữ ký) · 63,2 phút (xanh, sau chữ ký, vì nhánh chính tiến bởi PR
  #24). Cộng **189,8 phút máy**; trong 1 g 14 ký → gộp có 63,2 phút là làn ghim lại.
- Gộp nhánh chính vào nhánh làm việc: **2** (sau PR #19, #20 · sau PR #24).
- Lượt đo dài thứ tư (làn ghim lại sau chữ ký) được hỏi và cho chạy ngay trong câu ký ở Cổng Bằng chứng — không thêm lượt
  gọi. Lời đổi đề bài 21/11 (thu vòng về bản vá) đến từ chủ kho ở phiên giữ đợt, không phải lượt máy gọi — không đếm, như
  lời giao mở vòng. «0 ngoài thiết kế» nghĩa là «0 ghi được»: không đọc được phiên chat.
- **Gộp một vòng:** 80 488 out-token S4; 64 phút S4 qua 1 lượt chạy, cộng 189,8 phút làn ghim lại. Làm-xong → ký **3 g 52**;
  ký → gộp **1 g 14**. Gọi người: 2 trong thiết kế cho 1 kết quả đã gộp. Hạ tầng đốt **0 / 1** lượt chấm. **Ký chưa gộp: 0.**

**Đọc số:**
- **Ký → gộp dài ra** (trung vị 0 g 12 ở cửa sổ 3.1 → 1 g 14): nhánh chính tiến (PR #24 cắt mốc 3.1.0) ngay lúc ký nên phải
  gộp nhánh chính vào và ghim lại một làn. Chi phí sau chữ ký nằm ở làn ghim lại, không ở người.
- **Làn ghim lại tốn gấp ba lượt chấm** (189,8 so 64 phút máy) — chỗ cắt đáng đo cho cửa sổ kế.

**Điều kiện tin cậy:**
- **(i)** Đường phán quyết (tìm lỗi → phản bác trong hợp đồng → REJECT) không đổi thành phần — `git diff --stat v3.1.0 HEAD --
  plugins/feature-loop/workflows/ plugins/feature-loop/agents/` rỗng.
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** ghi được.

**Dự báo năm dòng cho thay đổi của mốc này** (kho bật lệnh gộp theo lời): dòng 1 = (ký → gộp chỉ dài ra khi báo cáo mang chữ
ký giữ chỗ — đúng ý: người phải ký thật) · dòng 2 = (ca giữ chỗ thêm một lượt ký thật, thay cho một lần gộp nhầm khó đảo) ·
dòng 3 = · dòng 4 = · dòng 5 =.

**Dòng hiệu chuẩn:** `ĐẠT đã ký → prod đỏ: 0 / 0` — N = 0 nên dòng vô hiệu, cấm đọc thành «0 sự cố».

## 3.1.0 — 22/11/2026

Mốc «Trợ lý quyết định»: hai hàng thí điểm chủ kho duyệt 22/11 (máy đi theo khuyến nghị ở câu chỉ-người đảo được, có
phủ quyết; gộp theo chuyến, kiểm một lần trên ngọn), lời gộp đi cùng lời ký, và ba tệp mọi PR cùng chạm thôi chặn gộp. Có
**bốn hồ sơ được ký** sau thẻ `v3.0.0` — tập đối chiếu bằng `_acceptance/release-2-39-0/cua-so.sh c16d25db …` (AC-3 của hồ
sơ mốc): `loi-gop-trong-cau-ky` (#15), `tep-chung-khong-chan-gop` (#17), `mac-ky-co-phu-quyet` (#19), `chuyen-gop` (#20).
Bảy PR khác gộp vào nhánh chính trong cửa sổ không mang hồ sơ: #2 (đuôi mốc 3.0.0: sáu ca kiểm lấy bản base theo bố
cục của chính base, kho nhận 3.0 đổi sang `onehub-inventory`), #3, #13, #14, #16, #18 (tài liệu), #22 (ca `tcg-ban-do` ghim «bản trước vòng» vào một sha cố định — nhánh chính đỏ từ #17). Năm gói `acceptance-gate`,
`feature-loop`, `dispatch`, `roadmap`, `knowledge` cùng lên `3.1.0`; `diagram-design` giữ `3.0.0` vì thư mục của nó
không đổi từ thẻ trước (AC-4). `roadmap` và `knowledge` chỉ đổi số (AC-5).

**Vì sao 3.1.0** (minor): bốn vòng thêm hành vi mới, mọi hành vi mới sau một khoá kho tự bật (`ban_do.ngoai_git`,
`feature_loop.gop_theo_loi_ky`, `tro_ly_quyet_dinh.mac_ky`, `chuyen_gop` trong `dieu-phoi.config.json`); kho không bật
chạy như 3.0.0. Không đổi tên, không đổi khuôn hồ sơ.

### Lời gộp đi cùng lời ký (hồ sơ `loi-gop-trong-cau-ky`, T2)

Gốc: `_acceptance/ky-den-gop/` — ý định «đoạn ký → gộp có thước và có chủ máy» đã ký 23/10; vòng này nối câu ký với lệnh
gộp của hồ sơ ấy cho vòng chạy ngoài đợt.

- **Vật:** Lời gộp đi cùng lời ký trong một câu ở Cổng Bằng chứng — ô gộp điền sẵn «gộp khi CI xanh» trên thẻ của kho đã
  bật, lệnh ký ghi câu người gõ thành một dòng sổ máy đọc, lệnh gộp sẵn có nhận lối vào «theo lời ký» ngoài đợt; kho không
  bật không đổi một byte
- **Giới hạn đã khai:** 3 giới hạn khai trước và 5 mục chọn ở Cổng Bằng chứng 21/11, ở Notes hợp đồng — đáng nhớ nhất:
  Ngoài-1 «kho viết khoá bật theo một cách YAML hợp lệ nhưng lạ (khoảng trắng quanh dấu hai chấm…) thì thẻ vẫn in ô gộp
  mà lệnh gộp từ chối». Ngoài-2 và Ngoài-4 thành hạt giống `docs/plans/2026-11-21-hat-giong-chu-ky-giu-cho-o-lenh-gop.md`.

### Ba tệp mọi PR cùng chạm thôi chặn gộp (hồ sơ `tep-chung-khong-chan-gop`, T3)

Gốc: `_acceptance/tep-sinh-khong-chan-gop/` — vòng 2.36.0 gỡ xung đột của hai view tại máy bằng bộ gộp riêng; giới hạn đã
khai của nó («forge không chạy bộ gộp của máy») là điều vòng này gỡ.

- **Vật:** Ba tệp mọi PR cùng chạm thôi chặn gộp — hai view máy sinh rời git theo lựa chọn của kho (`ban_do.ngoai_git`),
  lệnh kiểm riêng của hồ sơ về thư mục hồ sơ thay vì tệp cấu hình chung, và sổ giới hạn được máy sinh hàng nên P179 thôi
  đốt lượt chấm
- **Cảnh báo cho kho có bên đọc trang lộ trình qua git hay forge** (ghi chú của hồ sơ, chép nguyên ý): kho bật
  `ban_do.ngoai_git` thì PHẢI khai `ban_do.nhanh_ve`, dán job sau gộp, và trỏ bên đọc sang nhánh view trong CÙNG PR bật;
  không thì trang Lộ trình mất nguồn. `--check` in cờ vàng khi kho bật mà không khai nhánh view.
- **Giới hạn đã khai:** 16 mục chọn ở Cổng Bằng chứng 22/11, 15 ghi ở Notes hợp đồng — đáng nhớ nhất: Ngoài-2 «Nhãn lớp
  của dòng sổ giới hạn do máy sinh chưa có phép kiểm giữ; đổi sai thì một lượt chấm sau có thể trượt.»

### Mặc-ký có phủ quyết (hồ sơ `mac-ky-co-phu-quyet`, T2, hàng 1 của thí điểm)

Gốc: `docs/findings/2026-11-22-tro-ly-quyet-dinh.md` — đặc tả «trợ lý quyết định» chủ kho duyệt thí điểm 22/11/2026.

- **Vật:** Mặc-ký có phủ quyết, giữ-quyền và sổ đếm thăng cấp cho câu chỉ-người ở bước thiết kế — câu chỉ-người đảo được ở
  hàng backend không dừng chờ nữa mà đi theo khuyến nghị, vẫn lên thẻ Cổng Phạm vi để phủ quyết; chủ kho giữ quyền được
  bằng một tệp của đợt; một sổ đếm theo loại câu trình loại đủ điều kiện thăng cấp và giáng loại khi bị phủ quyết hay kiểm
  mẫu ra sai. Tắt cờ là về nguyên hành vi cũ.
- **Giới hạn đã khai:** 13 mục chọn ở Cổng Bằng chứng 22/11, 10 ghi ở Notes hợp đồng — đáng nhớ nhất: Ngoài-9 «Nếu trợ lý
  quyết định gặp lỗi, người chạy lệnh thấy kết quả bình thường và không biết mặc-ký đã tắt vì lỗi, nên mọi câu quay về
  hỏi người mà không có lý do.» Ngoài-2 và Ngoài-6 thành hạt giống
  `docs/plans/2026-11-22-hat-giong-tro-ly-quyet-dinh-vung-va-an-le.md` — làm trước khi kho tiêu thụ nào bật mặc-ký.

### Chuyến gộp và cửa proof (hồ sơ `chuyen-gop`, T2, hàng 2 của thí điểm)

Gốc: `_acceptance/mac-ky-co-phu-quyet/` — dòng sổ hoãn «hồ sơ mang món mặc-ký chưa bị chặn tự gộp khi kho chưa khai proof
check — để sang hàng 2».

- **Vật:** Chuyến gộp kiểm một lần trên ngọn, chuyến đỏ tách đôi, và cửa proof cho hồ sơ mặc-ký — mặc-ký chỉ tự gộp khi
  `governance/autonomy.yaml` ở nhánh chính khai `proof.check`, check ấy xanh trên đầu nhánh và PR ở tầng `low`.
- **Giới hạn đã khai:** 1 giới hạn khai trước (kho bật luật nhánh «phải cập nhật với nhánh chính trước khi gộp» thì chuyến
  dừng sau đúng một PR) và 12 mục chọn ở Cổng Bằng chứng 22/11, 10 ghi ở Notes hợp đồng — đáng nhớ nhất: Ngoài-11 «Phép
  thử chỉ kiểm vài loại tệp nhạy cảm trong số mười sáu loại. Nếu bộ đọc luật làm rơi một loại khác thì PR chạm loại tệp đó
  có thể bị tự gộp mà không ai biết.» Ngoài-7 thành hạt giống `docs/plans/2026-11-22-hat-giong-chuyen-gop-moc-so-sanh.md`.

**Ai bị ảnh hưởng:**

- **Kho không bật khoá mới nào:** hành vi như 3.0.0. Hai thay đổi chạm mọi kho: lượt chấm in thêm cảnh báo khi một eval
  dùng khoá `config:` mà chỉ hồ sơ ấy dùng (luật lệnh hồ sơ, `tep-chung-khong-chan-gop`) — cảnh báo, không chặn; và lớp
  chép CI có thêm `scripts/tro-ly-quyet-dinh.cjs` (gạch dưới).
- **Kho bật `ban_do.ngoai_git`:** đọc cảnh báo ở mục hồ sơ `tep-chung-khong-chan-gop` trước khi bật.
- **Kho bật `feature_loop.gop_theo_loi_ky`:** thẻ Cổng Bằng chứng điền sẵn «gộp: khi CI xanh»; ký xong máy gộp PR khi mọi
  check xanh.
- **Kho bật `tro_ly_quyet_dinh.mac_ky`:** câu chỉ-người đảo được ở hàng backend đi theo khuyến nghị, lên thẻ Cổng Phạm vi để
  phủ quyết; mọi ngưỡng ở `_acceptance/config.yaml`. Hồ sơ mang món mặc-ký chỉ tự gộp ở kho khai `proof.check` trong
  `governance/autonomy.yaml` — kho chưa khai thì lệnh gộp chặn có tên.
- **Kho bật `chuyen_gop`** (trong `dieu-phoi.config.json` của đợt): lệnh `chuyen <số PR,…>` gom PR đã đạt bằng chứng thành
  chuyến.
- **Lớp chép CI:** đổi `lib/workspace-record.cjs`, `scripts/can-cu-s1.cjs`, `scripts/hop-thu/hinh-dang.mjs`,
  `scripts/product-map.mjs`; thêm `scripts/tro-ly-quyet-dinh.cjs` — kho chép lớp CI chép lại năm tệp ấy.

**Đường đọc-cũ:** bốn khoá mới đều vắng = tắt; dòng sổ mặc-ký mang lược đồ sổ `so_do: 2`, sổ cũ không có trường mới vẫn đọc
được; không đổi khuôn hồ sơ đã có.

**Kho tiêu thụ làm gì khi nhận:** ghim kit ở thẻ `v3.1.0` (khuôn GUIDE §5.3), chép lại năm tệp của lớp chép CI, cài sáu gói
theo ĐÚNG THẺ `v3.1.0` rồi `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v3.1.0 --root <bản clone
kit đã git fetch --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI. Bật khoá nào là quyết của kho, không phải bước nâng cấp.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref v3.1.0` (KC1).
Đối chiếu tập hồ sơ của mốc sau bằng `_acceptance/release-2-39-0/cua-so.sh <mốc-trước> <slug…>`.

**onehub-inventory**: kho nhận của mốc. Mốc chỉ tính là «được kho nhận» khi có một commit ở nhánh chính kho ấy kéo kit ở
thẻ `v3.1.0`.

**Năm dòng số của luật (c)**: bốn vòng trong cửa sổ (giờ VN). Định nghĩa giữ như mốc 3.0.0: làm-xong = commit đầu đưa hợp
đồng sang `implemented` · ký = commit đầu đưa `status:` sang trạng thái đã ký · gộp = commit gộp sớm nhất trên lối cha-đầu
của nhánh chính có commit ký là tổ tiên. Dòng 2 đếm từ sổ quyết định, `opportunity.md` và commit cổng. Dòng 4–5 lấy từ
bảng vai trò của `usage-report.md`: vật = baseline + machine + judge · tìm-lỗi = review + refute · tổng hợp = triage +
capture + synthesize. Một hồ sơ T3 (trần 4), ba hồ sơ T2 (trần 3).

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `loi-gop-trong-cau-ky` (#15, T2) | 1 g 49 · 0 g 07 · 2 (lượt 1 BLOCKED: Node lệch ở tác tử chấm; lượt 2 PASS) | 3 / 0 (3): Đáng, Phạm vi, Bằng chứng | 1 | 106 100 · 43,0 / 41,1 / 15,8 | 5 · 65 = 70 |
| `tep-chung-khong-chan-gop` (#17, T3) | 4 g 02 · 0 g 14 · 2 lượt đánh số, 3 lượt chạy (lượt 1 REJECT: mục trong hợp đồng — VC8, thông điệp nhát tiêm, nhánh mặc định của lệnh đẩy; lượt 2 REJECT rồi cây đổi trong lượt — tác tử chấm sửa `tools/so-gioi-han.mjs`; chấm lại PASS) | 3 / 1 (4): Phạm vi, Kế hoạch, Bằng chứng; ngoài thiết kế: «Gộp #22» — nhánh chính đỏ sau khi gộp | 1 (cây đổi trong lượt) | 241 333 · 40,3 / 43,6 / 16,0 | 64 · 64 · 62 = 190 |
| `mac-ky-co-phu-quyet` (#19, T2) | 3 g 30 · 0 g 18 · 2 (lượt 1 REJECT: chỉ ca `tcg-ban-do`, đỏ sẵn trên nhánh chính từ #17 — mười eval xanh; lượt 2 PASS) | 2 / 0 (3): Phạm vi, Bằng chứng | 1 (nền đỏ) | 125 590 · 32,8 / 49,8 / 17,5 | 46 · 51 = 97 |
| `chuyen-gop` (#20, T2) | 5 g 12 · 0 g 11 · 2 (lượt 1 REJECT: răng đột biến DB-10 tiêm nhầm dòng sau khi gộp hàng 1 — mục trong hợp đồng; lượt 2 PASS) | 2 / 0 (3): Phạm vi, Bằng chứng | 0 | 123 335 · 28,9 / 53,6 / 17,4 | 55 · 44 = 99 |

- Lời giao mở vòng không đếm, như mốc 3.0.0: lời duyệt thí điểm 22/11 mở cả hai hàng; lời bảo của phiên điều phối không
  phải lượt gọi người. «0 ngoài thiết kế» nghĩa là «0 ghi được»: không đọc được phiên chat.
- Số lần gộp nhánh nền vào nhánh làm việc: `loi-gop-trong-cau-ky` 2 · `tep-chung-khong-chan-gop` 0 · `mac-ky-co-phu-quyet`
  2 · `chuyen-gop` 9 (nhánh xếp chồng lên nhánh hàng 1: mỗi lần hàng 1 đổi là một lần gộp).
- **Gộp bốn vòng:** 596 358 out-token S4, vật 36,9 / tìm-lỗi 46,5 / tổng hợp 16,6 %; 456 phút S4 qua 9 lượt chạy (8 lượt
  đánh số). Trung vị làm-xong → ký **3 g 46**; ký → gộp **0 g 12**. Gọi người: 10 trong thiết kế + 1 ngoài thiết kế ghi được
  = 11 cho 4 kết quả đã gộp. Hạ tầng đốt **3 / 9** lượt chạy. **Ký chưa gộp: 0.**

**Đọc số:**
- **Ký → gộp ngắn lại** (trung vị 0 g 28 ở cửa sổ 3.0 → 0 g 12): ba vòng gộp bằng lời gộp trong câu ký, không chờ người bấm.
- **Làm-xong → ký ngắn lại** (7 g 21 → 3 g 46), nhưng ba trong bốn vòng mất một lượt chấm: hai vì nền hay hạ tầng (Node lệch,
  nhánh chính đỏ), một vì cây đổi trong lượt.
- **Dòng 2 không vượt trần ở vòng nào.** Lượt ngoài thiết kế duy nhất ghi được («Gộp #22») là hệ quả của nhánh chính đỏ sau
  #17, không phải cổng của vòng.
- **Dòng 3: 3 / 9** (2 / 15 ở 3.0): cả ba là lỗi ngoài vật — một ca đỏ sẵn trên nền làm đỏ lượt chấm của hồ sơ khác là chỗ
  rò lặp lại, vì lượt chấm chạy suite trên nền chưa xanh.

**Điều kiện tin cậy:**
- **(i)** Đường phán quyết (tìm lỗi → phản bác trong hợp đồng → REJECT) không đổi thành phần — không vòng nào chạm nó.
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** ghi được.

**Dự báo năm dòng cho thay đổi của mốc này** (chép từ bảng dự báo của từng hồ sơ, cho kho bật): dòng 1 ↓ ký → gộp (lời gộp
trong câu ký, chuyến gộp, hai view rời git) · dòng 2 ↓ (mặc-ký bớt câu chỉ-người phải chờ; hết lượt gọi riêng cho lời gộp)
· dòng 3 ↓ (P179 thôi đốt lượt chấm) · dòng 4 ↓ (bớt lượt chấm lại và lượt chạy lại CI sau gộp ngược) · dòng 5 =.

**Dòng hiệu chuẩn:** `ĐẠT đã ký → prod đỏ: 0 / 0` — N = 0 nên dòng vô hiệu, cấm đọc thành «0 sự cố».

## 3.0.0 — 17/11/2026

Mốc «Chuyển nhà»: kit chuyển sang kho kế nhiệm `phanlemanh/delivery-loop`. Sáu plugin nay ở `plugins/<tên>/`, chợ đổi tên
`delivery-loop`, ba plugin và mười hai lệnh đổi tên, hai skill của plugin lõi đổi tên. Kho cũ `acceptance-gate-kit` đóng
băng ở `v2.39.0` và vẫn cài được theo thẻ. Cây của mốc = nhánh chính kho cũ `0fe48c14` + sáu commit dọn nhà do kịch bản
`migration/kich-ban/don-nha.mjs` sinh (mã cây `53031519`) + nhánh `chuyen-nha` (thư mục `migration/`, hồ sơ B1 và B2) +
phần riêng của mốc dưới đây; lịch sử kho cũ, các thẻ cũ và mọi commit chữ ký giữ nguyên mã. Chủ kho 11/11 chốt kho mới
mang trọn lịch sử; 17/11 «Mở B3», rồi duyệt thẻ Cổng Phạm vi của mốc theo khuyến nghị. Có **sáu hồ sơ được ký** — tập
đối chiếu bằng `_acceptance/release-2-39-0/cua-so.sh 0c4e503b …` (AC-3 của hồ sơ mốc): `goi-cheo-loi-dieu-phoi` (#503),
`phan-du-bo-cuc-moi` (#505), `phan-du-bo-cuc-moi-vong-ba` (#506), `phan-du-bo-cuc-moi-vong-bon` (#507) ở kho cũ;
`kich-ban-chuyen-nha` (B1), `bo-kiem-xanh-o-kho-moi` (B2) ở kho mới. Hai PR khác gộp vào nhánh chính kho cũ trong cửa sổ
không mang hồ sơ: #502 (ca MC-11 đọc tên kho từ thư mục), #504 (một tệp phát hiện). Cả sáu hồ sơ là vòng meta, chủ kho gọi
tên từng vòng (luật chiều rộng (b), ngoại lệ đã duyệt cho đợt chuyển nhà). Sáu gói cùng lên `3.0.0`, kể cả
`diagram-design` (trước giữ số riêng 2.7.1). Thẻ `v3.0.0` gắn vào commit gộp PR mốc ở kho mới.

**Vì sao 3.0.0** (major): kho đang dùng phải đổi mới chạy tiếp — tên chợ, ba tên plugin, mười hai tên lệnh và hai tên
skill đổi, **không có bí danh tên cũ**; lượt kiểm tự động của kho tiêu thụ kéo kit theo thẻ phải đổi kho nguồn và gốc
plugin lõi. Kế hoạch chuyển nhà gọi tên mốc 3.0 cho dãy việc này.

### Mốc «Chuyển nhà» (hồ sơ `release-3-0-0`)

Gốc: kế hoạch chuyển nhà, mục 12, hàng B3 (`migration/KE-HOACH.md`); đo 17/11 ở phiên B3 (`migration/vi-phan/README.md`).

- **Vật:** Phát hành kit 3.0.0 — mốc «Chuyển nhà»: kho delivery-loop thành nguồn, sáu plugin ở plugins/<tên>/ với tên mới, kho cũ đóng băng ở 2.39.0; kho chờ nhận onehub-quy-hang
- **Phán quyết không đổi trên hồ sơ thật:** bộ chặn gộp của kit `v2.39.0`, của nhánh chính kho cũ và của cây mốc chạy trên
  cây hồ sơ ở nhánh mặc định của hai kho tiêu thụ (`--recheck-all`, có `--base`), cộng `product-map --check`: **0 phán
  quyết lệch** ở cả hai kho (Quỹ hàng 172 hồ sơ có dòng OK, crm 366). Thước `migration/vi-phan/vi-phan.mjs` có bộ phá thử
  hai chiều `tu-kiem.mjs` (tắt một luật ở bản sao lõi mới → đỏ đúng dòng; đổi chú thích → im).
- **Ba glob chết của `_acceptance/config.yaml` kho kit:** `risk_tiers.t3_paths` từng trỏ thư mục móc và thư viện ở gốc kho,
  `t1_skip_globs` trỏ ca đo skill — sau dọn nhà không khớp tệp nào, nên PR chạm `lib/evidence-core.cjs` của lõi tụt T3
  xuống T2. Nay trỏ `plugins/acceptance-gate/…`. Đo bằng `_acceptance/release-3-0-0/hang-loi.sh` (T3 ở mốc, T2 ở cây trước
  khi sửa) và `migration/vi-phan/duong-chet.mjs` (0 đường chết).
- **GUIDE §5.3:** lượt kiểm tự động của kho tiêu thụ đặt `CLAUDE_PLUGIN_ROOT` vào `<bản kit>/plugins/acceptance-gate`, không
  vào gốc bản kit. Ngoài §5.3, GUIDE đổi một lệnh `<kit>/feature-loop/…` (`giu-tuoi.mjs`) và một đường `feature-loop/…`
  trong lời văn (`repin-lane.mjs`) sang `plugins/feature-loop/…`; QUICKSTART đổi một liên kết. Đo bằng `guide-ci.sh` của
  hồ sơ.
- **Dọn dấu vết đợt:** gỡ `.claude/rules/chuyen-nha.md`; `migration/` ở lại làm sử liệu và công cụ, ca RT13 thôi quét nó.
  `CLAUDE.md` đổi tiền tố đường ở đoạn «MỘT cây nguồn», không đổi luật.
- **Ba đường bố cục cũ lượt ghim lại B1, B2 bắt được (17/11):** `kiem-ban-cai.mjs` lấy gốc kho mặc định từ `git rev-parse
  --show-toplevel` thay vì thư mục cha của script (ở bố cục mới đó là thư mục plugin, `git archive` chỉ lấy cây con và
  nguồn cài thiếu `marketplace.json`); ca lượt mốc của nó đọc số ở `plugins/acceptance-gate/.claude-plugin/plugin.json`,
  về đường cũ khi gốc vòng còn bố cục cũ; ca P132 ghim dòng cài thủ công mới của README. `migration/kich-ban/tep-song.test.mjs`
  suy bố cục từ vật có mặt nên chạy được trên cả `chuyen-nha` lẫn cây 3.0.
- **Giới hạn đã khai:** ngưỡng thực tế của mốc — một vòng thật ở kho nhận gộp được trên 3.0, năm dòng số không xấu đi, chủ
  kho ghi trạng thái đã chạm bởi thực tế sau 14 ngày — là điều kiện đóng đợt, **chưa đo được** lúc cắt mốc; cách đo:
  `migration/cat-sang/nguong-thuc-te.mjs`.

### Kịch bản chuyển nhà (hồ sơ `kich-ban-chuyen-nha`, T3, vòng B1)

Gốc: acceptance-gate-kit/_acceptance/release-2-39-0 — hồ sơ mốc 2.39 tự ghi nó chặn đợt chuyển nhà và «vòng B1 của đợt
chỉ mở khi mốc 2.39 đã được một kho tiêu thụ cài».

- **Vật:** Một kịch bản lấy nhánh chính kho cũ và dựng nhánh cục bộ don-nha/3.0 bằng năm commit dọn nhà tất định — sản phẩm vào plugins/<tên>/, tên chợ, plugin, lệnh, skill theo bảng tên, con trỏ sang kho cũ bằng đường dẫn đầy đủ, khuôn Repo Standards — kèm ba thước của B1 và số đo lớp ca kiểm đỏ do đổi bố cục cho B2
- Chạy hai lần ra cùng một cây; mọi tệp sản phẩm có đúng một chỗ ở cây mới; phiên mở trên chợ mới nạp đủ 6 plugin, 33 lệnh
  và skill, 3 tác tử của kho cũ sau khi đổi qua bảng tên. Bước thứ sáu (bộ kiểm theo bố cục mới) do B2 thêm.
- **Giới hạn đã khai:** 4 giới hạn khai trước và 13 mục chọn ở Cổng Bằng chứng 14/11, ở Notes hợp đồng — đáng nhớ nhất:
  Ngoài-3 «Nếu một lượt chạy kiểm chết giữa chừng, báo cáo số ca đỏ thêm có thể ghi 0 và trông như sạch trong khi thực ra
  chưa đo được.»

### Bộ kiểm xanh ở kho mới (hồ sơ `bo-kiem-xanh-o-kho-moi`, T2, vòng B2)

Gốc: delivery-loop/_acceptance/kich-ban-chuyen-nha — hồ sơ B1 tự ghi việc này ở `## Out of scope` («Làm bộ kiểm xanh trên
cây mới, đổi đường dẫn trong bộ kiểm và trong `_acceptance/config.yaml` của cây mới — vòng B2»).

- **Vật:** Kịch bản chuyển nhà thêm bước đổi đường dẫn và tên trong bộ kiểm theo bố cục mới; bộ kiểm sáu bước xanh trên cây kịch bản dựng từ kit-cu/main mà không bớt ca nào của kho cũ (thước giữ đủ khoá ca hai chiều); báo cáo lớp đỏ có chiều đỏ khi lượt chạy chết ngầm; --nhanh chỉ nhận don-nha/<tên>; tệp trạng thái sống của đợt không làm hồ sơ hoá cũ
- Trên nguồn thật: sáu bước của việc `tests` thoát 0 ở cả hai cây, phán quyết «giữ đủ <n>/<n> khoá, bỏ 0» với n bằng số
  khoá đạt của cây cũ (AC-4 của hồ sơ); số đo của lượt ký nằm ở `migration/kich-ban/ket-qua/giu-khoa.md`.
- **Giới hạn đã khai:** 6 giới hạn khai trước và 8 mục chọn ở Cổng Bằng chứng 17/11, ở Notes hợp đồng — đáng nhớ nhất:
  Ngoài-1 «Nếu một bộ kiểm của kho cũ chết giữa chừng sau khi đã chạy được vài ca, báo cáo vẫn có thể ghi «không có ca đỏ
  thêm» dù một phần ca của bộ ấy chưa được so.»

### Lõi và feature-loop thôi bám bố cục cũ (hồ sơ `goi-cheo-loi-dieu-phoi`, T3, kho cũ)

Gốc: ~/dev/delivery-loop/_acceptance/kich-ban-chuyen-nha/ (vòng B1 của kho kế nhiệm, ký Cổng Bằng chứng `2ca6d76c`: sổ
kiểm kê trên cây dựng lại báo các đường treo).

- **Vật:** Lõi và feature-loop thôi bám bố cục và tên plugin cũ — chạy đúng ở cả bố cục hôm nay lẫn plugins/<tên>/ với tên mới
- **Giới hạn đã khai:** 12 mục chọn ở Cổng Bằng chứng 15/11, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-11 «Tên và địa chỉ chợ
  plugin còn được khai ở hai nơi trong kit; nếu sau này sửa một nơi mà quên nơi kia thì không có gì báo».

### Bộ kiểm thôi bám bố cục phẳng, vòng hai đến bốn (hồ sơ `phan-du-bo-cuc-moi` T3, `phan-du-bo-cuc-moi-vong-ba` T2, `phan-du-bo-cuc-moi-vong-bon` T2, kho cũ)

Gốc: kit/_acceptance/goi-cheo-loi-dieu-phoi/ — vòng liền trước, cùng lớp «chỉ gãy khi đổi nhà»; mỗi vòng sau nhận phần
«Out of scope» của vòng trước.

- **Vật:** Bộ kiểm và phần sản phẩm còn bám bố cục phẳng chạy xanh ở cả bố cục hôm nay lẫn plugins/<tên>/ với tên plugin
  mới · Phần bộ kiểm còn bám bố cục phẳng (K4-LT, K4-TB, K4-MP, K4-RG) chạy được ở cả bố cục hôm nay lẫn plugins/<tên>/,
  và nhánh chính hết đỏ ở bang-ten-lo-trinh · 57 khoá bộ kiểm còn thiếu ở cây đã dọn nhà (K4-MP 43 · K4-TB 6 · K4-DN 4 ·
  CT-10-do/KM-1 4) đạt ở cả bố cục hôm nay lẫn plugins/<tên>/
- Mọi đường trong bộ kiểm đi qua một bộ dịch đường đọc bố cục từ chính cây đang xét (`tests/bo-cuc.mjs`).
- **Giới hạn đã khai:** 11, 4 và 4 mục chọn ở ba Cổng Bằng chứng 16–17/11, ở Notes từng hợp đồng; Ngoài-11 của vòng hai
  thành hạt giống `docs/plans/2026-11-15-hat-giong-ung-vien-verifier-hook-ci.md`. Đáng nhớ nhất: Ngoài-7 của vòng hai «phép
  so ở bố cục cũ cho xanh 0/0 khi phía bản gốc không in ca nào».

**Ai bị ảnh hưởng:**

- **Mọi kho cài kit:** thêm chợ `phanlemanh/delivery-loop` thay cho `phanlemanh/acceptance-gate-kit`. Khoá bật plugin đổi
  `<plugin>@acceptance-gate-kit` → `<plugin>@delivery-loop`. **Không có bí danh tên cũ:** ai ở chợ cũ gõ tên cũ, ai sang chợ
  mới gõ tên mới. **Đừng bật cả hai chợ trong một kho** — ba plugin giữ tên sẽ trùng.
- **Ba plugin đổi tên:** `dieu-phoi` → `dispatch`, `road-map` → `roadmap`, `tri-thuc` → `knowledge`; `acceptance-gate`,
  `feature-loop`, `diagram-design` giữ tên.
- **Mười hai lệnh đổi tên:** `/dieu-phoi:mo-dot` → `/dispatch:open` · `dong-dot` → `close` · `tiep-tuc` → `resume` ·
  `ban-giao` → `handoff` · `xem` → `status`; `/road-map:xem` → `/roadmap:status` · `ghim` → `pin` · `bo-ghim` → `unpin` ·
  `tra-lai` → `undo` · `gui` → `suggest`; `/tri-thuc:ghi` → `/knowledge:ingest` · `kiem` → `health`.
- **Hai skill của plugin lõi đổi tên:** `cat-luot` → `scope-slice`, `gom-tin-hieu` → `signal-intake`. Tên tác tử chấm, chữ
  người đọc (thẻ, thông báo, tên các cổng), tên script nội bộ, khoá cấu hình và trạng thái hồ sơ không đổi.
- **Kho kéo kit theo thẻ trong lượt kiểm tự động** (GUIDE §5.3): gốc kho kit không còn là gốc plugin lõi — đặt
  `CLAUDE_PLUGIN_ROOT` vào `<bản kit>/plugins/acceptance-gate`; lệnh gọi `feature-loop/scripts/…` qua gốc lõi đổi sang
  `<bản kit>/plugins/feature-loop/scripts/…`.
- **Kho kit tự host:** PR chạm `plugins/acceptance-gate/hooks/` hay `plugins/acceptance-gate/lib/` là T3 như trước dọn nhà.
- **crm:** ở lại kit cũ (`v2.39.0` và trước) cho tới vòng chuyển của riêng nó; mốc này không đổi gì ở crm.

**Đường đọc-cũ:** không khoá cấu hình mới, không đổi khuôn hồ sơ; hồ sơ đã có ở kho tiêu thụ giữ nguyên — phán quyết của
bộ chặn gộp trên chúng không đổi (đo trên hai kho). 45 dòng sổ ở 32 hồ sơ đã khép của kho kit còn trỏ đường phẳng — để
nguyên, 0 hồ sơ đang mở dính.

**Kho tiêu thụ làm gì khi nhận:**

- **Lượt kiểm tự động:** đổi kho kéo kit sang `https://github.com/phanlemanh/delivery-loop`, ghim kit ở thẻ `v3.0.0` (khuôn GUIDE §5.3: `KIT_SHA` mang sha của thẻ, hoặc bước «Lấy kit» lấy
  `refs/tags/v3.0.0`), gốc plugin lõi sang `$RUNNER_TEMP/kit/plugins/acceptance-gate` — ba thứ ấy là toàn bộ khối mẫu
  §5.3. Khối mẫu không gọi feature-loop; kho nào tự gọi thêm `$CLAUDE_PLUGIN_ROOT/feature-loop/…` ở bố cục cũ thì đổi sang
  `$RUNNER_TEMP/kit/plugins/feature-loop/…` (bố cục mới, như lệnh `<kit>/plugins/feature-loop/scripts/giu-tuoi.mjs` của
  GUIDE). Hồ sơ nào có ca thử kéo kit theo thẻ thì ghim lại sau khi đổi.
- **`.claude/settings.json` của kho:** chợ `delivery-loop` và sáu khoá bật plugin tên mới; gỡ chợ cũ.
- **Máy dev:** thêm chợ mới, cài sáu gói theo ĐÚNG THẺ `v3.0.0`, rồi `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs
  --may --ref v3.0.0 --root <bản clone kit đã git fetch --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI.
- **Lệnh gõ tay** trong tài liệu hay cấu hình của kho mang tên lệnh cũ (`/dieu-phoi:mo-dot` …) đổi theo bảng trên.
- **Đường lùi:** đảo commit cài và bật lại chợ cũ — kho cũ vẫn cài được ở `v2.39.0`, kho tiêu thụ không mất hồ sơ nào.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref v3.0.0` (KC1).
Đối chiếu tập hồ sơ của mốc sau bằng `_acceptance/release-2-39-0/cua-so.sh <mốc-trước> <slug…>`.

**onehub-quy-hang**: kho nhận của mốc. Mốc chỉ tính là «được kho nhận» khi có một commit ở nhánh chính kho ấy kéo kit từ
kho `delivery-loop` ở thẻ `v3.0.0`.

**Năm dòng số của luật (c)**: sáu vòng trong cửa sổ (giờ VN). Định nghĩa giữ như mốc 2.39.0: làm-xong = commit đầu đưa hợp
đồng sang `implemented` · ký = commit đầu đưa `status:` sang trạng thái đã ký · gộp = commit gộp sớm nhất trên lối cha-đầu
của nhánh chính có commit ký là tổ tiên. Dòng 2 đếm từ sổ quyết định, `opportunity.md` và commit cổng, đối chiếu sổ của đợt
`migration/TRANG-THAI.md`. Dòng 4–5 lấy từ bảng vai trò của `usage-report.md`: vật = baseline + machine + judge · tìm-lỗi
= review + refute · tổng hợp = triage + capture + synthesize. Ba hồ sơ T3 (trần 4), ba hồ sơ T2 (trần 3). B1 và B2 ký rồi
gộp vào nhánh `chuyen-nha`; chúng vào nhánh chính kho mới cùng PR mốc, nên lúc soạn mục này chúng **chưa gộp nhánh chính**.

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `goi-cheo-loi-dieu-phoi` (#503, T3) | 8 g 29 · 0 g 11 · 3 (lượt 1 REJECT: bảy mục trong hợp đồng ở hai ca răng — chiều đỏ không đo điều nó nói; lượt 2 REJECT: chỉ ca P179, sổ giới hạn thiếu dòng; lượt 3 PASS) | 4 / 0 (4): Đáng, Phạm vi, Kế hoạch (Cổng 1.5 — chỉ sổ của đợt ghi), Bằng chứng | 0 | 281 613 · 33,9 / 52,2 / 13,9 | 65 · 68 · 59 = 191; ghim lại sau chữ ký 0 |
| `phan-du-bo-cuc-moi` (#505, T3) | 6 g 13 · 7 g 17 · 2 lượt đánh số, 3 lượt chạy (lượt 1 BLOCKED: ba lệnh thước quá trần chờ; chạy lại cùng lượt REJECT: chỉ do hồ sơ của chính lượt 1 — P179 và một khoá đếm báo cáo; lượt 2 PASS) | 4 / 0 (4): Đáng, Phạm vi, Kế hoạch, Bằng chứng | 1 + một làn ghim lại đỏ không do vật | 604 838 · 74,8 / 19,8 / 5,4 | 78 · 104 · 86 = 267; ghim lại sau chữ ký 205 (đỏ) + 204 (xanh) |
| `phan-du-bo-cuc-moi-vong-ba` (#506, T2) | 10 g 07 · 0 g 09 · 3 (lượt 1 REJECT: tám mục trong hợp đồng — lời hứa của eval không gắn vào vật; lượt 2 REJECT: bộ quét bắt khuôn chữ, không bắt lệnh; lượt 3 PASS) | 2 / 0 (3): Phạm vi, Bằng chứng | 0 | 501 376 · 55,4 / 36,7 / 8,0 | 62 · 61 · 60 = 182; ghim lại sau chữ ký 0 |
| `phan-du-bo-cuc-moi-vong-bon` (#507, T2) | 2 g 13 · 0 g 45 · 1 (lượt 1 PASS) | 2 / 0 (3): Phạm vi, Bằng chứng | 0 | 120 714 · 52,5 / 38,3 / 9,2 | 64; ghim lại sau chữ ký 0 |
| `kich-ban-chuyen-nha` (B1, T3) | 20 g 19 · chưa gộp nhánh chính (vào `chuyen-nha` sau 0 g 07) · 3 (lượt 1 BLOCKED: tác tử chấm chạy Node 26; lượt 2 REJECT: ba lệnh suite đỏ — MC-11 đỏ sẵn ở nền, P161, P179 — cùng một mục trong hợp đồng ở AC-7; lượt 3 chờ người: hội đồng đề xuất PASS, người chốt Đạt) | 4 / 2 (4): Đáng, Phạm vi, Kế hoạch, Bằng chứng; ngoài thiết kế: câu Node 24, chọn lối sau dừng-vá | 1 (sai bản Node ở tác tử chấm) | 313 262 · 33,0 / 49,6 / 17,5 | 7 · 58 · 58 = 123; ghim lại sau chữ ký 0 |
| `bo-kiem-xanh-o-kho-moi` (B2, T2) | 3 g 23 · chưa gộp nhánh chính (vào `chuyen-nha` sau 0 g 34) · 2 (lượt 1 PASS ở máy, Cổng Bằng chứng trả: một mục trong hợp đồng mức vừa ở AC-5; lượt 2 PASS) | 3 / 5 (3): Phạm vi, Bằng chứng hai lần; ngoài thiết kế: bốn lời cho lượt đo dài và «Chạy lại bước đỏ» — luật của đợt đòi lời chủ kho cho từng lượt đo dài | 0 | 175 710 · 38,6 / 48,6 / 12,8 | 60 · 58 = 118; ghim lại sau chữ ký 0 |

- Lời giao mở vòng không đếm, như mốc 2.39.0 (ba hồ sơ có `opportunity.md` ghi lời gọi tên vòng; tính thì thêm 3). Lời bảo
  gộp sau chữ ký cũng không đếm vào cột 2, nhưng North Star tính lượt gọi người sau chữ ký vào chính vòng: sổ của đợt ghi
  tám câu như thế trong cửa sổ — tính thì thêm 8. «0 ngoài thiết kế» nghĩa là «0 ghi được»: không đọc được phiên chat.
- Số lần gộp nhánh chính vào nhánh làm việc: 0 ở bốn hồ sơ kho cũ; B1 1 và B2 5 lần gộp `chuyen-nha` vào nhánh vòng.
- **Gộp sáu vòng:** 1 997 513 out-token S4, vật 53,0 / tìm-lỗi 36,9 / tổng hợp 10,0 %; 946 phút S4 qua 15 lượt chạy
  (14 lượt đánh số). Trung vị làm-xong → ký **7 g 21**; ký → gộp **0 g 28** (bốn vòng đã gộp nhánh chính). Gọi người: 19
  trong thiết kế + 7 ngoài thiết kế ghi được = 26 cho 6 kết quả đã ký, 4 kết quả đã gộp nhánh chính. Hạ tầng đốt **2 / 15**
  lượt chạy. **Ký chưa gộp: 2** (B1, B2) — theo luật (c) không vào mẫu số; chi phí của chúng (488 972 out-token, 241 phút
  qua 5 lượt chạy, 7 trong + 7 ngoài thiết kế) vẫn cộng vào tử số của cửa sổ.

**Đọc số:**
- **Ký → gộp ngắn lại** (trung vị 12 g 38 ở cửa sổ 2.39 → 0 g 28), nhưng trung vị che ca `phan-du-bo-cuc-moi`: 7 g 17 và
  409 phút máy ghim lại sau chữ ký, làn đầu đỏ 205 phút vì luật danh sách của thước vòng ấy — không do vật. Bộ đo ký→gộp của
  kit (`plugins/dispatch/scripts/do-gop.mjs`) trả rỗng cho đúng ca này vì nhánh có ba commit sau commit ký; 7 g 17 là đếm tay.
- **Làm-xong → ký dài ra** (2 g 46 → 7 g 21): ba vòng T3 và hai vòng ba lượt chấm. Hai lượt REJECT không do vật (P179 ở
  `goi-cheo-loi-dieu-phoi` lượt 2 và `phan-du-bo-cuc-moi` lượt chạy lại) — tính cả hai thì hạ tầng đốt là 4 / 15. Hạt giống
  P179 `docs/plans/2026-10-18-hat-giong-so-known-limits-thieu-hang-p179.md` vẫn chưa làm.
- **Dòng 2 vượt trần ở B1 (6 so 4) và B2 (8 so 3).** B2: năm lời ngoài thiết kế đều do luật của đợt đòi lời chủ kho cho từng
  lượt đo dài, không phải cổng của vòng. B1: câu Node 24 là lỗi hạ tầng của máy chấm.
- **Dòng 4: vật 53,0 %** (30,2 % ở 2.39), do riêng `phan-du-bo-cuc-moi` (74,8 %, mười eval dài tới 200 phút); bỏ hồ sơ ấy
  thì năm hồ sơ còn lại là vật 43,6 / tìm-lỗi 44,4 / tổng hợp 12,0 %.

**Điều kiện tin cậy:**
- **(i) KHÔNG giữ:** đường chấm đổi chỗ — `feature-loop/workflows/` và `feature-loop/agents/` dời vào `plugins/feature-loop/`.
  Dòng 4–5 chỉ đọc, không so với mốc trước.
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** ghi được.

**Dự báo năm dòng cho thay đổi của mốc này** (chuyển nhà): dòng 1 = (cùng cổng, cùng thước; ký→gộp ở kho mới cần kho mới
bật lượt kiểm tự động và khoá nhánh chính) · dòng 2 = (không thêm cổng) · dòng 3 ↑ rủi ro trong cửa sổ quan sát (đường cài
mới, kho tiêu thụ đổi gốc plugin) — đây là chỉ báo thẳng nhất của chỗ gãy do chuyển nhà · dòng 4 = · dòng 5 ↓ bản cài chỉ
còn sản phẩm (6 gói, 638 tệp so với 6 072 tệp ở 2.39).

**Dòng hiệu chuẩn:** `ĐẠT đã ký → prod đỏ: 0 / 0` — N = 0 nên dòng vô hiệu, cấm đọc thành «0 sự cố».

**Ngưỡng thực tế của mốc (điều kiện ĐÓNG ĐỢT, đến sau ngày cắt — CHƯA ĐẠT):** (1) một vòng thật ở Quỹ hàng mở sau commit
cài 3.0 gộp được trên kit 3.0 — chưa có commit cài; (2) năm dòng số không xấu đi so với nền — cửa sổ 2.39 ở Quỹ hàng RỖNG
(0 vòng gộp từ commit cài 2.39), nền đề xuất là cửa sổ 2.37→2.39 (15 vòng, ký→gộp trung vị 9 phút; ngưỡng ký→gộp = số lớn
hơn giữa 1,5 lần nền và 30 phút); (3) chủ kho ghi trạng thái đã chạm bởi thực tế sau cửa sổ quan sát 14 ngày tính từ commit
cài. Đo bằng `migration/cat-sang/nguong-thuc-te.mjs` (`ve-1` · `cua-so`).

## 2.39.0 — 12/11/2026

Mốc «Nhẹ đi»: ba việc chỉ bớt đi, cộng sáu hồ sơ được ký sau 2.38.1. Mốc này chặn đợt chuyển nhà sang kho kế nhiệm
`delivery-loop` — vòng B1 của đợt chỉ mở khi một kho tiêu thụ đã cài 2.39 (kế hoạch chuyển nhà, mục 12, dãy A). Chủ kho
11/11 chốt phạm vi ba việc; 12/11 «Nhận và mở 2.39 với phiên độc lập và trỏ trực tiếp vào repo Acceptance Gate Kit», nhận
kho chờ là `onehub-quy-hang`. Có **sáu hồ sơ được ký** — tập đối chiếu bằng `_acceptance/release-2-39-0/cua-so.sh` (AC-4
của hồ sơ mốc; tới 2.38.1 là `scripts/rel-cua-so.sh`): `do-tuong-phan-lab-oklab` (#489), `lenh-cho-khoa-nhay-duong-dan`
(#492), `doc-jsx-va-ban-do-hong` (#493), `t3-arm-chu-ky-khong-im` (#495), `tier-b-doc-khong-do-duoc` (#498),
`luot-kiem-nhe` (#499). Không PR nào khác gộp vào nhánh chính sau thẻ `v2.38.1`. Mốc đi **làn V**, không dựng răng mới.
Năm gói `acceptance-gate`, `feature-loop`, `dieu-phoi`, `road-map`, `tri-thuc` cùng lên `2.39.0` (`acceptance-gate`,
`feature-loop`, `dieu-phoi` đổi vật; `road-map`, `tri-thuc` chỉ đổi số); `diagram-design` giữ `2.7.1`. Thẻ `v2.39.0` gắn
vào commit gộp PR mốc.

**Vì sao 2.39.0** (minor): số chủ kho gọi tên cho mốc ở kế hoạch chuyển nhà. Cửa sổ cũng có bề mặt mới theo nếp
«minor cho bề mặt mới» (đoạn «Vì sao 2.37.0»): bộ quét thiết kế trong trình duyệt có kết quả thứ tư `KHONG-DO-DUOC`
(`do-tuong-phan-lab-oklab`). Đổi hành vi chạm kho đang dùng khai thẳng ở «Ai bị ảnh hưởng» dưới: trang thiếu tương phản ở
màu họ lab nay bị từ chối, PR đổi `t3_paths` trên máy thiếu `node` hay thiếu `lib/evidence-core.cjs` nay bị chặn, tệp bản
đồ khuôn hỏng làm dừng lượt chấm, và mô tả plugin thôi mang sử.

### Ba việc chỉ-bớt (hồ sơ `release-2-39-0`)

Gốc: bộ kiểm tệp khai plugin của `repo-setup` 0.5.0 chạy thử trên kit (đo 12/11 trên `909dffd8`).

- **Mô tả plugin còn hai câu.** Mô tả của `.claude-plugin/plugin.json` dài 84 582 ký tự, của
  `feature-loop/.claude-plugin/plugin.json` dài 34 579; trần là 1 024. Nay: một câu nói plugin làm gì, một mục `v2.39.0`
  (feature-loop kèm câu khai cặp `acceptance-gate >= 2.39.0`, ca P200 vẫn đòi hai thứ này). Sử từng bản trong mô tả chép
  NGUYÊN VĂN vào `docs/reference/su-mo-ta-plugin-toi-2-38-1.md`, mỗi mục phiên bản một đoạn — 39 mục của `acceptance-gate`
  và 34 của `feature-loop` không có mục nào ở tệp này (tệp này bắt đầu từ 2.13.0). Không chép vào đây vì ca PD7b quét mọi
  tệp `.md` ở gốc kho, và chữ cũ mang lệnh cài plugin đời cũ. Ba ca kiểm ghim chữ lịch sử của mô tả gỡ cùng lượt: vế mô tả
  của P88, vế ba của P133 (suite plugins, khai ở `tests/plugins/asserts-da-go.txt`) và PH8 (suite workflows).
- **Gỡ `lib/eval-yaml.js`.** Tệp là shim một dòng trỏ sang `lib/eval-yaml.cjs`, giữ cho bản feature-loop trước 07/09/2026
  còn đọc đường cũ; không mã nào trên cây gọi nó.
- **Dời `scripts/rel-cua-so.sh` vào hồ sơ mốc** thành `_acceptance/release-2-39-0/cua-so.sh` — công cụ của người cắt mốc
  kit, không phải lệnh của sản phẩm (nếp của `_acceptance/release-2-38-0/lop-chep-doi.sh`). Ba mươi khoá `rel*_cua_so` cũ
  trong `_acceptance/config.yaml` trỏ sang đường mới; khối `BO-DOC-KHAI-GACH` của hồ sơ `ra-co-ten-lam-va-trao` gỡ hai dòng
  đã chết (đường cũ, và mô tả plugin không còn chuỗi trạng thái ký).
- **`.gitignore` bỏ qua `.env`.**
- **Đo:** `_acceptance/release-2-39-0/ba-viec-tru.sh` đọc ba việc trên một thẻ bằng git — HEAD thoát 0, `v2.38.1` thoát 1 và
  nêu đủ ba việc; `_acceptance/release-2-39-0/su-mo-ta.mjs` ghép lại tệp sử và so với mô tả ở `v2.38.1`, bằng đúng cho cả
  hai plugin.
- **Không thuộc mốc:** hai lỗi bố cục khác khuôn ấy báo — sáu plugin lệch phiên bản, plugin lõi lấy cả kho làm nguồn — là
  việc của kịch bản chuyển nhà.

### Bộ dò tương phản đo thật màu họ lab và độ trong suốt (hồ sơ `do-tuong-phan-lab-oklab`, T3)

Gốc: Bộ dò `low-contrast` chỉ đọc `rgb()`, nên chữ Chrome báo dạng `lab()` hay `oklab()` bị bỏ qua và trang trả đạt, kể cả
với `--require-measured`. Vòng này đóng lỗ đó và sửa lỗi nhỏ ở bước chấm S4 khi chú thích bị tính là mã màu thô.

- **Vật:** Bộ dò tương phản đo thật màu lab, oklab, lch, oklch và độ trong suốt; màu không đọc được báo không đo được, không bao giờ đạt
- **Đọc họ lab ở hai tầng** (cổng `scripts/design-gate.mjs` chế độ dom và bộ quét `scripts/design-scan.js`): `lab`, `oklab`,
  `lch`, `oklch`, gồm cả cách viết phần trăm, `none` và số mũ (số mũ chỉ ở bộ quét vì jsdom bỏ chuỗi này). Chữ tương đương
  `#f5f5f5` trên nền trắng: cả hai tầng từ chối, phát hiện ghi `text #f5f5f5 on #ffffff`; bộ máy gốc trên cùng trang trả đạt.
  Mã hex phát hiện in ra đúng bằng điểm ảnh Chrome cho năm màu của bảng điểm ảnh.
- **Độ trong suốt khi đo:** độ tương phản tính trên màu đã hoà với nền, ở `lab`, `lch`, `oklab`, `oklch`, `rgba` —
  `oklab(0.97 0 0 / 0.2)` trên trắng ra `#fdfdfd`, `rgba(0, 0, 0, 0.2)` trên trắng ra `#cccccc`. Nền trong suốt hoà lên lớp dưới
  (chữ trắng trên nền `oklab` đen 50% đặt trên trang trắng: từ chối với nền đã hoà `#808080`; nền 80% đạt). Alpha 0 không bị hoà.
- **Gradient:** gradient `lab`, `oklab`, `oklch` được đọc; điểm dừng trong suốt được hoà với lớp dưới trước khi đo; gradient
  mang `color(...)` ra không đo được.
- **Không đọc được thì không đo được:** màu không đọc được (`color(display-p3 …)`, `color(srgb …)`) ở chữ, ở nền hay ở nền
  tổ tiên → phán quyết `KHONG-DO-DUOC`, `do_duoc: false`, phát hiện mang lý do `mau-khong-doc-duoc`, thoát 0 (cổng) và
  `exit_intent: 0` (quét), thoát 5 khi đòi đo đủ, không tính vào số lỗi chặn. Trang có thêm một chữ thiếu tương phản đo được thì
  từ chối, kể cả khi đòi đo đủ (thoát 2); nền đục che lớp không đọc được thì lớp ấy không làm trang thành không đo được.
  `color-mix(in srgb, …)` ra không đo được.
- **Vá trên văn bản, vendor giữ nguyên:** `lib/design-bundle.mjs` áp danh sách vá lên bản gốc cho cả `lib/design-detect.mjs`
  (jsdom) và `scripts/build-design-scan.mjs` (trình duyệt); `vendor/impeccable` giữ nguyên từng byte. Bản gốc mất một mốc vá
  thì lỗi có câu `anchor must occur once` chứ không chạy bản chưa vá; `scripts/design-scan.js` khớp đúng bản dựng từ nguồn.
- **Bước chấm S4 bỏ chú thích trước khi quét hex** (kho mức M1): `// issue #123` không bị báo; mã hex thô thật trong cùng tệp
  vẫn bị chặn đúng số dòng; `//` nằm trong chuỗi rồi hex cùng dòng vẫn bị chặn, hex trong chuỗi `"// #abc"` vẫn bị chặn,
  `/* #abc */` và chú thích JSX không bị báo.
- **Đo trên Chromium thật:** hai trang tái lập dựng từ CSS do Tailwind 4 sinh (`bg-white text-neutral-100`,
  `bg-background text-muted/20`) — cả hai từ chối với mã hex của màu chữ đã hoà, bộ máy gốc `c8fa5a65` trả đạt. Ca Chromium chạy
  ở lượt chấm, chưa vào CI của kit.
- **Hồ sơ viết sau code:** code có trước hồ sơ (PR 489, commit `b1576523` đỏ, `4444d38e` sửa); một tác tử sạch viết tiêu chí chỉ
  từ đề bài rồi đối chiếu với AC-1..AC-10, lưu ở `doi-chieu-de-bai.md` (Hỏi-3).
- **Giới hạn đã khai:** `color(srgb …)` và `color(display-p3 …)` chưa đo thật (Later, Hỏi-2). Thêm 8 mục chọn ở Cổng Bằng chứng
  10/11, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-8 «Chữ trên một nền nửa trong suốt đặt lên nền chuyển màu có thể bị báo đạt dù
  thực tế khó đọc.» và Ngoài-3 «Thẻ kính mờ đặt trên nền ảnh hoặc nền gradient có thể bị báo thiếu tương phản dù chữ vẫn đọc
  tốt. Trang bị chặn nhầm cho đến khi người làm trang xử lý tay.» Ngoài-6 (Tier B chưa có lối đọc `KHONG-DO-DUOC`) chọn «mở hợp
  đồng mới» — thành hồ sơ `tier-b-doc-khong-do-duoc` dưới.

### Lệnh chờ khoá chạy được trên thư mục đợt lạ (hồ sơ `lenh-cho-khoa-nhay-duong-dan`, T2)

Gốc: Ngoài-17, Ngoài-19 của Cổng Bằng chứng hồ sơ `t3-can-ho-so-arm` (10/11, chủ kho chọn «mở hợp đồng mới»); cùng lỗi
đã ghi Known limits ở Ngoài-2 của hồ sơ `sua-loi-dau-chu-dong-vao`.

- **Vật:** Lệnh chờ khoá của thợ thoát được khi thư mục đợt có dấu cách hay ký tự lạ — bọc nháy đường khoá, một bộ nháy dùng chung
- **Lệnh chờ** là dòng `until jq … chu.json …; do sleep 15; done` do `lenhChoKhoa` sinh, `xin` in ở dòng «chờ (chạy
  nền)». `lenhChoKhoa` bọc đối số đường khoá bằng `nhayDoiSo`; vị từ `.phien==` đi qua `JSON.stringify` rồi
  `nhayDoiSo`, tên dãy thường cho đúng chuỗi cũ (design doc).
- **Thư mục đợt lạ** (chứa ít nhất một ký tự ngoài `[A-Za-z0-9_./:@%+,-]`): với từng ký tự trong bảng chín phần tử (dấu
  cách, nháy đơn, nháy kép, `$(…)`, backtick, `;`, `&`, `*`, chữ tiếng Việt có dấu), chạy nguyên văn lệnh chờ với khoá
  đúng tên dãy thì thoát 0 và không lệnh nhúng nào trong tên thư mục được thi hành. Khoá vắng hoặc đứng tên dãy khác thì
  lệnh vẫn sống sau ít nhất 2 vòng kiểm. Tên dãy chứa nháy đơn, nháy kép hoặc gạch chéo ngược: thoát 0 khi khoá đúng dãy
  đó, còn chờ khi khoá của dãy khác.
- **Thư mục đợt chỉ gồm ký tự an toàn:** chuỗi lệnh giống từng byte dạng không nháy cũ (bảng mười hai phần tử).
- **Một bộ nháy:** `nhayDoiSo` có đúng một định nghĩa ở `dieu-phoi/scripts/nhay.mjs`; `nhay.mjs` chỉ import `./` hoặc
  `node:`; `lenhBoc` của `hook-chan-s4.mjs` cho kết quả giống từng byte bảng bốn đầu vào chụp trước khi dời. Gói được
  chép phẳng vào `<thư mục đợt>/loi/` (chép mọi `*.mjs`), nên bản lõi của đợt có `nhay.mjs` mà không phải khai đâu.
- **Không đổi:** không thêm trần thời gian cho lệnh chờ; máy thiếu `jq` vẫn chờ mãi; các dòng lệnh khác in đường đợt
  trần (`ghi_danh` của `tiep-tuc.mjs`, lời nhắc bàn giao của `hook-nhip.mjs`) để vòng riêng.
- **Giới hạn đã khai:** 3 mục chọn ở Cổng Bằng chứng 10/11, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-2 «Hai ca thử lỗi cú
  pháp có thể báo xanh dù lệnh chưa từng chạy khi môi trường hỏng.» và Ngoài-1 «Nếu bộ phát lịch thêm một tệp phụ, sáu ca
  thử sẽ đỏ dù lệnh chờ vẫn chạy đúng.»

### Bộ đọc thẻ của bước chấm khuôn và lưới bản đồ hỏng (hồ sơ `doc-jsx-va-ban-do-hong`, T2)

Gốc: Hai lỗi có sẵn của lưới khuôn, chủ kho chọn «mở hợp đồng mới» ở Cổng Bằng chứng 2026-11-10 (Ngoài-4, Ngoài-5 của hồ sơ
`t3-can-ho-so-arm`): màn viết đúng khuôn bị báo thiếu khe còn màn thiếu thật lọt qua, và tệp bản đồ hỏng làm nhóm biến mất
khỏi lưới mà không ai hay.

- **Vật:** Bước chấm khuôn đọc đúng thuộc tính thẻ có hàm mũi tên, và lượt chấm dừng khi tệp bản đồ khuôn hỏng làm mất nhóm
- **Bộ quét thẻ mở** (`scripts/ban-do-khuon.cjs`) đi từ ngay sau tên thẻ tới dấu `>` đóng thật, bỏ qua trọn tham số kiểu của
  thẻ, chuỗi, biểu thức trong ngoặc nhọn, chú thích giữa các thuộc tính; khe nằm trong chuỗi hay trong biểu thức con không được
  tính là khe của thẻ. Thẻ `<K onClose={() => dong()} title="x" />` ở nhóm đòi khe `title` và `children`: bộ máy gốc báo thiếu
  khe `title` và không báo thiếu `children`; bản mới báo thiếu `children` và không báo thiếu `title`.
- **Spread:** thẻ có spread cấp thẻ đứng sau hàm mũi tên vào nhóm «thẻ mang spread» và không báo lệch; thẻ chỉ có spread nằm
  trong giá trị `style={{...s}}` không vào nhóm đó và vẫn được chấm khe.
- **Thẻ dở:** thẻ mở không có dấu đóng trước hết tệp, hoặc ngoặc nhọn không có ngoặc khớp tới hết tệp → bước chấm thoát 0, tệp
  không có dòng thiếu khe, có dòng không đo được ghi «thẻ không đọc được», không được đếm theo khuôn.
- **Thẻ không có `>` trong giá trị:** đầu ra và mã thoát bằng hệt bộ máy gốc.
- **Lưới bản đồ hỏng** (`feature-loop/scripts/s4-args.mjs`): tệp bản đồ mắc lỗi mất nhóm (không có frontmatter, YAML không đọc
  được, frontmatter không phải mapping, thiếu khoá `nhan_dien`) → sinh tham số thoát 2, không sinh tệp, stderr gọi tên đúng tệp
  bản đồ và lý do — cả trên hồ sơ chạm vùng nhóm ấy mà thiếu eval khuôn lẫn trên hồ sơ không chạm vùng nào. Lỗi không làm mất
  nhóm (ngoại lệ trỏ tệp không có, màn mẫu không có, ngoại lệ thiếu lý do): thoát 0, có tệp, mỗi lỗi đúng một dòng stderr.
- **Không đổi:** CLI `--json` của bộ đọc bằng hệt bộ máy gốc (không thêm khoá); kho không khai bản đồ vẫn sinh tệp, không dòng
  báo.
- **Giới hạn đã khai:** 7 mục chọn ở Cổng Bằng chứng 10/11, ở Notes hợp đồng (6 mục ngoài hợp đồng và 1 điểm trong hợp đồng
  của lượt chấm 2) — đáng nhớ nhất: AC-2 «Năm nhánh bỏ qua của bộ đọc thẻ chưa có ca làm đỏ riêng, nên sửa nhầm chúng thì bộ
  kiểm vẫn xanh; hành vi hiện tại vẫn đúng.» và Ngoài-4 «Xoá bớt một dạng thẻ khỏi bảng thử thì bộ kiểm vẫn xanh, nên dạng đó
  có thể mất bảo vệ mà không ai hay.»

### Vế chữ ký của luật `t3_paths` không tắt im lặng (hồ sơ `t3-arm-chu-ky-khong-im`, T3)

Gốc: mục Ngoài-16 ở Cổng Bằng chứng của `t3-can-ho-so-arm`, chủ kho chọn mở hợp đồng mới ngày 10/11/2026. Đo trên kho
thử: có node, thiếu thư viện chữ ký, cổng không chạy `strict` thì hồ sơ T2 chưa ký ở cả bốn trạng thái đều ra `clean`.

- **Vật:** Vế chữ ký của luật code t3_paths không được tắt im lặng
- **Luật mới:** `recheck` mặc định (warn), PR đổi một tệp `t3_paths` kèm hồ sơ T2 ở một trong bốn trạng thái
  `machine-cleared` · `verified` · `implemented` · `signed-off`, máy có node mà vắng `lib/evidence-core.cjs` → thoát 1,
  dòng `VIOLATION [PR]` với cụm `no record in it is judged by the gate`, nêu tệp T3 và `feat: hạng T2 không kiểm được
  chữ ký người — thiếu lib/evidence-core.cjs (mang cổng vào repo phải copy CẢ lib/)`, không in `pre-merge-check: clean`.
  Máy không có node → lý do `feat: hạng T2 không kiểm được chữ ký người — thiếu node (cài node trên máy chạy cổng)`.
- **Hồ sơ có chữ ký thật cũng không được tính trên máy thiếu công cụ:** T2 có chữ ký thoát 0 `clean` trên máy đủ công
  cụ, thoát 1 với lý do trên khi máy vắng lib hoặc vắng node. Kho khai `signoff.required_for: [T1, T2, T3]`: hồ sơ T1 có
  chữ ký trên máy vắng lib thoát 1, nêu `feat: hạng T1 không kiểm được chữ ký người — thiếu lib/evidence-core.cjs`.
- **Không đổi** (bảng AC-4, đo trên bản trước vòng): T3 có chữ ký → `clean`; `--no-t1-escape` → `clean` kèm `T1-ESCAPE:
  NOT ENFORCED`; code ngoài `t3_paths` theo luật cũ. Máy đủ công cụ giữ lý do cũ `feat: hạng T2 chưa có chữ ký người`.
  `recheck: strict` vẫn chặn, nay kèm lý do mới (`evidence re-check KHÔNG CHẠY ĐƯỢC (exit 2)` ở máy thiếu lib,
  `(node vắng)` ở máy thiếu node).
- **Cách dựng:** một khối chỉ-thêm-dòng trong hàm `t3_co_ho_so_arm` của `scripts/pre-merge-check.sh`, không sửa dòng cũ,
  để giữ luật «chỉ được thêm» của hai tệp cưỡng chế. Đoạn về `t3_paths` trong `README.md` thêm câu về máy không đọc được
  chữ ký. Bộ ca: 46 ca cũ cộng 17 ca mới, `Results: 63 passed, 0 failed`; danh sách PR thật đã chốt của `t3-can-ho-so-arm`
  cho đúng kết quả đã chốt.
- **Giới hạn đã khai:** khai trước ở Notes: «hồ sơ T2 có chữ ký thật trên máy thiếu công cụ ở kho `recheck: warn` nay bị
  chặn, gỡ bằng cài node hoặc chép `lib/`.» Thêm 5 mục chọn ở Cổng Bằng chứng 11/11, ở Notes hợp đồng (Ngoài-4, Ngoài-5 là
  bản lặp của Ngoài-1, Ngoài-2 từ lượt chấm 1) — đáng nhớ nhất: Ngoài-1 «Một phép kiểm máy thiếu node chưa được so với máy
  đủ công cụ trên cùng kho thử, nên nếu cổng sai ở đúng ca này thì bộ thử có thể không bắt được.»

### Tier B có lối đọc cho kết quả không đo được (hồ sơ `tier-b-doc-khong-do-duoc`, T2)

Gốc: Mục Ngoài-6 của hồ sơ `do-tuong-phan-lab-oklab`, người ký chọn «mở hợp đồng mới» ở Cổng Bằng chứng 10/11/2026. Bộ quét
trong trình duyệt đã có kết quả thứ tư `KHONG-DO-DUOC` với mã 0, hoặc 5 khi đòi đo đủ, còn quy trình Tier B vẫn chỉ biết ba kết
quả và hai mã. Tác tử đọc theo tài liệu không có lối ghi đúng và có thể ghi thành đạt.

- **Vật:** Quy trình Tier B có lối đọc cho kết quả không đo được, kèm phép kiểm máy gắn bên viết với bên đọc
- **Bảng đọc thay văn xuôi ở bước 5:** khối giữa cặp marker `TIER-B-DOC-KET-QUA` trong
  `skills/acceptance/references/design-ui-check.md`, mỗi cặp (`verdict`, `exit_intent`) bộ quét trả về có đúng một hàng:
  PASS 0 → PASS 0 · REJECT 2 → REJECT 2 · BLOCKED 1 → BLOCKED, không ghi mã · `KHONG-DO-DUOC` 0 → BLOCKED, không ghi mã ·
  `KHONG-DO-DUOC` 5 → BLOCKED, mã 5.
- **Không đo được ghi `BLOCKED`, ở cả hai mã**, kèm lý do nêu số phát hiện và mã nguyên nhân; chỉ hàng bộ quét báo đạt mới ghi
  `PASS`; mã 0 không đứng cạnh kết quả khác `PASS`. Các câu đọc cũ chỉ biết ba kết quả không còn trong quy trình.
- **Công thức luôn đòi đo đủ:** cả hai lời gọi trong công thức Tier B truyền `requireMeasured: true`, nên trang chưa đo được trả
  mã 5, không trả mã 0.
- **Kênh của tác tử chấm:** hàng ghi BLOCKED đặt cờ không chạy được kèm lý do, và trường mã không được là 0 — chép mã khác 0 của
  bộ quét, mã 0 thì đặt 1. Lối ra của `KHONG-DO-DUOC` là sửa màu hoặc thu phạm vi có tên.
- **Phép kiểm máy** `tests/design-eval/tier-b-loi-doc.test.mjs`: bộ quét thật chạy trong jsdom trên ma trận 10 ô viết trước, tập
  cặp so hai chiều với bảng đọc; báo cáo dựng từ từng hàng đi qua bộ kiểm của cổng bằng chứng thật; mười bốn nhát phá đỏ với đúng
  thông điệp ghim. Ca nằm trong bộ `tests/design-eval/run-tests.sh` (job CI `design-eval`).
- **Không đổi:** mã của bộ quét, cổng bằng chứng, tầng `script` và luồng chấm S4.
- **Giới hạn đã khai:** 3 mục chọn ở Cổng Bằng chứng 11/11, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-2 «Một báo cáo tự xưng đạt
  vẫn có thể lọt cổng khi phần kiểm thiết kế ghi chưa đo được mà không kèm mã lỗi; chỉ ca đòi đo đủ mới bị chặn.»

### Lượt kiểm tự động của kho kit nhẹ đi (hồ sơ `luot-kiem-nhe`, T2, vòng meta)

Gốc: acceptance-gate-kit/_acceptance/ha-tang-khong-dot-luot — hồ sơ đã ký dựng cơ chế chia mảnh cho hai bộ chạy kiểm
(AC-1…3, AC-8) để lượt chấm chạy dưới trần công cụ; AC-3 của nó ghi rõ lượt kiểm tự động «vẫn chạy trọn suite». Từ 24/09
lượt chấm chạy mảnh, lượt kiểm tự động thì chưa.
Gốc: acceptance-gate-kit/_acceptance/nen-chay-bang-moi-truong-nguoi-goi — hồ sơ đã ký ghi một lần đường nền đỏ giả vì
tiến trình lấy Node 22 thay Node 24; cùng lớp lệch phiên bản Node mà vòng này muốn bộ chạy tự gọi tên.

- **Vật:** Lượt kiểm tự động của kho kit nhẹ đi mà vẫn tin được — bộ kiểm chạy theo mảnh song song trên PR, giữ một lượt chạy trọn trên nhánh chính; bộ chạy kiểm tự xưng và tự so phiên bản Node với lời khai của kho; bảng thời gian từng ca do máy sinh trong chính lượt chạy; ba ca chậm nhất chạy nhanh hơn mà giữ nguyên điều chúng khẳng định
- **Số nền** (`opportunity.md`, 11/11): lượt kiểm tự động trung vị 58 phút; ba ca P161, LM13, LM20 chiếm 20–24 phút mỗi
  lượt; lượt kiểm tự động chạy Node 22, máy làm việc chạy Node 24.
- **Trên PR:** việc mảnh chạy `scripts --manh bash`, `scripts --manh mjs:i/n`, `plugins --manh vung:k`, bộ móc, bộ
  workflows, bộ điều phối và bước bản đồ (gate.yml hôm nay: `mjs:1/7`…`mjs:7/7`, `vung:1`…`vung:3`); danh sách tệp mjs của
  các mảnh rời nhau từng đôi, hợp bằng đúng tập của lượt trọn. Việc `tests` là việc gom: cần việc mảnh, chạy kể cả khi
  mảnh đỏ (`if: always()`), đỏ khi kết quả việc mảnh khác `success`; việc `gate` giữ tên.
- **Trên nhánh chính:** việc `tests` chạy trọn năm bộ (script, móc, plugin, workflows, điều phối) và bước bản đồ, không
  lệnh nào mang `--manh` hay đặt `SCRIPTS_SHARD` / `PLUGINS_SHARD`.
- **Node:** kho khai Node ở một chỗ, `.nvmrc` ở gốc kho (= `24`); mọi bước `actions/setup-node` đọc `node-version-file:
  .nvmrc`. Bộ chạy khớp in đúng một dòng `node: v<đang chạy> · kho khai <lời khai> (.nvmrc) · khớp`; lệch thoát 3 với
  `node lệch: đang chạy v<…>, kho khai <…> (.nvmrc)`; vắng `.nvmrc` thoát 3 «kho chưa khai phiên bản Node»; lời khai
  không đọc được thoát 3 «không đọc được lời khai». So theo độ chính xác người khai. Bốn bộ chạy bash kiểm trước dòng ca
  đầu; ba việc `design-floor`, `design-eval`, `gate` kiểm bằng hành động dùng chung `.github/actions/node-tu-xung` (chạy
  đúng `bash tests/bo-chay.sh node`).
- **Bảng thời gian từng ca:** mỗi lượt ghi `.acceptance-runs/thoi-gian-ca/<bộ>-<mảnh>.tsv`, số hàng bằng số dòng kết quả
  ca, danh sách chậm nhất in cuối lượt. Trên lượt kiểm tự động (`GITHUB_ACTIONS=true`), tệp tóm tắt nhận bảng tối đa 15
  hàng chậm nhất có tên bộ và mảnh, nhật ký có nhóm thu gọn chứa trọn bảng.
- **Ba ca chậm:** P161, LM13, LM20 cho dòng kết quả bằng bản cũ trên cùng cây. Sửa ở S3: quét kho chạy một tiến trình
  cho cả lô, dựng thẻ chạy song song có nhớ, và P161 tự kiểm khoá nhớ.
- **Giới hạn đã khai:** 4 mục chọn ở Cổng Bằng chứng 11/11, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-3 «ca đo thời gian
  chạy bộ móc thật và một vùng bộ plugin thật ngay trong cây đang chấm, nên có thể chồng lên lệnh bộ kiểm cùng lúc và
  làm lượt chấm đỏ oan.» Ngoài-1, Ngoài-2 (mảnh PR của bộ workflows và bộ điều phối thiếu zsh) chủ kho chọn mở hợp đồng
  mới — ghi hạt giống `docs/plans/2026-11-11-hat-giong-manh-pr-thieu-zsh.md`, không tạo ô.

**Ai bị ảnh hưởng:**

- **Kho chạy cổng thiết kế chế độ dom hoặc Tier B bộ quét** (`do-tuong-phan-lab-oklab`):
  - Chữ hay nền họ lab (`lab`, `oklab`, `lch`, `oklch`) thiếu tương phản, trước trả đạt, nay bị từ chối.
  - Chữ hay nền trong suốt, kể cả `rgba` cũ, nay đo trên màu đã hoà, nên một số trang từng đạt có thể bị từ chối.
  - Màu không đọc được (`color(display-p3 …)`, `color(srgb …)`, `color-mix(in srgb …)`) nay ra `KHONG-DO-DUOC` — thoát 0,
    thoát 5 dưới `--require-measured` / `requireMeasured: true`.
  - Ngoài-2 và Ngoài-3 là hai dạng từ chối nhầm đã khai (lớp phủ gradient trong suốt, thẻ kính mờ trên nền ảnh hay gradient).
- **Kho chạy Tier B ở S4** (`tier-b-doc-khong-do-duoc`): trang có màu bộ dò chưa đọc được giữ Tier B ở BLOCKED cho tới khi
  sửa màu hoặc thu phạm vi; trước mốc này trang ấy trả đạt.
- **Kho design-floor mức M1** (`do-tuong-phan-lab-oklab`): chú thích như `// issue #123` trong tệp giao diện thôi bị bước
  chấm S4 tính là hex thô.
- **Kho khai `design/patterns/`** (`doc-jsx-va-ban-do-hong`): thẻ có hàm mũi tên đứng trước khe thôi bị báo oan thiếu khe;
  thẻ tự đóng có hàm mũi tên ở nhóm đòi `children` nay bị báo thiếu `children`; thẻ dở ra dòng «thẻ không đọc được»; tệp
  bản đồ mất nhóm làm `s4-args` dừng lượt chấm, kể cả hồ sơ không chạm vùng nào. Kho không có `design/patterns/`: không đổi.
- **Kho có PR đổi `t3_paths` mà máy hay CI chạy cổng thiếu `node` hoặc thiếu `lib/evidence-core.cjs`**
  (`t3-arm-chu-ky-khong-im`): hồ sơ dưới T3 (T2, và T1 khi kho khai T1 trong `signoff.required_for`) không còn được tính —
  kể cả khi có chữ ký thật. Trước đây ở kho `recheck: warn` loại PR này qua; kho `strict` đã bị chặn từ trước. Máy đủ node
  và đủ `lib/`: không đổi gì.
- **Kho chạy đợt bằng gói `dieu-phoi`** (`lenh-cho-khoa-nhay-duong-dan`): thư mục đợt có ký tự lạ thì dòng «chờ (chạy nền)»
  nay mang đường khoá bọc nháy đơn và thoát được; thư mục đợt chỉ gồm ký tự an toàn thì dòng in ra giống từng byte bản cũ.
- **`luot-kiem-nhe` không chạm thứ kho tiêu thụ nhận:** mọi tệp vật nằm ở `.github/`, `.nvmrc` và `tests/` của kho kit.
- **Mọi kho:** mô tả hai plugin trong danh sách plugin nay chỉ còn hai câu; sử ở tệp này và ở
  `docs/reference/su-mo-ta-plugin-toi-2-38-1.md`. `lib/eval-yaml.js` không còn: chỉ bản feature-loop trước 07/09/2026 gọi
  nó, và feature-loop phải cài cùng số với acceptance-gate. Kho đã chép lớp CI có `lib/eval-yaml.cjs` của riêng mình nên
  không đổi. `scripts/rel-cua-so.sh` không còn: không kho tiêu thụ nào gọi nó.

**Đường đọc-cũ:** không khoá cấu hình mới, không đổi khuôn hồ sơ; hồ sơ đã có giữ nguyên.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI: chép lại đúng một tệp** `scripts/pre-merge-check.sh` — 35 tệp còn lại giữ nguyên như `v2.38.1`. Kho chép
  lớp này vào CI mà không chép lại thì vế chữ ký mới của luật `t3_paths` không chạy ở CI.
- **Máy dev: cài các gói theo ĐÚNG THẺ `v2.39.0` ở MỌI phạm vi** — kể cả `dieu-phoi` (gói này đổi vật ở mốc này),
  `tri-thuc` nếu dùng — rồi kiểm `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v2.39.0 --root <bản
  clone kit đã git fetch --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI.
- **Lệnh trỏ bộ đệm có số** (`…/acceptance-gate/2.38.1/scripts/…`) trong `_acceptance/config.yaml` phải đổi số — hay tốt
  hơn, đổi sang đường không số (GUIDE §5.3).
- **Máy chạy cổng ở CI:** có `node` và chép CẢ `lib/` cạnh cổng, nếu không PR đổi `t3_paths` có hồ sơ dưới T3 sẽ bị chặn.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node scripts/kiem-ban-cai.mjs --ref v2.39.0` (KC1). Đối chiếu tập hồ sơ của
mốc sau bằng `_acceptance/release-2-39-0/cua-so.sh <mốc-trước> <slug…>`.

**onehub-quy-hang**: kho nhận của mốc. Mốc chỉ tính là «được kho nhận» khi có một commit ở kho ấy cài đúng thẻ `v2.39.0`.

**Năm dòng số của luật (c)**: sáu vòng gộp trong cửa sổ (giờ VN). Định nghĩa giữ như mốc 2.38.0: làm-xong = commit đưa
hợp đồng sang `implemented` · ký = commit đầu đưa `status:` sang `signed-off` · gộp = commit gộp trên lối cha-đầu của nhánh
chính có commit ký là tổ tiên. Dòng 2 đếm từ sổ quyết định, phần `decided_by`/`decided_at` của `opportunity.md` và các
commit cổng. Dòng 4–5 lấy từ bảng vai trò của `usage-report.md` (cả sáu hồ sơ commit tệp này): vật = baseline + machine +
judge · tìm-lỗi = review + refute · tổng hợp = triage + capture + synthesize. Phút ghim lại lấy `wall_s` của các dòng
`repin`/`repin-do` trong `run-log.jsonl`. Bốn hồ sơ T2 (trần 3), hai hồ sơ T3 (trần 4).

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `do-tuong-phan-lab-oklab` (#489, T3) | 2 g 17 · 12 g 29 · 2 (lượt 1 REJECT: mọi eval máy xanh, nhưng rà soát có 6 lỗi trong hợp đồng — AC-5, AC-6, AC-9, AC-10; máy sửa vật ở `caac4053`; lượt 2 PASS) | 3 / 0 (4): Phạm vi (Hỏi-1, Hỏi-2, Hỏi-3), Kế hoạch (Cổng 1.5), Bằng chứng; không có `opportunity.md` nên không có Cổng Đáng; không thấy lượt ngoài thiết kế ghi trong hồ sơ | **0** | 215 241 · 24,0 / 63,5 / 12,5 | 62 · 58 = 120; làn trước chữ ký 0; ghim lại sau chữ ký 65 (đỏ: suite `mjs:1/3`) · 65 · 60 = 190 |
| `lenh-cho-khoa-nhay-duong-dan` (#492, T2) | 2 g 15 · 12 g 47 · 1 (lượt 1 PASS) | 1 / 0 (3): Bằng chứng; Phạm vi đi làn V (cửa veto mở 10/11) | 0 | 81 173 · 31,4 / 56,4 / 12,2 | 63; làn trước chữ ký 0; ghim lại sau chữ ký 68 (đỏ: ca DV5u của nhánh chính `9aa91d49`, sửa ở bản 2.38.1) + 52 = 120 |
| `doc-jsx-va-ban-do-hong` (#493, T2) | 2 g 55 · 17 g 36 · 2 (lượt 1 REJECT: tám eval xanh, ba lệnh suite đỏ — hai vì bản đồ sản phẩm lệch, một ca ở `mjs:1/3` — cùng sáu mục trong hợp đồng ở ca đo AC-2, AC-4, AC-7; máy siết ca đo, vẽ lại bản đồ, mã sản phẩm không đổi; lượt 2 PASS) | 1 / 0 (3): Bằng chứng; Phạm vi đi làn V (`veto_state: mo`); Đáng là lựa chọn «mở hợp đồng mới» ở Cổng Bằng chứng của `t3-can-ho-so-arm`, đã đếm ở mốc 2.38.1 | **0** (xem «Chỗ không chắc» 3) | 209 807 · 23,6 / 64,9 / 11,5 | 57 · 66 = 123; làn trước chữ ký 0; ghim lại sau chữ ký: bị ngắt (14, `tong_ket.phut`, không có `wall_s`) · 57 (đỏ: P179) · 106 (đỏ: XD-5 hết 30 giây mỗi lần sinh tiến trình khi máy tải nặng) · 59 = 222 có `wall_s` |
| `t3-arm-chu-ky-khong-im` (#495, T3) | 12 g 42 · 8 g 53 · 3 (lượt 1 REJECT: ba phát hiện trong hợp đồng ở AC-6 — lệnh chấm E6 luôn thoát 0 vì thiếu pipefail — kèm hai lệnh suite đỏ, P161 vì câu trích mang dấu in đậm trong sổ và RT13 vì tệp ca chứa chữ `signed-off`; máy sửa lệnh chấm, tệp ca, câu trích; lượt 2 BLOCKED: lệnh suite `mjs:3/3` chạy quá 72 phút; lượt 3 PASS) | 3 / 0 (4): Phạm vi (Hỏi-1, Hỏi-2), Kế hoạch (Cổng 1.5), Bằng chứng | **1** (lượt 2: suite quá trần) | 253 227 · 32,1 / 57,5 / 10,5 | 60 · 110 · 63 = 233; làn trước chữ ký 0; ghim lại sau chữ ký 17 (bị ngắt, SIGTERM khi app khởi động lại) + 67 (đỏ: P179, sổ 1275 < corpus 1280 vì chữ ký chưa thêm 5 hàng sổ known-limits) + 66 = 149 |
| `tier-b-doc-khong-do-duoc` (#498, T2) | 16 g 37 · 1 g 09 · 1 (lượt 1 PASS; E4 judgment do hội đồng đề xuất PASS, người quyết ở Cổng Bằng chứng) | 1 / 0 (3): Bằng chứng; Phạm vi đi làn V (`veto_state: mo`); Đáng là lựa chọn «mở hợp đồng mới» (Ngoài-6) ở Cổng Bằng chứng của `do-tuong-phan-lab-oklab`, đã nằm trong lượt ấy | **0** | 65 086 · 43,4 / 40,9 / 15,6 | 61; làn trước chữ ký 0; ghim lại sau chữ ký 0 |
| `luot-kiem-nhe` (#499, T2, vòng meta) | 2 g 37 · 13 g 34 · 1 (lượt 1 PASS) | 3 / 0 (3): Đáng, Phạm vi (Hỏi d-4 · d-5 · d-6), Bằng chứng | 0 | 121 076 · 40,6 / 50,8 / 8,6 | 48; làn trước chữ ký 0; ghim lại sau chữ ký 231 (một làn, 14 lệnh xanh, chung với hồ sơ `ra-co-ten-lam-va-trao`) |

- Lời giao mở vòng không đếm. `luot-kiem-nhe` là vòng meta duy nhất của cửa sổ, chủ kho gọi tên (luật chiều rộng (b)): lời
  giao 11/11 không đếm, như mốc 2.38.0; tính thì thêm 1. «0 ngoài thiết kế» nghĩa là không hồ sơ nào ghi lượt ngoài thiết
  kế — không đọc được phiên chat, nên đó là «0 ghi được».
- Cổng 1.5 của hai hồ sơ T3 đếm một lượt mỗi hồ sơ theo thiết kế T3; hồ sơ chỉ có commit cổng làm căn cứ, không có dòng
  duyệt riêng.
- **Gộp sáu vòng:** 945 610 out-token S4, vật 30,2 / tìm-lỗi 58,4 / tổng hợp 11,4 %; 648 phút S4 qua 10 lượt. Trung vị
  làm-xong → ký **2 g 46**, ký → gộp **12 g 38**. Gọi người: 12 trong thiết kế + 0 ngoài thiết kế ghi được = 12 cho 6 kết
  quả gộp (2,0 mỗi kết quả). Ký chưa gộp: **0**.

**Đọc số:**
- **Ký → gộp dài hơn làm-xong → ký ở bốn trên sáu vòng** (trung vị 12 g 38 so với 2 g 46). Năm vòng gộp nhánh chính vào
  nhánh làm việc sau chữ ký rồi ghim lại: khoảng 925 phút qua mười ba làn, bảy làn không xanh và không làn nào do vật — ca
  DV5u của nhánh chính hai lần, P179 hai lần, XD-5 hết trần khi máy tải nặng, hai lần ngắt khi app khởi động lại. Hạt giống P179 `docs/plans/2026-10-18-hat-giong-so-known-limits-thieu-hang-p179.md` vẫn chưa làm.
- **Hạ tầng đốt 1 / 10 lượt**: lượt 2 của `t3-arm-chu-ky-khong-im`, suite `mjs:3/3` quá 72 phút.
- **Dòng 4: tìm-lỗi 58,4 %** (66,7 % ở 2.38.1, 41,9 % ở 2.38.0). Ở ba vòng hai-ba lượt, lượt 1 có mục trong hợp đồng làm
  đổi vật hay thước: `do-tuong-phan-lab-oklab` sửa sáu lỗi, `doc-jsx-va-ban-do-hong` siết ca đo, `t3-arm-chu-ky-khong-im`
  sửa lệnh chấm E6 không đỏ được.

**Điều kiện tin cậy:**
- **(i)** `git diff --stat v2.38.1 HEAD -- feature-loop/workflows/ feature-loop/agents/` RỖNG: đường finder → refute →
  REJECT không đổi thành phần.
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0**.

**Dự báo năm dòng cho thay đổi của mốc này** (ba việc chỉ-bớt):
- 1 = · 2 = · 3 = : không đổi bộ phận nào của vòng, của cổng hay của lượt chấm.
- 4 = : mô tả plugin không vào lượt chấm.
- 5 = : gỡ ba ca kiểm nhỏ trong hai bộ, không đổi đường găng.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `node scripts/hieu-chuan-moc.mjs --root .`
(12/11). **N không tăng so với mốc 2.38.1 (vẫn 1), nên dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.38.1 — 10/11/2026

Bản vá của 2.38.0: cổng trước gộp thôi cho code trọng yếu đi qua khi PR kèm một hồ sơ mà không luật nào chấm. Lộ ra khi
kiểm cài kit ở `onehub-inventory` (2.38.0), ma trận 15 ca, 13 ca đúng. Chủ kho 10/11 «Gộp và phát hành», chỉ áp cho bản
vá này. Có **một hồ sơ được ký** — tập đối chiếu bằng `scripts/rel-cua-so.sh` (AC-4 của hồ sơ mốc):
`t3-can-ho-so-arm` (#491). Không PR nào khác gộp vào nhánh chính sau thẻ `v2.38.0`; ba việc tách riêng từ Cổng Bằng chứng
của hồ sơ và PR #489 không vào mốc. Kho chờ nhận: `onehub-inventory`. Mốc đi **làn V**, không dựng răng mới. Năm gói
`acceptance-gate`, `feature-loop`, `dieu-phoi`, `road-map`, `tri-thuc` cùng lên `2.38.1` (`acceptance-gate` đổi vật;
`feature-loop`, `dieu-phoi`, `road-map`, `tri-thuc` chỉ đổi số); `diagram-design` giữ `2.7.1`. Thẻ `v2.38.1` gắn vào
commit gộp PR mốc.

**Một sửa kèm trong PR mốc:** gộp #491 làm nhánh chính đỏ ở ca DV5u, vì bản vá thêm hai dòng trùng một mục miễn trừ cũ của
phép đo «cổng chỉ được thêm». PR mốc gỡ mục miễn trừ ấy, nên phép đo chặt hơn chứ không nới; không dòng cổng nào đổi.

**Vì sao 2.38.1** (patch): theo nếp «minor cho bề mặt mới», bản này không có cờ, khoá cấu hình hay lệnh mới nên không
nâng minor. Một đổi hành vi chạm kho đang dùng, khai thẳng ở «Ai bị ảnh hưởng» dưới: PR đổi tệp `t3_paths` mà không hồ
sơ nào được cổng chấm nay bị chặn.

### Code `t3_paths` phải có hồ sơ thật sự bị cổng chấm (hồ sơ `t3-can-ho-so-arm`, T3)

Gốc: kiểm cài kit ở `onehub-inventory` (2.38.0), ma trận 15 ca merge-gate, có hai ca để code trọng yếu lọt — PR đổi tệp
`t3_paths` kèm `contract.md` không frontmatter, hoặc `contract.md` khai `risk_tier: T1` + `status: verified`. Cả hai ra
`pre-merge-check: clean`.

- **Vật:** Code t3_paths phải có hồ sơ thật sự bị cổng chấm
- **Luật mới:** PR đổi tệp `t3_paths` và có đổi dưới `_acceptance/` phải có ít nhất một hồ sơ trong PR thật sự được cổng
  chấm. Không có thì thoát 1, dòng `VIOLATION [PR]` chứa `no record in it is judged by the gate`, nêu tệp T3 và lý do
  từng hồ sơ không được tính.
- **Hồ sơ không được tính:** không có `contract.md` · thiếu `status` hoặc `risk_tier` · hạng ngoài `signoff.required_for`
  · chỉ đổi `opportunity.md` hoặc `decisions.jsonl` · hạng dưới T3 không có chữ ký người (máy-thông, làn V) · hồ sơ đã
  cho nghỉ hoặc đã chấm bởi thực tế. PR chỉ đổi tệp ngoài thư mục hồ sơ dưới `_acceptance/` cũng bị chặn.
- **Được tính:** T3 PASS có chữ ký, T2 PASS có chữ ký. Hồ sơ `draft` hay `approved` đúng hạng vẫn tính là có hồ sơ, và
  vòng chấm chặn nó bằng thông điệp riêng `status chưa arm cổng`.
- **Không đổi:** code ngoài `t3_paths` theo luật cũ, vì hồ sơ tự khai T1 và hồ sơ hạt giống đang được dùng thật ở đó. Cờ
  `--no-t1-escape` tắt luật có khai báo như trước. PR đổi `t3_paths` không có gì dưới `_acceptance/` vẫn nhận thông điệp cũ.
- **Miễn:** PR mà đỉnh nhánh đích chưa có `_acceptance/config.yaml` (lần cài kit). Điều kiện đọc đỉnh nhánh đích, không
  đọc merge-base, nên nhánh cắt trước lần cài rồi tự thêm config không được miễn.
- **Đo trên kho thật:** bản 2.38.0 và bản vá chạy trên 48 PR lịch sử của 10 kho, kết quả mong đợi chốt trước trong
  `rang/ds-pr.json`: code thường 27 · dưới T3 có chữ ký 12 · cài kit 2 không chặn thêm; 7 PR đổi code T3 mà không hồ sơ
  nào được chấm bị chặn thêm (`onehub-quy-hang` 3 · `artifact-platform` 2 · `crm` 1 · `floorplanstudio` 1).
- **Giới hạn đã khai:** luật không buộc hồ sơ với từng tệp T3, nên một hồ sơ T3 PASS của việc khác đi cùng PR vẫn thoả
  luật; PR cài kit được miễn trọn. Thêm 22 mục chọn ở Cổng Bằng chứng 10/11, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-7
  «Trên máy thiếu công cụ cần thiết, hồ sơ chưa có chữ ký người vẫn được cho qua mà không có dòng nào báo là đã bỏ kiểm.»

**Ai bị ảnh hưởng:**

- **Kho có PR đổi `t3_paths`:** sau khi nhận, PR đó phải có một hồ sơ được cổng chấm. Hồ sơ T1 tự khai, hồ sơ thiếu trường
  hay hồ sơ T2 chưa có chữ ký người không còn đủ cho loại code này. Mỗi kho khai `t3_paths` riêng nên số PR bị chặn tuỳ
  kho; số đo ở trên là trên lịch sử, không phải dự báo.
- **Kho chỉ đổi code ngoài `t3_paths`:** không đổi gì.

**Đường đọc-cũ:** không khoá cấu hình mới, không đổi khuôn hồ sơ; hồ sơ đã có giữ nguyên.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI: chép lại đúng một tệp** `scripts/pre-merge-check.sh` — 35 tệp còn lại giữ nguyên như `v2.38.0`. Kho chép
  lớp này vào CI mà không chép lại thì luật mới không chạy ở CI.
- **Máy dev: cài các gói theo ĐÚNG THẺ `v2.38.1` ở MỌI phạm vi** — kể cả `dieu-phoi`, `tri-thuc` nếu dùng — rồi kiểm
  `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v2.38.1 --root <bản clone kit đã git fetch
  --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI.
- **Lệnh trỏ bộ đệm có số** (`…/acceptance-gate/2.38.0/scripts/…`) trong `_acceptance/config.yaml` phải đổi số — hay
  tốt hơn, đổi sang đường không số (GUIDE §5.3).

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node scripts/kiem-ban-cai.mjs --ref v2.38.1` (KC1).

**onehub-inventory**: kho nơi lỗ hổng lộ ra — sau khi nhận, hai ca của ma trận merge-gate chuyển từ lọt sang bị chặn.

**Năm dòng số của luật (c)**: một vòng gộp trong cửa sổ (giờ VN). Định nghĩa giữ như mốc 2.38.0. Dòng 4–5 lấy từ
`wf-usage` trên ba lượt chạy, vì hồ sơ không commit `usage-report.md`. Một hồ sơ T3 (trần 4).

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `t3-can-ho-so-arm` (#491, T3) | 5 g 34 · 3 g 12 · 3 (lượt 1 REJECT: AC-3 thiếu ca phá thử và hai nhánh thiếu một trường, máy bù; lượt 2 REJECT chỉ vì P179; lượt 3 PASS) | 3 / 1 (4): Phạm vi, Kế hoạch, Bằng chứng; ngoài thiết kế: câu «Mở PR» vì lời giao đầu vòng cấm đẩy nhánh | **1** (lượt 2: P179) | 482 980 · 22,1 / 66,7 / 11,2 | 164 (có một tác tử chết vì mất mạng, chạy tiếp cùng lượt) · 58 · 59 = 281; làn trước chữ ký bỏ qua vì cây bằng pin; ghim lại sau chữ ký 0 |

- Lời giao mở vòng («Mở hồ sơ T3») không đếm. Câu «Gộp và phát hành» đếm cho mốc này, không cho vòng.
- Giờ máy cả vòng, kể cả phiên chính (dòng `gio-may` cuối của `run-log.jsonl`, chỉ để tham khảo): 3,12 giờ máy · 3,04 giờ
  chờ · 566 705 out-token. Ký chưa gộp: **0**.

**Đọc số:**
- **Hạ tầng đốt 1 / 3 lượt (58 phút máy)**: P179 lần nữa, vì báo cáo phát hiện đã commit làm số dòng corpus vượt số dòng
  sổ. Hạt giống `docs/plans/2026-10-18-hat-giong-so-known-limits-thieu-hang-p179.md` vẫn chưa làm.
- **Sau gộp #491, nhánh chính đỏ** ở ca DV5u: lượt chấm và CI của PR so với base trước bản vá, nên hai dòng `esac` mới chỉ
  thành trùng khi base đã chứa chúng. Cùng lớp với ca KK-8-do của mốc 2.38.0: ca đo đọc base, sau gộp base đổi.
- **Dòng 4: tìm-lỗi 66,7 %** (41,9 % ở 2.38.0). Khối tìm-lỗi đổi được vật ở lượt 1 (thiếu ca phá thử của AC-3), đồng thời
  đẻ 28 mục ngoài hợp đồng, 16 trong số đó ở code bản vá không đổi.
- **Ký → gộp 3 g 12**, không tốn làn đỏ nào: cây bằng pin nên làn trước chữ ký tự bỏ qua, và lưới trước gộp không báo cũ.

**Điều kiện tin cậy:**
- **(i)** `git diff --stat v2.38.0 HEAD -- feature-loop/workflows/ feature-loop/agents/` RỖNG: đường finder → refute →
  REJECT không đổi thành phần.
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0**.

**Dự báo năm dòng cho thay đổi của mốc này:**
- 2 = : luật mới đi trên cổng sẵn có, không thêm lượt gọi người.
- 3 = : không đổi bộ phận nào của lượt chấm.
- 4 = : không đổi đường tìm lỗi.
- 5 = : không lệnh mới trong lượt chấm; bộ ca thêm 46 ca, chạy trong mảnh mjs.
- 1 ↑ nhẹ ở kho có PR đổi `t3_paths`: PR thiếu hồ sơ được chấm phải đi lại vòng trước khi gộp được.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `node scripts/hieu-chuan-moc.mjs --root .`
(10/11). **N không tăng so với mốc 2.38.0 (vẫn 1), nên dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.38.0 — 05/11/2026

Mốc **Khuôn trên thẻ cổng** (hàng KH2 của lộ trình kit) kèm **bản vá V0**: thẻ Cổng Phạm vi và Cổng Bằng chứng có khối
«Khuôn», S1 ghi đã chọn nhóm nào và đọc màn mẫu nào; bước chấm khuôn hiểu mục `ngoai_le` không có `khoi` là tệp rời
nhóm — giới hạn «cắt trước» mà 2.37.0 khai thẳng nay đã vá. Lộ trình để KH2 ở một mốc riêng, «ghép hay tách khi cắt số
là việc của lượt cắt»; lượt cắt ghép V0 vào cùng mốc. Chủ kho 05/11 «Cắt KH2 trước»: cắt trước khi đợt
`nen-thiet-ke-0411` mở, để hai kho đang chờ KH2 và V0 nhận ngay, và để KM2 của đợt — đổi bộ đọc glob dùng chung
`lib/evidence-core.cjs` — không đi cùng chữ ký này. Có **hai hồ sơ được ký** — tập đối chiếu bằng
`scripts/rel-cua-so.sh` (AC-4 của hồ sơ mốc): `ban-do-khuon-roi-nhom` (#481), `khoi-khuon-tren-the-cong` (#483).
Ngoài vòng: #486 · #487. Kho chờ nhận: `onehub-quy-hang` và `crm`. Mốc đi **làn V**, không dựng răng mới. Năm gói
`acceptance-gate`, `feature-loop`, `dieu-phoi`, `road-map`, `tri-thuc` cùng lên `2.38.0` (`acceptance-gate`,
`feature-loop` đổi vật; `dieu-phoi`, `road-map`, `tri-thuc` chỉ đổi số); `diagram-design` giữ `2.7.1`. Thẻ `v2.38.0`
gắn vào commit gộp PR mốc.

**Vì sao 2.38.0** (minor): theo nếp «minor cho bề mặt mới» (đoạn «Vì sao 2.37.0»), mốc có bề mặt mới, không gãy đường
đọc-cũ — cờ `--nhom`, `--nhom-moi`, `--gan` của bước nạp (`design-floor-khuon.mjs --nap`), khoá `chon` trong
`khuon-nap.json`, khối «Khuôn» trên thẻ Cổng Phạm vi (khoá `khuon_g1` của `--extract`) và các dòng lệch trên thẻ Cổng
Bằng chứng. Kho không khai `design/patterns/` không đi qua đường nào mới: thẻ hai cổng bằng từng byte bản trước. Hai
đổi hành vi chạm kho đang dùng, khai thẳng ở «Ai bị ảnh hưởng» dưới: tệp đã khai rời nhóm thôi bị chấm lệch hay nợ cũ
theo nhóm ấy và thôi làm `s4-args` dừng lượt chấm; hồ sơ mặt người nhìn ở kho khai bản đồ mà S1 chưa ghi nhóm thì thẻ
Cổng Phạm vi có cờ «S1 chưa ghi đã chọn nhóm khuôn nào».

### Bước chấm khuôn hiểu tệp rời nhóm (hồ sơ `ban-do-khuon-roi-nhom`, bản vá V0, T2)

Gốc: `onehub-quy-hang/_acceptance/ban-do-khuon-nhom-da-co/` — hồ sơ đã ký dựng bản đồ khuôn của kho thứ hai, trong đó
nhóm «trang tạm» có glob phủ mọi trang và một danh sách `ngoai_le: [{tep, ly_do}]` không `khoi` để màn thật rời nhóm.

- **Vật:** Bước chấm khuôn hiểu mục ngoai_le không có khoi là tệp rời nhóm — tệp ấy không thuộc nhóm, nên không bị chấm
  lệch hay nợ cũ theo nhóm ấy
- **Mục rời nhóm** = mục `ngoai_le` có `tep` và `ly_do` mà VẮNG HẲN khoá `khoi`. `khoi:` để trống, `khoi: ""` và
  `khoi: []` không phải mục rời nhóm (giữ nghĩa cũ: không miễn gì); mục có `khoi` chỉ miễn khối ấy. Mục rời nhóm thiếu
  `ly_do` cho dòng «sai:» và không làm tệp rời nhóm; `tep` là đường tệp đúng, không phải glob.
- **Tệp rời vẫn bị chấm đủ theo nhóm thật** của nó (khối cấm, thiếu khuôn). Hồ sơ chỉ chạm tệp đã khai rời nhóm duy nhất
  của nó thì `s4-args` không dừng vì thiếu eval khuôn và thẻ Cổng Bằng chứng không cắm cờ «chưa chấm khuôn»; chạm tệp
  không khai rời nhóm thì vẫn như 2.37.0. CLI `ban-do-khuon.cjs --json` in mục rời nhóm với `"khoi": null`.
- **Khuôn tệp và GUIDE:** `ban-do-khuon-template.md` và đoạn «Bản đồ khuôn» của GUIDE §5.2 nói mục không có `khoi` là
  tệp rời nhóm.
- **Số TRƯỚC/SAU** (design §5, bản sao dùng một lần của hai kho): kho thứ hai, base trước bản đồ — TRƯỚC 10 lệch mới ·
  6 nợ cũ · 65 theo khuôn → SAU 0 · 0 · 81; base 30 commit trước — 6 · 3 · 47 → 0 · 0 · 56. Kho thứ nhất, ở hai cấu hình
  glob giả lập, bằng hệt giữa hai bản.
- **Giới hạn đã khai:** 6 mục chọn ở Cổng Bằng chứng 03/11, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-1 «Người viết bản đồ
  gõ sai tên khoá khi muốn miễn một khối thì cả tệp lặng lẽ rời nhóm, không có cảnh báo nào.»

### Khối «Khuôn» trên thẻ hai cổng (hồ sơ `khoi-khuon-tren-the-cong`, hàng KH2, T2)

Gốc: `kit/_acceptance/khuon-loi/` — KH1 đã ký, phát hành v2.37.0; KH1 để lại thẻ Cổng Bằng chứng in MỘT dòng số đo khuôn,
thẻ Cổng Phạm vi chưa có gì về khuôn, khối KHUON-S1 dặn bằng lời «đọc đúng tệp bản đồ và màn mẫu của nhóm» mà không có
vật nào cho thấy đã đọc, và đối tượng mới chưa có nhóm không có lối ra ở cổng.

- **Vật:** Thẻ Cổng Phạm vi và Cổng Bằng chứng có khối «Khuôn» đọc từ vật S1 và lượt chấm ghi; S1 ghi đã chọn nhóm nào
  và đọc màn mẫu nào; màn mới chỉ thêm một câu hỏi ở cổng sẵn có
- **Bước nạp ghi lựa chọn:** `design-floor-khuon.mjs --nap --slug <s> --nhom <nhóm>` ghi `chon` (nhóm, tệp bản đồ,
  `mau.tep`, `mau.bam` = `git hash-object` của màn mẫu) vào `khuon-nap.json`; màn mẫu vắng trên đĩa thì `mau.bam: null`.
  `--nhom-moi <tên> [--gan <nhóm>]` dành cho màn không vào nhóm nào: lệnh in một dòng câu hỏi chỉ-người cho sổ, lên thẻ
  Cổng Phạm vi thành đúng một «Hỏi-n»; vắng `--gan` thì câu hỏi có lối khác «để màn ngoài bản đồ». Bước nạp không kèm
  cờ chọn ra tệp bằng từng byte bản KH1. Khối `KHUON-S1` của SKILL feature-loop thêm hai dòng lệnh ấy.
- **Thẻ Cổng Phạm vi:** khối «Khuôn» (HTML và khoá `khuon_g1` của `--extract`): nhóm · đối tượng · việc nhóm nhận ·
  màn mẫu kèm «băm khớp» · năm trường Thẻ việc. Cờ: hồ sơ `surfaces` `ui`, `web` hay `web-ui` chưa ghi lựa chọn → «S1
  chưa ghi đã chọn nhóm khuôn nào»; màn mẫu sửa sau khi nạp → «màn mẫu đổi sau khi S1 đọc»; nhóm mới chưa thành câu hỏi
  ở cổng → cờ gọi tên nhóm ấy.
- **Thẻ Cổng Bằng chứng:** giữ dòng số đo của KH1, thêm tối đa năm dòng lệch (cùng chuỗi bước chấm in) cộng «… và n lệch
  nữa», và cờ khi vật chạm nhóm khác nhóm đã chọn.
- **Lỗi không im lặng:** bộ đọc khuôn ném lỗi thì thẻ vẫn dựng xong, kèm cờ «không dựng được khối Khuôn:» và thông điệp.
- **Giới hạn đã khai:** 17 mục chọn ở Cổng Bằng chứng 04/11, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-11 «Cờ của khối
  Khuôn nằm dưới nhãn «thông tin, không cần trả lời», nên người ký có thể lướt qua.» và Ngoài-15 «Từ vựng mặt người nhìn
  chép tay và so phân biệt hoa thường, nên hồ sơ khai UI hoặc Web không nhận lời nhắc chưa ghi nhóm khuôn.»

### Ngoài vòng

- **Sửa ca KK-8-do** (#486): ca phá thử của `khoi-khuon-tren-the-cong` tiêm từ vật thay vì neo merge-base, vì sau khi
  #483 gộp, merge-base trùng HEAD và ca đỏ trên nhánh chính. Chỉ tệp ca đo và một làn ghim lại của hồ sơ.
- **Lượt cắt `kham-kho-0411` và gói đợt `nen-thiet-ke-0411`** (#487): chỉ `docs/plans/` — không hàng mới chạy, không
  đổi engine.

**Ai bị ảnh hưởng:**

- Kho khai `design/patterns/` có mục `ngoai_le` không `khoi` (tệp rời nhóm): tệp ấy thôi bị chấm lệch hay nợ cũ theo
  nhóm khai nó, và hồ sơ chỉ chạm tệp đã rời nhóm duy nhất của nó thôi bị `s4-args` dừng vì thiếu eval khuôn. Kho viết
  `khoi:` để trống, `khoi: ""` hay `khoi: []`: như 2.37.0. Kho nào dùng mục không `khoi` với nghĩa khác «rời nhóm» sẽ
  thấy tệp ấy thôi được chấm theo nhóm.
- Kho khai `design/patterns/` chạy feature-loop: hồ sơ `surfaces` `ui`, `web` hay `web-ui` mà S1 chưa ghi lựa chọn (không
  có `khuon-nap.json`, hay có mà thiếu `chon`) thì thẻ Cổng Phạm vi có cờ «S1 chưa ghi đã chọn nhóm khuôn nào» — cờ,
  không chặn. Thẻ Cổng Bằng chứng có thêm dòng lệch dưới dòng số đo.
- Kho không có `design/patterns/`: mọi lệnh khuôn im, thẻ hai cổng bằng từng byte bản trước.

**Đường đọc-cũ:** kho không khai `design/patterns/` → không đổi gì; `khuon-nap.json` do bản 2.37.0 ghi (không `chon`) vẫn
đọc được — thẻ cắm cờ chưa chọn ở hồ sơ mặt người nhìn, không chặn; mục `ngoai_le` có `khoi` → như cũ.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI: không chép gì** — 36 tệp giữ nguyên như `v2.37.0`.
- **Máy dev: cài các gói theo ĐÚNG THẺ `v2.38.0` ở MỌI phạm vi** — kể cả `dieu-phoi`, `tri-thuc` nếu dùng — rồi kiểm
  `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v2.38.0 --root <bản clone kit đã git fetch
  --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI.
- **Lệnh trỏ bộ đệm có số** (`…/acceptance-gate/2.37.0/scripts/…`) trong `_acceptance/config.yaml` phải đổi số — hay
  tốt hơn, đổi sang đường không số (GUIDE §5.3).
- **Kho có `design/patterns/`:** đọc lại mục `ngoai_le` không `khoi` — mỗi mục ấy nay là tệp rời nhóm và phải có
  `ly_do`. Hồ sơ giao diện mới ghi lựa chọn ở S1 bằng dòng hai hay dòng ba của khối `KHUON-S1`.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node scripts/kiem-ban-cai.mjs --ref v2.38.0` (KC1).

**onehub-quy-hang**: kho đã chờ bản vá V0 từ mốc 2.37.0 — sau khi nhận, mục `ngoai_le` không `khoi` của kho được hiểu là
tệp rời nhóm (số SAU trên bản sao: 0 lệch mới, 0 nợ cũ ở cả hai base đo). Kho tự dựng bộ đọc và răng bản đồ khuôn của
riêng nó; bỏ mã trùng là việc của kho.

**crm**: không có mục rời nhóm (bộ đọc thấy 0 trên bản sao) — bước chấm khuôn bằng hệt 2.37.0; nhận cho khối «Khuôn»
trên thẻ hai cổng.

**Năm dòng số của luật (c)**: hai vòng gộp trong cửa sổ (giờ VN). Định nghĩa giữ như mốc 2.37.0: làm-xong = commit đưa
hợp đồng sang `implemented` · ký = commit đầu đưa `status:` sang `signed-off` · gộp = commit đầu trên lối cha-đầu của
nhánh chính có commit ký là tổ tiên. Dòng 2 đếm từ sổ quyết định, phần `decided_by`/`decided_at` của `opportunity.md` và
các commit cổng. Dòng 4–5 lấy từ bảng vai trò của `usage-report.md`. Phút ghim lại lấy `wall_s` của các dòng
`repin`/`repin-do` trong `run-log.jsonl`. Hai hồ sơ T2 (trần 3).

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `ban-do-khuon-roi-nhom` (#481, T2) | 5 g 00 · 8 g 58 · 2 (lượt 1 REJECT: bản đồ sản phẩm phải sinh lại sau khi vào S4, vật giữ nguyên; lượt 2 PASS) | 1 / 0 (3): Bằng chứng; Phạm vi đi làn V; Đáng là câu «Cắt trước» đã đếm ở mốc 2.37.0 | **1** (lượt 1: bản đồ lệch) | 142 808 · 50,9 / 34,8 / 14,4 | 59 · 57 = 116; làn trước chữ ký 54 (đỏ, hai ca chỉ xanh sau ký); ghim lại sau chữ ký 54 |
| `khoi-khuon-tren-the-cong` (#483, T2, vòng meta) | 8 g 48 · 3 g 03 · 3 (lượt 1: tám eval đạt kèm một phát hiện trong hợp đồng — ca phá thử KK-4-do2 xanh rỗng; máy sửa ca; lượt 2 REJECT chỉ vì P179; lượt 3 PASS) | 2 / 0 (3): Đáng gộp vào Phạm vi một chạm (Hỏi-1 CỘNG, Hỏi-2), Bằng chứng | **1** (lượt 2: P179) | 194 808 · 33,2 / 47,1 / 19,6 | 57 · 56 · 59 = 172; làn trước chữ ký 51 (đỏ); ghim lại sau chữ ký 49; sau gộp 51 (#486) |

- `khoi-khuon-tren-the-cong` là vòng meta duy nhất của cửa sổ, chủ kho gọi tên ngày 03/11 («Mở KH-C2 ngay», luật chiều
  rộng (b)). Lời giao vòng meta không đếm, như `khuon-loi` ở 2.37.0. Tính thì thêm 1.
- Gộp hai hồ sơ: **337 616** out-token S4, vật 40,7 / tìm-lỗi 41,9 / tổng hợp 17,4 %; **288** phút S4 qua **5** lượt.
  Làn trước chữ ký và ghim lại: **259** phút qua 5 làn ở 2 vòng, 2 làn đỏ vì ca chỉ xanh sau chữ ký.
- Trung vị hai vòng: làm-xong → ký **6 g 54**, ký → gộp **6 g 01**. Ký chưa gộp: **0**.
- Gọi người: 3 trong thiết kế + 0 ngoài thiết kế = **3 cho 2 kết quả gộp** (1,5 mỗi kết quả). Tính cả lời giao vòng
  meta thì 4.
- Giờ máy cả vòng, kể cả phiên chính (dòng `gio-may` cuối của `run-log.jsonl`, chỉ để tham khảo):
  `khoi-khuon-tren-the-cong` 2,23 giờ máy · 1,45 giờ chờ · 279 080 out-token; `ban-do-khuon-roi-nhom` không có dòng
  `gio-may`.

**Đọc số:**
- **Hạ tầng đốt 2 / 5 lượt (116 phút máy)**, so với 8 / 22 (493′) ở 2.37.0. Một lượt vì bản đồ sản phẩm lệch sau khi
  vào S4, một lượt vì P179 — hạt giống `docs/plans/2026-10-18-hat-giong-so-known-limits-thieu-hang-p179.md` vẫn chưa làm.
- **Ký → gộp: hai ca chỉ xanh sau chữ ký làm mỗi vòng tốn một làn đỏ trước ký** (RT13/P179 đọc trạng thái hồ sơ), rồi
  một làn ghim lại sau ký — 108 phút cho `ban-do-khuon-roi-nhom`, 100 cho `khoi-khuon-tren-the-cong` trước khi gộp.
  `ban-do-khuon-roi-nhom` ký 21:49 03/11, gộp 06:47 04/11.
- **Sau gộp #483, nhánh chính đỏ** vì ca KK-8-do neo merge-base — sau gộp merge-base trùng HEAD và bản sao không còn
  khác vật. #486 sửa ca (tiêm từ vật), thêm một làn ghim lại 51 phút; tính vào vòng `khoi-khuon-tren-the-cong`.
- **Dòng 4: tỉ phần vật 40,7 %** (50,8 % ở 2.37.0). `khoi-khuon-tren-the-cong` tìm-lỗi 47,1 % — khối tìm-lỗi đổi được
  vật ở lượt 1 (ca phá thử xanh rỗng). Token S4 mỗi kết quả gộp: 168 808, so với 135 377 ở 2.37.0.
- **Gọi người 1,5 mỗi kết quả gộp** (2,1 ở 2.37.0); không vòng nào vượt trần, 0 lượt ngoài thiết kế.

**Điều kiện tin cậy:**
- **(i)** `git diff --stat v2.37.0 HEAD -- feature-loop/workflows/ feature-loop/agents/` RỖNG: đường finder → refute →
  REJECT không đổi thành phần.
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0**. Phát hiện ca phá thử xanh rỗng (KK-4-do2) bị bắt trong
  lượt 1, trước khi tới người. Ca KK-8-do đỏ trên nhánh chính sau gộp là ca đỏ oan, không phải lượt chấm sai: lượt chấm
  của hồ sơ chạy trước gộp, khi merge-base còn khác HEAD.

**Dự báo năm dòng cho thay đổi của mốc này:**
- 2 = : khối «Khuôn» và cờ đi trên thẻ cổng sẵn có; màn mới thành một «Hỏi-n» ở cổng sẵn có, không thêm lượt gọi người.
- 3 ↓ ở kho khai tệp rời nhóm: `s4-args` thôi dừng lượt chấm của hồ sơ chỉ chạm tệp đã rời nhóm.
- 4 ↑ nhẹ ở kho khai bản đồ: bước nạp và thẻ đọc thêm tệp; khối tìm-lỗi có thêm chữ trên thẻ để soi.
- 5 = : không lệnh mới trong lượt chấm.
- 1 = : mốc không chạm đoạn ký → gộp.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `node scripts/hieu-chuan-moc.mjs --root .`
(05/11). **N không tăng so với mốc 2.37.0 (vẫn 1), nên dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.37.0 — 03/11/2026

Mốc **Khuôn lõi** (hàng KH1 của lộ trình kit, KH4 gộp vào) kèm **sáu bản vá sau 2.36.0**: kit chấm vật theo bản đồ khuôn
của kho bằng một bộ đọc dùng chung; bước chấm đọc đúng bản đồ thật của crm; và sáu chỗ vấp sau khi nhận 2.36.0 (năm ở crm, một ở onehub-quy-hang) —
design-floor kẹt M0 ở kho lớn, lưới trước gộp đọc thư viện ở gốc kho tiêu thụ, thẻ cửa veto mời ký nhầm khi bộ quét hết
hạn, tên máy có dấu cách làm tin nằm chết, mã lượt rác được mang sang lượt sau, sửa tệp chữ kéo cả trăm hồ sơ vào ghim
lại. Chủ kho 01/11 giao một mốc thay cho cắt 2.36.1 riêng — năm vòng vá vốn ghi đích 2.36.1 hay 2.36.2 ở Out of scope
nay vào 2.37.0. Chủ kho 03/11 «Chờ #478 gộp»: mốc mang thêm **bản vá năm lỗi của issue #477** — Điều phối – Thợ, người chấm ui-check, lưới
trước gộp — (đợt
`dau-chu-dong-vao` của onehub-quy-hang). Có **tám hồ sơ được ký** — tập đối chiếu bằng `scripts/rel-cua-so.sh` (AC-4
của hồ sơ mốc):
`va-design-floor-kho-lon-nhanh-chinh` (#465), `pre-merge-doc-lib-theo-kit` (#466), `quet-het-han-khong-moi-ky` (#469),
`run-id-danh-sach-cho-phep` (#472), `chi-tep-vat-keo-xet-lai` (#474), `khuon-loi` (#475), `khuon-doc-ban-do-that`
(#476), `sua-loi-dau-chu-dong-vao` (#478) — và **một hồ sơ máy thông**, không chữ ký người: `ten-may-mot-luat` (#471). Ngoài vòng: #456 · #457 · #458 ·
#462. Kho chờ nhận: `crm` trước, `onehub-quy-hang` sau. Mốc đi **làn V**, không dựng răng mới. Năm gói
`acceptance-gate`, `feature-loop`, `dieu-phoi`, `road-map`, `tri-thuc` cùng lên `2.37.0` (`acceptance-gate`,
`feature-loop`, `dieu-phoi` đổi vật; `road-map`, `tri-thuc` chỉ đổi số); `diagram-design` giữ `2.7.1`. Thẻ `v2.37.0`
gắn vào commit gộp PR mốc.

**Vì sao 2.37.0** (minor): theo nếp «minor cho bề mặt mới» (đoạn «Vì sao 2.36.0»), mốc có bề mặt mới, không gãy đường
đọc-cũ — bộ đọc `scripts/ban-do-khuon.cjs`, lệnh khuôn `scripts/design-floor-khuon.mjs` (`--dem`, `--tao`, `--nap`,
`--goi-y-eval`, `--kiem`), tệp `khuon-cham.json`, khoá `executors.design.khuon`, dòng «Khuôn» trên thẻ Cổng Bằng chứng,
khối `KHUON-S0`, `KHUON-S1`, `KHUON-SAU-S4` của feature-loop. Kho không khai `design/patterns/` không đi qua đường nào
mới. Năm đổi hành vi chạm kho đang dùng, khai thẳng ở «Ai bị ảnh hưởng» dưới: lượt chấm S4 dừng hồ sơ chạm vùng một
nhóm khuôn mà thiếu eval khuôn; lưới trước gộp không kéo hồ sơ vào xét bằng chứng cũ khi PR chỉ sửa tệp chữ; mã lượt
sai hình dạng thành mã đúc và eval mang mã ấy chạy lại; `nha` của Điều phối – Thợ với tên lạ thoát 1 thay vì «không làm
gì»; lượt chấm có từ hai eval ui-check chạy người chấm ui-check lần lượt. Và một giới hạn chủ kho chọn giữ: **cắt trước, vá sau** (03/11)
— bước chấm khuôn chưa hiểu mục `ngoai_le` không có `khoi`.

### Bậc design-floor đúng ở kho lớn và nhánh chính tên khác (hồ sơ `va-design-floor-kho-lon-nhanh-chinh`, hàng #460, T2)

Gốc: acceptance-gate-kit/_acceptance/design-floor-moc-s3-s4/ — issue #460, số đo crm (18 463 tệp, 1 057 605 byte;
origin/HEAD → origin/onehub).

- **Vật:** Vá design-floor — bậc đúng ở kho có danh sách tệp git trên 1 MiB, git hỏng nói lỗi thật, S3/S4 tìm được nhánh
  chính tên khác main/master qua origin/HEAD; kho nhỏ dùng main y như 2.36.0
- **Lý do dừng mới:** kho khai `design.surface_globs` mà git không đọc được danh sách tệp → lệnh bậc, S1, S3, S4 thoát 1
  với một dòng stderr chứa «không đọc được danh sách tệp git» (bản 2.36.0: lệnh bậc thoát 0 không in gì).
- **Giới hạn đã khai:** 3 mục chọn ở Cổng Bằng chứng 31/10, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-3 «Phép quét trần bộ
  đệm chỉ thấy lời gọi viết theo cách quen thuộc; lời gọi viết khác có thể lọt.» Ngoài phạm vi đã khai: «Kho không có
  origin/HEAD (không remote, hoặc bản sao có remote mà không ghi origin/HEAD — checkout kiểu CI trên git cũ hơn 2.48; git
  từ 2.48 tự ghi origin/HEAD khi fetch) mà nhánh chính tên khác main/master — vẫn thoát 1 như 2.36.0; đường gỡ: `git
  remote set-head origin -a` ở bước checkout, hoặc truyền `--base`.»

### Lưới trước gộp đọc thư viện theo chỗ cài kit (hồ sơ `pre-merge-doc-lib-theo-kit`, T3)

Gốc: onehub-quy-hang/_acceptance/bao-ro-ngay-ban-sai/ — Lộ ra ở kho onehub-quy-hang (hàng 57, PR #30); có từ 2f8de63a
(16/08).

- **Vật:** Bộ kiểm trước gộp đọc thư viện của kit theo chỗ cài kit, không theo gốc kho tiêu thụ
- **Giới hạn đã khai:** 4 mục chọn ở Cổng Bằng chứng 31/10, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-3 «Phép quét lớp lỗi
  chưa có ca tiêm nào cho nhánh «scripts/» của lớp, chỉ cho nhánh «lib/».»

### Thẻ cửa veto không mời ký khi bộ quét hết hạn (hồ sơ `quet-het-han-khong-moi-ky`, hàng #463, T2)

Gốc: issue phanlemanh/acceptance-gate-kit#463 — crm (380 hồ sơ) quét trạng thái mất 19–22 giây, chạm trần cứng 20 giây
của `quetHoSo()` trong `scripts/gate-card.js`; 7/7 thẻ cửa veto của hồ sơ `machine-cleared` mang cờ «exit null» và kết
bằng ô «ký hay trả».

- **Vật:** Thẻ cửa veto của hồ sơ máy đã thông không mời ký khi bộ quét trạng thái không trả lời kịp — nói rõ hết hạn và
  cách chạy lại; bộ quét ở kho lớn có hạn theo cỡ kho
- **Hạn quét** (`scripts/han-quet.cjs`): theo cỡ kho — 20000 ms tới 133 hồ sơ, 20100 ms ở 134, 57000 ms ở 380 (AC-4);
  biến môi trường `ACCEPTANCE_SCAN_TIMEOUT_MS` là số nguyên dương thì thắng, giá trị hỏng bị bỏ qua. Thẻ hết hạn in lệnh
  chạy lại dạng `ACCEPTANCE_SCAN_TIMEOUT_MS=<N> node <gate-card.js> --root <kho> --slug <slug>` với N = max(2 × hạn đã
  dùng, 120000).
- **Giới hạn đã khai:** 4 mục chọn ở Cổng Bằng chứng 01/11, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-1 «Khi bộ quét hỏng
  vì lý do khác hết hạn (thoát lỗi, bị ngắt, đầu ra hỏng), cờ vàng vẫn khuyên chạy lại với hạn dài hơn — lời chỉ đường
  sai hướng, thẻ vẫn không mời ký nhầm.» và Ngoài-4 «Với hai kiểu hỏng thoát lỗi và bị ngắt, bộ kiểm chưa ghim câu lý do
  bằng chữ trên thẻ thật — câu ấy mất thì bộ kiểm không đỏ ngay.»

### Một luật tên máy cho kênh liên máy (hồ sơ `ten-may-mot-luat`, hàng #464, T2 — máy thông, cửa veto mở)

Gốc: acceptance-gate-kit/_acceptance/vong-mo-co-chu-giu/ — tin GIAO gửi tới «Mac Studio» (31/10, đợt crm) đăng được
nhưng bên đọc trả `null`, không máy nào nhận vai được bằng tên ấy, tin nằm chết.

- **Vật:** Một luật tên máy cho kênh liên máy — tin gửi tới một tên máy không nhận vai được thì bị từ chối ngay lúc gửi,
  không nằm chết trên kênh
- **Máy thông, cửa veto mở:** hồ sơ `status: machine-cleared` sau lượt chấm 3 PASS, không có chữ ký Cổng Bằng chứng.
- **`dieu-phoi/README.md`:** «Tên máy chỉ gồm chữ và số; `tin GIAO|HỎI|BÁO <đích> --kenh …` kiểm đích theo đúng luật ấy
  và dừng trước khi đăng nếu sai (gợi ý tên bỏ khoảng trắng).» Dòng lỗi: `tin: đích «Mac Studio» không hợp lệ — tên máy
  chỉ gồm chữ và số (thành tiền tố mã tin); thử «MacStudio»`; `tin vai --may` dùng cùng luật.
- **Giới hạn đã khai:** hợp đồng không có khối «Known limits — chọn ở Cổng Bằng chứng» (không qua Cổng Bằng chứng; báo
  cáo lượt 3 có mục Known limits và Ngoài hợp đồng rỗng). Ngoài phạm vi đã khai: «Đối số vị trí thừa: `tin GIAO Mac
  Studio "…"` không nháy đọc đích «Mac» — lỗi bộ tách đối số, khác lớp; ghi hạt giống.»

### Mã lượt chạy chỉ ghi khi đúng hình dạng (hồ sơ `run-id-danh-sach-cho-phep`, hàng #467, T2)

Gốc: crm-onehub/_acceptance/rang-hang-cong-cu — Ở crm `rang-hang-cong-cu` (kit 2.36.0) tác tử chạy lệnh máy trả `runId`
là một dấu huyền «`» cho lệnh không in run_id; bộ chấm chỉ bóc nháy nên ghi «`» vào sổ lượt chạy, và bước tính mang sang
của lượt 2 mang nguyên mã hỏng sang — phiên crm phải xoá tay eval khỏi đối số lượt 2 (issue #467).

- **Vật:** Mã lượt chạy chỉ được ghi khi đúng hình dạng mã — mã rác của tác tử (dấu huyền, chữ không có số, chuỗi có
  khoảng trắng) thành mã máy đúc, và lượt sau không mang sang eval có mã rác trong sổ cũ
- **Dòng mới của `s4-args`:** eval có mã lượt trước sai hình dạng thì chạy lại, stderr in
  `` s4-args: E1 không mang sang — run_id lượt trước sai hình dạng ("`") `` (AC-5); khối luật vắng thì
  `carry-plan: không rút được luật hình dạng run_id (khối RUN-ID-HINH)`, thoát 2 (AC-6).
- **Giới hạn đã khai:** «mã lượt thật mà công cụ của kho in với ký tự ngoài danh sách (`/`, `+`, `@`, khoảng trắng…)
  hoặc không có chữ số sẽ bị thay bằng mã đúc — sổ vẫn có lệnh và mã thoát, chỉ mất liên kết tới mã của công cụ.» — và
  2 mục chọn ở Cổng Bằng chứng 01/11, ở Notes hợp đồng (Ngoài-3 trùng Ngoài-1) — đáng nhớ nhất: Ngoài-1 «Công cụ đo mã
  ngắn từng chép tay luật hình dạng mã lượt thay vì rút từ bộ chấm, nên số mã ngắn trong hồ sơ là số đo ngày 31/10 (đã
  sửa cho công cụ rút luật ở 8586048f).»

### Bằng chứng cũ chỉ kéo hồ sơ vào xét khi PR chạm tệp vật (hồ sơ `chi-tep-vat-keo-xet-lai`, hàng #468, T3)

Gốc: crm/_acceptance/gon-dau-trang-lay-y-kien/ — issue phanlemanh/acceptance-gate-kit#468: PR chỉ sửa tệp chữ
(`opportunity.md`, `decisions.jsonl`) mở cửa xét lại toàn bộ mã đã trôi kể từ `verified_commit` — ở crm, 111 hồ sơ phải
ghim lại (~13 giờ máy) cho hai việc dọn chữ.

- **Vật:** Luật bằng chứng cũ chỉ kéo hồ sơ vào xét khi PR chạm tệp vật của hồ sơ, không phải khi chỉ sửa tệp chữ
- **Dòng mới của lưới trước gộp:** PR chỉ sửa tệp chữ của hồ sơ cũ in `NOTE [<slug>]: sửa tệp chữ, không xét bằng chứng
  cũ — PR chỉ đổi ` kèm tên các tệp chữ đã đổi, thay `VIOLATION [<slug>]: evidence is stale`. «Tệp chữ của hồ sơ = đúng
  hai tệp ở gốc thư mục hồ sơ: `opportunity.md` và `decisions.jsonl` — TRỪ khi `paths` của một eval trong `evals.yaml`
  của hồ sơ phủ tệp ấy.» Lý do ở ADR 0028.
- **Giới hạn đã khai:** 2 mục chọn ở Cổng Bằng chứng 01/11, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-1 «PR đổi tên một
  tệp bằng chứng của hồ sơ thành đúng tên tệp chữ thì bị coi là chỉ sửa chữ, nên lượt xét bằng chứng cũ bị bỏ qua mà
  không báo; ca hiếm, lần ghim lại kế tiếp sẽ bắt.»

### Bản đồ khuôn vào kit (hồ sơ `khuon-loi`, hàng KH1 — KH4 gộp vào, T2)

Gốc: `crm/_acceptance/khung-chung-ngan-ban-ghi/` (BK1 đã ký) — hai kho thử mỗi kho tự dựng bộ đọc, răng và số đo bản đồ
khuôn; kit chưa có.

- **Vật:** Kit chấm vật theo bản đồ khuôn của kho bằng một bộ đọc dùng chung mà luật lint của kho cũng gọi được — màn
  ngoài khuôn bị trả lại, gọi đúng tệp và khối; kho không khai bản đồ thì không đổi gì
- **Bộ đọc** `scripts/ban-do-khuon.cjs`: luật lint của kho đọc cùng bản đồ bằng
  `createRequire('<acceptance-gate>/scripts/ban-do-khuon.cjs')` hoặc CLI `ban-do-khuon.cjs --root . --json` (GUIDE).
- **Lệnh khuôn** `scripts/design-floor-khuon.mjs`: `--dem` (S0) · `--tao <nhóm>` · `--nap --slug <s>` (S1, ghim băm bản
  đồ vào `_acceptance/<s>/khuon-nap.json`) · `--goi-y-eval --nhom <n>` · `--kiem [--base <ref>]` (bước chấm, chỉ đọc) ·
  `--kiem --write --slug <s> --den <sha>` (sau lượt chấm, ghi `_acceptance/<s>/khuon-cham.json`). Thoát 0 · 1 có lệch
  mới hay bản đồ sai lược đồ · 2 gọi sai.
- **Nối ở kho:** khoá `executors.design.khuon` (GUIDE, khối «Bản đồ khuôn»); khuôn tệp
  `skills/acceptance/references/ban-do-khuon-template.md`; khuôn đặc tả UX thêm mục «Thẻ việc»; SKILL feature-loop thêm
  khối `KHUON-S0`, `KHUON-S1`, `KHUON-SAU-S4`.
- **Thẻ Cổng Bằng chứng:** một dòng «Khuôn: k tệp theo khuôn · n lệch mới · nợ cũ j · không đo m» và cờ vàng «chưa chấm
  khuôn trên bản đã chấm».
- **Lưới ở `s4-args`:** hồ sơ chạm vùng một nhóm mà `evals.yaml` không có eval nào mang ref
  `config:executors.design.khuon` → thoát 2, thông điệp nêu tên hồ sơ, tên nhóm và `executors.design.khuon`, không sinh
  tệp (AC-11).
- **Giới hạn đã khai:** 12 mục chọn ở Cổng Bằng chứng 02/11, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-15 «Tệp bản đồ dùng
  mô tả nhiều dòng thì các khoá phía sau bị bỏ qua lặng lẽ.» và Ngoài-8 «Gõ tên hồ sơ có dấu đi ngược thư mục thì lệnh
  khuôn có thể ghi tệp ra ngoài thư mục hồ sơ.»

### Bước chấm khuôn đọc đúng bản đồ thật (hồ sơ `khuon-doc-ban-do-that`, T2)

Gốc: `crm/_acceptance/khung-chung-ngan-ban-ghi/` (BK1 đã ký) — phiên kit 02/11 cho bộ đọc đọc tệp bản đồ thật của crm và
thấy ba chỗ bước chấm nói sai trên cách viết mà khuôn tệp kit đã cho phép.

- **Vật:** Bước chấm khuôn đọc đúng bản đồ thật của kho đã khai — ngoại lệ dạng danh sách được miễn, tệp dựng qua lớp
  trình bày đã khai được tính là theo khuôn, lời nhắc chỗ đặt glob nói đúng chỗ
- **Khuôn tệp bản đồ** (`ban-do-khuon-template.md`): `ngoai_le[{tep, khoi, ly_do}]` «(`khoi` một tên hay danh sách tên —
  mỗi tên là một ngoại lệ riêng cùng `ly_do`)»; khoá mở rộng `lop_trinh_bay` «một tên hay danh sách, đặt trong `khuon`
  hay ở cấp đầu (hai chỗ hợp lại)»; glob tệp của nhóm đặt ở `nhan_dien.tep` — «Khoá `tep` đặt ở cấp đầu không được đọc —
  cờ vàng chỉ chỗ đúng.»
- **Giới hạn đã khai:** 4 mục chọn ở Cổng Bằng chứng 03/11, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-4 «Một số ca chiều đỏ
  có thể đỏ vì một lỗi khác lỗi định bắt, nên chưa chứng minh chắc máy bắt đúng lỗi được tiêm.»

### Điều phối thôi kẹt hàng, thôi treo khoá; người chấm ui-check biết URL bản dev (hồ sơ `sua-loi-dau-chu-dong-vao`, T2)

Gốc: issue phanlemanh/acceptance-gate-kit#477 — năm lỗi kit v2.36.0 gặp trong đợt `dau-chu-dong-vao` của
onehub-quy-hang (5 dãy, 35 hàng gộp, 53 PR), đều đã lách tay; lỗi (a) của nhóm 3/4 đã báo ở #403 §3 ngày 23/10.

- **Vật:** Điều phối thôi kẹt hàng vì `sau` trỏ slug, thôi treo khoá sau gộp và thôi canh nhầm khoá ghim lại; người
  chấm ui-check biết URL bản dev và chạy lần lượt — sửa năm lỗi của đợt dau-chu-dong-vao (#477) cho mốc 2.37.0
- **Điều phối – Thợ** (gói `dieu-phoi`): `sau` khai bằng slug của hàng có `ma` được hiểu như khai bằng mã; `sau` trỏ
  chuỗi không khớp mã hay slug nào thì hàng vẫn chờ `phu-thuoc` và kết quả mang `sau_khong_co` «<slug hàng>→<chuỗi>»;
  `xin ghim-lai` in lệnh chờ trỏ `khoa/s4/chu.json`, mẫu LUAT bảo thợ chép đúng lệnh chờ do `xin` in; `nha ghim-lai`
  nhả `khoa/s4`, `nha` tên lạ thoát 1 nêu bảng tên hợp lệ; `gop` gộp thành công thì `khoa/merge` tự nhả; bộ phát lịch
  thu hồi khoá có trước lúc hồ sơ `chu.slug` vừa sang đã gộp trên nhánh chính, lý do «hồ sơ <slug> đã gộp trên nhánh
  chính».
- **Lượt chấm S4:** hồ sơ có eval ui-check và `_acceptance/config.yaml` khai `dev_server.url` → args mang
  `devServerUrl`, lời gọi người chấm ui-check chứa giá trị ấy, vắng thì chứa «config chưa khai dev_server.url»; eval
  không có trường `target` mới. Hai người chấm ui-check không chạy chồng nhau; khối ui vẫn chạy song song với lệnh máy.
- **Giới hạn đã khai:** 3 mục chọn ở Cổng Bằng chứng 03/11, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-2 «Lệnh chờ do
  `xin` in không bọc nháy đường khoá — kho dưới thư mục có dấu cách thì thợ chờ mãi mà không báo lỗi.»

### Ngoài vòng

- **Báo cáo đợt `tinh-chinh-2610`** (#456): chỉ thêm `docs/plans/dot-tinh-chinh-2610/BAO-CAO.md` — tổng kết đợt
  TC1–TC6 (việc đã giao, số đếm, sự cố, chỗ vấp của gói, hạt giống).
- **Ghi chú nhận 2.36.0 cho invest** (#457): chỉ thêm `docs/handoff/2026-10-31-nhan-2-36-0-invest.md`.
- **Lượt cắt `ban-do-khuon-kit-3110`** (#458): KH1–KH5 vào mục chờ điều kiện KH-C1…KH-C5 — bản phạm vi
  `docs/plans/pham-vi-ban-do-khuon-kit-3110.md`, năm mục `chan_troi` ở `docs/plans/lo-trinh-kit.json`, finding
  `docs/findings/2026-10-30-ui-dong-nhat-giua-cac-man.md`; không hàng, không ô, không đổi engine.
- **Ghi chú nhận 2.36.0 cho invest — `GITATTR-TEP-SINH`** (#462): sửa mục 3 của cùng ghi chú — công cụ đồng bộ nhánh của
  app desktop từ chối driver tự khai (`merge=tep-sinh`), nên chỉ khuyên bật khi kho gộp bằng git trên máy.

**Ai bị ảnh hưởng:**

- Kho có danh sách tệp git trên 1 MiB và khai `design.surface_globs`: bậc design-floor thôi kẹt M0 với lý do «không khớp
  tệp nào». Kho khai globs mà git không đọc được danh sách tệp: lệnh bậc, S1, S3, S4 nay thoát 1 «không đọc được danh
  sách tệp git» thay vì M0 im.
- Kho có nhánh chính tên khác main/master và có origin/HEAD: S3, S4 của design-floor chạy không cần `--base`. Kho mà
  origin/HEAD → origin/master trong khi origin/main cũng còn: bản sửa so với nhánh remote đã khai (master), bản 2.36.0 so
  với origin/main — khác có chủ ý. Kho không có origin/HEAD (checkout kiểu CI) mà nhánh chính tên khác: vẫn thoát 1 như
  2.36.0 — `git remote set-head origin -a` hoặc `--base`.
- Kho cài kit theo đường plugin (không chép lớp CI): hồ sơ `machine-cleared` thôi bị lưới trước gộp VIOLATION oan
  «không đọc được mục «Known limits» (fail-closed)». Kho có lớp chép CI: như cũ.
- Kho có từ 134 hồ sơ trở lên: hạn quét của thẻ cổng dài theo cỡ kho (150 ms mỗi hồ sơ, sàn 20 giây). Thẻ cửa veto của
  hồ sơ máy thông khi bộ quét hết hạn hay lỗi: không còn «ký hay trả» và «exit null» — nút «Kéo lại», cờ vàng «bộ quét
  hết hạn sau …», lệnh chạy lại in sẵn. Hồ sơ `verified` khi hết hạn: vẫn «ký hay trả», kèm cờ «bộ quét hết hạn sau».
- Mọi kho chạy lượt chấm S4: mã lượt tác tử khai sai hình dạng (không có chữ số, có khoảng trắng hay `/`, dưới 4 ký tự)
  thành mã máy đúc; sổ cũ mang mã như vậy thì eval CHẠY LẠI ở lượt sau thay vì mang sang (giờ máy ↑ nhẹ ở lượt đầu sau
  khi nhận), kèm một dòng stderr «sai hình dạng».
- Kho chạy lưới trước gộp: PR chỉ sửa `opportunity.md` hay `decisions.jsonl` của hồ sơ đã ký nhận dòng NOTE thay vì
  VIOLATION «evidence is stale» — không còn ghim lại cho việc dọn chữ. Luật gap-probe và luật soi lại vẫn xét hồ sơ ấy;
  hồ sơ có `paths` của eval phủ tệp chữ vẫn đỏ như cũ.
- Kho dùng kênh liên máy của `dieu-phoi`: `tin GIAO|HỎI|BÁO <đích> --kenh` tới tên máy có khoảng trắng, gạch nối, chữ có
  dấu hay rỗng → thoát 1, không đăng; `tin vai --may` cùng luật. Tên chữ-số (MBP, MacStudio) và chế độ đợt không đổi.
- Kho khai `design/patterns/`: hồ sơ chạm vùng một nhóm mà thiếu eval `config:executors.design.khuon` thì `s4-args` dừng
  lượt chấm (thoát 2) — phải nối `executors.design.khuon` và thêm eval (`--goi-y-eval --nhom <nhóm>`). Thẻ Cổng Bằng
  chứng có thêm dòng «Khuôn: …»; ngoại lệ dạng danh sách và lớp trình bày đã khai không còn báo oan. Kho không có
  `design/patterns/`: mọi lệnh khuôn im, thẻ hai cổng bằng từng byte bản trước.
- **Kho viết `ngoai_le` không có `khoi` (chủ kho quyết «cắt trước», 03/11):** trên `main` hiện nay bước chấm khuôn bỏ qua
  mục `ngoai_le` không có `khoi`, mà một kho dùng mục ấy với nghĩa «tệp rời nhóm». Kho viết như vậy sẽ thấy dòng lệch
  hay nợ cũ báo oan; bản vá đi ở mốc kế. Số đo và lý do: `docs/findings/2026-11-03-ban-do-khuon-quy-hang-va-ke-hoach-kit.md`
  §5.2 và §10 (nhánh `claude/khao-sat-ban-do-khuon-quy-hang-f55a61`, commit `e10ac284`) — trên bản sao kho ấy, kit
  `428b2773` ra 10 lệch mới và 6 nợ cũ khi bộ đo của kho ra 0.
- Kho chạy Điều phối – Thợ: hàng khai `sau` bằng slug thôi kẹt; `nha <tên lạ>` thoát 1 thay vì thoát 0 «không làm gì»;
  `gop` thành công tự nhả `khoa/merge` (gọi `nha merge` sau đó vẫn thoát 0 «không có»); bộ phát lịch thu hồi khoá của
  hồ sơ vừa gộp với sự kiện `thu-hoi`. Đợt đang chạy giữ `LUAT.md` đã chép lúc mở đợt — đợt mở sau khi nhận mới có
  dòng «chép đúng lệnh chờ do `xin` in».
- Mọi kho chạy lượt chấm S4: hồ sơ có từ hai eval ui-check chạy người chấm ui-check lần lượt — khối ui dài hơn ở hồ sơ
  ấy (đường găng chỉ dài ra khi khối ui dài hơn khối lệnh máy). Kho khai `dev_server.url`: lời gọi người chấm mang URL.

**Đường đọc-cũ:** kho không khai `design/patterns/` → mọi lệnh khuôn im, thẻ hai cổng bằng từng byte bản trước; kho nhỏ
có nhánh chính `main` → design-floor y như 2.36.0; kho chép lớp CI → lưới trước gộp đọc `lib/` của gốc kho như trước
vòng (thư viện cạnh script thắng khi có); kho dưới 134 hồ sơ → hạn quét 20 giây như cũ; tên máy chữ-số và chế độ đợt →
kênh liên máy như cũ.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI:** chép lại từ thẻ `v2.37.0` hai tệp `lib/evidence-core.cjs` và `scripts/pre-merge-check.sh` (CÙNG
  NHAU — lưới trước gộp mới gọi hàm phân tệp hồ sơ của evidence-core để tách tệp chữ khỏi tệp vật). Các tệp còn lại
  giống từng byte `v2.36.0`.
- **Máy dev: cài các gói theo ĐÚNG THẺ `v2.37.0` ở MỌI phạm vi** — kể cả `dieu-phoi`, `tri-thuc` nếu dùng — rồi kiểm
  `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v2.37.0 --root <bản clone kit đã git fetch
  --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI.
- **Lệnh trỏ bộ đệm có số** (`…/acceptance-gate/2.36.0/scripts/…`) trong `_acceptance/config.yaml` phải đổi số — hay
  tốt hơn, đổi sang đường không số (GUIDE §5.3).
- **Kho có `design/patterns/`:** khai `executors.design.khuon` (GUIDE, khối «Bản đồ khuôn») và thêm eval khuôn cho hồ sơ
  chạm vùng một nhóm (`design-floor-khuon.mjs --goi-y-eval --nhom <nhóm>`), nếu không lượt chấm S4 của hồ sơ ấy dừng.
  Glob tệp của nhóm đặt ở `nhan_dien.tep`.
- **Kho chạy Điều phối – Thợ:** nâng gói `dieu-phoi` lên `v2.37.0` trước khi mở đợt kế (mẫu LUAT mới chỉ vào đợt mở
  sau khi nhận); thợ của đợt đang chạy chờ khoá bằng lệnh `xin` in, không tự ghép `khoa/<tài nguyên>`.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node scripts/kiem-ban-cai.mjs --ref v2.37.0` (KC1) — dòng TỔNG KẾT ghi vào
hồ sơ `release-2-37-0`.

**crm** (nhận trước): năm trong sáu bản vá có gốc ở issue crm mở (#460, #463, #464, #467, #468), và Khuôn lõi có gốc ở
hồ sơ đã ký của crm — nhận theo các bước trên; kho khai bản đồ khuôn nên nối `executors.design.khuon`, khai
`nhan_dien.tep` hẹp (chỉ tệp ngăn) — số SAU của `khuon-doc-ban-do-that` trên bản sao crm: 0 báo oan.

**onehub-quy-hang** (nhận sau): kho tự dựng bộ đọc, răng và số đo bản đồ khuôn của riêng nó; trước khi bỏ mã trùng, đọc
giới hạn «cắt trước» ở «Ai bị ảnh hưởng» — mục `ngoai_le` không `khoi` của kho sẽ báo oan cho tới mốc kế. Năm bản vá
Điều phối – Thợ có gốc ở đợt `dau-chu-dong-vao` của kho này: nâng `KIT_TAG` lên `v2.37.0` trước đợt `dau-khach-nhap`.

**Năm dòng số của luật (c)**: chín vòng gộp trong cửa sổ (giờ VN). Định nghĩa giữ như mốc 2.36.0: làm-xong = commit
đưa hợp đồng sang `implemented` · ký = commit đầu đưa `status:` sang `signed-off` (hồ sơ máy thông thì lấy commit sang
`machine-cleared`) · gộp = commit đầu trên lối cha-đầu của nhánh chính có commit ký là tổ tiên. Dòng 2 đếm từ sổ quyết
định, phần `decided_by`/`decided_at` của `opportunity.md` và các commit cổng. Kho kit không có sổ sự kiện đợt. Dòng
4–5 lấy từ bảng vai trò của `usage-report.md`. Phút ghim lại lấy `wall_s` của các dòng `repin`/`repin-do` trong
`run-log.jsonl`, kể cả làn chung ghi ở `ra-co-ten-lam-va-trao`. Bảy hồ sơ T2 (trần 3), hai hồ sơ T3 (trần 4):
`pre-merge-doc-lib-theo-kit`, `chi-tep-vat-keo-xet-lai`.

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `va-design-floor-kho-lon-nhanh-chinh` (#465, T2) | 3 g 02 · 3 g 23 · 2 (lượt 1 REJECT: hai lỗi đo trong hợp đồng: ca CU-CI tự đỏ trên git ≥2.48, HONG-BON chỉ ghim chuỗi có mặt; máy sửa ca đo, vật giữ nguyên; lượt 2 PASS) | 2 / 0 (3): Đáng riêng («Mở vòng vá #460»), Bằng chứng; Phạm vi đi làn V | 0 | 130 324 · 54,2 / 32,8 / 13,0 | 55 · 56 = 111 |
| `pre-merge-doc-lib-theo-kit` (#466, T3) | 2 g 11 · 5 g 57 · 2 (lượt 1 REJECT: ca DV5 «lưới chỉ được thêm» đỏ vì hai dòng cũ của lưới bị sửa; máy thêm miễn trừ đích danh, vật giữ nguyên; lượt 2 PASS) | 3 / 0 (4): Đáng riêng («Mở vòng vá», câu hỏi kèm cắt 2.36.1), Phạm vi và Gate 1.5 gộp một chạm, Bằng chứng | **1** (lượt 1: DV5 là nghi thức của kho, vật không đổi) | 103 946 · 56,7 / 26,7 / 16,6 | 52 · 54 = 106; ghim lại sau chữ ký 74 + 119 |
| `quet-het-han-khong-moi-ky` (#469, T2) | 6 g 27 · 2 g 15 · 1 (PASS) | 2 + Đáng chung / 0 (3): Phạm vi (Hỏi-1), Bằng chứng | 0 | 43 366 · 55,4 / 27,2 / 17,3 | 62; ghim lại sau chữ ký 66 |
| `ten-may-mot-luat` (#471, T2, máy thông) | 10 g 17 · 3 g 52 · 3 (lượt 1 REJECT: E6 đỏ ở hàng đo tốc độ của ca cũ GT-07, vốn đỏ sẵn 2/3 lần trên nhánh chính khi máy tải nặng; vật giữ nguyên; lượt 2 REJECT: bản đồ lệch sau khi gộp nhánh chính, cộng P179; lượt 3 PASS, máy thông) | 1 + Đáng chung / 0 (3): Phạm vi; Bằng chứng máy thông, cửa veto mở mà không ai kéo lại | **2** (lượt 1: GT-07 chập chờn; lượt 2: bản đồ lệch + P179) | 145 692 · 68,2 / 16,0 / 15,7 | 110 · 61 · 51 = 222; ghim lại sau máy thông 53 (đỏ RT13) + 55 + 61 |
| `run-id-danh-sach-cho-phep` (#472, T2) | 13 g 05 · 3 g 09 · 4 (lượt 1 REJECT: ca cũ BG9 dùng mã `r-1`, luật mới coi là rác; máy sửa mẫu ca, vật giữ nguyên; lượt 2 BLOCKED: plugins vùng 2 chạy quá trần 600 s của công cụ; lượt 3 REJECT chỉ vì P179; lượt 4 PASS) | 1 + Đáng chung / 0 (3): Bằng chứng; Phạm vi đi làn V | **2** (lượt 2: trần 600 s; lượt 3: P179) | 141 161 · 62,1 / 20,9 / 17,0 | 51 · 62 · 52 · 50 = 215; ghim lại sau chữ ký 57 (đỏ RT13) + 65 |
| `chi-tep-vat-keo-xet-lai` (#474, T3) | 14 g 51 · 4 g 27 · 4 (lượt 1 REJECT: hai phát hiện trong hợp đồng (AC-4, AC-6) và năm bộ kiểm đỏ vì nghi thức của chính vòng; vật sửa; lượt 2 REJECT chỉ vì P161: một glob trần trong sổ quyết định; lượt 3 BLOCKED: mjs:2/3 quá 600 s, bị ngắt; lượt 3 thử lại PASS) | 2 + Đáng chung / 0 (4): Phạm vi và Gate 1.5 gộp một chạm (Hỏi-1), Bằng chứng | **2** (lượt 2: P161; lượt 3: trần 600 s) | 234 237 · 49,3 / 33,9 / 16,9 | 48 · 49 · 53 · 55 = 205; ghim lại sau chữ ký 67 |
| `khuon-loi` (#475, T2, vòng meta) | 3 g 49 · 1 g 38 · 3 (lượt 1 ra PASS nhưng mang bảy phát hiện trong hợp đồng: một dòng tự xưng không kiểm, năm chỗ thước không phân biệt vật đúng với vật sai; máy sửa; lượt 2 REJECT: hai phát hiện AC-7 «từ chối oan», cộng P179; vật sửa; lượt 3 PASS) | 2 / 0 (3): Đáng gộp vào Phạm vi một chạm (Hỏi-1 CỘNG, Hỏi-2), Bằng chứng | 0 | 220 551 · 28,1 / 52,6 / 19,3 | 53 · 52 · 52 = 157 |
| `khuon-doc-ban-do-that` (#476, T2) | 13 g 48 · 1 g 12 · 1 (PASS) | 3 / 0 (3): Đáng riêng («Vá trước»), Phạm vi, Bằng chứng | 0 | 54 389 · 42,3 / 39,3 / 18,5 | 59 |
| `sua-loi-dau-chu-dong-vao` (#478, T2) | 2 g 43 · 2 g 49 · 2 (lượt 1 REJECT: không eval nào đỏ; RT13 bắt tệp ca mới chứa chữ «signed-off» chưa khai; máy sửa fixture, vật giữ nguyên; lượt 2 PASS) | 1 / **1** (3): Bằng chứng; Phạm vi đi làn V; Đáng là lời giao từ phiên cắt mốc, không thẻ, không đếm · ngoài thiết kế: cho phép đưa PR khỏi nháp và gộp, sau chữ ký (bộ phân loại chặn lệnh) | **1** (lượt 1: RT13 là nghi thức của kho, vật không đổi) | 144 724 · 53,8 / 32,3 / 13,9 | 54 · 55 = 109; ghim lại sau chữ ký 51 |

- «Đáng chung» là một lượt Cổng Đáng mở bốn vòng vá #463, #464, #467, #468 (chủ kho trả lời «Mở cả bốn» ở phiên điều
  phối kit, 31/10).
- `khuon-loi` là vòng meta duy nhất của cửa sổ, chủ kho gọi tên ngày 01/11 (luật chiều rộng (b)). Lời giao vòng meta
  không đếm, như thẻ khởi tạo đợt ở 2.36.0. Tính thì thêm 1.
- Gộp chín hồ sơ: **1 218 390** out-token S4, vật 50,8 / tìm-lỗi 32,7 / tổng hợp 16,5 %; **1 246** phút S4 qua **22**
  lượt. Ghim lại sau chữ ký: **668** phút qua 10 làn ở 6 vòng, 2 làn đỏ vì RT13.
- Trung vị chín vòng: làm-xong → ký **6 g 27**, ký → gộp **3 g 09**. Ký chưa gộp: **0**.
- Gọi người: 17 trong thiết kế (tính riêng từng hồ sơ) + 1 Đáng chung + 1 ngoài thiết kế = **19 cho 9 kết quả gộp**
  (2,1 mỗi kết quả). Tính cả lời giao vòng meta thì 20. Lượt ngoài thiết kế đếm theo báo của phiên #478.
- Giờ máy cả vòng, kể cả phiên chính (dòng `gio-may` cuối của mỗi `run-log.jsonl`, chỉ để tham khảo): tổng 18,2 giờ
  máy · 44,2 giờ chờ · 2 256 165 out-token — tám vòng đầu; `sua-loi-dau-chu-dong-vao` không có dòng `gio-may`.

**Đọc số:**
- **Hạ tầng đốt 8 / 22 lượt (493 phút máy)**, so với 6 / 19 (336′) ở 2.36.0.
  - Theo nguyên nhân: P179 hai lượt (ten-may lượt 2 cùng bản đồ lệch, run-id lượt 3); trần 600 s của công cụ hai lượt
    (run-id lượt 2, chi-tep lượt 3); P161 một (chi-tep lượt 2); hàng tốc độ GT-07 chập chờn khi máy tải nặng một
    (ten-may lượt 1); ca DV5 đòi miễn trừ đích danh một (pre-merge lượt 1); RT13 bắt chữ trạng thái trong tệp ca mới một
    (sua-loi lượt 1).
  - P179 còn góp đỏ trong hai lượt có cả phát hiện trong hợp đồng (chi-tep lượt 1, khuon-loi lượt 2), không đếm.
  - P179 vẫn tái diễn sau khi hạt giống `docs/plans/2026-10-18-hat-giong-so-known-limits-thieu-hang-p179.md` chạm
    ngưỡng ở 2.36.0. Cửa sổ này không vòng nào sửa nó, và run-id lượt 4 còn cho thấy bộ chấm mang phát hiện cũ sang
    khi tệp đã đổi.
  - Trần 600 s là lớp mới của cửa sổ, sinh ra khi bốn vòng vá chấm song song và máy tải khoảng 11/14 lõi. Hạt giống:
    `docs/plans/2026-11-01-hat-giong-lenh-suite-chay-nen-may-giu.md`.
- **Ký → gộp tăng dần theo hàng đợi gộp.** Sáu vòng vá gộp nối tiếp: #465 23:13 → #466 02:32 → #469 07:30 → #471 12:59 →
  #472 16:16 → #474 18:14. Mỗi PR phải gộp nhánh chính vào nhánh rồi ghim lại sau PR trước: 11 lần gộp nhánh chính vào
  nhánh ở sáu PR, 617 phút ghim lại, ngang 11 lượt chấm.
  - Hai vòng gộp không qua hàng đợi (`khuon-loi`, `khuon-doc-ban-do-that`) có ký → gộp ≤ 1 g 38 và 0 lần ghim lại.
  - `sua-loi-dau-chu-dong-vao` ký sau #476 gộp: một lần gộp nhánh chính vào nhánh, ghim lại 51 phút, ký → gộp 2 g 49.
  - Vòng `chi-tep-vat-keo-xet-lai` của chính mốc này nhắm vào đoạn đó: PR chỉ sửa tệp chữ của hồ sơ thì thôi kéo xét
    lại. Cửa sổ này chưa đo được tác dụng vì nó gộp sau cùng trong sáu vòng vá.
- **Làm-xong → ký dài ở bốn vòng vá chạy song song tối 31/10** (ten-may 10 g 17, run-id 13 g 05, chi-tep 14 g 51,
  quet 6 g 27). Mỗi vòng có 6–9 giờ ngoài S4: chờ khoá máy, gộp nhánh chính giữa các lượt, sửa giữa lượt.
  - `khuon-doc-ban-do-that` 13 g 48 gần như toàn bộ là chờ người qua đêm (từ verified tới ký 12 g 48).
- **Gọi người: 1 lượt ngoài thiết kế** (2.36.0 có 3): phiên #478 xin chủ kho cho phép đưa PR khỏi nháp và gộp sau
  chữ ký, vì bộ phân loại của phiên chặn hai lệnh ấy — lượt sau chữ ký tính vào vòng. Không vòng nào vượt trần. Hai T3
  gộp Gate 1.5 vào Phạm vi, bốn vòng đi làn V hoặc máy thông ở một cổng, nên 19 lượt / 9 kết quả, thấp hơn trần thiết
  kế 29.
- **Dòng 4: tỉ phần vật lên 50,8 %** (39,5 % ở 2.36.0).
  - Ngoại lệ là `khuon-loi`: tìm-lỗi 52,6 %, lượt 1 có 8 tác tử phản bác. Đó cũng là vòng duy nhất mà khối tìm-lỗi
    đổi được vật (bảy phát hiện trong hợp đồng ở lượt 1).
  - Token S4 mỗi kết quả gộp: 135 377, so với 207 869 ở 2.36.0.
- **Làn đối chứng code cũ chạy được ở mọi lượt** (2.36.0: BLOCKED 10/19 lượt vì thiếu công cụ ghi tệp). Ngoại lệ là
  ba lượt của `ten-may-mot-luat` ghi «baseline không đo được» cho cả sáu eval. Làn bắt một eval xanh-cả-hai-phía
  (`quet-het-han-khong-moi-ky` E6, ca RT5). Đây là số đầu tiên cho thấy bản vá TC6 của 2.36.0 có tác dụng.
- **Thước ký → gộp của kit vẫn mù ở 8/9 vòng**: `do-gop.mjs` trả rỗng khi PR có commit sau chữ ký. Hạt giống
  `docs/plans/2026-10-25-hat-giong-do-gop-mu-khi-co-commit-sau-ky.md` vẫn chưa làm. Vòng đọc được duy nhất là
  `khuon-loi`: 98 phút, khớp số đếm tay 1 g 38. Bảng đọc tám vòng còn lại bằng tay theo đúng định nghĩa của tệp.

**Điều kiện tin cậy:**
- **(i)** `git diff --stat v2.36.0 eab2ca41 -- feature-loop/workflows/ feature-loop/agents/` ra KHÁC rỗng:
  `feature-loop/workflows/acceptance-verify.js` +27 / −3 qua hai commit — `c3849956` (+10 / −1, vòng
  `run-id-danh-sach-cho-phep`) và `cf9d4177` (vòng `sua-loi-dau-chu-dong-vao`).
  - Thay đổi: `docRid` nay xét mã lượt bằng danh sách cho phép (khối marker `RUN-ID-HINH`). Mã sai hình dạng thành
    rỗng, máy tự đúc mã mới, và eval không được mang sang nữa.
  - Đường finder → refute → REJECT không đổi thành phần. Thay đổi nằm ở xuất xứ và bước mang sang, và có ca hai
    chiều trong `tests/scripts/run-id-danh-sach-cho-phep.test.mjs`:
    - chiều đỏ: `RH1-do` (bản bỏ danh sách cho phép ghi «`»), ba đột biến mỗi cái nới đúng một vế, RH2, RH4, RH5;
    - chiều im / đối chứng dương: mã hợp lệ giữ nguyên (RH1, RH2), sổ do bản mới ghi vẫn mang E1 sang (vế (b) của
      RH5);
    - một nguồn: RH6, `carry-plan` rút luật từ khối marker.
  - `cf9d4177`: lời gọi người chấm ui-check mang `devServerUrl` (hay «config chưa khai dev_server.url»), và các người
    chấm ui-check chạy lần lượt. Đường finder → refute → REJECT không đổi thành phần. Ca hai chiều:
    `tests/workflows/ui-check-tuan-tu.test.mjs` và `tests/scripts/s4-args-dev-server.test.mjs`, chiều đỏ ở commit ca
    đứng trước mọi commit vật (sổ quyết định của hồ sơ, dòng S3).
  - `feature-loop/agents/` không đổi.
  - Ngoài phạm vi của (i) nhưng chạm đầu vào S4: `s4-args` dừng khi hồ sơ chạm vùng một nhóm khuôn mà thiếu eval khuôn
    (KL-11, `khuon-loi`, chỉ ở kho khai bản đồ).
- **(ii)** Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0**. Các lỗi đo trong hợp đồng đều bị bắt ngay trong lượt,
  trước khi tới người: `va-design-floor-kho-lon-nhanh-chinh` (CU-CI, HONG-BON), `khuon-loi` (năm chỗ thước và một dòng
  tự xưng), `chi-tep-vat-keo-xet-lai` (E1–E6 tự đếm chính mảng, luôn n/n).

**Dự báo năm dòng cho thay đổi của mốc này:**
- 1 ↓ ký → gộp: PR chỉ chạm tệp chữ của hồ sơ thôi kéo xét lại (`chi-tep-vat-keo-xet-lai`), nên ít làn ghim lại hơn.
- 2 ↓ ở kho lớn: thẻ máy thông thôi mời ký nhầm khi bộ quét hết hạn (`quet-het-han-khong-moi-ky`, đo 7/7 thẻ crm).
- 3 ↓: lệnh design-floor hết hỏng ở kho lớn và kho có nhánh chính mang tên khác; lưới trước-gộp đọc thư viện theo bản
  cài kit.
- 4 ↑ nhẹ ở kho khai bản đồ khuôn: thêm một eval khuôn cho mỗi hồ sơ chạm vùng nhóm. Cũng ↑ nhẹ ở kho có sổ cũ mang mã
  lượt sai, vì eval ở đó chạy lại thay vì mang sang.
- 5 ↑ nhẹ, cùng hai lý do ở dòng 4; một phần bù lại nhờ ít làn ghim lại. Thêm ↑ ở hồ sơ có từ hai eval ui-check, khi
  khối ui chạy lần lượt dài hơn khối lệnh máy.
- 2 ↓ ở kho chạy Điều phối – Thợ: hàng thôi kẹt vì `sau` trỏ slug, khoá thôi phải nhả tay (đo ở đợt
  `dau-chu-dong-vao`: 5 hàng kẹt, 4 lần nhả tay, 3 lần đứng 10–11′).

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `node scripts/hieu-chuan-moc.mjs --root .`
(03/11). **N không tăng so với mốc 2.36.0 (vẫn 1), nên dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.36.0 — 30/10/2026

Mốc **tinh chỉnh sau hai đợt thử** (đợt `tinh-chinh-2610`): sửa những gì hai kho tiêu thụ vấp sau 2.34.0 và 2.35.0 —
giám sát của đợt bị báo «không có nhịp sống» khi đang chạy, lệnh của đợt ghi nhầm hàng, gộp nhánh chính dừng ở hai tệp
sinh, kiểm bản cài đọc lệch tài liệu thành ĐỎ, đường nền đỏ «THIẾU» với tệp kịch bản có thật, làn đối chứng của lượt
chấm không chạy dòng nào. Chủ kho giao từ đầu đợt: đủ các hàng gộp thì cắt bản. Có **sáu hồ sơ được ký** — tập đối
chiếu bằng `scripts/rel-cua-so.sh` (AC-4 của hồ sơ mốc): `danh-thuc-doc-nhip-dung-ma` (TC1, #419),
`cong-cu-xet-tep-ton-tai` (TC5, #447), `kiem-ban-cai-loi-sua-chay-duoc` (TC4, #448), `lenh-dot-ghi-dung-hang` (TC2,
#449), `doi-chung-chay-duoc` (TC6, #450), `tep-sinh-khong-chan-gop` (TC3, #452). Ngoài vòng: #443 (dòng KC1 của 2.35.0) ·
#444 (gói đợt `tinh-chinh-2610`). Lộ trình DFK (#446) chưa gộp, mốc không chờ. Kho chờ nhận: `invest` trước, `crm` sau.
Mốc đi **làn V**, không dựng răng mới. Năm gói `acceptance-gate`, `feature-loop`, `dieu-phoi`, `road-map`, `tri-thuc`
cùng lên `2.36.0` (`acceptance-gate`, `feature-loop`, `dieu-phoi` đổi vật; `road-map`, `tri-thuc` chỉ đổi số);
`diagram-design` giữ `2.7.1`. Thẻ `v2.36.0` gắn vào commit gộp PR mốc.

**Vì sao 2.36.0, không 2.35.1** (minor; chủ kho gọi đợt là «bản vá»): theo nếp «minor cho bề mặt mới» (tiền lệ
2.33.1 khai thẳng chỗ lệch nếp ấy), đợt này có bề mặt mới, không gãy đường đọc-cũ — lệnh `hang chay-lai` của gói
`dieu-phoi`, `hang them` nhận mã hay slug của lộ trình, khối bật theo lựa chọn `GITATTR-TEP-SINH` (hai dòng
`.gitattributes` + driver gộp `tep-sinh`), khoá `ma_app` của tệp nhịp và `phien_cli` của vai giám sát. Kho không khai
thuộc tính thì gộp như cũ; vai và tệp nhịp đời trước đọc ra y như trước. Bốn đổi hành vi chạm kho đang dùng, khai thẳng
ở «Ai bị ảnh hưởng» dưới: đơn `xin s4` không cờ lấy slug của hàng đang chấm (từ chối khi hai hồ sơ cùng bậc); bộ phát
lịch tính hồ sơ `T1` trên nhánh chính là đã gộp; thư mục hồ sơ không tệp nào biến khỏi bản đồ và trang lộ trình; làn
đối chứng của lượt chấm nay chạy thật nên thẻ Cổng Bằng chứng có thể mang cột «xanh cả hai phía».

### Đánh thức đọc nhịp sống bằng đúng mã phiên (hồ sơ `danh-thuc-doc-nhip-dung-ma`, hàng TC1, T2)

Gốc: onehub-invest/_acceptance/lo-trinh-2310/ — đợt Điều phối – Thợ `dieu-phoi-dot0-cam-mau` (23–26/10) và đợt crm
`lo-trinh-tin-hieu` (19–20/10) cùng vấp: lịch 30′ gần như lần nào cũng trả `bao-chu-kho` «giám sát không có nhịp sống»
khi giám sát đang chạy.

- **Vật:** đánh thức và chẩn đoán đọc nhịp sống của giám sát bằng đúng mã phiên mà hook ghi — hook tự khai mã app
  (`ma_app` trong `song/<mã CLI>.json`, từ `CLAUDE_CODE_HOST_SESSION_ID`), vai tự ghi mã CLI (`phien_cli` trong
  `vai.json`, từ `CLAUDE_CODE_SESSION_ID`); phiên giám sát mở trước khi nạp gói được nói ra đúng tên («hook của gói
  chưa nạp trong phiên này», `hook_thieu`). Vai một mã và tệp nhịp đời trước cho đầu ra giống từng byte bản trước;
  vai chỉ mã app mà nhịp chưa mang mã app → một dòng vàng ở `chan-doan`, mã thoát không đổi.
- **Lời dặn:** `--phien` ở `tiep-tuc`, `ban-giao`, `mo-dot` là mã app (`local_…`); máy tự ghi mã CLI; ngoài app dùng mã
  CLI.
- **Giới hạn đã khai:** 5 mục chọn ở Cổng Bằng chứng 26/10 và 11 mục chọn ở Cổng Bằng chứng 29/10, ở Notes hợp đồng —
  đáng nhớ nhất: Ngoài-1 «Phiên giám sát từng có hook rồi gói bị nâng hay gỡ giữa phiên vẫn được coi là còn hook, nên
  chủ kho nhận lời báo «chạy lại vai giám sát» thay vì «mở phiên mới».» và Ngoài-10 «Sau khi gộp, vòng nào sửa thân một
  ca kiểm thử điều phối cũ sẽ gặp CI đỏ cho tới khi ghi thêm dòng vào sổ của hồ sơ này.»

### Lệnh của đợt ghi đúng hàng (hồ sơ `lenh-dot-ghi-dung-hang`, hàng TC2, T2)

Gốc: onehub-invest/_acceptance/lo-trinh-2310/ — đợt Điều phối – Thợ `dieu-phoi-dot0-cam-mau` (25–26/10): khoá s4 ghi
slug của hàng kế, `hang them F12` thêm hàng
slug `f12`, và không có lệnh ngược của `hang nghi` — giám sát sửa tay `hang-viec.json` trong khoá.

- **Vật:** đơn xin s4 không cờ mang slug của hàng đang chấm, `hang them` nhận mã hay slug của lộ trình và thêm hàng mang
  đúng slug và mã, và một dãy đã nghỉ chạy lại được bằng `hang chay-lai` — không còn sửa tay `hang-viec.json`.
- **`xin`:** slug theo thứ tự `--slug` → hồ sơ đang chấm (`implemented`, `verified`) → hồ sơ đã thông chưa gộp →
  `tiep`; hai hồ sơ cùng bậc → từ chối, in tên từng hồ sơ và lời dặn `--slug`, không ghi đơn. `xin ghim-lai` và `xin
  merge` bỏ bậc đang chấm; `xin duong-nen` giữ lối `tiep`.
- **`hang them <mã|slug>`:** tra `hang-viec.json` → tệp lộ trình của nguồn hàng theo mã rồi theo slug (hàng thêm mang
  `slug`, `ma` và vùng của hàng ấy) → đối số đã có dạng slug thì giữ nguyên → chỉ câu tự do mới suy slug.
- **`hang chay-lai <dãy>`** — lệnh ngược của `hang nghi`: gỡ khoá `nghi`, một dòng Nhật ký, một sự kiện `doi-ke-hoach`
  kiểu `chay-lai`; dãy chưa nghỉ thì không làm gì.
- **Bộ phát lịch** tính hồ sơ `risk_tier: T1` có trên nhánh chính là đã gộp — hồ sơ T1 không qua cổng nên giữ `draft`
  mãi (mục c5 của M5 ở kit #308, Hỏi-1 ở Cổng Phạm vi).
- **Giới hạn đã khai:** 1 mục chọn ở Cổng Bằng chứng 30/10, ở Notes hợp đồng: Ngoài-2 «Ở kho ghi mức rủi ro T1 có ngoặc
  kép hay chữ thường, hồ sơ T1 đã gộp vẫn bị lịch coi là đang làm nên dãy không tiến tiếp, và không có cảnh báo; kho
  viết `T1` chuẩn không bị.»

### Gộp nhánh chính không dừng ở hai tệp sinh (hồ sơ `tep-sinh-khong-chan-gop`, hàng TC3, T2)

Gốc: onehub-invest/_acceptance/lo-trinh-2310/ — đợt Điều phối – Thợ `dieu-phoi-dot0-cam-mau` (25–26/10) gần như mỗi
lần gộp xung đột ở hai tệp sinh; kho thứ nhất là crm 16/10 (PR #432 gộp lại ba lần trong một giờ).

- **Vật:** gộp nhánh chính vào nhánh PR không dừng ở `PRODUCT-MAP.md` hay `LO-TRINH.html` ở kho đã bật, và bản vẽ sai
  sau gộp vẫn bị `--check` bắt. **Bật theo lựa chọn** — khối máy đọc `GITATTR-TEP-SINH` ở GUIDE: hai dòng
  `PRODUCT-MAP.md merge=tep-sinh` · `LO-TRINH.html merge=tep-sinh` vào `.gitattributes`, và `git config
  merge.tep-sinh.driver true` một lần trên MỖI bản clone. Driver giữ bản của nhánh đang đứng; vẽ lại bằng `node
  scripts/product-map.mjs --root .` rồi commit. Xung đột ở tệp nguồn vẫn dừng như thường. Kit tự bật.
- **Thư mục hồ sơ không tệp nào** (git không giữ được) không vào bản đồ và trang lộ trình (mục c2 của M5 ở kit #308,
  Hỏi-1 ở Cổng Phạm vi).
- **Giới hạn khai:** «PR cắt trước khi `.gitattributes` có hai dòng vẫn xung đột ở lần gộp đầu (git đọc thuộc tính ở
  nhánh đang đứng); bản clone chưa chạy lệnh cấu hình xung đột như cũ; trên web GitHub PR vẫn báo xung đột ở tệp sinh
  (forge không chạy driver máy) — cố ý, giữ lưới của forge; PR chạm hồ sơ vẫn gộp nhánh chính vào và vẽ lại mỗi lần
  nhánh chính dời (chỉ hết dừng gỡ tay)» — và 3 mục chọn ở Cổng Bằng chứng 30/10, ở Notes hợp đồng — đáng nhớ nhất:
  Ngoài-2 «Thư mục rỗng sót lại trùng đúng tên một hàng lộ trình vẫn làm trang báo hàng đó hỏng và bước kiểm bản vẽ
  đỏ; xoá thư mục ấy là hết.»

### Kiểm bản cài sau thẻ có lối sửa chạy được (hồ sơ `kiem-ban-cai-loi-sua-chay-duoc`, hàng TC4, T2)

Gốc: onehub-invest/_acceptance/nang-kit-2-34-0/ — lần nhận 2.34.0 (25/10) vấp ba chỗ của lệnh kiểm bản cài ở chế độ
máy thật: lệch chỉ ở ba tệp không chạy sau thẻ đọc thành ĐỎ; bản clone thiếu thẻ chỉ nói «ref không có»; lời khuyên
cho bản ghi cây phụ không chạy được.

- **Vật:** kiểm bản cài sau thẻ phân biệt lệch mã với lệch chỉ ở tệp không chạy (`docs/**`, `_acceptance/**`,
  `LO-TRINH.html`, tính theo đường từ gốc kho), chỉ lệnh lấy thẻ khi bản clone thiếu thẻ, và in cho mỗi bản ghi cây phụ
  lệch số một lối sửa chạy được.
- **Giới hạn đã khai:** 15 mục chọn ở Cổng Bằng chứng 29/10, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-1 «Khi một gói đã
  bị gỡ hay đổi tên khỏi chợ, lệnh kiểm vẫn khuyên nâng bản ghi gốc của cây phụ rồi chạy lại — việc không làm được — và
  không nói thẳng gói không còn trong chợ.» và Ngoài-7 «Lệnh kiểm có thể báo lỗi ngay sau khi đã in ĐẠT nếu bước dọn
  thư mục cấu hình tạm của nó gặp trục trặc; bản cài vẫn nguyên.»

### Chân công cụ của đường nền xét tệp có tồn tại (hồ sơ `cong-cu-xet-tep-ton-tai`, hàng TC5, T2)

Gốc: khuôn kit của `executors.design.ui_check` là một đường tệp `.js` không có quyền chạy, nên kho nào ghim đường thật
cho khoá ấy thì chân đỏ «THIẾU» ở mọi dãy dù tệp có trên đĩa (lần nhận 2.34.0 của một kho tiêu thụ, 25/10; tái hiện trên
kit `45e9f2cf` — hạt giống `docs/plans/2026-10-26-hat-giong-muoi-loi-kit-tu-dot-cam-mau-onehub-invest.md` mục 4).

- **Vật:** chân `cong_cu` của đường nền xét một từ đầu là đường tệp kịch bản theo việc tệp có tồn tại, không theo quyền
  chạy, và vẫn đỏ đúng tên khi chương trình hay tệp vắng (khối marker `CONG-CU-DUONG-TEP` của
  `feature-loop/scripts/duong-nen.mjs`). Khuôn `${CLAUDE_PLUGIN_ROOT}/…` vẫn bỏ tra với một dòng stderr như trước.
- **Giới hạn đã khai:** 2 mục chọn ở Cổng Bằng chứng 29/10, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-2 «Bảng mô tả bốn
  chân trong khuôn đường nền giao cho kho tiêu thụ vẫn tả luật cũ của chân công cụ.» Ngoài-3 thành hạt giống
  `docs/plans/2026-10-29-hat-giong-ten-tran-kich-ban-goc-kho.md`.

### Làn đối chứng của lượt chấm chạy được (hồ sơ `doi-chung-chay-duoc`, hàng TC6, T2)

Gốc: từ 23/10 đề bài làn đối chứng S4 bảo tác tử «dùng công cụ ghi tệp (Write)», mà vai ấy chạy bằng loại tác tử
`feature-loop:cham-lenh` chỉ có Bash, Read, Grep, Glob — mọi lượt chấm ở mọi kho ra «No such tool available: Write»,
đối chứng không chạy dòng nào (kho tiêu thụ báo trên 2.35.0; kit: FL5, `_acceptance/design-floor-moc-s3-s4/`).

- **Vật:** bước đối chứng của lượt chấm S4 chạy lại các lệnh máy trên commit gốc và phân loại được eval xanh cả hai
  phía, không còn BLOCKED vì tác tử đối chứng thiếu công cụ ghi tệp. Kit sinh sẵn LỆNH GHI tệp kịch bản (heredoc + dấu
  kiểm), tác tử chỉ gọi Bash; tác tử chấm vẫn không cầm bút. Lệnh ghi chép lệch một byte hay thiếu một dòng → đối chứng
  bị loại, không chạy nhầm.
- **Giới hạn khai:** «Bộ canh lệnh của Claude Code đọc cả thân heredoc thì bước ghi bị từ chối — làn rơi về «chưa chạy
  dòng nào», thẻ Cổng 2 nói ra (cờ đối chứng có sẵn). Ngưỡng mở lại: ≥1 lượt chấm sau bản này có dòng
  `baseline-khong-do` mang chữ từ chối của bộ canh hay của móc điều phối.» — và 12 mục chọn ở Cổng Bằng chứng 30/10, ở
  Notes hợp đồng — đáng nhớ nhất: Ngoài-6 «Khi môi trường chặn ghi kịch bản, báo cáo lượt chấm đổ lỗi cho tác tử và
  giấu mất dòng lỗi thật; người đọc phải xem nhật ký để chẩn đoán.»

### Ngoài vòng

- **Dòng KC1 của 2.35.0** (#443): kiểm bản cài sau thẻ `v2.35.0` — ĐẠT 8/8.
- **Gói đợt `tinh-chinh-2610`** (#444): hàng việc, cấu hình và luật riêng của đợt.
- **Đo giờ máy bỏ lời nhắn tự sinh** (sửa trong hồ sơ mốc, lượt chấm 1 đỏ ở ca `GM-6-that`): `scripts/do-vong.mjs` không
  cộng token của lời nhắn model `<synthetic>` mà Claude Code tự sinh (thông báo hạn mức, ngắt lượt); mốc thời gian của nó
  vẫn vào giờ máy. Ca hai chiều `GM-6-do5` trong `tests/scripts/lo-trinh-gio-may.test.mjs`.

**Ai bị ảnh hưởng:**

- Kho có đợt Điều phối: giám sát mở trong app không còn bị báo «không có nhịp sống» khi đang chạy; giám sát mở trước
  khi nạp gói nhận lời «mở phiên mới». Đơn `xin s4` không cờ nay lấy slug của hàng đang chấm thay vì hàng kế — hai hồ sơ
  cùng bậc thì lệnh từ chối và đòi `--slug`. Hồ sơ `T1` trên nhánh chính được tính là đã gộp, nên dãy tiến tiếp thay vì
  đứng chờ.
- Kho có thư mục `_acceptance/<x>/` rỗng (không tệp nào) trên đĩa: thư mục ấy biến khỏi `PRODUCT-MAP.md` và trang lộ
  trình — bản vẽ trên máy nay khớp bản clone sạch.
- Mọi kho chạy lượt chấm S4: làn đối chứng chạy thật, nên lượt chấm có thêm vài lệnh trên commit gốc (phút máy ↑ nhẹ) và
  thẻ Cổng Bằng chứng có thể liệt eval «xanh cả hai phía» (không phân biệt được vật mới với vật cũ).
- Kho ghim đường tệp kịch bản cho một executor: chân `cong_cu` của đường nền thôi đỏ «THIẾU» oan.
- Kho chạy `kiem-ban-cai.mjs --may` sau khi nhận: lệch chỉ ở tài liệu và hồ sơ là vàng, không ĐỎ; bản ghi cây phụ lệch
  số có lệnh sửa in sẵn.

**Đường đọc-cũ:** kho không khai hai dòng thuộc tính → gộp như cũ; vai một mã và tệp nhịp đời trước → đầu ra giống từng
byte bản trước; đơn có `--slug` và đơn không cờ khi dãy không có hồ sơ chấm được → như cũ; `hang them` với câu tự do →
như cũ.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI:** chép lại từ thẻ `v2.36.0` hai tệp `lib/workspace-record.cjs` và `scripts/product-map.mjs` (CÙNG
  NHAU — bản đồ mới gọi hàm mới của bộ đọc hồ sơ), và `scripts/lo-trinh.mjs` CHỈ khi kho khai `lo_trinh` (nhãn
  `[only-if-declared: lo_trinh]`). Các tệp còn lại giống từng byte `v2.35.0`. Sau khi chép, chạy `node
  scripts/product-map.mjs --root .` rồi commit nếu kho có thư mục hồ sơ rỗng.
- **Máy dev: cài các gói theo ĐÚNG THẺ `v2.36.0` ở MỌI phạm vi** — kể cả `dieu-phoi`, `tri-thuc` nếu dùng — rồi kiểm
  `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v2.36.0 --root <bản clone kit đã git fetch
  --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI (hook của `dieu-phoi` nạp lúc mở phiên).
- **Lệnh trỏ bộ đệm có số** (`…/acceptance-gate/2.35.0/scripts/…`) trong `_acceptance/config.yaml` phải đổi số — hay
  tốt hơn, đổi sang đường không số (GUIDE §5.3).
- **Tuỳ chọn — gộp không dừng ở tệp sinh:** chép hai dòng của khối `GITATTR-TEP-SINH` (GUIDE) vào `.gitattributes` của
  kho và chạy `git config merge.tep-sinh.driver true` trên mỗi bản clone.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node scripts/kiem-ban-cai.mjs --ref v2.36.0` (KC1) — dòng TỔNG KẾT ghi vào
hồ sơ `release-2-36-0`.

**invest** (đang ở 2.35.0): năm trong sáu hồ sơ có gốc ở lần nhận và đợt của kho này (TC1–TC5) —
nhận theo các bước trên; kho khai `lo_trinh` nên chép cả ba tệp; bật khối `GITATTR-TEP-SINH` nếu muốn hết dừng gỡ
tay ở hai tệp sinh. Thí điểm nền thiết kế bậc M1 của 2.35.0 không đổi.

**crm** (nhận sau invest): như trên — kho khai `lo_trinh`, chép cả ba tệp.

**Năm dòng số của luật (c)** — sáu vòng gộp trong cửa sổ (giờ VN). Cùng định nghĩa mốc 2.35.0: làm-xong = commit đưa
hợp đồng sang `implemented` · ký = commit đầu đưa `status:` sang `signed-off` · gộp = commit đầu trên lối cha-đầu của
nhánh chính có commit ký là tổ tiên. Dòng 2 đếm từ sổ quyết định, commit cổng, Nhật ký và sổ sự kiện của đợt. Dòng 4–5
từ bảng vai trò của `usage-report.md`. Cả sáu hồ sơ T2 (trần 3).

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `danh-thuc-doc-nhip-dung-ma` (TC1) | 4 g 41 · 73 g 25 ‡ · 5 (lượt 1 REJECT: phép đo AC-8 dò chuỗi thay vì quan hệ; lượt 2 REJECT chỉ vì bộ ca của kho; lượt 3 PASS → ký 26/10; lượt 4 REJECT sau khi mở lại: bản đồ lệch; lượt 5 PASS → ký lại 29/10) | 1 + Đáng chung / **2** (3) — trong: Bằng chứng 26/10; Phạm vi làn V; ngoài: «Sửa, chấm lại» sau làn ghim lại đỏ, Bằng chứng ký lại | **2** (lượt 2: P179 + dọn thư mục tạm; lượt 4: bản đồ lệch, vật không đổi) | 282 648 · 45,2 / 31,6 / 23,2 | 78 · 82 · 69 · 51 · 49 = 329; ghim lại sau chữ ký 84 + 58 (đỏ) |
| `cong-cu-xet-tep-ton-tai` (TC5) | 5 g 34 · 3 g 07 · 2 (lượt 1 PASS kèm một lỗi đo trong hợp đồng, máy sửa; lượt 2 PASS) | 1 + Đáng chung / 0 (3) — Phạm vi làn V; Bằng chứng | 0 | 97 578 · 51,7 / 29,4 / 18,9 | 49 · 49 = 98; ghim lại sau chữ ký 46 |
| `kiem-ban-cai-loi-sua-chay-duoc` (TC4) | 9 g 04 · 3 g 28 · 3 (lượt 1 REJECT: bộ ca sập ở bước dọn thư mục tạm, vật sửa; lượt 2 REJECT chỉ vì P179; lượt 3 PASS) | 1 + Đáng chung / 0 (3) — Phạm vi làn V; Bằng chứng | **1** (lượt 2, P179) | 243 641 · 30,4 / 51,4 / 18,2 | 68 · 47 · 50 = 165; ghim lại sau chữ ký 47 |
| `lenh-dot-ghi-dung-hang` (TC2) | 12 g 12 · 0 g 47 · 3 (lượt 1 REJECT: P161 và RT13 vì chữ của vật, vật sửa; lượt 2 REJECT chỉ vì P179; lượt 3 PASS) | 2 + Đáng chung / 0 (3) — Phạm vi (Hỏi-1), Bằng chứng | **1** (lượt 2, P179) | 235 489 · 30,9 / 49,5 / 19,6 | 44 · 49 · 46 = 139 |
| `doi-chung-chay-duoc` (TC6) | 17 g 23 · 3 g 38 · 3 (lượt 1 REJECT: P161 vì câu trích sổ, vật không đổi; lượt 2 REJECT chỉ vì P179; lượt 3 PASS) | 2 / 0 (3) — Đáng riêng 29/10, Bằng chứng; Phạm vi làn V | **2** (lượt 1 P161 · lượt 2 P179) | 244 832 · 39,2 / 45,4 / 15,4 | 43 · 64 · 48 = 155; ghim lại sau chữ ký 81 (ngắt) + 70 |
| `tep-sinh-khong-chan-gop` (TC3) | 5 g 07 · 0 g 45 · 3 (lượt 1 REJECT: P123 — bộ quét vào phiên lệch bản đồ, vật sửa; lượt 2 REJECT: ca cũ ghim đúng hành vi AC-6 đổi → dừng-vá; lượt 3 PASS) | 2 + Đáng chung / **1** (3) — trong: Phạm vi (Hỏi-1, Hỏi-2), Bằng chứng; ngoài: dừng-vá (chủ kho chọn «Đổi khuôn») | 0 | 143 026 · 50,2 / 32,0 / 17,8 | 44 · 51 · 49 = 144 |

‡ TC1 ký hai lần: lần đầu 26/10 (trước thẻ `v2.35.0`, nên bảng 2.35.0 không đếm, và dòng «Ký chưa gộp: 0» của 2.35.0
đúng ra là 1); 29/10 gộp nhánh chính 2.35.0 làm một ca của TC1 đỏ ở làn ghim lại, chủ kho chọn «Sửa, chấm lại», hồ sơ
về `implemented`, chấm lượt 4–5, ký lại và gộp cùng ngày. Đọc theo chu kỳ hai: làm-xong → ký 4 g 29 · ký → gộp 0 g 54.
«Đáng chung» = một lượt Cổng Đáng cho TC1–TC5 (26/10); TC6 có Cổng Đáng riêng (29/10). Gộp sáu hồ sơ: 1 247 214
out-token, vật 39,5 / tìm-lỗi 41,4 / tổng hợp 19,0 %; 1 030 phút S4 qua 19 lượt (bỏ phần lượt 1–3 của TC1 nằm trong
cửa sổ 2.35.0: 1 068 565 out-token, 801 phút). Trung vị sáu vòng: làm-xong → ký **7 g 19**, ký → gộp **3 g 18** (đọc TC1
theo lần ký lại: 2 g 01). Ký chưa gộp: 0. Gọi người: 9 trong thiết kế + 1 Đáng chung + 3 ngoài (TC1 ×2, TC3 ×1) = 13
cho 6 kết quả gộp (thẻ khởi tạo đợt 29/10 không đếm; tính thì 14).

**Đọc số:** **hạ tầng đốt 6 / 19 lượt (336 phút máy)** — bốn lượt vì P179 (sổ known-limits thiếu hàng cho đề xuất của
lượt trước: TC1, TC4, TC2, TC6), một vì P161 (câu trích sổ, TC6), một vì bản đồ lệch (TC1). P179 lặp bốn lượt trong cửa sổ này
(sau ba lần qua hai cửa sổ trước) và là khoản lớn nhất của dòng 3 — hạt giống `docs/plans/2026-10-18-hat-giong-so-known-limits-thieu-hang-p179.md`
đã chạm ngưỡng; là chỗ cắt cho cửa sổ kế. Làm-xong → ký dài ở TC6 và TC2 chủ yếu là chờ người qua đêm (verified → ký
9 g 42 và 5 g 14). Ký → gộp 3–3,6 giờ ở TC4, TC5, TC6 do ghim lại sau chữ ký khi PR khác gộp trước (6 lần ở 4 vòng, 386
phút máy) — TC3 (vòng này) giảm phần gỡ tay ở tệp sinh, chưa giảm lần ghim lại. TC1 và TC3 vượt trần 3 khi tính Đáng
chung, đều vì lượt ngoài thiết kế (một mở lại sau khi bản 2.35.0 đổi nghi thức dưới chân hồ sơ đã ký, một dừng-vá).
**Làn đối chứng code cũ BLOCKED ở 10 / 19 lượt** («No such tool available: Write»), chỉ 2 lượt đo thật — đúng lỗ mà TC6
đóng. **Điều kiện tin cậy:** (i) `git diff v2.35.0 <cây mốc> -- feature-loop/workflows/ feature-loop/agents/` KHÁC rỗng
— `acceptance-verify.js` đổi ở làn đối chứng (TC6: kit sinh sẵn lệnh ghi, tác tử chỉ gọi Bash); đường finder → refute →
REJECT không đổi thành phần, và đổi kèm ca cả hai chiều (đỏ DC3a/c/d, DC6b/c, DC7b/c/e, DC8b, DC9c/d · im DC3b, DC2a/b,
DC4a, DC5a/b, DC7a, DC8a, DC9b trong `tests/workflows/doi-chung-chay-duoc.test.mjs`); (ii) lượt chấm sai do
phép-đo-tự-dối giữa hai mốc: 0 (hai lỗi đo trong hợp đồng ở TC1 và TC5 bị bắt ngay trong lượt).

**Dự báo năm dòng cho thay đổi của mốc này:** 1 ↓ ký → gộp ở kho bật `GITATTR-TEP-SINH` (gộp lại tại máy không dừng gỡ
tay) và ở kho có đợt (dãy T1 không đứng chờ, lệnh xin ghi đúng hàng) · 2 ↓ (đánh thức thôi báo «giám sát không có nhịp
sống» oan; dãy nghỉ chạy lại không cần sửa tay) · 3 ↓ (kiểm bản cài không đọc lệch tài liệu thành ĐỎ; đường nền thôi đỏ
«THIẾU» oan) · 4 ↑ nhẹ (làn đối chứng chạy thật: thêm lệnh trên commit gốc) · 5 ↑ nhẹ (cùng lý do).

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .` (30/10).
**N không tăng so với mốc 2.35.0 (vẫn 1) — dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.35.0 — 29/10/2026

Mốc mang **nền thiết kế** (đợt `design-floor-2710`, FL1–FL5): lõi gọn Design OS vendored vào kit, nối vào vòng ở S0,
S1, cuối S3 và S4, chặn theo bậc M0–M3 của kho; cùng cờ chặt tuỳ chọn của design-gate, vùng giao việc đi từ cắt lượt
(đề bài #430 «toàn đợi ghim») và khung đợt định vị (ADR 0027 bước a–b). Chủ kho 28/10: «Chốt danh sách gom cho bản
2.35.0: FL1–FL5, vùng giao việc, vòng bộ đếm «cần anh» + khung đợt định vị, và TC1 (#419) nếu kịp ký. Cắt bản khi vòng
khung đợt gộp.» TC1 chưa ký nên không vào. Có **tám hồ sơ được ký** — tập đối chiếu bằng `scripts/rel-cua-so.sh` (AC-4
của hồ sơ mốc): `design-gate-che-do-chat` (#413), `design-floor-vendor-va-ban-va-a` (FL2, #427),
`design-floor-ban-va-b-c-d` (FL3, #429), `design-floor-moc-s0-s1` (FL4, #433), `design-gate-khong-do-duoc-ba-nguyen-nhan`
(FL1, #434), `design-floor-moc-s3-s4` (FL5, #438), `vung-giao-viec-tu-cat-luot` (#436), `khung-dot-dinh-vi` (#440). Ngoài
vòng: #435 (ADR 0027) · #439 (báo cáo đóng đợt) · #421 (hợp đồng nhập của design-floor) · #422, #424, #425, #426, #428,
#431, #437 (kế hoạch, cắt lượt, mốc của đợt) · #432 (đề bài vùng giao việc) · #416 (Cổng Đáng một ô) · #414, #420 (hạt
giống, ghi chép) · #423 (bật tầng tri thức của chính kit) · #412 (dòng KC1 của 2.34.0). Kho chờ nhận: `invest` trước
(thí điểm nền thiết kế ở bậc M1), `crm` sau. Mốc đi **làn V**, không dựng răng mới. Năm gói `acceptance-gate`,
`feature-loop`, `dieu-phoi`, `road-map`, `tri-thuc` cùng lên `2.35.0` (`acceptance-gate`, `feature-loop`, `dieu-phoi` đổi
vật; `road-map`, `tri-thuc` chỉ đổi số); `diagram-design` giữ `2.7.1`. Thẻ `v2.35.0` gắn vào commit gộp PR mốc.

**Vì sao 2.35.0** (minor): bề mặt mới, không gãy đường đọc-cũ — lệnh `design-floor-*` và khoá `executors.design.floor`,
khối cấu hình `design_floor`, cờ `--require-measured` của design-gate, lệnh `hoi` / `hoi-xong` và `xem --khung` của gói
`dieu-phoi`, khoá `muc_tieu` của gói đợt, khoá `vung` của hàng lộ trình. Kho không khai `design.surface_globs` là M0 và
không thấy gì đổi; vắng cờ thì design-gate giữ mọi mã thoát. Ba đổi hành vi chạm kho đang dùng, khai thẳng ở «Ai bị
ảnh hưởng» dưới: kho đã khai `design.surface_globs` thành M1 và thấy dòng bậc ở S0; «cần anh» lớn hơn ở kho có câu
giám sát; `p0_count` của chế độ dom không còn đếm phát hiện không đo được.

### Lõi Design OS vendored và bản vá A (hồ sơ `design-floor-vendor-va-ban-va-a`, hàng FL2, T3)

Gốc: acceptance-gate-kit/_acceptance/design-floor-hop-dong-nhap/ — bước 1 giao hợp đồng nhập, tệp khoá và bộ đo lấy mã
upstream qua mạng; DF-07/DF-08 đỏ vì `ui gate` và `ui autofix --write` ghi sổ sự kiện vào `design/` gần nhất. Vòng này
đưa mã vào kit. Không gửi PR upstream (chủ kho 26/10): mọi sửa đổi là bản vá cục bộ, ghi sổ.

- **Vật:** lõi gọn Design OS vendored vào kit khớp từng băm của tệp khoá, sổ LOCAL-PATCHES, bản gói dựng tất định, và
  bản vá A làm mọi lệnh chấm không ghi tệp (`design-floor/`). Job CI `design-floor` chấm bản vendored, không lấy mã
  upstream qua mạng.
- **Giới hạn đã khai:** 2 mục khai từ thiết kế và 7 mục chọn ở Cổng Bằng chứng 27/10, ở Notes hợp đồng — đáng nhớ
  nhất: «`ui gate --family <slug>` và tệp token mang trường `persona` trả `FAMILY_NOT_FOUND` trên bản gói, vì
  `knowledge/personas/families.json` không vendor.» và Ngoài-4 «Phép kiểm «lệnh chấm không ghi tệp» có thể xanh cả khi
  một lệnh chết ngay từ đầu; mọi lượt đo hiện các lệnh đều chạy.»

### Bản vá B, C, D cho lõi vendored (hồ sơ `design-floor-ban-va-b-c-d`, hàng FL3, T2)

Gốc: acceptance-gate-kit/_acceptance/design-floor-hop-dong-nhap/ — DF-01, DF-03, DF-04, DF-05, DF-06 và phần figma của
FN-02 còn đỏ có chủ đích trên bản gói sau FL2 (#427, bản vá A). Hàng FL3 đóng chúng bằng ba bản vá cục bộ ghi sổ
LOCAL-PATCHES; không gửi PR upstream (chủ kho 26/10).

- **Vật:** mã thoát ba trạng thái, đầu vào tường minh, không module Figma trong đóng kín; khối máy hết giới hạn.
- **Giới hạn đã khai:** 1 mục khai từ thiết kế và 5 mục chọn ở Cổng Bằng chứng 27/10, ở Notes hợp đồng — đáng nhớ
  nhất: Ngoài-3 «Với trang không đo được, dòng chữ và trường kết quả vẫn ghi «PASS» dù mã thoát là không-đo-được; máy
  gác cổng đọc mã thoát nên không bị lừa.»

### Móc S0 và S1 của nền thiết kế (hồ sơ `design-floor-moc-s0-s1`, hàng FL4, T2)

Gốc: acceptance-gate-kit/_acceptance/design-floor-hop-dong-nhap/ — phạm vi v1 chốt 26/10: flow lint ở Cổng 1 và định
tuyến chỉ mục tri thức thiết kế. Bản gói `design-floor/dist/ui.mjs` đã đúng hợp đồng nhập sau FL3 (#429) nhưng chưa
bước nào của vòng gọi nó.

- **Bậc của kho** (`scripts/design-floor-bac.mjs`, chỉ đọc), xét từ cao xuống, khai báo hỏng không nâng bậc: **M3**
  `design_floor.niem_phong` khác rỗng trên nền M2 (người ghi — lệnh không có đường ghi) · **M2** `design_floor.tokens` VÀ
  `design_floor.registry` cùng khai, cả hai tệp có thật · **M1** `design.surface_globs` khớp ít nhất một tệp git theo
  dõi · **M0** còn lại — không in gì. M1–M3 mà kho chưa nối `executors.design.floor` → thêm một dòng stderr nói S4
  chưa chấm tuân thủ design system.
- **S0** nói lại nguyên văn dòng bậc (khối `DESIGN-FLOOR-S0` của SKILL feature-loop); máy không tự nâng bậc hay ghi
  `design_floor.niem_phong`. **S1** ghi `_acceptance/<slug>/design-floor.json` và một dòng vào `usage-report.md`, in bậc
  kho · tri thức thiết kế (chỉ mục + tối đa hai tệp, kèm token) · kế hoạch dùng lại · luồng; thẻ Cổng Phạm vi in thành
  khối «Sàn thiết kế» — thông tin, không câu hỏi (khối `DESIGN-FLOOR-S1`).
- **Giới hạn đã khai:** 2 mục khai từ thiết kế và 16 mục chọn ở Cổng Bằng chứng 28/10, ở Notes hợp đồng — đáng nhớ
  nhất: «Kho có giao diện mà chưa khai `design.surface_globs` đọc ra M0 — bậc đi theo khai báo, không theo dò đuôi
  tệp.» và Ngoài-12 «Tệp kết quả Sàn thiết kế hỏng thì thẻ Cổng Phạm vi bỏ khối im lặng, không bật cờ vàng.»

### Móc cuối S3 và S4 của nền thiết kế (hồ sơ `design-floor-moc-s3-s4`, hàng FL5, T2)

Gốc: acceptance-gate-kit/_acceptance/design-floor-hop-dong-nhap/ — bước 4 của kế hoạch design-floor: cuối S3 autofix
và sinh lại, S4 tuân thủ design system, không ghi gì sau S4. FL4 (#433) đã có bậc M0–M3 và khối «Sàn thiết kế»; FL1
(#434) đã có trạng thái KHÔNG-ĐO-ĐƯỢC ở cổng thiết kế.

- **Cuối S3** (`scripts/design-floor-s3.mjs`, khối `DESIGN-FLOOR-S3`), trước khi hợp đồng sang `implemented`: M1–M3
  autofix các trang HTML mà vòng đổi, chạy các lệnh `design_floor.sinh_lai`, rồi MỘT commit chỉ gồm tệp chính lệnh làm
  đổi — việc dở chưa commit giữ nguyên. M0 → không in, không ghi.
- **S4** (`scripts/design-floor-s4.mjs --root .`, chỉ đọc): kho nối thành `executors.design.floor`; hồ sơ chạm giao diện
  khai một eval `script` với `cmd: config:executors.design.floor`. Chặn theo bậc: M1 hex thô · M2 hex thô, độ phủ token
  chỉ cảnh báo · M3 cả hai; không đo được không bao giờ chặn. Thoát 0 không chặn · 2 chặn · 1 lệnh ui lỗi.
- **Giới hạn đã khai:** 2 mục khai từ thiết kế và 6 mục chọn ở Cổng Bằng chứng 28/10, ở Notes hợp đồng — đáng nhớ
  nhất: «Độ phủ token chỉ đo được trang `.html`; kho giao diện `.tsx` chỉ có kiểm hex thô ở S4.» và «Bắt theo mẫu ký
  tự, không hiểu ngữ cảnh: chuỗi `#abc` trong chữ hiển thị hay mã neo trang (`href="#abc"`) cũng bị bắt.»

### Cổng thiết kế chế độ dom thôi chặn oan khi không đọc được màu (hồ sơ `design-gate-khong-do-duoc-ba-nguyen-nhan`, hàng FL1, T3)

Gốc: `_acceptance/design-gate-che-do-chat/` (trạng thái KHÔNG-ĐO-ĐƯỢC + mã 5 dưới `--require-measured`) và hạt giống
`docs/plans/2026-10-25-hat-giong-design-gate-dom-mu-tailwind-v4.md`. Đo chéo 26/10: P0 tương phản của cổng thiết kế chế
độ dom sai 5 trên 8 lần và chặn oan 3 trên 5 tệp.

- **Phát hiện tương phản không đo được thành `KHONG-DO-DUOC` kèm mã nguyên nhân**, không còn là P0 chặn:
  `css-khong-ap-duoc` (tệp CSS không áp được — `@layer` dưới jsdom, CSS cục bộ hỏng hay vắng — trừ phần tử ghim cả
  màu chữ lẫn nền ở style nội dòng) · `nen-to-tien-bi-bo` (nền khai ở tổ tiên mà jsdom không đọc được, như
  `background: var(--bg)`) · `chu-gradient` (chữ cắt theo nền gradient). Phát hiện mang `do_duoc: false` + `ly_do`,
  không vào `blocking`, không tính vào `p0_count`; JSON thêm `khong_do_duoc` và một dòng stderr nêu mã.
- **FAIL > KHONG-DO-DUOC > PASS:** tương phản đo được trên cùng trang vẫn `REJECT` 2. Mã thoát giữ nguyên: 0, và 5
  dưới `--require-measured`. Trang CSS hỏng mà không có phát hiện tương phản vẫn `PASS` như cũ.
- **Bộ dò Impeccable vendored không đổi byte nào.** Job CI mới `design-eval` cài jsdom ghim 24.1.3 và chạy cả ca dom.
- **Ai bị ảnh hưởng:** đo 27/10 trên crm, artifact-platform, onehub-invest — 164 đích dom, 0 phán quyết đổi. Kho đọc
  `p0_count` như tổng mọi P0 sẽ không còn thấy phát hiện không đo được trong số ấy.
- **Làm gì khi update:** không gì. Kho muốn «không đo được» thành đỏ thì bật `--require-measured` (mã 5).
- **Giới hạn đã khai:** 6 mục chọn ở Cổng Bằng chứng 27/10, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-9 «Thân trang chỉ
  có dải màu mà các điểm màu viết bằng hàm màu lạ (color-mix…) bị gọi là «nền bị bỏ»: chữ nhạt thật thành không đo
  được (thoát 0, mã 5 dưới chế độ chặt).»

### design-gate có chế độ chặt tuỳ chọn `--require-measured` (hồ sơ `design-gate-che-do-chat`, T2)

Gốc: crm 25/10, vòng VK10 `che-do-soan-bo-okr` (kit 2.33.1) — `design-gate.mjs --target <.tsx> --mode static` trả
`KHONG-DO-DUOC`, `do_duoc:false` mà mã thoát 0, nên eval gọi nó trong `for … || exit 1` xanh rỗng và chiều đỏ không bao
giờ đỏ; chủ kho crm xin sửa. Đây là ngưỡng mở lại đã khai ở hồ sơ `_acceptance/nen-dieu-kien-va-static-khong-do-duoc/`
(«≥1 kho xin chế độ chặt»).

- **Cờ mới, bật theo lựa chọn:** `design-gate.mjs <đích> … --require-measured` — đích không phải HTML (`.tsx`,
  `.jsx`, `.vue`, không đuôi…) thoát **5** thay vì 0, JSON thêm `require_measured: true`, dòng stderr đổi đuôi thành
  `--require-measured: thoát 5`. Áp ở cả `--mode static` lẫn `--mode dom`; dom quyết bằng đuôi TRƯỚC khi nạp
  jsdom (kho không có jsdom nhận 5, không phải 3). Lỗi chặn static thấy được trên `.tsx` vẫn `REJECT` mã 2.
  Đích HTML không đổi dù có cờ.
- **Vắng cờ: không đổi một mã thoát nào** — mười ô của bộ ca cũ vẫn bằng bản gốc. Không kho nào đổi màu khi nhận bản.
- **Giới hạn gọi tên:** static không tính màu hay độ tương phản, kể cả trên HTML đã dựng (chữ `#eee` trên nền
  trắng: static PASS, dom REJECT `low-contrast`). Chiều đỏ về màu cần `--mode dom` hoặc ui-check Tier B.
- **Giới hạn đã khai:** 4 mục chọn ở Cổng Bằng chứng 26/10, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-3 «Ở chế độ dựng
  trang có cờ, tệp thành phần đã xoá hay gõ sai đường vẫn nhận «không đo được» — kho ghim mã 5 ở chế độ này phải tự
  kiểm đường dẫn, kẻo xanh rỗng khi tệp mất.»
- **Ai bị ảnh hưởng:** crm có 61 khoá `*_san_thiet_ke` (static trên `.tsx`, 57 eval đang chạy + 4 ô `not-run`);
  artifact-platform có 23 khoá dom trên `.tsx`. Cả hai xanh rỗng như hôm nay cho tới khi tự thêm cờ.
- **Làm gì khi update:** không chép lại tệp nào. Muốn chặn cứng: thêm `--require-measured` vào lệnh design-gate
  của kho (một chỗ nếu eval đi qua `config:executors.design.gate`) — eval đang chấm tệp nguồn sẽ đỏ ở lượt ghim
  kế; đổi chúng sang chấm HTML đã dựng bằng dom, hoặc khai `expected_exit: 5`. Vòng `… || exit 1` gộp mã 5
  thành 1; muốn pin thấy 5 thì dùng `|| exit $?`. Bản kit cũ bỏ lặng cờ lạ — thêm cờ khi chưa nhận bản này thì vẫn
  xanh rỗng; chạy một lần trên một `.tsx` và thấy mã khác 0 trước khi tin.

### Vùng giao việc đi từ cắt lượt (hồ sơ `vung-giao-viec-tu-cat-luot`, T2)

Gốc: đề bài phanlemanh/acceptance-gate-kit#430: đợt «vỏ khu Mục tiêu» của một kho tiêu thụ (25–27/10) «toàn đợi ghim» —
19 lần ghim, 21,2 giờ khoá máy, 6/17 lượt ghim đỏ vì thước của hàng khác gãy, 0 lượt chắc chắn vì lỗi sản phẩm. Lịch
biết tệp (2.34.0) có chạy nhưng 22/22 hàng chỉ khai thư mục hồ sơ của chính mình, nên 0 lần tự xếp `sau`. Vòng chỉ cho
lịch một cảm biến đúng: không đổi cách chấm, không đổi làn ghim, kho không khai vùng giữ y hành vi hiện nay.

- **Cắt lượt ghi vùng:** mỗi hàng của đợt mang `vung` — mảng glob tương đối gốc kho, theo màn của câu giao. Răng phủ:
  `vung-qua-rong`, `vung-sai-kieu`, `vung-trung-moi-hang` là lỗi; `chua-khai-vung`, `vung-chi-ho-so` là cảnh báo.
- **Gói đợt chép vùng:** gói khai `nguon_hang` thì hàng thi công không khai `ranh_gioi` nhận `ranh_gioi` = `vung` của
  hàng lộ trình; hàng khai tay giữ nguyên. `hang them <mã>` cũng nhận vùng ấy (`--ranh-gioi` thắng).
- **Phiên thợ khai thêm ở Cổng Phạm vi:** `hang vung <mã|slug> --vung <glob,glob>` GỘP vào `ranh_gioi`, từ chối glob
  không có thư mục tĩnh mà không ghi gì; hàng đang làm hay đã ký ở dãy khác mà chồng → sự kiện `trung-tep` mang
  `luc: cong-pham-vi` và một dòng cảnh báo — chỉ báo, không ghi `sau`, không đụng khoá.
- **Giới hạn đã khai:** 9 mục chọn ở Cổng Bằng chứng 28/10, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-3 «Lộ trình sửa
  tay ghi vùng quá rộng (`**`, `*.tsx`) vẫn được gói đợt chép thành vùng của hàng, làm cả đợt chạy nối tiếp mà không
  cảnh báo; bước cắt lượt chặn ca ấy.»

### Khung đợt định vị và bộ đếm «cần anh» đếm đủ (hồ sơ `khung-dot-dinh-vi`, ADR 0027 bước a–b, T2)

ADR 0027 bước (a) và (b), mở sau khi vòng `vung-giao-viec-tu-cat-luot` gộp (4918210d, 28/10). Ô cơ hội neo `Gốc:` vào
hồ sơ `trang-thai-dot-dieu-phoi-tho` — hồ sơ đã dựng dải và pane đang hỏng. Hai lỗ: (a) câu phiên giám sát hỏi chủ kho
trong chat không vào sổ nào, nên dải báo «cần anh 0» khi chủ kho đang có việc; (b) pane «Đợt» in chữ gỡ lỗi của lệnh
`xem` — không mục tiêu, không tiến độ, mã trần, giờ UTC có mili-giây.

- **Câu giám sát hỏi chủ kho vào sổ của đợt.** Lệnh mới `dieu-phoi.mjs hoi --cau "<câu>"` (hay `--cau -` đọc stdin)
  ghi sự kiện `hoi-chu-kho` mang `can_phan:false` — Monitor của giám sát không thức vì câu của chính nó;
  `hoi-xong <mã>` đóng câu. Câu rỗng, mã không mở → thoát 2, không ghi gì.
- **«Cần anh» đếm mọi nguồn bằng một hàm** (`canAnh` ở `khung.mjs`): tệp chờ người và yêu cầu `can-nguoi` của thợ,
  lời báo sức khoẻ máy, câu giám sát đang mở. Dải và khung dùng cùng hàm nên hai số không lệch.
- **Pane «Đợt» vẽ khung định vị** (`chuKhung`): mục tiêu đợt · tiến độ «xong / đang làm / đang chấm / chờ / rảnh» ·
  «CẦN ANH: n» kèm là gì, ở phiên nào, bao lâu · mỗi dãy một dòng việc mang tên ngắn từ tệp lộ trình, mã trong
  ngoặc · giờ địa phương tương đối. CLI thêm `xem --khung` (in khung) và `xem --json --khung` (dữ liệu của nó, mod gọi).
- **Không đổi:** dòng `xem`, `xem --json` (khi không có câu giám sát mở — có câu thì thêm khoá `hoi_chu_kho`), dải
  của kho không có câu nào, lệnh `/dieu-phoi:xem`, bảng đợt.
- **Ai bị ảnh hưởng:** kho dùng gói điều phối. Kho có giám sát đặt câu trong chat sẽ thấy «cần anh» lớn hơn hôm nay.
- **Làm gì khi update:** khai `muc_tieu` (chuỗi) trong `hang-viec.json` của gói đợt để khung có dòng mục tiêu;
  vắng thì khung hiện cờ vàng. Tên việc tra qua `tep` + `ma` của hàng thi công hoặc `nguon_hang` của gói.
- **Giới hạn đã khai:** 2 mục khai từ thiết kế (một kế thừa từ hồ sơ `trang-thai-dot-dieu-phoi-tho`) và 6 mục chọn ở
  Cổng Bằng chứng 28/10, ở Notes hợp đồng — đáng nhớ nhất: giám sát GỌI `hoi` là chỉ dẫn, không có máy giữ — ngưỡng
  mở vòng hook: ≥1 lần trên đợt thật dải báo thiếu một câu giám sát đã hỏi; và Ngoài-1 «Khoảng nửa tên việc trên khung
  có thể mang thêm dấu « ở đầu, lệch chữ với trang lộ trình.»

### Ngoài vòng

- **ADR 0027 — bốn chân của một quyết định của người** (#435): mỗi chỗ người quyết được dựng bằng bốn chân theo thứ tự
  phụ thuộc; bước (a)–(b) dựng ở `khung-dot-dinh-vi`, bước (c)–(f) đi sau mốc kế tiếp được một kho tiêu thụ nhận.
- **Báo cáo đóng đợt `design-floor-2710`** (#439).

**Ai bị ảnh hưởng:**

- Kho đã khai `design.surface_globs` khớp tệp: thành **M1**; S0 in một dòng bậc, kèm một dòng nói S4 chưa chấm tuân thủ
  design system tới khi nối `executors.design.floor`; cuối S3 có thể có một commit máy (autofix trang HTML, lệnh sinh
  lại). Kho không khai: M0, không đổi gì.
- Kho đọc `p0_count` của chế độ dom như tổng mọi P0: phát hiện tương phản không đo được không còn trong số ấy (FL1).
- Kho có đợt Điều phối mà giám sát đặt câu cho chủ kho trong chat: «cần anh» lớn hơn hôm nay; pane «Đợt» vẽ khung.
- Kho dùng cắt lượt với lộ trình: hàng mới mang `vung`; lộ trình đã dùng `vung` mà hàng thiếu thì cảnh báo.

**Đường đọc-cũ:** kho không khai `design.surface_globs` → M0, không dòng nào; vắng `--require-measured` → mọi mã thoát
như cũ; lộ trình không có `vung` và không ai gọi `hang vung` → lịch y như trước; gói đợt vắng `muc_tieu` → khung hiện cờ
vàng; dòng `xem` và `xem --json` không đổi khi không có câu giám sát mở.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI:** chép lại từ thẻ `v2.35.0` hai tệp `scripts/cat-luot.mjs` và `dieu-phoi/scripts/hinh-dang.mjs` CHỈ khi
  kho khai `tin_hieu` (nhãn `[only-if-declared: tin_hieu]`). Các tệp còn lại giống từng byte `v2.34.0`. Nền thiết kế
  chạy từ bản kit cài (`<acceptance-gate>/scripts/design-floor-*.mjs`, `design-floor/dist/ui.mjs`), không vào danh sách
  chép.
- **Máy dev: cài các gói theo ĐÚNG THẺ `v2.35.0` ở MỌI phạm vi** — kể cả `dieu-phoi`, `tri-thuc` nếu dùng — rồi kiểm
  `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v2.35.0 --root <bản clone kit đã git fetch
  --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI.
- **Lệnh trỏ bộ đệm có số** (`…/acceptance-gate/2.34.0/scripts/…`) trong `_acceptance/config.yaml` phải đổi số — hay
  tốt hơn, đổi sang đường không số (GUIDE §5.3).

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node scripts/kiem-ban-cai.mjs --ref v2.35.0` (KC1) — dòng TỔNG KẾT ghi vào
hồ sơ `release-2-35-0`.

**invest** (đang ở 2.34.0, thí điểm nền thiết kế ở bậc M1): danh sách việc và đường nền DO1 ở
`docs/handoff/2026-10-29-nhan-2-35-0-invest-thi-diem-design-floor.md`.

**crm, theo thứ tự** (đang ở 2.34.0, nhận sau invest):

1. **Cài theo thẻ `v2.35.0`** mọi gói crm đang dùng; kiểm `kiem-ban-cai.mjs --may --ref v2.35.0`. Mở phiên MỚI.
2. **Lớp chép CI từ thẻ** (`git archive v2.35.0`): hai tệp ở gạch trên (crm khai `tin_hieu`).
3. **Vùng giao việc:** đợt kế cắt lượt bằng skill `cat-luot` bản mới để hàng mang `vung`; gói đợt khai `nguon_hang` thì
   `ranh_gioi` tự đến. Ngưỡng 2 của hồ sơ vùng giao việc (lần ghim / PR gộp ≤ 0,5 trên một đợt có chồng vùng) đếm trong
   14 ngày sau khi nhận.
4. **Khung đợt:** khai `muc_tieu` trong `hang-viec.json` của gói đợt.
5. **design-gate chặt:** muốn chặn cứng thì thêm `--require-measured` (mục `design-gate` trên) — 61 khoá `*_san_thiet_ke`
   xanh rỗng tới khi thêm cờ.
6. **Nền thiết kế:** chờ kết quả thí điểm ở invest trước khi khai `executors.design.floor`.

**Năm dòng số của luật (c)** — tám vòng có lượt chấm trong cửa sổ (giờ VN). Cùng định nghĩa mốc 2.34.0: làm-xong =
commit đưa hợp đồng sang `implemented` · ký = commit đầu đưa `status:` sang `signed-off` · gộp = commit đầu trên lối
cha-đầu của nhánh chính có commit ký là tổ tiên. Dòng 2 đếm từ sổ quyết định và commit cổng. Dòng 4–5 từ bảng vai trò
của `usage-report.md`.

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `design-gate-che-do-chat` (T2) | 3 g 04 · 0 g 59 · 1 (PASS) | 2 / 0 (3) — Phạm vi, Bằng chứng; mở không qua Cổng Đáng | 0 | 62 213 · 51,7 / 26,7 / 21,6 | 46 |
| `design-floor-vendor-va-ban-va-a` (FL2, T3) | 1 g 36 † · 0 g 58 · 1 (PASS) | 2 + Đáng chung / 0 (4) — Phạm vi (Hỏi-1, CỘNG), Bằng chứng | 0 | 99 169 · 41,8 / 43,1 / 15,1 | 49 |
| `design-floor-ban-va-b-c-d` (FL3, T2) | 3 g 25 · 0 g 58 · 1 (PASS) | 1 + Đáng chung / 0 (3) — Phạm vi làn V; Bằng chứng | **1** (lượt 1 đứt giữa chừng: phiên mất đăng nhập, 25/39 tác tử lỗi; nối lại cùng lượt) | 156 025 (chỉ phần nối lại) · 32,5 / 56,2 / 11,4 | 90 (phần nối lại) |
| `design-floor-moc-s0-s1` (FL4, T2) | 6 g 47 · 2 g 23 · 3 (lượt 1: một lỗi trong hợp đồng — bộ đọc cấu hình riêng, vật sửa; lượt 2 REJECT chỉ vì P179; lượt 3 PASS) | 2 + Đáng chung / 0 (3) — Phạm vi (Hỏi-1 CỘNG, Hỏi-2), Bằng chứng | **1** (lượt 2, P179) | 240 319 · 37,1 / 42,6 / 20,3 | 49 · 47 · 45 = 141; ghim lại sau chữ ký 48 |
| `design-gate-khong-do-duoc-ba-nguyen-nhan` (FL1, T3) | 8 g 28 · 7 g 25 · 4 (lượt 1 PASS → Cổng Bằng chứng trả lại sửa năm mục; lượt 2 PASS → trả lại đổi khuôn nhánh nền; lượt 3 REJECT: ca đối chứng không thể đỏ, chạm trần lượt; lượt 4 PASS) | 3 + Đáng chung / **3** (4) — trong: Phạm vi (Hỏi-1, Hỏi-2), Gate 1.5, Bằng chứng; ngoài: Bằng chứng trả lại ×2, lối ra ở trần lượt ×1 | 0 | 355 663 · 43,7 / 37,4 / 19,0 | 52 · 48 · 51 · 53 = 204 |
| `design-floor-moc-s3-s4` (FL5, T2) | 1 g 04 · 0 g 59 · 1 (PASS) | 2 + Đáng chung / 0 (3) — Phạm vi (Hỏi-1 CỘNG, Hỏi-2), Bằng chứng | 0 | 93 783 · 41,6 / 39,8 / 18,6 | 53 |
| `vung-giao-viec-tu-cat-luot` (T2) | 4 g 27 · 3 g 20 · 2 (lượt 1 REJECT: hai mảnh suite mjs đỏ vì vật; lượt 2 PASS) | 3 / 0 (3) — Đáng, Phạm vi (Hỏi-1, CỘNG), Bằng chứng | 0 | 149 906 · 41,6 / 35,3 / 23,1 | 51 · 51 = 102; ghim lại sau chữ ký 49 + 45 |
| `khung-dot-dinh-vi` (T2) | 3 g 09 · 9 g 15 · 2 (lượt 1 REJECT: 11/11 tiêu chí đạt, bốn bộ ca của kho đỏ — bản đồ lệch, KT-8, P179, RT13; lượt 2 PASS) | 2 / 0 (3) — Đáng, Bằng chứng; Phạm vi làn V | **1** (lượt 1: cả bốn cái đỏ là nghi thức kho, không đổi mã vật) | 149 948 · 49,5 / 30,2 / 20,3 | 51 · 65 = 116 |

† FL2 không có commit đưa hợp đồng sang `implemented` (đi thẳng `approved` → `verified`); làm-xong đọc ở commit vật
cuối. «Đáng chung» = một lượt Cổng Đáng cho FL1–FL5 ở thẻ khởi tạo đợt `design-floor-2710` (27/10). Gộp tám hồ sơ:
1 307 026 out-token, vật 41,6 / tìm-lỗi 39,6 / tổng hợp 18,8 %; 801 phút S4. Trung vị tám vòng: làm-xong → ký **3 g 17**,
ký → gộp **1 g 41**. Ký chưa gộp: 0. Gọi người: 17 trong thiết kế + 3 ngoài (đều ở FL1) + 1 Đáng chung = 21 cho 8 kết
quả gộp.

**Đọc số:** ký → gộp ≤ 1 giờ ở bốn vòng gộp ngay sau ký (che-do-chat, FL2, FL3, FL5). Bốn vòng trên 2 giờ: FL1 (ký 22:55,
gộp sáng hôm sau) và khung đợt (ký 18:16, gộp 03:30 khi chủ kho gõ «Gộp và cắt bản») chờ người bấm gộp; FL4 và vùng
giao việc ghim lại sau chữ ký (48′; 49′ + 45′ — ba lần, 142 phút máy, ngang ba lượt chấm). **Ba lượt gọi người ngoài thiết
kế đều ở FL1** — Cổng Bằng chứng trả lại hai lần sau PASS để sửa trong vòng, rồi một lối ra ở trần lượt; đây là chỗ cắt
cho cửa sổ kế (nếu tính trả lại là trong thiết kế thì FL1 = 5 + Đáng chung / 1, vẫn vượt trần T3 4). Ba lượt bị hạ tầng
đốt: P179 (sổ known-limits thiếu hàng cho đề xuất của lượt trước) lặp lần thứ ba qua hai cửa sổ — FL4 lượt 2 và một
trong bốn cái đỏ của khung đợt lượt 1; một lượt đứt vì phiên mất đăng nhập (FL3). **Làn đối chứng code cũ không đo ở
14/15 lượt** (tác tử baseline không có công cụ ghi tệp) — không lượt nào đổi phán quyết vì nó, nhưng chiều đỏ đối chứng
của cả cửa sổ chỉ dựa vào các ca đỏ trong bộ ca. **Thước ký → gộp của kit vẫn mù ở 5/8 vòng** (`do-gop.mjs` trả rỗng
khi PR có commit sau chữ ký — hạt giống `docs/plans/2026-10-25-hat-giong-do-gop-mu-khi-co-commit-sau-ky.md` chưa làm);
bảng đọc năm vòng ấy bằng tay theo đúng định nghĩa của tệp. **Điều kiện tin cậy:** (i) `git diff v2.34.0 <cây mốc> --
feature-loop/workflows/ feature-loop/agents/` rỗng — đường verdict finder → refute → REJECT không đổi thành phần; (ii)
lượt chấm sai do phép-đo-tự-dối giữa hai mốc: 0.

**Dự báo năm dòng cho thay đổi của mốc này:** 1 ↓ ký → gộp ở kho có đợt (vùng giao việc: lịch xếp nối tiếp hai hàng cùng
sửa một màn thay vì ghim lại sau ký) · 2 = (khung đợt chỉ làm câu đang chờ hiện ra; khối định vị trên lời mời cổng —
bước (c) của ADR 0027 — chưa vào) · 3 ↓ (FL1: cổng dom thôi chặn oan khi không đọc được màu) · 4 ↑ nhẹ ở kho M1–M3
(một eval `executors.design.floor` mỗi hồ sơ chạm giao diện) · 5 =.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .` (29/10).
**N không tăng so với mốc 2.34.0 (vẫn 1) — dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.34.0 — 25/10/2026

Mốc mang **tầng tri thức theo LLM Wiki** (đợt `tri-thuc-2410`, TT1–TT5) và phần kit của gói «cắt 80 % thời gian ký →
gộp» chủ kho chốt 23/10 (C, H, I và phần đo của A). Chủ kho 23/10 đổi North Star kit sang «gộp được» (#400) rồi quyết
gom hai đợt vào CÙNG một bản phát hành, để các kho tiêu thụ nhận trong ngày 25/10. Có **tám hồ sơ được ký** — tập đối
chiếu bằng `scripts/rel-cua-so.sh` (AC-4 của hồ sơ mốc): `suc-khoe-cho-trong-va-toc-do` (SK1, #395),
`anh-co-that-trong-ho-so` (#399), `ky-den-gop` (#402), `kho-tri-thuc-va-lint` (TT1, #406), `o-mo-viec-mang-nguon`
(TT3, #407), `ghi-tri-thuc` (TT2, #408), `thiet-ke-nap-tri-thuc` (TT4, #409), `vong-don-le-tra-tri-thuc` (TT5, #411).
Ngoài vòng: #400 (North Star đổi đích sang gộp-được, luật (c) dòng 1 kéo tới gộp) · #401 (làn đối chứng của lượt chấm
chạy được trong worktree cô lập) · #404, #405 (cắt đợt `tri-thuc-2410`, năm ô qua Cổng Đáng) · #394, #397 (hạt giống).
Kho chờ nhận: `crm`, `invest`. Mốc đi **làn V**, không dựng răng mới. Năm gói `acceptance-gate`, `feature-loop`,
`dieu-phoi`, `road-map`, `tri-thuc` cùng lên `2.34.0` (`acceptance-gate`, `feature-loop`, `dieu-phoi` đổi vật;
`tri-thuc` là gói mới; `road-map` chỉ đổi số); `diagram-design` giữ `2.7.1`. Tag `v2.34.0` gắn vào commit gộp PR mốc.

**Vì sao 2.34.0** (minor): bề mặt mới, không gãy đường đọc-cũ — gói mới `tri-thuc` (`/tri-thuc:kiem`, `/tri-thuc:ghi`),
khối cấu hình mới `tri_thuc`, lệnh `gop` của gói `dieu-phoi` và khoá `gop_khong_chay_lai_ci`. Kho không khai `tri_thuc`
thì ô, thẻ và bước thiết kế như cũ; đợt không bật khoá gộp thì lệnh gộp chỉ gộp khi nhánh đã chứa đỉnh nhánh chính.
Hai đổi hành vi chạm kho đang dùng, khai thẳng ở «Ai bị ảnh hưởng» dưới: PR chuyển sẵn sàng lúc trình thẻ Cổng Bằng
chứng (ky-den-gop, hạng H) và ngưỡng swap / RSS của cấu hình đợt hết tác dụng (SK1).

### Sức khoẻ máy đo chỗ trống và tốc độ (hồ sơ `suc-khoe-cho-trong-va-toc-do`, hàng SK1, T2)

Gốc: crm-onehub/_acceptance/dieu-phoi-hai-tang/. Bộ phát lịch chỉ giảm tải khi máy đang nghẹt thật hoặc thiếu chỗ cho
làn sắp cấp — không vì swap cũ hay một tiến trình lớn hợp lệ; lượt chạy dưới tải được gắn nhãn và thử lại một lần thay
vì tính là lỗi vật; ngưỡng hiệu chuẩn từ các lượt bị hạ tầng đốt. Lý do làm: trên macOS swap đã dùng giảm vài chục MB
mỗi giờ khi máy rảnh, nên một máy từng nghẹt đứng ở giảm tải nhiều giờ khi áp lực đã về bình thường (M5 20/10: hơn 2
giờ; MacBook Pro 21/10: hàm thật trả giảm tải với áp lực mức 1, trống 46 %).

- **Cấu hình đợt:** `suc_khoe` của bản mẫu `dieu-phoi.config.json` còn `{ "ap_luc_muc": 2 }`; `swap_gb`, `rss_gb` không
  còn tác dụng.
- **Giới hạn đã khai:** 11 mục chọn ở Cổng Bằng chứng 21/10, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-5 «Kho còn ngưỡng
  swap hay RSS cũ trong cấu hình đợt không được báo rằng các ngưỡng ấy đã hết tác dụng; các đoạn đọc «cần người» theo
  RSS thành mã chết.» và Ngoài-7 «Đơn chờ vì khoá đang bận vẫn hiện lý do «thiếu chỗ» và phát sự kiện thieu-cho, nên
  người đọc tưởng máy hết bộ nhớ.»

### Ảnh có thật trong hồ sơ (hồ sơ `anh-co-that-trong-ho-so`, T2)

Gốc: `_acceptance/lop-bang-chung-nhin-thay/`. Thẻ Cổng Bằng chứng và trang bằng chứng chỉ tính một ảnh khi tệp có thật
dưới evidence/ của chính hồ sơ; đường ra thư mục lượt chấm, đường tuyệt đối hay tệp không có thì báo thiếu ảnh kèm
nguyên nhân. Lý do làm: thẻ tính một eval ui-check «đạt — xem frame ở trang bằng chứng» chỉ từ chuỗi `screenshot:`
trong báo cáo; không bước nào kiểm tệp. Ở một kho tiêu thụ (22/10) hai hồ sơ đã ký được tính «có ảnh» mà không chứa
ảnh nào, và 26/293 đường trỏ ra thư mục lượt chấm hay đường tuyệt đối của máy khác.

- **Giới hạn đã khai:** 6 mục chọn ở Cổng Bằng chứng 22/10, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-1 «Lệnh đo kho thật
  báo «khớp» (thoát 0) cả khi không so được hồ sơ nào — người chạy tay phải đọc dòng «lỗi đọc» và số hồ sơ.»

### Ký → gộp có chủ máy (hồ sơ `ky-den-gop`, T2)

Gốc: `_acceptance/dieu-phoi-dong-goi-loi/` (Ngoài-3, Ngoài-4). Đoạn ký → gộp có thước và có chủ máy — lịch tránh giao
hai việc cùng tệp, PR sẵn sàng ngay lúc trình thẻ Cổng Bằng chứng, gộp không chạy lại CI khi PR không trùng tệp với
nhánh chính, và lệnh đếm đợt trừ được giờ ký khỏi giờ gộp. Lý do làm: đợt 19–23/10 của một kho tiêu thụ — 39 PR, mở →
gộp trung vị 8,3 giờ; 52 commit ghim lại; 254 lần gộp nhánh chính vào nhánh. Quyết định chủ kho 23/10/2026 cho hạng I,
nguyên văn: «Chấp nhận rủi ro mục I: PR không trùng tệp với PR vừa gộp thì gộp ngay, không chạy lại CI; lỗi lọt qua
thì CI trên nhánh chính bắt.»

- **Lịch biết tệp (C):** hàng chưa bắt đầu chỉ được giao khi vùng tệp nó khai (`ranh_gioi` trong `hang-viec.json`) không
  trùng tệp của PR đang mở và không trùng `ranh_gioi` của hàng đang dở ở dãy khác; trùng một hàng của đợt → máy tự thêm
  phụ thuộc `sau`. Hàng không khai vùng tệp → sự kiện `ranh-gioi-vang`, không chặn.
- **PR sẵn sàng lúc trình thẻ (H):** ngay sau khi gói bằng chứng máy viết đã commit, `feature-loop/scripts/pr-san-sang.mjs`
  đẩy nhánh và chuyển PR sang sẵn sàng để CI chạy trong lúc người đọc thẻ; `feature_loop.ship_default` khác `pr` thì
  lệnh chỉ đẩy nhánh.
- **Gộp dưới khoá merge (I):** `node <thư mục đợt>/loi/dieu-phoi.mjs gop <số PR>` gộp bằng `--match-head-commit`
  (không bao giờ `--auto`) khi CI xanh trên đúng đầu nhánh và hồ sơ trên đầu nhánh đã ký, và (a) nhánh đã chứa đỉnh
  nhánh chính, hoặc (b) kho bật `"gop_khong_chay_lai_ci": true` trong `dieu-phoi.config.json` và tệp PR không giao tệp
  của các commit vào nhánh chính kể từ merge-base.
- **Đếm ký → gộp:** `dem` in `ky_den_gop` (trung vị, lớn nhất, theo hàng), `gop_vao_nhanh`, `ghim_lai_sau_ky`.
- **Giới hạn đã khai:** 3 mục nhãn trạng thái (gap-probe 23/10) và 10 mục chọn ở Cổng Bằng chứng 24/10, ở Notes hợp
  đồng — đáng nhớ nhất: «Kho chưa đặt lưới trước-gộp làm check bắt buộc: PR sẵn sàng từ lúc trình thẻ, người bấm gộp được
  trước chữ ký.» và Ngoài-4 «Gọi lệnh chuyển PR sẵn sàng khi đang đứng trên nhánh chính mà quên khai nhánh đích thì máy
  có thể đẩy thẳng lên nhánh chính.»

### Kho tri thức và lint (hồ sơ `kho-tri-thuc-va-lint`, hàng TT1, T2)

Gốc: crm-onehub/_acceptance/thanh-ben-khu-dung-chung/. Kho khai nơi để tri thức một lần; lint máy đọc kho tri thức theo
khuôn một nguồn và đỏ đúng sáu lỗi cấu trúc, đường trỏ băm phân giải được ở mọi worktree.

- **Khai một lần** trong `_acceptance/config.yaml` (khuôn `skills/acceptance/references/tri-thuc-template.md`):
  `tri_thuc: { noi: <thư mục>, cong_khai: <true|false>, kho: { ten, duong, remote } }` — `kho` tuỳ chọn; có nó thì gốc
  tri thức là kho riêng, đường giải theo checkout chính, không theo worktree.
- **Gói mới `tri-thuc`:** `/tri-thuc:kiem` (sáu lỗi cấu trúc, chỉ đọc). Mã ở lõi `acceptance-gate`.
- **Giới hạn đã khai:** 2 mục nhãn trạng thái và 18 mục chọn ở Cổng Bằng chứng 24/10, ở Notes hợp đồng — đáng nhớ nhất:
  Ngoài-12 «Ở kho công khai, một tệp thô đặt thẳng trong thư mục tài liệu thô không bị phát hiện và kiểm tra vẫn xanh.»
  và Ngoài-13 «Nếu khai sai tên thư mục tri thức trong kho, kiểm tra vẫn báo xanh với 0 trang, trông như một kho trống
  hợp lệ.»

### Ô mở việc mang nguồn (hồ sơ `o-mo-viec-mang-nguon`, hàng TT3, T2)

Gốc: crm-onehub/_acceptance/thanh-ben-khu-dung-chung/ — ô VK1 không trỏ bản phạm vi hay báo cáo nghiên cứu. Ô mở từ
một hàng của lượt cắt mang dòng «Nguồn:» trỏ đúng trang tri thức của hàng, và nguồn của bản phạm vi là trang tri thức
có đường trỏ băm.

- **Giới hạn đã khai:** 3 mục nhãn trạng thái và 8 mục chọn ở Cổng Bằng chứng 24/10, ở Notes hợp đồng — đáng nhớ nhất:
  «Răng phủ không có đường đọc-cũ cho bản phạm vi cắt TRƯỚC khi kho khai `tri_thuc`: chạy lại răng phủ trên bản ấy thì
  `nguon` chữ tự do đỏ, phiên cắt phải đổi sang đường trỏ băm.» và Ngoài-3 «Khi kho tri thức riêng không có trên máy, ô
  cơ hội được lưu có thể mang đường thư mục cá nhân của người mở ô, sai trên máy khác.»

### Ghi tri thức (hồ sơ `ghi-tri-thuc`, hàng TT2, T2)

Gốc: crm-onehub/_acceptance/thanh-ben-khu-dung-chung/. Chủ kho ghi nghiên cứu và thảo luận của một phiên vào tri thức
bằng một lệnh, và nguồn thô nhạy cảm của kho công khai không bao giờ vào kho công khai.

- **Lệnh:** `/tri-thuc:ghi` (mã `scripts/tri-thuc-ghi.mjs`) — tài liệu thô bất biến, trang tóm, commit tại máy.
- **Giới hạn đã khai:** 7 mục chọn ở Cổng Bằng chứng 24/10, ở Notes hợp đồng — đáng nhớ nhất: Ngoài-3 «Nếu máy đang có
  một bản kit cũ chưa có lệnh ghi, lệnh ghi sẽ báo lỗi chung chung thay vì chỉ cho người dùng cách cài bản mới.» và
  Ngoài-4 «Nếu phiên bị ngắt đúng lúc đang ghi nguồn thô, lần chạy lại sẽ báo thành công nhưng thư mục nguồn vẫn thiếu
  tệp mô tả, và bước kiểm tri thức sau đó báo đỏ.»

### Thiết kế nạp tri thức (hồ sơ `thiet-ke-nap-tri-thuc`, hàng TT4, T2)

Hàng TT4 của `docs/plans/lo-trinh-kit.json` (đợt `tri-thuc-2410`). Bước thiết kế của mọi vòng ở kho đã khai tri thức ghi
dòng «đã tra tri thức», và thẻ Cổng Phạm vi không mời duyệt khi thiếu dòng ấy. TT3 đưa đường trỏ trang tri thức tới ô
của hàng; vòng này đưa nó tới bước thiết kế và làm thẻ Cổng Phạm vi chứng điều đó.

- **Dòng tra** = dòng sổ `stage: "S1"` mang khoá `tri_thuc_tra` theo khối `DEC-TRI-THUC-TRA` của SKILL feature-loop.
- **Giới hạn đã khai:** 2 mục nhãn trạng thái và 5 mục chọn ở Cổng Bằng chứng 25/10, ở Notes hợp đồng — đáng nhớ nhất:
  «Kho riêng chỉ kiểm được ở máy có bản của nó; máy không có thì nhãn «không đọc được ở đây», chữ ký vẫn đi.» và Ngoài-2
  «Thẻ báo chưa vào được Cổng Phạm vi khi thiếu dòng tra, nhưng người gõ thẳng lệnh duyệt vẫn ký được — lệnh ghi chữ ký
  chưa tự chặn.»

### Vòng đơn lẻ tra tri thức (hồ sơ `vong-don-le-tra-tri-thuc`, hàng TT5, T2)

Hàng TT5 của `docs/plans/lo-trinh-kit.json` (đợt `tri-thuc-2410`). Vòng mở từ một câu mô tả tra được trang tri thức liên
quan và sổ quyết định của các hồ sơ trước, rồi ghi vào cùng dòng «đã tra tri thức». TT4 dựng dòng «đã tra tri thức» và
thẻ chặn khi thiếu; vòng này cho vòng đơn lẻ một lệnh tra theo câu mô tả, cho mọi vòng phần tra sổ quyết định của hồ sơ
trước, ghi cả hai vào cùng dòng tra, và đưa ngưỡng của ô vào lệnh đếm.

- **Lệnh tra** = `node scripts/tri-thuc.mjs --root <kho> --tra [--slug <hồ sơ>] [--json]`, câu mô tả qua stdin; dòng
  tra thêm khoá `so` (mảng đường trỏ sổ `<hồ sơ>#<mã dòng>`). **Lệnh đếm** = `can-cu-s1.cjs --root <kho> --dem [--json]`.
- **Giới hạn đã khai:** 2 mục nhãn trạng thái và 4 mục chọn ở Cổng Bằng chứng 25/10, ở Notes hợp đồng — đáng nhớ nhất:
  «Tìm chữ theo cặp âm tiết: câu mô tả dùng từ khác trang thì trang không hiện» và Ngoài-2 «Nếu sau này danh sách tệp
  chép cho kho tiêu thụ thiếu một tệp mà lệnh tra cần, lệnh tra âm thầm làm việc kém đi mà không bài kiểm nào báo đỏ —
  phép đo hiện chỉ đếm dòng trong danh sách.»

### Ngoài vòng

- **North Star đổi đích sang gộp-được** (#400, `CLAUDE.md`): một kết quả chỉ tính khi vật đã vào nhánh chính của kho
  tiêu thụ; luật (c) dòng 1 đo làm-xong → gộp-được, tách làm-xong → ký / ký → gộp.
- **Làn đối chứng chạy được trong worktree cô lập** (#401, `feature-loop/workflows/acceptance-verify.js`): tác tử
  baseline ghi kịch bản ra tệp của lượt rồi gọi đúng một lời gọi `bash '<tệp>'`; công cụ từ chối thì làn rơi về «chưa
  chạy dòng nào» và thẻ Cổng Bằng chứng nói ra.

### Lớp chép CI của tầng tri thức đủ cho kho tiêu thụ (sửa trong PR mốc, không qua vòng)

Gốc: crm-onehub PR #565 (nhận kit từ `main` 396c08f8, 25/10). Hai lỗ: danh sách chép thiếu khuôn
`tri-thuc-template.md` mà lint tri thức và dòng «Nguồn:» đọc lúc chạy (kho khai `tri_thuc` vỡ `ENOENT`); và răng phủ
`cat-luot.mjs --pham-vi` nạp bộ đọc khoá tri thức vô điều kiện, nên kho khai `tin_hieu` mà không khai `tri_thuc` — chép
đúng nhãn — vỡ `Cannot find module`. Nay danh sách chép có khuôn (cùng ba tệp TT5 thêm: 36 mục); răng phủ chỉ nạp bộ đọc khi có tệp, và kho
có dòng `tri_thuc:` mà thiếu tệp thì dừng thoát 2 nêu tệp thiếu. Ca CT0–CT4 (`tests/scripts/chep-tri-thuc-du.test.mjs`)
dựng kho tiêu thụ từ danh sách chép thật; ca commit trước bản sửa và đỏ trên 396c08f8.

**Ai bị ảnh hưởng:**

- Kho dùng `feature-loop` với `ship_default: pr`: PR chuyển sẵn sàng ngay lúc trình thẻ Cổng Bằng chứng, trước chữ ký.
  Kho chưa đặt lưới trước-gộp (`scripts/pre-merge-check.sh`) làm check bắt buộc thì người bấm gộp được trước chữ ký.
- Kho có đợt Điều phối: ngưỡng `swap_gb`, `rss_gb` trong `suc_khoe` không còn tác dụng và không được báo (Ngoài-5 của
  SK1) — gỡ đi cho khỏi hiểu lầm. Lệnh gộp mới `gop` chỉ gộp không chạy lại CI khi kho bật khoá.
- Kho không khai `tri_thuc`: không đổi gì ở ô, thẻ, bước thiết kế.

**Đường đọc-cũ:** ô cơ hội không có dòng «Nguồn:» vẫn mở và đọc như cũ; ô từ bản phạm vi chữ tự do vẫn mở, mang cờ;
sổ quyết định không có dòng tra ở kho không khai tri thức → thẻ không chặn; hàng lộ trình không khai `ranh_gioi` →
cảnh báo, không chặn; đợt không có khoá `gop_khong_chay_lai_ci` → lệnh gộp đòi nhánh chứa đỉnh nhánh chính.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI:** chép lại từ thẻ `v2.34.0` bốn tệp `scripts/lo-trinh.mjs`, `scripts/cat-luot.mjs`,
  `dieu-phoi/scripts/cau-hinh.mjs`, `dieu-phoi/scripts/hinh-dang.mjs`; thêm sáu tệp CHỈ khi kho khai `tri_thuc` (nhãn
  `[only-if-declared: tri_thuc]` trong danh sách chép): `scripts/tri-thuc.mjs`, `scripts/tri-thuc-khoa.cjs`,
  `scripts/tri-thuc-nguon.cjs`, `scripts/tri-thuc-tra.cjs`, `scripts/can-cu-s1.cjs`,
  `skills/acceptance/references/tri-thuc-template.md`. Các tệp còn lại giống từng byte `v2.33.1`.
- **Tệp vào danh sách chép mà không đổi byte** (TT5, chỉ khi khai `tri_thuc`): `scripts/luat-san-pham.cjs` — lối
  `--tra` nạp nó qua `can-cu-s1.cjs`; kho chưa chép thì chép thêm.
- **Máy dev: cài các gói theo ĐÚNG THẺ `v2.34.0` ở MỌI phạm vi** — kể cả `dieu-phoi`, và gói mới `tri-thuc`
  (`--scope project`) ở kho khai `tri_thuc` — rồi kiểm `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may
  --ref v2.34.0 --root <bản clone kit đã git fetch --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node scripts/kiem-ban-cai.mjs --ref v2.34.0` (KC1) — dòng TỔNG KẾT ghi vào
hồ sơ `release-2-34-0`.

**crm, theo thứ tự** (đang ở 2.33.1):

1. **Cài theo thẻ `v2.34.0`** mọi gói crm đang dùng (`acceptance-gate`, `feature-loop`, `dieu-phoi`, `road-map`), thêm
   `tri-thuc` nếu khai `tri_thuc`; kiểm `kiem-ban-cai.mjs --may --ref v2.34.0`. Mở phiên MỚI.
2. **Lớp chép CI từ thẻ** (`git archive v2.34.0`): bốn tệp chép lại + bảy tệp tri thức nếu khai `tri_thuc` (hai gạch trên).
   Bản chép từ `main` 396c08f8 (trước thẻ) thiếu khuôn tri thức trong danh sách — chép lại từ thẻ.
3. **Khai `tri_thuc`** trong `_acceptance/config.yaml` nếu dùng kho tri thức riêng: `kho.ten`, `kho.duong` (tương đối
   gốc checkout chính), `kho.remote`, và `cong_khai: true` (kho crm công khai). Thư mục tri thức trong kho vào
   `risk_tiers.t1_skip_globs`. Chạy `/tri-thuc:kiem` — xanh trước khi mở ô từ hàng có đợt.
4. **Cấu hình đợt Điều phối:** thêm `"gop_khong_chay_lai_ci": true` vào `dieu-phoi.config.json` của gói đợt (rủi ro
   chủ kho đã chấp nhận 23/10); gỡ `swap_gb`, `rss_gb` khỏi `suc_khoe`; khai `ranh_gioi` cho hàng của `hang-viec.json`
   (hàng không khai chỉ cảnh báo). Thợ gộp bằng `node <thư mục đợt>/loi/dieu-phoi.mjs gop <PR>`.
5. **Lưới trước-gộp làm check bắt buộc** trên nhánh chính, nếu chưa có — PR giờ sẵn sàng từ lúc trình thẻ.
6. **Đọc ngưỡng, 14 ngày sau khi nhận:** ký → gộp đọc bằng `dieu-phoi.mjs dem --json` (`ky_den_gop` trung vị phút,
   `gop_vao_nhanh.tong`, `ghim_lai_sau_ky.tong`) — đích của gói «cắt 80 %»: phiên mở → gộp từ ~9,5–10 giờ xuống ~2 giờ.
   Giới hạn của thước: xem «Đọc số» dưới — `ky_den_gop` hôm nay mù với hàng có commit sau chữ ký.

**invest** (đang ở 2.9.0, nhảy thẳng): danh sách việc riêng ở `docs/handoff/2026-10-25-nhan-2-34-0-tu-2-9-0.md`.

**Năm dòng số của luật (c)** — tám vòng có lượt chấm trong cửa sổ (giờ VN). Dòng 1 lần đầu kéo tới GỘP (#400):
làm-xong = commit đưa hợp đồng sang `implemented` trên nhánh chính · ký = commit đầu đưa `status:` sang `signed-off` ·
gộp = commit đầu trên lối cha-đầu của nhánh chính có commit ký là tổ tiên (cách đọc của `dieu-phoi/scripts/do-gop.mjs`).
Dòng 2 đếm từ sổ quyết định và commit cổng (không từ bản ghi phiên). Dòng 4–5 từ bảng vai trò của `usage-report.md`.

| Hồ sơ | 1 · làm-xong→ký · ký→gộp · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `suc-khoe-cho-trong-va-toc-do` (SK1, T2) | 4 g 23 · 6 g 05 · 1 (PASS) | 3 / 0 (3) — Đáng, Phạm vi (Hỏi-1), Bằng chứng | 0 | 48 106 · 33,7 / 23,4 / 42,9 | 45; ghim lại sau chữ ký 39 |
| `anh-co-that-trong-ho-so` (T2) | 4 g 33 · 7 g 08 · 2 (lượt 1 REJECT: hai suite đỏ; lượt 2 PASS) | 1 / 0 (3) — mở từ hạt giống, không Cổng Đáng; Phạm vi làn V | 0 | 71 868 · 38,3 / 17,6 / 44,2 | 119 · 48 |
| `ky-den-gop` (T2) | 12 g 53 · 2 g 53 · 3 (lượt 1 REJECT: lỗi AC-4; lượt 2 REJECT chỉ vì P179; lượt 3 PASS) | 1 / 0 (3) — phạm vi chốt trong gói «cắt 80 %»; Phạm vi làn V | **1** (lượt 2: sổ known-limits thiếu hàng, P179) | 86 984 · 41,7 / 17,0 / 41,4 | 50 · 49 · 46 = 145 |
| `kho-tri-thuc-va-lint` (TT1, T2) | 3 g 42 · 1 g 18 · 3 (lượt 1 REJECT: bản đồ cũ + 3 mục trong hợp đồng; lượt 2 REJECT chỉ vì P179; lượt 3 PASS) | 1 + Đáng chung / 0 (3) — Phạm vi làn V | **1** (lượt 2, P179) | 103 397 (lượt 2–3; báo cáo không ghi lượt 1) · 46,4 / 27,2 / 26,4 | — · 47 · 51 |
| `o-mo-viec-mang-nguon` (TT3, T2) | 2 g 12 · 1 g 09 · 2 (lượt 1 REJECT: LT-18, CE2; lượt 2 PASS) | 1 + Đáng chung / 0 (3) — Phạm vi làn V | 0 | 137 223 · 39,3 / 40,8 / 19,9 | 49 · 44 |
| `ghi-tri-thuc` (TT2, T2) | 1 g 19 · 7 g 33 · 1 (PASS) | 2 + Đáng chung / 0 (3) — Phạm vi (Hỏi-1), Bằng chứng | 0 | 79 821 · 33,1 / 45,5 / 21,4 | 50; ghim lại sau chữ ký 57 |
| `thiet-ke-nap-tri-thuc` (TT4, T2) | 4 g 00 · 1 g 33 · 1 (PASS) | 2 + Đáng chung / 0 (3) — Phạm vi (Hỏi-1, CỘNG), Bằng chứng | 0 | 79 505 · 31,2 / 49,9 / 18,9 | 44; ghim lại sau chữ ký 44 |
| `vong-don-le-tra-tri-thuc` (TT5, T2) | 4 g 25 · 0 g 57 · 3 (lượt 1 REJECT: mảnh suite mjs 3/3 đỏ; lượt 2 REJECT: ca XD-6 chập chờn dưới tải; lượt 3 PASS) | 2 + Đáng chung / 0 (3) — Phạm vi (Hỏi-1, CỘNG), Bằng chứng | **1** (lượt 2: ca chập chờn dưới tải) | 153 624 · 38,0 / 38,2 / 23,8 | 61 · 50 · 48 = 159 |

«Đáng chung» = một lượt Cổng Đáng cho cả năm ô TT1–TT5 (#405, 24/10). Gộp tám hồ sơ: 760 528 out-token, vật 38,3 /
tìm-lỗi 33,8 / tổng hợp 27,8 %. Trung vị tám vòng: làm-xong → ký **4 g 12**, ký → gộp **2 g 13**. Ký chưa gộp: 0.

**Đọc số:** ký → gộp đã ngắn hơn làm-xong → ký ở năm vòng tri thức gộp nối nhau (0 g 57 – 1 g 33) trừ TT2
(7 g 33: chờ TT3 gộp trước rồi ghim lại 57 phút). Ba vòng ký → gộp trên 6 giờ: `anh-co-that-trong-ho-so` và TT2 ký
buổi tối, gộp sáng hôm sau; SK1 ký 13:58, gộp 20:03 cùng ngày. Ba lượt bị hạ tầng đốt: hai cùng một nguyên nhân —
sổ known-limits thiếu hàng cho đề xuất của lượt trước (P179), lặp ở hai vòng liên tiếp (`ky-den-gop`, TT1) — và một
ca chập chờn dưới tải (TT5, XD-6). Ghim lại sau chữ ký tốn 39–57 phút mỗi lần, ngang một lượt chấm.
**Thước ký → gộp của kit mù ở 4/8 vòng:** `dieu-phoi/scripts/do-gop.mjs` trả rỗng khi PR còn commit sau chữ ký (ghim lại,
hạt giống, gộp nhánh chính) — ghép `--first-parent` với `--ancestry-path` trên git 2.37 không đi qua cha thứ hai; bảng trên
đọc bốn vòng ấy bằng tay theo đúng định nghĩa của tệp. Hạt giống:
`docs/plans/2026-10-25-hat-giong-do-gop-mu-khi-co-commit-sau-ky.md`. **Điều kiện tin cậy:** (i) `git diff v2.33.1
<cây mốc> -- feature-loop/workflows/ feature-loop/agents/` chỉ chạm làn đối chứng (khối chứng-minh-vật) của
`acceptance-verify.js` — đường verdict finder → refute → REJECT không đổi thành phần; (ii) lượt chấm sai do
phép-đo-tự-dối giữa hai mốc: 0.

**Dự báo năm dòng cho thay đổi của mốc này:** 1 ↓ ký → gộp (lịch biết tệp, PR sẵn sàng lúc trình thẻ, gộp không chạy lại
CI — ky-den-gop) · 2 = · 3 ↓ (lượt dưới tải thử lại thay vì tính lỗi vật — SK1; làn đối chứng không chết trong worktree
cô lập — #401) · 4 = · 5 =.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .` (25/10).
**N không tăng so với mốc 2.33.1 (vẫn 1) — dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.33.1 — 20/10/2026

Bản vá của 2.33.0. Chủ kho quyết 19/10 «GT2 xong sẽ cắt bản vá», rồi 20/10 «ưu tiên KY1 để cắt» — không chờ mốc
22/10 của lộ trình kit. Có **bốn hồ sơ được ký** — tập đối chiếu bằng `scripts/rel-cua-so.sh` (AC-4 của hồ sơ mốc):
`vong-mo-co-chu-giu` (GT1, #387), `vong-mo-khong-mat-dau` (GT2, #390), `nhay-don-nhan-doi` (R3, #384),
`moi-cong-khong-qua-nut` (KY1, #391); thêm một sửa đẩy thẳng lên nhánh chính (`b2c058d8`, 20/10). Kho chờ nhận: `crm`.
Mốc đi **làn V**, không dựng răng mới. Bốn gói `acceptance-gate`, `feature-loop`, `dieu-phoi`, `road-map` cùng lên
`2.33.1` (`acceptance-gate`, `feature-loop`, `dieu-phoi` đổi vật; `road-map` chỉ đổi số); `diagram-design` giữ `2.7.1`.
Tag `v2.33.1` gắn vào commit gộp PR mốc.

**Vì sao 2.33.1** (patch): số do chủ kho đặt («cắt bản vá»). Khai thẳng: GT1 thêm lệnh `tin` và một khối hook `Stop`
mới trong gói `dieu-phoi` — theo nếp «minor cho bề mặt mới» thì lẽ ra là 2.34.0. Không gãy đường đọc-cũ: kho không đợt,
không kênh thì cả ba khối hook tin im (AC-8 (j) của GT1); yêu cầu cũ `yeu-cau/` giữ nguyên khuôn.

### Vòng mở có chủ giữ (hồ sơ `vong-mo-co-chu-giu`, hàng GT1, T2)

Gốc: `crm-onehub/_acceptance/dieu-phoi-hai-tang/`. Mỗi yêu cầu giữa các phiên — giám sát và thợ, máy và máy — có mã và
hạn biên nhận, chỉ đóng khi có XONG kèm vật, TRẢ hay HUỶ; phiên không kết lượt khi còn tin gửi mình chưa nhận; lời giao
việc thiếu kết quả hay ranh giới thì không mở chip. Lý do làm: hôm nay chỉ cạnh thợ → giám sát trong đợt có máy giữ vòng.
Cạnh giám sát → thợ và cạnh máy ↔ máy đóng vòng bằng trí nhớ. Đo 17/10: 0/44 yêu cầu trên hai kênh liên máy có trả lời
trỏ về được tin gốc.

- **Thang chín nấc:** đã nói · đã tới · đã nghe · đã hiểu · đã đáp · đã hứa · đang làm · đã giao · người giao chấp nhận.
  GIAO leo đủ chín nấc; HỎI tới nấc đáp rồi xong; BÁO dừng ở nấc đã nghe. Luật đầy đủ cho phiên thợ nằm ở khối
  `LUAT-TIN` của `dieu-phoi/scripts/mau/LUAT.md`.
- **Trong đợt:** `node <thư mục đợt>/loi/tin.mjs <KHẨU LỆNH> <đích hoặc mã> ["một câu"]`; nơi chứa là
  `<thư mục đợt>/tin.jsonl`. Yêu cầu cũ `yeu-cau/` hiện trên sổ như câu hỏi có mã; tệp của nó không đổi.
- **Trên kênh liên máy:** mỗi máy chạy một lần `node "$GOI/scripts/tin.mjs" vai --kenh <chủ>/<kho>#<số> --may <tên>` từ
  worktree giữ kênh, rồi thêm `--kenh <chủ>/<kho>#<số>` vào mọi lệnh. Trạng thái nằm ở `.acceptance-runs/tin/` của kho
  (tên máy không vào cấu hình commit). Bộ canh: `tin canh --kenh … [--cho]` — không bắt lại được tin cuối thì thoát 3.
- **Hook:** phần đưa tin chạy bên trong `hook-nhip` và `hook-cho-nguoi` (không thêm mục hook); khối `Stop` gọi
  `hook-tin.mjs`. Kho không đợt, không kênh thì cả ba im. `tin tat` / `tin bat` tắt hay bật cho một worktree.
- **Giới hạn đã khai:** 8 mục nhãn trạng thái và 9 mục chọn ở Cổng Bằng chứng 19/10, ở Notes hợp đồng — đáng nhớ nhất:
  «Tin tới phiên đang ngủ chỉ đến ở lượt kế của phiên đó.» và Ngoài-8 «Sau khi hộp tin báo hỏng một lần ở một thư mục
  làm việc, các lần hỏng sau ở đó không báo nữa — tin tự đến có thể ngừng mà người dùng không hay.»

### Vòng mở không mất dấu (hồ sơ `vong-mo-khong-mat-dau`, hàng GT2, T2)

Gốc: `acceptance-gate-kit/_acceptance/vong-mo-co-chu-giu/` — Ngoài-4, 5, 7, 9 của GT1. Dấu «đã đến», «chấp nhận», «kết
lượt» không mất khi bộ canh nền đồng bộ kênh cùng lúc; hạn gõ sai bị từ chối kèm câu báo; đáp một yêu cầu cũ bằng lệnh
mới tới đúng người hỏi và đóng vòng. Ba lỗi đều do lượt chấm 2 của GT1 tìm ra và cả ba làm sai đúng điều GT1 hứa — một
vòng đã mở thì máy giữ nó tới khi đóng thật:

1. bộ canh nền đồng bộ kênh ghi đè trọn tệp trạng thái bằng bản đọc từ trước khi chờ mạng, nên dấu máy hook ghi trong khe
   ấy mất và vòng kẹt ở «chờ chấp nhận»;
2. hạn gõ sai được báo thành công rồi bị bộ đọc lờ đi;
3. đáp một yêu cầu kiểu cũ bằng `tin` được báo thành công mà câu trả lời không tới người hỏi.

- **Giới hạn đã khai:** 2 mục nhãn trạng thái và 7 mục chọn ở Cổng Bằng chứng 20/10, ở Notes hợp đồng — đáng nhớ nhất:
  Ngoài-5 «Máy tắt đúng lúc đang ghi một dấu máy thì dấu ghi ngay sau đó cũng mất và không có cảnh báo; vòng có thể kẹt ở
  «chờ chấp nhận».» và Ngoài-4 «Gõ một hạn lớn phi thực tế (hàng trăm tỷ phút) vẫn được nhận; người nhận sau đó không
  nhận được vòng, hoặc hạn bị đọc thành 30 phút mặc định.»

### Nháy đơn trong config (hồ sơ `nhay-don-nhan-doi`, hàng R3, T3)

Gốc: `crm-onehub/_acceptance/tac-nhan-va/`. Lệnh trong config viết bằng nháy đơn có dấu nháy nhân đôi (`''`) tới shell
đúng như người viết — làn ghim lại và lượt chấm S4 chạy đúng `bash -c '…'` thay vì một lệnh bị xẻ. Nghiệm một chỗ:
nhánh nháy đơn của `unquoteScalar` (cổng duy nhất mọi bộ đọc giá trị thi hành đi qua) gỡ `''`. Bán kính đo 18/10 trên
16 kho: chỉ crm, đúng hai khoá `tnv_khu_hoi`, `tnv_man`, hôm nay đang chạy sai.

- **Giới hạn đã khai:** 1 mục ở Notes hợp đồng — Ngoài-1 «một ô đột biến của bộ kiểm tra nháy (ô 10, chân BG10a) chỉ
  có đối chứng dương khi chạy cùng chân liền kề; chạy tách riêng thì ô đó chưa tự chứng minh — người dùng không bị ảnh
  hưởng.»

### Lời mời cổng không qua nút (hồ sơ `moi-cong-khong-qua-nut`, hàng KY1, T2)

Gốc: `crm-onehub/_acceptance/thanh-ben-khu-dung-chung/`; chủ kho quyết 19/10 «Sửa kit: giao MacBook Pro làm ngay». Lời
mời ở cổng chờ người kết lượt bằng chữ thường — dòng lệnh trong khối chữ, trang thẻ gửi bằng công cụ gửi tệp, không đặt
dòng lệnh hay chữ quyết vào nút của hộp «bước kế». Ở lượt Cổng Bằng chứng của một kho tiêu thụ, phiên thợ đặt dòng ký vào
nút trả lời của hộp «bước kế» của app desktop. App bỏ nút mở đầu «/» hay «!», nút chứa «@», cắt tin của nút ở 300 ký tự,
và bỏ nút khuyến nghị thì mất luôn câu hỏi — người không thấy lời mời. Nút còn điền sẵn «ký hay trả: ký».

- **Điều khoản kết-lượt-cổng** (khối `GATE-END-TURN-CLAUSE` của `skills/acceptance/references/human-facing-language.md`)
  chép nguyên văn ở ba tệp engine và bốn tệp lời dặn của gói `dieu-phoi`, theo bảng chỗ chép `GATE-END-TURN-SITES`.
- **Giới hạn đã khai:** 5 mục nhãn trạng thái và 5 mục chọn ở Cổng Bằng chứng 20/10, ở Notes hợp đồng — đáng nhớ nhất:
  «**Lời, chưa có răng**: điều khoản dặn phiên, không chặn được một phiên lờ nó.» và Ngoài-1 «lượt chấm hay CI chạy trọn
  bộ ca khung điều phối có thể đỏ giả vì ca tin GT-07 chập chờn ngoài vòng — chạy lại là qua.»

### Lệnh đóng cổng vẽ bản đồ bằng bản chép của kho (commit `b2c058d8`, không qua vòng)

Gốc: crm-onehub 20/10, nhánh `feat/ngan-ban-ghi-giu-danh-tinh` — commit chữ ký `80464092f` vẽ lại `LO-TRINH.html`
bằng `product-map.mjs` của gói 2.32.0 đang cài, trong khi kho đã chép một bản mới hơn vào `scripts/`: khối dữ liệu
mất «mốc hiện», bốn bài của kho đỏ ở pre-push và `--check` của kho báo trang lệch (sửa tay ở `50fb669a3`). Nay khối
`MAP-STAGE` của bốn thân đóng cổng (`approve`, `signoff`, `observed`, phiên nghiệm thu) chạy `scripts/product-map.mjs`
của kho khi tệp có, chỉ rơi về bản của gói khi kho không chép — đúng luật «bản chép trong kho thắng bản cài» của
`/road-map:ghim`, vì CI của kho chạy `--check` bằng bản chép. Ca LT-16-ban-kho / LT-16-ban-goi.

**Ai bị ảnh hưởng:** kho đã chép bộ vẽ vào `scripts/` mà bản chép khác bản gói đang cài — nay commit đóng cổng khớp
CI của kho. Kho không chép: như cũ. Không cần làm gì khi nhận.

**Đường đọc-cũ:** trạng thái kênh ghi trước dòng sửa tên kênh của GT1 (chưa có tên kênh gốc) thì suy từ tên tệp như cũ;
tệp trạng thái kênh ghi bằng bản trước GT2 được đọc cả dấu cũ lẫn dấu mới, không lệnh nào bắt chuyển tệp (AC-3 của GT2);
yêu cầu cũ `yeu-cau/` không đổi khuôn. Khối dữ liệu trang giữ bản 2.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI:** chép lại từ thẻ `v2.33.1` một tệp: `lib/evidence-core.cjs` (R3 — nhánh nháy đơn gỡ `''`). Hai mươi
  tám tệp còn lại giống từng byte `v2.33.0`.
- **Máy dev: cài các gói theo ĐÚNG THẺ `v2.33.1` ở MỌI phạm vi** — kể cả `dieu-phoi` (lệnh `tin`, khối hook `Stop` mới) —
  rồi kiểm `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v2.33.1 --root <bản clone kit đã git
  fetch --tags>` — `TỔNG KẾT: ĐẠT …`. Mở phiên MỚI.
- **Kênh liên máy:** mỗi máy chạy `tin vai` một lần (lệnh ở mục GT1 trên). Máy đã `vai` bằng bản cũ trên kênh có gạch
  nối phải chạy `tin vai` lại một lần để trạng thái mang tên gốc (sổ GT1, dòng sửa S4-r1 — bản cũ là `tin` trước dòng
  sửa ấy).

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node scripts/kiem-ban-cai.mjs --ref v2.33.1` (KC1) — dòng TỔNG KẾT ghi vào
hồ sơ `release-2-33-1`.

**crm, theo thứ tự:**

1. **Cài theo thẻ `v2.33.1`** mọi gói crm đang dùng (`acceptance-gate`, `feature-loop`, `dieu-phoi`, `road-map`) ở mọi
   bản ghi; kiểm `kiem-ban-cai.mjs --may --ref v2.33.1`. Mở phiên MỚI.
2. **Lớp chép CI từ thẻ** (`git archive v2.33.1`): chép lại `lib/evidence-core.cjs`.
3. **Mỗi máy `tin vai`** trên kênh liên máy — lại một lần nếu đã `vai` bằng bản cũ trên kênh có gạch nối.
4. **Kiểm ngoài của R3:** sau khi cài, ghim lại `tac-nhan-va`; E9 phải `exit 0`.
5. **Đọc ngưỡng, 14 ngày sau khi nhận:** GT1 — không lần nào chủ kho phải hỏi «phiên hay máy kia đã nhận chưa», và mọi
   yêu cầu trên kênh liên máy có trả lời trỏ về mã (`tin so --kenh … --tu <ngày nhận> --json` in thẳng phán quyết) ·
   GT2 — không vòng nào kẹt ở «chờ chấp nhận» khi người giao đã chấp nhận, và không lời đáp nào bị báo thành công mà
   không tới người hỏi · KY1 — 0 lượt cổng hỏng, đếm bằng `node tests/scripts/moi-cong-khong-qua-nut.test.mjs --dem
   <tệp…>` trên bản ghi phiên; mẫu số bằng 0 thì thước VÔ HIỆU, không đọc thành «0 lỗi».

**Năm dòng số của luật (c)** — bốn vòng có lượt chấm trong cửa sổ (giờ VN; cùng nguồn và cách tính của 2.32.1: dòng 1 từ
commit «implemented» tới commit chữ ký Cổng Bằng chứng, dòng 4–5 từ bảng vai trò của `usage-report.md`):

| Hồ sơ | 1 · làm-xong→quyết-được · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `vong-mo-co-chu-giu` (GT1, T2) | 16 g 18 · 2 (lượt 1 REJECT: tên kênh có gạch nối bị tách sai, ca đỏ thiếu đối chứng dương, ca RT13 đỏ; lượt 2 PASS) | 3 / 1 (3) — ngoài: duyệt sửa lời AC-4/5/9 giữa S3; thêm 2 nếu đếm hai ràng buộc chủ kho đặt 18/10 giữa lúc trình Cổng Phạm vi | 0 | 97 451 · 33,2 / 25,0 / 41,9 | 52 · 48 = 100; ghim lại sau chữ ký 62 |
| `vong-mo-khong-mat-dau` (GT2, T2) | 8 g 18 · 3 (lượt 1 REJECT: bốn lỗ thước trong hợp đồng; lượt 2 PASS còn 2 mục trong hợp đồng mức vừa, thước đổi theo lớp; lượt 3 PASS) | 2 / 1 (3) — ngoài: chọn «sửa thước theo lớp rồi chấm lượt 3» sau dừng-vá | 0 | 96 953 · 37,2 / 31,1 / 31,6 | 47 · 47 · 47 = 142 |
| `nhay-don-nhan-doi` (R3, T3) | 2 g 25 · 1 (PASS) | 2 / 0 (4) — không có Cổng Đáng; Gate 1.5 không thấy dấu ký nào trong hồ sơ | 0 (ca biên: một lệnh đường nền quá trần 180 s, lượt vẫn PASS) | 24 807 · 59,4 / 12,2 / 28,4 | 45; ghim lại sau chữ ký 69 (đỏ) · 69 · 72 · 71 · 78 |
| `moi-cong-khong-qua-nut` (KY1, T2) | 8 g 39 · 3 (lượt 1 REJECT: chỗ trỏ ở Cổng 1.5 cắt một cụm ca P85b ghim, bản đồ cũ; lượt 2 REJECT: ca GT-07 chập chờn ngoài vòng, dừng-vá; lượt 3 PASS sau khi thu AC-9) | 2 / 1 (3) — ngoài: chọn «lối 1» thu AC-9 sau dừng-vá | **1** (lượt 2, ca GT-07 ngoài vòng — hồ sơ tự xếp «cạnh gãy hạ tầng», dòng phán quyết ghi REJECT) | 79 861 · 49,7 / 12,7 / 37,7 | 47 · 48 · 47 = 143; ghim lại sau chữ ký 44 + 61 |

Gộp bốn hồ sơ: 299 072 out-token, vật 41,1 / tìm-lỗi 22,6 / tổng hợp 36,3 %.

**Đọc số:** cả bốn vòng ở trong trần lượt gọi người nếu không đếm hai ràng buộc của GT1; ba vòng có một lượt ngoài thiết
kế, đều là chọn lối sau một lượt chấm hỏng (sửa lời AC, dừng-vá). Hạ tầng đốt một lượt của KY1 vì một ca của chính gói
GT1 chập chờn — cạnh gãy giữa hai vòng chạy song song trên cùng gói. Ghim lại sau chữ ký tốn 44–78 phút mỗi lần, ngang
một lượt chấm. **Điều kiện tin cậy:** (i) `git diff v2.33.0 <cây mốc> -- feature-loop/workflows/ feature-loop/agents/`
rỗng — đường verdict không đổi; (ii) lượt chấm sai do phép-đo-tự-dối giữa hai mốc: 0.

**Dự báo năm dòng cho thay đổi của mốc này:** 1 = · 2 ↓ ngoài thiết kế (chủ kho thôi hỏi «phiên hay máy kia đã nhận
chưa» — GT1, GT2; lời mời cổng không mất trong nút — KY1) · 3 = · 4 = · 5 =.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .` (20/10).
**N không tăng so với mốc 2.33.0 (vẫn 1) — dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.33.0 — 18/10/2026

Lộ trình đọc được trong một phút, và hồ sơ đã ký luôn tươi. Có **hai hồ sơ được ký** — tập đối chiếu bằng
`scripts/rel-cua-so.sh` (AC-4 của hồ sơ mốc): `road-map-de-dung` (RD1, #381) và `ho-so-da-ky-giu-tuoi` (K-A, #369). Kho
chờ nhận: `crm`. Bốn gói `acceptance-gate`, `feature-loop`, `dieu-phoi`, `road-map` cùng lên `2.33.0` (`acceptance-gate`
và `feature-loop` đổi vật; `dieu-phoi`, `road-map` chỉ đổi số); `diagram-design` giữ `2.7.1`. Tag `v2.33.0` gắn vào commit
gộp PR mốc.

**Vì sao 2.33.0** (minor): luật gate mới (nhãn «đỏ sẵn trên nền» mà lưới trước-gộp và kiểm lại bằng chứng đọc), lệnh mới
(giữ tươi), năm khoá mới của khối dữ liệu trang (chỉ thêm — bản 2 giữ), năm cờ có tên và luật cắt lượt mới (ADR 0026).
Không gãy đường đọc-cũ.

### Road-map dễ dùng (hồ sơ `road-map-de-dung`, hàng RD1, T2)

- **Bỏ mốc ngoài** (ADR 0026): việc của người không còn là mốc. Skill cắt lượt xếp mỗi mục vào một trong năm loại
  (phát triển · sự kiện tạo hạn · đo giá trị · vận hành thuần · việc cần kết quả vận hành); việc vận hành ra khỏi kho,
  liệt dưới «Ra khỏi kho» ở mô tả PR. Skill quyết `han` hay `han-cung`, mã vận hành không vào phạm vi của hàng tự phục vụ.
- **Luật «chỉ việc phát triển» ở mọi lần đọc tệp** — trang, bản xem chữ, thẻ khởi động: năm cờ có tên
  (`moc-ngoai-da-bo`, `moc-chua-khai-loai`, `dung-tren-moc`, `du-lieu-sai-gia-tri`, `thieu-hang-sinh-gia`).
- **Khối Mốc đọc bằng tên:** mỗi việc hiện bằng câu giao đầy đủ, mã đứng sau; mốc chỉ hiện khi có việc; việc thuộc mốc
  đầu tiên (theo ngày) liệt nó. Trang crm và trang của phiên đọc **một mô hình hiển thị** trong khối dữ liệu: năm khoá
  `hang[].ten_hien_thi`, `moc[].hien`, `moc[].viec_hien`, `moc[].con_lai`, `chua_hen_moc`.
- **Rà soát** nhắc mốc đã qua ngày chưa khép (một dòng gom) và việc chưa có tên ngắn (chỉ ở kho đã dùng tên ngắn; không
  lên trang).
- **Giờ máy nối tiếp theo làn:** mỗi lộ trình một làn, xếp theo phụ thuộc trước, ngày sau; nhãn «máy chạy 24/24 — chưa
  đo nhịp ngày». Trần độ dài trang 0,4 so với trang 2.21.0 cùng kho (chủ kho chốt 17/10).
- **Giới hạn đã khai:** 16 mục ở Notes hợp đồng — đáng nhớ nhất: ba mốc mà mốc gần hạn chờ mốc xa hạn có thể báo «quá
  tải» sai (Ngoài-3); một việc liệt ở nhiều mốc bị cộng giờ máy nhiều lần (Ngoài-9).
- **Sau gộp:** main đỏ 4 ca của `lo-trinh-du-lieu-ngay` (nền so chứa RD1) — sửa ở #383, chủ kho cho; bộ ca điều phối
  không nằm trong bộ ca của lượt chấm, chỉ CI chạy (hạt giống `docs/plans/2026-10-18-hat-giong-bo-ca-dieu-phoi-ngoai-luot-cham.md`).

### Hồ sơ đã ký luôn tươi (hồ sơ `ho-so-da-ky-giu-tuoi`, hàng K-A, T3)

- **Lệnh giữ tươi** (`feature-loop/scripts/giu-tuoi.mjs`): theo khoảng gộp trên nhánh chính, ghim lại hồ sơ đã ký bị
  chạm, quy mỗi cái đỏ về đúng PR gây ra (hoặc «đỏ sẵn trước khoảng», «hạ tầng»), in tồn đọng và giờ máy.
- **Nhãn «đỏ sẵn trên nền»:** khoá `feature_loop.do_san_tren_nen` (mặc định **tắt**) — bật thì vòng khác đi tiếp khi
  cùng cái đỏ đã ghi trên nhánh chính; lưới trước-gộp và kiểm lại bằng chứng đọc nhãn qua `lib/do-san-tren-nen.cjs`.
- **Khoá vắng:** lưới, thẻ và bản đồ giống từng byte bản trước trên bộ hồ sơ thật của mọi kho có trên máy (AC-8).
- **Giới hạn đã khai:** 10 mục ở Notes hợp đồng — máy quá tải cắt cả hai bản giống nhau thì phép so có thể xanh dù chưa
  chạy xong (Ngoài-1, Ngoài-3); một lỗi thật có thể bị xếp nhầm là «hạ tầng» (Ngoài-9).

**Đường đọc-cũ:** khối dữ liệu trang giữ bản 2, năm khoá mới chỉ thêm; bộ đọc gặp trang cũ thiếu khoá thì cờ vàng «khối
chưa mang mô hình hiển thị — vẽ lại bằng bộ kit mới». Lộ trình cắt trước luật 17/10 hiện cờ vàng có tên; không có đường
đọc riêng cho mốc ngoài cũ — cắt lại bằng skill mới là hết. Bản trước đọc hồ sơ mang dòng `nen-do`/`do_san` không vỡ
(AC-9 của K-A).

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI:** chép lại từ thẻ `v2.33.0` bảy tệp: `scripts/lo-trinh.mjs`, `scripts/gio-may.mjs`, `scripts/cat-luot.mjs`
  (RD1); `scripts/product-map.mjs`, `lib/evidence-core.cjs`, `lib/nhan-canh-gay.cjs` và tệp MỚI `lib/do-san-tren-nen.cjs`
  (K-A). Bảy tệp chép CÙNG MỘT commit; hai mươi hai tệp còn lại giống từng byte `v2.32.1`.
- **CI của kho cần `fetch-depth: 0` khi bật khoá `feature_loop.do_san_tren_nen`** — lưới tìm dòng nền ở điểm tách với nhánh
  chính (merge-base); clone nông không tính được điểm tách, nên pin mang nhãn thành VIOLATION — đóng về phía đỏ (sổ K-A,
  dòng sửa S4-r1). Khoá vắng thì không đổi gì.
- **Máy dev: cài các gói theo ĐÚNG THẺ `v2.33.0` ở MỌI phạm vi**, rồi kiểm `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs
  --may --ref v2.33.0 --root <bản clone kit đã git fetch --tags>` — `TỔNG KẾT: ĐẠT …`.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node scripts/kiem-ban-cai.mjs --ref v2.33.0` (KC1) — dòng TỔNG KẾT ghi vào
hồ sơ `release-2-33-0`.

**crm, theo thứ tự:**

1. **Cài theo thẻ `v2.33.0`** mọi gói crm đang dùng ở mọi bản ghi; kiểm `kiem-ban-cai.mjs --may --ref v2.33.0`. Mở phiên MỚI.
2. **Lớp chép CI từ thẻ** (`git archive v2.33.0`): bảy tệp ở trên, cùng một commit; bật khoá `do_san_tren_nen` thì CI
   đặt `fetch-depth: 0`.
3. **Vẽ lại `LO-TRINH.html`** trong PR nhận. Lộ trình trên `onehub` (b22c0a329, 18/10) đã cắt lại theo luật 17/10: 0 cờ ở
   OKR và việc dự án; kho tài liệu thêm một dòng Rà soát «9 việc chưa có tên ngắn». Lộ trình nào còn mốc ngoài hay mốc
   chưa khai loại thì cắt lại bằng skill cắt lượt mới.
4. **Trang Lộ trình trong sản phẩm** đọc năm khoá mô hình hiển thị thay vì tự lọc, kèm một ca đối chiếu trang với tập hiển
   thị của khối.
5. **Bảy mục crm đang đứng chờ K-A** (hồ sơ cơ hội của K-A) có công cụ ngay khi crm cài mốc này; ngưỡng của K-A đọc
   sau khi crm cài mốc VÀ bật khoá, 14 ngày (hợp đồng K-A).

**Năm dòng số của luật (c)** — hai vòng có lượt chấm trong cửa sổ (giờ VN):

| Hồ sơ | 1 · làm-xong→quyết-được · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · token S4 | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `road-map-de-dung` (RD1, T2) | 8 g 43 · 3 (lượt 1 REJECT lỗi trong hợp đồng; lượt 2 REJECT chỉ vì sổ giới hạn thiếu hàng; lượt 3 PASS mang sang) | 2 / 4 (3) — ngoài: trần độ dài 0,4 · lời AC-5 · ô «ký hay trả» bỏ trống · cho sửa main đỏ | 1 (lượt 2, P179) | không tách khối — `usage-report.md` chỉ tách theo model | ~47 · ~46 · ~46; ghim lại sau chữ ký 39 + 41 |
| `ho-so-da-ky-giu-tuoi` (K-A, T3) | 12 g 25 · 3 (lượt 3 PASS) | 3 / ≥ 2 (4) — ngoài: duyệt lại phạm vi sau lượt 1 · dời bản so E8 | chưa đếm (hồ sơ K-A) | không tách khối | xem `run-log.jsonl` của hồ sơ |

**Đọc số:** cả hai vòng vượt trần lượt gọi người vì quyết định giữa vòng (RD1: trần độ dài trang, lời AC sau duyệt; K-A:
duyệt lại phạm vi) — số đọc được, chưa đủ hai mốc để so. **Điều kiện tin cậy:** (i) `git diff v2.32.1 <cây mốc> --
feature-loop/workflows/ feature-loop/agents/` — đường verdict; (ii) lượt chấm sai do phép-đo-tự-dối giữa hai mốc: 0.

**Dự báo năm dòng cho thay đổi của mốc này:** 1 = · 2 ↓ ngoài thiết kế (lộ trình đọc trong một phút, ít hỏi «việc nào
còn») · 3 ↓ (giữ tươi quy đỏ về PR, bớt lượt bị nền đỏ đốt — khi khoá bật) · 4 = · 5 =.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .` (18/10).
**N không tăng so với mốc 2.32.1 (vẫn 1) — dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.32.1 — 17/10/2026

Bản vá của 2.32.0 cho sự cố ở kho tiêu thụ đầu tiên nhận nó: `crm-onehub#375` (Mac Studio, 17/10) — nhận 2.32.0 ở PR
crm #463 thì bước Product map `--check` của CI đỏ «LO-TRINH.html lệch» hai lần. Từ 2.32.0 (RM3b) bộ vẽ trang lộ trình
lấy ý ở **thư mục chính** của kho, trong khi trang được commit và CI vẽ lại từ cây đang kiểm; ở crm thư mục chính lùi
nền, thiếu sáu tín hiệu của #452, nên trang vẽ trong worktree khác trang CI. Có **một hồ sơ được ký** — tập đối chiếu
bằng `scripts/rel-cua-so.sh` (AC-4 của hồ sơ mốc): `ve-lo-trinh-doc-tin-hieu-cua-cay` (VA2, #378). Kho chờ nhận: `crm`
— nhận **2.32.1 thay cho 2.32.0**. Mốc đi **làn V**, không dựng răng mới. Bốn gói `acceptance-gate`, `feature-loop`,
`dieu-phoi`, `road-map` cùng lên `2.32.1` (chỉ `acceptance-gate` đổi vật; `dieu-phoi`, `road-map` chỉ đổi số);
`diagram-design` giữ `2.7.1`. Tag `v2.32.1` gắn vào commit gộp PR mốc.

**Vì sao 2.32.1** (patch): sửa hành vi của 2.32.0, không thêm bề mặt mới — không lệnh, không khoá cấu hình, không tệp
mới trong lớp chép CI.

### Trang lộ trình vẽ trong worktree khớp CI (hồ sơ `ve-lo-trinh-doc-tin-hieu-cua-cay`, hàng VA2, T2)

Gốc: `_acceptance/cua-tin-hieu-goc-moi-worktree/` — Known limit Ngoài-4 của RM3b thành ca thật. Tái hiện ở
`_acceptance/ve-lo-trinh-doc-tin-hieu-cua-cay/repro/` (2.32.0 đỏ, 2.31.0 xanh).

- **Bộ vẽ trang** (`product-map.mjs`, và bước khởi tạo lộ trình đi qua cùng hàm vẽ) chỉ lấy tệp ý **đã git theo dõi**
  trong **chính cây đang vẽ**; nội dung đọc từ đĩa của cây ấy (tệp vừa `git add` hay vừa sửa được commit cùng trang).
  Vẽ trong worktree, thư mục chính hay bản tải sạch đều ra cùng một trang như CI.
- **Bộ đọc tương tác giữ RM3b:** thẻ khởi động, `tin-hieu.mjs --chua-gom/--duong/--rang/--cau` và skill gom vẫn đọc hộp
  ý chung ở thư mục chính. Chủ kho duyệt thu hẹp đúng chân bộ vẽ trang trong AC-2 của RM3b.
- **Không đổi:** kho không khai `tin_hieu`, kho khai mà mọi ý đã commit, và gốc là thư mục ngoài git — trang giống từng
  byte 2.32.0 (AC-4).
- **Giới hạn có tên:** ý chưa commit chỉ lên trang khi được commit; kho giữ mọi ý ngoài git thì trang không có khối
  đường đi tín hiệu. Ý chưa commit xem ở thẻ khởi động và `tin-hieu.mjs --chua-gom` — **KHÔNG** ở `/road-map:xem` (lệnh
  ấy không hiện tín hiệu; một câu trong `skills/acceptance/references/lo-trinh-du-lieu.md` nói nhầm điều này — Ngoài-3,
  giữ tới vòng chạm tài liệu kế).
- **Giới hạn đã khai:** 5 mục ở Notes hợp đồng — đáng nhớ nhất: thư mục không có git riêng nằm trong một kho git khác
  thì trang không hiện ý nào (Ngoài-5); nguồn khai ngoài kho hay bằng đường tuyệt đối, hoặc git lỗi lạ, thì trang có thể
  lệch mà không cảnh báo (Ngoài-4).
- **Hạ tầng lượt chấm:** vùng 2 của suite plugins nay chạy 671 giây kể cả khi máy rảnh — quá trần 10 phút mỗi lệnh của
  tác tử chấm. Vòng nào chạy suite này cần một eval `long_running` mang chính lệnh ấy (tiền lệ `release-2-32-0` E3i).

**Đường đọc-cũ:** không đổi khuôn tệp nào; khối dữ liệu trang giữ bản 2.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI:** chép lại từ thẻ `v2.32.1` hai tệp. Luôn cần: `scripts/product-map.mjs` (VA2 — bộ vẽ bật lọc theo
  dõi). Kho khai `tin_hieu`: `scripts/tin-hieu.mjs` (VA2). Hai tệp chép CÙNG MỘT commit; hai mươi sáu tệp còn lại giống
  từng byte `v2.32.0`.
- **Máy dev: cài các gói theo ĐÚNG THẺ `v2.32.1` ở MỌI phạm vi**, rồi kiểm `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs
  --may --ref v2.32.1 --root <bản clone kit đã git fetch --tags>` — `TỔNG KẾT: ĐẠT …` và không còn dòng `VÀNG may:`.
- **Kho có lộ trình và cửa tín hiệu:** vẽ lại `LO-TRINH.html` trong PR nâng kit — vẽ ở worktree nào cũng được.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node scripts/kiem-ban-cai.mjs --ref v2.32.1` (KC1) — dòng TỔNG KẾT ghi
vào hồ sơ `release-2-32-1`.

**crm, theo thứ tự** (nhận 2.32.1 THAY CHO 2.32.0; mọi bước nhận của 2.32.0 vẫn áp):

1. **Khi nào:** máy Mac Studio, SAU khi chuỗi đêm M5 gộp xong (~03:00Z 18/10) — onehub đang giữ; ở quãng lặng: không
   lượt S4 nào đang chạy, không vòng nào giữa hai cổng.
2. **PR nhận đang mở với 2.32.0 (crm #463):** đổi sang thẻ `v2.32.1` — làm đủ các bước 2.32.0, chỉ thay số thẻ.
3. **Cài theo thẻ `v2.32.1`** mọi gói crm đang dùng (`acceptance-gate`, `feature-loop`, `dieu-phoi`, `road-map`) ở mọi
   bản ghi (phạm vi `user`, gốc crm, từng cây phụ có phiên); kiểm `kiem-ban-cai.mjs --may --ref v2.32.1`. Mở phiên MỚI.
4. **Lớp chép CI từ thẻ** (`git archive v2.32.1`): sáu tệp của 2.32.0 lấy từ thẻ mới — trong đó `scripts/product-map.mjs`
   và `scripts/tin-hieu.mjs` mang bản vá. Đo lại bằng đường nền sau khi chép.
5. **Vẽ lại `LO-TRINH.html`** ngay trong worktree của PR nhận — **bỏ lối lách** vẽ trong bản `git clone --no-hardlinks`.
   Ý gửi bằng `/road-map:gui` mà chưa commit không lên trang (đúng hành vi mới); muốn chúng lên trang thì commit tệp ý.
6. **Đọc ngưỡng:** bước Product map `--check` của CI xanh ở PR nhận với trang vẽ trong worktree; 14 ngày sau đó (tới
   31/10) 0 lượt CI crm đỏ «LO-TRINH.html lệch» do tín hiệu, với N = số commit chạm `LO-TRINH.html` (N = 0 → chưa đọc
   được). Ngưỡng của 2.32.0 (mục crm bước 8) giữ nguyên.

**Năm dòng số của luật (c)** — một vòng có lượt chấm trong cửa sổ (giờ VN; cùng nguồn và khuôn khối token của 2.32.0):

| Hồ sơ | 1 · làm-xong→quyết-được · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `ve-lo-trinh-doc-tin-hieu-cua-cay` (VA2, T2) | 3 g 36 · 3 (lượt 1 PASS kèm một lỗi phép đo trong hợp đồng; lượt 2 BLOCKED vì hạ tầng, thử lại cùng lượt PASS) | 2 / 0 (3) — Cổng Đáng và Phạm vi ký chung một câu | **1** — vùng 2 suite plugins quá 10 phút (đo riêng 671 s xanh); +1 ca biên: một lượt BLOCKED ngay khâu tham số (0 tác tử, lỗi nhúng tham số của phiên) | 79 573 · 47,1 / 17,3 / 35,6 | 48 · 55 · 51 = 154 |

**Đọc số:** dòng 1 ngắn hơn trung vị 2.32.0 (8 g 46) vì chữ ký không qua đêm; hạ tầng đốt một lượt đúng lớp đã gặp ở
RM3b và mốc 2.32.0 — nay đo được nguyên nhân là chính độ dài vùng 2, không phải tải song song. **Điều kiện tin cậy:**
(i) `git diff v2.32.0 <cây mốc> -- feature-loop/workflows/ feature-loop/agents/` rỗng — đường verdict không đổi;
(ii) lượt chấm sai do phép-đo-tự-dối giữa hai mốc: 0. Dòng 4–5 đọc được, nhưng một vòng không đủ để so mốc.

**Dự báo năm dòng cho thay đổi của mốc này:** 1 = · 2 ↓ ngoài thiết kế (crm thôi phải vẽ trong bản tải riêng) · 3 = ·
4 = · 5 =.

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .` (17/10).
**N không tăng so với mốc 2.32.0 (vẫn 1) — dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.32.0 — 17/10/2026

Cửa sổ 2.31.0 → 2.32.0 (15/10 chiều → 17/10) là **gói `road-map` hoàn tất theo hướng B′** cộng **lượt chấm lại không
tự dối**. Điểm dừng do chủ kho chốt 17/10: «chọn điểm dừng để đóng mốc và lộ trình, rồi dọn trước khi mở mốc mới» —
phía kit là bản này, ứng với mốc «Gói road-map hoàn tất theo B′» (19/10) của lộ trình kit. Có **tám hồ sơ được ký** —
tập đối chiếu bằng `scripts/rel-cua-so.sh` (AC-4 của hồ sơ mốc): máy tự áp chính sách lộ trình (RM2, T3), kho mới cài
gói `road-map` có sẵn lộ trình (RM4), lộ trình tính bằng giờ máy (RM6), kho cam kết có lộ trình chặn mở việc ngoài kế
hoạch (RM5, T3), cửa tín hiệu giữa chiến dịch (RM3), khối dữ liệu mang giờ máy và ngày dự kiến (RM6c), cửa tín hiệu một
gốc cho mọi worktree (RM3b), lượt chấm lại không tự dối (VA1). Cộng **một vòng máy thông**: dự báo đóng băng không mất
khi dời ngày mốc (RM6b, `machine-cleared`, cửa veto mở). Cả chín vòng chạy trên máy MacBook Pro. Kho chờ nhận: `crm` —
máy Mac Studio, đợt nhận kế sau 2.31.0. Mốc đi **làn V**, không dựng răng mới. Bốn gói `acceptance-gate`,
`feature-loop`, `dieu-phoi`, `road-map` cùng lên `2.32.0` (lần này `dieu-phoi` và `road-map` đều đổi vật);
`diagram-design` giữ `2.7.1`. Tag `v2.32.0` gắn vào commit gộp PR mốc.

**Vì sao 2.32.0** (minor): mốc thêm bề mặt mới cho kho tiêu thụ — bốn lệnh mới của gói `road-map`, khoá cấu hình mới
`lo_trinh.chan`, chính sách tự áp trên mốc phát hành, bước 5d của `acceptance-init`, hai tệp mới trong lớp chép CI, giờ
máy và ngày dự kiến trên trang lộ trình. GUIDE: «minor cho luật gate mới».

**Luật chiều rộng (b):** cửa sổ chở nhiều vòng meta hơn trần «một vòng meta giữa hai mốc kho nhận». Gói `road-map` là
MỘT kết quả chủ kho gọi tên làm luôn 15/10 (bảy hàng, một mốc); VA1 là nới luật (b) chủ kho quyết 16/10 «đi cùng bản
phát hành gói road-map, không phải tiền lệ».

**Lớp chép CI 26 → 28 tệp:** thêm `scripts/gio-may.mjs` và `lib/chan-lo-trinh.cjs`; sáu tệp đổi byte so với `v2.31.0`
— kể ở mục «Kho tiêu thụ làm gì khi nhận». Hai mươi hai tệp còn lại giống từng byte `v2.31.0` (AC-8 đo trên cây mốc,
danh sách mong đợi đọc TỪ chính gạch ghi chú). Diff engine của cửa sổ còn ở: `scripts/lo-trinh-khoi-tao.mjs` (mới),
`scripts/do-vong.mjs` (mới), `scripts/gui-tin-hieu.mjs` (mới), `scripts/config-patch.mjs`, `scripts/start-scan.mjs`,
`hooks/acceptance-evidence-gate.js`, `commands/acceptance-init.md` (bước 5d),
`skills/acceptance/references/lo-trinh-du-lieu.md`, `feature-loop/skills/feature-loop/SKILL.md`,
`feature-loop/scripts/carry-plan.mjs`, `feature-loop/scripts/s4-args.mjs`, `feature-loop/scripts/thuoc-vat.mjs`, năm tệp
`dieu-phoi/scripts/` (`cua-tin-hieu.mjs` mới, `yeu-cau.mjs`, `phat-lich.mjs`, `dieu-phoi.mjs`, `mau/LUAT.md`) và sáu tệp
`road-map/` (`README.md`, bốn lệnh mới `gui`, `ghim`, `bo-ghim`, `tra-lai`, lệnh `xem` đổi).

### Lệnh mới của gói `road-map`

| Lệnh | Làm gì | Ghi gì | Vòng |
|---|---|---|---|
| `/road-map:gui <câu>` | Gửi một ý vào cửa tín hiệu; được trả «đã ghi, xử ở mốc khép» | Một tệp `nguoi-<tên git>-<n>.json` ở thư mục nguồn của **thư mục chính** của kho (chưa theo dõi git) | RM3, RM3b |
| `/road-map:ghim <mã>` | Miễn trừ một hàng khỏi tự áp; báo trước đang chờ của hàng bị huỷ ở lần áp kế | Một dòng sổ `<tệp lộ trình>.so.jsonl`; tệp lộ trình không đổi | RM2 |
| `/road-map:bo-ghim <mã>` | Bỏ miễn trừ; đề xuất vừa bị trả vẫn bị chặn tới khi căn cứ đổi | Một dòng sổ | RM2 |
| `/road-map:tra-lai <mã>` | Hoàn tác lần áp cuối của mã; mục máy chuyển đã bị sửa tay thì từ chối | Tệp lộ trình + một dòng sổ | RM2 |
| `/road-map:xem` (đổi) | Bản đồ «Xong · Đang dở · Kế» + «Rà soát» + «Tự áp» + «Giờ máy theo mốc» (lệnh nền đổi `--ra-soat` → `--xem`) | Không ghi | RM2, RM6 |

`ghim`, `bo-ghim`, `tra-lai` chỉ người gõ (khoá model-invocation, danh sách `LOCKED_ROAD_MAP` của P32, đoạn bổ sung
15/10 ở ADR 0002 — bảy lệnh khoá của `acceptance-gate` giữ nguyên); `gui` và `xem` để mở. Gói vẫn không có hook,
`acceptance-init` vẫn không tự bật gói.

### Máy tự áp chính sách lộ trình (hồ sơ `ap-chinh-sach-lo-trinh`, hàng RM2, T3)

Gốc: vòng 2 của gói `road-map` theo B′ (`docs/findings/2026-10-14-kien-truc-roadmap-plugin.md`, ADR 0025). Số đo nền
ở crm 03–14/10: 8 lần commit dời hàng bằng tay trong 12 ngày.

- **Chính sách khai một lần trên mốc phát hành** (`loai: phat-hanh`):
  `"chinh_sach": {"tu_ap": true, "tuoi_ngay", "tran_ke_tiep", "nhip_ngay": 1, "tran_ap": 5}`. Chiến dịch đang chạy là
  mốc phát hành gần nhất có ngày ≥ hôm nay. Khai sai dạng, hay khai ở mốc không phải phát hành → một cờ trên trang.
- **Báo trước rồi mới áp:** `lo-trinh.mjs --ap [--json] [--write]`. Ngày đầu chỉ báo trước, tệp lộ trình không đổi; sau
  `nhip_ngay` ngày đề xuất còn nguyên thì máy dời, tối đa `tran_ap` hàng mỗi ngày — dời mốc vào cuối mốc đang chạy,
  chờ điều kiện vào `chan_troi`, bác vào `da_bac`. Mở việc từ một hàng (khối `S0-MO-O`) thì máy áp trước, hàng đang mở
  không bị đụng; commit riêng `lo-trinh(may-ap): <n> hàng — <ngày>`.
- **Sổ tự áp** `<tệp lộ trình>.so.jsonl` cạnh tệp lộ trình, chỉ thêm dòng, mỗi dòng mang ngày. Máy chỉ ghi tệp lộ
  trình đúng dạng chuẩn (`JSON.stringify(…, null, 2)` + một dòng cuối); khác dạng → thoát 2 «tệp lộ trình không ở dạng
  chuẩn — máy không ghi».
- **Thẻ `/acceptance-gate:start`** thêm dòng `Tự áp: N báo trước (áp từ …) · M đã áp 7 ngày qua`.
- **Không đổi:** kho không có chiến dịch đang chạy khai `tu_ap: true` thì `--ra-soat`, `--mo-o` và thẻ giống từng byte
  2.31.0. Trang lộ trình không hiện sổ hay ghim. Máy không bao giờ tự chặn.
- **Giới hạn đã khai:** 13 mục ở Notes hợp đồng — đáng nhớ nhất: kho còn bản chép `scripts/lo-trinh.mjs` cũ thì máy vẫn
  tự dời nhưng `/road-map:tra-lai` báo «tham số lạ» (Ngoài-8); tệp lộ trình có BOM ở kho bật tự áp có thể làm vỡ thẻ
  khởi động và lệnh xem (Ngoài-10).
- **Ai bị ảnh hưởng:** chỉ kho khai `tu_ap: true` trên mốc. **Khi update:** chép lại `scripts/lo-trinh.mjs` cùng
  `scripts/gio-may.mjs`; cài `road-map` nếu muốn ba lệnh ghim / bỏ ghim / trả lại.

### Kho mới cài gói `road-map` có sẵn lộ trình (hồ sơ `kho-moi-cai-goi-road-map`, hàng RM4, T2)

Gốc: nấc 2 của ADR 0025 — kho trống tự khai lộ trình phải làm năm việc tay, và `product-map.mjs --check` đỏ tới khi đủ.

- **Bước 5d mới của `/acceptance-gate:acceptance-init`** (khối `INIT-LO-TRINH`) chạy
  `scripts/lo-trinh-khoi-tao.mjs --root <path> --write`, kể cả khi cấu hình đã có. Chỉ làm gì khi `.claude/settings.json`
  đã commit của kho bật `road-map@<chợ>` — `settings.local.json` và phạm vi người dùng không tính; không bật → một dòng,
  0 byte đổi.
- **Năm bước hội tụ, chạy lại an toàn:** khai `lo_trinh.tep` → miễn trừ `LO-TRINH.html` trong `t1_skip_globs` (chế độ mới
  `config-patch.mjs --append`) → lộ trình rỗng đúng khuôn ở `docs/plan/lo-trinh.json` → chép các tệp CI mang nhãn
  `[only-if-declared: lo_trinh]` khi kho đã chép lớp CI → vẽ trang. Thoát 0 xong · 2 từ chối, không ghi gì · 3
  `.claude/settings.json` hỏng.
- **Thẻ khởi động của lộ trình rỗng** chỉ đường: thêm việc bằng skill cắt lượt, rồi mở bằng `/feature-loop:feature-loop <mã>`.
- **Không đổi:** kho không cài `road-map` ở phạm vi kho — đo trên mọi kho của máy (AC-9): 0 byte. Không có lệnh khởi tạo
  riêng; máy không tự cài gói hộ kho.
- **Giới hạn đã khai:** 25 mục — nhiều nhất cửa sổ, phần lớn là ca đo có thể xanh khi bước không chạy. Đáng nhớ nhất:
  danh sách miễn trừ viết dạng gạch sát lề thì mục mới chèn sai chỗ, `config.yaml` thành không hợp lệ (Ngoài-7,
  Ngoài-15); khoá trỏ tệp ngoài kho thì lệnh báo «không ghi gì» mà đã thêm một dòng miễn trừ (Ngoài-19, Ngoài-25).
- **Ai bị ảnh hưởng:** kho chọn cài `road-map --scope project`. **Khi update:** không bước tay; kho muốn lộ trình thì cài
  gói rồi chạy lại `acceptance-init`.

### Lộ trình tính bằng giờ máy (hồ sơ `lo-trinh-gio-may`, hàng RM6, T2)

Gốc: ý định chủ kho 15/10 (hạt giống `2026-10-15-hat-giong-gio-may-va-token-lo-trinh`), Cổng Đáng ký 15/10.

- **Mỗi việc trên trang có một dòng giờ máy.** Khoá `gio_may` trên hàng (số dương hoặc `[thấp, cao]`); vắng thì máy ước
  theo hạng (T2 4–7 · T3 7–10 · hàng cắt bản 1,5–2), đủ năm vòng đo cùng hạng thì theo số đo. Khoá sai dạng → cờ.
- **Mỗi mốc in tổng giờ máy** của việc chưa giao; có dự báo đóng băng thì in «dự báo lúc bắt đầu (dd/mm): hoàn tất
  dd/mm» kèm cờ vàng «mốc quá tải». Trang vẫn tất định, không phụ thuộc hôm nay.
- **Dự báo đóng băng:** `--mo-o` ghi `_acceptance/<slug>/du-bao.json` một lần, không ghi đè. Lệnh mới
  `lo-trinh.mjs --do-lech` so dự báo với ngày mốc khép thật.
- **Đo vòng:** `scripts/do-vong.mjs` (mới) đọc bản ghi phiên rồi nối dòng `kind:"gio-may"` (giờ máy · giờ chờ · token ·
  % hạn mức tuần) vào run-log ở cuối lượt chấm (khối SKILL `S4-DO-VONG`). Lần đọc hạn mức lưu ở tệp cục bộ của máy
  `~/.claude/acceptance-gate/han-muc.jsonl` (hoặc `HAN_MUC_TEP`).
- **Không đổi:** đầu ra máy đọc (`--ra-soat`, `--ap`, `--mo-o`, khối dữ liệu) giống byte khi kho không khai `gio_may` và
  không hồ sơ đo. **Trang người nhìn CÓ đổi** — thêm dòng giờ máy.
- **Giới hạn đã khai:** 6 mục — đáng nhớ nhất: một dòng hỏng trong tệp hạn mức của máy chặn bước đo của MỌI vòng trên
  máy tới khi gỡ (Ngoài-1, Ngoài-2); gọi `do-vong.mjs` qua đường tắt thì thoát êm mà không ghi gì (Ngoài-3). Ngoài-6
  thành RM6b dưới.
- **Ai bị ảnh hưởng:** MỌI kho khai `lo_trinh.tep` — trang vẽ bằng 2.31 thì `--check` của 2.32 đỏ «LO-TRINH.html lệch
  với tệp ý định và hồ sơ — chạy: …» cho tới khi vẽ lại. **Khi update:** chép `scripts/gio-may.mjs` CÙNG
  `scripts/lo-trinh.mjs`, rồi vẽ lại `LO-TRINH.html` một lần.

### Dự báo đóng băng không mất khi dời ngày mốc (hồ sơ `du-bao-dong-bang-theo-ma-moc`, hàng RM6b, T2 — máy thông)

Gốc: Ngoài-6 của RM6 — thói quen ghi đè ngày mốc bằng ngày phát hành thật (5/5 mốc) làm trang mất dòng dự báo.

- **Bộ đọc khớp dự báo theo mã việc lúc đóng băng**, chỉ khi hồ sơ thuộc chính lộ trình ấy; dời ngày hay đổi tên mốc
  vẫn giữ dòng «dự báo lúc bắt đầu», cờ quá tải tính theo mục tiêu mới, `--do-lech` đọc được mốc đã ghi đè ngày. Nhiều
  mốc cùng nhận một dự báo: tên khớp nguyên văn > chung nhiều mã nhất > tên bỏ ngày khớp > đứng trước.
- **Không đổi:** khuôn `du-bao.json` và bên ghi; không mốc nào đổi → trang và bốn lệnh giống từng byte (AC-7).
- **Giới hạn đã khai:** 0 — lượt chấm không có mục nào trong hay ngoài hợp đồng. Hồ sơ `machine-cleared`, cửa veto mở.
- **Khi update:** cùng tệp chép `scripts/lo-trinh.mjs` với RM6.

### Kho cam kết có lộ trình: chặn mở việc ngoài kế hoạch (hồ sơ `kho-cam-ket-co-lo-trinh`, hàng RM5, T3)

Gốc: nấc 3 + nấc 4 của ADR 0025. Đo trước: từ 10/10, 13/40 hồ sơ mới của kit và 11/49 của crm không thuộc hàng nào.

- **Khoá mới `lo_trinh.chan`** trong `_acceptance/config.yaml` — vắng hoặc `false` là tắt, chỉ có hiệu lực khi `road-map`
  bật ở `.claude/settings.json` của kho. Khuôn cấu hình của `acceptance-init` không có khoá này. CỘNG — duyệt ở Cổng
  Phạm vi của RM5 (ADR 0018).
- **Một bộ đọc `lib/chan-lo-trinh.cjs` cho ba bên gọi:** hook `hooks/acceptance-evidence-gate.js` chặn (mã 2) lệnh ghi
  mở hồ sơ MỚI (`contract.md` / `opportunity.md`) không thuộc hàng nào, thông điệp nêu hai lối; lưới trước-gộp
  `scripts/pre-merge-check.sh` in `VIOLATION [<slug>]: hồ sơ mới không thuộc hàng lộ trình nào (lo_trinh.chan)`; lệnh
  mới `lo-trinh.mjs --them-hang --slug <s>` để máy tự thêm hàng khi mở vòng từ một câu mô tả (khối SKILL
  `S0-THEM-HANG`).
- **Hồ sơ đã có từ trước không bao giờ bị chấm.** `enforcement: warn/off` và `ACCEPTANCE_GATE_BYPASS=1` vẫn tác dụng.
- **Không đổi:** kho không bật — ma trận 64 lần chạy và mọi kho của máy (AC-6): hook, lưới, bộ đọc giống từng byte;
  luật không vào sổ luật của lưới nên dòng tổng kết không đổi.
- **Giới hạn đã khai:** 11 mục — đáng nhớ nhất: tệp ghi bằng lệnh shell né được hook, lưới trước-gộp bắt lúc gộp; kho
  đặt hồ sơ trong thư mục con thì lưới lọt im lặng (Ngoài-4, Ngoài-7); kho đã tắt bằng `chan: false` mà chưa chép lớp CI
  mới vẫn thấy một dòng NOTE (Ngoài-6).
- **Ai bị ảnh hưởng:** chỉ kho tự bật. **Khi update:** chép `lib/chan-lo-trinh.cjs` + `scripts/pre-merge-check.sh` +
  `scripts/lo-trinh.mjs` nếu định bật.

### Cửa tín hiệu giữa chiến dịch (hồ sơ `cua-tin-hieu-giua-chien-dich`, hàng RM3, T2)

Gốc: B′ §10–§11 — trước vòng này mọi việc phụ / việc mới giữa đợt đều trả «cần phán» và đánh thức giám sát.

- **Kho khai `tin_hieu`:** việc phụ / việc mới KHÔNG khai chặn được trả «đã ghi, xử ở mốc khép»; ý được chép thành
  `<nguồn đầu>/<tên đợt>-<id>.json`, không bao giờ đè; ý trùng tiêu đề trong 24 giờ thì gộp. Cờ mới `--chan` trên
  `dieu-phoi.mjs yeu-cau` cho ý cần giám sát phán ngay; luật thợ có khối `LUAT-CHAN` (`dieu-phoi/scripts/mau/LUAT.md`).
- **Lệnh `/road-map:gui <câu>`** cho người gửi ý (chạy `scripts/gui-tin-hieu.mjs`).
- **Thẻ khởi động** in `Cửa tín hiệu: N ý chờ gom ở mốc khép — gom bằng skill gom-tin-hieu`.
- **Không đổi:** kho không khai cửa — `tra-loi/` và `su-kien.jsonl` giống từng byte trừ khoá mới `chan` trên sự kiện
  việc phụ / việc mới; các loại yêu cầu vận hành giữ đường cũ; máy không tự gom, không tự commit tệp ý.
- **Giới hạn đã khai:** 2 mục + 1 giới hạn đo — kho chỉ khai cửa mà không khai lộ trình thì thẻ không nhắc số ý chờ gom
  (Ngoài-5); mở lại đợt cùng tên khi ý cũ chưa gom → ý trùng mã rơi về «cần phán» (Ngoài-2). Tệp ý chưa theo dõi git:
  mất máy trước khi gom là mất ý.
- **Ai bị ảnh hưởng:** kho khai `tin_hieu` và chạy đợt bằng gói `dieu-phoi`. **Khi update:** cài lại `dieu-phoi` theo
  thẻ; đợt đang chạy dùng bản lõi đã chép phẳng vào thư mục đợt — mở đợt mới để nhận hành vi mới.

### Cửa tín hiệu một gốc cho mọi worktree (hồ sơ `cua-tin-hieu-goc-moi-worktree`, hàng RM3b, T2)

Gốc: tái hiện trên main `66951212` — `/road-map:gui` từ worktree ghi vào worktree còn thợ ghi vào thư mục chính, hai bộ
đọc thấy hai tập rời nhau, dọn worktree làm mất ý. RM3 và RM3b vào CÙNG mốc nên lỗi hai gốc chưa từng tới kho tiêu thụ.

- **Bên ghi và bên đọc của cửa cùng một bộ giải thư mục chính** (`gocKhoChinh` của `dieu-phoi/scripts/dot.mjs`, qua hàm
  mới `gocNguon` của `scripts/tin-hieu.mjs`): ý gửi từ bất kỳ worktree nào nằm ở `<thư mục chính>/<nguồn>/`. Tệp ý mang
  thêm `noi_dung.gui_tu` (`worktree` / `thu-muc-chinh`).
- **Không đổi:** bản gom và cấu hình vẫn đọc theo gốc phiên; thư mục chính và CI giống từng byte trừ khoá `luc` và
  `gui_tu` (AC-4).
- **Giới hạn đã khai:** 5 mục + 1 giới hạn đo — kho là submodule hay tách thư mục git thì ý nằm trong thư mục git ẩn của
  kho cha (Ngoài-1); kho bare kèm worktree có thể dùng chung hộp ý với kho khác cùng thư mục cha (Ngoài-3).
- **Khi update:** kho khai `tin_hieu` chép lại `scripts/tin-hieu.mjs`.

### Khối dữ liệu lộ trình mang giờ máy và ngày dự kiến (hồ sơ `lo-trinh-du-lieu-ngay-du-kien`, hàng RM6c, T2)

Gốc: trang Lộ trình của crm chỉ đọc khối dữ liệu (neo crm LT1e, crm-onehub PR #435); crm 16/10: 7 mốc đang chạy, 0/7
có dự báo.

- **Khối `lo-trinh-du-lieu` thêm khoá CHỈ THÊM, giữ `phien_ban` 2:** `hang.gio_may`, `moc.gio_may`, `moc.du_kien`,
  `moc.qua_tai`. Mỗi chữ bằng đúng chữ trang in; `null` khi và chỉ khi trang không in chỗ ấy. `du_kien` là dự báo
  ĐÓNG BĂNG — không đổi theo hôm nay.
- **Tài liệu cho kho tiêu thụ** `skills/acceptance/references/lo-trinh-du-lieu.md`: bảng khoá `LO-TRINH-DU-LIEU-KHOA`,
  mục «Giờ máy và ngày dự kiến», một dòng mới trong bảng «Đọc khoan dung».
- **Không đổi:** phần trang người nhìn giống từng byte; nghĩa mọi khoá bản 2 giữ nguyên.
- **Giới hạn đã khai:** 13 mục — đáng nhớ nhất: tài liệu vẫn nói bộ đọc xử «sáu ca» trong khi bảng có tám dòng
  (Ngoài-2); mốc đã mở hết việc trước bản kit có giờ máy thì không có ngày dự kiến (crm 16/10: 2/7 mốc).
- **Ai bị ảnh hưởng:** crm (trang Lộ trình). **Khi update:** vẽ lại `LO-TRINH.html`; crm làm LT1e.

### Lượt chấm lại không tự dối (hồ sơ `cham-lai-khong-tu-doi`, hàng VA1, T2)

Gốc: crm `goi-y-mo-ke-hoach` 16/10 (crm-onehub#375) — hai ca cùng ngày: DA3b lượt 3 mang sang E10 dù `expected` đã đổi
21 → 22, thẻ hiện «0 đỏ»; K7 (Mac Studio) khoá thẻ «thước lệch» oan vì so lượt 2–3 bằng tham số lượt 1. Chủ kho nới
luật (b) cho cửa sổ này 16/10 — không phải tiền lệ.

- **Mang sang theo định nghĩa** (`feature-loop/scripts/carry-plan.mjs`): một eval chỉ được mang sang khi khối eval và chữ
  tiêu chí của nó ở sha lượt nó thật chạy bằng hôm nay; khác, hay không đọc được định nghĩa ở lượt gốc → chạy lại. Tham
  số lượt chấm nói lý do mỗi eval một dòng: «E1 không mang sang — định nghĩa eval đổi so với lượt gốc r1».
- **Thước lệch và cây đổi so bằng tham số của chính lượt vừa chấm:** `thuoc-vat.mjs --write` tự chọn tệp `s4-args*.json`
  mới nhất thuộc lượt cuối; tệp của lượt khác → thoát 2 «tệp args không thuộc lượt cuối»; không tệp nào khớp → thoát 2
  «không tệp args nào trong hồ sơ thuộc lượt cuối» — cả hai không ghi byte nào.
- **Không đổi:** eval không đổi định nghĩa vẫn mang sang như cũ; hồ sơ dùng một tệp `s4-args.json` ghi đúng các dòng như
  cũ (AC-7).
- **Giới hạn đã khai:** 7 mục — đáng nhớ nhất: dòng báo «không mang sang» phụ thuộc đúng chữ lý do của bên kia, đổi chữ
  một phía thì dòng báo mất im (việc chạy lại vẫn đúng — Ngoài-7). Sổ đã mang dòng thước lệch sai sha (K7) KHÔNG được cứu
  hồi tố: hồ sơ ấy vẫn khoá tới khi người chọn lối ra.
- **Ai bị ảnh hưởng:** mọi kho chạy chấm lại. **Khi update:** cài `feature-loop` theo thẻ; không tệp chép CI.

**Khoá cấu hình mới của cửa sổ:**

| Khoá | Ở đâu | Mặc định | Ai bật |
|---|---|---|---|
| `lo_trinh.chan` | `_acceptance/config.yaml` | vắng = tắt | kho muốn chặn hồ sơ ngoài lộ trình; cần `road-map` bật ở `.claude/settings.json` (RM5) |
| `chinh_sach` trên mốc `phat-hanh`: `tu_ap` · `tuoi_ngay` · `tran_ke_tiep` · `nhip_ngay` · `tran_ap` | tệp lộ trình | `tu_ap` vắng = chỉ đề xuất; `nhip_ngay` 1; `tran_ap` 5 | chủ kho, lúc mở mốc (RM2) |
| `gio_may` trên hàng | tệp lộ trình | vắng = máy ước | kho tự khai khi muốn số tay (RM6) |

Biến môi trường mới: `CLAUDE_PROJECTS_DIR`, `HAN_MUC_TEP` (RM6). Tệp khuôn mới: `_acceptance/<slug>/du-bao.json`, dòng
run-log `kind:"gio-may"`, sổ `<tệp lộ trình>.so.jsonl`.

**Đường đọc-cũ — không kho nào phải sửa hồ sơ:**

- Khối dữ liệu (RM6c): bộ đọc mới gặp trang cũ → bốn khoá `null` + đúng một cờ «trang vẽ bằng bộ kit chưa có giờ máy
  trong khối — … vẽ lại bằng bộ kit mới»; bộ đọc cũ của crm gặp trang mới không ném, không cảnh báo, khoá bản 2 y nguyên
  (AC-7, đo trên bản chép thật của crm).
- Dự báo (RM6, RM6b): hồ sơ trước RM6 không có `du-bao.json` → `--do-lech` in «chưa đóng băng dự báo — không đo được
  lệch», trang không in dòng dự báo.
- `gio_may`, `chinh_sach` trên mốc: bộ đọc 2.31 bỏ qua, không vỡ.
- `lo_trinh.chan`: vắng = tắt; lưới mới mà thiếu `lib/chan-lo-trinh.cjs` ở kho bật → một dòng
  `NOTE: luật chặn lộ trình NOT ENFORCED — thiếu node hoặc lib/chan-lo-trinh.cjs (chép lại lớp CI theo đợt phát hành)`.
- Cửa tín hiệu: bộ đọc bỏ qua `gui_tu`; thư mục nguồn chưa có → thẻ coi là 0 ý.
- Mang sang (VA1): không đọc được định nghĩa ở lượt gốc → chạy lại, không mang sang mù.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI:** chép lại từ thẻ `v2.32.0` sáu tệp. Luôn cần: `scripts/pre-merge-check.sh` (RM5 — gọi luật chặn khi
  có bộ đọc; kho không bật không khác) và `scripts/product-map.mjs` (RM4 — tách hàm vẽ trang cho bước 5d). Kho khai
  `lo_trinh`: `scripts/lo-trinh.mjs` (RM2, RM4, RM5, RM6, RM6b, RM6c) CÙNG LÚC với tệp mới `scripts/gio-may.mjs` —
  `lo-trinh.mjs` nạp nó ngay lúc nạp, thiếu thì bước bản đồ đỏ `ERR_MODULE_NOT_FOUND`; và tệp mới
  `lib/chan-lo-trinh.cjs` (RM5 — chỉ có tác dụng khi bật `lo_trinh.chan`; thiếu ở kho bật thì một dòng NOTE, không vỡ).
  Kho khai `tin_hieu`: `scripts/tin-hieu.mjs` (RM3b). Không phụ thuộc mới ngoài hai tệp mới đã kể.
- **Máy dev: cài `acceptance-gate`, `feature-loop` (và `dieu-phoi`, `road-map` nếu kho dùng) theo ĐÚNG THẺ ở MỌI phạm
  vi**, rồi kiểm `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v2.32.0 --root <bản clone kit
  đã git fetch --tags>`. Sống là `TỔNG KẾT: ĐẠT …` VÀ không còn dòng `VÀNG may:` nào của các gói đã cài.
- **Kho có lộ trình:** vẽ lại `LO-TRINH.html` một lần trong PR nâng kit (`node scripts/product-map.mjs --root .`) —
  trang có thêm dòng giờ máy.

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node scripts/kiem-ban-cai.mjs --ref v2.32.0` (KC1) — dòng TỔNG KẾT ghi
vào hồ sơ `release-2-32-0`.

**crm, theo thứ tự** (nhận SAU 2.31.0; ghi chú nhận của các mốc trước vẫn áp):

1. **Khi nào, ở đâu:** máy Mac Studio, sau khi đợt nhận 2.31.0 đã gộp và đo lại đường nền, ở quãng lặng: không lượt S4
   nào đang chạy, không vòng nào giữa hai cổng. Chưa nhận 2.31.0 → làm trọn các bước 2.31.0 trước rồi nâng tiếp.
2. **Cài theo thẻ `v2.32.0`:** gỡ rồi cài lại mọi gói crm đang dùng (`acceptance-gate`, `feature-loop`, `dieu-phoi`,
   `road-map`) ở mọi bản ghi (phạm vi `user`, gốc crm, từng cây phụ có phiên). Kiểm bằng `kiem-ban-cai.mjs --may --ref v2.32.0` —
   ĐẠT và không còn dòng `VÀNG may:` của các gói đã cài. Không cài từ `main` giữa hai thẻ. Mở phiên MỚI sau khi cài.
3. **Lớp chép CI từ thẻ** (`git archive v2.32.0`) — crm khai cả `lo_trinh` lẫn `tin_hieu`: chép lại sáu tệp
   `scripts/pre-merge-check.sh`, `scripts/product-map.mjs`, `scripts/lo-trinh.mjs`, `scripts/gio-may.mjs`,
   `lib/chan-lo-trinh.cjs`, `scripts/tin-hieu.mjs` CÙNG MỘT commit. Đo lại bằng đường nền sau khi chép.
4. **Vẽ lại `LO-TRINH.html`** trong PR nâng kit — trang có dòng giờ máy; khối dữ liệu có `gio_may`, `du_kien`, `qua_tai`
   cho trang Lộ trình của CRM (LT1e đọc chúng).
5. **Gói `road-map` — cài khi muốn các lệnh mới:** cài theo kho, phạm vi project ở gốc crm — có thêm
   `/road-map:gui` (gửi ý vào cửa), `ghim`, `bo-ghim`, `tra-lai`. Tự áp và luật chặn KHÔNG tự bật: chỉ khi chủ kho khai `tu_ap: true` trên mốc hay `lo_trinh.chan: true`.
6. **Đợt `dieu-phoi` đang chạy** giữ bản lõi đã chép vào thư mục đợt — ý mới giữa đợt chỉ vào cửa từ đợt mở sau khi cài.
7. **Đo trước → sau** (tiền lệ `docs/findings/2026-09-23-nang-sau-kho-len-2-18-1.md`): trên cùng một cây, lưới
   trước-merge và thẻ của các hồ sơ đang mở dưới 2.31.0 rồi 2.32.0 — phán quyết từng hồ sơ phải bằng nhau. Chỗ mốc hứa
   đổi đều là TRÌNH BÀY (dòng giờ máy, dòng tự áp và cửa tín hiệu trên thẻ khởi động) hoặc CHẠY LẠI eval đổi định nghĩa
   ở lượt chấm lại (VA1). Phán quyết khác ở bất kỳ đâu là tín hiệu.
8. **Đọc ngưỡng ở vòng crm đầu tiên sau khi nhận:** trang Lộ trình của CRM hiện ngày dự kiến của ít nhất một mốc đang
   chạy mà không hộp cảnh báo (RM6c) · 30 ngày lượt chấm lại không có dòng mang sang nào mà định nghĩa eval đã đổi, không
   dòng thước lệch hay cây đổi nào mang sha của lượt khác (VA1) · ý gửi từ worktree nằm ở thư mục chính (RM3b) · đợt đầu
   mở bằng gói sau khi cài: mọi ý không chặn có chỗ trong cửa, 0 «cần phán» (RM3).

**Đường đo của các vòng, đọc ở mốc này:** ngưỡng RM6 («lệch ≤ 1 ngày ở mốc phát hành đầu tiên bắt đầu sau khi RM6 lên
`main`») chưa đọc — mốc «Gói road-map hoàn tất theo B′» bắt đầu 15/10, trước khi RM6 gộp 16/10, nên theo chữ nó không
phải mốc đo. Số tham khảo, `lo-trinh.mjs --do-lech` trên lộ trình kit 17/10: dự báo hoàn tất 17/10 (đóng băng 16/10) ·
khép thật 17/10 · lệch 0 ngày · 2 hàng thêm sau đóng băng; 3/8 vòng có số đo giờ máy. Ngưỡng RM6b đọc được trên dữ
liệu thật: đổi tên mốc sang dạng đã phát hành và ghi đè ngày vẫn in dòng dự báo. MC1 và RM1 (hẹn từ 2.31) đọc ở mốc
kit 05/11.

**Giới hạn đã khai** (owner định tuyến ở Cổng Bằng chứng của từng vòng — đủ ở chín hợp đồng): `ap-chinh-sach-lo-trinh`
13 · `kho-moi-cai-goi-road-map` 25 · `lo-trinh-gio-may` 6 · `du-bao-dong-bang-theo-ma-moc` 0 ·
`kho-cam-ket-co-lo-trinh` 11 · `cua-tin-hieu-giua-chien-dich` 2 (+1 giới hạn đo) · `lo-trinh-du-lieu-ngay-du-kien` 13 ·
`cua-tin-hieu-goc-moi-worktree` 5 (+1 giới hạn đo) · `cham-lai-khong-tu-doi` 7. Hạt giống mới của cửa sổ:
`2026-10-15-hat-giong-co-gia-ho-so-tro-hang-sau-tu-ap` (RM2 Ngoài-11) · `2026-10-16-hat-giong-khoi-tao-lo-trinh-im-lang`
(RM4 Ngoài-1, Ngoài-6) · `2026-10-16-hat-giong-tep-sinh-xung-dot-moi-lan-goi` (#365) ·
`2026-10-17-hat-giong-so-chu-tieu-chi-nhieu-ma` (VA1) · `2026-10-17-hat-giong-args-tuong-minh-khong-doc-duoc` (VA1) ·
sáu hạt giống của đợt đóng 17/10 (#372): `2026-10-17-hat-giong-khuon-bang-ke-hoach-bi-chep-tieu-de` (bẫy P93) ·
`2026-10-17-hat-giong-s4-args-moc-so-main-cuc-bo-cu` · `2026-10-17-hat-giong-ky-lai-sau-doi-loi-tieu-chi` ·
`2026-10-17-hat-giong-do-ngoai-vung-tieu-tran-ba-luot` · `2026-10-17-hat-giong-cap-nhat-plugin-cay-phu-nham-ban-ghi-goc` ·
`2026-10-11-hat-giong-northstar-tu-dot-crm-sau-14-10`;
ba hạt giống đã thành hàng trong chính cửa sổ (`…-gio-may-va-token-lo-trinh` → RM6, `…-khoi-du-lieu-gio-may` → RM6c,
`…-du-bao-dong-bang-theo-ma-moc` → RM6b) và một đã đóng (`…-cua-tin-hieu-mot-goc` → RM3b).

**Năm dòng số của luật (c)** — chín vòng có lượt chấm trong cửa sổ (giờ VN; nguồn: giờ commit `contract.md`,
`usage-report.md`, `decisions.jsonl`, `run-log.jsonl` của hồ sơ; dòng 1 tính từ commit đặt `implemented` đầu tiên tới
commit chữ ký Cổng Bằng chứng — RM6b tới commit `cleared`; ba khối token theo khuôn 2.25: chứng-minh-vật =
machine+ui+judge+baseline · tìm-lỗi = review+refute · tổng hợp = triage+capture+synthesize; Cổng Đáng không tính, theo
khuôn 2.26; bộ đọc token đối chứng trên BN1 và MC1 của 2.31 ra đúng số đã in):

| Hồ sơ | 1 · làm-xong→quyết-được · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `ap-chinh-sach-lo-trinh` (RM2, T3) | 3 g 02 · 3 (lượt 1 REJECT thật — hai lỗi trong hợp đồng; lượt 2 REJECT chỉ vì P179 + JR11c bắt tệp của chính hồ sơ) | 3 / 0 (4) | 0 (+1 ca biên: lượt 2) | 94 318 · 30,9 / 26,4 / 42,7 | 38 · 36 · 37 = 111 |
| `kho-moi-cai-goi-road-map` (RM4, T2) | 13 g 12 · 3 (lượt 2 REJECT chỉ vì P179; chờ gộp main giữa lượt 1 và 2 ≈ 7 g 50) | 2 / 0 (3) | 0 (+1 ca biên: lượt 2) | 114 833 · 29,9 / 21,9 / 48,2 | 39 · 36 · 36 = 111 |
| `lo-trinh-gio-may` (RM6, T2) | 13 g 05 · 2 (`implemented` đặt sớm, S3 còn sửa ≈ 6 g; chờ ký qua đêm 5 g 52) | 2 / 0 (3) | 0 | 43 303 · 35,9 / 17,0 / 47,1 | 38 · 36 = 74 |
| `du-bao-dong-bang-theo-ma-moc` (RM6b, T2, máy thông) | 3 g 14 · 1 | 0 / 0 (3) — Cổng Phạm vi làn V, không mời ký | 0 | 21 263 · 50,1 / 24,7 / 25,2 | 38 |
| `kho-cam-ket-co-lo-trinh` (RM5, T3) | 5 g 34 · 2 | 2 / 0 (4) — Gate 1.5 không có dòng duyệt trong sổ; có thì 3 / 0 | 0 | 64 578 · 36,9 / 21,3 / 41,8 | 39 · 40 = 79 |
| `cua-tin-hieu-giua-chien-dich` (RM3, T2) | 13 g 44 · 2 (chờ trước lượt 1 7 g 34; chờ người qua đêm 3 g 35) | 2 / 1 (3) — ngoài thiết kế: chủ kho nâng phạm vi Ngoài-1/3 ở Cổng Bằng chứng lượt 1 | 0 | 73 802 · 40,0 / 24,0 / 36,0 | 37 · 40 = 77 |
| `lo-trinh-du-lieu-ngay-du-kien` (RM6c, T2) | 6 g 12 · 2 (lượt 1 REJECT chỉ vì P93, 8/8 eval đạt; mốc so lấy `main` cục bộ cũ) | 2 / 0 (3) | 0 (+1 ca biên: lượt 1) | 66 497 · 33,9 / 27,6 / 38,5 | 37 · 40 = 77 |
| `cua-tin-hieu-goc-moi-worktree` (RM3b, T2) | 15 g 26 · 2 (chờ ký qua đêm 7 g 38) | 1 / 0 (3) — Cổng Phạm vi làn V | **1** — lượt 1 BLOCKED: vùng 2 suite plugins quá 30 phút khi 11 bộ kiểm chạy song song (đo riêng 454 s xanh); cùng lượt có 4 lỗi đo thật | 67 692 · 34,6 / 27,2 / 38,2 | 78 · 41 = 119 |
| `cham-lai-khong-tu-doi` (VA1, T2) | 8 g 46 · 3 (lượt 1 REJECT chỉ vì P93, 9/9 eval đạt; chờ ký qua đêm 4 g 55) | 2 / 0 (3) — Cổng Đáng và Phạm vi ký chung một câu | 0 (+1 ca biên: lượt 1) | 87 186 · 40,9 / 22,2 / 36,9 | 39 · 39 · 37 = 115 |

Cộng chín vòng: **20 lượt chấm** (trung vị làm-xong→quyết-được 8 g 46) · **633 472 out-token** (chứng-minh-vật 35,4 % ·
tìm-lỗi 23,7 % · tổng hợp 40,8 %) · **≈ 799 phút máy** · **17 lượt gọi người — 16 theo thiết kế, 1 ngoài thiết kế**
(RM3), **0 vòng vượt trần** theo khuôn 2.26 · hạ tầng đốt **1 lượt chấm** (RM3b; 4 ca biên). Phiên chính không đo
token. Số chạm: sổ không ghi trường riêng; mọi lượt có ghi đều là một câu gộp.

**Đọc số:**

- **4/20 lượt REJECT mà mọi eval của hợp đồng đều đạt** — bộ kiểm luật kho bắt tệp của chính hồ sơ (P179 ở RM2, RM4;
  P93 ở RM6c, VA1; JR11c ở RM2). Bốn lượt tốn 132 974 token (21 %) và ≈ 148 phút máy. Hai bẫy đã ghi từ RM2 (15/10) mà
  vẫn tái phạm 16/10: lời dặn không đủ làm nghiệm — P93 đã thành hạt giống
  `2026-10-17-hat-giong-khuon-bang-ke-hoach-bi-chep-tieu-de` (#372); P179 chưa có.
- **Tìm-lỗi 23,7 % token, mốc thứ tư liên tiếp tăng** (2.29: 15,9 · 2.30: 18,5 · 2.31: 20,1); chứng-minh-vật giảm 43,4 →
  35,4 %, tổng hợp tăng 36,6 → 40,8 % theo số mục ngoài hợp đồng (RM4 33 mục, tổng hợp 48,2 %). Token trung bình mỗi
  lượt giảm 39 061 → 31 674.
- **Dòng 1 gần gấp đôi** (trung vị 4 g 32 → 8 g 46) trong khi máy chấm chỉ tốn 38–119 phút mỗi vòng: phần còn lại là
  chờ ký qua đêm và chờ gộp main giữa các lượt. Ngoài lượt chấm, tám làn ghim lại có số tốn ≈ 298 phút (≈ 37 % phút S4)
  — giá của việc gộp nối tiếp nhiều PR chạm cùng `scripts/lo-trinh.mjs` trong một cửa sổ.
- **Gọi người ngoài thiết kế 2 → 1**, trung bình 1,9 lượt gọi mỗi vòng (2.31: 2,25). Ca duy nhất (RM3) cùng hình dạng
  MC1/RM1 của 2.31: chủ kho nâng phạm vi ở Cổng Bằng chứng.

**Điều kiện tin cậy:** (i) đường verdict (finder → refute trong hợp đồng → REJECT) không đổi thành phần:
`git diff v2.31.0 <cây mốc> -- feature-loop/workflows/ feature-loop/agents/` rỗng, cả 20 lượt chạy cùng một bản
workflow. Gần đường verdict có một đổi ĐẦU VÀO: VA1 làm luật mang sang chặt hơn (`carry-plan.mjs`, `thuoc-vat.mjs`,
`s4-args.mjs`) — lượt chấm lại có thể chạy thêm eval, đẩy dòng 4–5 lên nhẹ. (ii) Lượt chấm sai do phép-đo-tự-dối giữa
hai mốc: **0** trên chín vòng của kit, nhưng **2 ca ở crm** ngày 16/10 (DA3b lượt 3 mang sang E10 đã đổi `expected`;
K7 khoá «thước lệch» oan) — lỗi nằm ở mã kit, phán quyết sai tới thẻ người ký, và chính VA1 của mốc này là bản sửa.
Đếm hai ca ấy thì **ngưỡng (a) chạm 2/2** và vế (ii) «không tăng» KHÔNG đạt (0 → 2). Vì vậy dòng 4–5 in để đọc, KHÔNG
dùng để so với 2.31 ở mốc này.

**Dự báo năm dòng cho thay đổi của mốc này:**

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | = | không mục nào chạm đoạn từ `implemented` tới chữ ký |
| 2 | ↓ ngoài thiết kế | chủ kho thôi dời hàng bằng tay khi bật tự áp (RM2); ý mới giữa đợt vào cửa thay vì đánh thức giám sát (RM3) — cạnh *mù*, reality đọc |
| 3 | = | không mục nào chạm hạ tầng lượt chấm |
| 4 | ↑ nhẹ | lượt chấm lại chạy lại eval đổi định nghĩa thay vì mang sang (VA1) |
| 5 | ↑ nhẹ / lượt chấm lại | cùng lý do dòng 4 |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .` (17/10).
**N không tăng so với mốc 2.31.0 (vẫn 1) — dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.31.0 — 15/10/2026

Cửa sổ 2.30.0 → 2.31.0 (14/10 sáng → 15/10 sáng) có **bốn hồ sơ được ký** — tập đối chiếu bằng
`scripts/rel-cua-so.sh` (AC-4 của hồ sơ mốc): thẻ Cổng Bằng chứng in mục Ngoài-n thành bảng có căn cứ (BN1, T3, máy
M5), đường nền không tính tệp của chính vòng (NV1, máy M5), mốc là chiến dịch (MC1, máy MacBook Pro) và rà soát lộ
trình + gói thứ năm `road-map` (RM1, máy MacBook Pro). Phạm vi chốt giữa hai máy trên kit #308 (15/10 00:29Z): MC1 và
RM1 gộp vào mốc này để crm nhận MỘT lần cắt thay vì hai. Hàng MC1 và RM1 chuyển sang mốc «Phát hành 2.31.0» của lộ
trình kit NGAY trong PR mốc — điều phối M5 quyết 07:00Z sau khi hỏi MacBook Pro trên #308 (không có PR lộ trình
riêng), chủ kho đồng ý; mốc «Tinh chỉnh sau hai đợt thử» 05/11 giữ lại với 0 hàng. Kho chờ nhận: `crm` — máy Mac Studio, đợt nhận kế sau 2.30.0
(crm PR #413). Mốc đi **làn V**, không dựng răng mới. Bốn gói `acceptance-gate`, `feature-loop`, `dieu-phoi`,
`road-map` cùng lên `2.31.0` (`dieu-phoi` không đổi vật — số đi cùng; `road-map` lần đầu có trong một mốc);
`diagram-design` giữ `2.7.1`. Tag `v2.31.0` gắn vào commit gộp PR mốc.

**Vì sao 2.31.0** (minor): mốc thêm bề mặt mới cho kho tiêu thụ — một gói cài được (`road-map`), một lệnh mới
(`lo-trinh.mjs --ra-soat`), cờ vàng mới trên trang lộ trình và thẻ khởi động (MC1), khối «Dòng vàng» mới của đường nền
(NV1) và cột mới trên thẻ Cổng Bằng chứng (BN1). GUIDE: «minor cho luật gate mới».

**Lớp chép CI giữ 26 tệp, không thêm:** đổi ba tệp so với `v2.30.0` — kể ở mục «Kho tiêu thụ làm gì khi nhận».
Hai mươi ba tệp còn lại giống từng byte `v2.30.0` (AC-8 đo trên cây mốc, danh sách mong đợi đọc TỪ chính gạch ghi
chú). Diff engine của cửa sổ còn ở: `scripts/gate-card.js`, `scripts/start-scan.mjs`, `commands/start.md`,
`commands/acceptance-card.md`, `skills/cat-luot/SKILL.md`, ba khuôn trong `skills/acceptance/references/`
(`duong-nen-template.md`, `lo-trinh-du-lieu.md`, `pham-vi-template.md`), `feature-loop/scripts/duong-nen.mjs` (+ mô-đun
mới `feature-loop/scripts/lib/tep-cua-vong.mjs`), `feature-loop/scripts/carry-plan.mjs`,
`feature-loop/workflows/acceptance-verify.js`, `feature-loop/skills/feature-loop/SKILL.md` và gói mới `road-map/`.
`dieu-phoi/` không đổi một byte ngoài số.

### Thẻ Cổng Bằng chứng: mục ngoài hợp đồng thành bảng có cột «Căn cứ» (hồ sơ `bang-ngoai-n-co-can-cu`, hàng BN1, T3)

Gốc: crm `kanban-viec` (14/10) — ở Cổng Bằng chứng, phiên crm tự soạn tay cho chủ kho một bảng mười mục Ngoài-n kèm lý
do từng đề xuất, vì thẻ không in lý do nào. Nay thẻ tự làm điều đó:

- **Bảng bốn cột** Mục · Người dùng gặp gì · Máy đề xuất · Căn cứ thay cho các khối xếp chồng; mỗi mục một hàng, mã
  `Ngoài-<số>` giữ đúng số như trước (theo vị trí trong `review-findings.md`).
- **Mục cần anh quyết đứng đầu**: đề xuất mở việc mới, chưa đề xuất hay đề xuất viết sai khuôn → rồi mục máy khuyên ghi
  hạn chế hoặc chấp nhận → rồi mục máy đã tự định tuyến (kho bật `feature_loop.ngoai_n_tu_dinh_tuyen`).
- **Căn cứ** là một câu bước phân loại phạm vi của lượt chấm viết cho mỗi mục: hậu quả nặng hay nhẹ, mất hay lộ dữ liệu
  không, người dùng tự gỡ được không, sửa sau rẻ hay đắt. Nó nằm trong `review-findings.md` (dòng `Căn cứ:` của khuôn
  mục) và đi theo cả mục mang sang lượt chấm sau.
- **Màn hẹp** (≤ 560 px): mỗi hàng thành một thẻ dọc có nhãn cột.
- Ba nút lặp ở từng mục gom thành một dòng «Mỗi mục: ghi Known limits · mở hợp đồng mới · nâng phạm vi sửa ngay».

**Không đổi:** dòng lệnh ký (`Ngoài-<số>: …`), ba lựa chọn, chữ đề xuất của máy, luật máy tự định tuyến.

**Hồ sơ chấm trước bản này** (không có dòng `Căn cứ:`): ô hiện «chưa có căn cứ» và thẻ cắm MỘT cờ vàng đếm số mục thiếu
— không phải sửa hồ sơ, lượt chấm kế sẽ có căn cứ. Bộ đọc cũ (lớp CI vendored chưa chép lại) đọc tệp khuôn mới không
lệch trường nào (đo bằng ca BN-1-cu).

**Ai bị ảnh hưởng:** kho tiêu thụ chỉ cần nhận mốc như mọi lần — lớp CI vendored chép lại `lib/out-of-contract.cjs`
theo mốc. Không khoá mới, không tệp mới phải chép.

### Đường nền không đổ đỏ cho tệp của chính vòng (hồ sơ `nen-khong-tinh-tep-cua-vong`, hàng NV1, T2)

Gốc: crm-onehub#375 (Mac Studio 13/10 16:51Z) — ba ca trong hai ngày (crm `lich-su-va-luu-tru-trang`, crm
`dai-luu-tru-dung-chung`, kit `bang-ngoai-n-co-can-cu`). S1#0 chạy đường nền ở nền rồi soạn S1 song song; tệp S1 ghi
vào cây trong lúc chân suite chạy thành `CAY BAN SAU SUITE`, và chân lưới đọc hồ sơ viết dở thành `VIOLATION [<slug>]`
— nền đỏ dù hạ tầng lành. Đo 14/10: 233 dòng `CAY BAN` lịch sử ở 43 hồ sơ, 0 đỏ thật. Chủ kho ký Cổng Đáng «lọc tại
chỗ» — không worktree (vỡ 4/8 kho), không khoá cấu hình mới.

- **Tệp của vòng vào mục «Dòng vàng»**, không lật nền: tệp mới dưới `_acceptance/<slug>/`, spec/plan theo khuôn tên
  `docs/superpowers/{specs,plans}/<ngày>-<slug>…`, thư mục MỚI tên slug (không có ở HEAD), `_acceptance/config.yaml`,
  và `VIOLATION [<slug>]` của chính hồ sơ (`nen luoi: 1 vi pham cua chinh vong (khong tinh)`). Tệp không của vòng — kể
  cả hồ sơ `<slug>-2`, tên gần giống, thư mục tên slug đã có ở HEAD — vẫn đỏ như 2.30.0. Phát lại trên 230 dòng lịch sử:
  197/197 dòng S1 song song thành vàng, 4/4 dòng rác thật vẫn đỏ.
- **Lưới chết giữa chừng vẫn đỏ:** bản lưới in `VIOLATION [<slug>]` rồi thoát vì một lệnh hỏng (không dòng tóm) →
  `nen luoi: LOI CHAY ma 1`, không bị nuốt vào dòng vàng.
- **Thẻ Cổng Phạm vi** in mục «Dòng vàng» trong khối «Nền hạ tầng» dưới nhãn «Tệp của chính vòng — nền không tính»;
  thẻ Cổng Bằng chứng chỉ dựa câu «đỏ từ trước vòng» trên dòng đỏ. Khuôn `duong-nen-template.md` có khối máy đọc
  `DUONG-NEN-DONG-VANG`; khuôn thiếu mã thì lệnh thoát 2 có tên, không ghi tệp.
- **Đánh đổi đã ký:** suite ghi vào `_acceptance/config.yaml` hiện vàng thay vì đỏ (0/233 ca lịch sử).
- **Giới hạn đã khai:** bảy mục ở Notes hợp đồng — đáng nhớ nhất: hướng dẫn S1 nói «mọi tệp mang tên vòng» trong khi
  chỉ bốn loại đường của khuôn thành vàng (Ngoài-2); tệp của vòng có tên tiếng Việt có dấu vẫn đỏ giả như trước vì git
  in đường trong ngoặc kép (Ngoài-4).
- **Ai bị ảnh hưởng:** mọi kho chạy feature-loop — `duong-nen.md` có thêm mục «Dòng vàng»; `duong-nen.md` cũ vẫn đọc
  được (thẻ không in nhãn mới). **Khi update:** không bước tay, không tệp chép.

### Mốc là chiến dịch (hồ sơ `moc-la-chien-dich`, hàng MC1, T2 — máy MacBook Pro)

Gốc: `crm/_acceptance/tin-hieu-tu-ve-kho/` (`BAN-GIAO.md`); nấc 1 của ADR 0025 (lộ trình thành ràng buộc theo bậc
thang). Chủ kho gọi tên 14/10 — CỘNG, duyệt đích danh ở Cổng Phạm vi.

- **Ba cờ vàng mới**, trên trang lộ trình (mục «Cần sửa trong kế hoạch», ô trạng thái, khối dữ liệu) và trên thẻ
  `/acceptance-gate:start`: *kho chưa khai lộ trình* — đúng một dòng trên thẻ khởi động của kho thiếu khoá
  `lo_trinh.tep` · *việc đang mở mà chưa thuộc mốc nào* — chỉ khi kho dùng mốc, chỉ hàng cân nhắc · sắp mở · chờ duyệt
  · đang dựng · *hồ sơ đang mở không thuộc việc nào*. Cờ là vàng — không chặn, không đổi phán quyết; `product-map
  --check` vẫn thoát 0 khi trang đã vẽ lại.
- **Lệnh mở việc từ hàng lộ trình** (khối `S0-MO-O`) in thêm `moc`, `ten_phien`, `nhom`: tên phiên dạng
  `<mã> · <tên ngắn> (<kho>)` và nhóm thanh bên dạng `<lộ trình> · <mốc> <dd/mm>` theo mốc ngày sớm nhất; ô cơ hội có
  thêm dòng `Mốc: …`. SKILL feature-loop S0 dặn phiên đặt tên và xếp nhóm theo đó (khối `S0-TEN-CHIEN-DICH`).
- **Mù đã khai (Thước↔Vật):** công cụ đặt tên phiên và nhóm thanh bên của app không gọi được trong lượt chấm — không
  eval nào chứng phiên THẬT SỰ được xếp; reality đọc ở «Đường đo» dưới.
- **Giới hạn đã khai:** bảy mục ở Notes hợp đồng — đáng nhớ nhất: bộ đo DP2-11 đọc ký hiệu kết quả của Node bản mới,
  máy chấm Node 22 có thể đỏ nhầm (Ngoài-1); ca MC-11 đọc lộ trình kit thật — dời hay đổi tên mốc 05/11 sẽ làm ca đỏ ở
  PR không liên quan (Ngoài-9) — đã xảy ra ở chính PR mốc này, xem con trỏ dưới. Ba mục chủ kho chọn mở hợp đồng mới →
  hạt giống
  `2026-10-14-hat-giong-co-ho-so-ngoai-ke-hoach-gon`.
- **Con trỏ thay thế ở mốc (ca đo, không sửa hồ sơ đã ký):** AC-11 của `moc-la-chien-dich` hứa «hàng MC1 thuộc đúng
  một mốc (ngày 2026-11-05)» và `nhom` = «Tinh chỉnh sau hai đợt thử 05/11». PR mốc chuyển MC1 sang mốc «Phát hành 2.31.0»
  16/10 nên ca MC-11 nay đòi ngày `2026-10-16` và `nhom` = «Phát hành 2.31.0 16/10»; hàm `tenChienDich` không đổi. Chiều
  đỏ đo trên lộ trình mới trước khi sửa ca: `FAIL: MC-11 — MC1 thuộc 1 mốc ["2026-10-16"] ; nhom «Phát hành 2.31.0 16/10»`.
- **Ai bị ảnh hưởng:** MỌI kho không khai `lo_trinh.tep` thấy thêm MỘT dòng vàng trên thẻ khởi động (không chặn); kho
  khai lộ trình và dùng mốc thấy thêm cờ trên trang — đo crm ở `1997da85`: OKR 12 → 26 cờ, Việc và Dự án 4 → 5, Kho
  tài liệu 2 → 2. **Khi update:** chép lại `scripts/lo-trinh.mjs` (kho khai `lo_trinh`), vẽ lại `LO-TRINH.html`.

### Rà soát lộ trình + gói `road-map` (hồ sơ `ra-soat-lo-trinh`, hàng RM1, T2 — máy MacBook Pro)

Gốc: `crm/_acceptance/tin-hieu-tu-ve-kho/` — lộ trình chỉ có cửa vào, không có cửa ra. Vòng 1 của gói `road-map` theo
hướng B′ (`docs/findings/2026-10-14-kien-truc-roadmap-plugin.md`, ADR 0025). Lát «chỉ cờ»: máy đề xuất, KHÔNG tự áp,
KHÔNG ghi tệp lộ trình.

- **Đề xuất rà soát kèm căn cứ máy đọc:** `lo-trinh.mjs --root . --ra-soat` (chữ) và `--ra-soat --json` liệt hàng
  nên *dời mốc* (mốc `loai: phat-hanh` đã qua ngày mà hàng chưa có hồ sơ), *chờ điều kiện* (hàng xếp lại — theo hồ sơ
  hay tự khai) hay *bác* (hồ sơ đã bác). Mốc không khai `loai` không được rà soát. Chính sách tuỳ chọn ở đầu tệp lộ
  trình `"chinh_sach": {"tuoi_ngay": 30, "tran_ke_tiep": 10}` thêm hai luật — tuổi hàng «Kế tiếp» theo lịch sử git và
  trần số hàng «Kế tiếp»; khai sai dạng → một cờ trên trang, không đề xuất chính sách nào.
- **Thẻ `/acceptance-gate:start`** in một dòng tổng `Rà soát: N đề xuất — a dời mốc · b chờ điều kiện · c bác`, tối đa
  năm dòng chi tiết và một dòng lệnh xem phần còn lại — lệnh chạy được ở kho không có bộ máy kit. 0 đề xuất → thẻ giống
  từng byte 2.30.0. Rà soát phụ thuộc hôm nay nên KHÔNG vào trang lộ trình (trang tất định, `--check` so byte).
- **Không bao giờ im khi không đọc được:** tệp lộ trình hỏng → stderr nêu tệp, thoát 1; thư mục không phải kho git →
  cảnh báo «không đọc được tuổi hàng — luật tuổi không chạy»; clone nông → «lịch sử cụt — tuổi hàng là tuổi tối thiểu».
- **Cắt lượt:** `cat-luot.mjs --co` cảnh báo `[gan-moc-dang-chay]` khi đợt mới gắn hàng vào một mốc phát hành chưa qua
  ngày mà đã có hàng của đợt khác. Chữ «chân trời» trong thông báo đổi thành «chờ điều kiện» (khoá `chan_troi` không
  đổi) — byte trang lộ trình đổi CHỈ ở kho có cờ khuôn `chan_troi` sai dạng.
- **Gói thứ năm `road-map`** (vỏ lệnh, mã ở lõi): cài theo kho, phạm vi project — lệnh cài ở `road-map/README.md`;
  lệnh chỉ đọc `/road-map:xem`. `acceptance-init` không tự bật; gói không có hook. P200 khoá số của nó cùng ba gói kia.
- **Giới hạn đã khai:** tám mục ở Notes hợp đồng — đáng nhớ nhất: tệp lộ trình chưa từng commit trong kho git thì luật
  tuổi không chạy mà không có dòng cảnh báo (Ngoài-3); một mốc chứa mã gõ sai có thể sinh cảnh báo thừa «đổi đích chiến
  dịch giữa chừng» khi cắt lượt (Ngoài-19).
- **Ai bị ảnh hưởng:** kho không khai lộ trình hay khai mà 0 đề xuất — không thấy gì khác. Kho có đề xuất — thêm khối
  rà soát trên thẻ khởi động. Đo 14/10 (không chính sách): crm `d0351bcd` — đúng ba đề xuất `DA6`, `DA7`, `DA8` → chờ
  điều kiện (Việc và Dự án); kit — `A3`, `DP8` → dời mốc. **Khi update:** kho khai `tin_hieu` chép lại
  `scripts/cat-luot.mjs`; cài `road-map` nếu muốn lệnh `/road-map:xem`.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI:** chép lại từ thẻ `v2.31.0` ba tệp. Luôn cần: `lib/out-of-contract.cjs` (BN1 — đọc dòng `Căn cứ:`;
  bộ đọc cũ vẫn đọc tệp khuôn mới không lệch, nên chép lệch nhịp không vỡ CI). Kho khai `lo_trinh`:
  `scripts/lo-trinh.mjs` (MC1 + RM1). Kho khai `tin_hieu`: `scripts/cat-luot.mjs` (RM1). Không phụ thuộc mới — hai mươi
  ba tệp còn lại không đổi byte so với `v2.30.0`.
- **Máy dev: cài `acceptance-gate`, `feature-loop` (và `dieu-phoi`, `road-map` nếu kho dùng) theo ĐÚNG THẺ ở MỌI phạm
  vi**, rồi kiểm `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v2.31.0 --root <bản clone kit
  đã git fetch --tags>`. Sống là `TỔNG KẾT: ĐẠT …` VÀ không còn dòng `VÀNG may:` nào của các gói đã cài (đính chính
  2.30.0: TỔNG KẾT một mình không đủ vì `diagram-design` giữ số).
- **Kho có lộ trình:** vẽ lại `LO-TRINH.html` một lần trong PR nâng kit (`node scripts/product-map.mjs --root .`) —
  trang có thêm cờ MC1; kho có cờ khuôn `chan_troi` sai dạng đổi thêm chữ «chờ điều kiện».

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node scripts/kiem-ban-cai.mjs --ref v2.31.0` (KC1) — dòng TỔNG KẾT ghi
vào hồ sơ `release-2-31-0`.

**Chiến dịch ghim lại — một hồ sơ để cũ hoá theo cấu tạo:** lưới trước-gộp `--stale-all` so mốc `7cf78c36` chọn tám hồ
sơ. Làn `repin-20261015T083739Z-10776` xanh cho bảy trên máy M5 (72,7 phút, 26 lệnh, 0 chập chờn; `CRM_ROOT` trỏ bản
clone crm của máy để răng đọc crm ở sha ghim của MC1/RM1 chạy được): `bang-ngoai-n-co-can-cu`, `khoi-viec-cua-anh`,
`moc-la-chien-dich`, `nen-khong-tinh-tep-cua-vong`, `ra-co-ten-lam-va-trao`, `ra-soat-lo-trinh`, `s4-scope-triage`. Làn
trước `repin-20261015T070702Z-99542` (84,1 phút) đỏ đúng một ca PD7b — chính ghi chú này từng viết lệnh cài gói và chữ
«tuỳ chọn» cạnh tên gói; đã sửa chữ. `release-2-30-0` để cũ hoá theo cấu tạo (E4/E8 đo `6a9c0f9a..HEAD`); `release-2-31-0`
sẽ cùng hình dạng ở mốc sau.

**crm, theo thứ tự** (nhận SAU 2.30.0 — crm PR #413; ghi chú nhận của các mốc trước vẫn áp):

1. **Khi nào, ở đâu:** máy Mac Studio, sau khi #413 (2.30.0) đã gộp và đo lại đường nền, ở quãng lặng: không lượt S4
   nào đang chạy, không vòng nào giữa hai cổng. #413 chưa gộp khi tới lượt 2.31 → làm trọn các bước 2.30.0 trước rồi
   nâng tiếp — không bỏ bước nào của 2.30.0 (bốn tệp DP11 chép CÙNG LÚC, `zalo-qua-webhook` định tuyến lại).
2. **Cài theo thẻ `v2.31.0`:** gỡ rồi cài lại `acceptance-gate`, `feature-loop`, `dieu-phoi` ở mọi bản ghi (phạm vi
   `user`, gốc crm, từng cây phụ có phiên). Kiểm bằng `kiem-ban-cai.mjs --may --ref v2.31.0` — ĐẠT và không còn dòng
   `VÀNG may:` của ba gói. Không cài từ `main` giữa hai thẻ. Mở phiên MỚI sau khi cài.
3. **Lớp chép CI từ thẻ** (`git archive v2.31.0`) — crm khai cả `lo_trinh` lẫn `tin_hieu`: chép lại ba tệp
   `lib/out-of-contract.cjs`, `scripts/lo-trinh.mjs`, `scripts/cat-luot.mjs`. Đo lại bằng đường nền sau khi chép.
4. **Vẽ lại `LO-TRINH.html`** trong PR nâng kit. Cờ mới (MC1) là vàng: đo ở `1997da85`, OKR thêm F8, F23, F24, F26
   «chưa thuộc mốc» và mười hồ sơ đang mở không thuộc việc nào; Việc và Dự án thêm DA0c. Gắn hàng vào mốc hay gắn hồ
   sơ vào hàng khi tiện — không chặn.
5. **Gói `road-map` — cài khi muốn lệnh `/road-map:xem`:** cài theo kho, phạm vi project ở gốc crm, lệnh cài ở
   `road-map/README.md`; khối rà soát trên thẻ khởi động có sẵn trong lõi, không cần gói. Đo ở `d0351bcd`: `DA6`, `DA7`,
   `DA8` → chờ điều kiện. Máy không áp đề xuất nào — người sửa tệp lộ trình nếu đồng ý.
6. **Đường nền (NV1) và thẻ Cổng Bằng chứng (BN1):** không bước tay. Hồ sơ chấm trước 2.31 mang cờ vàng «chưa có căn
   cứ» trên thẻ Cổng Bằng chứng tới lượt chấm kế.
7. **Đo trước → sau** (tiền lệ `docs/findings/2026-09-23-nang-sau-kho-len-2-18-1.md`): trên cùng một cây, lưới
   trước-merge và thẻ của các hồ sơ đang mở dưới 2.30.0 rồi 2.31.0 — phán quyết từng hồ sơ phải bằng nhau. Chỗ mốc hứa
   đổi đều là TRÌNH BÀY: bảng Ngoài-n có cột căn cứ (BN1), mục «Dòng vàng» của đường nền (NV1), cờ vàng lộ trình (MC1),
   khối rà soát trên thẻ khởi động (RM1). Phán quyết khác ở bất kỳ đâu là tín hiệu.
8. **Đọc ngưỡng ở vòng crm đầu tiên sau khi nhận:** phiên mở từ hàng thuộc mốc nằm trong nhóm thanh bên có tên bằng
   `nhom` (MC1) · lần mở thẻ đầu sau một mốc `phat-hanh` khép: mọi hàng chưa giao, chưa có hồ sơ đang mở của mốc ấy
   hiện đề xuất (RM1) · thẻ Cổng Bằng chứng của lượt chấm đầu có cột căn cứ đủ mọi mục (BN1) · 0 lần đường nền đỏ vì
   tệp S1 của chính vòng (NV1).

**Đường đo của các vòng, đọc ở mốc này:** MC1 hẹn đọc ở «hồ sơ mốc kế» tỉ lệ phiên mở từ hàng thuộc mốc nằm trong nhóm
thanh bên có tên bằng `nhom`; RM1 hẹn đọc ở mốc kit 05/11. Cả hai CHƯA đọc ở mốc này: MC1 gộp 14/10 15:54Z, chưa tới một ngày trước khi cắt — số phiên chưa đủ để đọc tỉ lệ; đếm ở
mốc kế, cùng với ngưỡng của RM1.

**Giới hạn đã khai** (owner định tuyến ở Cổng Bằng chứng của từng vòng — đủ ở bốn hợp đồng): `bang-ngoai-n-co-can-cu` 10 (9 mục
Ngoài-n + 1 trong hợp đồng) · `nen-khong-tinh-tep-cua-vong` 7 · `moc-la-chien-dich` 7 (+ một cạnh mù) · `ra-soat-lo-trinh`
8. `docs/research/known-limits-ledger.tsv` có hàng cho cả bốn — mười hàng của `bang-ngoai-n-co-can-cu` thêm ở PR mốc
(vòng ký mà không ghi sổ; P179 vẫn xanh vì sổ chỉ cần ≥ corpus). Hạt giống mới của cửa sổ:
`2026-10-14-hat-giong-co-ho-so-ngoai-ke-hoach-gon` (MC1 Ngoài-3/4/5) · `2026-10-14-hat-giong-khuon-giu-co-bi-can-cu-danh-do`
(MC1) · `2026-10-14-hat-giong-nen-tren-worktree-head` (lối A2 của NV1) · `2026-10-14-hat-giong-rt13-so-ban-cu-voi-ho-so-sau-moc`
(chữ ký NV1) · `2026-10-14-hat-giong-hien-trang-sau-doi-tai-khoan` (#350) ·
`2026-10-14-hat-giong-kiem-ban-cai-may-dat-nho-goi-khong-doi-so` (đính chính 2.30.0). Hai lỗ kit chỉ nằm trong sổ của
RM1, chưa có hạt giống: RT13 mong manh với hồ sơ đang `verified` (`d-20261014T165456Z-38`) · thẻ Cổng Bằng chứng hỏi
lại cả mục đã sửa (`d-20261015T001524Z-61`).

**Năm dòng số của luật (c)** — bốn vòng có lượt chấm trong cửa sổ (giờ VN; nguồn: giờ commit `contract.md`,
`usage-report.md`, `decisions.jsonl`, `run-log.jsonl` của hồ sơ; dòng 1 tính từ commit đặt `implemented` đầu tiên tới
commit chữ ký Cổng Bằng chứng; ba khối token theo khuôn 2.25: chứng-minh-vật = machine+ui+judge+baseline · tìm-lỗi =
review+refute · tổng hợp = triage+capture+synthesize; Cổng Đáng không tính, theo khuôn 2.26):

| Hồ sơ | 1 · làm-xong→quyết-được · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `bang-ngoai-n-co-can-cu` (BN1, T3, máy M5) | 5 g 20 · 2 (lượt 1 REJECT thật — BN-4 + bốn ca ghim bố cục thẻ cũ) | 2 / 0 (4) — Gate 1.5 không có dòng duyệt trong sổ; có thì 3 / 0 | 0 | 91 299 · 45,9 / 22,6 / 31,5 | 52 · 51 = 103 |
| `nen-khong-tinh-tep-cua-vong` (NV1, T2, máy M5) | 1 g 58 · 1 | 1 / 0 (3) | 0 | 47 411 · 46,8 / 18,1 / 35,1 | 55 |
| `moc-la-chien-dich` (MC1, T2, máy MacBook Pro) | 3 g 44 · 3 | 2 / 1 (3) — ngoài thiết kế: chủ kho nâng phạm vi Ngoài-6 ở Cổng Bằng chứng lượt 2 | 0 (+1 ca biên: RT13/RT18 đỏ vì tệp ca mới của vòng, cùng lượt có REJECT thật) | 103 735 · 43,5 / 16,1 / 40,3 | 36 · 36 · 36 = 108 |
| `ra-soat-lo-trinh` (RM1, T2, máy MacBook Pro) | 9 g 32 · 3 (lượt 2 xong 01:04 15/10, chủ kho trả lại 06:27 — chờ người qua đêm 5 g 23) | 2 / 1 (3) — ngoài thiết kế: chủ kho trả lại, nâng phạm vi ở Cổng Bằng chứng lượt 2 | 0 (+1 ca biên: làn ghim lại sau gộp main đỏ RT13/P179, cùng lúc thước của vòng sai thật) | 109 104 · 39,5 / 22,6 / 37,9 | 37 · 36 · 37 = 110 |

Cộng bốn vòng: **9 lượt chấm** (trung vị làm-xong→quyết-được 4 g 32) · **351 549 out-token** (chứng-minh-vật 43,4 % ·
tìm-lỗi 20,1 % · tổng hợp 36,6 %) · **≈ 376 phút máy** · **9 lượt gọi người — 7 theo thiết kế, 2 ngoài thiết kế**
(MC1, RM1), **0 vòng vượt trần** theo khuôn 2.26 · hạ tầng đốt **0 lượt chấm** (2 ca biên). Phiên chính không đo token.
Số chạm: sổ không ghi trường riêng; ba lượt có ghi đều là một câu hoặc một dòng lệnh gộp.

**Đọc số:**

- **Hai lượt gọi ngoài thiết kế cùng một hình dạng:** MC1 và RM1, mỗi vòng ba lượt chấm, và lượt ngoài thiết kế của cả
  hai là chủ kho NÂNG phạm vi ở Cổng Bằng chứng lượt 2 — giống S3c/KC1 của 2.29. Hai vòng chiếm 6/9 lượt chấm và 60,5 %
  token. Dòng 1 của RM1 phình vì chờ người qua đêm, không vì chấm.
- **Đếm RM1 lệch giữa hai nguồn:** dòng sổ `d-20261014T232755Z-58` tự khai «lượt gọi người thành 4, vượt trần T2 3»;
  đếm theo khuôn 2.26 (Cổng Đáng gộp Phạm vi không tính riêng, lượt «duyệt lại phạm vi» máy ghi như trạm thu phí không có
  `decided_by`) ra 3. Mốc in số theo khuôn; lượt trả lại vẫn là một lượt ngoài thiết kế.
- **Tìm-lỗi 20,1 % token, mốc thứ ba liên tiếp tăng** (2.29: 15,9 % · 2.30: 18,5 %), kéo bởi BN1 lượt 1 (T3) và RM1
  lượt 3. Phút máy mỗi lượt tách theo máy: M5 51–55 phút, MacBook Pro 36–37 phút — nguyên nhân chưa đo.
- **A1:** 0 dòng `loai-tac-tu-vang` trên cả 9 lượt — lần đầu máy MacBook Pro không có dòng nào (2.30: 1).

**Điều kiện tin cậy:** (i) đường verdict (finder → refute trong hợp đồng → REJECT) không đổi THÀNH PHẦN, nhưng diff
KHÔNG rỗng như 2.30: `git diff v2.30.0 <cây mốc> -- feature-loop/workflows/ feature-loop/agents/` cho
`acceptance-verify.js` +16/−7, một commit của BN1 (`226c4410`) — bước phân loại phạm vi nay phải xuất thêm trường bắt
buộc `can_cu`, khuôn mục ngoài hợp đồng thêm dòng `Căn cứ:`; không thêm hay bớt tác tử, luật `inContract` và luật
REJECT giữ nguyên. Không phép đo nào kiểm phân loại trong/ngoài hợp đồng có đổi theo. Cửa sổ trộn hai bản workflow:
BN1 và NV1 (3 lượt) chạy bản mới, MC1 và RM1 (6 lượt) chạy bản sao 2.30.0. (ii) Lượt chấm sai do phép-đo-tự-dối giữa
hai mốc: **0** phán quyết tới người ký sai; ngưỡng (a) đếm **0/2**. Dòng 4–5 cắt được, 4/4 vòng có số, kèm lưu ý (i).

**Dự báo năm dòng cho thay đổi của mốc này:**

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | = | không mục nào chạm đoạn từ `implemented` tới chữ ký |
| 2 | ↓ ngoài thiết kế | người ký đọc căn cứ từng mục Ngoài-n trên thẻ thay vì hỏi lại (BN1); chủ kho thấy hàng cần dời mốc trên thẻ khởi động thay vì hỏi hiện trạng (RM1) — cạnh *mù*, reality đọc |
| 3 | = | đường nền không phải lượt chấm; NV1 bớt lần chạy lại nền ở S1, không chạm lượt chấm |
| 4 | ↑ nhẹ ở khối tổng hợp | bước phân loại viết thêm một câu căn cứ cho mỗi mục ngoài hợp đồng (BN1) |
| 5 | = / lượt | thành phần lượt không đổi |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .` (15/10,
đọc trên cây mốc). **N không tăng so với mốc 2.30.0 (vẫn 1) — dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.30.0 — 14/10/2026

Cửa sổ 2.29.0 → 2.30.0 nằm trong **một đêm** (13/10 chiều → 14/10 sáng), có **bốn hồ sơ được ký** — tập đối chiếu
bằng `scripts/rel-cua-so.sh` (AC-4 của hồ sơ mốc): khoá do dãy giữ tính nhịp khoá (DP10, gói `dieu-phoi`), bộ đọc hồ sơ
khoan dung (R2, máy MacBook Pro), định tuyến mục Ngoài-n theo mã mục (DP11, T3) và `tac-tu-cham-chi-cham-khong` (A1
của 2.27.0, máy-thông 10/10 — chủ kho ký Cổng Bằng chứng trong PR của DP11 vì DP11 đổi định tuyến của nó). Cả ba vòng
mới đều có gốc ở crm-onehub#375. Kho chờ nhận: `crm` — máy Mac Studio nhận THẲNG từ bản đang cài (2.28.0), bỏ qua
2.29.0. Mốc đi **làn V**, không dựng răng mới. Ba gói `acceptance-gate`, `feature-loop`, `dieu-phoi` cùng lên
`2.30.0`; `diagram-design` giữ `2.7.1`. Tag `v2.30.0` gắn vào commit gộp PR mốc.

**Vì sao 2.30.0, không 2.29.1** (lời đã báo crm là «2.29.1»; điều phối M5 đồng ý đổi 14/10 và báo lại crm#375): mốc
thêm bề mặt mới cho kho tiêu thụ — lệnh tuỳ chọn `scripts/yaml-chuan.cjs` và một loại cờ vàng mới trên thẻ hai cổng
(R2), khuôn dòng sổ người mới mang `tieu_de` + `tep` và một luật lưới CHẶT hơn: hồ sơ qua lưới ở 2.29.0 có thể bị chặn
ở 2.30.0 (DP11 — crm `zalo-qua-webhook` là một). GUIDE: «minor cho luật gate mới». Nội dung không đổi so với lời hứa:
DP10 + R2 + DP11.

**Lớp chép CI giữ 26 tệp, không thêm:** đổi bảy tệp so với `v2.29.0` — kể ở mục «Kho tiêu thụ làm gì khi nhận».
Mười chín tệp còn lại giống từng byte `v2.29.0` (AC-8 đo trên cây mốc, danh sách mong đợi đọc TỪ chính gạch ghi chú).
`scripts/yaml-chuan.cjs` KHÔNG vào danh sách — kho muốn chặn trong CI thì tự chép. Diff engine của cửa sổ còn ở:
`scripts/gate-card.js`, `scripts/start-scan.mjs`, `scripts/dinh-tuyen-may.cjs`, `commands/signoff.md` (khối
`NGOAI-N-GATE2-LINE`), `commands/acceptance-card.md`, `skills/acceptance/references/eval-executors.md` (mục «Standard
YAML»), `dieu-phoi/scripts/phat-lich.mjs` và `dieu-phoi/README.md`. `feature-loop/` không đổi một byte.

### Mục Ngoài-n định tuyến theo mã mục, không theo số (hồ sơ `dinh-tuyen-theo-ma-muc`, hàng DP11, T3)

Gốc: crm-onehub#375, bình luận 13/10 09:39Z — đo ở crm `them-buoc-bao-dung`: sau chữ ký, một lượt chấm S4 chèn mục mới
lên đầu `review-findings.md`, tám dòng sổ ký theo SỐ trỏ nhầm mục, và lệnh máy tự đóng làn V chỉ báo `Ngoài-9`. Đo 8
kho: 0/2 235 dòng sổ người mang tiêu đề mục; hai hồ sơ máy-thông đứng trên định tuyến lệch (kit
`tac-tu-cham-chi-cham-khong`, crm `zalo-qua-webhook`).

- **Mã mục** = tiêu đề của mục đã gỡ nhãn lượt `(rN…)` + tệp của mục. Bộ phân giải mới trong `lib/out-of-contract.cjs`
  gán dòng sổ → mục theo mã; mục đổi số vì mục mới chèn đầu vẫn khớp dòng cũ của nó, mục TƯƠI trùng mã với mục đã quyết
  thì không thừa kế quyết định.
- **Dòng sổ người từ nay mang mã:** khuôn `NGOAI-N-GATE2-LINE` của `/acceptance-gate:signoff` ghi thêm `tieu_de` và `tep`.
- **Đường đọc cũ:** dòng chỉ có số mà ghi SAU lượt chấm cuối — tin như trước. Dòng chỉ có số mà `run-log.jsonl` có một
  lượt chấm (`round-tally`) MỚI hơn — coi là **chưa định tuyến**, kèm cờ vàng trên thẻ Cổng Bằng chứng nêu nhãn các mục
  và giờ lượt chấm; mọi mục ấy thành ô hỏi. Không ghi lại (migrate) sổ của kho nào.
- **Một luật, bốn bên đọc:** lưới trước-gộp, `khong-can-nguoi.mjs`, bộ quét đầu phiên và `product-map.mjs` đều truyền
  `run-log.jsonl` vào cùng bộ phân giải; ngữ cảnh `xanhSach` nay BẮT BUỘC khoá `runLog` — bên gọi quên truyền thì lỗi
  có tên, không lặng lẽ mù. Lưới áp luật CHẶT (chủ kho chọn ở Cổng Phạm vi 13/10): hồ sơ máy-thông có dòng cũ →
  VIOLATION «chưa người định tuyến».
- **Máy định tuyến** (`dinh-tuyen-may.cjs`, kho bật `feature_loop.ngoai_n_tu_dinh_tuyen`) khớp dòng máy theo mã; sổ có
  dòng người chỉ số đã cũ thì thoát 2 với dòng `dinh-tuyen-may:` nêu «ghi trước lượt chấm», không ghi byte nào.
- **Hệ quả trên kit:** `tac-tu-cham-chi-cham-khong` được chủ kho định tuyến bảy mục và ký trong PR #345; `rang.sh` của
  hồ sơ ấy kiểm cú pháp tệp workflow như bộ chạy bọc (Node 24.21 từ chối `node --check` trên lệnh `return` cấp đầu).
- **Giới hạn đã khai:** năm mục ở Notes hợp đồng — bốn ca kiểm yếu (DM1 chiều đỏ nhận mọi lỗi · DM1 chỉ loại trừ
  Ngoài-2 · DM4 nhận mọi lý do chặn · DM7 đếm nhãn trên cả dòng cờ) và ca DM9 «lưới trên cây kit» xanh mà chưa chạm
  khối định tuyến. Hạt giống `2026-10-14-hat-giong-dong-may-mo-coi-vinh-vien` (dòng máy mồ côi thành «lệch» vĩnh viễn —
  hồi quy so với A3, chỉ chạm kho bật `ngoai_n_tu_dinh_tuyen`).
- **Ai bị ảnh hưởng:** mọi kho — hồ sơ chưa ký mà sổ gate2 chỉ ghi số rồi có lượt chấm sau đó sẽ hiện cờ vàng và các mục
  thành ô hỏi; hồ sơ máy-thông như thế bị lưới chặn. **Khi update:** chép bốn tệp DP11 đổi CÙNG LÚC (mục «Kho tiêu thụ
  làm gì khi nhận»), rồi định tuyến lại từng hồ sơ lưới chặn bằng `/acceptance-gate:signoff` — dòng mới mang mã.

### Bộ đọc hồ sơ khoan dung (hồ sơ `bo-doc-ho-so-khoan-dung`, hàng R2, T2 — máy MacBook Pro)

Gốc: crm-onehub#375 (Mac Studio, 13/10) và hạt giống ngày ký của vòng câu tín hiệu. Kit đọc hồ sơ thật của kho tiêu
thụ nay **không im lặng** ở hai chỗ:

- **`evals.yaml` không phải YAML chuẩn → cờ vàng có tên.** Kit vẫn đọc theo dòng như trước — không chặn, không đổi
  phán quyết nào. Thẻ Cổng Phạm vi và thẻ Cổng Bằng chứng nêu từng dòng và dạng lỗi (sáu dạng, bảng cách sửa ở
  `skills/acceptance/references/eval-executors.md` mục «Standard YAML»). Đo 13/10 ở sha ghim: 10/678 tệp của bảy kho —
  crm 5, radar 2, kit 1 (`release-2-0-0`, đã ký, không sửa), artifact-platform 1, media-library 1; oneflow, map 0.
  Muốn **chặn trong CI**: chép `scripts/yaml-chuan.cjs` và thêm bước `node scripts/yaml-chuan.cjs --root . --base
  origin/<nhánh chính>` — `--base` chỉ xét hồ sơ có tệp đổi từ điểm rẽ, nên hồ sơ cũ đã ký không chặn ai và **không
  phải sửa**. Muốn biết hồ sơ nào của kho đang mang cờ: chạy lệnh ấy không kèm `--base`.
- **Chữ ký ghi ngày kiểu ngày/tháng/năm được đọc ra ngày.** Một bộ đọc chung cho bốn mặt — câu cho người gửi và
  `tin-hieu.mjs --cau`, bảng điều khiển mở phiên, dải tóm tắt hồ sơ, nhịp của bản cắt lượt. Chữ ký có năm-tháng-ngày
  đọc ra y hệt trước (654/655 chữ ký khác rỗng của bảy kho); chữ ký chỉ có ngày/tháng/năm (crm `nen-chat-ai-elements`
  «10/09/2026») nay ra 10/9/2026 thay vì mất ngày và làm `--cau` đỏ. Đọc theo lối Việt, ngày trước tháng.

- **Giới hạn đã khai:** bảy mục ở Notes hợp đồng — đáng nhớ nhất: lệnh kiểm gọi `--base` với biến rỗng thì lặng lẽ kiểm
  cả hồ sơ cũ (một bước CI `--base $BASE_REF` mà biến trống sẽ đỏ vì hồ sơ đã ký); `--base` báo sạch sai khi thư mục
  hồ sơ nằm trong thư mục con của kho git; lỗi đọc tệp hay lỗi git thoát 1 thay vì 2; bộ đọc ngày chung cũng đọc
  ngày/tháng/năm ở các trường ngày khác của dải tóm tắt.
- **Ai bị ảnh hưởng:** kho không có hai sự cố trên — phán quyết không đổi, cờ không hiện. crm — năm hồ sơ mang cờ vàng
  (mục «crm, theo thứ tự»); sửa khi tiện, hoặc bật lệnh kiểm trong CI cho hồ sơ mới. Lưới trước-gộp (`pre-merge-check.sh`)
  và `lib/` không đổi ở vòng này. **Khi update:** bộ đọc ngày chung sống trong `scripts/ho-so-tom-tat.cjs` mà
  `tin-hieu.mjs` và `cat-luot.mjs` nạp — kho khai `lo_trinh` hay `tin_hieu` chép lại cả ba (mục «Kho tiêu thụ làm gì khi
  nhận»).

### Khoá do một dãy giữ cũng tính nhịp khoá (hồ sơ `dieu-phoi-khoa-day-giu-nhip`, hàng DP10, T2, gói `dieu-phoi`)

Gốc: crm-onehub#375, bình luận Mac Studio 13/10 08:16Z (đợt `r2` trên crm): phiên giám sát nhả nhầm khoá `duong-nen`
của dãy P1 khi lượt đang chạy, vì bộ phát lịch báo `khoa-khong-nhip` cho một khoá mà dãy giữ nhịp bằng `giu-nhip.mjs`
— đúng như `LUAT.md` dặn. Lỗi có từ DP8 (2.28.0, `dieu-phoi-on-dinh-r2` AC-9 ghim chính hành vi sai).

- **Đổi gì:** `viecNenGiuNhip` (`dieu-phoi/scripts/phat-lich.mjs`) thôi loại khoá của DÃY khỏi nhịp khoá
  (`khoa/<tài nguyên>/nhip`). Dãy chờ một lượt dài (đường nền, S4, ghim lại) chạy qua `giu-nhip.mjs` thì không bị báo
  dù phiên không gọi công cụ nào; khoá của dãy không có nhịp phiên lẫn nhịp khoá từ lúc cấp vẫn bị báo. Chỉ worktree
  đang giữ khoá chạm được nhịp khoá của nó. README gói nói lại đúng hành vi.
- Hồ sơ cũ `dieu-phoi-on-dinh-r2` không sửa (sổ chỉ thêm); hàng lời hứa của nó đổi thân có tên ở AC-6 của DP10.
- **Giới hạn đã khai:** ca tài liệu chỉ dò cụm chữ của câu cũ — README viết ngược hành vi bằng chữ khác vẫn qua; hành vi
  thật do ma trận khoá đo.
- **Ai bị ảnh hưởng:** kho cài gói `dieu-phoi` (crm). **Khi update:** cài lại gói theo thẻ — không tệp nào phải chép.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI:** chép lại từ thẻ `v2.30.0` bảy tệp. Luôn cần, và chép CÙNG LÚC (DP11): `lib/out-of-contract.cjs`,
  `scripts/pre-merge-check.sh`, `scripts/khong-can-nguoi.mjs`, `scripts/product-map.mjs` — chép lệch bộ thì
  `khong-can-nguoi.mjs` mới báo lỗi «thiếu ngữ cảnh { findings, ledger, runLog }» khi bản đồ cũ gọi nó, hay lưới mới gọi
  `cumCu` mà lib cũ không có (lưới đóng thay vì mở). Kho khai `lo_trinh` hoặc `tin_hieu`: `scripts/ho-so-tom-tat.cjs`
  (R2). Chỉ khi kho khai `tin_hieu`: `scripts/tin-hieu.mjs` và `scripts/cat-luot.mjs` (R2). Mười chín tệp còn lại không
  đổi byte so với `v2.29.0`.
- **Lỗ đã biết của danh sách chép (có từ 2.29.0):** thẻ máy-đọc của `ho-so-tom-tat.cjs` chỉ nói «khi khai `lo_trinh`»,
  nhưng `tin-hieu.mjs` (từ 2.29.0) và `cat-luot.mjs` (từ 2.30.0) nạp tệp ấy lúc tải — kho khai `tin_hieu` mà không khai
  `lo_trinh` vẫn phải chép nó, và đường nền sẽ không nhắc. Đo 14/10: 0 kho trúng (crm khai cả hai). Hạt giống
  `2026-10-14-hat-giong-ho-so-tom-tat-can-ca-khi-khai-tin-hieu`.
- **Máy dev: cài `acceptance-gate`, `feature-loop` (và `dieu-phoi` nếu kho dùng) theo ĐÚNG THẺ ở MỌI phạm vi**, rồi
  kiểm `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v2.30.0 --root <bản clone kit đã git fetch
  --tags>`. Sống là dòng `[kiem-ban-cai] TỔNG KẾT: ĐẠT <n> bản ghi khớp v2.30.0`, không còn dòng `ĐỎ may:` hay `VÀNG
  may:` nào của ba gói. **Đính chính sau thẻ (14/10):** dòng TỔNG KẾT một mình KHÔNG đủ — `--may` chỉ ra ĐỎ khi
  không bản ghi nào mang số của thẻ, mà `diagram-design` giữ `2.7.1`, nên máy chưa nâng `acceptance-gate`,
  `feature-loop`, `dieu-phoi` vẫn in `TỔNG KẾT: ĐẠT` kèm các dòng VÀNG (đo trên máy M5 sau thẻ: «ĐẠT 26 bản ghi khớp
  · 81 khác số»). Đọc các dòng `VÀNG may:`. Hạt giống `2026-10-14-hat-giong-kiem-ban-cai-may-dat-nho-goi-khong-doi-so`.
- **Kho có hồ sơ lưới chặn vì DP11** («chưa người định tuyến … dòng sổ theo số ghi trước lượt chấm»): người định tuyến
  lại các mục bằng `/acceptance-gate:signoff`; dòng mới mang `tieu_de` + `tep`.
- **Kho muốn chặn `evals.yaml` không chuẩn trong CI** (tuỳ chọn, R2): chép `scripts/yaml-chuan.cjs` và thêm bước `node
  scripts/yaml-chuan.cjs --root . --base origin/<nhánh chính>`; biến của `--base` không được rỗng (giới hạn đã khai).
- **Kho có lộ trình:** vẽ lại `LO-TRINH.html` một lần trong PR nâng kit (`node scripts/product-map.mjs --root .`).

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node scripts/kiem-ban-cai.mjs --ref v2.30.0` (KC1) — dòng TỔNG KẾT ghi
vào hồ sơ `release-2-30-0`.

**Chiến dịch ghim lại — một hồ sơ để cũ hoá vì MÔI TRƯỜNG, một hồ sơ để cũ hoá theo cấu tạo:** lưới trước-gộp
`--stale-all` so mốc `6a9c0f9a` chọn sáu hồ sơ. Làn `repin-20261014T011922Z-24656` xanh cho bốn trên máy M5 (61,1 phút,
21 lệnh, 0 chập chờn): `dieu-phoi-khoa-day-giu-nhip`, `dinh-tuyen-theo-ma-muc`, `ra-co-ten-lam-va-trao`,
`tac-tu-cham-chi-cham-khong`. Hai hồ sơ không ghim, không phải lỗi của mốc:

- `bo-doc-ho-so-khoan-dung` — *không đọc được ở đây*: làn trước `repin-20261014T001214Z-64143` (66,4 phút) xanh 11/11
  suite nhưng E2/E7 thoát 2 vì răng bảy kho (`rang/bay-kho.mjs`) cần bản sao sáu kho tiêu thụ ở `$HOME/dev/<kho>` hay
  biến `KHO_<TÊN>` — máy M5 không có `radar`, crm nằm ở `$HOME/dev/crm-onehub`. Máy MacBook Pro (đủ bảy kho) ghim được.
  PR mốc không chạm hồ sơ này nên lưới trước-gộp không chặn.
- `release-2-29-0` — E4/E8 của nó đo `72eb55f3..HEAD`, nên mọi mốc sau làm nó đỏ theo cấu tạo; nó vào tập chỉ vì dòng
  `kiem-ban-cai-sau-tag.txt` ghi vào hồ sơ sau thẻ (#341). `release-2-30-0` sẽ cùng hình dạng ở mốc sau.

**crm, theo thứ tự** (crm nhận THẲNG từ 2.28.0, bỏ qua 2.29.0 — các bước dưới đã gộp phần nhận của 2.29.0; ghi chú
nhận của các mốc trước nữa vẫn áp):

1. **Khi nào, ở đâu:** máy Mac Studio — máy duy nhất cài kit vào crm — ở **quãng lặng của đợt `r2`**: không lượt S4 nào
   đang chạy, không vòng nào giữa hai cổng. Không đổi engine dưới chân một vòng đang chạy.
2. **Cài theo thẻ `v2.30.0`:** gỡ rồi cài lại `acceptance-gate`, `feature-loop`, `dieu-phoi` ở mọi bản ghi (phạm vi
   `user`, gốc crm, từng cây phụ có phiên). Kiểm bằng `kiem-ban-cai.mjs --may --ref v2.30.0` — sống là `TỔNG KẾT: ĐẠT …
   khớp v2.30.0` VÀ không còn dòng `VÀNG may:` nào của `acceptance-gate`, `feature-loop`, `dieu-phoi` (TỔNG KẾT một
   mình không đủ — đính chính sau thẻ ở mục trên). Không cài từ `main` giữa hai thẻ. Mở phiên MỚI sau khi cài.
3. **Lớp chép CI từ thẻ** (`git archive v2.30.0`) — đo 14/10 trên `onehub` 60fc1b02d, crm khai cả `tin_hieu` lẫn
   `lo_trinh`: mười bảy tệp đã khớp (kể cả ba tệp `dieu-phoi/scripts/` chép ở crm#374); chép lại tám — bốn tệp DP11
   cùng lúc (`lib/out-of-contract.cjs`, `scripts/pre-merge-check.sh`, `scripts/khong-can-nguoi.mjs`,
   `scripts/product-map.mjs`), `scripts/ho-so-tom-tat.cjs`, `scripts/tin-hieu.mjs`, `scripts/cat-luot.mjs` và
   `skills/acceptance/references/tin-hieu-template.md` (TH-cau của 2.29.0); thêm tệp MỚI `scripts/co-hop-dong.cjs` (S3c
   của 2.29.0 — thiếu thì `MODULE_NOT_FOUND` khi `tin-hieu.mjs` nạp `cat-luot.mjs`). Đo lại bằng đường nền sau khi chép.
4. **`zalo-qua-webhook` sẽ bị lưới chặn** (DP11 — chủ kho chọn luật CHẶT): đo 14/10, bộ phân giải mới thấy năm mục
   `Ngoài-1`…`Ngoài-5` chưa định tuyến vì tám dòng sổ theo số ghi trước lượt chấm 24/09 01:37Z (cùng sổ, lib 2.29.0: 0
   mục). Người định tuyến lại năm mục bằng `/acceptance-gate:signoff`, rồi lưới xanh lại. Hồ sơ khác cùng hình dạng hiện
   ra ở bước 9.
5. **Năm hồ sơ mang cờ vàng «evals.yaml không phải YAML chuẩn»** (R2; đo 14/10 ở 60fc1b02d, mười chỗ):
   `dieu-phoi-hai-tang` 1 · `no-sau-luot-5-okr` 3 · `zalo-gui-hong-ghi-ly-do` 3 · `danh-sach-keo-chung` 2 ·
   `bo-ca-mau-quy-4` 1. Không chặn, không đổi phán quyết — sửa khi tiện (bảng cách sửa ở `eval-executors.md` mục
   «Standard YAML»). Muốn chặn hồ sơ MỚI trong CI: chép `yaml-chuan.cjs` và chạy với `--base origin/onehub`.
6. **LT2 crm đọc câu cho người gửi bằng `b.cau_nguoi_gui ?? b.cau`** (TH-cau, 2.29.0) — trang vẽ bằng kit trước 2.29
   hiện câu cũ kèm cờ vàng «bản vẽ cũ»; vẽ lại `LO-TRINH.html` bằng 2.30.0 thì cờ hết. Chạy lại E14 của
   `gui-tin-hieu-trong-crm` sau khi vẽ lại.
7. **Luật sản phẩm** (BB1, 2.29.0, tuỳ chọn): chủ kho viết bản luật đầu (vd múi giờ đọc từ cấu hình) bằng commit riêng,
   thêm một dòng trỏ `PRODUCT-INVARIANTS.md` vào `CLAUDE.md` của crm.
8. **Hồ sơ nháp ≥ 13 tiêu chí đang mở** dừng ở lối vào Cổng Phạm vi tới khi tách hay ghi dòng giữ cỡ (S3c, 2.29.0).
   Gói `dieu-phoi` (DP10): không bước tay — giám sát thôi thấy `khoa-khong-nhip` oan cho dãy chạy lượt dài qua
   `giu-nhip.mjs`.
9. **Đo trước → sau** (tiền lệ `docs/findings/2026-09-23-nang-sau-kho-len-2-18-1.md`): trên cùng một cây, lưới
   trước-merge và thẻ của các hồ sơ đang mở dưới 2.28.0 rồi 2.30.0 — phán quyết từng hồ sơ phải bằng nhau, TRỪ chỗ hai
   mốc hứa đổi: cờ cỡ hợp đồng trên thẻ hồ sơ nháp (S3c), khối luật sản phẩm (chỉ sau khi có tệp luật), chân engine của
   đường nền thôi đỏ cho tệp có điều kiện (DP9), cờ vàng YAML (R2), và hồ sơ có dòng sổ chỉ số ghi trước lượt chấm —
   cờ vàng + ô hỏi, máy-thông thì VIOLATION (DP11). Khác ở chỗ nào khác là tín hiệu.
10. **Đọc ngưỡng ở vòng crm đầu tiên sau khi nhận:** `tin-hieu.mjs --cau` sau lượt gom thật đầu tiên ra 0 câu lọt
    (TH-cau); `luat-san-pham.cjs --root . --dem --tu <ngày khai>` — cột dòng nạp phủ mọi vòng mới (BB1); `cat-luot.mjs
    --co --tu <ngày cài>`, nhóm `phai-tach`, `n_chot − n_giu` = 0 (S3c); số dòng `"kind":"loai-tac-tu-vang"` trong
    run-log không tăng sau lượt chấm đầu (KC1, dấu A1 sống); dòng sổ gate2 mới đều mang `tieu_de` (DP11); 0 lần giám sát
    nhả khoá của dãy đang chạy qua `giu-nhip.mjs` (DP10).

**Giới hạn đã khai** (owner định tuyến ở Cổng Bằng chứng của từng vòng — đủ ở bốn hợp đồng):
`bo-doc-ho-so-khoan-dung` 7 · `dinh-tuyen-theo-ma-muc` 5 · `dieu-phoi-khoa-day-giu-nhip` 1 · `tac-tu-cham-chi-cham-khong`
7 (định tuyến lại 13/10 trong PR #345). `docs/research/known-limits-ledger.tsv` có hàng cho cả bốn. Hạt giống mới:
`2026-10-14-hat-giong-dong-may-mo-coi-vinh-vien` (DP11 Ngoài-2) · `2026-10-14-hat-giong-ho-so-tom-tat-can-ca-khi-khai-tin-hieu`
(đo ở PR mốc). `#343` chỉ thêm hạt giống kênh liên máy cho phiên điều phối — tài liệu, không vào bản.

**Năm dòng số của luật (c)** — ba vòng có lượt chấm trong cửa sổ (giờ VN; nguồn: giờ commit `contract.md`,
`usage-report.md`, `decisions.jsonl`, `run-log.jsonl` của hồ sơ; dòng 1 tính từ commit đặt `implemented` tới commit chữ
ký Cổng Bằng chứng; ba khối token theo khuôn 2.25: chứng-minh-vật = machine+ui+judge+baseline · tìm-lỗi = review+refute
· tổng hợp = triage+capture+synthesize; Cổng Đáng không tính, theo khuôn 2.26). `tac-tu-cham-chi-cham-khong` không có
lượt chấm trong cửa sổ — chỉ một chữ ký, đếm ở dòng 2 của DP11:

| Hồ sơ | 1 · làm-xong→quyết-được · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `dieu-phoi-khoa-day-giu-nhip` (DP10, máy M5) | 3 g 45 · 2 | 1 / 0 (3) | 0 | 53 761 · 50,5 / 13,1 / 36,4 | 50 · 48 = 98 |
| `bo-doc-ho-so-khoan-dung` (R2, máy MacBook Pro) | 1 g 11 · 1 | 1 / 0 (3) | 0 | 36 159 · 47,3 / 15,4 / 37,2 | 37 |
| `dinh-tuyen-theo-ma-muc` (DP11, T3, máy M5) | 9 g 27 · 2 (lượt 2 xong 22:38 13/10, ký 06:17 14/10 — chờ người qua đêm 7 g 39) | 2 / 0 (4) + chữ ký `tac-tu-cham-chi-cham-khong` (giá của Hỏi-1 «chặt») | 0 | 71 354 · 41,4 / 24,2 / 34,4 | 53 · 51 = 104 |

Cộng ba vòng: **5 lượt chấm** (trung vị làm-xong→quyết-được 3 g 45) · **161 274 out-token** (chứng-minh-vật 45,8 % ·
tìm-lỗi 18,5 % · tổng hợp 35,7 %) · **≈ 239 phút máy** · **4 lượt gọi người theo thiết kế + 1 chữ ký kèm**, 0 ngoài
thiết kế, **0 vòng vượt trần** · hạ tầng đốt **0 lượt chấm**. Phiên chính không đo token.

**Đọc số:**

- **Cửa sổ ngắn vì vòng nhỏ:** ba vòng là ba vá có gốc ở một kênh (crm#375); R2 qua trong một lượt, DP10 và DP11 mỗi
  vòng một lượt sửa thật. Dòng 1 của DP11 phình vì chờ chữ ký qua đêm, không vì chấm.
- **Tìm-lỗi 18,5 % token** (2.29: 15,9 %), kéo lên bởi lượt 1 của DP11 (T3, ba tác tử phản bác; khối tìm-lỗi chiếm 33 %
  token của lượt ấy).
- **A1 ở máy MacBook Pro vẫn chưa đọc được:** lượt chấm R2 có một dòng `loai-tac-tu-vang`; hai vòng máy M5 không có dòng
  nào. Lệnh `kiem-ban-cai.mjs --may` (2.29.0) là đường kiểm việc đó.

**Điều kiện tin cậy:** (i) đường verdict (finder → refute trong hợp đồng → REJECT) không đổi thành phần —
`git diff v2.29.0 <cây mốc> -- feature-loop/workflows/ feature-loop/agents/` rỗng. Không vòng nào đổi đầu vào lượt chấm.
(ii) Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** phán quyết tới người ký sai. Ngưỡng (a) đếm **0/2**. Dòng 4–5
cắt được, 3/3 vòng có lượt chấm có số.

**Dự báo năm dòng cho thay đổi của mốc này:**

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | = | không mục nào chạm đoạn từ `implemented` tới chữ ký |
| 2 | ↑ một lần ở kho có sổ cũ, rồi = | dòng sổ chỉ số ghi trước lượt chấm thành ô hỏi (DP11) — hồ sơ máy-thông như crm `zalo-qua-webhook` cần một lượt người định tuyến lại; sổ mới mang mã nên lượt chấm sau chữ ký thôi làm lệch định tuyến |
| 3 | ↓ ở kho dùng `dieu-phoi` | giám sát thôi nhả nhầm khoá của dãy đang chạy lượt dài (DP10) |
| 4 | = / lượt | thành phần lượt không đổi |
| 5 | = / lượt | như trên |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .` (14/10,
đọc trên cây mốc). **N không tăng so với mốc 2.29.0 (vẫn 1) — dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.29.0 — 13/10/2026

Cửa sổ 2.28.0 → 2.29.0 nằm trong **một ngày** (13/10; ba vòng của máy M5 và ba vòng của máy MacBook Pro chờ thẻ
`v2.28.0` rồi gộp liền nhau), có **sáu vòng được ký** — tập đối chiếu bằng `scripts/rel-cua-so.sh` (AC-4 của hồ sơ
mốc): cỡ vòng ở bước thiết kế (S3c), trạng thái đợt trong app (DP6b), luật sản phẩm của kho (BB1), câu trạng thái cho
người gửi tín hiệu (TH-cau), kiểm bản cài sau phát hành (KC1 — vòng meta duy nhất của cửa sổ, chủ kho gọi tên 12/10)
và hai thước của gói `dieu-phoi` thôi nói sai ở kho tiêu thụ (DP9). Chủ kho chốt mốc 14/10 trên lộ trình kit, trễ
nhất 15/10, không cắt khi thiếu KC1.
Kho chờ nhận: `crm` — máy Mac Studio nhận ở quãng lặng của đợt `r2`. Mốc đi **làn V**, không dựng răng mới. Ba gói
`acceptance-gate`, `feature-loop`, `dieu-phoi` cùng lên `2.29.0`; `diagram-design` giữ `2.7.1`. Tag `v2.29.0` gắn
vào commit gộp PR mốc.

**Vì sao 2.29.0, không 2.28.1:** mốc thêm bề mặt mới cho kho tiêu thụ — tệp luật tuỳ chọn `PRODUCT-INVARIANTS.md`
(BB1, CỘNG chủ kho phê ở Cổng Đáng 11/10, ADR 0024), trường `cau_nguoi_gui` và lệnh `tin-hieu.mjs --cau` (TH-cau,
CỘNG), mô-đun `scripts/co-hop-dong.cjs` vào lớp chép CI và cờ chặn cỡ hợp đồng trên thẻ Cổng Phạm vi (S3c), lệnh
`scripts/kiem-ban-cai.mjs` (KC1), lệnh `dieu-phoi.mjs xem --json` và phần mod khung trạng thái (DP6b).

**Lớp chép CI 26 tệp (thêm một — `scripts/co-hop-dong.cjs`, S3c):** đổi năm tệp so với `v2.28.0` — kể ở mục «Kho
tiêu thụ làm gì khi nhận». Hai mươi mốt tệp còn lại giống từng byte `v2.28.0` (AC-8 đo trên cây mốc, danh sách mong
đợi đọc TỪ chính gạch ghi chú — vá Ngoài-1 của `release-2-28-0`). Danh sách nay gắn thẻ máy-đọc
`[only-if-declared: tin_hieu|lo_trinh]` cho mười mục chỉ cần khi kho khai ổ cắm (DP9).

**Hai sửa đi trong PR mốc** (phiên điều phối giao 13/10, không có hồ sơ riêng; AC-11, AC-12 của hồ sơ mốc):

- **Luật sản phẩm không còn bị bỏ qua im lặng khi bản cài thiếu mô-đun luật.** Kho có `PRODUCT-INVARIANTS.md` mà gói
  cài không nạp được `scripts/luat-san-pham.cjs` → lệnh máy tự đóng hồ sơ làn V (`khong-can-nguoi.mjs --write|--check`)
  và bộ quét đầu phiên trả «còn cần người: kho khai luật sản phẩm (PRODUCT-INVARIANTS.md) nhưng không nạp được
  scripts/luat-san-pham.cjs — cài lại gói acceptance-gate theo đúng thẻ», thoát 2. Kho không khai luật: không đổi gì.
  Danh sách chép CI **không** thêm `luat-san-pham.cjs`: CI của kho tiêu thụ gọi vị từ làn V mà không truyền luật (đẳng
  thức với lưới trước-gộp, ca LV5), nên chép thêm tệp không đổi gì — đo 13/10 trước khi sửa. Ca LS-13 (năm vế, có
  chiều đỏ). Lỗ do máy M5 nêu khi rà BB1 × A3 × S3c trên main.
- **Cờ «bản vẽ cũ» của câu tín hiệu nói đúng số bản:** chuỗi `CO_BAN_VE_CU` và ba dòng của
  `skills/acceptance/references/lo-trinh-du-lieu.md` nay nói «kit ≥ 2.29» (trước ghi 2.28 — vòng TH-cau dời khỏi
  2.28; hạt giống `2026-10-13-hat-giong-co-ban-ve-cu-ghi-dung-so-ban`).

### Hợp đồng mở thẳng bằng Feature Loop cũng bị đo cỡ (hồ sơ `vong-mo-thang-bang-feature-loop`, hàng S3c, T2, làn V)

Gốc: kit `_acceptance/vong-la-mot-ket-qua` — mục OOS-1 (sổ `d-20261011T002900Z-3`, mở lại khi DP7 gộp). Đo 12/10:
crm 77/225 hồ sơ đã chốt có ≥ 13 tiêu chí, 67 trong số đó mở thẳng; nhóm phải tách chạm trần lượt chấm 62 % (nhóm
mục tiêu 21 %). Kit 21/140, OneFlow 20/41. Năm chỗ trong lời dặn còn dạy «5–15».

- **Thẻ Cổng Phạm vi đo cỡ hợp đồng nháp:** ≥ 13 tiêu chí mà sổ không có dòng giữ cỡ → cờ đỏ, câu duyệt mang ô
  `___`, lệnh duyệt dừng và đưa hai lối «tách» hoặc `sửa: giữ cỡ — <lý do>`; 11–12 tiêu chí → cờ vàng. Bản rút
  `--extract` mang khoá mới `co_hop_dong`. Feature Loop bị chặn thì không đi làn V, máy tự tách hoặc ghi dòng giữ
  (khuôn `DEC-GIU-CO`).
- **Mô-đun mới `scripts/co-hop-dong.cjs`** — một bộ đọc khoảng cỡ, rút từ khối `CAT-LUOT-CO`; `cat-luot.mjs` dùng lại
  nó, và `cat-luot.mjs --co` thêm trường `n_giu`. Năm chỗ dạy «5–15» nay dẫn về khối ấy.
- Không CỘNG khoá cấu hình. Đường đọc cũ: chỉ hợp đồng `draft` bị đo; từ `approved` trở đi không cờ.
- **Giới hạn đã khai:** câu «sửa: giữ cỡ — …» phải gõ hai lượt và dòng giữ thiếu ba vế; hai phép đo chỉ đo lời dặn,
  không đo một phiên S1 thật (ngưỡng: ≥ 1 hợp đồng ≥ 13 tiêu chí lọt qua thì mở răng ở hook và lưới trước-gộp); ba
  chỗ yếu của phép đo ở Notes hợp đồng. Hạt giống `2026-10-13-hat-giong-cho-trong-rut-tu-ben-ghi`.
- **Ai bị ảnh hưởng:** mọi kho chạy Feature Loop — hồ sơ nháp ≥ 13 tiêu chí lúc nâng kit dừng ở lối vào Cổng Phạm vi
  tới khi tách hay ghi dòng giữ; hồ sơ đã chốt không đổi. **Khi update:** kho khai `tin_hieu` chép thêm
  `scripts/co-hop-dong.cjs` và chép lại `scripts/cat-luot.mjs` (thiếu thì `MODULE_NOT_FOUND` khi `tin-hieu.mjs` nạp
  `cat-luot.mjs`). Ngưỡng nghiệm thu: `cat-luot.mjs --co --tu <ngày cài>`, nhóm `phai-tach`, `n_chot − n_giu` = 0.

### Luật sản phẩm của kho — bước thiết kế nạp luật, thẻ gọi tên luật bị chạm (hồ sơ `bat-bien-san-pham`, hàng BB1, T2)

Gốc: crm `_acceptance/okr-soat-anh-luot-3` — Ngoài-1 và Ngoài-7 («lại ghi cứng múi giờ Việt Nam») thành Known limits
vì thẻ không có luật nào để gọi tên. Đo trên crm `27d47de04`: 14 dòng ghi cứng múi giờ ở 12 tệp, 8 hàm ngày giờ tự
dựng; trên 238 hồ sơ, 5/5 quyết định của người về múi giờ là «ghi Known limits» ở Cổng Bằng chứng, 0 ở bước thiết kế.

- **Tệp tuỳ chọn `PRODUCT-INVARIANTS.md` ở gốc kho** (CỘNG, chủ kho phê ở Cổng Đáng 11/10, ADR 0024). Khuôn ở
  `skills/acceptance/references/product-invariants-template.md`: mỗi luật `## SP-<số> · <câu>` kèm Mức (thường · khó
  đảo), Chủ luật, Giữ bằng, Dấu hiệu, Phạm vi, Vì sao. Tệp là của kho — máy không sửa, kit không chở luật mẫu.
- **Bước thiết kế nạp luật** (dòng sổ `DEC-LUAT-NAP`); lựa chọn trái luật là câu chỉ-người mang `pham_luat`, thẻ
  Cổng Phạm vi hỏi «Phạm luật SP-n — <câu> (chủ luật: <tên>)». Máy tự quyết một lựa chọn phạm luật, mã luật không có
  trong tệp, hay luật khó đảo bị máy quyết → dòng đỏ.
- **Lượt chấm soi luật** (`luat-san-pham.cjs --quet … --write` → `luat-cham.json`); thẻ Cổng Bằng chứng có khối «Luật
  sản phẩm bị chạm» với ô `SP-<số>: sửa vật | chấp nhận có tên`, và cờ đỏ khi commit của máy sửa tệp luật. Chạm luật,
  hay chưa soi luật trên bản đã chấm → vòng không đi làn V. Lệnh đếm `luat-san-pham.cjs --root <kho> --dem --tu <ngày>`.
- **Kho không có tệp luật: không đổi một byte** — phép vi phân trên kit (136 hồ sơ) và crm (228) bằng nhau.
- **Giới hạn đã khai:** mười mục ở Notes hợp đồng (thẻ nuốt im lỗi nạp mô-đun luật — một phần vá ở PR mốc; dòng thêm
  mở đầu bằng `++ ` làm bộ soi bỏ phần sau của tệp; cờ «luật đã đổi» không tự tắt; bốn ca kiểm yếu…), cộng bốn giới
  hạn thiết kế có ngưỡng (bộ soi khớp chữ theo dấu hiệu kho tự khai; bộ tìm lỗi chỉ thấy luật khi `CLAUDE.md` trỏ tới
  tệp; commit máy và người tách bằng dòng `Co-Authored-By`). Hạt giống `2026-10-13-hat-giong-bo-soi-luat-ten-tep-co-dau`.
- **Ai bị ảnh hưởng:** chỉ kho tự viết `PRODUCT-INVARIANTS.md` (bằng commit riêng của chủ kho). **Khi update:** muốn bộ
  tìm lỗi thấy luật thì thêm một dòng trỏ tệp luật vào `CLAUDE.md` của kho; chép lại `scripts/khong-can-nguoi.mjs`.

### Người gửi tín hiệu đọc được tín hiệu của mình đang ở đâu bằng một câu tiếng sản phẩm (hồ sơ `cau-tin-hieu-nguoi-gui`, hàng TH-cau, T2, làn V)

Gốc: crm `_acceptance/gui-tin-hieu-trong-crm`, eval E14 (PR crm-onehub#374) — ba giám khảo đề xuất FAIL. Đo 12/10:
5/7 câu kit sinh cho người gửi mang mã việc, tên hồ sơ hay chữ nội bộ («H3», «viec-h5», «lượt gom»).

- **Trường mới `cau_nguoi_gui`** (CỘNG) ở cuối mỗi bản ghi đường đi tín hiệu (`--duong`) và khoá `tin_hieu` của khối
  dữ liệu lộ trình — câu dựng từ tên nhóm, câu giao (bỏ «») và ngày ký. `cau` cũ giữ nguyên từng byte, nay là câu cho
  chủ kho.
- **Lệnh mới `tin-hieu.mjs --root . --cau`:** thoát 0 in một dòng tóm tắt; thoát 1 in mỗi câu lọt một dòng; thoát 2
  khi khối từ cấm vắng. Khối từ cấm `TIN-HIEU-CAU-CAM` sống trong `tin-hieu-template.md` (từ thường cấm cả câu, từ
  `(khung)` chỉ cấm phần kit viết). Skill gom chạy phép kiểm câu sau mỗi lượt gom (khối `GOM-CAU`).
- **Đường đọc cũ:** `cauChoNguoiGui(b)` trả `{ cau, co }` — trang vẽ bằng kit trước 2.29 không có trường thì lùi về
  `cau` kèm MỘT cờ vàng «bản vẽ cũ — chưa có câu cho người gửi»; `docDuLieu` không đổi.
- **Giới hạn đã khai:** câu giao của chủ kho hiện nguyên văn trong câu (E10, chủ kho chọn Đạt ở Cổng Bằng chứng) —
  ở crm có câu như «chip Kara»; mười một nhóm chỗ yếu của phép đo ở Notes hợp đồng (ma trận đỏ phủ một phần bộ mã,
  hai ca đỏ chưa chờ bản lành, skill gom thiếu lối «báo chủ kho»…). Ngoài-1/Ngoài-8 (số bản của cờ) sửa ở PR mốc.
  Hạt giống `2026-10-13-hat-giong-ngay-ky-dang-ngay-thang-nam`.
- **Ai bị ảnh hưởng:** chỉ kho khai `tin_hieu`. **Khi update:** chép lại `scripts/tin-hieu.mjs` và
  `skills/acceptance/references/tin-hieu-template.md` từ thẻ, vẽ lại `LO-TRINH.html` (không thì trang mang cờ «bản vẽ
  cũ»), chạy `--cau` sau mỗi lượt gom — 0 câu lọt là sống.

### Trạng thái đợt hiện ngay trong app — dải trên ô nhập, pane, `/dieu-phoi:xem` không qua model (hồ sơ `trang-thai-dot-dieu-phoi-tho`, hàng DP6b, T2)

Gốc: crm `dieu-phoi-hai-tang`. Đợt crm 04/10 có 20 trên 33 tin chủ kho gửi điều phối là hỏi trạng thái, vì không thấy
đợt đang ở đâu.

- Lệnh `dieu-phoi.mjs xem --json` (lệnh mới) in MỘT dòng JSON, gồm cùng mô hình mà `xem` vẽ, cộng dãy của cwd. Kho
  không đợt in `{"dot":null}`. `xem` không cờ không đổi một byte.
- Phần mod `hooks/mod/khung.ts`:
  - Dải một dòng trên ô nhập (`Đợt … · S4: <phiên> → HH:MM · chờ lượt <n> · cần anh <n>`), làm mới 20″ khi có đợt và
    120″ khi không.
  - Nút `xem` mở pane «Đợt».
  - `/dieu-phoi:xem` trả lời không qua model; hook hỏng thì lệnh markdown cũ chạy như trước.
  - Mod chỉ đọc qua CLI. Răng «mod chỉ vẽ» (`kiem-khung.mjs` KH-09) chặn lời gọi ghi/gửi, hook cổng ngoài lệnh xem,
    và argv khác `xem --json`. Luật «không nghe sự kiện cổng» nay áp cho mọi phần mod.
- Ai bị ảnh hưởng: chỉ kho cài gói `dieu-phoi` (crm). App hay CLI chưa hỗ trợ mod thì không đổi gì; hook thường vẫn
  chạy.
- Giới hạn đã khai, là nhãn chứ không phải việc: chưa ai nhìn thấy dải trên app desktop, và `$.process.run` trên
  desktop chưa được đo. Đợt crm đầu tiên sẽ đọc hai nhãn này.
- Nhận mốc: gói `dieu-phoi` có thêm `types/index.d.ts` (khế ước `$.state`). Không có bước tay nào.

### Kiểm bản cài sau phát hành (hồ sơ `kiem-ban-cai-sau-phat-hanh`, hàng KC1, T2)

Gốc: `_acceptance/release-2-27-0` — A1 chưa chạy sống ở bản cài vì bộ đệm thiếu `feature-loop/agents/`
(`run-log.jsonl` ghi `loai-tac-tu-vang`), và bản «2.27.0» ở M5 là main 294b29d, không phải tag. Đo 13/10: chợ kit
kiểu thư mục chép cây đang checkout lúc cài; bộ đệm khoá theo số, `update` báo «đã mới nhất» mà giữ nội dung cũ.

- **Đổi gì:** lệnh mới `scripts/kiem-ban-cai.mjs`. `--ref <tag>` cài đúng cây của tag vào cấu hình Claude cách ly +
  kho giả lập sạch, kiểm tám mục (số · khớp tag · thư mục gói · tác tử chấm · móc nối · thẻ cổng · lưới trước-gộp
  hai chiều · gói `dieu-phoi`). `--may --ref <tag>` chỉ đọc sổ cài của máy, so mọi bản ghi cùng số với tag.
  Đọc dòng `TỔNG KẾT` (`ĐẠT` · `ĐỎ` · `KHÔNG CHẠY ĐƯỢC`), không đọc mã thoát một mình. GUIDE §7.2.
- **Răng phát hành:** khoá `kiem_ban_cai_moc` vào `feature_loop.suite_keys` của kit — chạy trọn CHỈ ở lượt chấm hồ
  sơ cắt mốc (số trong `.claude-plugin/plugin.json` khác gốc vòng); vòng thường in một dòng `BỎ QUA`, < 1 s. Bản
  cài của cây sẽ gắn tag hỏng → lượt chấm mốc đỏ → không cắt số.
- **Ai bị ảnh hưởng:** người cắt mốc kit và mọi máy nhận. Kho tiêu thụ không đổi gì (lệnh sống trong gói gốc).
- **Khi update:** người cắt mốc chạy `node scripts/kiem-ban-cai.mjs --ref v<số>` SAU khi gắn tag. Máy nhận, sau
  bốn bước cài lại của mục A1 (2.27.0), chạy `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref
  v<số> --root <bản checkout kit có tag>` — thay khối `node -e` ở bước 3 mục A1 (khối cũ chỉ hỏi có `agents/`
  không, không bắt được bản cài cùng số mà khác tag). Dòng `ĐỎ may:` nào còn → gỡ rồi cài lại ở đúng nơi dòng ấy kể.
- **Giới hạn đã khai** (design §4, mỗi cái một ngưỡng mở lại): tác tử chấm đo tĩnh — tệp có mặt mà Claude Code
  không nạp được thì lọt (ngưỡng: ≥1 lượt chấm sau cài có `loai-tac-tu-vang` trong khi kiểm XANH); CI GitHub không
  chạy; bước sau-tag là lời dặn (ngưỡng: một mốc kiểm trên tag đỏ mà lượt chấm mốc xanh); nhận diện lượt mốc theo
  số của gói gốc (ngưỡng: một mốc đổi số gói con mà quên gói gốc).

### Hai thước thôi nói sai trên kho tiêu thụ — tệp có điều kiện ở đường nền, «không đo được» ở design-gate (hồ sơ `nen-dieu-kien-va-static-khong-do-duoc`, hàng DP9, T2)

Gốc: crm-onehub#375 (đợt r2, 13/10) + đường nền DA1 của crm.

- **Đường nền, chân engine:** khối danh sách chép CI (`commands/acceptance-init.md`) gắn thẻ máy-đọc
  `[only-if-declared: tin_hieu|lo_trinh]` cho 10 mục chỉ cần khi kho khai ổ cắm. Kho không khai ổ cắm mà không chép
  tệp ấy → `engine: bo-qua <tệp> …` ra stderr thay vì `LECH`. Tệp có mặt mà lệch, hoặc kho đã khai mà tệp vắng,
  vẫn đỏ. crm (không khai `tin_hieu`, thiếu bốn tệp) thôi đỏ engine ở mọi dãy.
- **`design-gate --mode static` trên tệp không phải HTML** (`.tsx`, `.jsx`, `.vue`, không đuôi…): giữ NGUYÊN mã
  thoát, nhưng `verdict: "KHONG-DO-DUOC"` thay `PASS`, thêm `do_duoc: false` và một dòng stderr. Lỗi chặn nó vẫn
  thấy được (vd `<img src="" />` viết chữ) vẫn là `REJECT`. HTML và `--mode dom` không đổi một byte.
- **Ai bị ảnh hưởng:** không lượt ghim lại nào đổi màu — đo trên crm 13/10: 265/265 lượt gọi giữ mã thoát (51 eval
  `*_san_thiet_ke`); 262 lượt PASS đổi chữ thành `KHONG-DO-DUOC`. Bên đọc trường `verdict` duy nhất biết được (crm
  `tiep-thi-tuyen-doi-tac`) chấm dom trên `.html` — ngoài nhánh đổi.
- **Làm gì khi update:** không chép lại tệp nào — đường nền và `design-gate.mjs` chạy từ gói đã cài. Muốn eval
  design thật sự đo: chụp trang đang chạy (`--html`) rồi chấm tệp `.html`. Giới hạn: cờ vàng chưa có bên đọc máy —
  làn ghim lại chỉ đọc mã thoát.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI:** chép lại từ thẻ `v2.29.0` năm tệp — luôn cần: `scripts/khong-can-nguoi.mjs` (BB1 + sửa ở PR mốc);
  chỉ khi kho khai `tin_hieu`: `scripts/tin-hieu.mjs` và `skills/acceptance/references/tin-hieu-template.md` (TH-cau),
  `scripts/cat-luot.mjs` và tệp MỚI `scripts/co-hop-dong.cjs` (S3c). Hai mươi mốt tệp còn lại không đổi byte so với
  `v2.28.0`.
- **Máy dev: cài `acceptance-gate`, `feature-loop` (và `dieu-phoi` nếu kho dùng) theo ĐÚNG THẺ ở MỌI phạm vi**, rồi
  kiểm bằng lệnh của KC1 — thay khối `node -e` của mục 2.28.0:
  `node <gốc gói acceptance-gate>/scripts/kiem-ban-cai.mjs --may --ref v2.29.0 --root <bản clone kit đã git fetch --tags>`.
  Sống là dòng `[kiem-ban-cai] TỔNG KẾT: ĐẠT <n> bản ghi khớp v2.29.0`; còn dòng `ĐỎ may:` (bản ghi cùng số mà lệch thẻ)
  hay `VÀNG may:` (bản ghi khác số — chưa nâng) thì gỡ rồi cài lại ở đúng nơi dòng ấy kể.
- **Kho có lộ trình:** vẽ lại `LO-TRINH.html` một lần trong PR nâng kit (`node scripts/product-map.mjs --root .`).
- **Kho muốn luật sản phẩm:** tự viết `PRODUCT-INVARIANTS.md` theo khuôn bằng commit riêng của chủ kho (mục BB1);
  không viết thì không đổi gì.
- **Kho có hồ sơ nháp ≥ 13 tiêu chí:** tách, hay ghi dòng `giữ cỡ — <lý do>` trước Cổng Phạm vi (mục S3c).

**Người cắt mốc kit:** sau khi gắn thẻ chạy `node scripts/kiem-ban-cai.mjs --ref v2.29.0` (KC1) — dòng TỔNG KẾT ghi
vào hồ sơ `release-2-29-0`.

**Chiến dịch ghim lại — không hồ sơ nào để cũ hoá vì môi trường:** lưới trước-gộp `--stale-all` so mốc `72eb55f3`
chọn bảy hồ sơ (sáu vòng của cửa sổ và `dieu-phoi-doi-tai-khoan`); làn `repin-20261013T091229Z-18995` xanh cho cả bảy
trên máy MacBook Pro (36,8 phút, 31 lệnh, 0 chập chờn). `dieu-phoi-on-dinh-r2` (DP8) — hồ sơ 2.28.0 để cũ hoá có chủ
đích vì AC-4 đọc bản sao crm ở `$HOME/dev/crm-onehub` (đường của máy M5) — không bị lưới coi là cũ ở mốc này, nên
không cần ghim. Ai ghim lại ở máy khác thì đọc nhãn *không đọc được ở đây* (không phải sai hợp đồng, không phải lỗi
của mốc) ở bốn hồ sơ cần môi trường riêng: `trang-thai-dot-dieu-phoi-tho` (DP6b — E5–E9b cần Claude Code có lệnh
`plugin test`, ≥ 2.1.287; bộ đo tìm trên PATH rồi ở bản đi kèm app desktop), `dieu-phoi-on-dinh-r2` (bản sao crm ở
`$HOME/dev/crm-onehub`), `evals-sat-le-doc-du` (bản sao bảy kho ở `$HOME/dev/<kho>`), `tac-tu-cham-chi-cham-khong`
(`rang.sh` đỏ trên node 24.21 ở bước kiểm cú pháp mutant).

**crm, theo thứ tự** (crm nhận thẳng từ bản đang cài — mọi ghi chú nhận của các mốc ở giữa vẫn áp, trừ chỗ dưới đây
thay):

1. **Khi nào, ở đâu:** máy Mac Studio — máy duy nhất cài kit vào crm — ở **quãng lặng của đợt `r2`**: không lượt S4
   nào đang chạy, không vòng nào giữa hai cổng. Không đổi engine dưới chân một vòng đang chạy (DP6b đổi được giữa đợt
   vì chỉ đọc, nhưng vẫn nhận cùng mốc ở quãng lặng).
2. **Cài theo thẻ `v2.29.0`:** gỡ rồi cài lại `acceptance-gate`, `feature-loop`, `dieu-phoi` ở mọi bản ghi (phạm vi
   `user`, gốc crm, từng cây phụ có phiên). Kiểm bằng `kiem-ban-cai.mjs --may --ref v2.29.0` — sống là `TỔNG KẾT: ĐẠT … khớp
   v2.29.0`, không còn dòng `ĐỎ may:` hay `VÀNG may:` nào (máy còn bản cũ chỉ in VÀNG mà TỔNG KẾT vẫn ĐỎ). Không cài từ `main` giữa hai thẻ. Mở phiên MỚI sau khi cài.
3. **Lớp chép CI từ thẻ** (`git archive v2.29.0`): `scripts/khong-can-nguoi.mjs`; crm không khai `tin_hieu` (DP9 đo
   13/10) nên bốn tệp tín hiệu chưa cần — đường nền thôi báo lệch cho chúng (DP9).
4. **LT2 crm đọc câu cho người gửi bằng `b.cau_nguoi_gui ?? b.cau`** — đúng luật đọc lùi của `cauChoNguoiGui`: trang
   vẽ bằng kit trước 2.29 không có trường thì hiện câu cũ (có thể mang mã) kèm cờ vàng «bản vẽ cũ»; vẽ lại bằng 2.29.0
   thì cờ hết. Chạy lại E14 của `gui-tin-hieu-trong-crm` sau khi vẽ lại.
5. **Luật sản phẩm:** chủ kho viết bản luật đầu (vd múi giờ đọc từ cấu hình) bằng commit riêng, thêm một dòng trỏ
   `PRODUCT-INVARIANTS.md` vào `CLAUDE.md` của crm. Từ đó mọi vòng mới có dòng nạp luật ở bước thiết kế.
6. **Hồ sơ nháp ≥ 13 tiêu chí đang mở** dừng ở lối vào Cổng Phạm vi tới khi tách hay ghi dòng giữ cỡ (S3c).
7. **Đo trước → sau** (tiền lệ `docs/findings/2026-09-23-nang-sau-kho-len-2-18-1.md`): trên cùng một cây, lưới
   trước-merge và thẻ của các hồ sơ đang mở dưới bản đang cài rồi 2.29.0 — phán quyết từng hồ sơ phải bằng nhau, TRỪ
   chỗ mốc hứa đổi: cờ cỡ hợp đồng trên thẻ hồ sơ nháp (S3c), khối luật sản phẩm (chỉ sau khi có tệp luật), chân engine
   của đường nền thôi đỏ (DP9), và mọi thứ các mốc ở giữa đã hứa đổi. Khác ở chỗ nào khác là tín hiệu.
8. **Đọc ngưỡng ở vòng crm đầu tiên sau khi nhận:** `tin-hieu.mjs --cau` sau lượt gom thật đầu tiên ra 0 câu lọt
   (TH-cau — từ khi crm khai `tin_hieu`; chưa khai thì vế này chưa đọc được); `luat-san-pham.cjs --root . --dem --tu <ngày khai>` — cột dòng nạp phủ mọi vòng mới (BB1);
   `cat-luot.mjs --co --tu <ngày cài>`, nhóm `phai-tach`, `n_chot − n_giu` = 0 (S3c); số dòng
   `"kind":"loai-tac-tu-vang"` trong run-log không tăng sau lượt chấm đầu (KC1, dấu A1 sống).

**Giới hạn đã khai** (owner định tuyến ở Cổng Bằng chứng của từng vòng — đủ ở sáu hợp đồng):
`cau-tin-hieu-nguoi-gui` 16 mục (11 nhóm) · `bat-bien-san-pham` 10 + 4 giới hạn thiết kế · `kiem-ban-cai-sau-phat-hanh`
9 · `trang-thai-dot-dieu-phoi-tho` 5 · `vong-mo-thang-bang-feature-loop` 4 + 1 giới hạn đo · `nen-dieu-kien-va-static-khong-do-duoc`
2. `docs/research/known-limits-ledger.tsv` có hàng cho cả sáu vòng. Hạt giống mới:
`2026-10-13-hat-giong-cho-trong-rut-tu-ben-ghi` · `2026-10-13-hat-giong-khung-nhip-tat-im` ·
`2026-10-13-hat-giong-bo-soi-luat-ten-tep-co-dau` · `2026-10-13-hat-giong-ngay-ky-dang-ngay-thang-nam` ·
`2026-10-13-hat-giong-co-ban-ve-cu-ghi-dung-so-ban` (đã làm ở PR mốc).

**Năm dòng số của luật (c)** — sáu vòng (giờ VN; nguồn: giờ commit `contract.md`, `usage-report.md`,
`decisions.jsonl`, `run-log.jsonl` của hồ sơ; dòng 1 tính từ commit đặt `implemented` đầu tiên tới commit chữ ký Cổng
Bằng chứng; ba khối token theo khuôn 2.25: chứng-minh-vật = machine+ui+judge+baseline · tìm-lỗi = review+refute · tổng
hợp = triage+capture+synthesize; Cổng Đáng không tính, theo khuôn 2.26):

| Hồ sơ | 1 · làm-xong→quyết-được · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `vong-mo-thang-bang-feature-loop` (S3c, máy M5) | 11 g 01 · 2 (lượt 1 chạy 6 g 57 sau `implemented`; hồ sơ không ghi vì sao chờ) | 1 / 1 (3) — lượt ký thứ hai ngoài thiết kế (nâng phạm vi ở Cổng Bằng chứng lượt 1) | 0 | 58 780 · 46,1 / 18,9 / 35,0 | 43 · 42 = 85 |
| `trang-thai-dot-dieu-phoi-tho` (DP6b, máy M5) | 10 g 53 · 2 (lượt 1 chờ DP8 vào main, 8 g 17) | 2 / 0 (3) | 0 | 52 321 · 42,1 / 17,7 / 40,3 | 43 · 42 = 85 |
| `bat-bien-san-pham` (BB1) | 28 g 33 · 2 (lượt 1 chạy 26 g 18 sau `implemented` — chờ A2 và A2s vào main) | 2 / 0 (3) | 0 (+1 ca biên: lượt 1 đỏ ca P126 vì hai ADR trùng số, cùng lượt REJECT thật ở E11) | 80 728 · 54,5 / 14,8 / 30,6 | 33 · 35 = 68 |
| `cau-tin-hieu-nguoi-gui` (TH-cau) | 17 g 14 · 3 (lượt 1 chạy 11 g 45 sau `implemented` — vòng dời sang sau 2.28) | 1 / 0 (3); số chạm không ghi | 0 (+1 ca biên: lượt 2 REJECT chỉ vì sổ giới hạn thiếu hàng — P179) | 220 311 · 49,4 / 14,5 / 36,1 | 41 · 38 · 34 = 113 |
| `kiem-ban-cai-sau-phat-hanh` (KC1) | 6 g 37 · 2 | 1 / 1 (3) — lượt ký thứ hai ngoài thiết kế (nâng phạm vi AC-10..12) | 0 | 71 066 · 50,9 / 18,3 / 30,8 | 33 · 33 = 66 |
| `nen-dieu-kien-va-static-khong-do-duoc` (DP9, máy M5) | 0 g 54 · 1 | 1 / 0 (3) | 0 | 26 245 · 53,0 / 14,9 / 32,0 | 48 |

Cộng sáu vòng: **12 lượt chấm** (1 vòng một lượt; trung vị làm-xong→quyết-được 10 g 57) · **509 451 out-token**
(chứng-minh-vật 49,5 % · tìm-lỗi 15,9 % · tổng hợp 34,6 %) · **≈ 465 phút máy** · **10 lượt gọi người** (8 trong
thiết kế, 2 ngoài), **0 vòng vượt trần** · hạ tầng đốt **0 lượt chấm** (+2 ca biên). Phiên chính không đo token.

**Đọc số:**

- **Bốn trong sáu vòng chờ trước lượt 1 từ 7 tới 26 giờ** — chờ nhánh khác vào main (BB1 chờ A2/A2s, DP6b chờ DP8),
  chờ thẻ 2.28 (TH-cau), hoặc không ghi (S3c). Dòng 1 phình vì chờ, không vì chấm; phút máy theo số lượt.
- **Hai lượt gọi ngoài thiết kế đều cùng một hình dạng:** chủ kho ký lượt 1 bằng cách NÂNG phạm vi (S3c, KC1) — lượt
  ký thứ hai là giá của việc nâng, như DP8 ở 2.28.
- **Tìm-lỗi 15,9 % token** (2.28: 15,2 %), chứng-minh-vật 49,5 % (2.28: 51,1 %). TH-cau chiếm 43 % token của cửa sổ
  — ba lượt, trong đó lượt 3 chủ yếu để gỡ một ca sổ giới hạn.
- **A1 vẫn chưa đọc được ở máy MacBook Pro:** 7/7 lượt của ba vòng chạy ở đó có dòng `loai-tac-tu-vang`; năm lượt của
  ba vòng máy M5 không có dòng nào. Máy MacBook Pro còn chạy bản cài 2.26.0 — chỗ cắt A1 đặt ra vẫn chưa có lượt để
  đọc; KC1 nay cho một lệnh kiểm việc đó (`--may`).

**Điều kiện tin cậy:** (i) đường verdict (finder → refute trong hợp đồng → REJECT) không đổi thành phần —
`git diff v2.28.0 <cây mốc> -- feature-loop/workflows/ feature-loop/agents/` rỗng. Không vòng nào đổi đầu vào lượt chấm.
(ii) Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** phán quyết tới người ký sai. Ngưỡng (a) đếm **0/2**. Dòng
4–5 cắt được, 6/6 vòng có số.

**Dự báo năm dòng cho thay đổi của mốc này:**

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | = | không mục nào chạm đoạn từ `implemented` tới chữ ký |
| 2 | ↓ ở crm | luật sản phẩm đưa câu «có làm trái luật không» lên bước thiết kế thay vì thành Known limits ở Cổng Bằng chứng (đo crm: 5/5 ở Cổng Bằng chứng); trạng thái đợt hiện trong app thay 20/33 tin hỏi trạng thái (DP6b); cỡ hợp đồng chặn trước Cổng Phạm vi thay vì vòng chạm trần lượt chấm (S3c). Rủi ro ngược: cờ cỡ dừng hồ sơ nháp đang mở lúc nâng kit |
| 3 | ↓ | kiểm bản cài trước khi phát (KC1) chặn lớp «bản cài thiếu thư mục» đốt lượt ở kho nhận; chân engine của đường nền thôi đỏ oan ở crm (DP9) |
| 4 | = / lượt | thành phần lượt không đổi; lượt chấm hồ sơ cắt mốc thêm ~2 phút máy (khoá `kiem_ban_cai_moc`) |
| 5 | = / lượt | như trên |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .` (13/10,
đọc trên cây mốc). **N không tăng so với mốc 2.28.0 (vẫn 1) — dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.28.0 — 13/10/2026

Cửa sổ 2.27.0 → 2.28.0 nằm trong **ba ngày** (11–13/10; A2 ký 11/10 trước giờ gắn thẻ `v2.27.0` nhưng gộp sau), có
**năm vòng được ký** — tập đối chiếu bằng `scripts/rel-cua-so.sh` (AC-4 của hồ sơ mốc). Đây là **mốc ỔN ĐỊNH, chỉ
sửa lỗi** (chủ kho 12/10: ưu tiên tầng kit): sửa ba chỗ mà 2.27 hứa một điều còn vật làm khác ở kho tiêu thụ —
bước thiết kế của Feature Loop (A2 + A2s, gộp liền nhau), dải tóm tắt hồ sơ (X2s + X2s2, gộp một lần qua #325), và gói
`dieu-phoi` trước đợt `r2` của crm (DP8, của máy M5).
Kho chờ nhận: `crm` — máy Mac Studio cài thẳng từ 15/10. Mốc đi **làn V**, không dựng răng mới. Ba gói
`acceptance-gate`, `feature-loop`, `dieu-phoi` cùng lên `2.28.0`; `diagram-design` giữ `2.7.1`. Tag `v2.28.0` gắn sau khi PR mốc gộp.

**Vì sao 2.28.0, không 2.27.1:** dù chỉ sửa lỗi, mốc thêm bề mặt mới cho kho tiêu thụ — khoá máy đọc `can_cu` trên
dòng sổ bước thiết kế cùng bộ xếp `scripts/can-cu-s1.cjs` và lệnh đếm `--dem` (A2, ADR 0022), và ổ cắm tuỳ chọn
`production.nhanh` — vắng thì như 2.27 (X2s, CỘNG chủ kho phê ở Cổng Phạm vi 12/10), khoá tuỳ chọn
`dieu_phoi.lich_su` và lệnh `ghi-danh` của gói `dieu-phoi` (DP8).

**Lớp chép CI giữ 25 tệp, không thêm:** ĐỔI đúng một tệp — `scripts/ho-so-tom-tat.cjs` (X2s, X2s2). Hai mươi bốn tệp
còn lại của INIT-CI-COPY-LIST giống từng byte `v2.27.0` (đo `git diff v2.27.0` trên cây mốc — kể cả ba tệp
`dieu-phoi/scripts/` của danh sách, DP8 không chạm). Tệp đổi gọi
`git` khi kho khai `production.nhanh`; không cần mô-đun mới. Diff engine của cửa sổ còn ở: `scripts/can-cu-s1.cjs`
(mới), `scripts/gate-card.js`, `feature-loop/skills/feature-loop/SKILL.md`, `scripts/evidence-page.js`, hai lệnh
`acceptance-card`, `signoff` (khối `KNOWN-LIMITS-NOTE`), `skills/acceptance/references/lo-trinh-du-lieu.md`,
`GUIDE.md`, `CONTEXT.md`, ADR 0022, và `dieu-phoi/` (README, `dieu-phoi.mjs`, `hang.mjs`, `kiem-chuyen.mjs` mới,
`phat-lich.mjs`, `tiep-tuc.mjs`, khuôn `mau/LUAT.md`).

**Kit tự host:** CI của kit cài zsh cho job tests (`66f3501f`) — ca CC-03 chạy khối lệnh sổ dưới zsh, nay đỏ khi vắng
zsh thay vì bỏ qua (CI của #320 từng đỏ đúng một ca vì runner Ubuntu không có zsh). **CI kit: bước cài zsh có trần 5
phút** (`timeout-minutes: 5`, cài không hỏi) — 12/10 một lượt CI của #332 treo ~1 g 47′ ở bước này vì job không có trần.
Kho tiêu thụ không đổi gì.

### Bước thiết kế không dừng hỏi; câu chỉ người biết dồn về thẻ Cổng Phạm vi (hồ sơ `buoc-len-thiet-ke-khong-hoi`, hàng A2, T3)

Gốc: crm `_acceptance/ke-hoach-la-mot-ban-ghi` (22/09: bảy câu máy hỏi trong tám phút ở bước lên thiết kế) và
`_acceptance/sua-luu-tru-dieu-phoi`. Sổ bước thiết kế crm 22/09–11/10: 28/51 lựa chọn chủ kho trả lời giữa chừng có
căn cứ máy đã có, 23/51 chỉ người có; chính lời dặn bước thiết kế của kit dạy máy dừng hỏi.

- **Lời dặn bước thiết kế (ngoài đợt) không còn câu xin duyệt hay «làm ngay chứ?».** Mỗi lựa chọn xếp theo nguồn căn
  cứ: *mục tiêu + quy tắc đã khai* (trỏ một tệp có từ trước vòng, câu trích nguyên văn quyết được lựa chọn) → máy
  quyết; *chỉ một lối ra sống* → máy quyết, ghi lối khác chết vì sao; *chỉ người có* → soạn nháp theo khuyến nghị và
  đưa lên thẻ, không hỏi giữa chừng. Không trỏ được căn cứ thì là «chỉ người có»; khó-đảo luôn là câu hỏi.
- **Khoá máy đọc `can_cu`** trên dòng sổ bước thiết kế (khuôn `DEC-CAN-CU-SLOT` trong skill vòng). Bộ xếp
  `scripts/can-cu-s1.cjs` xếp từng dòng thành máy-đã-quyết · câu-hỏi · đỏ (máy tự quyết một câu chỉ-người-biết,
  con trỏ thiếu hay hỏng, câu trích không có hay sinh trong chính vòng, khó-đảo bị ghi là máy quyết). Cổng Phạm vi
  không đi tiếp tự động khi sổ còn câu hỏi hoặc dòng đỏ.
- **Thẻ Cổng Phạm vi:** khối «Câu chỉ anh trả lời được» (Hỏi-1, Hỏi-2… mỗi câu có khuyến nghị, lối khác, nhãn
  khó-đảo) đứng trước khối «Máy đã quyết ở bước thiết kế» (câu trích + tệp, hoặc lối chết). Câu trả lời mẫu vẫn
  «duyệt hay sửa». Người lật một lựa chọn ở Cổng Phạm vi → máy ghi dòng theo khuôn `DEC-LAT-GATE1` trước khi soạn lại.
- **Lệnh đếm** `node scripts/can-cu-s1.cjs --root <kho> --dem` (chữ hoặc `--json`): số máy-quyết bị lật và số câu
  hỏi chọn lối khác — đường đo của vòng. Điểm vũ trang `/goal` đầu tiên dời về lời mời Cổng Đáng.
- **Giới hạn đã khai:** máy dán nhãn «mục tiêu» bằng một câu trích có thật mà không quyết được lựa chọn — bộ kiểm tất
  định không bắt; lưới là phản biện context sạch soi mọi dòng máy đã quyết, cộng thẻ in câu trích. Ngưỡng mở ô: ≥ 1
  lần chủ kho lật một dòng máy đã quyết ở Cổng Phạm vi (đếm bằng `--dem`). Bốn ca kiểm yếu và một lỗi công cụ đo
  trong hồ sơ ở Notes hợp đồng (Ngoài-4..8).
- **Ai bị ảnh hưởng:** mọi kho chạy Feature Loop. Sổ cũ đọc như cũ: dòng bước thiết kế không có `can_cu` là «đời
  trước»; hồ sơ đã qua Cổng Phạm vi không mang cờ nào của vòng này (đo trên mọi hồ sơ của kit: 0 dòng đỏ); chỉ hồ sơ
  nháp có dòng đời trước mang một cờ vàng. Tóm tắt hồ sơ, quét bài học, sức khoẻ vòng ra cùng kết quả.
- **Khi update:** không gì — nhưng A2 chỉ dùng được ở kho khách khi đi cùng A2s (mục dưới), nên hai mục vào cùng mốc.

### Lệnh kiểm sổ bước thiết kế chạy được ở mọi kho; thẻ giữ đủ ba vế (hồ sơ `can-cu-s1-chay-moi-kho`, hàng A2s, T2, làn V)

Gốc: kit `_acceptance/buoc-len-thiet-ke-khong-hoi` — Ngoài-1/2/3 lượt chấm 1, chủ kho chọn «mở hợp đồng mới» (sổ
`d-20261011T143315Z-22`). Ở crm, lời dặn gọi bộ xếp bằng đường chỉ đúng trong kho kit: lệnh thoát 1 «Cannot find
module» — trùng mã với «sổ còn dòng đỏ»; thẻ in dòng mang `can_cu` mà bỏ «vì sao» và «sai thì tốn gì».

- **Hai lời gọi bộ xếp** (kiểm sổ một hồ sơ · đếm `--dem`) đi qua bộ giải gói như mọi lệnh khác của lời dặn; kho tự
  host kit thêm `--root .`. Đo bằng kho thử không có `scripts/` của kit, chạy nguyên văn dưới bash và zsh.
- **«Sổ còn câu hỏi hay dòng đỏ» đọc trên DÒNG TỔNG KẾT của bộ xếp** («câu hỏi N», «đỏ K»), không trên mã thoát.
  Lệnh không in dòng tổng kết = bộ xếp không chạy được — dừng có tên, thông điệp nêu gói `acceptance-gate` và lệnh
  cài; không bao giờ gọi là sổ đỏ.
- **Quét lớp trọn lời dặn Feature Loop:** không còn lời gọi `node`/`bash`/`sh` nào tới công cụ của kit bằng đường chỉ
  đúng ở kho kit (ma trận bốn hình dạng tiêm vào bản sao, 4/4 bị nêu đúng dòng).
- **Hai khối căn cứ trên thẻ in đủ ba vế** — quyết gì · vì sao · sai thì tốn gì — trước câu trích hay khuyến nghị;
  dòng thiếu giá mang «⚠ chưa khai giá nếu sai» ngay trong dòng; bản rút `--extract` mang `why` và `cost_if_wrong`.
  Hồ sơ không có dòng `can_cu`: thẻ giống từng byte trước vòng.
- **Giới hạn đã khai:** cách phiên ĐỌC dòng tổng kết là văn — máy chứng hai hình dạng đầu ra phân biệt được, không
  cưỡng chế phiên đọc đúng. Ngưỡng mở ô: ≥ 1 vòng ở kho khách dừng Cổng Phạm vi vì đọc lỗi bộ xếp thành sổ đỏ. Tám
  chỗ yếu của chính các phép kiểm ở Notes hợp đồng (Ngoài-1..8).
- **Ai bị ảnh hưởng:** mọi kho chạy Feature Loop — mục này làm A2 chạy được ngoài kho kit. **Khi update:** không gì;
  đọc được ngay ở vòng crm đầu tiên sau khi nhận mốc (lệnh kiểm sổ in dòng tổng kết).

### Dải tóm tắt hồ sơ nói đúng trên dữ liệu thật; ô production đọc nhánh kho khai (hồ sơ `dai-tom-tat-doc-dung`, hàng X2s, T2)

Gốc: crm `_acceptance/trang-lo-trinh-trong-crm` — LT1 lên production 10/10 mà dải ghi «0 giới hạn» trong khi hợp đồng
có 13. Đo 12/10 trên bản sao crm: 81/81 ô production «chưa ghi quan sát production» kể cả LT1; 11/81 ô vì sao cụt ở
«:»; 31/81 dài hơn 400 ký tự. Khảo sát sáu kho: cả ba lỗi có ở mọi kho.

- **Khoá tuỳ chọn mới `production.nhanh`** trong `_acceptance/config.yaml`:

  ```yaml
  production:
    nhanh: onehub
  ```

  Khai thì ô production đọc git: mã đã chấm của hồ sơ có nằm trên `origin/<nhánh>` (vắng thì nhánh cục bộ cùng tên)
  không → «đã triển khai — gộp vào <nhánh> <ngày>; chưa ai ghi đã thấy chạy ở production» (ngày của commit đưa mã
  tới nhánh, không phải ngày của mã) · «chưa gộp vào <nhánh> (nhánh production kho khai)» · «chưa đọc được triển khai
  ở đây — <lý do>» (không thấy nhánh · mã đã chấm không có trong kho · gốc không phải kho git). Dòng quan sát người
  ghi (`/acceptance-gate:observed`) luôn thắng — «đã thấy chạy» vẫn chỉ người ghi (ADR 0020). **Vắng khoá: ô giữ đúng
  câu cũ «chưa ghi quan sát production»**, máy không suy «đã triển khai».
- **Ô «chưa làm gì»** đúng dạng «N mục để ngoài phạm vi · M giới hạn đã biết»: đọc giới hạn ở cả mục Known limits
  của báo cáo lẫn khối giới hạn trong Notes của hợp đồng; hai nơi cùng có thì lấy nơi nhiều mục hơn, không cộng.
  Notes nhắc giới hạn ở chỗ không đọc được thì không in «0» mà nói «chưa đọc được — Notes nhắc giới hạn sai khuôn».
- **Ô «vì sao»** không còn cụt ở câu dẫn «…:» (kéo theo các mục danh sách hay hàng bảng, nối « · ») và tối đa 400
  ký tự, cắt ở ranh câu kèm «…».
- **Bên viết và bên đọc rút từ một khối:** lối «ghi Known limits» của lệnh ký thêm gạch theo khuôn `KNOWN-LIMITS-NOTE`.
- Khuôn khối dữ liệu lộ trình (khoá, kiểu, `phien_ban` 2) và bộ đọc `docDuLieu` không đổi.
- **Giới hạn đã khai** (chọn ở Cổng Bằng chứng): gộp kiểu squash mà nhánh cũ còn → ô có thể ghi «chưa gộp» dù việc
  đã vào nhánh (Ngoài-5, Ngoài-10); khai nhánh viết khác thường (chú thích xen giữa, giá trị rỗng) → ô có thể lặng lẽ
  về câu cũ hoặc báo không thấy nhánh (Ngoài-4); hướng dẫn cấu hình chung chưa nhắc khoá — chỉ tài liệu khối dữ liệu
  có (Ngoài-7); mục Out of scope viết bằng bảng hay dấu sao bị đếm lệch (Ngoài-1, 2; chưa hồ sơ thật nào).
- **Ai bị ảnh hưởng:** kho có lộ trình hay trang hồ sơ. Ô vì sao và chưa làm đổi chữ ở mọi kho; ô production chỉ đổi
  ở kho khai khoá. Hồ sơ đã ký `trang-ho-so-mot-viec` có một giá trị viết sẵn đổi chữ («mục ngoài hợp đồng» → «mục để
  ngoài phạm vi»).
- **Khi update:** kho muốn ô production khai khoá, rồi vẽ lại `LO-TRINH.html` ở cây có đủ lịch sử và đã `git fetch`
  nhánh khai — vẽ ở bản sao nông thì ô nói «chưa đọc được triển khai ở đây — mã đã chấm không có trong kho». Phép so
  `--check` của trang lộ trình bỏ qua dải tóm tắt (từ 2.27), nên chữ dải khác giữa máy và CI không làm bước bản đồ đỏ.

### Ô «chưa làm gì» đếm đúng mọi hình dạng khối giới hạn; trang hồ sơ hiện trọn «Vì sao làm» (hồ sơ `dai-tom-tat-dem-dung-vi-sao-tron`, hàng X2s2, T2, làn V)

Gốc: kit `_acceptance/dai-tom-tat-doc-dung` — Ngoài-8 và Ngoài-9, chủ kho chọn «mở hợp đồng mới» (sổ
`d-20261012T033640Z-15`). Đo 12/10 trên sáu kho: ô in sai số giới hạn ở 86/661 hồ sơ theo bốn cơ chế; 301 hồ sơ có
«Vì sao» dài hơn 400 ký tự mà trang đầy đủ cũng cắt.

- **Một bộ đọc khối giới hạn** cho Notes và báo cáo: đầu đoạn bọc nhiều dòng đọc trọn, đoạn dẫn không tính là một mục,
  danh sách đánh số, gạch con thuộc mục cha, gạch tự mở «known-limits» đếm một lần, dừng ở khối ghim lại, «None.» /
  «Không có» ra 0.
- **Khối không đọc được thì không in số** (tiêu đề con, hai danh sách, hai đoạn không danh sách): «giới hạn đã biết:
  chưa đọc được — khối giới hạn ở <hợp đồng | báo cáo | hợp đồng và báo cáo> không theo khuôn» — kể cả khi nguồn kia
  đọc được.
- **Trang hồ sơ đầy đủ in trọn mục «Vì sao làm»** (câu dẫn kèm mọi mục, hàng bảng); trần 400 chỉ áp cho dải và khối.
- **Đo trên sáu kho:** 91 hồ sơ đổi ô — đúng danh sách viết sẵn, mọi hồ sơ khác giống từng ký tự; 15/15 hồ sơ khối
  nhiều nhóm nói «chưa đọc được». Giá đã biết: crm `bo-dung-khong-ket` và radar `doc-mang-v0` hôm nay đếm đúng nhờ may,
  sau vòng nói «chưa đọc được».
- Không CỘNG: không khoá mới, khuôn khối không đổi.
- **Giới hạn đã khai:** mục giới hạn chỉ là một bảng → «1 giới hạn đã biết» (Ngoài-7); một câu tài liệu về dạng
  «Vì sao: Gốc: …» chưa khớp mã ở ca hiếm (Trong-1) — cả hai 0 hồ sơ thật; tám chỗ yếu của phép đo ở Notes hợp đồng.
- **Ai bị ảnh hưởng:** kho có lộ trình hay trang hồ sơ — hồ sơ có khối giới hạn sai khuôn đổi từ một con số (có thể
  sai) sang «chưa đọc được». **Khi update:** sửa khối giới hạn của hồ sơ cho đọc được là việc của kho. Ngưỡng nghiệm
  thu đọc bằng một lệnh, chạy từ bản kit ở thẻ `v2.28.0`: `node tests/scripts/dai-tom-tat-sau-kho.mjs --hien-tai
  crm=<gốc kho crm>` — bốn số đều 0 là sống.

### Đợt Điều phối – Thợ ở kho tiêu thụ không bị chặn vì danh mục chuyển gói, ghi danh worktree hay việc nền giữ khoá (hồ sơ `dieu-phoi-on-dinh-r2`, hàng DP8, T2, làn V)

Gốc: crm `_acceptance/chuyen-goi-dieu-phoi/` (lượt chấm 1, 12/10, nhánh `chore/chuyen-goi-dieu-phoi` @ `48703713`) và
issue kit #301, phụ lục 12/10 điểm 1, 2, 6, 8 — ba lỗ chặn đợt `r2` của crm (mở ~16/10), cả ba là chỗ gói 2.27.0 hứa
một điều mà vật làm khác trên kho tiêu thụ thật.

- **`xem --kiem-chuyen` tách dòng PHẢI SỬA khỏi dòng LỊCH SỬ** (bảy lớp: khai bởi kho · hồ sơ · eval chết · eval ngoài
  làn máy · executor chết · tài liệu · lộ trình). Dòng phải sửa in như cũ; thêm một dòng tổng «lich-su <n> dòng —
  <lớp> <k> · …»; `--chi-tiet` in từng dòng lịch sử; thoát 1 chỉ khi còn dòng phải sửa. Bắt thêm import tương đối vào
  lõi cũ (`../dieu-phoi/…`): ở crm trước khi gỡ có bốn dòng như thế mà 2.27.0 bỏ sót.
- **Khoá tuỳ chọn `dieu_phoi.lich_su`** trong `_acceptance/config.yaml` — danh sách glob, hoặc `<evals.yaml>#<id>` miễn
  đúng một khối eval (dạng khối hay một dòng). Đo trên crm thật ở đỉnh nhánh chuyển: khai hai mục thì
  `kiem-chuyen: sach`, thoát 0. Kho không khai: hành vi như trước.
- **Lệnh mới `ghi-danh <dãy>`:** phiên thợ chạy từ worktree của chip trước S1 tự ghi worktree vào dãy (gói đợt crm `r2`
  có chỗ giữ `/CHUA-CO-WORKTREE/P<n>`). Bốn hàng từ chối có lời riêng (dãy không có · worktree đã thuộc dãy khác · gốc
  kho chính · không có đợt); nhận đè worktree chết theo đúng chẩn đoán của `tiep-tuc`; ghi đồng thời an toàn nhờ khoá
  `hang-viec.json`. Chẩn đoán và `tiep-tuc` mời mở chip kèm lệnh `ghi-danh` cho dãy chưa ghi danh, thay vì báo
  «worktree mất».
- **Việc nền ngoài dãy** (vd. kiểm chéo) giữ nhịp khoá bằng `chamNhip` hay `giu-nhip.mjs` thì bộ phát lịch thôi báo
  nhầm `khoa-khong-nhip`; luật của dãy không đổi.
- **Giới hạn đã khai:** bộ đọc YAML theo dòng của `kiem-chuyen` còn lọt eval viết flow mapping và danh sách thụt ngang
  khoá cha — báo «sạch» giả (Ngoài-1, 7; hướng đổi khuôn ở hạt giống); chiều đỏ của dạng khai một dòng chỉ có trên kho
  thử (Ngoài-2, 4, 6); ma trận bất biến của `ghi-danh` thiếu hàng `nhan-giang-lai` (Ngoài-14, 15); dòng tổng chỉ được
  kiểm n, tổng k và thứ tự lớp (Ngoài-16); bộ tự kiểm số khối ca bỏ sót `tests/dieu-phoi/loi/` (trong hợp đồng, mức
  thấp). Ba mục ghi hạt giống `docs/plans/2026-10-12-hat-giong-dieu-phoi-sau-on-dinh-r2.md`: `--chi-tiet` cụt 64 KB
  qua ống dẫn, Ngoài-10, khoá chưa che `pha`/`nhat-ky`.
- **Ai bị ảnh hưởng:** chỉ kho cài `dieu-phoi`; kho không có đợt không đổi. **Khi update:** crm khai
  `dieu_phoi.lich_su` khi nâng gói; thợ của đợt `r2` chạy `ghi-danh P<n>` trước S1 (lời mời chip mang sẵn lệnh).
- Phép đo AC-4 đọc `$HOME/dev/crm-onehub` ở hai sha ghim — máy không có bản sao ấy thì hồ sơ này cũng cũ hoá vì môi
  trường («không đọc được ở đây»), như hai hồ sơ ở trên.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI: chép lại MỘT tệp** — `scripts/ho-so-tom-tat.cjs`, từ thẻ `v2.28.0`. Không tệp mới; 24 tệp còn lại
  không đổi byte so với `v2.27.0`.
- **Máy dev: cài `acceptance-gate` và `feature-loop` theo ĐÚNG THẺ ở MỌI phạm vi**, rồi kiểm bộ đệm bằng khối dưới.
- **Kho có lộ trình:** vẽ lại `LO-TRINH.html` một lần trong PR nâng kit (`node scripts/product-map.mjs --root .`) —
  ô vì sao và chưa làm đổi chữ.
- **Kho muốn ô production nói «đã triển khai»:** khai `production.nhanh` (mục X2s); không khai thì như 2.27.
- **Kho chạy đợt Điều phối – Thợ:** nâng gói `dieu-phoi` lên 2.28.0 cùng hai gói kia; khai `dieu_phoi.lich_su`
  cho phần lịch sử của kho (mục DP8) thì `xem --kiem-chuyen` in được `kiem-chuyen: sach`.
- **Kho có bản chép `docDuLieu`:** hàm không đổi byte từ 2.27.0 — chép lại chỉ khi bản chép cũ hơn 2.27.0, và chép
  từ thẻ.

**Cài theo đúng thẻ, không theo `main` — đo 12/10:** trên máy M5, bản cài báo «2.27.0» thật ra là mã `main` `294b29d`
(gộp sau thẻ), không phải thẻ `v2.27.0`. Bộ đệm gói khoá theo SỐ, nên mã `main` cùng số với thẻ làm lệnh cập nhật báo
«already at latest» mà không thay gì. Đường cài là bốn bước của mục A1 trong 2.27.0 (cập nhật marketplace → gỡ → cài
lại ở từng bản ghi → kiểm), với bước kiểm nâng từ «có `agents/`» lên «trọn thư mục cài giống thẻ». Chạy từ một bản
clone kit đã `git fetch --tags`; mỗi dòng in ra phải là `… 2.28.0 khớp v2.28.0`, dòng `LỆCH` là bản ghi chưa xong
(tệp chỉ có ở bộ đệm — rác `.DS_Store`, tệp chưa theo dõi lúc đóng gói — không tính):

```bash
TAG=v2.28.0; T=$(mktemp -d); git archive $TAG | tar -x -C "$T"
claude plugin list --json | node -e '
const fs=require("fs"),cp=require("child_process"),[T,TAG]=process.argv.slice(1);
const d=JSON.parse(fs.readFileSync(0,"utf8"));
const goc={"acceptance-gate@acceptance-gate-kit":"","feature-loop@acceptance-gate-kit":"/feature-loop"};
for(const p of (Array.isArray(d)?d:d.plugins)){if(!(p.id in goc))continue;
 const r=cp.spawnSync("diff",["-rq",T+goc[p.id],p.installPath],{encoding:"utf8"});
 const lech=r.stdout.split("\n").filter(l=>l&&!l.startsWith("Only in "+p.installPath));
 console.log(p.id.split("@")[0],p.scope,p.projectPath||"-",p.version,lech.length?"LỆCH "+TAG+": "+lech.length+" tệp":"khớp "+TAG);}' "$T" "$TAG"
```

(Khối đã thử 12/10 dưới zsh với `TAG=v2.26.0` trên máy cài 2.26.0: sáu bản ghi «khớp»; cùng máy với `TAG=v2.25.0`:
«LỆCH … 39 tệp» và «… 2 tệp» — phân biệt được thẻ đúng với thẻ sai.) Sau đó mở phiên MỚI; dấu hiệu A1 sống của
2.27.0 vẫn áp (lượt chấm đầu không thêm dòng `"kind":"loai-tac-tu-vang"`).

**Ba hồ sơ có thể đỏ khi ghim lại vì MÔI TRƯỜNG, không vì vật của mốc** — ai chạy chiến dịch ghim lại đừng đọc thành lỗi
của 2.28:

- `evals-sat-le-doc-du` (R1): E4 là phép vi phân bảy kho, đọc bản sao các kho tiêu thụ ở `$HOME/dev/<kho>` (crm,
  oneflow, artifact-platform, radar, media-library, map). Máy không có `~/dev/crm` (hay một kho nào trong số đó) thì
  E4 thoát 2 «không đọc được ở đây: <kho>» — nhãn *không đọc được ở đây*, không phải sai hợp đồng.
- `tac-tu-cham-chi-cham-khong` (A1): `rang.sh` đỏ trên node 24.21 ở bước kiểm cú pháp mutant bằng `node --check` —
  của bộ đo trên phiên bản node đó, không phải của tác tử chấm (máy MacBook Pro chạy node 24.15 thì xanh).
- `dieu-phoi-on-dinh-r2` (DP8): AC-4 đọc bản sao crm ở `$HOME/dev/crm-onehub` tại hai sha ghim — máy không có bản sao
  ấy (hay có ở đường khác) thì «không đọc được ở đây».

**crm, theo thứ tự** (crm đang ở 2.26.0 và nhận thẳng 2.28 — mọi ghi chú nhận của 2.27.0 vẫn áp, trừ chỗ dưới đây thay):

1. **Khi nào, ở đâu:** máy Mac Studio — máy duy nhất cài kit vào crm — cài thẳng 2.28.0 từ 15/10 (DP8 đã vào 2.28.0, nên
   không có bản vá 2.28.1 chờ), ở quãng lặng: không lượt S4 nào
   đang chạy. Không đổi engine dưới chân một vòng đang chạy.
2. **Cài theo thẻ:** gỡ rồi cài lại `acceptance-gate` và `feature-loop` ở mọi bản ghi (phạm vi `user`, gốc crm, từng
   cây phụ có phiên); kiểm bằng khối trên — mọi dòng «khớp v2.28.0», `feature-loop` có `agents/`. Không cài từ `main`
   giữa hai thẻ.
3. **Lớp chép CI từ thẻ** (`git archive v2.28.0`): năm tệp của 2.27.0 (`scripts/pre-merge-check.sh`,
   `lib/evidence-core.cjs`, `scripts/product-map.mjs`, `scripts/lo-trinh.mjs`, `scripts/ho-so-tom-tat.cjs`) — tệp
   cuối lấy bản 2.28.0; cộng bảy tệp `tin_hieu` nếu crm khai cửa tín hiệu. Đổi `.github/scripts/phan-loai.mjs` sang
   `--hang-pr` theo mục C1 của 2.27.0.
4. **Khai `production:` + `nhanh: onehub`** trong `_acceptance/config.yaml`, `git fetch origin onehub`, rồi vẽ lại
   `LO-TRINH.html` ở cây có đủ lịch sử. Kiểm: hàng LT1 có ô production «đã triển khai — gộp vào onehub <ngày>;
   chưa ai ghi đã thấy chạy ở production» (đo AC-9 của X2s trên bản sao crm `27d47de04`: ngày 2026-10-10); ô nói
   «chưa đọc được triển khai ở đây — …» là cây thiếu lịch sử hay chưa `git fetch` nhánh.
5. **Bản chép `docDuLieu` lấy từ ĐÚNG thẻ** — `git show v2.28.0:scripts/lo-trinh.mjs` — không từ `main` giữa hai thẻ;
   ghi thẻ nguồn vào chú thích đầu bản chép. Sau đó gộp LT1b (#371) rồi LT2 (#374) theo lộ trình.
6. **Đo trước → sau** (tiền lệ `docs/findings/2026-09-23-nang-sau-kho-len-2-18-1.md`): trên cùng một cây, chạy lưới
   trước-merge và thẻ của các hồ sơ đang mở dưới bản đang cài rồi 2.28.0 — phán quyết từng hồ sơ phải bằng nhau, TRỪ
   chỗ mốc hứa đổi: chữ ô vì sao và chưa làm của dải, ô production (chỉ sau khi khai khoá), hai khối căn cứ trên thẻ
   Cổng Phạm vi của hồ sơ nháp có dòng sổ mang `can_cu`, và mọi thứ 2.27.0 đã hứa đổi. Khác ở chỗ nào khác là tín hiệu.
7. **Đọc ngưỡng ở vòng crm đầu tiên sau khi nhận:** lệnh kiểm sổ bước thiết kế in dòng tổng kết (A2s); Cổng Phạm vi chỉ
   dừng khi «câu hỏi N > 0» hoặc «đỏ K > 0»; `can-cu-s1.cjs --root . --dem` đếm máy-quyết bị lật (A2); bốn số của
   `dai-tom-tat-sau-kho.mjs --hien-tai crm=.` đều 0 (X2s2).
8. **Chuyển sang gói `dieu-phoi`** (đợt thử thứ nhất) theo bước 3 của mục crm trong 2.27.0, trên gói 2.28.0. Gói 2.28.0
   có DP8: khai `dieu_phoi.lich_su` cho phần lịch sử của crm thì `kiem-chuyen: sach` in được ở crm — thay câu «sẽ KHÔNG
   in ở crm» của bước 3.3 trong 2.27.0. Thợ của đợt `r2` chạy `ghi-danh P<n>` trước S1 (lời mời chip mang sẵn lệnh).

**Giới hạn đã khai** (owner định tuyến ở Cổng Bằng chứng của từng vòng — đủ ở năm hợp đồng):
`dieu-phoi-on-dinh-r2` 19 · `dai-tom-tat-dem-dung-vi-sao-tron` 10 · `dai-tom-tat-doc-dung` 9 · `can-cu-s1-chay-moi-kho` 8 ·
`buoc-len-thiet-ke-khong-hoi` 5. `docs/research/known-limits-ledger.tsv` có hàng cho DP8 và hai vòng dải tóm tắt (19 · 10 · 9);
A2 và A2s ghi giới hạn ở Notes của hợp đồng, sổ chưa có hàng. Hạt giống mới: `2026-10-11-hat-giong-can-cu-s1-o-kho-khach`
(đã thành A2s) · `2026-10-12-hat-giong-dai-tom-tat-sau-x2s` (mục 1–2 thành X2s2; mục 3 — trường mới cho khối dữ liệu
— để LT1b) · `2026-10-12-hat-giong-dau-doan-gioi-han-khong-hai-cham`.

**Năm dòng số của luật (c)** — năm vòng (giờ VN; nguồn: giờ commit `contract.md`, `usage-report.md`,
`decisions.jsonl`, `run-log.jsonl` của hồ sơ; dòng 1 tính từ commit đặt `implemented` tới commit chữ ký Cổng Bằng
chứng; ba khối token theo khuôn 2.25: chứng-minh-vật = machine+ui+judge+baseline · tìm-lỗi = review+refute · tổng
hợp = triage+capture+synthesize; Cổng Đáng không tính, theo khuôn 2.26):

| Hồ sơ | 1 · làm-xong→quyết-được · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `buoc-len-thiet-ke-khong-hoi` (A2, T3) | 1 g 39 · 2 | 2 / 0 (4); Gate 1.5 không ghi trong hồ sơ | 0 | 84 993 · 58,3 / 12,6 / 29,1 | 29 · 28 = 57 |
| `can-cu-s1-chay-moi-kho` (A2s) | 18 g 46 · 2 (lượt 1 chạy 15 g 52 sau `implemented` — chờ nhánh A2 qua đêm) | 1 / 0 (3) | 0 | 74 481 · 47,6 / 18,0 / 34,4 | 32 · 32 = 64 |
| `dai-tom-tat-doc-dung` (X2s) | 1 g 19 · 2 | 2 / 0 (3) — Cổng Phạm vi ký lại vì CỘNG sau làn V | 0 (+1 ca biên: lượt 1 đỏ ở ba lệnh suite — bản đồ chưa vẽ lại và RT13 bắt chuỗi trạng thái đã ký trong tệp ca của chính vòng; mọi eval máy xanh) | 107 300 · 69,0 / 10,1 / 20,9 | 34 · 32 = 66 |
| `dai-tom-tat-dem-dung-vi-sao-tron` (X2s2) | 8 g 03 · 3 (lượt 1 chạy 3 g 58 sau `implemented`; hồ sơ không ghi vì sao chờ) | 1 / 1 (3); số chạm không ghi | 0 | 239 371 · 59,7 / 13,1 / 27,1 | 38 · 38 · 37 = 112 |
| `dieu-phoi-on-dinh-r2` (DP8, máy M5) | 2 g 42 · 2 (trả lại ở Cổng Bằng chứng sau lượt 1) | 1 / 1 (3) — lượt ký thứ hai ngoài thiết kế | 0 | 170 917 · 25,7 / 21,5 / 52,8 | 49 · 47 = 96 |

Cộng năm vòng: **11 lượt chấm** (0 vòng một lượt; trung vị làm-xong→quyết-được 2 g 42) · **677 062 out-token** trên
11/11 lượt có `usage-report.md` (chứng-minh-vật 51,1 % · tìm-lỗi 15,2 % · tổng hợp 33,7 %) · **≈ 396 phút máy**
(23 748 s) · **9 lượt gọi người** (7 trong thiết kế, 2 ngoài), **0 vòng vượt trần** · hạ tầng đốt **0 lượt chấm**
(+1 ca biên). Phiên chính không đo token. Số chạm: lời ký là một câu gộp ở mọi vòng có ghi; hai lượt gọi ngoài thiết
kế (X2s2, DP8) không ghi số chạm.

**Đọc số:**

- **Hai vòng dài vì chờ nhánh trên, không vì chấm.** A2s chờ 15 g 52 (qua đêm, tới khi ngọn A2 gộp vào nhánh chồng —
  ca KK-8 đỏ tới khi có A2); X2s2 chờ 3 g 58 trước lượt 1 và chấm trên nhánh chồng theo quyết «cắt mốc sớm». Phút
  máy của hai vòng ấy (64, 112) theo số lượt, không theo giờ chờ. Hai trong năm vòng xếp chồng trên vòng chưa gộp.
- **Một lớp lỗi đốt các lượt REJECT của hai vòng dải tóm tắt:** cả ba lượt REJECT (X2s lượt 1, X2s2 lượt 1–2) đều chạm
  tài liệu khối dữ liệu lệch mã — E10 UNCERTAIN hay FAIL, hoặc lỗi trong hợp đồng cùng lớp. Lượt gọi ngoài thiết kế
  duy nhất của cửa sổ là X2s2: dừng-vá sau hai lượt sửa cùng lớp ấy, chủ kho chọn «chấm thêm một lượt».
- **Tìm-lỗi 15,2 % token** (2.27: 17,1 %), chứng-minh-vật 51,1 % (2.27: 53,0 %). DP8 dồn 52,8 % token vào khối tổng
  hợp (bốn vòng kia 27,2 %).
- **A1 vẫn chưa đọc được ở máy MacBook Pro:** 9/9 lượt của bốn vòng chạy ở đó có dòng `loai-tac-tu-vang`; hai lượt DP8
  (máy M5) không có dòng nào. Đọc `claude plugin list` 12/10 trên máy MacBook Pro:
  `feature-loop` ở phạm vi `user`, kho kit và crm đều còn 2.26.0 (không có `agents/`) — nên dòng ấy chưa phải *sai
  hợp đồng* của A1; chỗ cắt mà 2.27.0 đặt ra vẫn chưa có lượt nào để đọc.

**Điều kiện tin cậy:** (i) đường verdict (finder → refute trong hợp đồng → REJECT) không đổi thành phần —
`git diff v2.27.0 <cây mốc> -- feature-loop/workflows/ feature-loop/agents/` rỗng. Không vòng nào đổi đầu vào lượt
chấm: A2/A2s đổi bước thiết kế và thẻ Cổng Phạm vi, X2s/X2s2 đổi dải tóm tắt, DP8 đổi gói `dieu-phoi`.
(ii) Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** phán quyết tới người ký sai. Một ca biên phải đọc: A2s lượt
1 ra PASS trong khi bộ tìm lỗi nêu một phát hiện TRONG hợp đồng đúng lớp phép-đo-tự-dối (ca KK-6 lấy số mong đợi từ
chính bộ xếp mà thẻ gọi — hai vế cùng giảm thì ca vẫn xanh); vòng tự sửa và chấm lại trước khi mời ký. Ngưỡng (a) đếm
**0/2**. Dòng 4–5 cắt được, 5/5 vòng có số.

**Dự báo năm dòng cho thay đổi của mốc này:**

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | = | không mục nào chạm đoạn từ `implemented` tới chữ ký; dải tóm tắt là mặt đọc tiến độ, không phải mặt ký |
| 2 | ↓ ở crm | lựa chọn có căn cứ thôi thành câu hỏi giữa bước thiết kế (đo crm 28/51) — câu chỉ-người-biết dồn về thẻ Cổng Phạm vi đã có; A2s giữ cho Cổng Phạm vi ở crm khỏi dừng oan vì «Cannot find module» đọc thành sổ đỏ. Rủi ro ngược: máy tự quyết sai rồi bị lật ở Cổng Phạm vi — đếm bằng `--dem` |
| 3 | = | không mục nào chạm lượt chấm; CI kit có zsh (trần 5 phút) là việc của kit tự host. Ở crm, đợt `r2` không đứng vì danh mục chuyển gói hay worktree chưa ghi danh (DP8) — đó là giờ đợt, không phải lượt chấm |
| 4 | = / lượt | thành phần lượt không đổi |
| 5 | = / lượt | như trên |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .` (13/10,
đọc trên cây mốc). **N không tăng so với mốc 2.27.0 (vẫn 1) — dòng vô hiệu ở mốc này**,
cấm đọc thành «0 sự cố».

## 2.27.0 — 12/10/2026

Cửa sổ 2.26.0 → 2.27.0 nằm trong **bốn ngày** (09–12/10), có **mười chín vòng được ký** và **một vòng máy thông**
(`tac-tu-cham-chi-cham-khong`, làn V, cửa veto mở) — tập suy từ kho bằng `scripts/rel-cua-so.sh` (AC-4 của hồ sơ
mốc). Mốc này **«đóng gói xong» Điều phối – Thợ**: gộp một lần hai mốc lộ trình 18/10 (DP1, A1, R1) và 25/10 (DP2,
DP3, DP4, DP7, lõi DP6, A3), cộng các hàng đã gộp sớm của mốc 01/11 (G2, G3, X2, S3, L3), C1 và S3b. Kho chờ nhận: `crm` (đợt thử
thứ nhất ~26/10 — chuyển sang gói `dieu-phoi`) và `OneFlow` (đợt thử thứ hai ~27/10 — đo «chạy được mà không sửa
lõi»). Mốc đi **làn V**, không dựng răng mới. Ba gói `acceptance-gate`, `feature-loop`, `dieu-phoi` cùng lên
`2.27.0`; `diagram-design` giữ `2.7.1`. Tag `v2.27.0` gắn sau khi PR mốc gộp.

**Vì sao 2.27.0, không 2.26.1:** một gói mới có số riêng (`dieu-phoi`), ba loại tác tử chấm mới của `feature-loop`,
một skill mới (`gom-tin-hieu`), hai khoá cấu hình mới (`feature_loop.model_carry_cmd`,
`feature_loop.ngoai_n_tu_dinh_tuyen`), một cờ mới của cổng (`--hang-pr`) và khối dữ liệu lộ trình bản 2 — năng lực
mới cho kho tiêu thụ.

**`dieu-phoi` lần đầu có số đúng.** Gói vào `main` ở #295 (10/10) với `plugin.json` ghi `2.26.0`, mà thẻ `v2.26.0`
(`200ce7bb`) không chứa thư mục gói. Bộ đệm gói khoá theo SỐ phiên bản, nên kho đã cài `dieu-phoi` từ `main` giữa
hai mốc thấy «already at latest» với mọi bản cùng số. `2.27.0` là số đầu tiên mà thẻ chứa gói. P200 đòi `dieu-phoi`
cùng số với `acceptance-gate` (từ #295).

**Lớp chép CI 17 → 25 tệp:** ĐỔI `scripts/pre-merge-check.sh` (#323), `lib/evidence-core.cjs` (#292, #299),
`scripts/product-map.mjs` (#307, #319), `scripts/lo-trinh.mjs` (#298, #307, #319); MỚI `scripts/ho-so-tom-tat.cjs` (#307,
cần khi kho khai `lo_trinh.tep`) và bảy tệp chỉ cần khi kho khai `tin_hieu` (#319): `scripts/tin-hieu-khoa.cjs`,
`scripts/tin-hieu.mjs`, `scripts/cat-luot.mjs`, `dieu-phoi/scripts/hinh-dang.mjs`, `dieu-phoi/scripts/cau-hinh.mjs`,
`dieu-phoi/scripts/dot.mjs`, `skills/acceptance/references/tin-hieu-template.md`. Mười ba tệp còn lại không đổi byte.
Diff engine của cửa sổ còn ở: `dieu-phoi/` (mới), `feature-loop/agents/` (mới), `feature-loop/workflows/acceptance-verify.js`,
`feature-loop/scripts/` (làn ghim lại, `trong-dot.mjs`, `dem-dung-lai-model.mjs`, `carry-plan.mjs`, `s4-args.mjs`,
`thuoc-vat.mjs`, `duong-nen.mjs`), `feature-loop/skills/feature-loop/SKILL.md`, `scripts/dinh-tuyen-may.cjs` (mới),
`scripts/gate-card.js`, `scripts/evidence-page.js`, `scripts/start-scan.mjs`, `scripts/plugin-declare.mjs`,
`skills/cat-luot/`, `skills/gom-tin-hieu/` (mới), bảy tài liệu tham chiếu của `skills/acceptance/`, bốn lệnh
`acceptance-card`, `acceptance-init`, `signoff`, `start`.

### Gói `dieu-phoi`: Điều phối – Thợ cài theo kho; mở, tiếp tục, đổi tài khoản bằng một lệnh (bảy hồ sơ, hàng DP1–DP4, lõi DP6, DP7; T2)

Gốc: crm `_acceptance/dieu-phoi-hai-tang` — lõi đợt (bộ phát lịch, CLI, bốn hook; 14 tệp mã, 84 ca) sống trong crm,
mở đợt là sáu bước tay, OneFlow muốn dùng phải chép mã. Ô dù `dieu-phoi-tho-trong-kit` (Cổng Đáng build 09/10).

- **Gói thứ tư của marketplace** (`dieu-phoi-dong-goi-loi`, #295): cài theo kho (`--scope project`) bằng lệnh ở mục
  «Cài cho một kho» của `dieu-phoi/README.md`. Năm khối hook gắn qua `hooks/hooks.json` của gói — kho không sửa `.claude/settings.json`. Kho
  không có đợt: mọi hook thoát 0, không in, không tạo tệp. `acceptance-init` KHÔNG tự bật gói (thẻ
  `bat-theo-lua-chon`). Đợt do bản crm mở chạy tiếp được bằng gói.
- **Mở · xem · đóng đợt một lệnh** (`dieu-phoi-mo-dot-mot-lenh`, #298): `/dieu-phoi:mo-dot`, `/dieu-phoi:xem`,
  `/dieu-phoi:dong-dot` thay sáu bước tay. Đợt có vòng đời (nháp · đang chạy · tạm dừng · đang đóng), đổi được kế
  hoạch giữa chừng, lấy hàng từ lộ trình hay bản phạm vi; khoá S4 cấp máy (hai kho trên một máy không chấm chồng);
  `/acceptance-gate:start` biết đợt; lệnh đếm đợt.
- **Tiếp tục một lệnh** (`dieu-phoi-tiep-tuc-mot-lenh`, #303): `/dieu-phoi:tiep-tuc` sau khi app khởi động lại, hết
  ngữ cảnh hay Monitor hết hạn — nhịp sống của phiên, kế hoạch từng dãy (chip chỉ cho dãy không còn phiên sống),
  nhận vai giám sát, chạy lại bộ phát lịch nếu chết. Chạy lại nhiều lần không sinh bộ phát lịch thứ hai.
- **Đổi tài khoản không mất việc** (`dieu-phoi-doi-tai-khoan`, #312): ngưỡng ở khoá `han_muc` của
  `dieu-phoi.config.json` (không khai → không xét hạn mức); mức dùng vào `han-muc.json` từ mod của gói, `get_usage`
  và dòng trạng thái. Chạm ngưỡng bàn giao: ngừng cấp lượt, thợ commit WIP, `ban-giao.json` dựng từ git. Lệnh thứ
  năm `/dieu-phoi:ban-giao`; tài khoản kia tiếp tục bằng `/dieu-phoi:tiep-tuc`. Lưới cuối: hook `StopFailure` commit
  WIP khi thợ chết vì hạn mức. Răng lớp mod: mod chỉ nghe sự kiện đã khai, không mod nào trả «cho phép» thay người.
- **Chặn S4 đúng lệnh; giám sát thức khi thợ chờ người** (`dieu-phoi-lop-mod`, phần lõi của DP6, #315): hook chặn S4
  đọc cấu trúc lời gọi — nhận lệnh bọc mang cờ (`timeout`, `env -u/-C/-P/-S`, `nice -n`, `time -p`, `nohup`,
  `command`, `exec -a`, `caffeinate`), bỏ qua `node --check`/`-c` và `--help`. Lời chặn nêu sẵn lệnh xin lượt. Hộp
  xin quyền ở phiên thợ luôn thành việc chờ người; sự kiện `cho-nguoi` mang `can_phan`, nên giám sát thức trong
  một nhịp. Phần mod chỉ vẽ (trạng thái đợt trong app) tách sang DP6b, mốc 01/11.
- **Phiên thợ biết mình trong đợt** (`dieu-phoi-feature-loop-trong-dot`, #306): S0 của `/feature-loop` chạy
  `feature-loop/scripts/trong-dot.mjs` (chỉ đọc). Chờ lượt S4 không thành câu hỏi hay vòng thử lại; xong hàng thì tự
  mở hàng kế đã quyết build; quyền tự merge theo thẻ khởi tạo. Kho không có đợt: lệnh không in gì, vòng y như cũ.
- **Năm lỗi chặn đợt thử** (`dieu-phoi-sua-truoc-dot-thu`, #317): chẩn đoán không mời mở chip lần hai cho cùng dãy
  (D4); lời ghi danh không trỏ hàng đã gộp hay dãy nghỉ (D1); đợt mở từ gói chỉ giao hàng đã quyết build (B1); lịch
  30′ của `mo-dot` đọc hạn mức (E2); thẻ khởi tạo thôi hỏi khẩu vị hạn mức (E1). Cùng PR sửa ca DP7-06 neo
  merge-base sống — ca làm `main` đỏ sau #315.
- **Ai bị ảnh hưởng:** chỉ kho CÀI gói. Kho không cài: không đổi gì — S0 của `feature-loop` gọi `trong-dot.mjs` và
  lệnh thoát im khi không có đợt. **Giới hạn đã khai của gói ở `dieu-phoi/README.md` — đọc trước khi chuyển:**
  hộp xin quyền của tác tử Workflow chưa đo là có tới hook chờ người (coi là mù, giữ luật «thợ chờ người thì ghi
  `can-nguoi`» của đợt); `--help` trong chú thích `#`, here-string `<<<`, `env -S'…'` dính cờ, `bash -o pipefail -c`
  làm lệnh S4 thật lọt khoá — giá là hai S4 chạy chồng, không sai kết quả; heredoc nhắc tên script bị chặn kể cả
  khi thân chỉ là dữ liệu (2 trên 46.801 lời gọi). Nghiệm đúng tầng cho lớp «lệnh S4 lọt bộ đọc cú pháp» là hạt
  giống «S4 tự xưng» (script S4 tự lấy khoá lúc khởi, hook thành lưới phụ), mở khi ≥ 1 lượt S4 thật lọt khoá
  trong đợt thử.

### Máy tự định tuyến mục Ngoài-n mà chính nó đề xuất ghi giới hạn hay không sửa (hồ sơ `ngoai-n-tu-dinh-tuyen`, hàng A3, T2)

Gốc: crm `_acceptance/okr-mau-xoa-cau-hinh` — T2, PASS, 0 UNCERTAIN, năm mục Ngoài-n đều đề xuất `known-limits`
mà vẫn phải ký Cổng Bằng chứng. Đợt crm `sau-14-10`: làn V bắn 0/71 hồ sơ, 59 chỉ vì Ngoài-n chưa định tuyến;
người định tuyến trùng đề xuất máy 357/376 (94,9 %). Dự báo trên 71 hồ sơ ấy: làn V 0 → 37, mời ký 71 → 34.

- **Khoá kho `feature_loop.ngoai_n_tu_dinh_tuyen`** — vắng thì như 2.26, không đổi byte nào.
- **Khoá bật:** bên ghi mới `scripts/dinh-tuyen-may.cjs` ghi dòng sổ `gate2` của máy (khoá `may: "dinh-tuyen-ngoai-n"`,
  KHÔNG có `decided_by`) cho mỗi mục Ngoài-n mà máy đề xuất `known-limits` hoặc `wont-fix`, trên hồ sơ đủ điều kiện
  (T2 · verified · PASS · 0 UNCERTAIN · không bypass · triage không hỏng). Mục `new-contract` vẫn hỏi người; dòng người
  luôn thắng dòng máy. Feature Loop gọi bên ghi ở bước PASS của S4, trước vị từ làn V.
- **Thẻ Cổng Bằng chứng** in mục máy đã định tuyến là dòng báo kèm lệnh đảo một dòng
  (`/acceptance-gate:signoff <slug> Ngoài-<n>: mở hợp đồng mới; Ký`); khối «Quyết định CHƯA duyệt» liệt kê chúng.
- **Đếm ngưỡng:** `dinh-tuyen-may.cjs --soat-lech --root <gốc kho>` đếm hồ sơ có dòng máy lệch mục hiện tại. Ngưỡng
  xem lại thiết kế: người đảo > 10 % mục máy định tuyến trong một đợt (đo 11/10: 11/237 ≈ 4,6 %).
- **Giới hạn đã khai, mỗi cái kèm cách né** (hạt giống `docs/plans/2026-10-12-hat-giong-dinh-tuyen-may-sau-luot-2.md`;
  mở ô khi kho đầu tiên bật khoá vấp một trong ba):
  - *Ngoài-1 — dòng thẻ làn V:* trên hồ sơ làn V, dán NGUYÊN dòng câu gộp của thẻ thì thành ký thường (chữ ký người),
    không phải «đi tiếp»; sửa ô cuối thành `kéo lại: <lý do>` rồi dán cả dòng thì nút dừng làn V KHÔNG chạy. Cách né:
    muốn kéo lại thì gõ riêng dòng ngắn `kéo lại: <lý do>`, đừng dán cả dòng thẻ.
  - *Ngoài-4 — dòng máy cũ:* lượt chấm sau đổi đề xuất của cùng mục sang mở-hợp-đồng-mới thì dòng máy «ghi Known
    limits» cũ vẫn đứng, mục đi qua không hỏi người. Cách né: sau mỗi lượt chấm lại, đọc khối «CHƯA duyệt» của thẻ;
    mục nào đề xuất nay là mở hợp đồng mới thì gõ lệnh đảo một dòng của mục đó.
  - *Ngoài-5 — `--soat-lech` với `--root` sai:* báo «0 hồ sơ có dòng máy lệch mục» y như kho sạch. Cách né: luôn chạy
    từ gốc kho với `--root .`.
- **Ai bị ảnh hưởng:** chỉ kho bật khoá. **Khi update:** không gì; bật khoá là lựa chọn của kho — đọc ba giới hạn trên
  trước khi bật.

### Bỏ job nặng cho PR không chạm vật — `pre-merge-check.sh --hang-pr` (hồ sơ `ci-cua-kho-bo-job-nang`, hàng C1, T3)

Gốc: crm `giam-phut-acceptance` — 09/10 GitHub dừng mọi job vì vượt mức chi; 30 % phút Actions của crm là test sản
phẩm trên PR không đổi mã (17 % PR chỉ T1, 12,5 % PR chỉ hồ sơ).

- Cờ mới `--hang-pr` của cổng: in `hang` · `cham_vat` · `ly_do` ra stdout và `$GITHUB_OUTPUT`, một dòng
  `$GITHUB_STEP_SUMMARY`, thoát 0. Dùng chính bộ khớp và chính `t1_skip_globs`/`t3_paths` của kho; nghi ngờ thì
  `cham_vat=true`. GUIDE §5.3 có đoạn workflow mẫu (điều kiện `!cancelled() && … != 'false'`).
- Ai bị ảnh hưởng: kho không truyền cờ — cổng không đổi (từng byte; mọi dòng mới nằm trong vùng marker `HANG-PR`,
  `glob_variants`/`match_globs` giữ nguyên tên và thân).
- **Hai lỗ thừa hưởng từ bộ khớp của cổng** (cờ mới không sinh ra chúng): PR chỉ đổi tên mã vào vùng T1, hay chỉ sửa
  tệp dưới một `_acceptance/` lồng (fixture test), được `--hang-pr` cho `cham_vat=false`. Chốt chặn: lượt test đủ
  trên `push` vào nhánh chính.
- **Nhận mốc ở crm:** thay khối `sed` của `.github/scripts/phan-loai.mjs` (rút `glob_variants`/`match_globs` khỏi
  `pre-merge-check.sh`) bằng bước `bash scripts/pre-merge-check.sh . ${GITHUB_BASE_REF:+--base "origin/$GITHUB_BASE_REF"}
  --hang-pr` (bản chép của lớp CI). Giữ job `check` chạy (oxlint quét `_acceptance/**/rang/*.mjs`), chỉ gắn job
  `test` vào bit. Điều kiện `if:` của job `test` PHẢI là `!cancelled() && needs.hang-pr.outputs.cham_vat != 'false'`:
  thiếu `!cancelled()` thì job `hang-pr` đỏ làm `test` bị bỏ qua mà vẫn báo «Success». Giữ lượt test đủ trên `push`.

### Cửa tín hiệu của kho, gom nhóm theo kết quả (hồ sơ `cua-tin-hieu-gom-nhom`, hàng L3, T2)

Gốc: crm — chủ kho gom tay mục «Hạng mục cùng lớp» (10/238 hồ sơ, không phân hoạch: F11 ở hai cụm); người không dùng
git không có cửa gửi; không gì nói một ý đã được việc đã giao phủ.

- **Một khuôn tín hiệu** chung với kênh yêu cầu của gói Điều phối (tín hiệu người gửi và phát sinh của thợ qua cùng
  phép kiểm hình dạng `kiemYeuCau`); ổ cắm `tin_hieu.nguon` + `tin_hieu.gom` trong `_acceptance/config.yaml`.
- **Skill mới `gom-tin-hieu`:** phiên gom tín hiệu theo trục kết quả thành bản gom — cũng là bản phạm vi của cắt lượt.
- **Răng phủ chỉ đọc** `scripts/tin-hieu.mjs`: mỗi tín hiệu ở đúng một chỗ — một nhóm, lẻ kèm lý do, hoặc đã phủ bởi
  việc đã giao.
- **Đường đi về người gửi:** tín hiệu → nhóm → hàng → hồ sơ; khối `lo-trinh-du-lieu` mang thêm khoá tuỳ chọn
  `tin_hieu` khi kho khai cửa (kho không khai: khối giống từng byte, `phien_ban` không đổi).
- **Giới hạn đã khai:** chất lượng gom của skill KHÔNG có bằng chứng máy — trên bộ vàng 20 tín hiệu giả từ 10 hồ sơ
  crm, tác tử tươi chỉ cầm SKILL khớp đáp án 15/20 (hai lượt liền lệch đúng bảy chỗ như nhau). Đo thật ở Cổng Giá trị:
  lượt gom đầu tiên trên tín hiệu thật của crm, ngưỡng chủ kho sửa dưới 1/5 số nhóm.
- **Ai bị ảnh hưởng:** kho khai `tin_hieu`. Kho không khai: không đổi gì — bản đồ nạp ổ cắm khoan dung.
- **Khi update:** kho khai `tin_hieu` chép thêm bảy tệp lớp CI (INIT-CI-COPY-LIST): `scripts/tin-hieu-khoa.cjs`,
  `scripts/tin-hieu.mjs`, `scripts/cat-luot.mjs`, `dieu-phoi/scripts/hinh-dang.mjs`, `dieu-phoi/scripts/cau-hinh.mjs`,
  `dieu-phoi/scripts/dot.mjs`, `skills/acceptance/references/tin-hieu-template.md` — khai mà thiếu thì bước bản đồ đỏ to.

### Lộ trình chỉ chứa việc phát triển — việc vận hành thành mốc ngoài, dữ liệu giả có nhãn (hồ sơ `lo-trinh-chi-viec-phat-trien`, hàng S3b, T2)

Gốc: crm `khung-okr-truoc-r1` — lộ trình OKR 11/16 mốc là việc vận hành của người; lộ trình Kho tài liệu
có hàng phát triển đứng chờ hàng vận hành `ct`.

- Skill cắt lượt có bước 2b (khối `CAT-LUOT-VAN-HANH`): xếp từng mã thành phát triển · vận hành một lần ·
  vận hành lặp lại trước sáu luật. Việc vận hành thành **mốc ngoài** (`moc` có `loai: "ngoai"`, `ai`, `dot`,
  `phu`) — chỗ thứ ba của bảng phủ (`<mã> → mốc ngoài <nhãn>`). Luật 2 nói rõ: «dữ liệu thật của hàng
  trước» là kết quả vòng trước đã giao; `dung_tren` chỉ trỏ hàng.
- Răng `cat-luot.mjs` thêm bốn cờ: `cho-van-hanh` (hàng đứng trên một mốc ngoài) · `du-lieu-sai-gia-tri`
  · `thieu-hang-sinh-gia` (hàng `du_lieu: "gia"` không đứng trực tiếp trên hàng `du_lieu: "sinh-gia"`) —
  đỏ trong đợt, gom vàng ngoài đợt; `van-hanh-lap-chua-tu-phuc-vu` (mốc ngoài `lap: true` chưa có
  `tu_phuc_vu`) — vàng. Mốc của đợt mang mã mà không phải mốc ngoài, hay thiếu `ai`, là lỗi.
- Hai mục treo của S3: SKILL phân hai loại dòng `cảnh báo:` (khối `CAT-LUOT-CANH-BAO` — của đợt thì xử
  lý hoặc ghi lý do; ngoài đợt thì chép vào PR) và nói khoảng cỡ là chính sách của kit theo bản phát
  hành (kho tiêu thụ không sửa khối, dán số đo của đồng hồ cỡ vào PR và báo chủ kit).
- Khuôn lộ trình và khuôn bản phạm vi có mẫu mốc ngoài lặp lại, hàng sinh dữ liệu giả, hàng dùng nó.

**Ai bị ảnh hưởng:** kho có lộ trình (crm). Lộ trình cũ đọc như cũ — đo trên kit + ba bản chụp crm/oneflow:
cùng mã thoát, 0 dòng mới. Trang lộ trình và khối dữ liệu không đổi.
**Khi update:** lượt cắt kế của crm (OKR, Kho tài liệu) đặt việc vận hành vào mốc ngoài; hàng cần dữ liệu
thật thì có hàng sinh dữ liệu giả đứng trước. Đó cũng là lần đọc ngưỡng của vòng (Cổng Giá trị).

### Làn ghim lại dùng lại eval model thật khi đầu vào không đổi (hồ sơ `eval-goi-model-that-khong-chay`, hàng G3, T2)

Gốc: crm `eval-model-that-dung-luc` — «bộ nhớ đệm theo băm cho mọi eval model thật (bộ kit)»; đo 11/10:
14/44 lần chạy lại eval model trong làn ghim lại có đầu vào không đổi, 15 làn gọi model tốn 15,67 USD/4 ngày.

- Khoá mới `feature_loop.model_carry_cmd` (lệnh in dấu vân tay môi trường model: id model nhà cung cấp trả,
  băm khoá gói). **Khoá vắng = như 2.26**: không băm, không khoá mới trong dòng pin (trường `tong_ket.model_carry` có từ 2.23 và vẫn bằng 0), không dòng stderr mới.
- Khoá bật: mỗi eval trong `model_evals` được băm năm lớp đầu vào (lệnh đã giải · tệp khớp `paths` · cây
  hồ sơ · tệp lệnh gọi tên · dấu vân tay). Cùng băm với lượt eval thật sự chạy gần nhất (≤ 7 ngày) → KHÔNG
  gọi model; dòng `repin` mang `evals_hash`, `evals_carry`; section và stderr nói ra nguồn; tổng kết đếm
  `carry`. Cùng băm mà mã khác → `carry_lech`, eval thôi dùng lại tới khi băm đổi. Cờ `--chay-lai-model` ép
  chạy thật.
- Script đếm mới `feature-loop/scripts/dem-dung-lai-model.mjs` (đường đo + bốn giới hạn kèm ngưỡng, GUIDE §7.1).
- Bên đọc pin (`lib/`, `pre-merge-check.sh`, `recheck-evidence.cjs`) KHÔNG đổi — kho tiêu thụ không chép lại
  lớp CI cho mục này.
- **Nhận mốc ở crm:** cập nhật plugin feature-loop, thêm `model_carry_cmd` (lệnh dò id model Gateway + băm
  `bun.lock`); lượt ghim lại đầu tiên sau khi bật chạy trọn.

### Trang hồ sơ một việc + khối dữ liệu lộ trình bản 2 (hồ sơ `trang-ho-so-mot-viec`, hàng X2, T2)

Gốc: crm `trang-lo-trinh-trong-crm` — mục ngoài hợp đồng «hiện hồ sơ nghiệm thu của việc».

- `evidence-page.js` vẽ trang hồ sơ: dải một phút chín ô + dòng số cho chủ kho, rồi mục gập (vì sao · đã hứa
  · thiết kế · quyết định lọc máy/người · bằng chứng · tài nguyên · giới hạn · giao · giá trị). Phần trang
  bằng chứng cũ giữ nguyên thành mục «Bằng chứng». Không gọi model; hồ sơ thiếu tệp ra ô «chưa có — <tệp>».
- Khối `lo-trinh-du-lieu` lên phiên bản 2: khoá `hang.tom_tat` (cùng dải, cùng hàm với trang). Bộ đọc
  `docDuLieu` đọc cả trang bản 1 (một cờ vàng «khuôn bản 1»); bộ đọc bản 1 kho đang chép vẫn đọc bản 2
  («đọc phần biết»). Khối không mang số PR (chỉ có sau khi gộp) và không mang «số lần gọi người».
- Câu giao in ra (trang lộ trình, khối, thẻ khởi động, ô cơ hội mở từ hàng, trang hồ sơ) bỏ đúng một cặp
  «» bao trọn câu; «» bên trong câu giữ nguyên; tệp kế hoạch không bị ghi. Khuôn mẫu hàng thôi bọc «».
- Ai bị ảnh hưởng: kho khai lộ trình — `LO-TRINH.html` vẽ lại đổi chữ câu giao và khối; bản chiếu đọc khối
  nên chép lại `docDuLieu` khi muốn đọc `tom_tat`. Hồ sơ đã ký mang ca so «giống bộ máy trước» của trang lộ
  trình phải ghim lại ở chiến dịch phát hành.
- **Nhận mốc ở crm: chép lại `docDuLieu`** từ `scripts/lo-trinh.mjs` (crm đang giữ bản chép nguyên văn
  bản 1 — LT1 AC-9). Hàm đổi trong mốc này: biết `phien_ban` 2 (khoá `tom_tat`), báo cờ vàng «khuôn bản 1»
  khi đọc trang cũ. Bản cũ vẫn đọc trang mới «phần biết» + một cảnh báo, nên không vỡ nếu chưa chép kịp.
  Gói Điều phối (`dieu-phoi/scripts/nguon-hang.mjs`) cũng giữ bản chép bản 1 — chép lại khi cần `tom_tat`.
- Kho chép bộ máy cho CI (danh sách `INIT-CI-COPY-LIST`, nay 18 tệp) và khai `lo_trinh.tep` phải chép thêm
  `scripts/ho-so-tom-tat.cjs` — thiếu thì bước bản đồ đỏ to `MODULE_NOT_FOUND`, không im lặng.

### Cắt lượt nói ra vòng nào phải tách, gộp được, hay sai dáng câu giao (hồ sơ `vong-la-mot-ket-qua`, T2)

Gốc: hàng S3 lộ trình kit, chính sách chủ kho chốt 10/10 — một vòng một kết quả, mục tiêu 8–10 tiêu chí,
cho phép 11–12, từ 13 phải tách; câu giao hai dáng. Số đo nền trên crm: khoảng 8–12 chạm trần 3 lượt
chấm 27 %, nhóm từ 13 tiêu chí 62 %.

- **Khoảng cỡ là chính sách một khối** (`CAT-LUOT-CO` trong skill cắt lượt) — răng đọc thẳng khối ấy,
  không số nào nằm trong mã; đổi chính sách là sửa năm dòng.
- **Tám cờ có tên** khi cắt lượt: `can-tach` · `tieu-chi-sai-kieu` · `vai-khong-mo-cau` ·
  `nen-thieu-bat-khi` (chặn, ở hàng trong đợt) và `tren-muc-tieu` · `duoi-muc-tieu` (kèm hàng gộp được
  cùng nhóm) · `chua-uoc-tieu-chi` · `chua-khai-dang-giao` (vàng). Hai trường mới của lượt cắt: `vai`
  (tên vai, hoặc `nen` cho việc nền) và `tieu_chi` (cỡ dự kiến) — agent và trang lộ trình không đọc.
- **Đồng hồ cỡ** `cat-luot.mjs --co [--tu <ngày>] [--lo-trinh <tệp>]`: bảng cỡ → lượt chấm → chạm trần từ
  hồ sơ đã giao, tỉ lệ cỡ tính trên mọi vòng đã chốt, so cỡ khai lúc cắt với hợp đồng thật. Chỉ đọc.
- **Kho tiêu thụ không phải làm gì:** lộ trình cắt trước bản này (crm hai tệp) vẫn ra đúng mã thoát và
  dòng cũ, chỉ thêm một dòng vàng gom mỗi cờ cho hàng ngoài đợt; trang lộ trình không đổi một byte. Lượt
  cắt kế ghi `vai` + `tieu_chi` theo skill.
- Giới hạn: luật cỡ chưa vào bước thiết kế của Feature Loop (vẫn ghi 5–15) — vòng mở ngoài lộ trình chưa
  có răng cỡ.

### Tệp tiêu chí viết sát lề được đọc đủ (hồ sơ `evals-sat-le-doc-du`, T3)

Gốc: crm `dieu-phoi-va-bien`, 07/10 — phiên phải viết lại 309 dòng `evals.yaml` từ kiểu sát lề sang
thụt 4 «để bộ đọc của kit thấy inputs và paths». Kiểu sát lề (`- id:` ở cột 0, mục danh sách cùng cột
với khoá) là YAML hợp lệ và là kiểu bộ xuất YAML viết mặc định.

- **Một bộ đọc danh sách** (`evalListsOf` ở `lib/evidence-core.cjs`) cho lượt chấm, lượt sửa và làn
  ghim lại. Trước đây lượt chấm đánh rơi IM LẶNG đầu vào của hội đồng, vùng tệp và danh sách bằng
  chứng của tệp sát lề; lượt sửa bỏ mọi `paths` viết dạng nhiều dòng; bộ đọc vùng tệp đọc tên neo
  YAML (`&id001`) thành một vùng tệp.
- **Cờ vàng có tên** khi trường danh sách viết kiểu kit không đọc (bí danh `*ten`, khối chữ, ánh xạ,
  `[` không đóng, khoá trống): một dòng ở lượt chấm và một cờ trên thẻ Cổng Phạm vi lẫn Cổng Bằng chứng.
- **Ai bị ảnh hưởng:** kho viết thụt 4 — không gì (so trên 621 hồ sơ ở bảy kho: 0 lệch). crm — lượt
  sửa nay giữ ô xanh cho `paths` dạng nhiều dòng (393 chỗ khai), nên mỗi lượt sửa chạy lại ít lệnh
  hơn; hồ sơ do bộ xuất YAML sinh có bí danh sẽ thấy cờ và cần viết lại trường ấy.
- **Làm gì khi nâng:** không gì.

### Mục `paths` thoát ngoặc (`[[]slug]`) được hiểu đúng (hồ sơ `glob-thoat-ngoac`, T3)

Gốc: crm `dien-thoai-ca-nhan`, 09/10. Ghim lại gắn `evals_not_machine_touched` cho bốn ô ui-check có `paths`
`apps/app/app/(app)/[[]slug]/contacts/**` dù diff không chạm `apps/`.

- **Hai bộ dịch glob** (`pathGlobToRe` của lib, `globToRe` của `carry-plan`) nhận hai thành ngữ thoát của
  fast-glob/bash: `[[]` là dấu `[` thật, `[]]` là dấu `]` thật. Mục mang thành ngữ đi nhánh glob của bộ phân
  loại kể cả khi không có `*`, và vẫn phải trỏ tới tệp có thật.
- Hệ quả, ba nơi cùng hưởng: làn ghim lại thôi gắn oan; lưới hoá cũ (`stale_scope: paths`) lọc đúng thay vì
  rơi về luật cũ; kế hoạch mang sang của S4 **thôi mang sang eval mà tệp của nó vừa đổi** (trước đây xanh giả).
- Ai bị ảnh hưởng: kho viết `paths` dạng thoát ngoặc. `[slug]` trần giữ nghĩa đen như cũ — không đổi gì cho kho
  viết dạng đó. Không cần làm gì khi cập nhật; hồ sơ từng bị gắn oan thì lượt ghim kế tự hết.

### Làn đối chứng S4 có trần, bỏ qua eval mới, tự dọn (hồ sơ `baseline-tran-bo-qua-don`, T2)

Gốc: crm `_acceptance/khung-ban-ghi-kara`, 07/10 — lượt `wf_f425c910-a3b` giữ khoá s4 5 giờ, không ra
báo cáo, để lại worktree tạm. Truy nguyên: tác tử baseline tự chế vòng `bash -c "…$c"`; kiểm tra an toàn
của Claude Code hỏi người cho script nó không đọc được — kể cả ở bypassPermissions — và không ai trả lời
suốt đêm. Lệnh không treo. Tám lệnh đầu còn đo tệp kiểm chưa có ở merge-base.

- **Tác tử baseline chỉ chạy MỘT lệnh do kit sinh**, chép nguyên văn: worktree cô lập, trần 180 giây mỗi
  lệnh (dừng cả cây tiến trình) và trần tổng 480 giây (dưới trần 600 giây của công cụ). Lệnh không có
  `eval`, `bash -c "$biến"`, `rm`, `rmdir` — những hình dạng kích hộp xin quyền.
- **Mã thoát baseline do máy đọc** từ dòng dấu `__BL …`, không từ lời khai của tác tử. Lane không về trọn
  (tác tử chết, bị dừng, đầu ra cụt, worktree không dựng được) → BLOCKED hạ tầng có tên cho làn đối chứng:
  mọi lệnh `n-a` kèm lý do, **lượt chấm vẫn ra báo cáo**, và không ghi dòng `kind:"baseline"` nên round
  sau đo lại.
- **Eval trỏ tệp chưa có ở merge-base được bỏ qua**, lý do vào section `## Analyst` («Baseline khong do»).
- **Worktree tạm tự dọn** khi bị dừng (trap) và lượt sau quét worktree `agk-baseline*` mồ côi của lượt bị
  giết cứng — trừ lượt còn sống (pid trong lý do khoá `git worktree lock`).
- Ai bị ảnh hưởng: mọi kho chạy S4. Không cần làm gì khi cập nhật; tác tử/harness đời cũ không trả
  `dauRa` thì đọc như 2.24.0, có cờ vàng.

### Tác tử chấm không cầm bút (hồ sơ `tac-tu-cham-chi-cham-khong`, hàng A1, T2, làn V)

Gốc: crm `_acceptance/loi-vao-dieu-phoi-30-ngay` (ba lượt trong một ngày) và chính kit 07/10 — `luot-sua-giu-du-dem-dung`
lượt 1: tác tử chấm sửa mã, commit ba lần, lượt vô hiệu, ~4,6M token. Harness Workflow chép câu người gần nhất vào
đề bài mọi tác tử chấm; kit không tắt được cơ chế ấy.

- Ba loại tác tử của gói `feature-loop`: `cham-doc` (Read, Grep, Glob) cho judge · triage · synthesize;
  `cham-lenh` (Bash, Read, Grep, Glob) cho machine · baseline · finder · refute · provenance; `cham-ui` (cấm Edit,
  Write, NotebookEdit) cho ui. Đề bài gửi tác tử không đổi một byte — chỉ thêm `opts.agentType`.
- Bản cài thiếu loại tác tử (harness báo «not found»): lời gọi đó chạy lại một lần không `agentType`, mọi lời gọi
  sau của lượt đi thẳng — lượt chấm vẫn chạy như 2.26.
- Tác tử vẫn ghi được vào cây qua shell (`sed -i`): bước sau-lượt quy cây đổi cho tác tử đã ghi và ghi dòng đếm.
  Máy không tự đổi cây — hoàn lại là việc của phiên.
- **Chưa chạy sống lần nào trước mốc này:** 32 lượt chấm của 14 hồ sơ trong cửa sổ ghi `loai-tac-tu-vang` — bản
  cài `feature-loop` 2.26.0 không có `agents/`, nên mọi lượt đi đường rơi. 2.27.0 là số đầu tiên mang ba loại tác tử.
- **Ai bị ảnh hưởng:** mọi kho chạy S4. Bản cài cũ vẫn chấm được (đường rơi ở trên), chỉ là vai chấm còn cầm bút.
- **Khi update — đường đã dẫm, không chỉ «cài lại»:** lệnh cập nhật plugin hay báo «already at latest» mà bộ đệm
  vẫn giữ bản cũ (bộ đệm khoá theo số, và lệnh cập nhật mặc định chỉ chạm phạm vi `user`). Làm đủ bốn bước:
  1. `claude plugin marketplace update acceptance-gate-kit`.
  2. Ở MỖI bản ghi — phạm vi `user`, và với `project` thì `cd` vào gốc kho rồi từng cây phụ có phiên:
     `claude plugin uninstall feature-loop@acceptance-gate-kit --scope <phạm vi>` rồi cài lại `feature-loop` cùng phạm
     vi — lệnh cài là lệnh của khối khai plugin ở GUIDE §5.1, thêm `--scope <phạm vi>`.
  3. Kiểm bộ đệm bằng một lệnh đọc được — mỗi dòng in ra phải là `… 2.27.0 cham-doc.md,cham-lenh.md,cham-ui.md`;
     dòng nào còn `THIẾU agents/` là bản ghi đó chưa xong:

     ```bash
     claude plugin list --json | node -e 'const fs=require("fs");const d=JSON.parse(fs.readFileSync(0,"utf8"));for(const p of (Array.isArray(d)?d:d.plugins)){if(p.id!=="feature-loop@acceptance-gate-kit")continue;const a=p.installPath+"/agents";console.log(p.scope,p.projectPath||"-",p.version,fs.existsSync(a)?fs.readdirSync(a).join(","):"THIẾU agents/")}'
     ```

  4. **Dấu hiệu A1 sống:** mở phiên MỚI (phiên đang chạy giữ bản đã nạp lúc khởi động); lượt chấm đầu tiên sau đó
     không ghi thêm dòng `"kind":"loai-tac-tu-vang"` vào `run-log.jsonl` của hồ sơ — đếm bằng
     `grep -c '"kind":"loai-tac-tu-vang"' _acceptance/<slug>/run-log.jsonl` trước và sau lượt. Số còn tăng sau khi
     bước 3 đã sạch là *sai hợp đồng* của A1 — báo chủ kit.

### Tên ca chập chờn đọc được qua tiền tố turbo (hồ sơ `ten-ca-qua-tien-to-turbo`, hàng G2, T2)

Gốc: crm `_acceptance/tro-ly-okr-bo-final-output` — dòng `repin` 07/10 mang `chap_chon` với `"ca": ["không rút được
tên ca"]`. Chạy qua turbo không TTY, mọi dòng con mang tiền tố `<gói>:<tác vụ>: `, nên năm khuôn neo đầu dòng không
khớp và lời hứa «gọi tên ca chập chờn» rỗng ở mọi kho dùng turbo.

- Làn ghim lại bỏ tiền tố của bộ chạy monorepo trước khi rút tên ca; dòng pin `chap_chon` gọi đúng tên ca. Dạng
  đầu ra chưa thấy ở kho thật nào vẫn để ngoài, mỗi dạng có ngưỡng mở lại.
- Ai bị ảnh hưởng: kho bật `feature_loop.repin_retry` và chạy suite qua turbo (crm). Không cần làm gì.

### Thẻ cổng và JSON làn đỏ không còn bị cắt ở 64 KB (hồ sơ `xa-stdout-truoc-khi-thoat`, T2)

Gốc: làn ghim lại của DP4 đỏ ở ca P161 (UnicodeDecodeError ở byte 65 534) — thẻ Cổng 1 dài 65 932 byte,
`gate-card.js` ghi trọn thẻ rồi `process.exit(0)` ngay, stdout qua ống dẫn chỉ giao 65 536 byte.

- `gate-card.js` (thẻ và JSON trích) và `repin-lane.mjs` (JSON làn đỏ) thoát trong callback của lần ghi; vòng quét
  cả lớp «ghi lớn rồi thoát ngay» trong bốn thư mục mã.
- Ai bị ảnh hưởng: mọi kho có thẻ hay JSON làn đỏ dài hơn 64 KB đọc qua ống dẫn. Không cần làm gì.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI: chép lại bốn tệp và THÊM một** — `scripts/pre-merge-check.sh`, `lib/evidence-core.cjs`,
  `scripts/product-map.mjs`, `scripts/lo-trinh.mjs`, cộng `scripts/ho-so-tom-tat.cjs` mới (theo INIT-CI-COPY-LIST của
  `acceptance-init`, nay 25 tệp). Kho khai `lo_trinh.tep` mà thiếu tệp mới thì bước bản đồ đỏ to `MODULE_NOT_FOUND`,
  không im lặng. Kho khai `tin_hieu` chép thêm bảy tệp của mục L3.
- **Máy dev:** cài lại `acceptance-gate` và `feature-loop` ở MỌI phạm vi trên mỗi máy có phiên của kho theo bốn bước
  ở mục «Tác tử chấm không cầm bút» (cập nhật marketplace → gỡ → cài → kiểm `agents/`) — `update` một mình hay
  để bộ đệm cũ. `feature-loop` 2.27.0 là bản đầu tiên mang `agents/`.
- **Kho khai `lo_trinh.tep`:** vẽ lại `LO-TRINH.html` một lần trong PR nâng kit (`node scripts/product-map.mjs
  --root .`) — khối dữ liệu lên bản 2, câu giao in ra bỏ một cặp «» bao trọn câu.
- **Kho có bản chiếu đọc khối lộ trình:** chép lại `docDuLieu` từ `scripts/lo-trinh.mjs` khi cần `tom_tat`; bản
  chép cũ vẫn đọc bản 2 «phần biết» kèm một cảnh báo.
- **Kho muốn dùng lại eval model thật:** khai `feature_loop.model_carry_cmd`; không khai thì như 2.26.
- **Kho muốn máy tự định tuyến Ngoài-n:** bật `feature_loop.ngoai_n_tu_dinh_tuyen` sau khi đọc ba giới hạn ở mục A3;
  không bật thì không đổi byte nào.
- **Kho trả tiền phút Actions:** gắn job test nặng vào bit `cham_vat` của `pre-merge-check.sh --hang-pr` theo mẫu
  GUIDE §5.3 (mục C1); không gọi cờ thì cổng không đổi.
- **Kho chạy đợt Điều phối – Thợ:** cài `dieu-phoi` theo `dieu-phoi/README.md` mục «Chuyển từ bản lõi chép tay».
  Kho chưa chạy đợt: không cài gói này.

**crm, theo thứ tự** (nếu crm chưa nhận 2.26.0 thì mọi ghi chú nhận của 2.26.0 và 2.25.0 vẫn áp):

1. **Khi nào cài:** ở quãng lặng trước đợt thử thứ nhất (~26/10) — không lượt S4 nào đang chạy. Không đổi engine
   dưới chân một vòng đang chạy.
2. Chép năm tệp lớp CI ở trên; cài lại plugin gốc và mọi cây phụ theo bốn bước của A1 (gỡ rồi cài, kiểm
   `agents/`); vẽ lại `LO-TRINH.html`; chép lại `docDuLieu`
   (LT1 giữ bản chép bản 1); khai `model_carry_cmd` (lệnh dò id model Gateway + băm `bun.lock`) — lượt ghim lại đầu
   tiên sau khi bật chạy trọn. Thay khối `sed` của `.github/scripts/phan-loai.mjs` bằng bước `--hang-pr` theo đúng mục
   C1 (giữ job `check`, `if:` có `!cancelled() &&`, giữ lượt test đủ trên `push`). Bật khoá A3 hay chưa là quyết của
   crm: dự báo trên 71 hồ sơ đợt `sau-14-10` là làn V 0 → 37 — bật thì đọc ba giới hạn ở mục A3 trước.
3. **Chuyển sang gói `dieu-phoi`:**
   1. Cài `dieu-phoi` theo `dieu-phoi/README.md` (mục «Cài cho một kho») ở cây gốc và từng cây phụ có phiên. Báo
      «already at latest» mà `claude plugin list --json` vẫn ghi `2.26.0` (bản cài từ `main` giữa hai mốc) thì
      `claude plugin uninstall dieu-phoi@acceptance-gate-kit --scope project` rồi cài lại; kiểm từng bản ghi.
   2. Đợt đang mở bằng bản crm: dừng bộ phát lịch bản cũ trước (`node scripts/dieu-phoi/dieu-phoi.mjs dung`), chuyển
      xong thì `node "$GOI/scripts/dieu-phoi.mjs" chay` để chép lõi của gói vào `<thư mục đợt>/loi/`.
   3. `node "$GOI/scripts/dieu-phoi.mjs" xem --kiem-chuyen`, gỡ các dòng nó in thuộc nhóm **đang chạy** — bốn khối
      hook tự chép trong `.claude/settings.json` (PreToolUse chặn S4, PostToolUse nhịp, Notification và
      UserPromptSubmit chờ người), `.githooks/gate-shape.json`, `package.json`, eval của hồ sơ đang mở, `LUAT.md` của
      đợt đang chạy — rồi gỡ thư mục `scripts/dieu-phoi/` (lệnh không liệt kê chính thư mục bản cũ). Đo trên crm
      12/10: 670 dòng, chỉ 7 dòng thuộc nhóm đang chạy (settings 4, hook git 2, `package.json` 1); 663 dòng còn lại nằm
      trong `_acceptance/` (533) và `docs/` (130) — bản ghi lịch sử, để nguyên (sửa là làm hồ sơ đã ký hoá cũ). Vì
      thế `kiem-chuyen: sach` sẽ KHÔNG in ở crm; điểm dừng là hết dòng thuộc nhóm đang chạy. Gỡ và cài nằm trong
      CÙNG một PR.
   4. **Kiểm hook `cho-nguoi` của gói không bắn đôi với bản crm tự chép:** khối hook cũ mở đầu bằng `[ -f
      "$CLAUDE_PROJECT_DIR/scripts/dieu-phoi/…" ] || exit 0` nên im hẳn khi thư mục bản cũ đã gỡ. Không bắn
      đôi = `kiem-chuyen` không còn dòng nào ở `.claude/settings*.json` + `scripts/dieu-phoi/` không còn + `xem` không in
      dòng cảnh báo hook bản cũ. Trong khoảng
      đã cài mà chưa gỡ, mỗi `Notification` chạy hai bản `hook-cho-nguoi` ghi đè cùng tệp chờ người.
   5. **Giữ luật 52** của crm (thợ chờ người — kể cả chờ hộp quyền trong lượt chấm — tự ghi `can-nguoi`) trong phần
      riêng của đợt (`LUAT-rieng.md` khi mở bằng `/dieu-phoi:mo-dot`) — khuôn `LUAT.md` của gói chưa mang luật này,
      và hộp quyền của tác tử Workflow chưa đo là có tới hook chờ người.
4. **Đo trước → sau trên crm** (tiền lệ `docs/findings/2026-09-23-nang-sau-kho-len-2-18-1.md`): trên cùng một cây,
   chạy lưới trước-merge và thẻ của các hồ sơ đang mở dưới bản đang cài rồi 2.27.0 — phán quyết từng hồ sơ phải bằng
   nhau, TRỪ chỗ mốc hứa đổi: cờ vàng cho trường danh sách viết kiểu kit không đọc (R1), `paths` thoát ngoặc lọc
   đúng hơn, khối lộ trình bản 2, và — chỉ khi bật khoá A3 — hồ sơ T2 xanh-sạch có Ngoài-n máy đề xuất ghi giới hạn đi
   làn V. Khác ở chỗ nào khác là tín hiệu cần đọc.
5. **Trong đợt thử, đếm ở sổ chạy:** lượt S4 thật lọt khoá (ngưỡng «S4 tự xưng» ≥ 1) và lượt S4 đứng vì hộp quyền
   mà không có tệp chờ người (ngưỡng «mù» ≥ 1) — hai số này quyết hai việc kế của gói.

**OneFlow** (đợt thử thứ hai ~27/10): cài `dieu-phoi` lần đầu — không có bản chép tay nên chỉ bước 3.1, và THÊM vào
`LUAT-rieng.md` của đợt luật «thợ chờ người thì ghi `can-nguoi`» (OneFlow chưa có luật này; xem bước 3.5); đo
«chạy được mà không sửa lõi».

**Giới hạn đã khai** (owner định tuyến ở Cổng Bằng chứng của từng vòng — đủ ở hai mươi hợp đồng và
`docs/research/known-limits-ledger.tsv`, 158 hàng của cửa sổ): `dieu-phoi-lop-mod` 34 · `eval-goi-model-that-khong-chay`
24 · `dieu-phoi-mo-dot-mot-lenh` 18 · `dieu-phoi-doi-tai-khoan` 18 · `ngoai-n-tu-dinh-tuyen` 10 ·
`tac-tu-cham-chi-cham-khong` 7 · `vong-la-mot-ket-qua` 7 · `dieu-phoi-dong-goi-loi` 6 · `dieu-phoi-tiep-tuc-mot-lenh` 6 ·
`dieu-phoi-feature-loop-trong-dot` 6 · `evals-sat-le-doc-du` 6 · `baseline-tran-bo-qua-don` 5 ·
`dieu-phoi-sua-truoc-dot-thu` 4 · `ten-ca-qua-tien-to-turbo` 3 · `glob-thoat-ngoac` 2 · `ci-cua-kho-bo-job-nang` 2 ·
bốn hồ sơ còn lại 0 (`cua-tin-hieu-gom-nhom` ghi giới hạn ở Notes của hợp đồng, sổ chưa có hàng).

**Năm dòng số của luật (c)** — hai mươi vòng (giờ VN; nguồn: giờ commit `contract.md`, `usage-report.md`,
`decisions.jsonl`, `run-log.jsonl` của hồ sơ; ba khối token theo khuôn 2.25: chứng-minh-vật = machine+ui+judge+baseline
· tìm-lỗi = review+refute · tổng hợp = triage+capture+synthesize; Cổng Đáng không tính, theo khuôn 2.26):

| Hồ sơ | 1 · làm-xong→quyết-được · lượt chấm | 2 · gọi người trong / ngoài (trần) | 3 · lượt bị hạ tầng đốt | 4 · out-token S4 · vật / tìm-lỗi / tổng hợp % | 5 · phút máy / lượt |
|---|---|---|---|---|---|
| `dieu-phoi-dong-goi-loi` (DP1) | 1 g 33 · 1 | 1 / 0 (3) | 0 | 34 731 · 41,0 / 19,8 / 39,2 | 36 |
| `dieu-phoi-mo-dot-mot-lenh` (DP2) | 4 g 53 · 4 (lượt 4 vượt trần) | 1 / 1 (3) | **1** — lượt 3 REJECT chỉ vì node segfault (mã 139) ở suite workflows | không ghi trong hồ sơ (không có `usage-report.md`) | không ghi |
| `dieu-phoi-tiep-tuc-mot-lenh` (DP3) | 1 g 41 · 1 | 1 / 0 (3) | 0 | không ghi trong hồ sơ (không có `usage-report.md`) | không ghi |
| `dieu-phoi-doi-tai-khoan` (DP4) | 1 g 04 · 1 | 1 / 3 (3) — **VƯỢT trần** | 0 lượt chấm; hạ tầng đốt 2 lượt gọi người (dòng ký 812 ký tự bị app gói, lệnh không chạy) | 151 852 · 46,5 / 14,7 / 38,7 | 43 |
| `dieu-phoi-lop-mod` (lõi DP6) | 8 g 16 · 7 (lượt 4–7 vượt trần) | 1 / 3 (3) — **VƯỢT trần**; số chạm không ghi | 0 (+1 ca biên: lượt 6 đỏ chỉ vì P179 — sổ giới hạn của chính hồ sơ thiếu dòng) | 460 264 · 47,6 / 15,2 / 37,2 | 42 · 40 · 42 · 42 · 44 · 39 · 39 = 287 |
| `dieu-phoi-feature-loop-trong-dot` (DP7) | 1 g 36 · 1 | 1 / 0 (3) | 0 | 46 430 · 53,5 / 15,0 / 31,5 | 34 |
| `dieu-phoi-sua-truoc-dot-thu` | 48 phút · 1 | 1 / 0 (3) | 0 | 33 597 · 38,8 / 25,8 / 35,4 | 40 |
| `tac-tu-cham-chi-cham-khong` (A1, máy thông) | 7 g 11 · 3 | 1 / 2 (3) | 0 | 114 302 · 44,3 / 23,2 / 32,6 | 28 · 27 · 25 = 80 |
| `ngoai-n-tu-dinh-tuyen` (A3) | 6 g 29 · 2 (trả lại sau lượt 1 chờ qua đêm 4 g 23) | 2 / 2 (3) — **VƯỢT trần**; số chạm không ghi trong hồ sơ | 0 | 92 253 · 38,3 / 22,6 / 39,1 | 40 · 43 = 83 |
| `ci-cua-kho-bo-job-nang` (C1, T3) | 2 g 48 · 1 | 3 / 0 (4) | 0 | 32 283 · 42,5 / 18,3 / 39,2 | 41 |
| `cua-tin-hieu-gom-nhom` (L3) | 4 g 14 · 3 | 1 / 1 (3) | 0 | 137 264 · 59,7 / 14,4 / 25,9 | 29 · 29 · 29 = 86 |
| `evals-sat-le-doc-du` (R1, T3) | 8 g 50 · 2 (chờ ký 7 g 53 qua đêm) | 2 / 0 (4); Gate 1.5 không ghi trong hồ sơ | 0 | 203 018 · 45,9 / 36,8 / 17,3 | 28 · 25 = 54 |
| `glob-thoat-ngoac` (T3) | 1 g 38 · 2 | 3 / 0 (4) | 0 (+1 ca biên: lượt 1 đỏ chỉ vì RT13 bắt chuỗi trạng thái đã ký trong tệp ca của chính hồ sơ) | 58 310 · 59,9 / 18,1 / 22,0 | 32 · 31 = 63 |
| `eval-goi-model-that-khong-chay` (G3) | 3 g 09 · 3 | 1 / 2 (3) | 0 | 211 991 · 50,7 / 13,5 / 35,8 | 44 · 42 · 41 = 127 |
| `ten-ca-qua-tien-to-turbo` (G2) | 1 g 35 · 1 | 1 / 0 (3) | 0 | 33 000 · 50,0 / 10,8 / 39,2 | 40 |
| `xa-stdout-truoc-khi-thoat` | 1 g 29 · 1 | 1 / 0 (3) | 0 | 34 104 · 44,6 / 23,4 / 32,0 | 43 |
| `baseline-tran-bo-qua-don` | 3 g 04 · 1 | 2 / 0 (3) | 0 | 38 858 · 45,8 / 23,1 / 31,1 | 30 |
| `trang-ho-so-mot-viec` (X2) | 3 g 09 · 3 | 1 / 1 (3) | 0 | 78 083 · 52,6 / 15,1 / 32,4 | 27 · 25 · 27 = 79 |
| `vong-la-mot-ket-qua` (S3) | 2 g 22 · 2 | 2 / 0 (3) | 0 | 133 602 · 74,6 / 8,7 / 16,7 | 27 · 25 = 52 |
| `lo-trinh-chi-viec-phat-trien` (S3b) | 2 g 28 · 2 | 1 / 0 (3) | 0 | 218 795 · 78,3 / 7,0 / 14,7 | 31 · 28 = 59 |

Cộng hai mươi vòng: **42 lượt chấm** (9 vòng một lượt; trung vị làm-xong→quyết-được 2 g 38) · **2 112 737 out-token**
trên 37/42 lượt có `usage-report.md` (chứng-minh-vật 53,0 % · tìm-lỗi 17,1 % · tổng hợp 29,9 %) · **≈ 1 278 phút máy**
(76 664 s) trên cùng 37 lượt · **43 lượt gọi người** (28 trong thiết kế, 15 ngoài), **3 vòng vượt trần** · hạ tầng
đốt **1 lượt chấm** (+2 ca biên) và **2 lượt gọi người**. Phiên chính không đo token. Số chạm: lời ký là một câu gộp
ở mọi vòng có ghi; Cổng Phạm vi ký thật và các lần gọi ngoài thiết kế của DP2, DP4, DP6, G3, A3 không ghi số chạm.

**Đọc số:**

- **Một vòng ăn hơn một phần năm cửa sổ.** `dieu-phoi-lop-mod` dùng 21,8 % out-token và 22,5 % phút máy của cả hai mươi
  vòng qua bảy lượt chấm: lớp «lệnh S4 lọt bộ đọc cú pháp» đổi da ba lần trong vòng (vỏ bọc mang cờ → thân heredoc cho
  trình thông dịch → heredoc kèm chuyển hướng), dừng-vá thu phạm vi. Nghiệm đúng tầng đã ghi hạt giống («S4 tự xưng»),
  không vá thêm bộ phân loại.
- **Ba vòng vượt trần, ba gốc khác nhau:** DP6 do lớp trên; DP4 do hạ tầng — dòng ký dán dài hơn ~800 ký tự bị app
  gói thành khối, lệnh không chạy, hai lượt gọi người cho một chữ «ký» (hạt giống `docs/plans/2026-10-11-hat-giong-dong-ky-vuot-nguong-dan.md`);
  A3 do chọn sửa ngay sáu mục ngoài hợp đồng thay vì tách việc — trả lại sau lượt 1 rồi duyệt lại Cổng Phạm vi
  bằng một lệnh riêng (hồ sơ tự ghi là lượt gọi thứ tư, ngoài thiết kế).
- **A1 chưa chạy sống lần nào:** 38 lượt chấm của 17 hồ sơ có dòng `loai-tac-tu-vang` («agent type
  'feature-loop:cham-lenh' not found») — bản cài `feature-loop` 2.26.0 trong bộ đệm gói không có `agents/`, nên mọi
  lượt đi đường rơi về tác tử mặc định. Không lượt nào bị đốt vì thế. 2.27.0 là số đầu tiên mang `agents/`. **Chỗ cắt
  cho cửa sổ kế** (không mở ô): lượt chấm đầu tiên ở một kho đã cài 2.27.0 mà vẫn có dòng `loai-tac-tu-vang` là
  *sai hợp đồng* của A1 (máy sửa vật), không còn là giới hạn.
- **Dòng 4–5 hở ở hai vòng gói:** DP2 và DP3 không có `usage-report.md` (kể cả trong lịch sử git); `wall_s` trong
  run-log của hai hồ sơ là của làn ghim lại, không phải lượt chấm. Số của hai vòng ấy không đọc được — không ước.

**Điều kiện tin cậy:** (i) đường verdict (finder → refute trong hợp đồng → REJECT) không đổi thành phần. A1 đổi
LOẠI tác tử của chín vai — bộ công cụ, không đổi đề bài một byte — kèm răng hai chiều trong harness (AT1/AT2 đỏ khi
bảng vai sai; AT3: lượt sạch so với bản gỡ bảng vai cho đề bài, phán quyết, run-log bằng nhau); trong thực tế 38
lượt của cửa sổ chạy đường rơi và 4 lượt chạy bản lượt chấm chưa có A1, nên thành phần thật của cả 42 lượt không đổi.
A3 thêm một bên ghi SAU phán quyết PASS (dòng sổ của máy cho Ngoài-n) — không chạm finder, refute hay REJECT. Đầu vào lượt chấm đổi ở ba chỗ có hồ sơ
riêng: một bộ đọc danh sách `evals.yaml` (R1, T3 — 621 hồ sơ ở bảy kho, 0 lệch với kiểu thụt 4), kế hoạch mang sang
thôi mang eval có tệp vừa đổi (`glob-thoat-ngoac`, T3), làn đối chứng chạy một lệnh kit sinh có trần
(`baseline-tran-bo-qua-don`). (ii) Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** — lượt oan duy nhất là hạ tầng
(segfault, dòng 3); hai ca biên là lưới corpus đỏ đúng trên tệp hay sổ của chính hồ sơ, không phải phán quyết sai.
Ngưỡng (a) đếm **0/2**. Dòng 4–5 cắt được, với 2/20 vòng không có số.

**Dự báo năm dòng cho thay đổi của mốc này:**

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | ↓ ở crm | tiếp tục một lệnh và đổi tài khoản không mất việc bỏ những giờ đứng khi phiên đứt (09/10: 37 việc nền dừng; 08/10: hai việc lỡ 5 giờ) |
| 2 | ↓ ở crm | thợ chờ lượt S4 không thành câu hỏi, tự mở hàng kế (DP7); mở và tiếp tục đợt một lệnh thay sáu bước tay (DP2, DP3); khi bật khoá A3, hồ sơ T2 xanh-sạch thôi mời ký (dự báo mời ký 71 → 34 trên đợt `sau-14-10`). Rủi ro ngược: hộp quyền của tác tử Workflow chưa đo — luật 52 giữ |
| 3 | ↓ | tác tử chấm không ghi cây (A1, hiệu lực từ bản cài 2.27.0); làn đối chứng có trần, không giữ khoá s4 nhiều giờ; thẻ > 64 KB không bị cắt; `evals.yaml` sát lề đọc đủ |
| 4 | = / lượt | thành phần lượt không đổi. Làn ghim lại không gọi lại eval model khi đầu vào không đổi (G3) — đó là chi phí model của kho, không phải token S4. Phút Actions của kho ↓ khi gắn `--hang-pr` (C1) — không phải phút máy S4 |
| 5 | = / lượt | trần 480 s của làn đối chứng chỉ rút đường găng khi làn ấy treo |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .`.
**N không tăng so với mốc 2.26.0 (vẫn 1) — dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.26.0 — 09/10/2026

Cửa sổ 2.25.0 → 2.26.0 nằm trong **hai ngày** (08–09/10), có **ba vòng** được ký: `xuat-du-lieu-lo-trinh`
(T2, ký 08/10, PR #285), `lo-trinh-cat-luot` (T2, ký 09/10, PR #289) và `doc-ghi-troi-mang-sang-run-id`
(T3, ký 09/10, PR #284). Kho chờ nhận là `crm` — CHƯA cài 2.25.0 (hạn cứng 14/10 của đợt đang chạy) nên
nhận thẳng 2.26.0 một lần; neo ở hàng `LT1` của `crm/docs/plan/dot-sau-14-10/` (trang lộ trình trong CRM đọc
khối dữ liệu mốc này mang), ở `crm/_acceptance/khung-okr-truoc-r1` (gốc của cắt lượt) và ở đêm 07–08/10 của crm
(gốc của bộ đọc mục mang sang). Mốc đi **làn V**, không dựng răng mới. Hai gói cùng lên `2.26.0`;
`diagram-design` giữ `2.7.1`. Tag `v2.26.0` gắn tại commit gộp PR mốc.

**Vì sao 2.26.0, không 2.25.1:** một khối dữ liệu mới trong trang lộ trình (khuôn `lo-trinh-du-lieu` v1 cho
bản chiếu ngoài kho) và một skill mới (`cat-luot`) — năng lực mới cho kho tiêu thụ.

**Lớp chép CI ĐỔI bốn tệp** (danh sách vẫn 17 tệp): `scripts/lo-trinh.mjs`, `lib/evidence-core.cjs`,
`lib/out-of-contract.cjs`, `scripts/recheck-evidence.cjs`. Diff engine của cửa sổ còn ở
`feature-loop/workflows/acceptance-verify.js`, `scripts/cat-luot.mjs` (mới), `skills/cat-luot/SKILL.md` (mới)
và bốn tài liệu tham chiếu của `skills/acceptance/` (`lo-trinh-du-lieu.md` mới, `lo-trinh-template.json`,
`pham-vi-template.md`, `human-facing-language.md`).

**Một cách đọc `run_id` ở lượt chấm.** #289 và #284 cùng sửa bộ ghi mã lượt chạy của lượt chấm S4, mỗi nhánh
một hàm. Khi gộp #284 sau #289, hai hàm thành MỘT (`docRid`): luật đầy đủ của bên đọc (bỏ đuôi ` # …`, khoảng
trắng, mọi nháy đầu/cuối), áp cho cả mã mang sang lẫn mã ghi run-log. Ca đột biến của #284 đổi kim sang dòng
mới; hồ sơ #284 được ghim lại sau lần gộp đó.

### Thẻ Cổng 2 không còn giấu mục mang sang; run_id rỗng không còn lọt (hồ sơ `doc-ghi-troi-mang-sang-run-id`, T3)

Gốc: crm đêm 07–08/10 (kit 2.24.0). Thẻ Cổng 2 giấu mục ngoài hợp đồng mang sang ba lần (2/7, 1/15, 10/10).
Báo cáo PASS mang `run_id: ""` mà kiểm lại vẫn qua.

- **Bộ đọc thẻ nhận mục mang sang tác tử tự viết** dạng `- **<tiêu đề>** (rN)` (nhãn ngoài dấu sao), chuẩn
  hoá về đúng dạng máy chèn. Bước chèn mục mang sang dùng cùng biểu thức, nên không còn in bản thứ hai. Đo lại
  trên chính kho kit: hai hồ sơ đã ký 03/10 có 1 và 4 mục mà thẻ lúc ký không in ra.
- **`run_id` rỗng:** tác tử trả `""` thì máy đúc mã như khi vắng. Báo cáo cũ mang `run_id` rỗng được gọi tên
  bằng một dòng `NOTE` khi kiểm lại, nhưng không bị chặn: báo cáo đã ký có hình dạng này đang tồn tại ở kho
  tiêu thụ.
- Ai bị ảnh hưởng: mọi kho chạy S4 hoặc dựng thẻ Cổng 2. Không cần làm gì khi cập nhật. Thẻ của hồ sơ cũ có
  thể hiện thêm mục ngoài hợp đồng trước đây bị giấu. Khi đó số `Ngoài-N` (đánh theo vị trí) dịch so với lúc
  ký, nên đọc sổ quyết định cũ theo tiêu đề, không theo số. Kho nào ghim `routing-baseline` thì sinh lại dòng
  của hồ sơ đó. Eval mang sang với `run_id` rỗng sẽ chạy lại thay vì được mang.

### Cắt lượt: bản phạm vi thành hàng lộ trình, răng phủ «mỗi mã ở đúng một chỗ» (hồ sơ `lo-trinh-cat-luot`, T2)

Gốc: crm `_acceptance/khung-okr-truoc-r1` — lộ trình OKR 32 → 62 hàng trong ba ngày, hai lượt cắt tay
một buổi sáng 04/10, bảng phủ chép tay đã cũ, bản phạm vi không có trong git.

- Skill mới `cat-luot`: bản phạm vi (hoặc Core của quét hình thái) → hàng + chân trời theo sáu luật, hai
  dáng `chuoi` · `lan-va`; ghi hàng → chạy răng → xanh mới mở PR.
- `scripts/cat-luot.mjs` (chỉ đọc): răng phủ theo đợt (`dot`), chân trời có lý do, khuôn và ngày/mốc của
  hàng cùng đợt; `--nhip` đo nhịp theo hạng từ hồ sơ đã ký. Khuôn mới `pham-vi-template.md`; khuôn lộ
  trình thêm `dot`, `phu`, `chan_troi`; `kiemKhuon` cờ khi `phu`/`chan_troi` sai kiểu.
- Trang lộ trình: hàng có hồ sơ mang dòng «bước kế: …» suy từ ô bản đồ (phần sửa lát 1 sau phiên nghiệm
  thu 06/10). Kho không khai lộ trình, và kho không hàng nào có hồ sơ: không đổi byte nào.
- Ai bị ảnh hưởng: kho đã khai `lo_trinh.tep` — trang đổi ở hàng có hồ sơ; vẽ lại một lần khi nâng kit.
- Sửa kèm (owner gọi tên ở Cổng Bằng chứng 09/10, ngoài phạm vi đã duyệt): lượt chấm S4 chuẩn hoá mã
  lượt chạy tác tử khai theo đúng luật bên đọc bằng chứng trước khi ghi nhật ký. Tác tử từng trả nguyên
  hai dấu nháy `""`; nhật ký chép nguyên, bên đọc bỏ nháy, hai lệnh cùng trả thế thì chữ ký bị lưới chặn
  oan. Nay mã chỉ có dấu nháy → máy tự đúc mã. Mọi kho: chỉ đổi lượt chấm mới; hồ sơ cũ không đổi.

### Trang lộ trình mang sẵn dữ liệu máy đọc cho bản chiếu ngoài kho (hồ sơ `xuat-du-lieu-lo-trinh`, T2)

Gốc: crm `_acceptance/cap-nhat-tuan-okr` — 23/48 tin chủ kho ở phiên điều phối OKR 23–26/09 là hỏi tiến
độ; owner chốt 08/10 người không dùng git được XEM lộ trình (crm: hàng `LT1`, trang «Lộ trình» trong CRM).

- `LO-TRINH.html` có thêm một khối `<script type="application/json" id="lo-trinh-du-lieu">` theo khuôn
  `lo-trinh-du-lieu` phiên bản 1: mỗi lộ trình — hàng kế + lệnh mở, chỗ cần sửa, tiến độ, từng hàng
  (trạng thái, nhóm tiến độ, hồ sơ nhận, cờ đã dịch, ý định của hàng), mốc, đã bác; cấp trang — hồ sơ
  ngoài kế hoạch. Bộ đọc mẫu khoan dung `docDuLieu` trong `scripts/lo-trinh.mjs`.
- Ai bị ảnh hưởng: kho đã khai `lo_trinh.tep` — trang đổi byte một lần (khối mới); phần người xem
  không đổi. Kho không khai: không đổi gì.
- Làm gì khi nâng: vẽ lại trang một lần (`node scripts/product-map.mjs --root .`) trong PR nâng kit,
  nếu không `--check` đỏ «LO-TRINH.html lệch». Không sửa cấu hình. Bản chiếu đọc tài liệu
  `skills/acceptance/references/lo-trinh-du-lieu.md`.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI: chép lại bốn tệp** — `scripts/lo-trinh.mjs`, `lib/evidence-core.cjs`, `lib/out-of-contract.cjs`,
  `scripts/recheck-evidence.cjs` (theo INIT-CI-COPY-LIST của `acceptance-init`).
- **Máy dev:** cài lại plugin ở MỌI phạm vi trên mỗi máy có phiên của kho, kiểm từng bản ghi cây phụ.
- **Kho đã khai `lo_trinh.tep`:** vẽ lại `LO-TRINH.html` một lần trong PR nâng kit (`node scripts/product-map.mjs
  --root .`), nếu không `--check` đỏ «LO-TRINH.html lệch» (khối dữ liệu mới, và dòng «bước kế» ở hàng có hồ sơ).
- **Thẻ Cổng 2 của hồ sơ cũ** có thể hiện thêm mục ngoài hợp đồng trước đây bị giấu; số `Ngoài-N` khi đó dịch so
  với lúc ký — đọc sổ quyết định cũ theo tiêu đề. Kho ghim `routing-baseline` thì sinh lại dòng của hồ sơ đó.
- **crm, theo thứ tự** (nhận thẳng 2.26.0, bỏ qua 2.25.0 — mọi ghi chú nhận của 2.25.0 vẫn áp):
  1. **Khi nào cài:** SAU hạn cứng 14/10 của đợt đang chạy, TRƯỚC khi mở hàng đầu tiên của đợt `sau-14-10`
     (`crm/docs/plan/dot-sau-14-10/README.md`: «gộp và cài cùng phiên bản trước khi mở đợt»). Không đổi engine
     dưới chân một vòng đang chạy tới hạn.
  2. Chép bốn tệp lớp CI ở trên; cài lại plugin gốc + mọi cây phụ.
  3. Khai `long_running: 45` cho `tro-ly-okr-bo-final-output/E6` và `E7` (từ 2.25.0; và mọi eval gọi model chạy
     dài khác). E6/E7 đã có trong `feature_loop.model_evals` nên tự chạy riêng sau suite.
  4. Vẽ lại `LO-TRINH.html` (crm khai `lo_trinh.tep`) trong cùng PR nâng kit.
  5. **Đo trước → sau trên crm** (tiền lệ `docs/findings/2026-09-23-nang-sau-kho-len-2-18-1.md`): trên cùng một
     cây, chạy lưới trước-merge và thẻ của các hồ sơ đang mở dưới 2.24.0 rồi 2.26.0 — phán quyết từng hồ sơ phải
     bằng nhau, TRỪ chỗ mốc hứa đổi: thẻ Cổng 2 hiện thêm mục mang sang từng bị giấu, và dòng `NOTE` khi kiểm lại
     báo cáo mang `run_id` rỗng. Khác ở chỗ nào khác là tín hiệu cần đọc.
  6. **Khối dữ liệu lộ trình có từ 2.26.0 — hàng `LT1` dùng được** (điều kiện mở của LT1 là kit ≥ 2.26).

**Giới hạn đã khai** (owner định tuyến ở Cổng Bằng chứng của từng vòng — đủ ở ba hợp đồng và
`docs/research/known-limits-ledger.tsv`): `xuat-du-lieu-lo-trinh` 10 hàng sổ · `lo-trinh-cat-luot` 13 mục ngoài
hợp đồng + 3 điểm yếu đo trong hợp đồng · `doc-ghi-troi-mang-sang-run-id` 6 hàng sổ (một hạt giống
`docs/plans/2026-10-09-hat-giong-carry-run-id-rong-tach-cap.md`).

**Năm dòng số của luật (c)** — ba vòng (giờ VN; nguồn: giờ commit `contract.md`/`evidence-report.md`,
`usage-report.md`, `decisions.jsonl`, `run-log.jsonl` của hồ sơ; ba khối token theo khuôn 2.25: chứng-minh-vật =
machine+judge+baseline · tìm-lỗi = review+refute · tổng hợp = triage+capture+synthesize):

| Dòng | `xuat-du-lieu-lo-trinh` (T2) | `lo-trinh-cat-luot` (T2) | `doc-ghi-troi-mang-sang-run-id` (T3) |
|---|---|---|---|
| Làm-xong→quyết-được | `implemented` 08/10 15:51 → ký 18:32 ≈ **2 giờ 41 phút**, hai lượt chấm (≈ 121 phút máy); chờ chữ ký sau lượt xanh 24 phút; **2 lượt chấm** | `implemented` 09/10 00:21 → ký 11:57 ≈ **11 giờ 36 phút**, gồm ≈ 7 giờ 25 phút qua đêm từ lượt 2 PASS tới lúc owner định tuyến; bốn lượt chấm (≈ 117 phút máy), một lần sửa bộ máy chấm trong vòng, một lượt vượt trần; chờ chữ ký sau lượt xanh cuối 70 phút; **4 lượt chấm** | `implemented` 08/10 23:25 → ký 09/10 06:36 ≈ **7 giờ 10 phút**, ba lượt chấm (≈ 93 phút máy); chờ chữ ký sau lượt xanh 5 giờ 12 phút qua đêm; **3 lượt chấm** |
| Lượt gọi người / vòng (trần T2 3 · T3 4) | Trong thiết kế **1** — ký Cổng Bằng chứng (Cổng Phạm vi làn V). Ngoài thiết kế **0**. 1 chạm | Trong thiết kế **1** — ký Cổng Bằng chứng. Ngoài thiết kế **3** — lần mời ký đầu sau lượt 2 bị lưới chặn (lượt gọi bị hạ tầng đốt) · chọn «sửa trong vòng» · cho chấm lượt 4 vượt trần. **Tổng 4 — VƯỢT trần T2 3.** Số chạm của hai lượt sau không ghi trong hồ sơ | Trong thiết kế **3** — Cổng Phạm vi (ký thật) · Gate 1.5 · Cổng Bằng chứng. Ngoài thiết kế **0**. Tổng 3 ≤ trần T3 4; 1 chạm ở hai lượt sau, lượt đầu không ghi |
| Vòng bị hạ-tầng-kit đốt lượt chấm | **0** — lượt 1 REJECT vì ba lỗi trong hợp đồng (vật và thước) | **2** — lượt 2 PASS vô hiệu: bộ ghi chép nguyên mã `""` tác tử trả vào run-log, bên đọc bỏ nháy, lưới chặn chữ ký · lượt 3 REJECT oan: bốn ca đối chiếu cả kho đọc báo cáo lượt 2 còn mang mã hỏng | **1** — lượt 2 REJECT chỉ vì ca GL03 so từng byte dòng run-log có cả `wall_s` (chạy riêng thì xanh; #284 sửa) |
| Token máy / vòng (out-token S4) · chứng-minh-vật / tìm-lỗi / tổng hợp | **73 575** · 49/19/32 % (39 507 · 34 068) | **139 940** · 45/21,5/33,5 % (43 134 · 34 063 · 27 090 · 35 653) | **93 057** · 53,5/17,5/29 % (29 137 · 29 715 · 34 205) |
| Phút máy / lượt chấm | 26 và 95 phút (1 565 s · 5 679 s — lượt 2 có một mảnh suite chạy 4 240 s, hồ sơ không ghi nguyên nhân), tổng ≈ 121 phút | 34 · 26 · 30 · 27 phút, tổng ≈ 117 phút (6 997 s) | 30 · 33 · 30 phút, tổng ≈ 93 phút (5 551 s) |

Cộng ba vòng: 306 572 out-token, ≈ 330 phút máy, 9 lượt chấm, 3 lượt bị hạ tầng đốt. Phiên chính không đo token.
Ngoài lượt chấm: X1 tốn hai lượt ghim lại (≈ 22 phút mỗi lượt, gộp main sau 2.25.0 rồi sau #288), L2 một lượt
(≈ 22 phút, gộp main sau X1), #284 một lượt (gộp main sau L2, hợp hai hàm đọc `run_id`).

**Đọc số:** dòng 2 vượt trần ở L2 do hạ tầng kit — hai trong ba lượt gọi ngoài thiết kế sinh từ lượt 2 bị vô hiệu
(bộ ghi `run_id` lệch bên đọc). Đúng lớp `doc-ghi-troi-mang-sang-run-id` cùng chữa ở phía mang sang; mốc này gộp
hai nửa thành một luật. Chỗ cắt cho cửa sổ kế: không mở ô — A1 (tác tử chấm không sửa mã) đã là hàng kế trên lộ
trình kit.

**Điều kiện tin cậy:** (i) không đổi thành phần đường verdict — diff của workflow lượt chấm nằm ở làn máy ghi
sổ (chuẩn hoá `run_id` trước khi vào run-log; eval mang sang có `run_id` rỗng thì chạy lại) và ở bước máy chèn
mục mang sang (nhận dạng nhãn `(rN)` ngoài dấu sao); không chạm finder, refute trong hợp đồng hay luật REJECT.
Mốc này CHẠM `lib/` (khác 2.25): `evidence-core.cjs` thêm một cờ `NOTE` cho khối eval có `run_id` rỗng — không
tính vào thất bại, mức chặn bằng chứng không đổi; `out-of-contract.cjs` đọc thêm dạng nhãn ngoài dấu sao — đổi
đầu vào của lưới «mục chưa định tuyến» và thẻ Cổng 2 (có thể lộ thêm mục), không đổi đường verdict S4.
(ii) Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** — ba lượt oan đều là hạ tầng (dòng 3); ngưỡng (a) đếm
**0/2**. Dòng 4–5 cắt được.

**Dự báo năm dòng cho thay đổi của mốc này:**

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | ↓ ở crm | lượt chấm không còn vô hiệu vì mã lượt chạy lệch bên đọc; người ký không phải hỏi lại mục mang sang bị giấu |
| 2 | ↓ ở crm | trưởng phòng ban xem lộ trình trong CRM (LT1) thay vì hỏi chủ kho; lượt cắt kế hoạch chạy bằng skill thay cho buổi cắt tay |
| 3 | ↓ | đúng lớp L2 và #284 chữa — ba lượt của cửa sổ này mất vì nó |
| 4 | = / lượt, ↓ / vòng | không đổi thành phần lượt; ít lượt bị đốt hơn |
| 5 | = / lượt | không đổi đường găng của lượt |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .`.
**N không tăng so với mốc 2.25.0 (vẫn 1) — dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.25.0 — 09/10/2026

Cửa sổ 2.24.0 → 2.25.0 nằm trong **ba ngày** (07–09/10), có **hai vòng** được ký cùng ngày 07/10:
`luot-sua-giu-du-dem-dung` (T2, PR #278) và `lenh-dai-chay-rieng` (T2, PR #279). Ngoài hồ sơ: lộ trình
của kit `docs/plans/lo-trinh-kit.json` (#281, #282, chỉ tài liệu) và ô Cổng Đáng `xuat-du-lieu-lo-trinh`
(#283, chỉ hồ sơ — vật của nó, PR #285, CỐ Ý để sang mốc sau). Kho chờ nhận là `crm`, neo ở hai hồ sơ crm:
`tro-ly-okr-bo-final-output` (bốn lượt chấm đốt bởi hạ tầng kit) và `don-okr-nhap-sai` (lượt sửa làm rụng
ba mục ngoài hợp đồng); `crm/docs/plan/dot-sau-14-10/README.md` ghi «gộp và cài cùng phiên bản trước khi
mở đợt». Mốc đi **làn V**, không dựng răng mới. Hai gói cùng lên `2.25.0`; `diagram-design` giữ `2.7.1`.
Tag `v2.25.0` gắn tại commit đóng hồ sơ mốc sau khi gộp.

**Vì sao 2.25.0, không 2.24.1:** một khoá eval mới (`long_running`) và thứ tự chạy mới cho eval trong
`feature_loop.model_evals` — hành vi mới ở lượt chấm.

**Lớp chép CI KHÔNG đổi** — không tệp nào trong INIT-CI-COPY-LIST đổi từ 2.24.0 (danh sách vẫn 17 tệp);
diff engine của cửa sổ chỉ ở `feature-loop/` (workflow lượt chấm, `s4-args`, `carry-plan`, `thuoc-vat`,
`lan-khoa`, SKILL), hai tài liệu tham chiếu của `skills/acceptance/` và một dòng chú thích khuôn của
`acceptance-init`.

### Lượt chấm S4 không còn bị lệnh dài và eval nặng đốt (hồ sơ `lenh-dai-chay-rieng`, T2)

Gốc: crm `_acceptance/tro-ly-okr-bo-final-output`, 07/10 — bốn lượt chấm mất vì hạ tầng kit: hai lượt
BLOCKED vì tác tử đọc «lệnh bị đẩy sang nền ở 600 s» thành «bị giết», hai lượt REJECT vì eval gọi model
dựng `eve dev` cùng lúc với một ca suite canh đúng tiến trình đó.

- **Khoá eval mới `long_running: <phút>`** (số nguyên 1–240, thời lượng tối đa dự kiến; chỉ eval
  `test`/`script`). Lượt chấm tự chạy lệnh nền, ghi nhật ký ở `.acceptance-runs/<slug>/s4-lenh-dai/`
  (kết bằng `__EXIT=<n>`), chờ bằng lệnh máy sinh; quá số phút → dừng cả cây tiến trình (TERM rồi KILL), eval BLOCKED. Máy đọc dấu «chưa xong»/«quá hạn» ở
  đuôi lệnh chờ — tác tử khai «exit 0» khi lệnh còn chạy không thành PASS. Lượt cùng round chạy lại có
  nhật ký tên mới, không đọc kết quả của lượt trước (lệnh dài của lượt cũ bị cắt ngang có thể còn chạy chồng —
  giới hạn đã khai).
  Thước không cần tự ghi nhật ký. Giá trị sai → `s4-args` dừng gọi tên eval.
- **Eval trong `feature_loop.model_evals` chạy riêng** ở S4: tuần tự, SAU mọi lệnh máy khác (eval song
  song và chuỗi suite) — như làn ghim lại đã làm. Đọc bằng bộ đọc hẹp mà làn ghim lại cũng gọi; `model_evals` sai dạng giờ
  cũng dừng `s4-args` (trước chỉ dừng làn) — khoá CHỈ của làn ghim lại sai giá trị thì không.
- **Luật TOOL-KILL thêm một dòng:** «chuyển sang nền» không phải «bị giết» — chờ tới dòng `__EXIT=`,
  tối đa `long_running` hoặc 30 phút; quá thì BLOCKED với lý do chỉ việc cần làm.
- **Khoá vắng = như 2.24.0:** kho không khai `long_running` lẫn `model_evals` nhận prompt và thứ tự
  lệnh bằng hệt 2.24.0 (đo bằng vi phân với tag `v2.24.0`).
- **crm khi nhận:** khai `long_running: 45` cho `tro-ly-okr-bo-final-output/E6`, `E7` (và mọi eval model
  dài khác); E6/E7 đã có trong `model_evals` nên tự chạy sau suite.

### Lượt sửa giữ đủ, đếm đúng (hồ sơ `luot-sua-giu-du-dem-dung`, T2)

Gốc: crm, hồ sơ `don-okr-nhap-sai`, S4 lượt 2 ngày 07/10 trên 2.24.0 — ba lỗ, cả ba tái hiện được
trên dữ liệu crm.

- **Mục ngoài hợp đồng của lượt trước không còn rụng.** Trước đây mục nằm trên tệp mà lượt sửa có chạm
  bị bỏ khỏi carry (giả định «lượt sau tự tìm lại» — sai: tìm lỗi không tất định), nên nó biến mất khỏi
  thẻ Cổng Bằng chứng; crm mất ba mục và vá tay. Nay mọi mục ngoài hợp đồng đều mang sang; mục trên tệp
  bị chạm mang nhãn «(r<N> · tệp đã đổi)». Bản findings do MÁY chèn mục carry, không trông vào tác tử tổng
  hợp; mục chỉ được coi là đã in khi cùng tệp và tiêu đề bằng đúng hoặc mang nhãn «(r…)» — một mục
  mới cùng tệp có tên dài hơn không nuốt được mục cũ.
- **Eval ui-check carry giữ ảnh và mô tả của lượt gốc.** Trước đây khối carry cố ý bỏ `screenshot:` /
  `observed:` nên thẻ báo «Bằng chứng lớp nhìn-thấy: KHÔNG có» dù khung còn nguyên. Nay `s4-args` đọc
  khối của báo cáo lượt trước — chỉ khi cùng `run_id`, ảnh còn trên đĩa (đường tương đối hồ sơ hay
  đường tuyệt đối — crm có cả hai), mô tả thực chất — và workflow
  chép ba trường vào khối carry. Thiếu một điều kiện → không chép, một dòng stderr nói vì sao; thẻ báo
  «không có» là đúng sự thật.
- **Thước-vật không đếm nội dung nhập từ nhánh nền.** Gộp nhánh nền vào nhánh của vòng từng làm
  `thuoc-vat.mjs` đếm cả commit và tệp của hồ sơ khác (crm: vật +1780/−12 → +38/−11 khi đếm đúng; nhát
  2 → 0). Cha thứ hai của merge mà không có mốc sàn làm tổ tiên = nền, không đếm; nhánh con của chính
  vòng (worktree `execute-parallel`) vẫn đếm. `--giua-hai-luot` cùng bộ lọc.
- **Kho không gặp ba ca này:** không đổi gì — kho không merge từ nền giữ từng byte đầu ra thước-vật;
  args đời cũ (không trường khung, không `tepDoi`) chạy y như trước.
- **Giới hạn đã khai:** tệp mà cả vòng lẫn nền cùng sửa được đếm bằng cộng từng commit của vòng thay vì
  số ròng (git 2.37 chưa có `merge-tree --write-tree`) — một dòng thêm rồi xoá trong vòng đếm hai lần.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI: không chép gì** — 17 tệp giữ nguyên như 2.24.0.
- **Máy dev:** cài lại plugin ở MỌI phạm vi trên mỗi máy có phiên của kho, kiểm từng bản ghi cây phụ.
- **crm, theo thứ tự:**
  1. **Khi nào cài:** SAU hạn cứng 14/10 của đợt đang chạy, TRƯỚC khi mở hàng đầu tiên của đợt
     `sau-14-10` (`crm/docs/plan/dot-sau-14-10/README.md`: «gộp và cài cùng phiên bản trước khi mở đợt»).
     Không đổi engine dưới chân một vòng đang chạy tới hạn.
  2. Khai `long_running: 45` cho `tro-ly-okr-bo-final-output/E6` và `E7` (và mọi eval gọi model chạy dài
     khác). E6/E7 đã có trong `feature_loop.model_evals` nên tự chạy riêng sau suite — không khai thêm.
  3. **Đo trước → sau trên crm** khi nhận (tiền lệ `docs/findings/2026-09-23-nang-sau-kho-len-2-18-1.md`):
     trên cùng một cây, chạy lưới trước-merge và thẻ của các hồ sơ đang mở dưới 2.24.0 rồi 2.25.0 —
     phán quyết từng hồ sơ phải bằng nhau. Mốc này không đổi lưới trước-merge nên khác nhau ở đâu là
     tín hiệu cần đọc, không phải hành vi mới được hứa.

**Giới hạn đã khai** (owner định tuyến ở Cổng Bằng chứng 07/10 — đủ ở hai hợp đồng, hai design doc và
`docs/research/known-limits-ledger.tsv`):

- `luot-sua-giu-du-dem-dung` (1 mục + 1 hạt giống): `s4-args` tự kiểm «mô tả khung đủ dài» bằng luật
  riêng (≥ 20 ký tự) thay vì luật của bộ kiểm bằng chứng — dòng mẫu chưa điền được mang sang rồi bị chặn
  rõ ở bước kiểm, không kết quả sai nào lọt · tệp mà cả vòng lẫn nền cùng sửa đếm bằng cộng commit thay
  vì số ròng. Ba mục mở hợp đồng mới ghi hạt giống `docs/plans/2026-10-07-hat-giong-carry-finding-sau-luot-sua.md`.
- `lenh-dai-chay-rieng` (2 mục ở Cổng Bằng chứng + phần thu phạm vi sau lượt 4): lượt chấm bị cắt ngang
  khi lệnh dài còn chạy thì lệnh của lượt cũ chạy chồng lượt mới (kết quả không lẫn — nhãn lượt) · ca đo
  nhận tiến trình mẫu theo dòng lệnh, có thể giết nhầm mẫu của bản tệp ca chạy song song · ca đo đọc mọi
  lỗi `ps` thành «đã chết». Thêm từ design doc: suite chưa khai được `long_running` (vẫn chia mảnh) ·
  ui-check và baseline không chạy riêng · bộ đọc `paths` của carry-plan chỉ nhận dạng một dòng `[...]`
  (dạng khối → chạy lại toàn bộ, phía an toàn) · chưa có ca tự động dưới zsh.
- **Một ca đo của cửa sổ ghim vào mục «Chưa phát hành» của tệp này** (AC-10 của `luot-sua-giu-du-dem-dung`)
  — sẽ đỏ ngay ở lần cắt số này. Mốc sửa ca đo, không sửa hồ sơ đã ký: nay nó đọc phần CHANGELOG mới hơn
  số ở mốc gốc của chính ca (đọc từ manifest tại `7b1afe1e`). Hình dạng 7 của lớp «thước ghim vào thứ sẽ
  đổi».

**Năm dòng số của luật (c)** — hai vòng (giờ VN; nguồn: giờ commit `contract.md`/`evidence-report.md`,
`usage-report.md` của hồ sơ):

| Dòng | `luot-sua-giu-du-dem-dung` (T2) | `lenh-dai-chay-rieng` (T2) |
|---|---|---|
| Làm-xong→quyết-được | `implemented` 10:23 → ký 14:08 ≈ **3 giờ 45 phút**, gồm hai lượt chấm (≈ 128 phút máy, lượt 1 vô hiệu) và một lần nâng phạm vi; chờ chữ ký sau lượt xanh 4 phút; **2 lượt chấm** | `implemented` 09:23 → ký 16:16 ≈ **6 giờ 53 phút**, gồm bảy lượt chấm (≈ 201 phút máy), vượt trần ba lượt có owner duyệt, một lần thu phạm vi; chờ chữ ký sau lượt xanh 34 phút; **7 lượt chấm** |
| Lượt gọi người / vòng (trần T2 3) | Trong thiết kế **1** — ký Cổng Bằng chứng (Cổng Phạm vi làn V, cửa veto mở). Ngoài thiết kế **1** — owner «nâng» phạm vi sau lượt 1 (AC-11, AC-12). 1 chạm mỗi lượt | Trong thiết kế **1** — ký Cổng Bằng chứng. Ngoài thiết kế **2** — cho chấm lượt 4 vượt trần · chọn thu phạm vi ở điểm dừng-vá sau lượt 4. 1 chạm mỗi lượt |
| Vòng bị hạ-tầng-kit đốt lượt chấm | **1** — lượt 1 vô hiệu: khung Workflow chuyển nguyên văn yêu cầu gốc của phiên («sửa + thêm test») cho mọi tác tử chấm, hai tác tử tự sửa mã và commit; thước-vật bắt «cây đổi», máy hoàn lại | **3** — lượt 1 REJECT chỉ vì mảnh suite `mjs:1/3` đỏ không tái hiện · lượt 2 BLOCKED (tác tử suite hooks chết; sổ known-limits thiếu hàng của chính hồ sơ) · lượt 6 BLOCKED (tác tử mảnh `mjs:1/3` chết không nộp kết quả). Lượt 3–5 REJECT vì vật và thước thật |
| Token máy / vòng (out-token S4) · chứng-minh-vật / tìm-lỗi / tổng hợp | **134 337** · 60/17/23 % (97 542 · 36 795 theo lượt — lượt vô hiệu chiếm 73 %) | **264 299** · 60/13/27 % (51 718 · 43 033 · 37 155 · 35 417 · 41 638 · 24 870 · 30 468) |
| Phút máy / lượt chấm | 100 và 28 phút (6 018 s · 1 679 s), tổng ≈ 128 phút | 31 · 27 · 36 · 27 · 27 · 27 · 26 phút, tổng ≈ 201 phút (12 076 s) |

Phiên chính không đo token. Ngoài lượt chấm, `lenh-dai-chay-rieng` tốn thêm một lượt ghim lại sau chữ ký
(ca LN2 đỏ dưới bash 5 trên CI, cộng gộp `main` mang #278).

**Điều kiện tin cậy:** (i) không đổi thành phần đường verdict — diff của workflow lượt chấm nằm ở làn máy
(chạy nền, nhóm chạy-riêng, máy đọc dấu chưa-xong/quá-hạn) và ở bước tổng hợp (máy chèn mục carry);
không chạm finder, refute trong hợp đồng hay luật REJECT, không chạm `lib/`. (ii) Lượt chấm sai do
phép-đo-tự-dối giữa hai mốc: **0** — lượt 1 REJECT oan của `lenh-dai-chay-rieng` là mảnh suite chập chờn
(hạ tầng, đếm ở dòng 3), không phải phép đo tự dối; ngưỡng (a) đếm **0/2**. Dòng 4–5 cắt được.

**Dự báo năm dòng cho thay đổi của mốc này:**

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | ↓ ở crm | hồ sơ có eval dài không còn mất lượt vì lệnh bị đọc thành «bị giết»; lượt sửa không còn phải vá tay mục rụng |
| 2 | ↓ ở crm | mục ngoài hợp đồng không biến mất khỏi thẻ nên người không phải hỏi lại «mục kia đâu» |
| 3 | ↓ | đúng lớp `lenh-dai-chay-rieng` chữa — crm mất bốn lượt vì nó |
| 4 | ↓ / vòng | ít lượt bị đốt hơn; mỗi lượt không đổi |
| 5 | ↑ nhẹ / lượt, ↓ / vòng | eval chạy-riêng tuần tự sau suite kéo dài đường găng của lượt; ít lượt bị đốt hơn |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .`.
**N không tăng so với mốc 2.24.0 (vẫn 1) — dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.24.0 — 06/10/2026

Cửa sổ 2.23.0 → 2.24.0 nằm trong **một ngày** (06/10), có **hai vòng** được ký: `loc-paths-dong-mac-dinh`
(T3, PR #271) và `eval-thay-boi-co-chung` (T3, PR #272). Ngoài hồ sơ: ô `lo-trinh-cat-luot` mở và qua
Cổng Đáng (#274, #275). Kho chờ nhận là `crm`, neo ở hai hồ sơ crm: `go-khoa-goc-nhin` (bật
`stale_scope: paths` kèm lưới tạm `kiem-paths-dong.mjs`) và `gop-y-dung-cho` (25 eval máy đã ký ở năm hồ
sơ mất vật đo, làn ghim lại chết ở luật hai vế). Mốc đi **làn V**, không dựng răng mới. Hai gói cùng lên
`2.24.0`; `diagram-design` giữ `2.7.1`. Tag `v2.24.0` gắn tại commit ký mốc sau khi gộp.

**Vì sao 2.24.0, không 2.23.1:** một trường mới trong khuôn `evals.yaml` (`superseded_by`), một hậu tố mới
trên dòng `sha:` của mục Re-pin, và bộ lọc paths đổi kết luận trên kho đã bật khoá — hành vi mới.

### Bộ lọc hoá cũ theo paths đóng mặc định (hồ sơ `loc-paths-dong-mac-dinh`, T3)

- `risk_tiers.stale_scope: paths` chỉ bớt tệp khi MỌI mục `paths` của hồ sơ chứng được trên danh sách tệp git của bản đang kiểm; thư mục viết trơn có thật hiểu là cả thư mục. Mục lạ (`./`, `/` cuối, khoảng trắng, glob khớp thư mục) hay mục không trỏ tới tệp nào → hồ sơ giữ luật cũ, NOTE gọi tên mục và mã lý do (GUIDE §7.1). Hết ca cổng xanh mà sai của 2.21–2.23 (thư mục trần làm bộ lọc bỏ qua mọi tệp bên trong).
- Làn ghim lại đọc `paths` của ô ngoài làn máy bằng cùng bộ đọc và bộ phân loại của lib; danh sách `evals_not_machine_touched` chỉ có thể THÊM id so với trước (dòng trống, chú thích, thư mục trần, mục lạ nay được thấy).
- **Kho không bật khoá:** lưới trước-merge không đổi byte nào.
- **crm khi nhận:** gỡ lưới tạm `scripts/kiem-paths-dong.mjs` và bước CI «Paths đóng mặc định» trong `.github/workflows/acceptance.yml`; trước khi gỡ, chạy cả hai trên cùng cây — mọi mục lưới báo LỖI phải là mục bộ lọc từ chối, trừ thư mục viết trơn có thật (bộ lọc nhận như cả thư mục).

### Eval thay bởi hồ sơ đã ký (hồ sơ `eval-thay-boi-co-chung`, T3)

- Ô `test`/`script` khai `status: not-run` mang thêm `superseded_by: <hồ sơ thay>#AC-<n>` (khuôn ở GUIDE
  §7.1). Luật hai vế nhận ô đó — thay vì báo «hai vế mâu thuẫn» — khi máy chứng được ở CÂY ĐANG KIỂM: hồ sơ
  thay có chữ ký người (`signed-off`) và chưa nghỉ · **hồ sơ thay tự nêu thẻ `<slug cũ>/<id cũ>`** trong
  hợp đồng hoặc design doc của nó (bắt tay hai đầu) · AC được trỏ có trong hợp đồng thay và còn eval có mã
  thoát trong báo cáo đã ký của nó. Gãy điều nào → vẫn xung đột, thông điệp gọi tên điều gãy (chín mã lý do,
  GUIDE §7.1).
- Làn ghim lại, `recheck-evidence.cjs` và `pre-merge-check.sh` gọi chung một hàm; bên đọc kiểm lại chuỗi
  ở MỌI lượt — hồ sơ thay sau này nghỉ hay lùi trạng thái thì xung đột quay lại.
- Pin nói ra: dòng `sha:` của mục Re-pin nối ` · thay bởi hồ sơ đã ký: <E>→<hồ sơ>#<AC>` (vắng khi không có
  ô thay bởi); dòng JSON không thêm khoá.
- **Kho không khai trường mới:** lưới trước-merge và recheck giống từng byte bản trước (đo trên 110 hồ sơ của
  kit). Bộ máy cũ thấy con trỏ thì vẫn chặn — hướng an toàn.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI ĐỔI ba tệp:** `lib/evidence-core.cjs`, `scripts/pre-merge-check.sh`,
  `scripts/recheck-evidence.cjs` — chép lại theo INIT-CI-COPY-LIST (danh sách vẫn 17 tệp; luật thay bởi
  đọc thêm `lib/ac-line.cjs` và `lib/workspace-record.cjs`, cả hai đã có trong danh sách).
- **Máy dev:** cài lại plugin ở MỌI phạm vi trên mỗi máy có phiên của kho, kiểm từng bản ghi cây phụ.
- **crm, theo thứ tự:**
  1. Khai `superseded_by` cho 25 eval máy ở năm hồ sơ cũ (`the-gop-y-okr`, `khung-tao-okr-nhu-deal`,
     `tro-ly-okr-de-xuat`, `va-tro-ly-okr-sau-thu`, `nen-kara`) theo bảng `BANG-THAY-THE` của design doc
     `gop-y-dung-cho` — bảng đó đã nêu đủ thẻ `<hồ sơ>/<eval>` mà điều kiện bắt tay đòi; rồi ghim lại năm
     hồ sơ bằng một lượt làn. 11 eval ngoài làn máy của bảng không cần con trỏ.
  2. Gỡ lưới tạm `scripts/kiem-paths-dong.mjs` (kể cả nhánh «ĐÃ THAY» đọc bảng thay thế) và bước CI «Paths
     đóng mặc định» trong `.github/workflows/acceptance.yml`; trước khi gỡ, chạy lưới tạm và bộ lọc mới trên
     cùng cây — mọi mục lưới báo LỖI phải là mục bộ lọc từ chối, trừ thư mục viết trơn có thật.

**Giới hạn đã khai** (owner định tuyến ở Cổng Bằng chứng — đủ ở hai hợp đồng và
`docs/research/known-limits-ledger.tsv`):

- `loc-paths-dong-mac-dinh` (5 mục + 1 hạt giống): kho không bật khoá mà bộ máy cài cũ hơn làn thì dòng ghim
  lại vắng danh sách ô ngoài làn máy bị chạm · cùng cấu hình, bộ máy trước 2.21 ghi sai «không khai paths» ·
  hai ca của chân trước-merge không phân biệt «bộ lọc nhận» với «rơi về luật cũ» · ô D6 dùng tên tệp chưa qua
  ngoặc git. Hạt giống `2026-10-06-hat-giong-ma-ly-do-rut-tu-ben-phat.md`: bộ kiểm tài liệu đối chiếu mảng
  mã khai báo, không đối chiếu chỗ phát mã.
- `eval-thay-boi-co-chung` (8 mục, ký sau dừng-vá lượt 2): phép đếm tổng của ma trận từ chối cộng một hằng ·
  ma trận neo vào `THAY_BOI_LY_DO` viết tay mà `chungThayBoi` không đọc — **cùng hình dạng với hạt giống của
  vòng kia** · hồ sơ thay đã được thực tế đóng nhận lý do «chưa ký» thay vì «đã khép» (chặn đúng, sai tên) ·
  năm mục độ chặt bộ kiểm (đối chứng dương trên bản sao, chiều đỏ của nhánh bốn đối số, đối chứng trước-merge
  của T05, mô tả E2 lệch số hàng). Không mục nào mở đường né đo.
- Lỗi thẻ giấu mục mang hậu tố ` (r<n>)` gặp lần 3 ở `eval-thay-boi-co-chung` (chuẩn hoá tay như 2.23.0);
  ngưỡng hạt giống `2026-10-03-hat-giong-bo-doc-ngoai-hop-dong-bo-dau-mang-sang.md` đã chạm, chưa mở ô (đóng
  băng meta-work) — chỗ cắt cho cửa sổ kế.

**Năm dòng số của luật (c)** — hai vòng (giờ VN; nguồn: giờ commit `contract.md`/`evidence-report.md`,
`usage-report.md` của hồ sơ):

| Dòng | `loc-paths-dong-mac-dinh` (T3) | `eval-thay-boi-co-chung` (T3) |
|---|---|---|
| Làm-xong→quyết-được | `implemented` 18:15 → ký 19:45 ≈ **1 giờ 30 phút**, gồm hai lượt chấm (≈ 81 phút máy); **2 lượt chấm** | `implemented` 18:29 → ký 20:04 ≈ **1 giờ 35 phút**, gồm hai lượt chấm (≈ 75 phút máy) và một điểm dừng-vá; chờ chữ ký sau `verified` 5 phút; **2 lượt chấm** |
| Lượt gọi người / vòng (trần T3 4) | Trong thiết kế **4** — Cổng Đáng · Cổng Phạm vi · Cổng 1.5 · ký Cổng Bằng chứng. Ngoài thiết kế: không đọc được từ kho (phiên khác) | Trong thiết kế **3** — Cổng Phạm vi · Cổng 1.5 · ký Cổng Bằng chứng (dừng-vá trình cùng lượt ký); Cổng Đáng ghi hộ từ câu giao việc. Ngoài thiết kế **1** — máy hỏi bật tự sửa CI ở S5. 1 chạm mỗi lượt. Owner tự gọi thêm: đối chiếu kit mới nhất trước khi duyệt, lệnh gộp |
| Vòng bị hạ-tầng-kit đốt lượt chấm | **0** — lượt 1 REJECT vì lưới «chỉ thêm» bắt dòng gọi bộ lọc bị sửa (phép đo thật) | **0** lượt chấm. Đường nền đầu vòng đỏ giả hai lần do máy (ghi tệp lúc suite chạy · tạo sẵn thư mục hồ sơ); CI `tests` đỏ một lần vì runner không mở được Chrome, chạy lại xanh |
| Token máy / vòng (out-token S4) · chứng-minh-vật / tìm-lỗi / tổng hợp | **60 931** · 64/10/26 % (34 554 · 26 377 theo lượt) | **77 091** · 40/35/25 % (41 214 · 35 877 theo lượt) |
| Phút máy / lượt chấm | 54 và 27 phút (3 237 s · 1 633 s), tổng ≈ 81 phút | 50 và 26 phút (2 981 s · 1 538 s), tổng ≈ 75 phút |

Phiên chính không đo token. Ngoài lượt chấm, `eval-thay-boi-co-chung` tốn thêm một lượt ghim lại sau chữ ký
(30 phút, 21 lệnh) vì hồ sơ đã ký `ra-co-ten-lam-va-trao` bị kéo vào diff (khai tệp ca vào khối gạch) và vì
gộp `main` mang thay đổi thư viện của vòng kia.

**Điều kiện tin cậy:** (i) không đổi thành phần đường verdict — diff cửa sổ ở engine chạm luật hai vế và bộ
lọc paths (`lib/evidence-core.cjs`), hai bên đọc (`recheck-evidence.cjs`, `pre-merge-check.sh`), làn ghim
lại, thân `acceptance-init` và SKILL feature-loop; KHÔNG chạm `acceptance-verify.js`, `s4-args.mjs`,
`lib/nhan-canh-gay.cjs`. (ii) Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** — ngưỡng (a) đếm **0/2**.
Dòng 4–5 cắt được.

**Dự báo năm dòng cho thay đổi của mốc này:**

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | ↓ ở crm | năm hồ sơ mất vật đo ghim lại được thay vì treo; bộ lọc paths giữ phần tiết kiệm mà không cần lưới tạm |
| 2 | ↓ ở crm | không còn phải quyết tay «hồ sơ này chôn hay để đỏ» cho từng hồ sơ cũ |
| 3 | = | — |
| 4 | = | không chạm lượt chấm S4 |
| 5 | = | — |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .`.
**N không tăng so với mốc 2.23.0 — dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.23.0 — 06/10/2026

Cửa sổ 2.22.0 → 2.23.0 kéo **ba ngày** (04–06/10), có **hai vòng** được ký: `nhan-lan-v-theo-huong`
(T2, PR #265) và `gia-lan-ghim-lai` (T2, PR #268). Ngoài hồ sơ: chiến dịch ghim lại 2.22.0 (#263) và một
bản sửa bước dọn của bộ đo trang lộ trình (#264). Kho chờ nhận là `crm`: neo ở hồ sơ crm
`kiem-cheo-sau-gop` (sự cố R1g — ~17 giờ từ ký tới gộp, ~14 giờ trong làn ghim lại); phiên điều phối
crm gọi mốc 06/10 ngay sau khi #268 gộp. Mốc đi **làn V**, không dựng răng mới. Hai gói cùng lên
`2.23.0`; `diagram-design` giữ `2.7.1`. Tag `v2.23.0` gắn tại commit ký mốc sau khi gộp.

**Vì sao 2.23.0, không 2.22.1:** làn ghim lại có năm khoá mới, một mã thoát mới (4) và ba hành vi bật
mặc định — hành vi mới, không phải bản vá.

### Làn ghim lại rẻ hơn (hồ sơ `gia-lan-ghim-lai`, T2 — Vòng A)

Mọi điểm bật bằng khoá trong `_acceptance/config.yaml` (`feature_loop.*`); bảng khoá và gợi ý cho crm ở
GUIDE §7.1.

- **Ca chập chờn không còn làm đỏ cả lượt** (`repin_retry: 1`): lệnh đỏ được chạy lại **một lần, một
  mình**, sau khi khối song song xong; đạt lần hai → làn xanh, dòng pin có `chap_chon` gọi tên ca (rút từ
  năm khuôn đầu ra test phổ biến) và trỏ nhật ký lần đỏ. Lần hai vẫn đỏ → làn đỏ như cũ.
- **Eval gọi model thật không bao giờ chạy lại** (`model_evals: [<slug>/<E>]`) — kể cả khi một suite dùng
  chung nguyên văn câu lệnh với nó, ở env nào; mọi lần lệnh ấy chạy được đếm vào tổng kết.
- **Trần phút của làn** (`repin_budget_min`): quá trần → dừng cả cây tiến trình, ghi dòng `repin-do`
  (`ly_do: vuot-tran`, `chua_chay`; khi chạy với `--write`), **thoát mã 4**, không ghi pin. Đặt trần DƯỚI trần của công cụ gọi
  làn thì lượt kẹt để lại dấu thay vì biến mất.
- **Env giống CI cho suite** (`repin_ci_blank_env: [TÊN_BIẾN…]`): suite chạy với các biến tuỳ chọn đặt
  **rỗng** (thắng `.env` của Bun và `node --env-file`; `env -u` không mô phỏng được), eval vẫn chạy env đầy
  đủ — hai môi trường là hai phép đo. Dòng pin ghi `suites_env`.
- **Chi phí đo** (`repin_cost_cmd`): một lệnh in số dư trước và sau làn; hiệu số vào dòng tổng kết.

**Bật mặc định cho mọi kho (không cần khoá — duyệt ở Cổng Phạm vi):**

- Dòng **TỔNG KẾT** cuối mọi lượt: kết cục · phút · số lệnh · số lần gọi model thật · số ca chập chờn.
- Bị ngắt mềm (TERM/INT/HUP) → dòng `repin-do` với `ly_do: bi-ngat` (khi `--write`), thoát `128+n`.
- Mỗi lệnh chạy trong nhóm tiến trình riêng; dừng là giết **cả cây hậu duệ** (thu theo cha-con trước khi gửi
  tín hiệu, SIGTERM rồi SIGKILL sau 10 giây) — kể cả làn lồng trong eval.

Mã thoát của làn sau mốc: `0` xanh · `1` đỏ · `2` nguồn hỏng · `3` usage · **`4` vượt trần** · `128+n` bị ngắt.

Số trước → sau, dựng lại hai tình huống R1g trên fixture (AC-8, `_acceptance/gia-lan-ghim-lai/rang/so-do.mjs`):
ca chập chờn trong suite đỏ → xanh có tên ca · lượt bị ngắt giữa lệnh để lại dấu 0 → 1 · tiến trình con
sót sau ngắt 1 → 0 · lỗi chỉ hiện ở CI bắt được trên máy 0 → 1.

Đ1 (test chỉ làm hoá cũ hồ sơ gọi tên nó) và Đ2 (carry theo băm đầu vào) **không ở mốc này** — hạt giống
`docs/plans/2026-10-06-hat-giong-gia-lan-ghim-lai-vong-b.md`, mở sau khi đo lại trên crm không có E11.

### Thẻ làn V đọc theo hướng (hồ sơ `nhan-lan-v-theo-huong`, T2)

- Hồ sơ máy-đi-trước (cửa veto mở) in dòng **báo** `đi tiếp hay kéo lại: đi tiếp` — máy đã điền sẵn, người
  không phải gõ gì để để yên; nút đổi thành «Kéo lại». Ô «veto hay để yên» cũ làm owner đọc ngược ở crm.
- `/acceptance-gate:signoff` vẫn nhận `veto:` / `để yên` — người quen tay không mất lượt.

**Kho tiêu thụ làm gì khi nhận:**

- **Lớp chép CI KHÔNG đổi** (17 tệp như 2.22.0) — không chép gì.
- **Máy dev:** cài lại plugin ở MỌI phạm vi trên mỗi máy có phiên của kho, kiểm từng bản ghi cây phụ.
- **Muốn bật khoá làn ghim lại:** khai trong `_acceptance/config.yaml` theo GUIDE §7.1. Trước khi liệt
  `repin_ci_blank_env`, soát test tự bỏ qua theo khoá (`skipIf`): dưới env giống CI chúng sẽ bị bỏ qua trong
  làn như ở CI. Không khai khoá: chỉ nhận ba phần bật mặc định ở trên.

**Giới hạn đã khai** (owner định tuyến ở Cổng Bằng chứng — đủ ở Notes của hai hợp đồng):

- `gia-lan-ghim-lai` (8 mục): ô «song song × env CI» của ma trận lệnh-dùng-chung chưa có phép phá riêng ·
  GUIDE §7.1 mang cột gợi ý riêng cho crm · gõ nhầm id trong `model_evals` không bị báo (eval model thật
  sẽ bị chạy lại) · lệnh chạy tách nhóm nên công cụ gọi làn giết theo nhóm không còn tới suite (làn tự giết
  cây khi nhận tín hiệu) · mẫu `repin-do` trong SKILL ghi `chap_chon: []` trái luật hiện diện · số chi phí có
  dấu phân cách nghìn bị đọc sai · ca vượt trần chỉ ghim mã thoát · lời hứa «vượt trần không ghi pin» đo ở
  chế độ không ghi. Tiến trình tách hẳn khỏi cây (double-fork) vẫn thoát lưới giết.
- `nhan-lan-v-theo-huong` (1 mục): ca `NC-AC4-cu` neo commit lõi, không phủ hai commit vá sau của vòng cũ.
- Lỗi kit phát hiện ở Cổng 2 của `gia-lan-ghim-lai`: thẻ giấu mục ngoài hợp đồng mang hậu tố ` (r<n>)`
  (bên viết nối hậu tố sau `**`, bên đọc không nhận) — việc riêng đã tách; tới khi sửa, đếm tay số mục khối
  «Ngoài hợp đồng» với số Ngoài-n trên thẻ trước khi ký.

**Năm dòng số của luật (c)** — hai vòng (giờ VN; nguồn: giờ commit `contract.md`, `decisions.jsonl`,
`run-log.jsonl`, `usage-report.md` của hồ sơ; token đầu ra S4 đọc lại bằng `wf-usage --json`):

| Dòng | `nhan-lan-v-theo-huong` (T2) | `gia-lan-ghim-lai` (T2) |
|---|---|---|
| Làm-xong→quyết-được | `implemented` 20:11 04/10 → ký 04:01 05/10 ≈ **7 giờ 50 phút**, gồm hai lượt chấm (≈ 58 phút máy) và chờ chữ ký qua đêm 6 giờ 38 phút (`verified` 21:23 → ký 04:01); **2 lượt chấm** | `implemented` 12:03 06/10 → ký 16:04 06/10 ≈ **4 giờ 1 phút**, gồm ba lượt chấm (≈ 111 phút máy), một điểm dừng-vá và chờ chữ ký ≈ 1 giờ 40 phút (`verified` 14:24 → ký 16:04); **3 lượt chấm** |
| Lượt gọi người / vòng (trần T2 3) | Trong thiết kế **1** — ký Cổng Bằng chứng; Cổng Phạm vi làn V. Ngoài thiết kế **0**. 1 chạm | Trong thiết kế **3** — Cổng Phạm vi · dừng-vá (lượt 2 cùng lớp lỗi lượt 1) · ký Cổng Bằng chứng. Ngoài thiết kế **1** — câu hỏi thiết kế ở S1 (Đ3 THAY hay THÊM). 1 chạm mỗi lượt. Owner tự gọi thêm (không tính máy hỏi): rà theo North Star, bảng so sánh trước/sau, thu phạm vi về Vòng A qua phiên điều phối |
| Vòng bị hạ-tầng-kit đốt lượt chấm | **0** — lượt 1 REJECT vì phép đo của chính vòng | **0** — lượt 1 và 2 REJECT vì finding thật trong hợp đồng. Lượt 2 còn một suite đỏ vì sổ known-limits thiếu dòng cho đề xuất của chính hồ sơ (ca P179) — không phải lý do REJECT |
| Token máy / vòng (out-token S4) · chứng-minh-vật / tìm-lỗi / tổng hợp | **47 442** · 52/20/29 % (29 081 · 18 361 theo lượt) | **111 702** · 58/14/28 % (45 163 · 37 698 · 28 841 theo lượt) |
| Phút máy / lượt chấm | 28–30 phút (1 692–1 811 s), tổng ≈ 58 phút; găng 1 540–1 738 s | 32–46 phút (1 945–2 731 s), tổng ≈ 111 phút; găng 1 808–2 605 s |

Phiên chính không đo token.

**Điều kiện tin cậy:** (i) không đổi thành phần đường verdict — diff cửa sổ ở engine chạm làn ghim lại
(`feature-loop/scripts/repin-lane.mjs` + ba thư viện mới), thẻ (`scripts/gate-card.js`), thân lệnh
`signoff`/`acceptance-init`, SKILL feature-loop và bản luật ngôn ngữ mặt người; KHÔNG chạm
`acceptance-verify.js`, `s4-args.mjs`, `lib/nhan-canh-gay.cjs`, `recheck-evidence.cjs`, `pre-merge-check.sh`.
(ii) Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** — ngưỡng (a) đếm **0/2**. Dòng 4–5 cắt được.

**Dự báo năm dòng cho thay đổi của mốc này:**

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | ↓ ở crm | làn ghim lại không còn chết vì một ca chập chờn rồi chạy lại cả lượt (R1g: ~14 giờ trong làn) |
| 2 | ↓ ở crm | lượt kẹt để lại dấu và tổng kết thay vì người phải hỏi «làn đang ở đâu»; thẻ làn V không còn ô mời gõ |
| 3 | = | — |
| 4 | = | không chạm lượt chấm S4 (làn ghim lại nằm ngoài S4) |
| 5 | = | — |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .`.
**N không tăng so với mốc 2.22.0 — dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.22.0 — 04/10/2026

Cửa sổ 2.21.0 → 2.22.0 kéo **hai ngày** (03–04/10), có **một vòng** được ký, chạm engine đúng một tệp:
`trang-lo-trinh-doc-mot-phut` (T2, ô PR #259, vật PR #260, Cổng Giá trị «release» PR #261). Ngoài hồ sơ:
chiến dịch ghim lại 2.21.0 (#257) và ghi chú mốc (#254). Kho chờ nhận là `crm`: neo ở hồ sơ crm
`cap-nhat-tuan-okr`, owner quyết 04/10 «gửi crm, ngay sau khi cắt 2.22.0». Mốc đi **làn V**, không dựng
răng mới. Hai gói cùng lên `2.22.0`; `diagram-design` giữ `2.7.1`. Tag `v2.22.0` gắn tại commit ký mốc
sau khi gộp.

**Vì sao 2.22.0, không 2.21.1:** trang lộ trình đổi bố cục và chữ mà người dùng đọc — một hành vi mới,
không phải một bản vá.

### Trang lộ trình đọc trong một phút (hồ sơ `trang-lo-trinh-doc-mot-phut`, T2)

- `LO-TRINH.html` mở bằng **một thẻ mỗi lộ trình**: làm tiếp (mã + câu giao + lệnh mở chép được) · số chỗ
  cần sửa trong kế hoạch · mốc kế tiếp kèm số ngày còn lại (mốc đã qua mà còn việc chưa giao thì nêu tên)
  · tiến độ (đã giao · đang làm · chưa bắt đầu, nhóm khác hiện riêng khi có).
- Mỗi lộ trình một mục: **chỗ cần sửa** bằng tiếng sản phẩm (câu cờ máy dịch bằng một bảng, mỗi chỗ là
  liên kết tới đúng hàng) → việc còn mở → **việc đã giao gập lại** → dải mốc. Hồ sơ không thuộc kế hoạch
  nào **gập ở cuối trang, một lần** cho cả trang.
- Đọc được trên điện thoại (bảng thành thẻ hàng), tiêu đề cột dính khi cuộn, sáng/tối theo máy.
- Trang vẫn tĩnh và tất định: một script nội tuyến duy nhất tính số ngày lúc xem; tắt script trang vẫn đủ.
- Đo trên crm `onehub` thật: **2.879 / 11.587 px** ở 1440, màn đầu đủ ba điều ở 1440 và 375, tương phản
  thấp nhất 6,35 (trang cũ 1,91 ở tối), vùng bấm 44 px.
- **Không đổi:** lớp phân tích, thẻ `/acceptance-gate:start`, `--hang`, `--mo-o` (ca LT-100 so khớp với bộ
  máy `v2.21.0`). **Kho không khai lộ trình:** bản đồ và thẻ giữ từng byte.
- Bộ đo trang trên Chrome thật đi kèm kit: `tests/scripts/lo-trinh-do-trang.mjs` (CDP, ngày đóng băng).

**Kho tiêu thụ làm gì khi nhận:**

- **Kho còn đường chép: chép lại MỘT tệp** của lớp chép CI — `scripts/lo-trinh.mjs` (danh sách vẫn 17
  tệp). Đo trước → sau bằng phép vi phân.
- **Kho khai lộ trình:** `LO-TRINH.html` đổi một lần khi nhận — chạy `product-map.mjs --root .` trong PR
  nhận mốc rồi commit trang; `--check` đỏ cho tới khi vẽ lại. Kho không khai: không làm gì thêm.
- **Máy dev:** cài lại plugin ở MỌI phạm vi trên mỗi máy có phiên của kho, kiểm từng bản ghi cây phụ.

**Giới hạn đã khai** (owner định tuyến ở Cổng Bằng chứng — đủ ở Notes của hợp đồng):

- Dải mốc sắp ngày theo chuỗi: ngày thiếu số 0 (`2026-10-5`) xếp sai, ô «Mốc kế tiếp» có thể chỉ mốc xa
  hơn. Dữ liệu crm thật mọi ngày đủ số 0.
- Năm điểm độ chặt của thước (đường dẫn khai ở eval, đối chứng dương LT-100, ca cột có dữ liệu phải hiện,
  câu lỗi mong đợi rút từ hàm dịch, LT-73-khong-truong-do không ghim thông điệp).
- Đề xuất bản chiếu ReUI của trang (owner xem bản mẫu 04/10): hạt giống
  `docs/plans/2026-10-04-hat-giong-ban-chieu-reui-trang-lo-trinh.md` — kit chỉ xuất JSON, trang ReUI sống
  ở kho tiêu thụ, mã block Pro không vào kit.

**Năm dòng số của luật (c)** — một vòng (giờ VN, 03–04/10; nguồn: giờ commit `contract.md`,
`decisions.jsonl`, `run-log.jsonl`, `usage-report.md` của hồ sơ):

| Dòng | `trang-lo-trinh-doc-mot-phut` (T2) |
|---|---|
| Làm-xong→quyết-được | 22:50 03/10 → ký 04:32 04/10 ≈ **5 giờ 42 phút**, gồm ba lượt chấm (≈ 65 phút máy) và khoảng chờ chữ ký qua đêm 4 giờ 15 phút (`verified` 00:17 → ký 04:32); **3 lượt chấm** |
| Lượt gọi người / vòng (trần T2 3) | Trong thiết kế **2** — Cổng Đáng · ký Cổng Bằng chứng; Cổng Phạm vi làn V. Ngoài thiết kế **0**. 1 chạm mỗi lượt. Sau ký: Cổng Giá trị «release» (owner xem lại giao diện và bản mẫu ReUI trước khi quyết — owner tự gọi, không phải máy hỏi) |
| Vòng bị hạ-tầng-kit đốt lượt chấm | **0** — lượt 1 và 2 REJECT vì finding thật trong hợp đồng. Sau chữ ký một lượt CI đỏ vì phông chữ Ubuntu làm một bản sao chiều đỏ phá thêm thước (sửa nhát tiêm, ghim lại ba hồ sơ) — không phải lượt chấm |
| Token máy / vòng (out-token S4) · chứng-minh-vật / tìm-lỗi / tổng hợp | **153 849** · 48/20/32 % (54 105 · 54 470 · 45 274 theo lượt) |
| Phút máy / lượt chấm | 20–24 phút (1 230–1 420 s), tổng ≈ 65 phút; găng 1 063–1 234 s |

Phiên chính không đo token. Cổng Đáng tính vào «trong thiết kế» theo tiền lệ 2.20.0.

**Điều kiện tin cậy:** (i) không đổi thành phần đường verdict — diff cửa sổ ở engine chỉ là
`scripts/lo-trinh.mjs` (lớp vẽ), không chạm `acceptance-verify.js`, `s4-args.mjs`, `lib/nhan-canh-gay.cjs`,
`recheck-evidence.cjs`, `pre-merge-check.sh`. (ii) Lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **1** —
lượt 1 chấm E5 ĐẠT từ dòng tổng kết của một lệnh không bao giờ in dòng ghim LT-94 (eval trỏ nhầm mảnh);
lượt 2 bắt, lượt 3 tách eval theo lệnh. Ngưỡng (a) đếm **1/2** — chưa mở vòng đo-thước. Dòng 4–5 cắt được.

**Dự báo năm dòng cho thay đổi của mốc này:**

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | = | không chạm đường từ làm-xong tới cổng |
| 2 | ↓ ở crm | màn đầu trang lộ trình trả lời làm gì tiếp · kẹt gì · lệch gì trong một phút — câu hỏi tiến độ (lượt 4 OKR: 23/48 tin owner) đọc được thay vì hỏi |
| 3 | = | — |
| 4 | = | không chạm lượt chấm |
| 5 | = | — |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .`.
**N không tăng so với mốc 2.21.0 — dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.21.0 — 03/10/2026

Cửa sổ 2.20.0 → 2.21.0 kéo **hai ngày** (02–03/10), có **năm vòng** được ký, cả năm chạm engine:
`viec-ke-theo-plan` (T2, PR #246) và `lo-trinh-tren-du-lieu-that` (T2, PR #252, Cổng Giá trị «release»
PR #253) — lộ trình cạnh bản đồ; `loi-moi-tran-luot-loi-song-co-gia` (T2, PR #247) — lối ra ở trần lượt;
`lan-ghim-lai-giu-tron-loi-loi` (T2, PR #250) và `lan-ghim-lai-theo-paths` (T3, PR #255) — làn ghim lại.
Thêm `diagram-design` 2.7.1 (xuất PNG gọi `python3`, e2df88ff) và sáu PR không gắn hồ sơ (bàn giao, hạt
giống, ô, một ca kiểm DK15). Kho chờ nhận là `crm`: lộ trình neo ở hồ sơ crm `cap-nhat-tuan-okr`, làn
ghim lại neo ở số đo chi phí làn của crm 02/10. Mốc đi **làn V**, không dựng răng mới. Hai gói cùng lên
`2.21.0`; `diagram-design` lên `2.7.1`. Tag `v2.21.0` gắn tại commit ký mốc sau khi gộp.

**Vì sao 2.21.0, không 2.20.1:** cửa sổ thêm hành vi mới cho người dùng — ổ cắm lộ trình, dòng thẻ start
mới, khối «Lối ra» trên thẻ, hai khoá cấu hình mới của làn ghim lại.

### Lộ trình cạnh bản đồ (hồ sơ `viec-ke-theo-plan` + `lo-trinh-tren-du-lieu-that`, T2)

- Kho khai `lo_trinh.tep` trong `_acceptance/config.yaml` (một tệp, hoặc một danh sách) trỏ tệp ý định
  JSON (khuôn `skills/acceptance/references/lo-trinh-template.json`). Kit chỉ **đọc**; trạng thái từng hàng
  suy từ hồ sơ bằng đúng hàm xếp ô của bản đồ, lời tự khai so theo **nhóm** (đã giao · đang làm · chưa
  làm), hàng nối hồ sơ hai chiều (`slug` của hàng, hoặc ô cơ hội ghi `lo_trinh_ma`).
- `LO-TRINH.html` vẽ cạnh `PRODUCT-MAP.md` ở bốn lệnh đóng cổng; `--check` canh nó. Thẻ
  `/acceptance-gate:start` in các dòng máy dựng sẵn (hàng kế · hàng trễ · tin theo lời · cờ · đường mở
  trang) và đặt hàng kế làm một lựa chọn mở. `/feature-loop:feature-loop <mã hàng>` dựng ô cơ hội từ hàng
  (ngưỡng đề xuất từ `bat_khi` và ngày mốc) rồi dừng ở Cổng Đáng.
- Đo trên crm `onehub` + lộ trình OKR: hàng kế đúng, 8 cờ, 0 nhiễu (lát 1: hàng kế sai, 18 cờ, 11 nhiễu).
- **Kho không khai:** bản đồ và thẻ giữ từng byte; mã lộ trình không được nạp.

### Lối ra ở trần lượt (hồ sơ `loi-moi-tran-luot-loi-song-co-gia`, T2)

- Thẻ Cổng Bằng chứng chưa-ký-được in khối «Lối ra» — lối sống, có giá, khuyến nghị tất định — khi vòng
  chạm trần lượt hoặc một eval hỏng lặp lại (`scripts/loi-ra-tran-luot.cjs`). Thẻ ký được không đổi.

### Làn ghim lại theo `paths` + suite song song (hồ sơ `lan-ghim-lai-theo-paths`, T3)

- Khoá `risk_tiers.stale_scope: paths` (mặc định tắt): hoá cũ chỉ khi diff chạm `paths` các eval — bộ lọc sau luật cũ, chỉ thu; NOTE gọi tên tệp bỏ qua. Hàm một nguồn `staleByPaths` (`lib/evidence-core.cjs`) cho lưới trước-merge và `--skip-unchanged`.
- Cờ `--stale-all` cho `pre-merge-check.sh` — chiến dịch ghim lại ở mốc ép luật cũ.
- Khoá `feature_loop.repin_parallel_suites: true` (mặc định tắt): suite trong làn chạy song song, eval nối đuôi.
- **Kho tiêu thụ:** không bật khoá thì không đổi gì; bộ máy làn chỉ đòi `staleByPaths` khi kho bật khoá.
- **Chưa bật `stale_scope: paths`:** mục `paths` là thư mục trần (không dấu sao) làm bộ lọc bỏ qua mọi tệp trong thư mục — cổng xanh mà sai (crm có dạng này). Làm lại theo khuôn đóng mặc định: hạt giống `docs/plans/2026-10-03-hat-giong-loc-paths-dong-mac-dinh.md`.

### Làn ghim lại giữ trọn lời lỗi (hồ sơ `lan-ghim-lai-giu-tron-loi-loi`, T2)

- Lệnh đỏ trong `repin-lane.mjs` ghi nhật ký trọn ra `.acceptance-runs/<slug>/repin-<run_id>/`; lệnh xanh không sinh tệp.
- Làn đỏ `--write` để một dòng `kind: repin-do` mỗi slug (mã lượt dưới `lan_id` · lệnh đỏ · mã · nhật ký · `wall_s` · `so_lenh` · tải máy); pin và evidence không đổi; mã thoát không đổi. Mã lượt đỏ KHÔNG mang khoá `run_id` nên không bao giờ thành bằng chứng eval.
- Thư mục `.acceptance-runs/` tự đặt `.gitignore` (`*`) khi làn tạo nó — kho chưa khai không còn bị nhật ký lọt vào git.
- Dòng `kind: repin` mang thêm `wall_s` và `so_lenh` (khuôn `REPIN-TEMPLATE` cập nhật).
- Mô-đun mới `feature-loop/scripts/tai-may.mjs` (không bao giờ ném). `.acceptance-runs/` vào `.gitignore` của kit.

**Kho tiêu thụ làm gì khi nhận:**

- **Kho còn đường chép: chép lại năm tệp** của lớp chép CI (GUIDE §5.3) — danh sách nay **17 tệp** (thêm
  `scripts/lo-trinh-khoa.cjs`, `scripts/lo-trinh.mjs`); trong đó đổi so 2.20.0: hai tệp mới ấy,
  `scripts/pre-merge-check.sh`, `scripts/product-map.mjs`, `lib/evidence-core.cjs`. Đo trước → sau bằng
  phép vi phân, không đọc số tuyệt đối.
- **Máy dev:** cài lại plugin ở MỌI phạm vi trên mỗi máy có phiên của kho, kiểm từng bản ghi cây phụ.
- **Muốn dùng lộ trình:** viết tệp ý định JSON, khai `lo_trinh.tep`, thêm `LO-TRINH.html` vào
  `risk_tiers.t1_skip_globs` cạnh `PRODUCT-MAP.md`. Viết danh sách tệp có thụt (`    - a.json`) hoặc
  dạng dòng (`[a.json, b.json]`) — dạng sát lề chưa đọc được (giới hạn dưới).
- **Đừng bật `stale_scope: paths`** cho tới khi hạt giống đóng mặc định được thi công.

**Giới hạn đã khai** (owner định tuyến ở Cổng Bằng chứng từng vòng — đủ ở Notes của năm hợp đồng):

- Khoá `lo_trinh.tep` có mặt mà không đọc ra tệp nào (danh sách YAML sát lề) thì kit im như chưa khai —
  hạt giống `docs/plans/2026-10-03-hat-giong-khoa-lo-trinh-khai-ma-khong-doc-ra.md`.
- `stale_scope: paths` có mã nhưng chưa bật: thư mục trần trong `paths` làm bộ lọc bỏ qua.
- Ca P179 (sổ known-limits ít hơn số đề xuất) đốt hai lượt chấm trong cửa sổ — cùng một lớp hai lần.

**Năm dòng số của luật (c)** — năm vòng (giờ VN, 02–03/10; nguồn: giờ commit `contract.md`,
`decisions.jsonl`, `run-log.jsonl`, `usage-report.md` của từng hồ sơ):

| Dòng | `viec-ke-theo-plan` (T2) | `lo-trinh-tren-du-lieu-that` (T2) | `loi-moi-tran-luot-loi-song-co-gia` (T2) | `lan-ghim-lai-giu-tron-loi-loi` (T2) | `lan-ghim-lai-theo-paths` (T3) |
|---|---|---|---|---|---|
| Làm-xong→quyết-được | 22:20 → ký 06:19 ≈ **7 giờ 59 phút**, gồm hai «trả» và một khoảng chờ qua đêm 4 giờ 46 phút; `verified` → ký 3 phút; **5 lượt chấm** | 09:46 → ký 14:56 ≈ **5 giờ 9 phút**, gồm khoảng chờ 4 giờ 3 phút trước «trả»; `verified` → ký 15 phút; **2 lượt** | 06:31 → ký 07:29 ≈ **58 phút**; `verified` → ký 4 phút; **2 lượt** | 06:51 → ký 10:01 ≈ **3 giờ 10 phút**; `verified` → ký 19 phút; **4 lượt** (lượt 4 vượt trần, owner cho phép đích danh) | 14:27 → ký 17:32 ≈ **3 giờ 5 phút**; `verified` → ký 4 phút; **4 lượt** (lượt 4 vượt trần, owner cho phép đích danh) |
| Lượt gọi người / vòng (trần T2 3 · T3 4) | Trong thiết kế **4** — Cổng Đáng · Cổng Bằng chứng ba lần («trả» · «trả» · ký); Cổng Phạm vi làn V. Ngoài thiết kế **0**. 1 chạm mỗi lượt | Trong thiết kế **3** — Cổng Đáng · «trả» · ký; Cổng Phạm vi làn V. Ngoài thiết kế **0**. Sau ký: Cổng Giá trị «release» | Trong thiết kế **2** — Cổng Phạm vi (vòng CỘNG, owner duyệt) · ký. Ngoài thiết kế **0**; lời mở vòng không có dòng sổ — không đọc được ở đây | Trong thiết kế **3** — Cổng Đáng · «trả» · ký; Cổng Phạm vi làn V. Ngoài thiết kế **1** — dừng-vá sau lượt 2, owner chọn «đổi khuôn», 1 chạm | Trong thiết kế **5** — Cổng Đáng · Cổng Phạm vi · Gate 1.5 · «trả» · ký. Ngoài thiết kế **1** — dừng-vá sau lượt 2, «đổi khuôn», 1 chạm. **6 so trần 4** |
| Vòng bị hạ-tầng-kit đốt lượt chấm | **1** — lượt 2 REJECT chỉ vì ca P179 (sổ known-limits 386 < 388), vật không đổi | **0** | **0** | **0 lượt thêm** — lượt 2 REJECT có P179 nhưng còn 5 finding trong hợp đồng, đằng nào cũng chấm lượt 3 | **0** |
| Token máy / vòng (out-token S4) · chứng-minh-vật / tìm-lỗi / tổng hợp | **167 904** · 45/20/35 % | **67 899** · 52/18/30 % | **63 452** · 47/22/32 % | **178 990** · 40/29/32 % | **163 564** · 46/25/30 % |
| Phút máy / lượt chấm | 21–27 phút (1 240–1 591 s), tổng ≈ 116 phút; găng 1 149–1 459 s | 20–21 phút, tổng ≈ 41 phút; găng 1 093–1 159 s | 24–28 phút, tổng ≈ 52 phút; găng 1 304–1 558 s | 21–22 phút, riêng lượt 2 **62 phút** (bước tổng hợp kéo 2 465 s), tổng ≈ 126 phút; găng 1 085–1 190 s | 20–24 phút, tổng ≈ 87 phút; găng 1 036–1 289 s |

Cả cửa sổ: 15 lượt chấm, 641 809 out-token S4. Phiên chính của cả năm vòng không đo token. Cổng Đáng tính
vào «trong thiết kế» (trần = số cổng thiết kế: Đáng · Phạm vi · Bằng chứng, T3 thêm Gate 1.5); dừng-vá
không phải một cổng nên xếp ngoài thiết kế, theo tiền lệ 2.20.0. **Ba vòng vượt trần lượt gọi người**
(`viec-ke-…` 4/3, `lan-ghim-lai-giu-…` 4/3, `lan-ghim-lai-theo-paths` 6/4): mọi lượt vượt là «trả» ở
Cổng Bằng chứng hoặc dừng-vá — lỗi trong vật hay thước bị bắt tại cổng, không phải lượt hỏi xác nhận.

**Điều kiện tin cậy:** (i) không vòng nào đổi thành phần đường verdict — diff cửa sổ không chạm
`acceptance-verify.js`, `s4-args.mjs`, `lib/nhan-canh-gay.cjs`, `recheck-evidence.cjs`.
`lan-ghim-lai-theo-paths` đổi luật HOÁ CŨ (`pre-merge-check.sh`, `lib/evidence-core.cjs`) kèm răng hai
chiều: chiều im (khoá tắt → đầu ra bằng hệt bản base; `--stale-all` bằng hệt luật cũ), chiều đỏ (ma trận
15 ô, tiêm lỗi môi trường). `loi-moi-tran-luot-…` chỉ thêm khối trên thẻ chưa-ký-được, răng hai chiều
(đỏ AC-1/2/4 + đột biến; im AC-3/6 bằng từng byte). (ii) Lượt chấm sai do phép-đo-tự-dối giữa hai mốc:
**0** — mọi finding nhắm vào thước đều bị bắt trong chính lượt đó. Dòng 4–5 cắt được.

**Dự báo năm dòng cho thay đổi của mốc này:**

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | = | không chạm đường từ làm-xong tới cổng |
| 2 | ↓ ở crm | lộ trình trả lời câu hỏi tiến độ trên thẻ start (lượt 4 OKR: 23/48 tin owner là hỏi tiến độ); khối «Lối ra» cho người một lựa chọn có giá thay vì hỏi mở ở trần lượt |
| 3 | = | — |
| 4 | = | không chạm lượt chấm |
| 5 | ↓ ở làn ghim lại khi kho bật suite song song | `repin_parallel_suites` (mặc định tắt) |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc bằng `scripts/hieu-chuan-moc.mjs --root .`.
**N không tăng so với mốc 2.20.0 — dòng vô hiệu ở mốc này**, cấm đọc thành «0 sự cố».

## 2.20.0 — 01/10/2026

Cửa sổ 2.19.0 → 2.20.0 kéo **hai ngày**, có **ba vòng** chạm engine: `thuoc-biet-truoc-khong-phan-duoc`
(T2, ký 01/10, PR #233), `luot-cham-ghi-vao-cay` (T3, ký 01/10, PR #234) và `nghi-van-mang-co-qua-han`
(T2, máy thông 01/10, cửa veto mở, PR #232) — vòng thứ ba là suất meta duy nhất của cửa sổ, mở theo lời
owner giữa lượt chấm của vòng thứ nhất. Thêm PR #231 sửa một dòng `CONTEXT.md`. Kho chờ nhận là `crm`:
ba neo của cửa sổ đều là hồ sơ crm. Mốc đi **làn V**, không dựng răng mới. Hai gói cùng lên `2.20.0`;
`diagram-design` giữ `2.7.0`. Tag `v2.20.0` gắn tại commit ký mốc sau khi gộp.

**Vì sao 2.20.0, không 2.19.1:** cửa sổ thêm hành vi mới ở đường chấm — bước chuẩn bị tham số từ chối một
loại eval, bộ chấm có một nhãn trạng thái mới, lưới trước-merge và bộ kiểm lại bằng chứng đọc nhãn đó.

**Đổi gì** — đường chấm thôi tin hai thứ nó không kiểm được:

- **Giám khảo chỉ được hỏi điều nằm trong danh sách tệp.** Hội đồng chấm chỉ đọc đúng `inputs`, không
  diff, không lệnh — nên một eval `judgment` hỏi diff của lượt hay bảo chạy lệnh là câu không ai trả lời
  được. Nay `s4-args.mjs` thoát 2, gọi tên eval, thay vì để nó thành UNCERTAIN mà người phải quyết lại.
  Luật đi kèm: **chọn người chấm theo từng vế** của tiêu chí — vế một lệnh đọc được giao cho
  script/test của kho, vế chỉ thấy trên màn giao ui-check, vế cần cân với ý định trên một tệp giao
  judgment với đúng tệp đó, vế không ai đọc được thì khai giới hạn ngay lúc viết.
- **Lượt chấm mà cây đổi giữa chừng không dùng được.** Khi tác tử chấm ghi vào cây (commit lạ, hoặc sửa
  tệp vật đang theo dõi), lượt mang nhãn «cây đổi trong lượt chấm»: bước sau-lượt thoát 6, thẻ Cổng Bằng
  chứng khoá ký và in tệp + sha, lưới trước-merge và bộ kiểm lại bằng chứng chặn hồ sơ đã ký trên lượt
  ấy. Máy chấm lại cùng round; lượt kế chỉ được sinh tham số khi thay đổi lạ đã được hoàn lại.
- **Hồ sơ đã nghỉ thôi làm đỏ bộ kiểm theo ngày.** Ca RT13 từng đỏ trên `main` từ 01/10 chỉ vì timebox
  của một hồ sơ đã nghỉ đã qua; bộ quét thẻ khởi động nay tính cờ quá hạn cho cả lối nghỉ.

**Kho tiêu thụ làm gì khi nhận:**

- **Kho còn đường chép: chép lại ba tệp** của lớp chép CI (GUIDE §5.3) — `lib/nhan-canh-gay.cjs`,
  `scripts/pre-merge-check.sh`, `scripts/recheck-evidence.cjs` — trong một PR, đo trước → sau bằng phép vi
  phân (bản chép cũ so bản mới), không đọc số tuyệt đối.
- **Máy dev:** cài lại plugin ở MỌI phạm vi trên mỗi máy có phiên của kho, rồi mở lại phiên. Cây phụ
  (worktree) có bản ghi cài riêng: kiểm từng bản ghi bằng `claude plugin list --json`, đừng tin câu «đã
  mới nhất» — câu ấy từng bỏ sót hai cây phụ ở 2.19.0.
- **Nhận ở ranh giới vòng.** Hồ sơ đang mở có eval `judgment` hỏi diff hoặc bảo chạy lệnh sẽ bị chặn ở
  lượt chấm kế — quét trước bằng `docs/findings/assets/2026-10-01-quet-judgment-hoi-ngoai-inputs.cjs`,
  chuyển vế đó sang script/test của kho.

**Giới hạn đã khai** (owner quyết ở Cổng Bằng chứng của từng vòng, 01/10 — đủ ở Notes của ba hợp đồng):

- Kiểm «đã hoàn lại» băm tệp khác cách ảnh chụp với liên kết mềm bẩn sẵn; tệp mới chưa theo dõi sinh
  trong lượt chỉ được gọi tên, không khoá lượt.
- Bộ kiểm lại bằng chứng chặn «cây đổi» trước lối miễn hồ sơ nghỉ — lệch thứ tự với lưới trước-merge.
- Ma trận RT13 chưa phủ ba lối «đã xong» còn thiếu cờ quá hạn; kiểm «bộ dò một nguồn» chỉ bắt bản sao
  nguyên chữ; phạm vi `paths` của eval E5 hẹp hơn tập thư mục nhóm JI12 quét.

**Năm dòng số của luật (c)** — ba vòng (giờ VN, 01/10):

| Dòng | `thuoc-biet-truoc-khong-phan-duoc` (T2) | `nghi-van-mang-co-qua-han` (T2) | `luot-cham-ghi-vao-cay` (T3) | Nguồn |
|---|---|---|---|---|
| Làm-xong→quyết-được | `implemented` 09:25 → ký 11:17 ≈ **1 giờ 52 phút**, hai lượt chấm; `verified` → ký 5 phút | `implemented` 09:57 → máy thông 10:33 ≈ **36 phút**, không người | `implemented` 18:08 → ký 22:55 ≈ **4 giờ 47 phút**, gồm khoảng máy đóng giữa lượt chấm; `verified` → ký 5 phút | giờ commit `contract.md` |
| Lượt gọi người / vòng | Trong thiết kế **1** (Cổng Bằng chứng; Cổng Phạm vi đi làn V). Ngoài thiết kế **1** — «ok» sửa RT13 ở PR riêng giữa lượt chấm (sổ `d-20261001T025809Z-11`), 1 chạm | **0** — làn V cả hai cổng; lời mở vòng đã đếm ở cột trái | Trong thiết kế **3** (Cổng Phạm vi · Gate 1.5 · Cổng Bằng chứng; trần T3 = 4). Gate 1.5 không có chữ duyệt — owner chỉ dán dòng `/goal`, máy hiểu là duyệt (sổ `d-20261001T103918Z-9`). Ngoài thiết kế **0** | `decisions.jsonl` |
| Vòng bị hạ-tầng-kit đốt lượt chấm | **1** — lượt 1 REJECT chỉ vì suite vùng 3 đỏ sẵn ở RT13, ngoài vật (sổ `d-20261001T024953Z-10`) | **0** | **0** — lượt chấm 1 bị ngắt vì đóng máy rồi nối lại; máy của người, không phải hạ tầng kit | `run-log.jsonl` · sổ |
| Token máy / vòng (out-token S4) | **71 526** (lượt 1: 39 644 · lượt 2: 31 882). Chứng-minh-vật 60 % / 64 % — tìm-lỗi 21 % / 10 % — tổng hợp 18 % / 26 % | **17 767**. Chứng-minh-vật 73 % — tìm-lỗi 8 % — tổng hợp 18 % | **61 923**. Chứng-minh-vật 56 % — tìm-lỗi 33 % — tổng hợp 12 %. Cache-read làn rà soát ≈ 15,0 M | `usage-report.md` |
| Phút máy / lượt chấm | **21 phút** mỗi lượt (1 256 s · 1 269 s); đường găng chứng-minh-vật 1 160 s · 1 183 s | **20 phút** (1 176 s); găng 1 138 s | **không đọc được ở đây** — tường 16 833 s gồm khoảng máy đóng; usage-report không tách phút chạy thật | `usage-report.md` |

Phiên chính của cả ba vòng không đo token. Tỉ lệ ba khối làm tròn nên có thể cộng ra 99 %.

**Điều kiện tin cậy:** (i) `luot-cham-ghi-vao-cay` ĐỔI thành phần đường verdict — thêm nhánh «không dùng
được» sau fan-out — nên dòng 4–5 chỉ cắt được vì vòng mang răng cả hai chiều: chiều đỏ AC-2 (ma trận cây
đổi viết trước), chiều im AC-3 (chỉ đổi thứ không phải vật — `.acceptance-runs/`, `evidence/` của chính
hồ sơ, không đổi gì — thì không có dòng `cay-doi`, thoát 0), mỗi AC máy kèm đột biến ở răng hồ sơ.
`thuoc-biet-truoc-khong-phan-duoc` KHÔNG đổi thành phần — răng nằm trước lượt chấm, `acceptance-verify.js`
không đổi. (ii) Số lượt chấm sai do phép-đo-tự-dối giữa hai mốc: **0** — lượt REJECT của
`thuoc-biet-…` là đỏ đúng của một ca kiểm đỏ sẵn, đã đếm ở dòng 3. Dòng 4–5 cắt được, trừ ô phút của
`luot-cham-ghi-vao-cay`.

**Dự báo năm dòng cho thay đổi của mốc này** (chép chiều từ hợp đồng của hai vòng ký):

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | ↓ ở kho tiêu thụ | người thôi tự đọc diff cho mục luật kho; lượt cây đổi bị bắt trước chữ ký thay vì sau |
| 2 | = | răng chặn trước lượt chấm, không thêm lượt dừng; ↓ ở ca có sự cố cây đổi |
| 3 | ↓ | lượt cây đổi chạy lại cùng round, không đốt trần |
| 4 | ↓ ở crm | ≈16 lượt hội đồng × 3 giám khảo cho câu không trả lời được thôi chạy; +1 lượt ở ca cây đổi |
| 5 | = | không chạm làn máy |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc trên kit bằng
`scripts/hieu-chuan-moc.mjs --root .`. **N không tăng so với mốc 2.19.0 — dòng vô hiệu ở mốc này**,
cấm đọc thành «0 sự cố».

**Nhát cắt có tên cho cửa sổ kế** (đủ ở Notes của `_acceptance/release-2-20-0/contract.md`, không mở ô):

1. **Thuế tự-host** — vòng ở kho kit tới «máy thông» phải khai một dòng `KHAC-BIET-DOC-CU` rồi ghim lại
   `ra-co-ten-lam-va-trao`; PR #232 đỏ CI hai lần vì đúng việc này.
2. **Phép đo dài hơn trần 600 giây của làn máy** — ca thật thứ hai ở crm `soan-okr-cung-tro-ly` (35 phút).
3. **Tham số lượt chấm bằng đường tệp** — hai lần trong ngày (35 KB ở kit, 196 KB ở crm).
4. **Ca thật đầu tiên cho «bất biến sản phẩm»** — thước quyền xem OKR của crm tắt im hai ngày trong
   `rang/` của một hồ sơ đã ký.
5. `scripts/rel-cua-so.sh` chỉ rút hồ sơ `signed-off`, nên tiêu chí cửa sổ của mốc không phủ vòng máy
   thông (phát hiện khi mở hồ sơ mốc này).

## 2.19.0 — 29/09/2026

Cửa sổ 2.18.5 → 2.19.0 kéo **hai ngày**, có **một vòng** chạm engine: `mot-so-ba-ve` (T3, ký 29/09,
PR #226 mở ô + ADR 0021 «ba vế một câu», PR #227 vòng) — suất meta duy nhất của cửa sổ. Kho chờ nhận là
`crm`: vòng `tro-ly-okr-de-xuat` (28/09) có 11 ruling superpowers mà chỉ 4 có mã trong sổ quyết định,
và thẻ Cổng Bằng chứng phải cần một lớp dịch mới đọc được sổ. Mốc đi **làn V**, không dựng răng mới. Hai
gói cùng lên `2.19.0`; `diagram-design` giữ `2.7.0`. Tag `v2.19.0` gắn tại commit ký mốc sau khi gộp.

**Vì sao 2.19.0, không 2.18.6:** cửa sổ thêm một hook mới, một script mới và ba trường sổ mới — thay đổi
cộng thêm, có đường đọc-cũ.

**Đổi gì** — một sổ quyết định, mỗi dòng đọc được ngay trên thẻ:

- **Mỗi dòng sổ ghi ba vế viết cho người ký:** quyết gì (`decision`) · vì sao (`why`) · sai thì tốn gì
  (`cost_if_wrong`). Dòng cũ chỉ có `impact` vẫn đọc như trước — không phải sửa hồ sơ cũ.
- **Thẻ Cổng 1 và Cổng 2 in dòng ba vế thành một câu** ở cả ba khối (sẽ làm/không làm · CHƯA duyệt ·
  Đã duyệt từ Gate 1), không cần lớp dịch. Dòng thiếu vế giá mang nhãn «chưa khai giá nếu sai» ngay ở
  dòng đó, thẻ không chặn. Bước trích chỉ xin dịch dòng cũ.
- **Ruling mà superpowers ghi trong lúc thi công được gặt vào sổ** (`scripts/cau-noi-ruling.mjs`), mang
  nguồn `superpowers`, để người ký thấy ở Cổng Bằng chứng thay vì mất theo thư mục tạm.
- **Hook mới chặn lệnh xoá thư mục tạm của superpowers** cho tới khi ruling trong đó đã vào sổ
  (`hooks/ruling-truoc-khi-xoa.js`, PreToolUse · Bash). Kho chưa dùng kit thì hook im.

**Kho tiêu thụ làm gì khi nhận:**

- **Máy dev:** cập nhật plugin như mọi mốc, trong từng thư mục có scope sống, rồi **khởi động lại phiên**
  để hook mới có hiệu lực. Hồ sơ đang giữa vòng không cần làm gì — dòng sổ cũ vẫn đọc được.
- **Kho còn đường chép:** không chép gì — không tệp nào của lớp chép CI (GUIDE §5.3) đổi trong cửa sổ.

**Giới hạn đã khai** (owner quyết ở Cổng Bằng chứng của vòng, 29/09 — đủ mười mục ở Notes của
`_acceptance/mot-so-ba-ve/contract.md`):

- Bảy phép đo của chính hồ sơ tự dối: ca in thẻ ghi bằng chứng vào tệp đã theo dõi rồi tự so với thứ vừa
  ghi (sau khi ký, đổi cách in thẻ sẽ làm bộ kiểm lặng lẽ ghi lại bằng chứng của hồ sơ đã ký); một ca so
  rỗng với rỗng; bốn ca phá thử kết luận từ sự vắng mặt mà không chứng bản sao đã chạy.
- Hook cho qua không khai báo khi lệnh xoá dùng glob, ngoặc nhọn, `~`, `sudo` hay lệnh con.
- Gợi ý sửa của lưới trước-merge còn dạy ghi dòng sổ hai vế — dòng ghi theo nó rơi về đường đọc-cũ.
- Kho có kit mà kế hoạch superpowers không thuộc hồ sơ nào thì hook chặn mãi — hạt giống
  `docs/plans/2026-09-29-hat-giong-hook-chan-ke-hoach-ngoai-ho-so.md`.

**Năm dòng số của luật (c)** — một vòng (`mot-so-ba-ve`):

| Dòng | Số | Nguồn |
|---|---|---|
| Làm-xong→quyết-được | `implemented` 09:41 → ký 11:10 (29/09, giờ VN) ≈ **1 giờ 29 phút**; riêng `verified` → ký ≈ 66 phút; một lượt chấm | giờ commit + sổ quyết định |
| Lượt gọi người / vòng | **3** trong thiết kế (Cổng 1 · Gate 1.5 · Cổng Bằng chứng; trần T3 = 4). Ngoài thiết kế **1** — câu khó-đảo «đẩy hay ẩn danh» sau chữ ký (dữ liệu thử chép nội dung kho riêng tư); thêm **1 chạm** vì «ký» gõ trong chat không ghi được chữ ký, phải gõ lại bằng lệnh | `decisions.jsonl` · bàn giao 29/09 |
| Vòng bị hạ-tầng-kit đốt lượt chấm | **0** — S4 một lượt, PENDING-JUDGMENT | `run-log.jsonl` |
| Token máy / vòng | Out-token S4: **41 840** (21 tác tử). Tách theo khối: chứng-minh-vật (machine+judge+baseline) 38 % — tìm-lỗi (review+triage) 41 % — tổng hợp (capture+synthesize) 21 %. Cache-read S4 ≈ 11,9 M, trong đó review ≈ 9,2 M. S3 ba làn song song: 9 529 out-token. Phiên chính không đo | `usage-report.md` |
| Phút máy / lượt chấm | **21 phút** (1 276 s). Đường găng là khối chứng-minh-vật (1 141 s); S3 song song 379 s | `usage-report.md` |

**Điều kiện tin cậy:** đường verdict KHÔNG đổi thành phần (finder → refute trong hợp đồng → REJECT giữ
nguyên; vòng chỉ đổi sổ, thẻ và thêm hook). Số lượt chấm sai giữa hai mốc không tăng. Dòng 4–5 cắt được đủ.

**Dự báo năm dòng cho thay đổi của mốc này:**

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | ↓ ở kho tiêu thụ | người ký đọc vì-sao và giá ngay trên thẻ, không mở sổ hay chờ lớp dịch |
| 2 | = | không thêm cổng; câu hỏi «ruling này ở đâu» ở Cổng Bằng chứng giảm khi ruling đã vào sổ |
| 3 | = | không chạm bộ chấm |
| 4 | ↓ nhẹ | thẻ thôi cần bước dịch sổ cho dòng mới |
| 5 | = | hook chỉ chạy trên lệnh Bash nhắc `.superpowers` |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc trên kit bằng
`scripts/hieu-chuan-moc.mjs --root .`. **N không tăng so với mốc 2.18.5 — dòng vô hiệu ở mốc này**,
cấm đọc thành «0 sự cố».

**Nhát cắt có tên cho cửa sổ kế:**

1. **Bảy phép đo tự dối của `mot-so-ba-ve`** (Known limits của hồ sơ, sổ known-limits) — ứng viên số một
   nếu owner gọi tên.
2. **Ba hạt giống cùng lớp «ba vế»:** «Trả lại: lý do» ở Cổng 2 không ghi trường · `veto` thiếu giá · cột
   Xử lý của gap-probe thiếu giá.
3. Từ 2.18.5 còn nguyên: lớp chép tự xoá · máy hỏi ngoài thiết kế ở S1 · thẻ Cổng 2 để `scope_plain`
   thay các mục.

## 2.18.5 — 27/09/2026

Cửa sổ 2.18.4 → 2.18.5 kéo **hai ngày**, có **một vòng** chạm engine: `cham-khong-tu-dot-luot` (T3, ký
27/09, PR #223) — suất meta duy nhất của cửa sổ, owner gọi tên sau ba lượt phản biện. Kho chờ nhận là
`crm`: lượt 4 lộ trình OKR (`cap-nhat-tuan-okr`) đốt hai round và một lượt gọi người mà không có lỗi
sản phẩm nào, `quen-mat-khau` round 3 và `okr-soat-anh-luot-3` round 1 khoá chỉ vì bộ kiểm chung bị
harness cất đầu ra. Mốc đi **làn V**, không dựng răng mới. Hai gói cùng lên `2.18.5`; `diagram-design`
giữ `2.7.0`. Tag `v2.18.5` gắn tại commit ký mốc sau khi gộp.

**Đổi gì** — lượt chấm thôi tự đốt lượt vì hạ tầng, thẻ người ký hiện đủ:

- **Bộ kiểm chung không chạy được thì được thử lại cùng round.** Dòng SUITE mang lý do (kể cả lý do tự
  do của tác tử) nay có nhãn «không đọc được ở đây» như dòng eval; cờ «công cụ đã giết lệnh» đi tới sổ
  chạy thành `killed_by_tool`. Bộ kiểm trượt thật vẫn là trượt, và lượt vừa có hạ tầng vừa có trượt
  thật vẫn khoá.
- **Mã thoát đọc từ dấu, không từ chữ.** Lệnh máy chạy trong khung bọc: đầu ra ghi ra tệp, chỉ đuôi
  (≤ 6 000 byte) và dòng `__EXIT=<mã>` đi vào kết quả công cụ, nên harness thôi cất đầu ra dài ra tệp;
  dấu có mặt thắng lời khai (hình E21 của crm: khai 1, dấu 0 → đạt). «Thiếu môi trường, thoát 1» vẫn
  là hạ tầng, không thành REJECT.
- **Hồ sơ ghi đúng commit máy đã chấm** (`verified_commit` từ `invokedSha`, không từ tác tử).
- **Thẻ Cổng Phạm vi hiện từng mục «không làm»**, dịch theo id `OOS-n`; câu dịch lạc bật cờ vàng. Thẻ
  đọc mọi bảng phản biện đúng chữ ký sáu cột (bảng soát lại sau Cổng Phạm vi của crm từng vắng), cờ
  vàng khi số phát hiện vượt số khai; bảng đời cũ sáu cột mở bằng «sev» vẫn đọc như trước.
- **Bảng chi phí S4 tách theo khối trở lại** — `wf-usage` đọc nhãn tác tử từ `meta.json` cạnh
  transcript (harness mới chèn một câu chung vào tin đầu của mọi tác tử).
- **Ảnh ui-check lưu dưới hồ sơ**, báo cáo mang đường tương đối `evidence/…`.

**Kho tiêu thụ làm gì khi nhận:**

- **Máy dev:** cập nhật plugin như mọi mốc, theo khối khai plugin của GUIDE, trong từng thư mục có scope
  sống. Hồ sơ đang giữa vòng nhận bộ chấm mới ở lượt chấm kế — không cần làm gì.
- **Kho còn đường chép** (`crm`): chép lại **`lib/nhan-canh-gay.cjs`** (lớp chép CI, GUIDE §5.3 —
  tệp duy nhất của lớp đổi trong cửa sổ).

**Giới hạn đã khai** (owner quyết ở Cổng Bằng chứng của vòng, 27/09):

- Khung in dấu vẫn là lời trong prompt: tác tử có thể bỏ qua nó (lượt chấm 1 của vòng: 3/11 tác tử chạy
  lệnh trần). Thiếu dấu thì bộ chấm giữ lời khai như trước — tác tử bỏ khung và khai sai mã vẫn lọt.
  Làn ui-check và baseline không bọc.
- Thẻ Cổng 2 còn để `scope_plain` thay các mục «không làm» — hạt giống
  `docs/plans/2026-09-27-hat-giong-the-cong-2-scope-plain-thay-muc.md`.
- Ca «luật dấu không chạm làn ui» không có chiều đỏ — hạt giống
  `docs/plans/2026-09-27-hat-giong-ca-lan-ui-khong-phan-biet.md`.
- Bộ phân nhãn còn hai nhánh chết và một tham số không đọc (không đổi phân loại).
- Câu «đầu ra dài» của khối TOOL-KILL-RULE viết không dấu nên «CAT» đọc được là «cắt» — nghĩa đúng là
  «cất»; đổi thành «LUU» ở cửa sổ kế.

**Năm dòng số của luật (c)** — một vòng (`cham-khong-tu-dot-luot`):

| Dòng | Số | Nguồn |
|---|---|---|
| Làm-xong→quyết-được | Cổng Phạm vi ≈ 5 phút · Gate 1.5 ≈ 6 phút · Cổng Bằng chứng ≈ 25 phút (gồm một câu hỏi của owner về E10). Code xong → chữ ký: **2 giờ 5 phút**, ba lượt chấm | giờ commit + sổ quyết định |
| Lượt gọi người / vòng | **4**, cả bốn trong thiết kế T3 (Cổng Đáng · Cổng Phạm vi · Gate 1.5 · Cổng Bằng chứng). Ngoài thiết kế **0**. Trần T3 = 4. Mỗi lượt một chạm (một câu gộp hoặc một dòng dán). Gate 1.5 được máy ĐỌC là duyệt khi owner dán dòng /goal không kèm chữ «duyệt» — ghi sổ, phê ở Cổng Bằng chứng | `decisions.jsonl` |
| Vòng bị hạ-tầng-kit đốt lượt chấm | **1 lượt, 1 round** — lượt chấm 1 BLOCKED vì chính khung in dấu của vòng (3/11 tác tử chạy lệnh trần); vòng sửa vật nên tự đếm round kế thay vì thử lại cùng round | `run-log.jsonl` round-tally |
| Token máy / vòng | Out-token S4: **49 955 · 62 479 · 28 498** (ba lượt). Tách theo khối: chứng-minh-vật (machine+judge+baseline) 34 % · 28 % · 40 % — tìm-lỗi (review+triage+refute) 28 % · 40 % · 38 % — tổng hợp (capture+synthesize) 38 % · 32 % · 22 %. Cache-read S4 ≈ 14,3 M · 15,6 M · 15,1 M, trong đó review ≈ 11–13 M mỗi lượt. S3 ba làn: 12 348 out-token. Phiên chính không đo | `usage-report.md` |
| Phút máy / lượt chấm | 24 · 30 · 28 phút. Đường găng cả ba là khối chứng-minh-vật (1 135 · 1 140 · 1 341 s) | `usage-report.md` |

Mốc đầu tiên tách được dòng 4 theo NHÃN tác tử thay vì theo model — nhờ chính AC-8 của vòng.

**Điều kiện tin cậy:** đường verdict ĐỔI thành phần — nguồn của mã thoát đổi từ lời khai của tác tử
sang dấu máy in. Răng hai chiều có ở ca AC-2 của vòng (tám hàng viết trước, hai đột biến), nhưng vế
«thiếu dấu» đã gỡ theo ngưỡng chết nên chiều đỏ của nó là dòng sổ S4-r1, không phải ca. Số lượt chấm
sai giữa hai mốc không tăng. Dòng 4–5 cắt được đủ.

**Dự báo năm dòng cho thay đổi của mốc này:**

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | ↓ ở kho tiêu thụ | lượt chặn vì hạ tầng thử lại cùng round, không đợi owner cho vượt trần |
| 2 | ↓ ở kho tiêu thụ | hết lượt «cho vượt trần» và `--round` tay (lượt 4 OKR: 1 lượt ngoài thiết kế) |
| 3 | ↓ | nền: 2 round đốt chắc chắn trên 63 lượt BLOCKED quét 27/09 |
| 4 | = | không thêm tác tử |
| 5 | = | khung bọc không làm chậm lệnh |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc trên kit bằng
`scripts/hieu-chuan-moc.mjs --root .`. **N không tăng so với mốc 2.18.4 — dòng vô hiệu ở mốc này**,
cấm đọc thành «0 sự cố».

**Nhát cắt có tên cho cửa sổ kế:**

1. **Lớp chép tự xoá** (`docs/plans/2026-09-23-hat-giong-lop-chep-tu-xoa-2-18-3.md`) — xếp từ 2.18.3, còn nguyên.
2. **Máy hỏi ngoài thiết kế ở S1** (`docs/plans/2026-09-22-hat-giong-may-hoi-ngoai-thiet-ke-o-s1.md`) — còn nguyên.
3. **Thẻ Cổng 2 để `scope_plain` thay các mục** — cùng lớp AC-6 vừa sửa ở Cổng 1.

## 2.18.4 — 25/09/2026

Cửa sổ 2.18.3 → 2.18.4 kéo **một ngày**, có **ba vòng** chạm engine, cả ba cùng sửa báo động giả
của **đường nền** (`feature-loop/scripts/duong-nen.mjs` — tệp engine duy nhất đổi):
`nen-cong-cu-gan-bang-lenh-con`, `nen-cay-ban-dong-dau`, `nen-chay-bang-moi-truong-nguoi-goi` (đều
T2, ký 24–25/09). Kho chờ nhận là `crm`: sau khi bản vá đầu đã gộp, đường nền của hai phiên crm mở
vòng 24/09 vẫn ghi `nen cong-cu: THIEU merge-base` và mỗi phiên đẩy một chip «sửa đường nền» cho
owner — đúng lỗi đã sửa, chỉ chưa phát hành. Mốc đi **làn V**, không dựng răng mới. Hai gói cùng lên
`2.18.4`; `diagram-design` giữ `2.7.0`. Tag `v2.18.4` gắn tại commit ký mốc sau khi gộp.

**Đổi gì** — thẻ Cổng Phạm vi thôi mang cờ vàng «nền hạ tầng đỏ» giả:

- **Lệnh mở bằng phép gán mang lệnh con thôi bị báo thiếu công cụ.** Executor dạng
  `B=$(git merge-base HEAD origin/onehub) && …` từng bị đọc thành chương trình `merge-base`. Bộ tách
  lệnh nay hiểu vùng thay thế `$(…)` `${…}` `` `…` `` và ranh giới `;` `&` `|`; lệnh chỉ-gán tra từ
  đầu của lệnh con. Chương trình vắng thật vẫn đỏ và gọi đúng tên.
- **Chân suite gọi đúng tên tệp bẩn.** Tên tệp đã theo dõi thôi bị cụt ký tự đầu (`README.md` →
  `EADME.md`), và tệp bẩn sẵn từ trước thôi bị đổ cho suite.
- **Đường nền chạy bằng môi trường của người gọi.** Tra `command -v` và chạy suite qua `bash -c` với
  env của người gọi, không qua shell đăng nhập nạp lại profile. Máy dùng fnm/nvm thôi bị báo
  «nen suite: DO SAN» giả khi PATH đăng nhập trỏ một bản node khác (đo ở crm: node 22 thay 24).

**Kho tiêu thụ làm gì khi nhận:**

- **Máy dev:** cập nhật plugin như mọi mốc, theo khối khai plugin của GUIDE, trong từng thư mục có
  scope sống. Không cần làm gì với hồ sơ đang mở; đường nền lần mở vòng kế tự đọc bằng bản mới.
- **Kho còn đường chép** (`crm`): `duong-nen.mjs` không thuộc lớp chép CI (GUIDE §5.3) — không phải
  chép gì.
- **Kho đã ghim sha:** đổi `KIT_SHA` sang commit ký mốc 2.18.4, hoặc lấy theo tag `v2.18.4`.

**Giới hạn đã khai** (owner quyết ở Cổng Bằng chứng của từng vòng, 24–25/09):

- Lệnh con mở bằng chuyển hướng (`X=$(<file)`) bị báo THIEU giả — hồi quy so với bản trước vá; 0 /
  5 113 khoá `executors.*` thật có dạng này. Hạt giống
  `docs/plans/2026-09-24-hat-giong-lenh-con-mo-bang-chuyen-huong.md`.
- `N=$((1+2)); lenh-ke` rơi vào nhánh bỏ-tra thay vì tra `lenh-ke`; trần độ sâu 8 chạm thì bỏ tra
  không in lý do.
- Khi `git status` lỗi, chân suite đọc được tập rỗng (có từ bản cũ).
- Một ca chập chờn chưa gọi tên trong mảnh suite `mjs:1/3` (đỏ một lần ở làn ghim lại, lần sau xanh).
- `check_overflow.py` của `diagram-design` vỡ `JSONDecodeError` khi nhãn tràn chứa `]` — gặp ở crm
  25/09, owner chọn không đưa vào mốc này. Hạt giống
  `docs/plans/2026-09-25-hat-giong-check-overflow-cat-json-o-ngoac-vuong.md`.

**Năm dòng số của luật (c)** — ba vòng, số theo thứ tự `lenh-con` · `cay-ban` · `moi-truong`:

| Dòng | Số | Nguồn |
|---|---|---|
| Làm-xong→quyết-được | Cổng Phạm vi cả ba đi làn V, không chờ người. Cổng Bằng chứng một lượt mỗi vòng: ≈ 5 phút · ≈ 4 giờ 25 phút · ≈ 6 giờ 27 phút (qua đêm). Code xong → chữ ký: 37 phút · 4 giờ 58 phút · 7 giờ 1 phút. Hai vòng sau không có dấu giờ trình thẻ nên không tách được giờ chờ người khỏi giờ máy | giờ commit + sổ quyết định |
| Lượt gọi người / vòng | **1 · 1 · 1**, cả ba trong thiết kế (Cổng Bằng chứng). Ngoài thiết kế **0**. Mục tiêu T2 ≤3. Số chạm không đo được — sổ chỉ cho một dấu giờ quyết mỗi vòng, hội thoại không nằm trong kho | `decisions.jsonl` |
| Vòng bị hạ-tầng-kit đốt lượt chấm | **0 · 0 · 1 lượt, 0 round**. Vòng thứ ba: round 1 lượt 1 BLOCKED (2 tác tử chấm chết, trả 9/11), thử lại cùng round trên cùng cây → PASS 6/6. Ca sống đầu tiên của «thử lại cùng round» (2.18.3) | `run-log.jsonl` round-tally |
| Token máy / vòng | Out-token **66 k · 48 k · 52 k**; không-cache **1,50 M · 1,39 M · 1,15 M**. Tách theo vai: chứng-minh-vật (machine+baseline) 29 % · 43 % · 35 % — tìm-lỗi (review+triage) 58 % · 35 % · 30 % — tổng hợp (capture+synthesize) 14 % · 22 % · 34 %. Vòng thứ ba chỉ có lượt BLOCKED: lượt thử lại chạy bằng tác tử chấm tuần tự ngoài workflow đo chi phí, không đo. Phiên chính không đo | `usage-report.md` |
| Phút máy / lượt chấm | 28 · 29 · 23 phút (+ lượt thử lại ≈ 3 phút lệnh, ≈ 6 phút dấu giờ). Đường găng cả ba là khối chứng-minh-vật (1 533 · 1 602 · 1 202 s) | `usage-report.md` + `evidence-report.md` |

Dòng 4 xếp `capture` vào tổng hợp — quyết định của người đếm, mẫu 2.18.3 không nói rõ; báo cáo chi phí
của ba vòng còn nhãn vai nên tách được theo vai thay vì theo model.

**Điều kiện tin cậy:** đường verdict không đổi thành phần — ba vòng chỉ đổi đường nền, không đổi ai
phán. Số lượt chấm sai không tăng. Dòng 4–5 cắt được, trừ vế lượt thử lại của vòng thứ ba: lượt ấy
đi ngoài workflow đo chi phí, nên dòng 4 của vòng đó thiếu một lượt — khai, không ước.

**Dự báo năm dòng cho thay đổi của mốc này:**

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | ↓ ở kho tiêu thụ | thẻ Cổng Phạm vi thôi mang cờ vàng nền giả, người khỏi đọc rồi bỏ qua |
| 2 | ↓ ở kho tiêu thụ | phiên thôi đẩy chip «sửa đường nền» cho lỗi đã sửa (đo 24/09: hai chip từ hai phiên crm) |
| 3 | = | đường nền không nằm trên đường chấm |
| 4 | = | không thêm tác tử |
| 5 | = | không đổi lượt chấm |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc trên kit bằng
`scripts/hieu-chuan-moc.mjs --root .`. **N không tăng so với mốc 2.18.3 — dòng vô hiệu ở mốc này**,
cấm đọc thành «0 sự cố».

**Nhát cắt có tên cho cửa sổ kế** (thứ tự mốc 2.18.3 đã xếp, còn nguyên; cửa sổ vừa rồi dành cho ba
vòng đường nền):

1. **Lớp chép tự xoá** (`docs/plans/2026-09-23-hat-giong-lop-chep-tu-xoa-2-18-3.md`).
2. **Máy hỏi ngoài thiết kế ở S1** (`docs/plans/2026-09-22-hat-giong-may-hoi-ngoai-thiet-ke-o-s1.md`).

## 2.18.3 — 24/09/2026

Cửa sổ 2.18.2 → 2.18.3 kéo **một ngày**, có **một vòng** chạm engine do owner gọi tên:
`ha-tang-khong-dot-luot` (T2, ký 24/09). Kho chờ nhận là `crm`, đã nâng 2.18.2 ở mọi scope sống
ngày 24/09. Mốc đi **làn V**, không dựng răng mới. Hai gói cùng lên `2.18.3`; `diagram-design` giữ
`2.7.0`. Tag `v2.18.3` gắn tại commit ký mốc sau khi gộp.

**Đổi gì:**

- **Lượt chấm chết vì hạ tầng được thử lại, không tính là một vòng.** Khi lượt S4 bị chặn chỉ vì
  hạ tầng (tác tử chấm chết, hoặc công cụ ngắt lệnh), và lượt ấy không có lỗi nào máy phải sửa
  trong hợp đồng, bộ sinh tham số chấm lại ở CÙNG round. Lượt thử lại không đếm vào trần 3 round và
  chỉ thử lại một lần. Lượt còn lỗi trong hợp đồng thì vẫn là một round sửa như trước. Tập «lỗi máy
  phải sửa» đọc đúng tập bộ chấm dùng để trả lại: lỗi chưa qua bác bỏ hoặc lượt phân loại không đủ
  thì không tính.
- **Dòng `/goal` thôi coi «bị chặn» là xong.** Khuôn mới coi là hoàn thành khi phiên đã trình thẻ
  Cổng Bằng chứng, hoặc (làn V) đã mở PR ở S5, hoặc đã dừng ở một cổng có tên. Lượt bị chặn vì hạ
  tầng mà chưa thử lại thì CHƯA hoàn thành: máy thử lại, không hỏi. Khuôn không còn đòi
  «status: verified», điều làn V không bao giờ tới.
- **Thẻ Cổng 1 của hồ sơ đã khép thôi hỏi.** Hồ sơ chấm-bởi-thực-tế chưa từng có báo cáo không còn ô
  «duyệt hay sửa», không dòng lệnh duyệt, không dòng goal.
- **Bộ kiểm của kit chạy dưới trần công cụ** (chỉ kho kit). Suite scripts chấm bằng bốn mảnh, suite
  plugins bằng ba vùng; lệnh suite dài nhất của lượt chấm là 234 s. Trước vòng, suite plugins trọn
  mất 518 s trên `main`, tức 86 % trần. Lệnh trọn và CI không đổi.

**Kho tiêu thụ làm gì khi nhận:**

- **Máy dev:** cập nhật plugin như mọi mốc, theo khối khai plugin của GUIDE, trong từng thư mục có
  scope sống. Không cần làm gì với hồ sơ đang mở.
- **Kho còn đường chép** (`crm`): không tệp nào trong lớp chép CI (GUIDE §5.3) đổi ở mốc này, nên
  không phải chép gì.
- **Kho đã ghim sha:** đổi `KIT_SHA` sang commit ký mốc 2.18.3, hoặc lấy theo tag `v2.18.3`.
- **Ai đang dán dòng `/goal` cũ:** dán khuôn mới từ thẻ Cổng 1 hoặc GUIDE mục /goal. Goal cũ đang
  chạy vẫn chạy.

**Giới hạn đã khai** (owner quyết ở Cổng Bằng chứng của vòng, 24/09):

- «Đã thử lại một lần vẫn chặn» chỉ là một dòng stderr; bộ sinh tham số vẫn thoát 0. Hạt giống
  `docs/plans/2026-09-24-hat-giong-thu-lai-roi-thoat-khac-0.md`.
- Thẻ Cổng 1 của hồ sơ đã khép còn hai nút «Sửa lại / Duyệt, cho code», và bỏ qua im lặng lỗi của bộ
  quét. Hạt giống `docs/plans/2026-09-24-hat-giong-the-cong-1-ho-so-khep-nut-va-loi-quet.md`.
- 68 hồ sơ đã ký của kit còn eval trỏ khoá suite trọn, nên lượt ghim lại của chúng chạy thêm suite
  trọn ngoài các mảnh. Suite trọn vẫn sát trần; nguy cơ có từ trước vòng.
- Thân lệnh `acceptance-card` còn đọc `one_shot: null` là «bị trả lại/bị chặn», trong khi thẻ hồ sơ
  đã khép nay cũng trả null.
- Vùng 2 của suite plugins là một khối đơn (P161, 320 s máy rảnh), không chia nhỏ hơn được nếu
  không sửa chính P161.

**Năm dòng số của luật (c) — vòng `ha-tang-khong-dot-luot`:**

| Dòng | Số | Nguồn |
|---|---|---|
| Làm-xong→quyết-được | Cổng Phạm vi đi làn V hai lần, không chờ người · Cổng Bằng chứng lượt 1 ≈ 7 phút (trả lại, nâng phạm vi 3 mục) · lượt 2 ≈ 6 phút (ký). Code xong → chữ ký cuối: 1 giờ 48 phút | giờ commit + sổ quyết định |
| Lượt gọi người / vòng | **2** lượt, **2** chạm, mỗi lượt một lệnh. Trong thiết kế **2** (Cổng Bằng chứng hai lượt). Ngoài thiết kế **0**. Mục tiêu T2 là ≤3 | sổ quyết định + hội thoại |
| Vòng bị hạ-tầng-kit đốt lượt chấm | **0**. Hai lượt đều trả đủ phép đo, 0 BLOCKED; round 1 không bị trần công cụ ngắt — ngưỡng sống đầu tiên của ô | `run-log.jsonl` round-tally |
| Token máy / vòng | 2 lượt: **241 k** out-token, **3,40 M** token không-cache. Tách theo model vì nhãn vai mất trong báo cáo: chứng-minh-vật (haiku) 32 k (13 %) · rà soát (opus) 124 k (51 %) · phân loại + chụp + tổng hợp (sonnet) 85 k (35 %). Phiên chính không đo | `usage-report.md` |
| Phút máy / lượt chấm | 35 · 29 phút, tổng 63 phút. Đường găng là chuỗi 10 lệnh suite chạy tuần tự (≈ 1 150 s máy rảnh) | `wall` + kiểm kết S3 |

Dòng 4 không tách được phân loại (thuộc khối tìm-lỗi) khỏi tổng hợp: cả hai chạy sonnet và báo cáo
chi phí của hai lượt không còn nhãn vai.

**Điều kiện tin cậy:** đường verdict không đổi thành phần — vòng này đổi cách ĐÁNH SỐ lượt và cách
CHẠY suite, không đổi ai phán. Hai thay đổi có răng hai chiều: phân hoạch mảnh có chiều đỏ (bỏ sót
tệp, ca tiêm đỏ ở từng mảnh) và chiều im (tổng PASS các mảnh = lượt trọn); đánh số lượt có ma trận
chín hàng + round-trip với bộ chấm thật + hai đột biến tách riêng. Số lượt chấm sai không tăng. Dòng
4–5 vì thế cắt được.

**Dự báo năm dòng cho thay đổi của mốc này:**

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | ↓ | lượt chặn vì hạ tầng thôi thành câu hỏi cho người |
| 2 | ↓ ở kho tiêu thụ | khuôn goal thôi ép phiên dựng lối cho người khi lượt bị chặn |
| 3 | ↓ ở kho kit | suite dưới trần, round đầu thôi BLOCKED |
| 4 | = | không thêm tác tử |
| 5 | ↓ | lượt thử lại cùng round không đốt một round sửa |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc trên kit bằng
`scripts/hieu-chuan-moc.mjs --root .`. **N không tăng so với mốc 2.18.2 — dòng vô hiệu ở mốc này**,
cấm đọc thành «0 sự cố».

**Nhát cắt có tên cho cửa sổ kế** (thứ tự mốc 2.18.2 đã xếp, còn nguyên):

1. **Lớp chép tự xoá** (`docs/plans/2026-09-23-hat-giong-lop-chep-tu-xoa-2-18-3.md`) — mốc này
   không làm; cửa sổ vừa rồi dành cho vòng owner gọi tên.
2. **Máy hỏi ngoài thiết kế ở S1** (`docs/plans/2026-09-22-hat-giong-may-hoi-ngoai-thiet-ke-o-s1.md`).

## 2.18.2 — 23/09/2026

Cửa sổ 2.18.1 → 2.18.2 kéo **một ngày**, có **một vòng** chạm engine do owner gọi tên:
`chot-may-chu-ky-sau-synthesize` (T2, ký 23/09). Kho chờ nhận là sáu kho vừa nâng 2.18.1: hai
kho đã ghim sha `8a4ea881` (oneflow #129, artifact-platform #392), ba kho đang chờ PR ghim sha
(media-library, floorplanstudio, MapPoster) và `crm` còn đi đường chép, chờ 2.18.3. Mốc đi
**làn V**, không dựng răng mới. Hai gói cùng lên `2.18.2`; `diagram-design` giữ `2.7.0`. Đây là
mốc đầu tiên có **tag** `v2.18.2`, gắn tại commit ký mốc.

**Đổi gì:**

- **Máy thôi được ký thay người trong báo cáo bằng chứng.** Tác tử tổng hợp của lượt chấm S4
  từng tự điền chữ ký người và tự đặt giờ đo. Đo 23/09: 13/84 báo cáo kit và 12/56 báo cáo crm
  mang giờ đo do tác tử đặt, 6 báo cáo crm mang giờ ở tương lai, và một chữ ký máy trên hồ sơ
  crm đã tới bước ghi tệp. Nay workflow tự ép rỗng `human_signoff`, `human_override`,
  `bypass_ack` và ép mọi `verified_at` bằng giờ engine trước khi trả báo cáo. Khối mang sang từ
  lượt trước giữ giờ gốc của nó. Chốt đổi dòng nào thì run-log có một dòng
  `kind: chot-truong-nguoi` nói số dòng đổi theo từng khoá, nên tần suất tác tử bịa vẫn đếm được.
  Người ký vẫn ký bằng `/acceptance-gate:signoff` như cũ.
- **Đường mặc định của CI là chạy cổng từ bản kit ghim sha, không chép tệp** (GUIDE §5.3, đổi từ
  23/09 trong cửa sổ này). Kho ghi `KIT_SHA` trong tệp workflow CI, job lấy kit về ngoài cây kho
  rồi chạy cổng từ đó. Từ mốc này kho cũng có thể lấy kit bằng tag:
  `git fetch --depth 1 origin refs/tags/v2.18.2`.

**Kho tiêu thụ làm gì khi nhận:**

- **Kho đã ghim sha** (oneflow, artifact-platform, và ba kho khi PR ghim sha gộp): đổi `KIT_SHA`
  từ `8a4ea881` sang commit ký mốc 2.18.2, hoặc lấy theo tag `v2.18.2`. Một PR, một dòng.
- **Kho còn đường chép** (`crm`): chép lại lớp CI theo **danh sách** ở GUIDE §5.3 cộng
  `skills/acceptance/references/opportunity-template.md`, tổng 16 tệp. Không tệp nào trong lớp
  chép đổi ở mốc này, nên kho đã đủ 16 tệp từ đính chính 2.18.1 không phải chép gì. Đường chép
  sẽ bị xoá ở 2.18.3.
- **Máy dev:** cập nhật plugin như mọi mốc. Không cần làm gì với hồ sơ đang mở. Bản engine mới
  chỉ đổi cách lượt chấm S4 ghi báo cáo.

**Giới hạn đã khai:**

- Chốt không chạm năm hình dạng override mà bộ đọc L3 vẫn đếm: giữa dòng bảng, trong chú thích,
  khoá có tiền tố trùng đuôi, bản ghi một dòng kiểu `{…}`, nội dung khối vô hướng. Danh sách một
  nguồn là khối `GIOI-HAN-CHOT` trong `acceptance-verify.js`. Nghiệm đúng tầng là neo dòng cho
  L3 của bên đọc. Owner không phê vế đó ở vòng này; nó nằm ở hạt giống
  `docs/plans/2026-09-23-hat-giong-rang-ben-doc-verified-at-chu-ky.md`.
- Chữ ký do phiên tự viết ngoài `/signoff` chưa bị chặn. Đó cũng là việc của răng bên đọc.
- Vòng đột biến `CTN-AC8-vi-phan` chạy riêng thì không tự kiểm đối chứng dương (Known limits
  Ngoài-2 của hồ sơ vòng).
- Giờ đo bịa đang nằm trong 25 hồ sơ đã ký (13 kit, 12 crm) chưa được chữa. Chúng chờ chiến dịch
  ghim lại theo run-log thật.
- `pre-merge-check.sh` dòng 376 và 397 còn đọc `lib/` theo đường của kho. Kho chạy cổng từ bản
  kit mà có hồ sơ `machine-cleared` thì chờ 2.18.3.

**Năm dòng số của luật (c) — vòng `chot-may-chu-ky-sau-synthesize`:**

| Dòng | Số | Nguồn |
|---|---|---|
| Làm-xong→quyết-được | Cổng Phạm vi ≈ 21 phút · dừng-vá ≈ 2 phút · trần 3 lượt ≈ 27 phút theo giờ tự khai trong sổ, dòng sổ ghi muộn hơn 2 giờ · ký lần 1 ≈ 16 phút · nâng phạm vi ≈ 38 phút từ lúc máy hỏi · ký lần 2 ≈ 18 phút. Code xong → chữ ký cuối: 7 giờ 8 phút | giờ commit + sổ quyết định |
| Lượt gọi người / vòng | **6** lượt, **6** chạm, mỗi lượt một lệnh. Trong thiết kế **4**: hai cổng (Cổng Phạm vi, ký lần 1) và hai điểm dừng SKILL liệt kê tường minh (dừng-vá, trần 3 lượt). Ngoài thiết kế **2**: «nâng phạm vi» sau chữ ký, ký lần 2. Mục tiêu T2 là ≤3. Đếm theo lệnh owner gõ: câu máy hỏi xác nhận và câu owner trả lời «nâng phạm vi» là MỘT lượt | sổ quyết định + git log |
| Vòng bị hạ-tầng-kit đốt lượt chấm | **0**. Năm lượt đều trả 14/14 phép đo, 0 BLOCKED. Lượt 3 REJECT vì vật | `run-log.jsonl` round-tally |
| Token máy / vòng | 5 lượt: **564 k** out-token, **6,78 M** token không-cache. Tách ba khối theo out-token: chứng-minh-vật 106 k (19 %) · tìm-lỗi 345 k (61 %) · tổng hợp 113 k (20 %). Phiên chính không đo | `usage-report.md` |
| Phút máy / lượt chấm | 30 · 28 · 40 · 30 · 24 phút, tổng 152 phút. Đường găng lượt 2 là khối máy 1 223 s trên 1 678 s, trong đó suite scripts 777 s | `wall` + bảng vai |

Dòng 4 chỉ lượt 2 còn nhãn vai. Bốn lượt còn lại tách theo model và số lượt gọi: tác tử máy chạy
haiku, rà soát chạy opus, còn triage, bác bỏ, chụp và tổng hợp chạy sonnet. Lượt 3 có hai tác tử
sonnet hai lượt gọi không phân được vai, nên khối tìm-lỗi và tổng hợp của lượt ấy lệch tối đa 5 k.

**Điều kiện tin cậy:** đường verdict không đổi thành phần. Chốt chạy SAU tổng hợp và chỉ đổi bốn
khoá, không đổi ai phán. Nó có răng hai chiều: đột biến AC-8 cho chiều đỏ, chiều im trên toàn
corpus báo cáo kit và crm (AC-6, AC-7). Số lượt chấm sai không tăng: lượt 3 REJECT đúng vật. Dòng
4–5 vì thế cắt được.

**Dự báo năm dòng cho thay đổi của mốc này:**

| Dòng | Chiều | Vì sao |
|---|---|---|
| 1 | ↓ ở kho tiêu thụ | người ký thôi phải gỡ tay chữ ký máy và giờ bịa trước khi commit |
| 2 | = | không cổng nào thêm bớt |
| 3 | = ở đường `s4-args.mjs` · ↑ ở kho tự dựng args thiếu `invokedAt` | args thiếu `invokedAt` mà báo cáo có `verified_at` thì lượt chấm BLOCKED có tên |
| 4 | = | chốt là một hàm JS, không thêm tác tử |
| 5 | = | chốt chạy trong vài mili-giây sau tổng hợp |

**Dòng hiệu chuẩn (ADR 0020):** `ĐẠT đã ký → prod đỏ: 0 / 1`, đọc trên kit bằng
`scripts/hieu-chuan-moc.mjs --root .`. N không tăng so với mốc trước ở phần kit.

**Nhát cắt có tên cho cửa sổ kế** (thứ tự owner xếp 23/09 trong `docs/plans/`):

1. **2.18.3 — lớp chép tự xoá**
   (`docs/plans/2026-09-23-hat-giong-lop-chep-tu-xoa-2-18-3.md`). Sửa hai dòng `$ROOT/lib` của
   `pre-merge-check.sh`, xoá danh sách chép ở `acceptance-init` và GUIDE, xoá ca `CE2`. Việc thứ ba
   của hạt giống, gắn tag, làm tay ở mốc này. Còn lại là đưa nó thành bước của `/signoff`.
2. **2.19 — máy hỏi ngoài thiết kế ở S1**
   (`docs/plans/2026-09-22-hat-giong-may-hoi-ngoai-thiet-ke-o-s1.md`).

## 2.18.1 — 22/09/2026

Cửa sổ 2.18.0 → 2.18.1 kéo **một ngày**, có **một vòng** chạm engine do owner gọi tên:
`ho-so-khep-thoi-hoi` (T3, ký 22/09). Mọi lỗ vá ở đây lộ ra trong đúng ngày `crm` cài 2.18.0 —
kho chờ nhận của mốc này vẫn là `crm`. Mốc đi **làn V**, không dựng răng mới. Hai gói cùng lên
`2.18.1`; `diagram-design` giữ `2.7.0`.

**Đổi gì:**

- **Hồ sơ đã khép thôi bị đếm là «cửa veto đang mở».** Hồ sơ đã nghỉ, hoặc đã chấm bởi thực tế
  với dòng quan sát đủ vế, không còn hiện trong dòng NOTE của lưới trước-merge lẫn thẻ mở phiên.
  Cả hai hỏi CHUNG một vị từ `hoSoDaKhep`.
- **Thẻ của hồ sơ đã khép không còn ô hỏi nào.** Trước bản này, 15 hồ sơ nghỉ vẫn mang câu «veto
  hay để yên». Hồ sơ thực tế thiếu dòng quan sát KHÔNG được gọi là khép — thẻ vẫn hỏi «ký hay trả».
- **Làn máy-đi-trước đọc cả tệp phát hiện.** Báo cáo để trống «Ngoài hợp đồng» mà
  `review-findings.md` còn mục chưa ai quyết thì hồ sơ không còn là xanh-sạch. Mục đã có dòng sổ
  gate2 của người («Ngoài-N») thì coi là đã định tuyến, không bắt ký lại.
- **Lớp CI vendored lên 15 tệp**, tính bằng bao đóng nạp của ba lệnh CI. `crm` từng đỏ CI ngày
  cài vì thiếu `product-map.mjs` và `trang-thai-ho-so.cjs`.

**Kho tiêu thụ phải làm khi cài:** đồng bộ lớp CI theo **danh sách** ở GUIDE §5.3 (không theo
con số: kho ở 2.18.0 thêm 5 tệp, kho ở 2.17 thêm 6, kho ở 2.16 thêm 7 — đo 23/09 trên sáu kho) và
**xoá** `lib/out-of-contract.js` — tệp đổi tên thành `lib/out-of-contract.cjs`.

**Đính chính 23/09/2026:** danh sách 15 tệp còn thiếu `skills/acceptance/references/opportunity-template.md`
mà `product-map.mjs` đọc; chép 15 tệp thì lệnh bản đồ thoát 2 (ENOENT). **Kho nâng từ bản dưới
2.13:** bản này thôi miễn cho làn ghim lại chỉ-chạy-suite (ADR 0014, 0015) — hồ sơ ghim bằng làn
ấy sẽ đỏ `[cua-van-hanh]` ngay lượt CI đầu (media-library: 9 hồ sơ); chạy chiến dịch ghim lại
(GUIDE §7.1) trước khi merge PR nâng. Từ 23/09 GUIDE §5.3 đổi đường mặc định sang **chạy cổng từ bản
kit ghim sha, không chép tệp** — hồ sơ: `docs/findings/2026-09-23-nang-sau-kho-len-2-18-1.md`.

**Giới hạn đã khai:** nhãn «Ngoài-N» là vị trí mục trong tệp phát hiện, nên một lượt chấm mới có
thể làm dòng sổ cũ trỏ nhầm mục (hạt giống `docs/plans/2026-09-22-hat-giong-nhan-ngoai-n-neo-theo-noi-dung.md`);
mutant 2 trong bộ đo của hồ sơ đã ký `lan-v-khong-phai-cho-ky` hỏng vì chữ ký hàm mới.

## 2.18.0 — 21/09/2026

Cửa sổ 2.17 → 2.18 kéo **hai ngày**, có **hai vòng** chạm engine, cả hai do owner gọi tên:
`ghim-lai-noi-ra-o-khong-do` (T2, ký 20/09) và `nhan-trang-thai-va-reality` (T3, ký 21/09,
ADR 0020). Đây là mốc đầu tiên có **kho chờ nhận đo được trước khi cắt**: ba hồ sơ ở `crm`
đang chờ đúng ba thứ bản này mang tới. Mốc đi **làn V**, không dựng răng mới. Hai gói cùng
lên `2.18.0`; `diagram-design` giữ `2.7.0` vì không đổi một dòng.

**Đổi gì:**

- **Test của kho thôi bị đếm là thước.** Trước bản này, kho làm TDD bị phạt: mỗi lần sửa một
  tệp test bị đếm là một «nhát sửa thước», và ba nhát là lượt chấm bị chặn. Ở `crm`, ba nhát
  vào `apps/api/test/*.spec.ts` đã làm trần nổ đúng như thế. Nay test của kho là vật. Để
  không mất lưới, thước chuyển thành **chỉ-đọc trong lượt chấm**: máy chụp băm các tệp thước
  trước lượt và so lại sau lượt. Lệch thì thẻ khoá với nhãn «thước lệch» và nêu đúng tệp.
- **Thẻ Cổng Bằng chứng gọi đúng tên thứ đang gãy.** Trước đây mọi BLOCKED trông giống
  nhau: thẻ không có dòng lệnh, và người lái không có ô nào để chấp nhận một đồng hồ chưa
  đọc. Nay thẻ tách ba nhãn. **«Không đọc được ở đây»** là bàn đo không chạy được: thẻ mở ô
  ký có tên, kèm ba lối và ba giá. **«Hệ thống chết»** khoá lần đầu và mở sau đúng một lần
  thử lại. **«Thước lệch»** luôn khoá. Đỏ vì sản phẩm sai thì vẫn khoá như cũ. Ký trên cạnh
  gãy không hạ verdict: báo cáo giữ BLOCKED, và mỗi mục mang một dòng sổ có tên.
- **Reality có quyền đóng hồ sơ.** Một hồ sơ mà vật đã chạy trên prod từ lâu không còn phải
  dựng thêm thước chỉ để đóng. Lệnh mới `/acceptance-gate:observed` cho **người** ghi bản dựng
  đang phục vụ prod, ngày quan sát và tên. Hồ sơ chuyển sang «đã chấm bởi thực tế», rời nhóm
  đang dở, và mọi việc thước trên nó bị khoá. Lệnh này khoá với máy như sáu thao tác cổng
  người kia.
- **Thẻ in nguyên văn ý định.** Câu «vì sao làm việc này» từ ô cơ hội đi suốt tới lúc ký.
- **Một dòng hiệu chuẩn cho chữ «đủ».** `scripts/hieu-chuan-moc.mjs` in «ĐẠT đã ký → prod
  đỏ: k / N». Khi chưa hồ sơ nào có dòng quan sát prod, dòng in «vô hiệu» chứ không in «0 sự
  cố».
- **Ghim lại nói ra ô nó không đo.** Dòng ghim và thẻ cả hai cổng nêu các ô ngoài làn máy,
  ô mà diff đã chạm vật đo, và AC không có chốt máy. Không đổi hành vi chặn nào.

**Ai bị ảnh hưởng / làm gì:**

- **`crm`:** nâng engine, rồi đóng hoặc chấm ba hồ sơ đang chờ bằng các lối mới. Không phải
  dựng thêm bàn đo nào.
- **Mọi kho:** lớp tệp chép vào CI tăng từ **9 lên 10**. Chép lại
  `scripts/pre-merge-check.sh`, `scripts/recheck-evidence.cjs`, `lib/workspace-record.cjs`,
  và **thêm** `lib/nhan-canh-gay.cjs`, cùng một lượt. Thiếu tệp mới thì hai bộ đọc của lưới
  không nạp được.
- **Kho có hồ sơ đã ký dùng trần nhát sửa thước:** eval của trần ấy mất tiền đề. Ở kit, đó
  là `thuoc-co-cua` E17. Cho hồ sơ ấy nghỉ bằng một dòng sổ ở chiến dịch ghim lại.

**Giới hạn đi cùng bản này** (nguyên văn ở mục Notes của
`_acceptance/nhan-trang-thai-va-reality/contract.md`): hồ sơ còn ở nháp vẫn nhảy thẳng sang
«đã chấm bởi thực tế» được, vì hook tự nhận là chặn nhưng không có mã nào chặn. Nhánh «không
tìm thấy lần lưu dòng quan sát» chưa có ca đỏ, và thông điệp của nó gợi ý sai cách sửa. Bộ
đếm thước bỏ qua phép so khi tệp tham số hỏng.

## 2.17.0 — 19/09/2026

Cửa sổ 2.16 → 2.17 kéo **một ngày**, có đúng **một vòng** chạm engine (`ho-so-nghi`, T3, ký
với giới hạn) cộng một bản vá đã ký từ cửa sổ trước (`nen-cong-cu-lenh-shell`). Mốc đi **làn
V**: một lượt người ở Cổng Phạm vi, không dựng răng mới, năm dòng số đếm tay. Hai gói cùng lên
`2.17.0`; `diagram-design` giữ `2.7.0` vì không đổi một dòng.

**Đổi gì:**

- **Một hồ sơ đã ký mà lời hứa của nó chết thì thôi chặn mọi PR.** Trước mốc này, một hồ sơ đã
  ký xong rồi mất tiền đề — kho nguồn của một phần phụ thuộc biến mất, nhà cung cấp gỡ một mô
  hình, hay chính đội cố ý đổi vật sau chữ ký — không có lối ra nào: luật đòi ghim lại, mà
  không ai ghim được. Người vận hành phải bỏ qua bằng tay ở mỗi lần mở PR. Nay có lối ra: một
  người viết **một dòng** vào sổ quyết định của hồ sơ, mang tên mình và một câu lý do. Khối
  lệnh bấm được nằm ở mục «Cho một hồ sơ nghỉ» trong sổ tay. Hồ sơ ấy rời khỏi lưới, và
  **không tệp đã ký nào đổi một byte** — chữ ký là sử liệu. Bốn nơi đọc cùng hỏi một hàm, nên
  lưới, bộ kiểm lại bằng chứng, bản đồ và thẻ nói cùng một chuyện. Mở lại bằng một dòng nữa.
- **Chỉ hồ sơ đã có chữ ký người mới nghỉ được.** Đây là nhát thu phạm vi có căn cứ đo được:
  trước khi thu, một hồ sơ bị bác và chưa ai ký, thêm đúng một dòng, là cổng thoát xanh.
  «Nghỉ» nghĩa là một lời hứa **đã ký** nay không kiểm lại được; hồ sơ chưa qua cổng thì bác
  hoặc xếp lại ở tầng cơ hội. Hồ sơ đi làn máy-đi-tiếp không có chữ ký nên phải ký trước.
  Dòng viết thiếu, một câu văn xuôi, hay thư viện vắng: tất cả chấm như hồ sơ đang sống, và
  lưới **nói ra** vì sao thay vì im.
- **Cảnh báo sai trên thẻ duyệt phạm vi đã tắt.** Đường nền hạ tầng đọc từ đầu của mỗi lệnh
  khai trong cấu hình rồi hỏi máy xem chương trình ấy có không. Lệnh dựng bằng cú pháp shell
  bị cắt cụt thành một chuỗi vô nghĩa, nên nó báo «thiếu công cụ» cho một công cụ vẫn chạy
  tốt. Một kho tiêu thụ vì thế mang cờ vàng trên **mọi** thẻ Cổng Phạm vi vì lý do sai — mà cờ
  luôn bật là cờ người ta học cách bỏ qua. Nay nó chỉ tra khi lệnh thật sự bắt đầu bằng một
  tên chương trình, và nói ra khoá nào nó cố ý không tra.

**Ai bị ảnh hưởng / làm gì:**

- **Kho đang bị một hồ sơ chết tiền đề chặn:** nâng engine, rồi viết một dòng nghỉ cho hồ sơ
  ấy theo khối lệnh trong sổ tay. Không cần migrate gì, không đụng hồ sơ nào khác.
- **Kho khai executor dựng bằng cú pháp shell:** cờ vàng thường trực trên thẻ Cổng Phạm vi sẽ
  tắt sau khi nâng. Không phải làm gì thêm.
- **Mọi kho:** lớp tệp chép vào CI có **ba** tệp đổi (`scripts/pre-merge-check.sh`,
  `scripts/recheck-evidence.cjs`, `lib/workspace-record.cjs`) — chép lại ba tệp ấy cùng lượt
  nâng. Bộ kiểm lại bằng chứng nay nạp `lib/workspace-record.cjs`; tệp ấy vốn đã nằm trong
  danh sách chép, và cả năm kho đang chạy bộ kiểm lại đều đã có nó (đo 19/09).

**Giới hạn đi cùng bản này** (nguyên văn ở `_acceptance/ho-so-nghi/contract.md` mục Known
limits, mỗi mục kèm lệnh tái lập): bản đồ và bộ quét còn lệch nhóm ở hai hình dạng hiếm (hồ sơ
nghỉ có phiên nghiệm thu, hoặc có ô cơ hội hỏng); ba phép đo của chính vòng chưa đủ chặt, trong
đó một đối chứng chưa bao giờ chạy. Cả năm là **phép đo**, không phải hành vi; vật sản phẩm qua
mọi phép đo máy và năm lệnh suite ở cả ba lượt chấm.

## 2.16.0 — 18/09/2026

Cửa sổ 2.15 → 2.16 kéo khoảng **một ngày** — ngắn nhất từ khi kit đếm năm dòng số.
Trong ngày đó kho chạy đúng **một** vòng meta, `thuoc-co-cua` (T3, ký 17/09), đúng
vòng mà mốc trước đã gọi tên sẵn. Nó lấy ba câu hỏi từ bảng 23 lớp hạ tầng — đứng
được trước khi chấm · chạy không đè nhau · cửa cho thước — và biến cả ba thành vật
máy giữ. Ba việc còn lại của cửa sổ là vá và sổ sách, không việc nào chạm engine.
Mốc này cũng chạy **chiến dịch ghim lại**, thứ hai cửa sổ trước đã hoãn — và nó
đỏ, nên nay có số thay cho phán đoán: một lượt làn trên trọn 72 hồ sơ đã ký tốn
2 giờ 25 phút máy, gặp 14 hồ sơ mất tiền đề, và vì luật «làn đỏ thì không ghi gì»
nên ghim lại được 0 hồ sơ. Hai gói cùng lên `2.16.0`; `diagram-design` giữ
`2.7.0` vì không đổi một dòng.

**Đổi gì:**

- **Tường hạ tầng lộ ở đầu vòng, không lộ giữa lượt chấm.** Trước đây một công cụ
  thiếu hay một lưới chưa cắm chỉ lộ khi lượt chấm đã chạy được nửa đường, và lượt
  ấy trả BLOCKED — ở vòng sản phẩm gần nhất, 2 trên 3 lượt chấm mất vì lớp này và 4
  trên 8 lần gọi người là hạ tầng. Nay đầu S1 có một **đường nền hạ tầng** chạy bằng
  máy, không LLM, bốn chân: mọi lệnh executor có trên máy chưa · các lệnh suite chạy
  một lần lần lượt rồi cây còn sạch không · lưới trước-merge chạy được như trên CI
  không · ba bản bộ máy có khớp nhau không. Kết quả thành một khối «Nền hạ tầng» trên
  thẻ Cổng Phạm vi, nên thứ chỉ người gỡ được gom đúng một lần vào lời mời cổng thay
  vì rải ra từng lượt. Hồ sơ cũ không có khối này thì thẻ treo một cờ vàng, không chặn.
- **Lệnh suite trong lượt chấm chạy lần lượt.** Làn chấm vẫn chạy mọi lệnh song song,
  kể cả những lệnh chạy trọn một bộ test trên cùng một cây. Hệ quả đã đo ở bốn kho: hai
  suite giẫm lên nhau, một chốt «cây sạch» bắt nhầm thư mục tạm của suite kia, và lượt
  chấm đỏ vì hạ tầng chứ không vì vật — chính lượt chấm 1 của mốc trước mất vì thế. Nay
  lệnh suite xếp một hàng tuần tự; lệnh eval vẫn song song như cũ.
- **Thẻ Cổng Bằng chứng thôi gọi một giới hạn đã khai là trượt.** Một eval được phép
  khai trước rằng mã thoát mong đợi của nó khác 0. Làn ghim lại đã hiểu điều đó từ
  2.11.0, nhưng thẻ thì không: nó đọc mọi mã khác 0 là trượt và nói ngược danh sách
  eval đỏ. Nay thẻ đọc cùng một nguồn với làn.
- **Lượt chấm nghe lời khai «không chạy».** Một eval tự khai `status: not-run` vẫn bị
  bộ sinh args đưa vào lượt chấm rồi chết ở đó — ca thật: một hồ sơ ở repo tiêu thụ
  phải đổi sang khai mã thoát để né, và một eval của vòng sản phẩm gần nhất bị thi
  hành rồi BLOCKED. Nay bên viết args và làn ghim lại rút danh sách từ **cùng một hàm**,
  và báo cáo nói ra ô bị loại bằng một dòng thay vì im.
- **Sửa thước có cửa.** Kit vốn đếm và chặn được «ngoài hợp đồng», nhưng việc sửa chính
  phép đo thì không có tên, không được đếm, không có trần — ở hai kho tiêu thụ, một
  phiên có 9 chỗ hỏng thước so 1 chỗ hỏng vật và 701 dòng thước so 20 dòng vật. Nay một
  bộ đếm suy từ git xếp mỗi tệp đổi vào một lớp và đếm số **nhát sửa thước** kể từ lúc
  hợp đồng sang «code xong»; thẻ Cổng Bằng chứng in một dòng «vật · thước · nhát»; và
  từ nhát thứ ba, bộ sinh args **từ chối sinh** rồi trình ba lối cho người: khai giới
  hạn có tên, đổi cách đo, hay mở một vòng có chủ ngữ là thước. Người chọn thì một dòng
  sổ mở van và mốc đếm dời tới đó.

**Ai bị ảnh hưởng / làm gì:**

- **Repo tiêu thụ — không có bước migrate.** Mọi khoá mới đều có đường đọc-cũ.
- **Repo tiêu thụ — lượt chấm có thể DÀI hơn.** Lệnh suite nay tuần tự, nên đường găng
  dài ra ở repo có nhiều suite nặng chạy song song được. Đổi lại là lượt chấm thôi đỏ
  giả vì hai suite giẫm nhau.
- **Repo tiêu thụ — eval khai không-chạy thôi bị thi hành.** Repo nào đã lách bằng cách
  khai một mã thoát mong đợi có thể khai lại cho đúng.
- **Repo tiêu thụ — lớp CI vendored:** không tệp nào trong bộ chín tệp đổi ở mốc này,
  không phải chép lại.

**Giới hạn đã khai:** đường nền hạ tầng chạy nền song song với lúc S1 còn viết tệp có
thể báo cây bẩn vì tệp của chính vòng; kho tự host kit không tự nhận ra điều đó với
lệnh mà tài liệu dặn, nên chân kiểm ba bản bộ máy có thể lệch giả. Ba phép đo của chính
vòng — hai ca thẻ và một ca chiều đỏ — chưa độc lập với nhau, đã tách thành một ô riêng
cho cửa sổ sau.

**Chi phí của chính cửa sổ:** vòng meta duy nhất tốn 54,8 triệu token cho hai lượt thi
công và ba lượt chấm, trong đó 30,0 triệu ở lượt chấm. Chiến dịch ghim lại của mốc
thêm 2 giờ 25 phút máy và không ghim được hồ sơ nào. Khối tìm-lỗi chiếm 71 % token
lượt chấm — vòng này không chạm giao diện nên không có làn nào khác chia mẫu số. Lượt
gọi người 5 so trần 4, vòng thứ năm liên tiếp vượt trần; lượt vượt là một lần owner phải
tự bắt lỗi mà bộ chấm cho qua. Một lượt thi công chết trọn vì hạn mức phiên. Số đầy đủ
và nhát cắt cho cửa sổ kế ở khối Notes của hồ sơ mốc.

## 2.15.0 — 17/09/2026

Cửa sổ 2.14 → 2.15 chạy dưới quyết định R của owner (16/09): không mở vòng meta
mới, đo cái đã ship trên một vòng sản phẩm thật. Vòng đó là `skill-system-v1` ở
OneFlow, ký 17/09 — lần đầu sau hai cửa sổ có một tính năng tới tay người dùng
trên kit mới. Cửa sổ vẫn có một vòng meta đã ký, `guide-chep-ci-buoc-vao-writer`,
ký buổi sáng trước khi R được chốt — đúng trần một vòng của luật. Ba việc nhỏ của
kit vào cửa sổ qua chip sau R; owner quyết đếm chúng là vá-trong-mốc và đếm đủ. Hồ sơ mốc `_acceptance/release-2-15-0/` có tiêu chí
cho cả ba, cùng năm dòng số lần đầu có cột từ repo tiêu thụ. Hai gói cùng lên
`2.15.0`; `diagram-design` giữ `2.7.0` vì không đổi một dòng.

**Đổi gì:**

- **Thẻ `/start` thôi mời viết code cho thứ đã ở nhánh gốc.** Ca thật ở
  crm-onehub 16/09: một hồ sơ đã merge từ 04/09 bị đặt ngược về «đã duyệt» để
  xếp lại, thẻ đọc thành «viết code», và một phiên 8 giờ 25 phút chấm lại thứ
  đang chạy trên prod. Nay hồ sơ «đã duyệt» có bằng chứng mang commit đã nằm
  trong lịch sử của cây — kể cả bản bằng chứng đã đổi tên khi xếp lại — hiện
  thành dòng riêng «vật đã nằm trong nhánh gốc», không có bước máy kế. Người chọn
  một trong hai lối ngay trong câu hỏi chọn sẵn có: đóng theo quan sát, hoặc chấm
  lại. Không thêm câu hỏi, không thêm cổng. Đo trên crm-onehub: cả bốn hồ sơ cùng
  hình dạng rơi vào dòng mới.
- **Lượt ghim lại dừng khi một phép đo ghi đè bằng chứng đã ký.** Cũng ở
  crm-onehub 16/09: một phép đo trong suite chung ghi lại tệp bằng chứng của một
  hồ sơ đã ký sau mỗi lượt chạy, ở mọi worktree, mất khoảng 450 dòng so bản đã
  ký, và không răng nào thấy. Nay làn ghim lại chụp cây của mọi hồ sơ đã thông
  Cổng Bằng chứng trước suite và sau eval; có tệp bị chạm thì làn đỏ, in đường
  từng tệp, không ghi gì. Luật đi kèm: lệnh chạy lại ghi tạo phẩm ra
  `.acceptance-runs/<slug>/` hoặc thư mục tạm, không bao giờ vào `_acceptance/`.
  Hai trạng thái «đã thông cổng» của răng hỏi đúng một nguồn trong bộ máy, không
  chép — owner đã veto lối khai gạch hai tệp trong một hồ sơ đã ký.
- **Dòng `/goal` thôi chặn hai kiểu dừng hợp lệ.** Ở vòng R1, hook `/goal`
  chặn 11 lần máy dừng đúng luật: 2 lần khi máy chờ người cài một công cụ còn
  thiếu trước bước nghiệm thu, 9 lần khi máy dừng ở trần sửa thước chờ người chọn
  lối — và máy trả lời lại cùng một câu 7 lượt. Bộ chấm của hook hiểu «chờ người»
  là chỉ ở tầng cả vòng. Khuôn mới nói rõ hai kiểu dừng giữa vòng ấy cũng là «chờ
  người», với điều kiện máy nêu đích danh tiền đề hoặc các lối để chọn; dừng không
  nêu gì vẫn bị chặn. Hiệu lực thật chỉ đo được ở vòng sản phẩm kế.
- **Kho kit: thẻ `/start` đếm vòng meta đang mở.** Luật cho tối đa một vòng meta
  giữa hai mốc, nhưng cửa sổ 2.13 → 2.14 có hai vòng chạy song song ở hai phiên
  và con số chỉ lộ khi mốc đếm. Ở chính kho kit, thẻ nay in «vòng meta đang mở
  trong cửa sổ: N» kèm tên, và cờ khi N từ 2 trở lên. Không cổng, không lệnh.
  Repo tiêu thụ không thấy dòng này.

- **Danh sách chép lớp CI ở GUIDE §5.3 khai đủ chín tệp**, và một phép đo buộc
  hai bản khai danh sách ấy vào các tệp mà cổng merge thật sự nạp. Trước đó GUIDE
  thiếu hai tệp; kho chép theo GUIDE sẽ tắt lặng một lớp cưỡng chế.

**Ai bị ảnh hưởng / làm gì:**

- **Repo tiêu thụ — làn ghim lại có thể ĐỎ sau khi update.** Script đo nào còn
  ghi tạo phẩm vào thư mục bằng chứng của một hồ sơ đã ký sẽ làm làn dừng, kèm
  đường tệp bị chạm. Việc phải làm: chuyển đích ghi của script đó sang
  `.acceptance-runs/<slug>/` (thêm thư mục này vào `.gitignore`). crm-onehub là ca
  đã biết, ở phép đo lai-ra-man của vòng chan-lai-component-ra-man.
- **Repo tiêu thụ — thẻ `/start`:** không có gì phải làm. Hồ sơ «đã duyệt» mà vật
  đã merge sẽ tự hiện ở dòng mới ở lần quét kế.
- **Repo tiêu thụ — lớp CI vendored:** không tệp nào trong bộ chín tệp đổi ở mốc
  này, không phải chép lại.
- **Kho kit:** thẻ mở phiên có thêm một dòng đếm vòng meta.

**Giới hạn đã khai:** phép hỏi «vật đã ở nhánh gốc» so với HEAD của cây đang
quét, không với nhánh gốc có tên. Lối «đóng theo quan sát» chưa có trạng thái hồ
sơ để ghi, nên dòng vẫn hiện sau khi ghi quyết định — nguyên thuỷ «xếp lại cho
vòng» còn thiếu, đã có tên ở ô `thuoc-co-cua`. Vòng S4 và CI chưa chụp cây hồ sơ,
chỉ làn ghim lại chụp. Dòng đếm vòng meta nhận hồ sơ mốc theo tên
`release-<x>-<y>-<z>`.

**Chi phí của chính cửa sổ:** vòng sản phẩm R1 tốn 147,8 M token cho bốn lượt S4,
cùng cỡ vòng meta nặng nhất của 2.14. Khối tìm-lỗi rơi về 9,5 %, nhưng làn `ui`
chiếm 91 % lượt cuối. Lượt gọi người 7 cộng 1 so trần 4, vòng thứ tư liên tiếp vượt trần.
Việc meta của cửa sổ không có số token nào: vòng đã ký không có báo cáo chi phí, các phiên chip không chạy `wf-usage`.
Số đầy đủ và nhát cắt cho cửa sổ kế ở khối Notes của hồ sơ mốc.

## 2.14.0 — 15/09/2026

Cửa sổ 2.13 → 2.14 có **hai** vòng đã ký, trong khi luật (b) cho một. Hồ sơ mốc
`_acceptance/release-2-14-0/` ghi thẳng điều đó, cùng năm dòng số của cả hai vòng
đếm bằng một luật và đối chiếu chéo giữa hai phiên. Hai gói cùng lên `2.14.0`;
`diagram-design` giữ `2.7.0` vì không đổi một dòng.

**Đổi gì:**

- **Trạm phân loại phạm vi thôi hỏng vì định danh do máy-nói chép sai** (vòng
  `do-tin-tram-phan-loai`). Trước đây kết quả phân loại được ghép về từng phát
  hiện bằng tiêu đề và đường dẫn do tác tử chép lại; chép lệch một ký tự là cả
  lượt rơi về đường «bác bỏ tất cả». Hai số đo, từ HAI vòng khác nhau — nói rõ để
  không ai đọc thành một: vòng `khoi-tim-loi-tra-phi-theo-vat` hỏng **3/6** lượt
  vì lớp này; và ở vòng `chu-ky-khong-tu-lam-hoa-cu`, lượt mất phân loại tốn
  **37 tác tử · 32,7 M token** so **13,7–16,7 M** ở bốn lượt có phân loại chạy
  đúng của cùng vòng. Lượt PASS của vòng ấy (50,2 M) đứng NGOÀI phép so vì nó
  chạy đối chứng đầy đủ trên cây đã gộp — bản trước của mục này gộp nó vào «mọi
  lượt lành» và vì thế nói quá. Nay mỗi phát hiện gửi đi mang một **mã do máy đúc**, kết
  quả ghép theo mã trước, mã lạ bị bỏ, và khi kết quả thiếu mã nào thì máy **hỏi
  lại đúng một lần** chỉ phần thiếu trước khi đặt cờ hỏng. Luật fail-toward-human
  không đổi: hỏi lại vẫn thiếu thì bác bỏ chạy toàn bộ như cũ.
- **Chữ ký thôi tự làm bằng chứng của chính nó hoá cũ.** Đo 14/09: từ lúc owner
  gõ «Ký» tới lúc báo sẵn-sàng-merge mất **54 phút** và **≈ 42 M token**, và
  **7/7** chữ ký của tuần đều chạy **ba** lượt làn máy ≈ 13 phút. Nguyên nhân
  không phải xui: ca canh định tuyến chỉ soi hồ sơ ĐÃ ký, nên chính chữ ký buộc
  bản ghi mốc thêm một dòng — mà tệp ấy là code, nên lưới trước-merge gọi bằng
  chứng hoá cũ và bắt ghim lại. Hai nhát: bản ghi mốc nay là **vật máy sinh**
  (dòng của nó do một lệnh sinh ra ngay trong lượt ký, cùng lớp với bản đồ sản
  phẩm — ADR 0019), và **làn trước chữ ký tự bỏ qua khi cây không đổi so với
  mốc đã chứng** (`--skip-unchanged`). Cây đã đổi sau khi chứng thì làn vẫn
  chạy trọn và luật đỏ y nguyên.

**Ai bị ảnh hưởng / làm gì:**

- **Repo tiêu thụ — HÀNH VI của engine: không có gì phải làm.** Trạm phân loại
  đòi tác tử trả thêm một trường mã; không trả thì rơi về khoá cũ. Cờ
  `--skip-unchanged` là tường minh, mặc định làn vẫn chạy trọn.
- **Repo tiêu thụ — LỚP CI VENDORED: PHẢI chép lại.** Câu trên chỉ nói về hành
  vi engine; nó KHÔNG miễn cho bạn bước chép. Bản đầu của mục này để mỗi câu
  «không có gì phải làm» nên đọc thành cả hai, và đợt rollout 16/09 cho thấy
  điều đó sai: so với **2.11.0** có **4/9** tệp đổi (`pre-merge-check.sh`,
  `evidence-core.cjs`, `ac-line.cjs`, `md-section.cjs`); kho còn ở 2.8.0/2.9.0
  thì thiếu hẳn `eval-yaml.cjs` và `lop-nhin-thay.cjs`, mà thiếu tệp nào là
  **tắt lặng một lớp cưỡng chế** trong khi CI vẫn xanh. Chép **đủ 9 tệp** theo
  khối `INIT-CI-COPY-LIST` của `commands/acceptance-init.md`.
- **Repo tiêu thụ — hai cái bẫy đo được trong đợt rollout đó:**
  - **PR nâng lớp vendored đỏ ở luật T1-escape** nếu kho chưa khai 9 tệp
    kit-owned trong `t1_skip_globs` (chúng là THƯỚC, không phải product code).
    Kho khai chúng trong `t3_paths` thì phải **rút khỏi t3_paths** — cổng kiểm
    `t3_paths` TRƯỚC `t1_skip_globs`, nên chỉ thêm vào skip là vô ích.
  - **Chạy `pre-merge-check` trước khi commit là phép đo nói dối:** luật
    T1-escape đọc diff ĐÃ COMMIT, nên bản vừa chép còn nằm ngoài commit là vô
    hình với nó. Bảy kho báo `clean` ở local rồi ba kho đỏ trên CI vì đúng lớp
    này. Kiểm sau commit, trên worktree dựng từ chính nhánh đó.
- **Kho tự host kit:** lượt ký ra sẵn-sàng-merge trong vài phút thay vì cả giờ
  (ADR 0019).

**Giới hạn đã khai:** bảy mục của vòng `do-tin-tram-phan-loai` đều ở tệp ca
hoặc chẩn đoán nội bộ; tải gửi trạm phân loại còn viết ở hai chỗ — đã vào hạt
giống cửa sổ kế (`docs/plans/2026-09-15-hat-giong-mot-nguon-tai-gui-triage.md`).
Vị từ «cây bằng pin» phía bash và phía JS chỉ đồng nghĩa trên danh sách T1 hiện
tại, ngưỡng đang đếm ở ADR 0019.

**Chi phí của chính cửa sổ (máy đo, hai vòng):** ≈ 199,9 M token cho hai vòng
meta; lượt gọi người **5 và 5** so trần 3 — mọi lượt vượt đều là lỗi hình thức
của máy, không lượt nào là quyết định thật. Số đầy đủ và chín nhát cắt cho cửa sổ
kế ở khối Notes của hồ sơ mốc.

## 2.13.0 — 14/09/2026

Cắt số tại `ea26fdfe` (14/09). Mục này ghi những gì đã gộp vào nhánh chính từ
lúc 2.12.0 được ký (`7e260d4b`, 14/09) tới lần cắt đó.

Trọn phần dưới đây đến từ MỘT vòng: `khoi-tim-loi-tra-phi-theo-vat` — vòng
meta duy nhất của cửa sổ 2.12 → 2.13 (luật (b), owner gọi tên 14/09). Hồ sơ:
`_acceptance/khoi-tim-loi-tra-phi-theo-vat/`.

**Đổi gì:**

- **Khối tìm-lỗi của S4 nay trả phí theo vật, không theo hồ sơ.** Đo trên 20
  lượt chấm (534,6 M token) thấy review + refute chiếm **83 %** token S4, mà
  **3/4** phát hiện đã trả tiền bác bỏ lại bị xếp ra ngoài hợp đồng — tức máy
  trả tiền chứng minh thứ chính nó không được sửa. Năm nhát cắt:
  - **Phân loại phạm vi đứng TRƯỚC bác bỏ.** Chỉ phát hiện trong hợp đồng mới
    trả phí bác bỏ; mục ngoài hợp đồng đi thẳng sang người ở Cổng Bằng chứng,
    mang cờ «chưa qua bác bỏ». Đo được: một lượt chấm của 2.12.0 chạy **20** tác
    tử bác bỏ và cả 20 đều soi hồ sơ chứ không soi vật; lượt PASS của vòng này
    chạy **0**, vì cả 12 phát hiện đều được xếp ngoài hợp đồng nên không mục nào
    phải trả phí bác bỏ. Hai lượt có phân loại lành khác chạy 5 và 0.
  - **«Vùng vật» có tên máy đọc.** Làn tìm-lỗi tập trung vào tệp thật sự đổi,
    thôi soi văn bản hồ sơ của chính vòng. Trước đó 20/20 tác tử bác bỏ soi hồ
    sơ và 0 soi vật.
  - **Mỗi phát hiện có một dòng trong sổ chạy**, nên lượt sau không chấm lại
    mục ngoài hợp đồng mà tệp của nó không đổi.
  - **Làn đối chứng rời đường găng.** Nó là tín hiệu phụ nhưng từng giữ đồng hồ
    của cả lượt; nay chạy riêng, chỉ đợi ở điểm muộn nhất cần.
  - **Thước token và phút.** `wf-usage` đo thời gian theo vai trò và sinh
    `usage-report.md`, tách ba khối chứng-minh-vật / tìm-lỗi / tổng hợp.

- **North star có thêm chi phí máy.** Thước của kit nay đếm cả **token và phút
  máy trên mỗi kết quả ship**, không chỉ giờ người. Dòng người vẫn đứng trước
  dòng máy: token giảm mà lượt gọi người tăng là thất bại. Luật (c) đi từ ba
  lên **năm dòng số** mỗi mốc phát hành.

- **Nghi thức kiểm phép đo nay HAI chiều.** Trước đây kit chỉ hỏi «phá vật thật
  thì phép đo có đỏ không» (độ nhạy). Nay hỏi thêm «chạm một thứ KHÔNG phải vật
  thì phép đo có IM không» (độ đặc hiệu). Thiếu chiều thứ hai, mọi luật về phạm
  vi của kit không thể sai được trong bất kỳ phép đo nào đang chạy.

- **Thẻ Cổng Bằng chứng nói đúng hơn.** Khối ngoài hợp đồng thôi nói các mục đó
  «là thật» — chúng chưa qua bác bỏ đối kháng, và thẻ nay nói vậy.

**Ai bị ảnh hưởng / làm gì:**

- **Kho tiêu thụ đang giữa một vòng lặp:** không có gì phải làm. Engine chỉ đổi
  dưới chân bạn theo bản phát hành có chủ đích, và 2.13 chưa ra. Kéo nhánh chính
  giữa hai mốc là tự chọn.
- **Kho tự dựng args cho S4:** nếu bạn gọi thẳng workflow chấm thay vì qua skill,
  bên viết nay truyền thêm năm khoá (`vungVat`, `ngoaiVatFiles`, `diffFiles`,
  `fileDoTrongDiff`, `coverageFiles` cùng `coEvalPaths`). **Thiếu khoá nào cũng
  không vỡ** — bên đọc có đường đọc-cũ cho từng khoá. Nhưng ba trong số đó rơi
  về đường cũ *lặng lẽ*: đó là một trong 12 giới hạn đã khai bên dưới.
- **Người đọc `usage-report.md`:** bảng theo vai trò đếm đúng số tác tử, nhưng
  dòng tiêu đề và tổng theo model vẫn đếm theo dòng (tác tử × model), nên hai
  con số trong cùng một báo cáo có thể lệch nhau. Giới hạn đã khai.

**Giới hạn đã khai (12 mục, owner ký 14/09):** không mục nào chạm hành vi người
dùng cuối — tất cả là nợ của chính bộ đo: một bản chép tay của hàm khớp đường
dẫn, cờ vàng thiếu cho ba khoá args mới, hai bộ đếm tác tử còn đếm dòng, một phụ
thuộc PyYAML chưa khai trong tài liệu cài đặt, và vài ca không đo được điều
chúng tuyên. Chi tiết từng mục:
`_acceptance/khoi-tim-loi-tra-phi-theo-vat/evidence-report.md`, mục
«Known limits». Chúng đi vào hạt giống mốc 2.13.

**Đã biết trước, chờ mốc 2.13 quyết** — `docs/plans/2026-09-14-hat-giong-ba-cho-cat-sau-chu-ky-cua-so-2-13.md`:

1. Ghim lại theo diff thay vì chạy trọn corpus (làn hiện tốn ≈ 12 phút mỗi lượt).
2. Fixture ghim định tuyến thẻ không được đỏ chỉ vì có hồ sơ mới ký.
3. Dòng số thứ nhất đo tới «lên nhánh chính», và nghi thức ship chạy nền.
4. Chiến dịch ghim lại: **41 trên 68** hồ sơ có ghim đang hoá cũ, mốc ghim cũ
   nhất tụt 411 commit. Đây là nợ có sẵn giữa hai mốc, không phải hồi quy — luật
   ghim-lại-theo-release gọi trạng thái này là chấp nhận được.

**Chi phí của chính vòng này (máy đo):** sáu lượt chấm, trong đó **ba lượt bị hạ
tầng đốt** — một lỗi ống lệnh, một lượt đỏ giả, một suite chập chờn không tái
hiện được. Cả ba đều xanh khi chạy tay. Số này vào dòng thứ ba của luật (c), và
nó lớn hơn phần tiết kiệm được nếu tính theo giờ người.
