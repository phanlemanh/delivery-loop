# Đề bài — đợt Điều phối – Thợ của kho kit, chạy tới Mốc B

> Viết 29/11/2026 ở phiên giữ đợt, theo lời chủ kho cùng ngày: «Đợt tới Mốc B» (trả lời câu «Mở phiên điều phối chạy tới
> hạng mục Mốc C luôn được không sau đó cắt mốc tại đấy?»). **CHỦ KHO GỌI MỞ 29/11 21:31 — «Mở vòng Mốc B»**, khi
> ba điều kiện ở mục 2 chưa đạt; cách đi lúc ấy ghi ở mục 0. Tệp này là đầu vào cho phiên giám sát; nó không phải gói đợt
> và không phải lời duyệt cổng nào.

## 0. Bổ sung lúc mở (29/11 21:31)

Chủ kho gọi mở sớm hơn điều kiện. Trạng thái lúc ấy, phiên giữ đợt đọc trực tiếp:

- PR #60 (mốc 3.3.0) đã gộp 21:27, commit gộp `c3db0a5c` (hai cha `9a3a1ef8` + `c9b376f6`); `gate` xanh, `tests` đang
  chạy trên commit gộp; **chưa có thẻ `v3.3.0`**.
- Inventory còn ghim `v3.1.1`.
- Nhánh `claude/the-cong-pham-vi-noi-that-thu-tu` vẫn ở `76f61954`, chưa có PR.

Vì thế phiên giám sát đi theo ba nấc:

1. **Làm ngay:** việc chuẩn bị ở mục 4, bước 1 đến 4 (bản phạm vi, cắt lượt, gói đợt, PR chuẩn bị). Các bước này chỉ là
   tài liệu và dữ liệu lộ trình, không cần thẻ. Gốc của nhánh chuẩn bị là `origin/main` ở `c3db0a5c` hoặc mới hơn.
2. **Chờ cứng:** lệnh mở đợt (mục 4 bước 6) chỉ chạy khi điều kiện 1 đạt — thẻ `v3.3.0` có và bản sao nạp sáu gói ở đúng
   thẻ ấy. Chưa đạt thì dừng ở PR chuẩn bị, không mở đợt trên bản kit cũ.
3. **Trình ở thẻ khởi tạo, không thêm lượt gọi:** điều kiện 2 và 3 nếu lúc ấy còn chưa đạt thì hiện thành hai dòng trên
   thẻ khởi tạo, mỗi dòng một khuyến nghị — chủ kho quyết đi tiếp hay chờ cùng lúc với chữ duyệt thẻ. Riêng hàng H7:
   vòng thẻ Cổng Phạm vi chưa gộp thì H7 chưa nhận chữ `build`, D1 bắt đầu từ V2a.

## 1. Chủ kho đã quyết gì

- Chạy **một đợt** tới Mốc B thay vì chủ kho gõ «Mở …» cho từng vòng.
- **Không gom về Mốc C.** DL3 đổi đường phán quyết nên đi mốc riêng, như quyết định ba mốc ngày 28/11
  (`migration/de-xuat-sau-dl6.md` mục 6). DL3 và Mốc C không thuộc đợt này.
- Hai dãy: dãy một nối đuôi bốn hàng cùng chạm gói `acceptance-gate`; dãy hai là gói vá điều phối.

## 2. Điều kiện mở (thiếu một điều thì chưa mở)

| # | Điều kiện | Vì sao | Trạng thái lúc viết |
|---|---|---|---|
| 1 | Thẻ `v3.3.0` đã có, kiểm bản cài đạt | đợt chạy trên bản kit đã phát hành, không trên nhánh | vòng `moc-gom` đang ở lượt chấm 1 |
| 2 | Inventory đã gộp lần nâng lên `v3.3.0` | chưa kho nào cài cả `v3.2.0`; thêm năm vòng lúc này là thêm hàng tồn (luật chiều rộng (b)) | chưa mở phiên nâng |
| 3 | Vòng `the-cong-pham-vi-noi-that-thu-tu` đã gộp, hoặc chủ kho bảo gác | nó sửa `plugins/acceptance-gate/scripts/gate-card.js`, cùng tệp với hàng H7 | dừng ở commit duyệt Cổng Phạm vi `76f61954`, chưa có PR |

