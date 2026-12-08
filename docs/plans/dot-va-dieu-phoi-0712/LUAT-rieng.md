## Luật riêng của kho kit (chép vào LUAT.md của đợt va-dieu-phoi-0712)

Đợt `va-dieu-phoi-0712` đưa DP10 và DP11 vào `main` — hai hàng vá gói Điều phối sau Mốc D. Chủ kho gọi tên «Nhóm B (sửa
nhỏ)» ngày 07/12 và gõ «DP10 + DP11» ngày 08/12 khi chọn hàng cho gói đợt này. Bản phạm vi:
`docs/plans/pham-vi-va-dieu-phoi-0712.md`. Hàng trên lộ trình: DP10, DP11 của `docs/plans/lo-trinh-kit.json`. Hai hàng chưa
gắn mốc — mốc nhận chúng do chủ kho chọn. TC8 không thuộc đợt.

Mục 1–23 kế thừa luật của đợt `moc-c-0212`, đã sửa theo hàng của đợt này. Mục 24–30 là điều đo được ở đợt `moc-b-2911` (số
chép từ báo cáo đợt, 30/11–01/12/2026), chép từ gói `dot-moc-c-0212`; chỗ nào sửa khi chép thì ghi ngay ở mục. Mục 31 là khe
đã đo của bản 3.6.0 mà đợt này chạy trên. **Gói đợt kế chép lại mục 24–31, và bỏ mục nào đã có răng máy giữ** (ghi ở từng
mục).

Dãy và hàng.

1. **Hai dãy, tên D1 và D2.** Không đặt mã dãy là «G»: mã ấy là đích giám sát của sổ tin.
2. **D1 chạy DP10, D2 chạy DP11, song song.** Tệp mã của hai hàng không giao nhau (bản phạm vi, mục «Dãy và vùng tệp»).
   Không dãy nào là đường găng: hai hàng chưa gắn mốc. Khoá `s4` cấp theo thứ tự xin; không ai lách khoá.
3. **Chỗ hai hàng có thể chạm nhau là `plugins/dispatch/scripts/mau/LUAT.md`.** Tệp ấy nằm trong vùng của DP11. DP10 chỉ cần
   chạm khi S1 chọn sửa mục «Quyền của giám sát» của khuôn: gửi `cham-tep` cho D2 trước khi sửa, không sửa trước rồi báo.
4. **Mỗi lúc một lượt chấm** trên máy này, qua khoá `s4` của đợt (`xin s4`); dãy kia chờ khoá. Lượt chờ dài chạy qua
   `giu-nhip.mjs`. Không tự tạo hay gỡ khoá của phiên khác.
5. **CỘNG phê ở Cổng Phạm vi của chính hàng** (ADR 0018). Khoá cấu hình mới là CỘNG: mọi khoá mới của DP11 ở khuôn cấu hình
   đợt, mọi cờ lệnh mới của DP10. Chủ kho không phê thì cắt sang hạt giống. Thẻ khởi tạo không thay được lời phê ấy.
6. **Hai vòng sửa kit sau Mốc D là ngoại lệ của luật chiều rộng (b).** Thẻ Cổng Phạm vi của từng hàng nêu câu ngoại lệ cho
   đúng vòng có tên ấy; chủ kho xác nhận trong câu duyệt (tiền lệ 28/11 và đợt `moc-c-0212`). Không có lời xác nhận thì hàng
   không sang S3.
