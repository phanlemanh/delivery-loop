## Luật riêng của kho kit (chép vào LUAT.md của đợt nhieu-may-buoc-2-1112)

Đợt `nhieu-may-buoc-2-1112` đưa NM1, NM3, NM7, NM8 và NM9 vào `main` — năm hàng vá gói Điều phối của bước 2 trong bản phạm vi
nhiều máy. Chủ kho bảo «mở bước 2» và gõ «build cả năm» ở thẻ Cổng Đáng ngày 11/12, rồi «Mở đợt» cùng ngày. Bản phạm vi:
`docs/plans/pham-vi-nhieu-may-gop-chung-1012.md`. Hàng trên lộ trình: NM1, NM3, NM7, NM8, NM9 của
`docs/plans/lo-trinh-kit.json`, đều ở «Mốc F» (máy đề xuất, ngày ước 15/12). Các mục chờ điều kiện của bản phạm vi (NM2, NM4,
NM6, NM-C1 đến NM-C8) không thuộc đợt.

Mục 1–23 kế thừa luật của đợt `va-dieu-phoi-0712`, đã sửa theo hàng của đợt này. Mục 24–30 là điều đo được ở đợt `moc-b-2911`,
chép từ gói `dot-va-dieu-phoi-0712`; chỗ nào sửa khi chép thì ghi ngay ở mục. Mục 31 của gói trước (ba lối lách của bản 3.6.0)
đã bỏ: đợt này chạy trên 3.7.0, bản đã có DP10 và DP11. Mục 31 của gói này là điều mới: máy đang chạy hai đợt. **Gói đợt kế chép
lại mục 24–31, và bỏ mục nào đã có răng máy giữ** (ghi ở từng mục).

Dãy và hàng.

1. **Ba dãy, tên D1, D2 và D3.** Không đặt mã dãy là «G»: mã ấy là đích giám sát của sổ tin.
2. **D1 chạy NM3 rồi NM1. D2 chạy NM7 rồi NM8. D3 chạy NM9.** Ba dãy chạy song song. Không dãy nào là đường găng. Khoá `s4`
   cấp theo thứ tự xin; không ai lách khoá.
3. **Chỗ các hàng chạm nhau, đã xếp sẵn bằng thứ tự:**
   - `plugins/dispatch/scripts/phat-lich.mjs` nằm trong vùng của NM3, NM1 và NM8. NM3 và NM1 cùng dãy nên đi lần lượt; NM8
     khai «sau NM1» nên chỉ được giao khi cả hai hàng của D1 đã vào `main`.
   - `plugins/dispatch/scripts/gop.mjs` nằm trong vùng của NM7 và NM8. Hai hàng cùng dãy D2 nên đi lần lượt.
   - `plugins/dispatch/scripts/mau/LUAT.md` là vùng của NM9. Hàng khác cần sửa khuôn luật thì gửi `cham-tep` cho D3 trước khi
     sửa, không sửa trước rồi báo. `plugins/dispatch/scripts/mau/dieu-phoi.config.json` là vùng của NM7, cùng cách.
   - Sách hướng dẫn của gói mà NM9 phải sửa chưa khai tệp: S1 của NM9 xác định tệp rồi khai thêm bằng `hang vung` (mục 14).
4. **Mỗi lúc một lượt chấm** trên máy này, qua khoá `s4` của đợt (`xin s4`); dãy kia chờ khoá. Lượt chờ dài chạy qua
   `giu-nhip.mjs`. Không tự tạo hay gỡ khoá của phiên khác, kể cả khoá của đợt khác trên cùng máy (mục 31).