Thêm hai điều máy tự kiểm lúc mở: máy không có đợt nào khác đang chạy; bản sao `~/dev/delivery-loop-main` nạp sáu gói
`@delivery-loop` ở đúng thẻ `v3.3.0`.

## 3. Hàng của đợt

Mã ở cột đầu là **đề xuất**; mã thật do lượt cắt đặt khi ghi hàng vào `docs/plans/lo-trinh-kit.json`.

| Mã | Hàng | Hạng | CỘNG | Dãy · thứ tự | Issue | Vùng tệp phác |
|---|---|---|---|---|---|---|
| H7 | Người ký thấy ảnh ui-check trên thẻ và trang bằng chứng | T2 | không | D1 · 0 | #7 | `plugins/acceptance-gate/scripts/gate-card.js`, `…/evidence-page.js`, `…/commands/acceptance-card.md` |
| V2a | Sổ khoá một nguồn, khoá tiếng Anh có đường đọc tên cũ, lệnh kiểm, làn «máy bật» | T3 | có | D1 · 1 | #44, #12 | `plugins/acceptance-gate/scripts/config-patch.mjs`, các bộ đọc `*-khoa.cjs`, `…/commands/acceptance-init.md`, `GUIDE.md`; phần đổi tên `tu_merge` chạm `plugins/dispatch/**` |
| DL5 | Sổ giới hạn có ngưỡng, có hạn, đếm lần quay lại; lệnh ký tự ghi hàng sổ | T2 | có | D1 · 2 | gốc P179 | `tools/so-gioi-han.mjs`, `docs/research/known-limits-ledger.tsv`, phần ký của `plugins/acceptance-gate` |
| V2b | Nửa «đặt lại» của lệnh cấu hình: sửa và gỡ khoá, có sao lưu và tự kiểm | T2 | có | D1 · 3 | — | `plugins/acceptance-gate/scripts/config-patch.mjs` |
| DP | Gói vá điều phối | T2 | không | D2 · 0 | #4, #9, #53 | `plugins/dispatch/**`, `tests/dieu-phoi/**` |

Ghi chú về hàng:

- **Vùng tệp là phác từ tên tệp trên `main` `9a3a1ef8`**, chưa đo bằng một lượt đọc mã. Lượt cắt và Cổng Phạm vi của từng
  hàng chốt vùng thật.
- **V2a và DP chồng nhau ở `plugins/dispatch/**`** (V2a đổi tên khoá `tu_merge`). Đề xuất: V2a khai `sau: DP` cho riêng
  vùng ấy. H7 đi trước V2a trong D1 nên DP có khoảng nửa ngày đến một ngày để gộp trước.
- **Cỡ của DP chưa đo.** Issue #4 liệt mười ba mục, báo cáo đánh giá 29/11 chỉ đọc mã cho phần điều phối
  (`ke-hoach-xu-ly-issue-ton-dong.md` mục cuối). Lượt cắt phải đối chiếu từng mục với `main` hôm mở; vượt mười hai tiêu
  chí thì tách hai hàng trong D2, không ép vào một hợp đồng.
- **#43 không vào đợt.** Đổi phán quyết khi còn mục mức vừa hoặc thấp chờ chủ kho quyết bằng ADR.
- **#11 không vào đợt.** Chờ điều kiện đã ghi ở kế hoạch issue.

### Neo của từng hàng (luật «ô chỉ mở khi có neo ngoài»)

