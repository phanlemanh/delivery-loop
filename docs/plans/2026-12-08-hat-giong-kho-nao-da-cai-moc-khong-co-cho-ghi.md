# Hạt giống — «kho nào đã cài mốc nào» không có chỗ ghi; chỉ vòng phát hành kế đo tay

Gốc: `_acceptance/release-3-6-0/` — vòng cắt Mốc D. Mục «Kho tiêu thụ» của hợp đồng, đo tay 05/12: «`crm` ghim `v3.3.0`
(chưa nâng lên Mốc B lẫn Mốc C dù hai mốc ấy đều kể crm là kho nhận)» và «Mục Mốc D trên lộ trình KHÔNG ghi kho nào chờ
nhận — Hỏi-2» (`decisions.jsonl`, dòng `d-20261205T111811Z-4`). Hai ca cùng dạng: mục «Kho chờ nhận» của
`_acceptance/release-3-4-0/contract.md` và bảng thẻ đang ghim của `_acceptance/release-3-5-0/so-lieu.md`.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô: mở vòng khi chủ kho gọi tên. Chủ kho 08/12 ở phiên phân tích vai của phiên giám sát: «Soạn tiếp
C3,C4,C5 thành hạt giống».

Đề xuất C5 ở bản tổng hợp 07/12 có hai nửa: «khép đợt ghi kho nào đã cài» và «cắt mốc mở PR nâng cấp ở kho tiêu thụ, một
chữ của anh mỗi mốc». Tệp này đo cả hai. Điều đọc được đổi hình dạng nửa đầu: lúc đóng đợt chưa có thẻ nào để cài, nên
đóng đợt không phải chỗ ghi (mục 2). Nửa sau chạm vùng cấm cứng của giám sát và chưa có số đo chi phí (mục 4, 6).

Tệp nối `docs/plans/2026-09-19-hat-giong-bo-dem-vong-meta-neo-sai-mau-so.md` (mẫu số của trần vòng meta là mốc KHO NHẬN)
và giới hạn đã khai ở `CLAUDE.md`: vế «mốc chỉ cắt khi có kho chờ nhận» chưa có răng.

## 1. Ba mốc liên tiếp — ai đã cài, ghi ở đâu

Đích của kit là vật vào nhánh chính của kho tiêu thụ. Với chính gói kit, vật ấy là dòng ghim: `"ref": "v…"` trong
`.claude/settings.json` và `KIT_TAG` trong `.github/workflows/` trên nhánh chính của từng kho.

| Mốc | Thẻ cắt | Lộ trình kể kho nhận | Inventory | crm | Quỹ hàng | Dòng nào trong git của kho kit ghi việc đã cài |
|---|---|---|---|---|---|---|
| B — `v3.4.0` | 02/12 03:17Z | Inventory và crm | đã ghim trước lần đo 03/12 | `v3.3.0` | `v3.0.0` | `release-3-5-0/so-lieu.md` (vòng cắt Mốc C đo tay) |
| C — `v3.5.0` | 03/12 23:53Z | Inventory và crm | ghim 04/12 (`92f57825`) | `v3.3.0` | `v3.0.0` | `release-3-6-0/contract.md` (vòng cắt Mốc D đo tay) |
| D — `v3.6.0` | 05/12 23:33Z | Inventory | ghim 06/12 13:19Z (`6feb7a5c`), sau thẻ 13 giờ 46 phút | `v3.3.0` | `v3.0.0` | không có — tệp này là dòng đầu |

Cột Inventory, crm, Quỹ hàng của hàng Mốc D đo 08/12 bằng cách đọc nhánh chính từng kho; giờ ghim là giờ của commit cuối
chạm `.claude/settings.json` trên nhánh ấy. Theo cùng cách đọc, crm đứng ở `v3.3.0` từ commit `caa9925e` (30/11), Quỹ
hàng ở `v3.0.0` từ 19/11.

Ba điều đọc được:

1. **Việc «kho đã cài» chỉ vào git của kho kit như tác dụng phụ của vòng phát hành KẾ.** S1 của vòng cắt mốc N+1 đo tay
   bản ghim của từng kho để viết mục «Kho tiêu thụ». Mốc D đã vào Inventory hai ngày nay mà chưa dòng nào ghi, vì chưa
   có vòng cắt Mốc E. Mục Mốc E trên lộ trình mang điều kiện «sau khi Mốc D đã vào một kho tiêu thụ» — điều kiện ấy đã
   thoả từ 06/12, và người đọc lộ trình không có cách nào biết ngoài tự đi đo.
