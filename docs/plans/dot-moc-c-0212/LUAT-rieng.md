## Luật riêng của kho kit (chép vào LUAT.md của đợt moc-c-0212)

Đợt `moc-c-0212` đưa TC9 và TC7 vào `main` rồi cắt **Mốc C** — «lượt chấm không chạy lại điều đã biết»; NV2 vào mốc nếu đã gộp
lúc cắt, mốc không chờ NV2. Chủ kho đặt thứ tự ngày 01/12 («Đưa thứ tự này vào lộ trình», «TC7 trước, DL3 sau») và gõ «Chuẩn
bị Mốc C» ngày 02/12. Bản phạm vi: `docs/plans/pham-vi-moc-c-0212.md`. Hàng trên lộ trình: TC9, TC7, NV2 của
`docs/plans/lo-trinh-kit.json`. TC8 và TC10 mở sau khi mốc cắt và cài lại ở máy làm kit, không thuộc đợt.

Mục 1–23 kế thừa luật của đợt `moc-b-2911`, đã sửa theo hàng của đợt này. Mục 24–30 là điều đo được ở đợt ấy (số chép từ báo
cáo đợt, 30/11–01/12/2026).

Dãy và hàng.

1. **Hai dãy, tên D1 và D2.** Không đặt mã dãy là «G»: mã ấy là đích giám sát của sổ tin.
2. **D1 chạy theo `uu_tien`: TC9 → TC7.** TC7 khai `sau: TC9` và chỉ mở khi TC9 đã gộp và `tests` trên commit gộp xanh. **D2
   chạy NV2 song song với D1.** D1 là đường găng của mốc: D2 sắp xin khoá `s4` mà D1 cũng sắp tới lượt chấm thì giám sát báo D2
   nhường bằng một tin; không ai lách khoá.
3. **TC7 và NV2 cùng chạm `plugins/feature-loop/skills/feature-loop/SKILL.md`** (TC7 ở mục S4, NV2 ở bước 0 của S1). Gói không
   khai `sau` tay: lịch biết tệp tự giữ TC7 khi tới lượt giao mà NV2 còn dở. NV2 đã ở lượt chấm thì D1 chờ. NV2 chưa tới lượt
   chấm mà TC7 đã sẵn sàng thì giám sát dừng, báo chủ kho một câu kèm số đo (NV2 đang ở bước nào, còn mấy cổng) — lộ trình ghi
   mốc không chờ NV2.
4. **Mỗi lúc một lượt chấm** trên máy này, qua khoá `s4` của đợt (`xin s4`); dãy kia chờ khoá. Lượt chờ dài chạy qua
   `giu-nhip.mjs`. Không tự tạo hay gỡ khoá của phiên khác.
5. **CỘNG phê ở Cổng Phạm vi của chính hàng** (ADR 0018). Khoá cấu hình mới là CỘNG: khoá khai `paths` cho từng khoá bộ test
   và khoá khai đầu vào của phép đo (TC7), khoá «chỉ chạy trước khi gộp» (TC9, nếu thiết kế chọn lối ấy), mọi khoá mới của NV2.
   Chủ kho không phê thì cắt sang hạt giống. Thẻ khởi tạo không thay được lời phê ấy.
6. **Ba vòng sửa kit giữa Mốc B và Mốc C là ngoại lệ của luật chiều rộng (b).** Thẻ Cổng Phạm vi của từng hàng nêu câu ngoại lệ
   cho đúng vòng có tên ấy; chủ kho xác nhận trong câu duyệt (tiền lệ 28/11). Không có lời xác nhận thì hàng không sang S3.
7. **TC9 bắt đầu bằng việc dựng lại ba ca đỏ** của lượt chấm 2 ở hồ sơ `anh-ui-check-tren-the-ky` (JR11b, L05, HK-AC7). Không
   ca nào dựng lại được thì hàng về chờ điều kiện: giám sát dừng, báo chủ kho (TC7 đang khai `sau: TC9`). Thiết kế giữ một
   đường bắt lỗi của chính hồ sơ đang chấm TRƯỚC Cổng Bằng chứng (bản phạm vi, mục đo lại).
8. **TC7 không đổi thành phần đường verdict.** Lượt PASS vẫn phải có bộ test xanh trên đúng cây ấy; kho không khai gì thì lượt
   chạy như bản trước. Kho kit khai cả `_acceptance/` trong `paths` của bộ test. Hợp đồng vượt mười hai tiêu chí ở Cổng Phạm vi
   thì tách vế «phép đo có đầu vào đóng cứng» sang hạt giống, không ép vào một hợp đồng.

Bản kit và bản đang chạy.

