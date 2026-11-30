# Hạt giống — sáu lỗi kit đo ở đợt `dieu-phoi-nen` của onehub-inventory ngày 30/11 (kit 3.3.0)

Gốc: onehub-inventory/_acceptance/lich-su-cua-can/ (hàng 3c, dãy C — lượt chấm vòng 1 sáng 30/11 phải khai tay mốc so, và
dãy bị chẩn đoán xếp «giăng lại» oan trong lúc chờ khoá đúng cách). Cùng ngày, cùng đợt: làn ghim lại của PR #139 (dãy H)
đỏ vì cơ sở dữ liệu của dãy tắt — các hồ sơ đỏ trong làn: `bo-kiem-chung-khi-dang-nhap`, `chuan-hoa-he-design`.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.
**Nguồn (chỉ đọc):** sổ luật đợt `onehub-inventory/.acceptance-runs/dieu-phoi-nen/LUAT.md` — mục G-3011-14, G-3011-36…47 và
nhật ký 30/11; thẻ nối lại `noi-lai-2026-11-30/` (H-139, D-VP10-4); bảng trình chủ kho của phiên tư vấn bật và dọn
(`TU-VAN-bat-va-don-2026-11-30.md`, ghi chú liên phiên, không trong git).

**Trạng thái:** hạt giống (SỔ, chưa là ô). Ghi 30/11/2026 theo lời chủ kho ở phiên tư vấn của Inventory: «Mở phiên kho kit»,
sau khi đợt đã bàn giao xong. Tệp này không sửa mã kit và không mở vòng nào — việc-kit vẫn đóng băng tới khi chủ kho gọi tên.
**Bộ kit trong đợt:** plugin 3.3.0 (nâng giữa đợt, 11:14 ngày 30/11, PR #148 của Inventory). Mã kit dưới đây đọc trên `main`
`110de6d8` của kho này; cây `plugins/` ở đó trùng từng byte với thẻ `v3.3.0` nên số dòng là số dòng của 3.3.0.
Giờ ghi theo giờ máy (UTC+7); mục nhật ký của sổ đợt ghi giờ UTC, kèm trong ngoặc khi trích.

## 1. Sáu lỗi theo thước North Star

| # | Lỗi | Thước kéo | Đã có chỗ ở kit? |
|---|---|---|---|
| 1 | Dãy chờ khoá đúng cách vẫn bị chẩn đoán xếp «giăng lại» hay «mở chip» | giờ máy mỗi lần gộp; nguy cơ thêm lượt gọi người (chip phải có người bấm) | CÓ — #53 trong hàng DP9 của Mốc B |
| 2 | Lượt chấm là một khoá chung cho mọi việc, kể cả việc ngắn | làm-xong→ký (việc ngắn xếp sau lượt dài) | không |
| 3 | Không rút được đơn xin; dòng chờ `xin` in ra không để lại dấu sống | lượt gọi giám sát khi tạm dừng hay bàn giao | phần rút đơn: CÓ — #4-16 trong DP9 |
| 4 | `s4-args` lấy mốc so từ nhánh chính cục bộ đã cũ | giờ máy mỗi lần gộp (khối tìm-lỗi soi vật ngoài vòng) | CÓ — hai hạt giống, chưa thành hàng |
| 5 | Bản cài kit của worktree cũ hơn bản CI ghim, không chỗ nào chặn | bằng chứng không tự dối; làm-xong→gộp | một phần — lệnh kiểm bản cài thấy nhưng chỉ báo vàng |
| 6 | Môi trường riêng của dãy không được kiểm trước khi cấp làn | giờ máy mỗi lần gộp; ký→gộp của PR đang ghim | không |

Ghi chú về thước: lỗi 1 và 3 tốn lượt của phiên giám sát (máy gọi máy), không phải lượt gọi người — chưa thấy lần nào sáng
30/11 kéo chủ kho vào. Lỗi 1 thành lượt gọi người khi giám sát làm đúng điều chẩn đoán bảo (mở chip cho một dãy đang sống).

## 2. Từng lỗi

### Lỗi 1 — chờ khoá đúng cách vẫn bị báo thiếu nhịp

**Quan sát.** Dãy đã nộp đơn xin khoá `s4` và đang chạy lệnh chờ ở nền. Chẩn đoán của đợt vẫn xếp dãy ấy
`nhan-giang-lai` («nhắn dãy giăng lại lệnh chờ»); lúc phiên chờ lâu không gọi công cụ nào thì `tiep-tuc --nhe` còn xếp
`mo-chip` (coi như phiên đã chết).

**Số đo — sáng 30/11.**
- 11:44 (04:44Z): giám sát nhắn C, D, N «giăng lại lệnh chờ».
- 11:51 (04:51Z): chẩn đoán báo `nhan-giang-lai` cho C, D, N, dù lệnh chờ của C và N còn sống. Giám sát nhắn cả ba lần nữa.
- 12:14 (05:14Z): `tiep-tuc --nhe` báo `mo-chip` cho H, D, N, P — trái với chẩn đoán cùng lúc. Giám sát tự soát từng phiên
  rồi không mở chip.
- 12:21 (05:21Z): phiên dãy V tìm ra gốc — nhịp của khoá chỉ được ghi khi chính dãy đang giữ khoá.
- 12:44 (05:44Z): cả ba dãy chờ (V, C, N) đã bọc lệnh chờ bằng `giu-nhip`, lệnh còn sống — chẩn đoán vẫn báo
  `nhan-giang-lai` cho C và N. Giám sát bỏ qua báo động.
- Tính ra: trong một giờ, ba lần giám sát phải soát tay, hai lần nhắn lại cả ba dãy; một lần báo `mo-chip` sai cho bốn dãy.
  Một báo đúng trong cùng giờ: 12:14 dãy H có đơn mà không có lệnh chờ nào — máy cũng không tách được ca này với ca oan.

**Chỗ trong mã 3.3.0.**
- `plugins/dispatch/scripts/tiep-tuc.mjs:91` — phiên còn sống mà còn tệp trong `xin/` là ra `nhan-giang-lai`, bất kể dãy
  có đang chờ hay không. Tệp `xin/` lại tồn tại đúng trong suốt lúc lệnh chờ còn sống.
- `plugins/dispatch/scripts/hook-nhip.mjs:49-62` (`chamNhip`) — chỉ ghi `khoa/<tài nguyên>/nhip` khi `chu.json` là của
  dãy. Dãy đang chờ không có khoá nào để chạm, nên bọc lệnh chờ bằng `giu-nhip.mjs` cũng không để lại dấu gì.
- `plugins/dispatch/scripts/lich.mjs:10-11` (`lenhChoKhoa`) — dòng chờ là vòng `until jq … ; do sleep 15; done`, không ghi gì.
- Không có chỗ nào ghi «dãy này đang chờ đơn X»: máy không phân biệt được «chờ đúng cách» với «đơn bị bỏ quên».

**Đã có ở kit.** Mục `#53` của hàng DP9 «Gói vá điều phối» (Mốc B, đợt `moc-b-2911`, chưa chạy). Phép đỏ của hàng mới khai
nửa `nhan-giang-lai`. Số đo trên thêm nửa thứ hai: phiên chờ lâu không gọi công cụ bị xếp `mo-chip`. Phép đỏ nên có cả hai.
Ca đầu tiên: crm 20/10 (`docs/plans/2026-10-20-hat-giong-nam-loi-kit-tu-dot-lo-trinh-tin-hieu.md`); Inventory 28/11 hai lần.

### Lỗi 2 — mọi việc dùng máy đều đi qua một khoá chung

**Quan sát.** Kit chỉ có bốn tên khoá, và `ghim-lai` dùng chung khoá `s4`. Việc ngắn — chụp vài ảnh, chạy riêng một bài để
chẩn đoán — cũng phải xin `s4` hoặc chờ giám sát dàn xếp tay. Khoá `s4` lại là khoá của CẢ MÁY: đợt mở từ gói giữ thêm một
khoá cấp máy, nên việc ngắn ở kho này chờ cả lượt chấm của kho khác.

**Số đo — 30/11.**
- 08:36 (G-3011-14): chạy lại riêng E11 của VP10-2 (`make e2e`, lượt trước chạy 11,4 phút) — giám sát phải bảo hàng 15 «nhường máy 20 phút».
- 12:04 (G-3011-42): chạy riêng E4 của 19b để chẩn đoán (~15 phút, không tính vòng) — phải chờ «tới lượt s4»; lúc ấy hàng
  chờ là C (đang giữ) → D → H ghim lại → N → V.
- Thẻ nối lại của dãy D: «xin s4, chụp tám ảnh» cho design-pass của VP10-4.
- Chiều ngược, để không đọc thành «bỏ khoá»: 29/11 (G-2911-113) E10, E14 đỏ vì hai lượt chấm giẫm nhau; 30/11 sáng 19b vòng 2
  đỏ oan khi sáu lệnh nặng chạy song song. Khoá đang che một lớp lỗi thật.

**Chỗ trong mã 3.3.0.**
- `plugins/dispatch/scripts/lich.mjs:5` — `TAI_NGUYEN`: `s4`, `ghim-lai`→`s4`, `duong-nen`, `merge`. Không có hạng nhẹ.
- `plugins/dispatch/scripts/phan-loai-s4.mjs:8` (`BANG_BASH`) và `hook-chan-s4.mjs:18` (`MAU_THO`) — phân loại theo tên
  script, không theo việc nặng hay nhẹ.
- `plugins/dispatch/scripts/phat-lich.mjs:153-160` — cấp `s4` phải giữ thêm khoá máy (`giuMay`), chung mọi kho.

**Hướng nghiệm, chưa chọn.** Bộ phát lịch đã ghi sổ hiệu chuẩn chỗ trống mỗi loại lượt cần (`dieu-phoi.mjs hieu-chuan`).
Một hạng «lượt nhẹ» có trần thời gian và nhu cầu đo được, cấp song song với lượt nặng khi sức khoẻ máy cho phép, là hướng đi
từ số đo đã có — không bỏ khoá `s4`. Phép thử trước khi chọn: lượt nhẹ có làm đỏ lượt nặng đang chạy không (ca G-2911-113).

### Lỗi 3 — không rút được đơn xin; dòng chờ không giữ nhịp

**Kiểm trước theo đề bài.** 3.3.0 ĐÃ in dòng chờ: `xin` in đường đơn rồi dòng `chờ (chạy nền): …`
(`plugins/dispatch/scripts/dieu-phoi.mjs:434-435`, #477 lỗi 4). Phần còn thiếu là hai việc dưới.

**(a) Không có lệnh rút đơn.**
- Số đo: ít nhất bảy đơn phải rút bằng tay trong đợt — 11/11 (giám sát rút đơn ghim lại của R), 15/11 (V), 17/11 (R),
  28/11 (R, N — chuyển tệp sang `go-xin-2026-11-28/`), 30/11 (D, N — chuyển sang `xin-go-tam-dung/`, G-3011-39). Ngày
  17/11 một đơn chưa cấp chặn luôn `ban-giao-xong` của dãy K; bàn giao chỉ đóng nhờ hết hạn chờ.
- Chỗ trong mã: `dieu-phoi.mjs:373-483` — bảng lệnh không có lệnh rút; `nha` chỉ nhả khoá đang giữ
  (`ghi.mjs:101-117`). `ban-giao.mjs:80-82` từ chối bàn giao khi «còn đơn».
- Đã có ở kit: mục `#4-16` của DP9; Cổng Phạm vi của hàng xếp nó là CỘNG thì chủ kho phê ở đó (ADR 0018).

**(b) Dòng chờ in ra không để lại dấu sống.** Dòng `until jq …` không ghi gì; bọc nó bằng `giu-nhip` cũng không giúp, vì
`chamNhip` chỉ chạm nhịp của khoá mình giữ (lỗi 1). Lời ghi của giám sát 11:51 «lệnh `xin` nên in sẵn lệnh chờ đã bọc
`giu-nhip`» vì thế CHƯA ĐỦ: sáng 30/11 cả ba dãy đã bọc mà vẫn bị báo. Nghiệm đúng tầng là một dấu «đang chờ đơn X» do
chính lệnh chờ ghi và chẩn đoán đọc — cùng một chỗ với lỗi 1, nên gộp vào phép đỏ của `#53`.

### Lỗi 4 — `s4-args` lấy mốc so từ nhánh chính cục bộ đã cũ

**Quan sát.** Lúc dãy C chấm lại 3c vòng 1 (11:40, 04:40Z), nhánh chính trên GitHub là `6038c5d4` nhưng nhánh `main` cục bộ
của bản sao Inventory còn ở `8f71564f`. `s4-args` tự tính mốc so ra `8f71564f`. Giám sát phải dặn bằng lời trong tin nối lại:
«chấm lại 3c vòng 1 (`--diff-base origin/main`)» (G-3011-39, G-3011-40).

**Số đo.** `8f71564f..6038c5d4` = 14 commit, 37 tệp, +5 079 / −53 dòng (gồm #148 nâng kit) — phần ấy lọt vào vùng vật của
lượt chấm nếu không khai tay. Đo lại lúc ghi tệp này: `main` cục bộ của Inventory VẪN ở `8f71564f`. Đây là lần vấp thứ năm
đã ghi sổ: ba lần ở kho kit 16/10, một lần ở kho kit 26/11 (vùng vật 23 → 217 tệp), một lần ở Inventory 30/11.

**Chỗ trong mã 3.3.0.** `plugins/feature-loop/scripts/s4-args.mjs:316` thử tên nhánh do remote khai (`main`) TRƯỚC
`origin/main`; `:333` lấy `merge-base` với ref cục bộ cũ ấy. Dòng tự khai vẫn nói «giải bằng remote».

**Đã có ở kit.** `docs/plans/2026-10-17-hat-giong-s4-args-moc-so-main-cuc-bo-cu.md` và
`docs/plans/2026-11-27-hat-giong-s4-args-goc-so-nhanh-cuc-bo.md` — cùng gốc, cùng hướng nghiệm. Chưa có hàng lộ trình nào.
Lối lách hiện sống bằng lời trong tin của giám sát — đúng loại «dặn-bằng-lời làm nghiệm» mà `CLAUDE.md` cấm.

### Lỗi 5 — bản cài kit của worktree cũ hơn bản CI ghim

**Quan sát.** `tools/kit-root.mjs` của Inventory chọn bản cài ghi cho chính checkout trước, rồi mới tới checkout chính, rồi
bản phạm vi người dùng. Sau khi nâng 3.3.0, checkout chính và phạm vi người dùng đã ở 3.3.0 nhưng các worktree của dãy còn
bản ghi 3.1.0/3.1.1 — nên lệnh vẽ và kiểm bản đồ sản phẩm ở worktree chạy kit 3.1.1 trong khi CI ghim `v3.3.0`.

**Số đo — 30/11.**
- 11:28 (04:28Z, G-3011-37): giám sát phát hiện, bảo cả sáu dãy gọi thẳng đường bộ đệm 3.3.0 thay vì `kit-root`.
- 11:31 (04:31Z, G-3011-38): giám sát nâng tay 40 bản ghi (5 plugin × 8 worktree) lên 3.3.0, có sao lưu.
- 15:18 (08:18Z): phiên tư vấn dọn sổ cài — 908 → 191 bản ghi, trong đó 647 bản ghi trỏ thư mục đã xoá.
- Chạy `kiem-ban-cai --may --ref v3.3.0` lúc ghi tệp này (chỉ đọc): **TỔNG KẾT: ĐẠT** 68 bản ghi · 13 bản ghi cây phụ
  VÀNG — 5 trong đó là worktree `sleepy-liskov` của Inventory còn ở 3.1.1 · thoát 0.

**Đính chính đề bài.** Đề bài nói «`kiem-ban-cai` không soát worktree». Ở 3.3.0 nó CÓ soát: in khối `VÀNG cay-phu` kèm lệnh
sửa và khối `VÀNG mo-coi` kèm lệnh dọn (hàng `kiem-ban-cai-loi-sua-chay-duoc`). Chỗ hở thật là ba điều dưới.

**Chỗ trong mã 3.3.0.**
- `plugins/acceptance-gate/scripts/kiem-ban-cai.mjs:455-461` và `:489` — cây phụ lệch chỉ là VÀNG, không vào đếm đỏ; lệnh
  thoát 0 «ĐẠT» dù một worktree đang dùng kit cũ hơn bản CI ghim.
- Lệnh ấy chỉ chạy khi có người gọi. Không bước nào của đợt gọi nó: `plugins/dispatch/scripts/moi-truong.mjs:22-28` (mục
  `ban-goi`) chỉ so bản gói `dispatch` đang cài với lõi đợt, không so bản `acceptance-gate` mà worktree của từng dãy đang dùng.
- `tools/kit-root.mjs` là vật của Inventory (dựng theo bản vá cài 3.0 của đợt chuyển nhà,
  `migration/cat-sang/inventory-cai-3-0.patch`): nó không so bản đã chọn với bản CI ghim. Theo luật «sửa kit vì sự cố của
  MỘT kho», phần này kho tự sửa; phần của kit là cho máy một chỗ thấy được độ lệch.

**Hướng nghiệm, chưa chọn.** Mục `ban-goi` của chẩn đoán đợt đọc thêm bản `acceptance-gate` mà worktree mỗi dãy sẽ nạp và
báo `thieu` khi khác bản đang chạy ở checkout chính; hoặc `kiem-ban-cai --may` nhận cờ coi cây phụ lệch là đỏ. Liên quan:
`docs/plans/2026-10-17-hat-giong-cap-nhat-plugin-cay-phu-nham-ban-ghi-goc.md`.

### Lỗi 6 — môi trường của dãy không được kiểm trước khi cấp làn

**Quan sát.** Làn ghim lại của PR #139 (dãy H) chạy 10:06–10:51 (44,9 phút) rồi ĐỎ, không ghim được hồ sơ nào. 20 dòng
`ECONNREFUSED 127.0.0.1:5567`: cơ sở dữ liệu của dãy H mất sau lần máy khởi động lại. Năm phép của hai hồ sơ đỏ vì nó
(`bo-kiem-chung-khi-dang-nhap` E1, E10 · `chuan-hoa-he-design` E5, E12, E18). Lúc 11:15 thẻ nối lại của H vẫn ghi
«cơ sở dữ liệu thử — đang KHÔNG chạy».

**Đính chính đề bài.** Đề bài nói «`kiem_moi_truong` chỉ chạy lúc nối lại đợt». Ở 3.3.0 nó chạy mỗi lần có chẩn đoán đợt
(`plugins/dispatch/scripts/chan-doan.mjs:102`) — tức lúc mở đợt, lúc nối lại, và ở mỗi lần giám sát thức dạng `--nhe`
(`plugins/dispatch/commands/resume.md:78`). Sáng 30/11 cấu hình đợt của Inventory chưa khai mục nào; giám sát thêm
«Docker chạy» và «đĩa trống ≥ 50 GB» lúc 15:14 (G-3011-47), sau làn đỏ. Chỗ hở thật là ba điều dưới.

**Chỗ trong mã 3.3.0.**
- `plugins/dispatch/scripts/moi-truong.mjs:13-21` — mỗi lệnh chạy một lần ở gốc kho; khoá không có chỗ cho lệnh theo dãy
  (cổng cơ sở dữ liệu là của từng dãy: h 5567, v 5570, c 5572…).
- `plugins/dispatch/scripts/phat-lich.mjs:140-160` (`capPhat`) — trước khi cấp chỉ xét pha, hạn mức, khoá máy và sức khoẻ
  máy (`vuaLan`); không đọc kết quả kiểm môi trường. Kết quả `thieu` của chẩn đoán không chặn cấp làn nào.
- Nhịp chẩn đoán theo nhịp thức của giám sát (30 phút); cơ sở dữ liệu chết giữa hai nhịp thì làn vẫn được cấp.

**Hướng nghiệm, chưa chọn.** Cho một mục `kiem_moi_truong` khai nó chạy trước khi cấp loại lượt nào và theo dãy nào (dãy
thay vào lệnh), bộ phát lịch chạy nó ngay trước khi cấp; đỏ thì đơn ở lại hàng chờ kèm lý do, không cấp. Phép thử: thời gian
kiểm (vài giây) so với 44,9 phút máy đã đốt; kho không có cơ sở dữ liệu theo dãy thì không khai gì, không đổi gì.

## 3. Ngưỡng mở thành ô

- **Lỗi 1 và 3** đã có hàng (DP9, Mốc B). Tệp này chỉ thêm số đo: Cổng Phạm vi của DP9 đọc mục 2 ở đây để phép đỏ của `#53`
  có cả nửa `mo-chip`, và để bản sửa ghi dấu «đang chờ» chứ không chỉ in lệnh đã bọc.
- **Lỗi 4** đã vấp năm lần, hai hạt giống, chưa thành hàng. Ngưỡng: chủ kho gọi tên, hoặc lượt chấm kế tiếp ở bất kỳ kho nào
  phải khai tay `--diff-base`.
- **Lỗi 2, 5, 6** mới. Ngưỡng mở: một lần nữa ở bất kỳ kho nào — việc ngắn chờ sau một lượt chấm dài quá 30 phút (lỗi 2);
  một lượt vẽ hay chấm chạy bản kit khác bản CI ghim (lỗi 5); một làn cấp xong rồi đỏ vì môi trường của dãy (lỗi 6).