7. **DP10 mang một câu hỏi chỉ chủ kho trả lời được, ở Cổng Phạm vi:** lối gộp ngoài hàng ĐÒI quyền `merge` của bản uỷ
   quyền, chỉ GHI dòng dùng quyền, hay bỏ cờ. Thẻ nêu hệ quả từng lối trên mọi kho (luật 26/09), kèm điều đã đổi từ 08/12: kho
   kit đã có `governance/delegation.yaml` nhận `merge` (PR #101), nên lối «đòi quyền» không còn làm kho kit mất lối gộp
   ngoài hàng; kho chưa có tệp ấy vẫn mất. Câu giao chỉ cam kết phần không tranh cãi: mỗi lần gộp có dấu và đường đảo. Lối
   sửa của `GO2` (nhận hồ sơ máy đã thông, hay giữ từ chối và chỉ đúng lệnh kế) chọn ở S1. Hạng thật đặt ở S0: hàng chạm lối
   gộp vào nhánh chính và phép kiểm quyền; S0 xếp T3 thì có Gate 1.5.
8. **DP11 không đổi mặc định của mọi kho mà không hỏi.** Đổi `ap_luc_muc` ở khuôn cấu hình đợt, hay đổi nghĩa của khoá ấy,
   là mọi kho trả giá: câu hỏi của chủ kho ở Cổng Phạm vi, kèm «kho đang dựa vào cờ áp lực làm phanh được gì, mất gì». Lớp
   chặn theo chỗ trống giữ nguyên. Thư mục đợt mang cấu hình cũ vẫn đọc được. «Đợt đứng quá N phút thành việc cần phán»
   là CỘNG (hạt giống `docs/plans/2026-12-08-hat-giong-dot-dung-la-trang-thai-khong-phai-su-kien.md`), không thuộc hàng.

Bản kit và bản đang chạy.

9. **Không đổi số phiên bản** trong đợt (`plugin.json`, `marketplace.json`, đầu mục CHANGELOG). Số đặt ở vòng cắt mốc.
10. **Không ghim lại hồ sơ cũ giữa đợt.** Ghim lại chạy một chiến dịch ở vòng cắt mốc. Hàng bị chặn thật vì một hồ sơ cũ
    thì ghi sổ và ghim riêng hồ sơ ấy.
11. **Không nâng plugin `acceptance-gate`/`feature-loop`/`dispatch` giữa đợt.** Đợt chạy trên gói nạp từ thẻ đang ghim ở máy
    lúc mở (3.6.0); lõi điều phối chép vào thư mục đợt lúc `chay`. Hai hàng sửa chính gói mà đợt đang chạy trên, nên bản sửa
    gộp vào `main` giữa đợt KHÔNG đổi cách đợt này gộp, chẩn đoán hay giảm tải: các khe của mục 30 và 31 còn nguyên tới hết
    đợt. Thợ không lấy tệp của cây đang sửa thay cho bản đã cài để chạy đợt hay chấm chính mình.
12. **Mỗi lần giám sát lách tay một lỗi của gói, ghi một dòng vào `BAO-CAO.md` của đợt**: lỗi nào, lách thế nào, tốn bao lâu.
    Khe của gói thành hạt giống lúc đóng đợt, không thành hàng.
13. **Ô Cổng Đáng lên `main` trước khi mở chip.** Ô mở và quyết ở thẻ khởi tạo; giám sát đưa các ô đã quyết lên `main` bằng
    một PR riêng (commit gộp) rồi mới mở chip, và ghi vào `BAO-CAO.md` ô có tự tới worktree của dãy không.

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
    hành vi cũ, từng byte. Thư mục đợt mở bằng bản gói cũ vẫn đọc được.
17. **Phát hiện mới ngoài hai hàng** vào hạt giống ở `docs/plans/`, không thành hàng của đợt.

Kho kit.

18. **Kho kit công khai.** Không đưa dữ liệu của kho tiêu thụ (tên khách, số liệu, đường máy, tên tệp hay thành phần sản
    phẩm, nội dung hồ sơ sản phẩm) vào commit; chỉ ghi tên hồ sơ làm neo.
19. **Gộp bằng commit gộp, không squash** (squash giết chữ ký Cổng Bằng chứng). Không bao giờ dùng `gh pr merge --auto`. Chỉ
    dùng `gh pr merge <n> --merge --match-head-commit <sha>` (hay lệnh `gop` của đợt), và chỉ khi Nhật ký ghi chủ kho cho tự
    gộp. Không có dòng ấy thì bấm gộp là việc của chủ kho. Khoá `gop_khong_chay_lai_ci` của đợt TẮT; bật là quyết định của
    chủ kho ở thẻ khởi tạo. Từ 08/12 kho kit có bản uỷ quyền (`governance/delegation.yaml`, PR #101) nhận hai quyền:
    - *gộp PR theo quyền (`merge`)* — giám sát gộp PR của hàng đã qua cổng bằng `gop <số PR> --slug <slug> --theo-quyen
      --phien <mã giám sát>`, chỉ khi chủ kho bật tự gộp ở thẻ khởi tạo; mỗi lần để lại một dòng dùng quyền kèm đường đảo;
    - *xếp lại thứ tự gộp (`merge-order`)* — `thu-tu-gop <dãy,dãy,…> --phien <mã giám sát>`; tập PR được gộp không đổi.

    Không dùng `gop --ngoai-hang`: trên bản 3.6.0 lối ấy chưa đọc bản uỷ quyền và không ghi dòng dùng quyền (mã `GO1`, chính
    là việc của DP10). PR ngoài hàng giám sát gộp bằng `gh pr merge … --merge --match-head-commit` rồi ghi một dòng vào
    `BAO-CAO.md` (mục 12). PR chạm `governance/`, `.github/workflows/` hay `PRODUCT-INVARIANTS.md` do chủ kho gộp; máy
    không sửa bản uỷ quyền.

Giao tiếp.

20. **Thợ đứng chờ người thì tự ghi yêu cầu `can-nguoi`**, kể cả khi chờ hộp quyền trong lượt chấm. Không chỉ hỏi bằng chữ
    trong hội thoại.
21. **Một cửa.** Chủ kho nói với phiên giám sát của đợt. Cổng Phạm vi, Gate 1.5 (hàng nào S0 xếp T3) và Cổng Bằng chứng ký ở
    phiên thợ của hàng; chữ quyết do chủ kho tự gõ, máy không điền sẵn. Giám sát không chuyển lời duyệt cổng.
22. **Trả lời chủ kho bằng tiếng Việt, tiếng sản phẩm.** Mỗi tin chỉ một quyết định, trả lời được trong một chạm.
23. **Tin giữa các phiên** mở đầu bằng `[<nguồn> → <đích>] <loại>`, với loại là `yeu-cau` · `tra-loi` · `bao` · `hoi`.

Điều đã đo ở đợt `moc-b-2911` (chép từ gói `dot-moc-c-0212`).

24. **Trình thẻ cổng ngay khi câu hỏi không phụ thuộc việc đang chạy nền.** Thẻ Cổng Phạm vi không chờ đường nền: nền xong đỏ
    thì dòng đỏ lên thẻ kế của vòng. Đo: hàng trình thẻ không chờ nền đi từ giao tới lượt chấm trong 36 phút; hàng chờ mất 6
    giờ; một thẻ đủ hồ sơ từ 09:12Z tới 11:17Z mới trình, chủ kho trả lời trong 2 phút.
25. **Trước Cổng Bằng chứng, ba thứ phải đủ:** CI trên PR xanh · `PRODUCT-MAP.md` và `LO-TRINH.html` đã vẽ lại · nhánh đã gộp
    `origin/main` mới nhất. Sửa sau chữ ký là thêm một lượt ghim lại (72–83 phút) cộng một vòng CI (12–45 phút); hai lần
    ký→gộp dài của đợt `moc-b-2911` (94 và 117 phút, so với 11 và 13) đều vì thế. *Riêng kho kit:* hai tệp bản đồ là của kho
    này; đợt ở kho khác thay bằng tệp vẽ lại của kho ấy.
26. **Không gộp gì vào `main` khi một hàng đang chờ CI.** PR ngoài hàng (hạt giống, ô Cổng Đáng) do giám sát gộp, xếp ngay sau
    hàng — gộp trước là hàng phải gộp `main` rồi chờ thêm một vòng CI.
27. **Ca kiểm cần kho tiêu thụ nằm trên máy** thì viết là ô bỏ qua có tên ngay từ đầu, và `rang/chay.sh` của hồ sơ thoát 3 ngay
    đầu tệp khi kho vắng. Không để CI là nơi đầu tiên phát hiện máy không có kho ấy. *Riêng kho kit:* mục này chỉ có nghĩa
    khi đợt chạy ở kho kit.
28. **Bước thi công chạy bộ test theo vùng đã khai; bộ test toàn kho chạy một lần, trên cây đã commit.** Mỗi lần chạy toàn kho
    khoảng 90 phút; một hàng của đợt `moc-b-2911` mất 3 giờ cho hai lần chạy ở bước thi công, rồi lượt chấm chạy lại cả 11
    lệnh. *Sửa khi chép:* từ 3.6.0 kho kit bật `feature_loop.suites_from_ci` — nhánh được đẩy cuối S3 và lượt chấm đọc kết
    quả CI trên đúng commit, nên «một lần» ấy là lượt CI; khoá còn ở lại máy (`kiem_ban_cai_moc`) chạy một lần, trên cây đã
    commit. Không chạy bộ test toàn kho tại máy ở bước thi công.
29. **Chữ duyệt cổng của chủ kho ghi nguyên văn vào `decisions.jsonl` và commit ngay lúc chủ kho gõ.** Hàng T3: không viết dòng
    mã nào khi hồ sơ chưa có dòng `gate1.5`.
30. **Giám sát là ĐIỀU PHỐI, chịu trách nhiệm kết quả của đợt.** Mỗi nhịp:
    - đối chiếu số đo thật trước khi tin tín hiệu của gói. Giảm tải: đọc phần trăm bộ nhớ trống, chỗ trống so với nhu cầu một
      lượt chấm, tốc độ đọc lại từ swap — đợt `moc-b-2911` đứng 3 giờ 38 phút vì một cờ áp lực của hệ điều hành kẹt khi máy
      trống 49 %. «mo-chip»: kiểm phiên của dãy còn sống không trước khi mở (báo oan ít nhất 6 lần; mở thật là hai phiên trên
      một worktree). «nhan-giang-lai»: kiểm dãy có đang chờ người ký không (báo oan ít nhất 3 lần ở đợt `moc-b-2911`, ít
      nhất 5 lần ở đợt `moc-c-0212`); không ghi trả lời giả để tắt báo động;
    - gộp PR xanh đúng thứ tự (mục 19, 26), không để PR xanh nằm chờ tới nhịp sau;
    - giao hàng kế ngay trong phiên của dãy khi hàng trước gộp, kèm các bẫy đã đo của đợt; không chờ chủ kho bấm chip;
    - giảm tải kéo quá hai nhịp lịch mà có đơn đang xếp hàng thì báo chủ kho, không ngồi chờ.

    *Răng máy của mục này:* ý «giảm tải» là mã `BO3`, ý «nhan-giang-lai» là mã `BO1` — cả hai là việc của DP11. Gói đợt kế
    bỏ hai ý ấy khi đợt chạy trên một bản đã có DP11; chạy trên 3.6.0 thì giữ. Ý «mo-chip» chưa có hàng nào nhận (hạt giống
    `docs/plans/2026-12-01-hat-giong-khe-kit-tu-dot-moc-b-2911.md`, mục 4).

Khe đã đo của bản 3.6.0 mà đợt này chạy trên (bản phạm vi, bảng đo lại 07/12).

31. **Ba lối lách đã đo, dùng tới khi một đợt chạy trên bản đã có DP10 và DP11:**
    - *Hồ sơ máy đã thông gọi lệnh gộp theo lời thì bị từ chối* («lời gộp chỉ có ở hồ sơ đã ký», mã `GO2`): gọi `gop` thường
      sau khi CI xanh (đo ở TC9, PR #80).
    - *Lệnh gộp chặn PR còn ở dạng nháp* (mã `GO3`): kho kit bật `suites_from_ci` nên PR mở nháp ở cuối S3; thợ chuyển PR
      sang sẵn sàng rồi gọi lại lệnh gộp (đo ở NV2, PR #79).
    - *Thợ không giăng lệnh chờ tệp trả lời sau khi gửi yêu cầu `can-nguoi`* (mã `BO2`): giám sát không bao giờ trả lời
      loại yêu cầu ấy; lời giao của giám sát dặn trước điều này (đo ở NV2: ba lượt thức dậy vô ích trong gần bốn giờ).

Điểm dừng (giám sát dừng, báo chủ kho): một hàng vượt trần lượt gọi của hạng (T2: 3, T3: 4) · REJECT hai lượt liền · hai dãy
chồng vùng mà `cham-tep` không gỡ được · một lỗi của chính gói điều phối chặn đợt · `tests` đỏ trên một commit gộp vào `main`
· hạn mức chạm ngưỡng bàn giao · mọi việc khó đảo ngoài hai hàng (đổi cài đặt kho trên GitHub, đẩy thẻ, xoá nhánh có commit
chưa gộp, đổi thẻ ghim gói ở máy, sửa `governance/delegation.yaml`).