9. **Không đổi số phiên bản** trong đợt (`plugin.json`, `marketplace.json`, đầu mục CHANGELOG). Số đặt ở vòng Mốc C.
10. **Không ghim lại hồ sơ cũ giữa đợt.** Ghim lại chạy một chiến dịch ở vòng Mốc C. Hàng bị chặn thật vì một hồ sơ cũ thì
    ghi sổ và ghim riêng hồ sơ ấy.
11. **Không nâng plugin `acceptance-gate`/`feature-loop`/`dispatch` giữa đợt.** Đợt chạy trên gói nạp từ thẻ đang ghim ở máy
    lúc mở; lõi điều phối chép vào thư mục đợt lúc `chay`. Lượt chấm, bộ sinh tham số và đường nền của mọi vòng trong đợt chạy
    từ bản đã cài, nên TC7 và NV2 gộp vào `main` giữa đợt không đổi cách đợt này chấm. Thợ không lấy tệp của cây đang sửa thay
    cho bản đã cài để chấm chính mình.
12. **Mỗi lần giám sát lách tay một lỗi của gói, ghi một dòng vào `BAO-CAO.md` của đợt**: lỗi nào, lách thế nào, tốn bao lâu.
    Khe của gói thành hạt giống lúc đóng đợt, không thành hàng.
13. **Ô Cổng Đáng lên `main` trước khi mở chip.** Ô mở và quyết ở thẻ khởi tạo; giám sát đưa các ô đã quyết lên `main` bằng
    một PR riêng (commit gộp) rồi mới mở chip, và ghi vào `BAO-CAO.md` ô có tự tới worktree của dãy không (bước chép của bản
    3.4.0 chưa đo ở luồng thật).

Phạm vi và tệp.

14. **Chạm ngoài vùng đã khai** thì khai thêm bằng `hang vung <slug> --vung <glob>` ở Cổng Phạm vi, trước khi sửa. Vùng của TC9
    khai theo tên tệp: thêm tệp ca thì khai từng tệp, không khai `tests/scripts/**` (trùm lên vùng của NV2). Dãy khác cần chạm
    vùng của mình thì gửi `cham-tep`; NV2 cần thêm khối vào `tests/plugins/run-tests.sh` thì gửi `cham-tep` cho D1.
15. **Tệp dùng chung** (`_acceptance/config.yaml`, `CONTEXT.md`, `docs/plans/lo-trinh-*.json`,
    `docs/research/known-limits-ledger.tsv`, `plugins/acceptance-gate/lib/p-tiers.json`, `.claude-plugin/marketplace.json`)
    chỉ thêm dòng; không sửa hay xoá dòng của người khác. Xung đột thì giữ cả hai bên. Muốn sửa dòng có sẵn thì gửi yêu cầu
    `cham-tep`. `PRODUCT-MAP.md` và `LO-TRINH.html` không sửa tay; vẽ lại bằng máy sau khi gộp `origin/main`.
16. **Cân trên mọi kho** (luật 26/09): mỗi hàng trả lời «kho không có sự cố này được gì, mất gì» trong hợp đồng. Khoá vắng là
    hành vi cũ, từng byte.
17. **Phát hiện mới ngoài ba hàng** vào hạt giống ở `docs/plans/`, không thành hàng của đợt.

Kho kit.

18. **Kho kit công khai.** Không đưa dữ liệu của kho tiêu thụ (tên khách, số liệu, đường máy, tên tệp hay thành phần sản
    phẩm, nội dung hồ sơ sản phẩm) vào commit; chỉ ghi tên hồ sơ làm neo.
19. **Gộp bằng commit gộp, không squash** (squash giết chữ ký Cổng Bằng chứng). Không bao giờ dùng `gh pr merge --auto`. Chỉ
    dùng `gh pr merge <n> --merge --match-head-commit <sha>` (hay lệnh `gop` của đợt), và chỉ khi Nhật ký ghi chủ kho cho tự
    gộp. Không có dòng ấy thì bấm gộp là việc của chủ kho. Không dùng `gop --ngoai-hang`: lối ấy chưa đi qua bản uỷ quyền
    (hạt giống `docs/plans/2026-12-01-hat-giong-ba-cho-ho-sau-dp9.md`, mục 1). Khoá `gop_khong_chay_lai_ci` của đợt TẮT; bật
    là quyết định của chủ kho ở thẻ khởi tạo.

Giao tiếp.

20. **Thợ đứng chờ người thì tự ghi yêu cầu `can-nguoi`**, kể cả khi chờ hộp quyền trong lượt chấm. Không chỉ hỏi bằng chữ
    trong hội thoại.
21. **Một cửa.** Chủ kho nói với phiên giám sát của đợt. Cổng Phạm vi, Gate 1.5 (hàng nào S0 xếp T3) và Cổng Bằng chứng ký ở
    phiên thợ của hàng; chữ quyết do chủ kho tự gõ, máy không điền sẵn. Giám sát không chuyển lời duyệt cổng.