| Hàng | Neo đề xuất | Đã kiểm chưa |
|---|---|---|
| H7 | `crm/_acceptance/truong-tep` — issue #7 nêu tám ảnh E10 đã commit mà thẻ không cho thấy | đọc từ thân issue, chưa mở hồ sơ ở kho crm |
| V2a | hồ sơ của vòng 7 đợt `nen` ở Inventory (issue #44, «hàng 11 vòng 7») | chưa có tên hồ sơ; lượt cắt tìm trong issue #44 |
| DL5 | `_acceptance/bang-chung-cu-theo-dau-vao` (một lượt REJECT vì P179) và `_acceptance/giam-sat-doc-ban-uy-quyen` (CI đỏ sau chữ ký) | đọc từ đề xuất lộ trình, chưa mở hai hồ sơ |
| V2b | chưa có neo ngoài | hàng này đứng trên V2a; không tìm được neo thì ở lại hạt giống, không vào đợt |
| DP | hồ sơ của đợt `nen` ở Inventory (issue #4, #53) và đợt `dau-khach-nhap` ở Quỹ hàng (issue #9) | chưa có tên hồ sơ; Quỹ hàng là kho riêng tư, chỉ ghi tên hồ sơ, không chép nội dung |

Hàng nào lượt cắt không tìm được neo thì **không vào đợt**; nói ra ở thẻ khởi tạo, không dựng neo từ đọc mã.

## 4. Việc chuẩn bị, trước lệnh mở đợt

Kho kit đã từng chạy ba đợt (gói ở `docs/plans/dot-design-floor-2710/`, `dot-tinh-chinh-2610/`, `dot-nen-thiet-ke-0411/`)
và đã khai `dieu_phoi.goi_dot: docs/plans/dot-{ten}` cùng `lo_trinh.tep: docs/plans/lo-trinh-kit.json`. Ba gói ấy viết
trước mốc 3.0.0 nên vùng tệp của chúng còn theo bố cục phẳng cũ; gói mới dùng đường `plugins/<tên>/…`.

Phiên giám sát làm, theo thứ tự:

1. **Bản phạm vi** `docs/plans/pham-vi-<tên đợt>.md` từ mục 3 của tệp này.
2. **Cắt lượt** bằng kỹ năng `cat-luot` của `acceptance-gate`: năm hàng vào `docs/plans/lo-trinh-kit.json`, mỗi hàng một
   dòng `Gốc:`, kèm bảng phủ máy sinh; `LO-TRINH.html` vẽ lại.
3. **Gói đợt** `docs/plans/dot-<tên đợt>/`: `dieu-phoi.config.json` (chép khuôn `dot-nen-thiet-ke-0411`, giữ khối
   `han_muc` và `bao_ve`), `hang-viec.json` (hai dãy D1, D2; `uu_tien`, `ranh_gioi`, `sau`), `LUAT-rieng.md` (mục 5).
4. **Một PR chuẩn bị** mang ba thứ trên vào `main`, gộp bằng commit gộp. Lời gộp do chủ kho gõ ở phiên giám sát.
5. **Ô Cổng Đáng lên `main` trước khi mở chip.** Issue #4 mục 1: ô mở lúc mở đợt nằm ở checkout chính, không commit, nên
   worktree của dãy không thấy. Kiểm lỗi ấy còn không trên bản đang cài; còn thì đưa ô lên `main` bằng PR trước bước chip.
6. `/dispatch:open <tên đợt>`.

Tên đợt: đề xuất `moc-b-<ngày tháng mở>`, theo cách đặt của ba đợt trước.

## 5. Luật riêng của đợt (nháp cho `LUAT-rieng.md`)

1. **Hai dãy, tên D1 và D2.** Không đặt mã dãy là «G»: issue #9, mã ấy trùng đích giám sát của sổ tin.
2. **D1 chạy theo `uu_tien`: H7 → V2a → DL5 → V2b.** Hàng sau chỉ mở khi hàng trước đã gộp và `tests` trên commit gộp
   xanh. D2 chạy DP song song với D1.
3. **Mỗi lúc một lượt chấm** trên máy này; dãy kia chờ khoá. Lượt chờ dài chạy qua `giu-nhip.mjs`.
4. **CỘNG phê ở Cổng Phạm vi của chính hàng** (ADR 0018): V2a, DL5, V2b. Thẻ khởi tạo không thay được lời phê ấy.
5. **V2a không lật nghĩa của khoá vắng.** «Bật sẵn» là máy ghi khoá vào cấu hình kho; khoá vắng vẫn là hành vi cũ. Tên cũ
   vẫn đọc được kèm cờ vàng (đường đọc-cũ).
6. **Không đổi số phiên bản** trong đợt (`plugin.json`, `marketplace.json`, đầu mục CHANGELOG). Số đặt ở vòng Mốc B.
7. **Không ghim lại hồ sơ cũ giữa đợt.** Ghim lại chạy một chiến dịch ở vòng Mốc B. Hàng bị chặn thật vì một hồ sơ cũ thì
   ghi sổ và ghim riêng hồ sơ ấy.
8. **Chạm ngoài vùng đã khai** thì khai thêm ở Cổng Phạm vi bằng `hang vung`, trước khi sửa. Dãy khác cần chạm thì gửi
   `cham-tep`.
9. **Thợ đứng chờ người thì ghi tệp chờ người**, kể cả chờ hộp quyền trong lượt chấm (giới hạn «mù» đã khai ở README của
   gói `dispatch`).
10. **Cân trên mọi kho** (luật 26/09): mỗi hàng trả lời «kho không có sự cố này được gì, mất gì» ở hợp đồng.
11. **Phát hiện mới ngoài năm hàng** vào hạt giống ở `docs/plans/`, không thành hàng của đợt.

## 6. Người gõ gì, ở đâu

| Lúc | Ở phiên nào | Chủ kho gõ | Số lượt |
|---|---|---|---|
| Thẻ khởi tạo | giám sát | chữ duyệt, `build <slug…>` cho các hàng, có hay không quyền tự gộp | 1 |
| Cổng Phạm vi, Gate 1.5 (chỉ V2a), Cổng Bằng chứng | phiên thợ của từng hàng | lệnh của cổng | H7 3 · V2a 4 · DL5 3 · V2b 3 · DP 3 |
| Mốc B | vòng mốc | hai cổng của mốc | 1 theo thiết kế (làn V ở Cổng Phạm vi); mốc 3.3.0 thực tế có câu hỏi thật ở Cổng Phạm vi nên dùng 2 |

Tổng theo thiết kế: **18 lượt** (19 nếu Mốc B có câu hỏi thật ở Cổng Phạm vi). Đợt không bỏ được lượt nào trong số này; nó bỏ các lượt «Mở …» và việc xếp thứ tự bằng
tay. Lời duyệt cổng gõ ở phiên của chính hàng ấy; giám sát và phiên giữ đợt không chuyển lời duyệt.

Kho kit chưa có `governance/delegation.yaml`, nên giám sát chỉ có quyền tự gộp nếu chủ kho bật ở thẻ khởi tạo. Viết bản
uỷ quyền cho kho kit là việc của chủ kho, ngoài đợt này.

## 7. Mốc B

- Mở khi cả năm hàng đã gộp, hoặc khi chủ kho bảo cắt sớm với số hàng đã gộp.
- Một vòng mốc theo khuôn `release-3-3-0`: nâng số, CHANGELOG, một chiến dịch ghim lại, kiểm bản cài, thẻ, bản phát hành
  GitHub.
- **Kho nhận:** Inventory. crm và Quỹ hàng nhận mốc này hay chờ, chủ kho quyết ở Cổng Phạm vi của mốc.
- Hồ sơ mốc ghi năm dòng số của luật chiều rộng (c), tách làm-xong→ký và ký→gộp, kèm dòng «ký chưa gộp: k».
- Dòng mới V2a thêm: «khoá đã phát hành: k/N kho bật».

## 8. Điểm dừng (giám sát dừng, báo chủ kho)

1. Một hàng vượt trần lượt gọi của hạng nó (T2: 3, T3: 4).
2. Một hàng nhận REJECT hai lượt liền.
3. Lượt cắt thấy DP vượt mười hai tiêu chí, hoặc một hàng không có neo.
4. Hai dãy chồng vùng mà `cham-tep` không gỡ được.
5. Một lỗi của chính gói điều phối chặn đợt (#4, #9, #53 còn mở trên bản đang chạy).
6. `tests` đỏ trên một commit gộp vào `main`.
7. Hạn mức tài khoản chạm ngưỡng bàn giao.
8. Mọi việc khó đảo ngoài năm hàng: đổi cài đặt kho trên GitHub, đẩy thẻ, xoá nhánh có commit chưa gộp.

## 9. Luật của kit mà đợt này chạm

- **Luật chiều rộng (b):** năm vòng sửa mã giữa hai mốc được kho nhận. Ngoại lệ 28/11 gọi tên V2a, DL5, V2b; H7 và DP
  vào lộ trình ở «Duyệt kế hoạch» 29/11 với điều kiện «chỉ mở khi chủ kho gọi tên». Lời «Đợt tới Mốc B» gọi tên cả năm.
  Điều kiện 2 ở mục 2 giữ cho cửa sổ này mở trên một mốc đã có kho nhận.
- **Đích là gộp được:** hàng đã ký mà chưa gộp lúc cắt Mốc B không vào mẫu số; lượt gọi và giờ máy của nó vẫn cộng.
- **Không đổi engine dưới chân vòng đang chạy:** đợt nạp gói từ thẻ `v3.3.0` và chép lõi điều phối vào thư mục đợt lúc
  mở, nên DP và V2a gộp vào `main` giữa đợt không đổi bản đang chạy. Câu này đọc từ README của gói; giám sát kiểm lại
  bằng lệnh chẩn đoán lúc mở.

## 10. Giới hạn đã khai

- **Đợt chạy trên chính gói đang chờ vá.** #53 cho báo động oan khi nối lại đợt; #4 liệt các chỗ giám sát phải lách tay.
  Giám sát ghi mỗi lần lách vào báo cáo đợt; đó là số đo cho hàng DP.
- **Kho kit chưa chạy đợt nào trên bố cục `plugins/`** (ba đợt trước đều trước mốc 3.0.0). Lần mở này là lần đầu.
- **Phiên giữ đợt của chuyển nhà đóng từ 02/12.** Sau đó không còn phiên nào đứng ngoài kiểm lại; báo cáo đợt
  (`docs/plans/dot-<tên>/BAO-CAO.md`) là sổ của đợt. Tệp này dời sang `docs/plans/` cùng các tệp khác của `migration/`
  khi đợt chuyển nhà đóng.
- **Chưa kiểm:** vùng tệp ở mục 3, tên hồ sơ neo của V2a và DP, cỡ thật của DP, và câu «đợt chép lõi lúc mở».

## 11. Xong là

Năm hàng (hoặc số hàng chủ kho chốt) gộp vào `main` bằng commit gộp, `tests` xanh trên từng commit gộp; thẻ Mốc B có,
kiểm bản cài đạt; Inventory gộp lần nâng lên Mốc B; `BAO-CAO.md` của đợt ghi năm dòng số và các lần lách.

## 12. Lời mở phiên (dán ở ứng dụng máy bàn, thư mục `~/dev/delivery-loop-main`)

```text
Phiên giám sát của đợt Điều phối – Thợ «tới Mốc B» ở kho kit. Đọc đề bài `migration/de-bai-dot-toi-moc-b.md` trên nhánh `chuyen-nha` (git show origin/chuyen-nha:migration/de-bai-dot-toi-moc-b.md), rồi CLAUDE.md và README của gói dispatch. Trước hết kiểm ba điều kiện ở mục 2 của đề bài và nói kết quả, rồi đi theo ba nấc ở mục 0: làm ngay việc chuẩn bị ở mục 4 bước 1 đến 4 (bản phạm vi, cắt lượt, gói đợt, một PR chuẩn bị), dừng ở PR xanh chờ tôi bảo gộp; lệnh mở đợt chỉ chạy khi thẻ v3.3.0 đã có và máy nạp gói ở đúng thẻ ấy; hai điều kiện còn lại trình ở thẻ khởi tạo. Không sửa gì ngoài phạm vi đề bài; lời duyệt cổng của từng hàng tôi gõ ở phiên của hàng ấy.
```
