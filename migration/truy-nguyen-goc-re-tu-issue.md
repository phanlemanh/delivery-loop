# Truy nguyên — gốc chung của các issue #43–#55 và chín lỗi đợt `nen`

Viết 28/11/2026, phiên giữ đợt (Mac Studio). Chủ kho bảo 28/11: «Dựa vào các issue truy nguyên để tìm điều cốt lõi để giải
quyết triệt để hơn là lớp bề mặt.» Tệp này là SỔ: không mở ô, không mở vòng. Mọi dòng mã đo ở thẻ `v3.2.0` (`c3ecef50`).

## 1. Kết luận

Chín trong mười ba issue mới, và sáu trong chín lỗi C1–C9, là MỘT lớp: **kit tính màu xanh bằng phép trừ.** «Đạt» là thứ
còn lại khi không chuông nào đã biết kêu; «không có gì» và «không đọc được gì» ra cùng một kết quả. Lớp ấy hiện ở ba chỗ:

| Gốc | Một câu | Chỗ trong mã |
|---|---|---|
| **G1 — PASS là nhánh `else`** | Lượt chấm liệt năm chuông; không chuông nào kêu thì ghi PASS. Điều chưa ai liệt (làn không chạy, phép rỗng, mục còn mở) mặc định là đạt | `plugins/feature-loop/workflows/acceptance-verify.js:2009–2023` |
| **G2 — Bên đọc gộp «vắng · hỏng · quá cỡ» thành chữ rỗng** | Thẻ đọc mọi tệp qua một hàm trả `''` cho cả ba ca; mỗi tệp hồ sơ lại có hàng chục bên đọc, mỗi bên tự viết luật | `plugins/acceptance-gate/scripts/gate-card.js:63` |
| **G3 — Tác tử chép lại dữ liệu mã đã có** | Bước tổng hợp giao một tác tử «điền khuôn từ JSON đã tính sẵn»; mỗi sự cố thêm một chốt máy sửa lại đúng một trường | `acceptance-verify.js:531`, `:90`, `:342`, `:484` |

Kit đã viết bất biến này cho CA KIỂM («assertion âm-tính-một-mình không sống», «thước phải gắn vào vật») nhưng chưa áp nó
cho chính đường chạy của mình: phán quyết, thẻ, bộ lọc và điều phối đều kết luận từ sự vắng mặt.

## 2. Bằng chứng trong mã

**G1.** Chuỗi phán quyết có năm nhánh rồi `else verdict = 'PASS'`: lệnh bị chặn · eval đỏ · mục trong hợp đồng mức nặng ·
phân loại hỏng · phương sai hay phán xét chờ người. Những thứ lượt chấm ĐÃ tính mà không vào chuỗi: mục trong hợp đồng mức
vừa và thấp (`:1889` chỉ lọc `severity === 'high'`), mục ngoài hợp đồng mọi mức, eval mang sang (`:690`), eval khai không
chạy (`:697`), phép không phân biệt được của đường nền (`:1877`), cụm phát hiện ngoài vùng phủ (`:1920`), phát hiện chưa
được phản bác, và tham số tuỳ chọn vắng (`reviewSkillPath`, `:24`). Chính mã đã ghi nguyên tắc đúng ở một nhánh — chú
thích trên nhánh «phân loại hỏng»: «PASS sạch bong là thứ người ký đọc rồi ký, trong khi chính workflow không tin nó» —
nhưng chỉ áp cho một ca.

**G2.** `const read = p => { try { if (size > MAX) { stderr; return ''; } return readFileSync } catch { return ''; } }`.
Thẻ gọi hàm này **44 chỗ**; `MAX` = 1 MB. Trong 31 chỗ bắt lỗi của thẻ, khoảng một nửa trả mặc định rỗng (`[]`, `{}`,
`null`) mà không đặt cờ nào. Một chỗ đã từng vá đúng lớp này ở đúng một tệp (`:783`: «present = FILE TỒN TẠI (statSync),
không suy từ chuỗi rỗng»). Số tệp mã chạy (không tính ca kiểm) tự đọc từng tệp hồ sơ:

| Tệp hồ sơ | Số tệp mã đọc nó |
|---|---|
| `evidence-report.md` | 28 |
| `decisions.jsonl` | 29 |
| `run-log.jsonl` | 25 |
| `review-findings.md` | 10 |