22. **Trả lời chủ kho bằng tiếng Việt, tiếng sản phẩm.** Mỗi tin chỉ một quyết định, trả lời được trong một chạm.
23. **Tin giữa các phiên** mở đầu bằng `[<nguồn> → <đích>] <loại>`, với loại là `yeu-cau` · `tra-loi` · `bao` · `hoi`.

Điều đã đo ở đợt `moc-b-2911`.

24. **Trình thẻ cổng ngay khi câu hỏi không phụ thuộc việc đang chạy nền.** Thẻ Cổng Phạm vi không chờ đường nền: nền xong đỏ
    thì dòng đỏ lên thẻ kế của vòng. Đo: hàng trình thẻ không chờ nền đi từ giao tới lượt chấm trong 36 phút; hàng chờ mất 6
    giờ; một thẻ đủ hồ sơ từ 09:12Z tới 11:17Z mới trình, chủ kho trả lời trong 2 phút.
25. **Trước Cổng Bằng chứng, ba thứ phải đủ:** CI trên PR xanh · `PRODUCT-MAP.md` và `LO-TRINH.html` đã vẽ lại · nhánh đã gộp
    `origin/main` mới nhất. Sửa sau chữ ký là thêm một lượt ghim lại (72–83 phút) cộng một vòng CI (12–45 phút); hai lần
    ký→gộp dài của đợt trước (94 và 117 phút, so với 11 và 13) đều vì thế.
26. **Không gộp gì vào `main` khi một hàng đang chờ CI.** PR ngoài hàng (hạt giống, ô Cổng Đáng) do giám sát gộp, xếp ngay sau
    hàng — gộp trước là hàng phải gộp `main` rồi chờ thêm một vòng CI.
27. **Ca kiểm cần kho tiêu thụ nằm trên máy** thì viết là ô bỏ qua có tên ngay từ đầu, và `rang/chay.sh` của hồ sơ thoát 3 ngay
    đầu tệp khi kho vắng. Không để CI là nơi đầu tiên phát hiện máy không có kho ấy.
28. **Bước thi công chạy bộ test theo vùng đã khai; bộ test toàn kho chạy một lần, trên cây đã commit.** Mỗi lần chạy toàn kho
    khoảng 90 phút; một hàng của đợt trước mất 3 giờ cho hai lần chạy ở bước thi công, rồi lượt chấm chạy lại cả 11 lệnh.
29. **Chữ duyệt cổng của chủ kho ghi nguyên văn vào `decisions.jsonl` và commit ngay lúc chủ kho gõ.** Hàng T3: không viết dòng
    mã nào khi hồ sơ chưa có dòng `gate1.5`.
30. **Giám sát là ĐIỀU PHỐI, chịu trách nhiệm kết quả của đợt.** Mỗi nhịp:
    - đối chiếu số đo thật trước khi tin tín hiệu của gói. Giảm tải: đọc phần trăm bộ nhớ trống, chỗ trống so với nhu cầu một
      lượt chấm, tốc độ đọc lại từ swap — đợt trước đứng 3 giờ 38 phút vì một cờ áp lực của hệ điều hành kẹt khi máy trống
      49 %. «mo-chip»: kiểm phiên của dãy còn sống không trước khi mở (báo oan ít nhất 6 lần; mở thật là hai phiên trên một
      worktree). «nhan-giang-lai»: kiểm dãy có đang chờ người ký không (báo oan ít nhất 3 lần); không ghi trả lời giả để tắt
      báo động;
    - gộp PR xanh đúng thứ tự (mục 19, 26), không để PR xanh nằm chờ tới nhịp sau;
    - giao hàng kế ngay trong phiên của dãy khi hàng trước gộp, kèm các bẫy đã đo của đợt; không chờ chủ kho bấm chip;
    - giảm tải kéo quá hai nhịp lịch mà có đơn đang xếp hàng thì báo chủ kho, không ngồi chờ.

Điểm dừng (giám sát dừng, báo chủ kho): một hàng vượt trần lượt gọi của hạng (T2: 3, T3: 4) · REJECT hai lượt liền · hai dãy
chồng vùng mà `cham-tep` không gỡ được · TC7 bị giữ vì NV2 còn dở (mục 3) · TC9 không dựng lại được ca nào (mục 7) · một lỗi
của chính gói điều phối chặn đợt · `tests` đỏ trên một commit gộp vào `main` · hạn mức chạm ngưỡng bàn giao · mọi việc khó đảo
ngoài ba hàng (đổi cài đặt kho trên GitHub, đẩy thẻ, xoá nhánh có commit chưa gộp, đổi thẻ ghim gói ở máy).