2. **Câu «kho nhận: …» trên mục mốc là Ý ĐỊNH lúc cắt, đọc lên như sự việc.** Mục Mốc B và Mốc C vẫn ghi «kho nhận:
   Inventory và crm»; crm chưa cài mốc nào trong hai mốc ấy. Chỗ duy nhất nói ra điều đó là hợp đồng của vòng cắt Mốc D.
   Vì sao crm chưa nâng thì không đọc được từ kho kit.
3. **Ngưỡng 21 ngày của `CLAUDE.md` đếm hôm nay: 0 trên ba mốc.** Cả ba mốc đều có một kho ghim trong vòng một ngày sau
   thẻ. Vế «mốc chỉ cắt khi có kho chờ nhận» chưa có răng nhưng cũng chưa bị vi phạm lần nào ở ba mốc này.

## 2. Đóng đợt không phải chỗ ghi — thứ tự thời gian

| Đợt | Đóng | Thẻ của mốc mang các hàng của đợt | Đóng trước thẻ |
|---|---|---|---|
| `moc-b-2911` | 01/12 23:20Z | `v3.4.0`, 02/12 03:17Z | 3 giờ 57 phút |
| `moc-c-0212` | 03/12 08:07Z | `v3.5.0`, 03/12 23:53Z | 15 giờ 46 phút |

Thứ tự là: đợt đóng → vòng phát hành → thẻ → kho ghim. Lúc đóng đợt chưa có gì để cài, nên dòng mà giám sát viết tay ở
mục «Còn lại sau đợt» của báo cáo `moc-c-0212` — «Mốc C chưa cắt; chưa kho tiêu thụ nào được ghi nhận đã cài bản mang ba
hàng này» — đúng ở mọi đợt và không mang tin nào. Một trường «kho đã cài» ở lệnh đóng đợt sẽ luôn rỗng lúc nó được ghi.

Cùng hình với hạt giống `2026-12-08-hat-giong-dot-dung-la-trang-thai-khong-phai-su-kien.md`: «đã cài» là một TRẠNG THÁI
của kho tiêu thụ, đổi sau mọi sự kiện mà kit có chỗ ghi (đóng đợt, ký mốc, cắt thẻ). Ghi nó tại một sự kiện thì hoặc
quá sớm, hoặc phải có người quay lại sửa.

## 3. Đọc mã trên `main` ở `41c3f54c` (gói 3.6.0)

- `plugins/dispatch/commands/close.md`, bước 5: báo cáo đợt viết từ `dieu-phoi.mjs dem --json`; không khoá nào về kho
  tiêu thụ. Dò «kho nhận», «đã cài» trong `plugins/dispatch` và `plugins/roadmap`: không có.
- `docs/plans/lo-trinh-kit.json`, mảng `moc`: kho nhận là một câu trong `ten`, không phải trường; không gì đọc lại nó.
- Hai lệnh đã đọc kho tiêu thụ, cả hai cho việc khác: `plugins/acceptance-gate/scripts/hieu-chuan-moc.mjs --root <kho
  nhận>` (dòng hiệu chuẩn «ĐẠT đã ký → prod đỏ: k / N», ADR 0020) và `kiem-ban-cai.mjs` (cài đúng cây của thẻ vào một kho
  giả lập, hoặc `--may` so sổ cài của máy với thẻ). Không lệnh nào đọc dòng ghim ở nhánh chính của kho tiêu thụ.
- Hợp đồng của cả ba vòng phát hành đặt việc nâng kho ra ngoài: «Cài số mới lên kho tiêu thụ nào, soạn đề bài nâng kit
  hay bảng khoá của từng kho — vòng khác, sau khi thẻ có» (`release-3-4-0/contract.md`, Out of scope).
- `plugins/dispatch/scripts/uy-quyen.mjs`, `VUNG_CAM`: «đẩy lên kho khác» và `.github/workflows/` là vùng cấm cứng của
  giám sát, không cấu hình được (ADR 0030). PR nâng ở kho tiêu thụ chạm cả hai: nó là một lần đẩy lên kho khác, và
  `KIT_TAG` nằm trong workflow.

## 4. Hình dạng nghiệm — chưa chọn

**Nấc 1 — đọc dòng ghim từ vật (CỘNG nhỏ, chỉ đọc).** Một lệnh nhận đường dẫn các kho tiêu thụ từ ĐỐI SỐ (như
`hieu-chuan-moc.mjs --root`), đọc dòng ghim ở đỉnh nhánh chính từng kho cùng commit đã đổi nó, in bảng «thẻ → kho đã ghim
→ ngày». Nơi gọi: S1 của vòng phát hành (thay lần đo tay) và bất cứ lúc nào có người hỏi «Mốc N đã vào kho nào». Đây là
nửa ĐỌC của răng mà `CLAUDE.md` gọi tên — «mốc N+1 phải dẫn được một commit ở kho tiêu thụ đã cài mốc N»; nối nó vào
cổng cắt mốc là bước sau, quyết riêng. Câu hỏi còn mở: lệnh sống trong `plugins/` thì đi theo engine tới mọi kho, mà
việc «đếm kho nào ghim bản nào» chỉ có nghĩa ở kho PHÁT HÀNH gói.

