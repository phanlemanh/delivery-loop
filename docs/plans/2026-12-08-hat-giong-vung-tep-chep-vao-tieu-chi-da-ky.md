# Hạt giống — vùng tệp của hàng bị chép vào tiêu chí đã ký thành danh sách đóng

Gốc: `_acceptance/luot-cham-khong-chay-lai-dieu-da-biet/` — hàng TC7, dãy D1 của đợt `moc-c-0212` (PR #81): tiêu chí AC-10
liệt tên từng tệp vòng được chạm, và ba lần trong một vòng chủ kho phải gõ «Thêm vào AC-10» (`decisions.jsonl`, dòng
-20, -22, -32, ngày 03/12/2026). Ca thứ hai cùng dạng: `_acceptance/bo-test-im-truoc-ho-so-cua-vong/` (hàng TC9, PR #80).
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô: mở vòng khi chủ kho gọi tên. Chủ kho 08/12 ở phiên phân tích vai của phiên giám sát: «Soạn tiếp
C2 thành hạt giống».

Ca TC7 đã ghi ở mục 1 của `docs/plans/2026-12-03-hat-giong-khe-kit-tu-dot-moc-c-0212.md`, kèm câu «Chưa đọc chỗ S1 sinh
tiêu chí này». Tệp này đọc phần ấy, thêm ca TC9 và một số đo trên các vòng đã gộp. Điều đọc được đổi hình dạng của đề
xuất C2 ở bản tổng hợp 07/12 («tệp do nghi thức kit sinh nằm sẵn trong mọi tiêu chí phạm vi tệp»): gói không sinh tiêu
chí ấy, nên lối rẻ nhất là không có nó (mục 4).

## 1. Hai ca đã đo

**TC7 — ba lượt gọi chủ kho, mỗi lượt một lối ra.** AC-10 viết: mọi tệp đổi từ commit gốc của vòng phải thuộc một danh
sách tên tệp. Theo sổ quyết định của hồ sơ:

| Giờ (Z, 03/12) | Chặng | Tệp ngoài danh sách | Vì sao nhánh chạm nó |
|---|---|---|---|
| 00:58 | S3 | tệp hạt giống của vòng | luật đợt mục 17 đòi phát hiện ngoài hàng vào hạt giống; OOS-1 trỏ nó |
| 01:50 | S3 | `tests/scripts/xanh-phai-duoc-chung.test.mjs` | ca ma trận đòi một ô cho mỗi nhánh mới; giám sát đã duyệt yêu cầu chạm tệp |
| 07:09 | Cổng Bằng chứng | `docs/research/known-limits-ledger.tsv` | bước sổ giới hạn sau lượt chấm tự thêm 6 hàng; không commit thì P179 đỏ |

Cả ba lần chữ chủ kho gõ là «Thêm vào AC-10». Không lần nào có lối ra thứ hai: bỏ tệp thì một luật khác của kit đỏ. Vòng
tốn 5 lượt gọi người, trần của vòng T2 là 3; ba trong năm là ba lượt này.

**TC9 — cùng dạng tiêu chí, vỡ mà không ai thấy.** AC-5 của TC9 cho phép hai tệp test, thư mục hồ sơ và hai tệp bản đồ.
PR #80 gộp ngày 02/12 mang thêm `docs/research/known-limits-ledger.tsv` (+2 dòng) — ngoài danh sách. Sổ quyết định của
hồ sơ không có dòng nào sửa AC-5; hồ sơ một lượt chấm, ở `machine-cleared`. Bước sổ giới hạn chạy SAU lượt chấm, nên phép
đo của AC-5 đã xanh trên commit trước khi tệp ấy đổi, và không ai đo lại.

Cùng một lớp, hai mặt: vòng nào đo lại sau bước ghi sổ thì thành lượt gọi người; vòng nào không đo lại thì gộp một vật
không thoả tiêu chí đã thông.

## 2. Đọc mã trên `main` ở `154480c9` (gói 3.6.0)

- **Không chỗ nào trong gói bảo S1 viết tiêu chí này.** Tìm «phạm vi tệp» và «liệt tệp đổi» dưới `plugins/`: 0 kết quả
  — SKILL của `feature-loop`, skill `acceptance`, khuôn hợp đồng và khuôn luật đợt đều không nhắc. Trong 269 hợp đồng
  của kho, dạng «liệt tệp đổi» có ở 21: 19 là hợp đồng bản phát hành (tập tệp đổi BẰNG đúng các tệp mang số phiên bản —
  việc khác, không cùng lớp) và 2 là TC7, TC9. Hai hàng ấy cùng đợt, cùng dãy D1. Tiêu chí là lựa chọn của phiên ở S1.
- **Vùng của hàng đã là vật máy giữ.** Gói đợt khai `ranh_gioi` cho từng hàng trong `hang-viec.json`. Ba đường đổi nó
  đều không qua chủ kho: lệnh `hang vung` gộp thêm thư mục ở Cổng Phạm vi
  (`plugins/feature-loop/skills/feature-loop/SKILL.md:31–36`); yêu cầu `cham-tep` được máy tự duyệt khi không ai giữ tệp,
  không nhánh mở nào chạm và tệp không thuộc danh sách bảo vệ (`plugins/dispatch/scripts/yeu-cau.mjs`, `xetChamTep`);
  còn lại giám sát phán.
- **Vùng dùng để xếp lịch, không để chấm.** Bộ phát lịch đọc `ranh_gioi` để dò hai hàng trùng tệp. Không phép đo nào so
  diff của vòng với vùng của hàng; `vung-lech` trong `plugins/acceptance-gate/scripts/tro-ly-quyet-dinh.cjs` chỉ so với
  vùng của một câu mặc-ký.
- **Bước sổ giới hạn chạy sau lượt chấm, trước commit gói bằng chứng** (khối `SO-GIOI-HAN-SAU-S4`, cùng SKILL, dòng
  542–547), và ghi vào tệp do kho khai ở `known_limits.ledger` — một tệp ngoài thư mục hồ sơ.

Ghép lại: cùng một điều — «vòng này được chạm tệp nào» — sống ở hai nơi có giá đổi khác nhau. Ở `hang-viec.json` máy và
giám sát đổi được trong vài giây. Chép sang hợp đồng thì thành lời một tiêu chí đã ký, và luật đợt xếp «đổi lời một tiêu
chí đã ký» vào việc phải hỏi. Lần 01:50Z cho thấy rõ nhất: giám sát đã duyệt yêu cầu chạm tệp, vậy mà chủ kho vẫn phải gõ
cho đúng tệp ấy.

## 3. Vòng nào cũng chạm tệp ngoài thư mục hồ sơ — số đo

Đếm trên nhánh chính từ 01/11/2026: 96 PR gộp, 60 trong đó mang một lượt chấm (có `evidence-report.md` hay `run-log.jsonl`
của một hồ sơ đổi).

| Tệp ngoài thư mục hồ sơ | Ai ghi | PR mang lượt chấm có chạm |
|---|---|---|
| `PRODUCT-MAP.md`, `LO-TRINH.html` | bước vẽ bản đồ | 57 / 60 |
| `docs/research/known-limits-ledger.tsv` | bước sổ giới hạn | 50 / 60 |
| `_acceptance/config.yaml` | vòng khai lệnh cho eval của mình | 35 / 60 |
| một tệp hạt giống ở `docs/plans/` | phát hiện ngoài hợp đồng | 25 / 60 |
| `docs/plans/lo-trinh-kit.json` | đổi trạng thái hàng | 8 / 60 |

Một danh sách đóng viết ở S1 phải đoán trước cả năm dòng này. TC9 đoán được dòng đầu; TC7 đoán được dòng đầu và dòng
thứ ba, sót dòng thứ hai và thứ tư.

## 4. Hình dạng nghiệm — chưa chọn

Ba nấc, từ rẻ tới đắt; chọn là việc của S1.

- **Nấc 1 — TRỪ: vùng của hàng không chép vào tiêu chí.** Một đoạn ở chỗ SKILL nói về hàng có vùng: vùng sống ở
  `hang-viec.json`, đổi bằng `hang vung` và `cham-tep`; hợp đồng không liệt tên tệp vòng được chạm. Không thêm phép đo
  nào. Giới hạn: đây là dặn bằng lời, và hiến pháp của kit không nhận lời dặn làm nghiệm cho một lớp lỗi lặp.
- **Nấc 2 — CỘNG: một phép so diff với vùng, đọc từ vật máy giữ.** Nếu «vòng không chạm ngoài vùng» là điều đáng có
  răng, răng ấy đọc `ranh_gioi` của hàng, cộng tệp đã được duyệt qua `cham-tep`, cộng tệp do nghi thức kit ghi. Đỏ thì
  thành việc của giám sát (duyệt thêm vùng, hay bảo thợ rút tệp), không thành một tiêu chí chờ chủ kho sửa. Chỉ có nghĩa
  trong đợt — vòng đơn lẻ không có hàng, không có vùng.
- **Nấc 3 — CỘNG: danh sách tệp do nghi thức ghi rút từ một nguồn.** Năm dòng ở mục 3 hôm nay nằm rải ở SKILL, ở cấu
  hình kho và trong đầu phiên. Một khối có marker, bên ghi và bên đọc cùng rút, để nấc 2 và mọi tiêu chí dạng danh sách
  về sau khỏi đoán. Đường dẫn lấy từ cấu hình của kho (`known_limits.ledger`, tệp lộ trình kho khai), không ghi cứng tên
  tệp của kho kit.

Phép thử hai chiều cho nấc 2, trên thư mục đợt và kho mẫu do mã sinh: nhánh chạm một tệp mã ngoài vùng, chưa ai duyệt →
đỏ, gọi tên tệp; nhánh chỉ thêm hàng vào sổ giới hạn, vẽ lại bản đồ, thêm một tệp hạt giống, hay chạm tệp đã duyệt qua
`cham-tep` → IM.

## 5. Cân trên mọi kho

- Kho không chạy đợt: không có vùng của hàng, nấc 2 không chạy; nấc 1 và nấc 3 không đổi hành vi nào.
- Kho chạy đợt: nấc 2 thêm một phép đo vào mọi vòng trong đợt. Danh sách tệp nghi thức thiếu một dòng thì kho ấy nhận
  một lượt đỏ oan mỗi vòng — nên nấc 3 phải đi trước hoặc cùng nấc 2.
- Kho tiêu thụ chưa có ca nào dạng này được ghi lại. Cả hai ca ở kho kit, cùng một đợt.

## 6. Giới hạn của số đo

- **Hai ca, một đợt, một dãy.** Chưa có vòng nào ở kho tiêu thụ viết tiêu chí dạng này; chưa tìm trong hợp đồng của
  Inventory hay crm.
- **Bảng ở mục 3 đếm thô.** Một PR mang nhiều hồ sơ (chiến dịch ghim lại) được đếm một lần. Lịch sử trước ngày chuyển kho
  (khoảng 19/11) là của kho cũ. Bước ghi sổ giới hạn tự động có từ 02/12 (PR #75); trước đó sổ được ghi bằng đường khác, chưa
  đọc.
- **Ca TC9 đọc từ diff của PR và sổ quyết định**, chưa chạy lại phép đo của AC-5 trên commit gộp để xem nó đỏ thật.
- **Vì sao phiên ở S1 viết tiêu chí này thì chưa biết.** Bản thiết kế của TC7 và TC9 chưa đọc; có thể phiên muốn một
  cái răng cho «không chạm ngoài vùng» mà gói không có (nấc 2), có thể chép từ mẫu hợp đồng bản phát hành.

## 7. Ngưỡng mở thành hàng lộ trình

Một trong hai:

- Chủ kho gọi tên.
- Thêm ≥ 1 vòng, ở bất kỳ kho nào, mà một tiêu chí liệt tên tệp được chạm đẻ một lượt gọi chủ kho, hoặc gộp kèm một tệp
  ngoài danh sách của chính nó. Đếm bằng dòng sổ `revisit` mang chữ «Thêm vào AC» và bằng diff của PR so với lời tiêu
  chí.

## Không thuộc hạt giống này

- Thợ giăng lệnh chờ sau yêu cầu cần-người, chẩn đoán báo oan — `BO1`, `BO2` của hàng DP11.
- P179 đỏ khi sổ giới hạn thiếu dòng — đúng thiết kế của hàng DL5; hạt giống này không đổi nó.
- Hai hàng trùng tệp giữa hai dãy — đã có `trung-tep` của bộ phát lịch.