5. **CỘNG phê ở Cổng Phạm vi của chính hàng** (ADR 0018). NM7 (hai khoá bật thêm ở cấu hình đợt) và NM8 (PR chờ người bấm gộp
   tự vào hộp quyết định) là CỘNG: chủ kho mới nhận hướng ngày 10/12, chưa phê. Thẻ Cổng Phạm vi của hai hàng nêu rõ phần
   CỘNG và hỏi phê đích danh; chủ kho không phê thì cắt sang hạt giống và hàng rời Mốc F. Chữ «build» ở Cổng Đáng và thẻ khởi
   tạo không thay được lời phê ấy. NM1, NM3 và NM9 không được thêm khoá cấu hình hay cờ lệnh mới; S1 thấy cần thì đó là CỘNG,
   đưa lên thẻ Cổng Phạm vi.
6. **Năm vòng sửa kit sau Mốc E là ngoại lệ của luật chiều rộng (b).** Thẻ Cổng Phạm vi của từng hàng nêu câu ngoại lệ cho
   đúng vòng có tên ấy; chủ kho xác nhận trong câu duyệt (tiền lệ 28/11, đợt `moc-c-0212` và đợt `va-dieu-phoi-0712`). Không
   có lời xác nhận thì hàng không sang S3.
7. **NM7 chạm lối gộp vào nhánh chính.** Hạng thật đặt ở S0; S0 xếp T3 thì có Gate 1.5. Hai khoá của NM7 mặc định TẮT ở mọi
   kho: khoá vắng là hành vi cũ, từng byte. Thẻ Cổng Phạm vi nêu «kho không bật khoá được gì, mất gì» và «kho bật khoá thì một
   ô đỏ THẬT do PR gây ra còn bị chặn bằng cách nào» (luật 26/09).