**Nấc 2 — sau thẻ, mở PR nâng ở kho tiêu thụ (CỘNG, chạm kho khác).** Một phiên Ở KHO TIÊU THỤ đổi `ref` và `KIT_TAG`
rồi mở PR; chủ kho gõ một chữ mỗi mốc mỗi kho. Không phải việc của giám sát kho kit (vùng cấm, mục 3). Gộp vẫn là quyết
định của kho ấy: `CLAUDE.md` cấm đổi engine dưới chân một vòng đang chạy, và sau khi nhận mốc kho phải chạy chiến dịch
ghim lại của nó (GUIDE §7.1). Đổi dòng ghim cũng chưa phải là cài xong trên từng máy — bản cài của máy đổi bằng lệnh
riêng, `kiem-ban-cai.mjs --may` là phép đo cho phần ấy.

**Không làm — đã thử, đã gỡ (19/09).** Một dòng tự khai «Kho chờ nhận» trong hồ sơ mốc: rò vào khuôn giao cho kho tiêu
thụ và kiểm bằng danh sách đóng. Vật đúng là commit ở kho tiêu thụ, không phải lời khai ở kho kit. Cũng không thêm
trường nào vào lệnh đóng đợt (mục 2).

## 5. Cân trên mọi kho

- Nấc 1 chỉ có người hưởng ở kho phát hành gói. Kho tiêu thụ không đổi gì nếu lệnh không nằm trong khuôn giao đi; nếu
  nằm trong `plugins/` thì mọi kho mang một lệnh vô nghĩa với mình — đúng lớp lỗi «luật của người-sửa-kit rò vào khuôn
  giao đi» đã đo hai lần 19/09.
- Nấc 2 đổi hành vi ở kho tiêu thụ: một PR xuất hiện mà kho ấy không mở. Kho đang giữa vòng thì PR chỉ được nằm chờ; kho
  không có workflow mang `KIT_TAG` (crm hôm nay) thì PR chỉ đổi một dòng. Phải là bật-thêm theo lựa chọn của từng kho,
  không phải mặc định.
- Tên kho tiêu thụ và đường dẫn của chúng là dữ liệu của người chạy, không được nằm trong engine.

## 6. Giới hạn của số đo

1. Ba mốc trong năm ngày, ba kho, một chủ kho. Nhịp «Inventory ghim trong một ngày» là nhịp của một tuần chủ kho đang
   dồn việc vào kit, không phải nhịp nền.
2. Dòng ghim trên nhánh chính nói kho ĐÃ GHIM, không nói mọi máy đã cài, cũng không nói chiến dịch ghim lại của kho đã
   xong.
3. Chi phí của ba lần nâng ở Inventory (lượt gọi chủ kho, giờ máy, số hồ sơ phải ghim lại) không đọc được từ kho kit.
   Thiếu số ấy thì chưa cân được Nấc 2: không biết lượt gọi mà nó định bớt hiện là mấy.
4. Cột «đã ghim trước lần đo 03/12» của Mốc B là trần: hồ sơ `release-3-5-0` không ghi commit hay giờ.
5. Bản ghim 08/12 đọc một lần, bằng tay, qua GitHub — chính là phép đo tay mà Nấc 1 định thay.

## 7. Ngưỡng mở thành hàng lộ trình

Một ngưỡng, là ngưỡng đã khai ở `CLAUDE.md`: **một mốc cắt số mà sau 21 ngày không kho nào ghim nó** — đếm hôm nay 0 trên
ba mốc B, C, D. Mốc kế cần đọc: Mốc E.

Nấc 2 không có ngưỡng riêng; điều kiện trước của nó là một lần đo chi phí nâng ở một kho tiêu thụ (giới hạn 3), làm ở
kho ấy. Chủ kho gọi tên thì mở sớm hơn.

**Người hưởng:** chủ kho — biết mốc đã tới tay kho nào mà không phải mở từng kho (nguyên tố 2: bằng chứng đọc từ vật);
vòng phát hành kế — S1 bớt một lần đo tay.

## Không thuộc hạt giống này

- Vì sao crm chưa nâng lên Mốc B, Mốc C: việc của kho ấy.
- Nối răng vào cổng cắt mốc («mốc N+1 phải dẫn được commit ở kho đã cài mốc N»): giới hạn đã khai ở `CLAUDE.md`, ngưỡng ở
  mục 7.
- Chiến dịch ghim lại sau khi nhận mốc: GUIDE §7.1.
- Sửa câu «kho nhận: …» trên các mục mốc đã cắt của lộ trình.