Luật «dòng mang `supersedes` thì dòng bị trỏ hết hiệu lực» có ở 10 tệp; thẻ không nằm trong số đó (issue #50). Ô phán
quyết được so đúng chữ `'PASS'` ở thẻ (`:1162`, issue #49). Vòng DL2 đã chữa đúng dạng này cho MỘT cặp bên đọc (lưới bash
và `pr-san-sang`): một vị từ dùng chung, kèm phép vi phân giữ hai bên khớp.

**G3.** Dòng `:531` ghi vai tổng hợp: «điền template từ verdict + JSON đã tính sẵn». Các chốt máy sửa lại sau khi tác tử
viết, mỗi chốt sinh từ một sự cố: trường của người (`:90`, mốc 2.18.2) · mục và khung mang sang (`:342`) · xuất xứ đo bằng
máy (`:484`) · khuôn mục ngoài hợp đồng (`:339`). Vòng vá đang chạy thêm ba chốt nữa: dòng `verifier:` (C1), ô phán quyết
mang sang (C2), mục trong hợp đồng (C3). Tức bảy lần cùng một khe, mỗi lần một trường.

**Lịch sử cho thấy đang vá theo chỗ.** 60/302 hồ sơ của kho kit khai `gate-card.js` trong `paths`, 59 khai
`pre-merge-check.sh`, 37 khai `acceptance-verify.js`. 64/233 hạt giống và 31/85 bản phát hiện có chữ thuộc lớp «âm thầm ·
im lặng · xanh giả · tự dối» (đếm theo từ khoá — thước lỏng, chỉ cho thấy bậc độ lớn).

## 3. Issue nào thuộc gốc nào

| Gốc | Issue mới | Lỗi đợt `nen` | Ghi chú |
|---|---|---|---|
| G1 | #43 · #44 · #45 · #51 · #55 | C3 · C6 · C7 · C9 | #55: chiều đỏ của bài đã chết mà bài vẫn «chạy». #51: muốn hoãn phép nhìn thì phải xoá phép — xoá luôn chiều đỏ khỏi lịch sử |
| G2 | #48 · #50 · #49 (nửa đọc) | C2 (nửa đọc) · C10 · C11 · C12 | DL2 (#10) đã chữa một cặp theo đúng dạng nghiệm |
| G3 | #49 (nửa viết) | C1 · C2 (nửa viết) · C3 (nửa viết) | issue cũ #8 cùng khe |
| G1 ở điều phối | #53 | C4 · C5 | Trạng thái dãy suy từ việc KHÔNG thấy dấu sống, không thấy sự kiện nhả |
| Ngoài ba gốc | #46 · #54 (K2, K3) · #47 · #52 | C8 | Xem mục 6 |

Mười ba issue mới: chín thuộc lớp «xanh bằng phép trừ» (G1, G2, G1 ở điều phối), bốn nằm ngoài.

## 4. Vì sao sửa từng chỗ không hết

Mỗi sự cố thêm một nhánh `else if`, một dòng cờ trên thẻ, hay một chốt máy cho một trường. Danh sách chuông dài thêm một,
còn mặc định vẫn là «đạt». Ca kế — một kiểu im lặng chưa ai liệt — lại ra PASS và lại thành một issue. Vòng vá đang chạy
cũng theo dạng ấy ở ba chỗ (C3, C6, C7 là ba dòng cờ mới); nó đúng việc và nên chạy xong, nhưng nó không đổi mặc định.

## 5. Nghiệm đúng tầng — ba lát, xếp theo luật «cân trên mọi kho»

**Lát A — bên đọc ba trạng thái (G2, nhỏ nhất, làm trước).** Hàm `read` của thẻ trả ba trạng thái tách bạch: có nội dung
· tệp vắng · không đọc được (quá cỡ, lỗi phân tích), kèm lý do. Thẻ in MỘT khối «thẻ không đọc được» liệt từng tệp và phần
thẻ bị ảnh hưởng. Một hàm sửa, 44 chỗ gọi cùng hưởng. Gom luôn hai luật đọc đã có sẵn ở thư viện mà thẻ chưa dùng:
`supersedes` (#50) và dấu mang sang (#49, sau vòng vá). Phủ: #48, #50, và mọi ca «rỗng vì hỏng» chưa ai gặp. Kho không có
sự cố: thẻ như cũ từng byte. Không đổi mặc định.

**Lát B — bảng điều kiện của PASS (G1).** Mã của lượt chấm ghi một bảng có khuôn: mỗi thứ lượt chấm PHẢI làm là một hàng —
từng eval, từng làn (máy, giao diện, hội đồng, đường nền, tìm lỗi, phản bác, phân loại, quy trình soát của kho) — với đúng
một trạng thái trong danh sách đóng: đạt · đỏ · mang sang từ vòng N · không chạy (lý do đã khai) · chạy mà rỗng · không
đọc được; cộng các mục còn mở theo trong/ngoài hợp đồng và mức. Thẻ dựng từ bảng ấy. Hai bước:
- *Bước 1, không đổi mặc định:* bảng có mặt, thẻ in mọi hàng không phải «đạt». C3, C6, C7, C9, #45, #51 thành các hàng
  của cùng một bảng thay cho sáu dòng cờ rời.
- *Bước 2, đổi mặc định — chủ kho quyết:* PASS chỉ khi MỌI hàng thuộc tập được phép; hàng lạ hay hàng vắng ra
  «chờ người», không ra PASS. Đây là chỗ đảo `else`: điều chưa ai liệt thôi mặc định là đạt.

Đây chính là «bảng đồng hồ» của khối ĐỊNH VỊ trong CLAUDE.md của kit (đã xong · chưa xong · giới hạn đo · giới hạn hệ
thống · sai hợp đồng); hôm nay lượt chấm ép bản đồ ấy thành một chữ.

**Lát C — báo cáo do mã dựng (G3).** Phần máy đọc của `evidence-report.md` (đầu tệp, bảng eval, khối từng eval, mục mang
sang, mục trong và ngoài hợp đồng) do MÃ dựng từ JSON lượt chấm đã có; tác tử chỉ viết đoạn văn cho người đọc. Thước: số
trường máy-đọc do tác tử viết = 0, và một ca khứ hồi viết–đọc cho cả báo cáo thay cho từng trường. Báo cáo cũ vẫn đọc được.
Làm sau lát A và B, vì bảng của lát B là nguồn dữ liệu của nó.

**Thư viện đọc hồ sơ dùng chung** (phần còn lại của G2: 28 bên đọc của báo cáo) là việc lớn nhất và không cần làm một
lần: mỗi lát trên chuyển các bên đọc nó chạm sang một bộ đọc chung, theo mẫu DL2.

## 6. Bốn issue không thuộc lớp này

- **#46, #54 (K2, K3), C8 — đơn vị kế toán và vùng khai tay.** Hồ sơ hoá cũ và được ghim lại theo cả hồ sơ, không theo
  phép; `paths` là lời khai tay nên hỏng khi tệp dời chỗ. Đây là gốc về CHI PHÍ (ký → gộp, phút máy), đã có ngưỡng hoãn và
  điều kiện đo lại DL4. Vế K1 của #54 (bộ lọc tắt âm thầm) thì thuộc G1.
- **#47 — bước dò lỗ thiếu chiều «màn hứa / máy chủ ghi».** Lỗi ở tầng hợp đồng: bài đo đếm chứ không so giá trị. Nghiệm
  là một câu hỏi của bước dò lỗ, chỉ bật cho luồng xem-trước-rồi-ghi.
- **#52 — thẻ điền sẵn lối «sửa vật» vào dòng lệnh ký.** Máy phát ngôn hộ người một lối trả hồ sơ; và bộ dò luật sản phẩm
  khớp từ khoá trong chú thích. Hai lỗi hẹp, sửa tại chỗ.

## 7. Giới hạn của bản truy nguyên này

- Xếp lớp bằng cách đọc chữ của issue và mã ở `v3.2.0`; phiên giữ đợt KHÔNG tái hiện từng lỗi.
- Chưa đọc mã điều phối cho #53 và C5; việc xếp chúng vào «G1 ở điều phối» dựa trên mô tả của issue và hạt giống 20/10.
- Hai số đếm theo từ khoá ở mục 2 là thước lỏng. Chưa đếm báo cáo có bao nhiêu trường máy-đọc còn do tác tử viết.
- Ba lát ở mục 5 là phác hướng, chưa phải thiết kế: chưa có tiêu chí, chưa cân trên lịch sử ba kho (lát B bước 2 phải đo
  bao nhiêu lượt PASS cũ sẽ đổi thành «chờ người»).
- Số đo cho #48 trên nhánh chính bốn kho: 0 sổ chạy quá 1 MB (lớn nhất 0,84 MB ở Inventory) — lỗi có trong mã, hôm nay
  mới chạm ở một nhánh chưa gộp.

## 8. Điều chủ kho phải quyết

1. Vòng vá đang chạy giữ nguyên phạm vi bảy chỗ.
2. Bảy issue mới chưa có chỗ (#45, #47, #48, #50, #51, #52, #55): KHÔNG mở thêm một vòng vá từng chỗ. Đề nghị một vòng
   có tên làm lát A và lát B bước 1, đứng trước Mốc B; #47 và #52 đi kèm như hai chỗ sửa hẹp hoặc ghi hạt giống.
3. Lát B bước 2 đổi mặc định của mọi kho và lát C là CỘNG: cần lời phê đích danh (ADR 0018) và một ADR, sau khi có số đo
   của bước 1.
4. Vòng ấy là thêm một vòng sửa kit giữa hai mốc: cần chủ kho gọi tên như một ngoại lệ của luật chiều rộng (b).