8. **NM9 dựng theo bản ba bước.** Đoạn dặn bật khoá mới ghi đủ: nâng lõi của đợt, mở lại mọi phiên dãy và dựng lại lịch 30
   phút trên gói mới, rồi mới thêm khoá (bản phạm vi, mục 2d, điều thứ sáu; ô và hàng đã sửa ở PR #121). Vế «phiên giữ gói cũ
   cho tới khi mở lại» là lời của giám sát đợt Mac Studio ở Inventory, chưa tái hiện trên máy: hợp đồng của NM9 ghi nó là lời
   dặn, không viết thành điều gói tự kiểm. Phép kiểm «phiên đang chạy gói cũ hơn lõi của đợt» thuộc mục chờ NM4, không thuộc
   hàng này.

Bản kit và bản đang chạy.

9. **Không đổi số phiên bản** trong đợt (`plugin.json`, `marketplace.json`, đầu mục CHANGELOG). Số đặt ở vòng cắt mốc.
10. **Không ghim lại hồ sơ cũ giữa đợt.** Ghim lại chạy một chiến dịch ở vòng cắt mốc. Hàng bị chặn thật vì một hồ sơ cũ
    thì ghi sổ và ghim riêng hồ sơ ấy.
11. **Không nâng plugin `acceptance-gate`/`feature-loop`/`dispatch` giữa đợt.** Đợt chạy trên gói nạp từ thẻ đang ghim ở máy
    lúc mở (3.7.0); lõi điều phối chép vào thư mục đợt lúc `chay`. Năm hàng sửa chính gói mà đợt đang chạy trên, nên bản sửa
    gộp vào `main` giữa đợt KHÔNG đổi cách đợt này phát lịch, cấp khoá chấm hay gộp: các khe mà năm hàng đang vá còn nguyên tới
    hết đợt. Thợ không lấy tệp của cây đang sửa thay cho bản đã cài để chạy đợt hay chấm chính mình.
12. **Mỗi lần giám sát lách tay một lỗi của gói, ghi một dòng vào `BAO-CAO.md` của đợt**: lỗi nào, lách thế nào, tốn bao lâu.
    Khe của gói thành hạt giống lúc đóng đợt, không thành hàng.
13. **Ô Cổng Đáng đã ở `main` trước khi mở đợt** (PR #120 và #121, 11/12). Giám sát ghi vào `BAO-CAO.md` ô có tự tới worktree
    của dãy không.

Phạm vi và tệp.

14. **Chạm ngoài vùng đã khai** thì khai thêm bằng `hang vung <slug> --vung <glob>` ở Cổng Phạm vi, trước khi sửa. Tệp ca
    khai theo tên tệp: mỗi hàng có một tệp ca mang slug của nó trong `tests/dieu-phoi/`; cần thêm hay sửa tệp ca khác thì
    khai từng tệp, không khai `tests/dieu-phoi/**` (trùm lên vùng của dãy kia, lịch sẽ giữ một hàng lại). Dãy khác cần chạm
    vùng của mình thì gửi `cham-tep`.
15. **Tệp dùng chung** (`_acceptance/config.yaml`, `CONTEXT.md`, `docs/plans/lo-trinh-*.json`,
    `docs/research/known-limits-ledger.tsv`, `plugins/acceptance-gate/lib/p-tiers.json`, `.claude-plugin/marketplace.json`)
    chỉ thêm dòng; không sửa hay xoá dòng của người khác. Xung đột thì giữ cả hai bên. Muốn sửa dòng có sẵn thì gửi yêu cầu
    `cham-tep`. `PRODUCT-MAP.md` và `LO-TRINH.html` không sửa tay; vẽ lại bằng máy sau khi gộp `origin/main`.
16. **Cân trên mọi kho** (luật 26/09): mỗi hàng trả lời «kho không có sự cố này được gì, mất gì» trong hợp đồng. Khoá vắng là
    hành vi cũ, từng byte. Thư mục đợt mở bằng bản gói cũ vẫn đọc được. Bốn trong năm hàng neo vào sự cố của một kho
    (Inventory): hợp đồng nêu rõ kho chỉ chạy một máy, một đợt thì hành vi không đổi.
17. **Phát hiện mới ngoài năm hàng** vào hạt giống ở `docs/plans/`, không thành hàng của đợt.

Kho kit.

18. **Kho kit công khai.** Không đưa dữ liệu của kho tiêu thụ (tên khách, số liệu, đường máy, tên tệp hay thành phần sản
    phẩm, nội dung hồ sơ sản phẩm) vào commit; chỉ ghi tên hồ sơ làm neo.
19. **Gộp bằng commit gộp, không squash** (squash giết chữ ký Cổng Bằng chứng). Không bao giờ dùng `gh pr merge --auto`. Chỉ
    dùng lệnh `gop` của đợt (hay `gh pr merge <n> --merge --match-head-commit <sha>` khi lệnh `gop` hỏng, kèm một dòng ở
    `BAO-CAO.md`), và chỉ khi Nhật ký ghi chủ kho cho tự gộp. Không có dòng ấy thì bấm gộp là việc của chủ kho. Khoá
    `gop_khong_chay_lai_ci` của đợt TẮT; bật là quyết định của chủ kho ở thẻ khởi tạo. Kho kit có bản uỷ quyền
    (`governance/delegation.yaml`, PR #101) nhận hai quyền:
    - *gộp PR theo quyền (`merge`)* — giám sát gộp PR của hàng đã qua cổng bằng `gop <số PR> --slug <slug> --theo-quyen
      --phien <mã giám sát>`, chỉ khi chủ kho bật tự gộp ở thẻ khởi tạo; mỗi lần để lại một dòng dùng quyền kèm đường đảo;
    - *xếp lại thứ tự gộp (`merge-order`)* — `thu-tu-gop <dãy,dãy,…> --phien <mã giám sát>`; tập PR được gộp không đổi.

    *Sửa khi chép:* từ 3.7.0 lối `gop <số PR> --ngoai-hang --phien <mã giám sát>` đọc bản uỷ quyền và ghi dòng dùng quyền
    (DP10), nên PR ngoài hàng của giám sát (gói đợt, hạt giống) gộp bằng lối ấy khi đợt cho tự gộp. PR chạm `governance/`,
    `.github/workflows/` hay `PRODUCT-INVARIANTS.md` do chủ kho gộp; máy không sửa bản uỷ quyền.

Giao tiếp.

20. **Thợ đứng chờ người thì tự ghi yêu cầu `can-nguoi`**, kể cả khi chờ hộp quyền trong lượt chấm. Không chỉ hỏi bằng chữ
    trong hội thoại.
21. **Một cửa.** Chủ kho nói với phiên giám sát của đợt. Cổng Phạm vi, Gate 1.5 (hàng nào S0 xếp T3) và Cổng Bằng chứng ký ở
    phiên thợ của hàng; chữ quyết do chủ kho tự gõ, máy không điền sẵn. Giám sát không chuyển lời duyệt cổng.
22. **Trả lời chủ kho bằng tiếng Việt, tiếng sản phẩm.** Mỗi tin chỉ một quyết định, trả lời được trong một chạm.
23. **Tin giữa các phiên** mở đầu bằng `[<nguồn> → <đích>] <loại>`, với loại là `yeu-cau` · `tra-loi` · `bao` · `hoi`.

Điều đã đo ở đợt `moc-b-2911` (chép từ gói `dot-va-dieu-phoi-0712`).

24. **Trình thẻ cổng ngay khi câu hỏi không phụ thuộc việc đang chạy nền.** Thẻ Cổng Phạm vi không chờ đường nền: nền xong đỏ
    thì dòng đỏ lên thẻ kế của vòng. Đo: hàng trình thẻ không chờ nền đi từ giao tới lượt chấm trong 36 phút; hàng chờ mất 6
    giờ; một thẻ đủ hồ sơ từ 09:12Z tới 11:17Z mới trình, chủ kho trả lời trong 2 phút.
25. **Trước Cổng Bằng chứng, ba thứ phải đủ:** CI trên PR xanh · `PRODUCT-MAP.md` và `LO-TRINH.html` đã vẽ lại · nhánh đã gộp
    `origin/main` mới nhất. Sửa sau chữ ký là thêm một lượt ghim lại (72–83 phút) cộng một vòng CI (12–45 phút); hai lần
    ký→gộp dài của đợt `moc-b-2911` (94 và 117 phút, so với 11 và 13) đều vì thế. *Riêng kho kit:* hai tệp bản đồ là của kho
    này; đợt ở kho khác thay bằng tệp vẽ lại của kho ấy.
26. **Không gộp gì vào `main` khi một hàng đang chờ CI.** PR ngoài hàng (hạt giống, gói đợt) do giám sát gộp, xếp ngay sau
    hàng — gộp trước là hàng phải gộp `main` rồi chờ thêm một vòng CI.
27. **Ca kiểm cần kho tiêu thụ nằm trên máy** thì viết là ô bỏ qua có tên ngay từ đầu, và `rang/chay.sh` của hồ sơ thoát 3 ngay
    đầu tệp khi kho vắng. Không để CI là nơi đầu tiên phát hiện máy không có kho ấy. *Riêng kho kit:* mục này chỉ có nghĩa
    khi đợt chạy ở kho kit.
28. **Bước thi công chạy bộ test theo vùng đã khai; bộ test toàn kho chạy một lần, trên cây đã commit.** Mỗi lần chạy toàn kho
    khoảng 90 phút; một hàng của đợt `moc-b-2911` mất 3 giờ cho hai lần chạy ở bước thi công, rồi lượt chấm chạy lại cả 11
    lệnh. Kho kit bật `feature_loop.suites_from_ci` — nhánh được đẩy cuối S3 và lượt chấm đọc kết quả CI trên đúng commit,
    nên «một lần» ấy là lượt CI; khoá còn ở lại máy (`kiem_ban_cai_moc`) chạy một lần, trên cây đã commit. Không chạy bộ test
    toàn kho tại máy ở bước thi công.
29. **Chữ duyệt cổng của chủ kho ghi nguyên văn vào `decisions.jsonl` và commit ngay lúc chủ kho gõ.** Hàng T3: không viết dòng
    mã nào khi hồ sơ chưa có dòng `gate1.5`.
30. **Giám sát là ĐIỀU PHỐI, chịu trách nhiệm kết quả của đợt.** Mỗi nhịp:
    - «mo-chip»: kiểm phiên của dãy còn sống không trước khi mở (báo oan ít nhất 6 lần ở đợt `moc-b-2911`; mở thật là hai
      phiên trên một worktree). Ý này chưa có hàng nào nhận (hạt giống
      `docs/plans/2026-12-01-hat-giong-khe-kit-tu-dot-moc-b-2911.md`, mục 4);
    - gộp PR xanh đúng thứ tự (mục 19, 26), không để PR xanh nằm chờ tới nhịp sau;
    - giao hàng kế ngay trong phiên của dãy khi hàng trước gộp, kèm các bẫy đã đo của đợt; không chờ chủ kho bấm chip;
    - giảm tải kéo quá hai nhịp lịch mà có đơn đang xếp hàng thì báo chủ kho, không ngồi chờ.

    *Sửa khi chép:* hai ý «giảm tải: đối chiếu số đo thật» và «nhan-giang-lai: kiểm dãy có đang chờ người ký không» của gói
    trước đã bỏ — đợt này chạy trên 3.7.0, bản đã có DP11 (mã `BO3` và `BO1`). Gặp lại báo oan ở hai chỗ ấy thì đó là lỗi
    của gói: ghi theo mục 12.

Máy đang chạy hai đợt.

31. **Máy này (MacBook) đang chạy đợt `macbook` của kho Inventory** — đo lúc soạn gói 11/12: bốn dãy, đang giữ khoá chấm. Khoá
    chấm cấp máy dùng chung giữa hai đợt, và trên 3.7.0 nó chưa có hàng chờ (chính là việc của NM3): đợt nào hỏi đúng lúc khoá
    nhả thì được. Đợt `va-dieu-phoi-0712` đã đo bốn quãng chờ 48–344 phút trên đúng cặp đợt này.
    - Dãy của đợt này không «nhả rồi lấy lại» khoá chấm khi chưa xong lượt chấm của mình; xong lượt thì nhả ngay.
    - Giám sát ghi mỗi quãng chờ khoá chấm quá 30 phút vào `BAO-CAO.md`: dãy nào, chờ bao lâu, đợt kia giữ hay nhả rồi lấy
      lại. Đó là số đo trước của NM3.
    - Một dãy chờ khoá chấm quá 120 phút thì giám sát báo chủ kho một dòng, không tự xin đợt kia nhường và không gỡ khoá.
    - Hàng của Inventory là sản phẩm tới tay người dùng; hàng của đợt này là sửa kit. Hai đợt tranh nhau một việc khó đảo thì
      đợt này nhường, và giám sát báo chủ kho.

    *Răng máy của mục này:* hàng chờ theo giờ xin là mã `KC1`, việc của NM3. Gói đợt kế bỏ mục này khi đợt chạy trên một bản
    đã có NM3.

Điểm dừng (giám sát dừng, báo chủ kho): một hàng vượt trần lượt gọi của hạng (T2: 3, T3: 4) · REJECT hai lượt liền · hai dãy
chồng vùng mà `cham-tep` không gỡ được · một lỗi của chính gói điều phối chặn đợt · `tests` đỏ trên một commit gộp vào `main`
· hạn mức chạm ngưỡng bàn giao · một dãy chờ khoá chấm quá 120 phút (mục 31) · mọi việc khó đảo ngoài năm hàng (đổi cài đặt
kho trên GitHub, đẩy thẻ, xoá nhánh có commit chưa gộp, đổi thẻ ghim gói ở máy, sửa `governance/delegation.yaml`).
