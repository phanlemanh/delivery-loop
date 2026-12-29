## Luật riêng của kho kit (chép vào LUAT.md của đợt giam-sat-va-khung-viec-2912)

Đợt `giam-sat-va-khung-viec-2912` đưa năm hàng sửa chính kit vào `main`: DP12 (việc chờ của giám sát báo đúng), DP15 (giờ gộp
và việc kế của cả đợt), DP13 (giấy giao việc), DP14 (quyền sửa bài kiểm) và KV1 (khung cho người chạy một việc). Bản phạm vi:
`docs/plans/pham-vi-giam-sat-va-khung-viec-2912.md`. Hàng trên lộ trình: `docs/plans/lo-trinh-kit.json`. Các mục chờ GS-C1
đến GS-C7 không thuộc đợt.

Chủ kho gõ «Chuẩn bị đợt» ngày 29/12/2026, rồi «Tối 31/12» cùng ngày: mở đợt tối 31/12, ở một bản sao riêng của kho kit. Hai
lời ấy chưa phải chữ dựng của hàng nào ngoài DP12 (DP12 có chữ dựng lúc 14:19 ngày 29/12), và chưa phải lời duyệt ngày của mốc.

**Trước khi mở, đủ cả bốn:** DP12 đã ở `main` · hai bài thử giấy đã đọc kết quả, tối 31/12 (mục 3) · ô Cổng Đáng của hàng nào
còn đi tiếp đã ở `main`, hoặc đã nằm sẵn trong thư mục mở đợt (mục 3) · thư mục mở đợt là một bản sao riêng của kho kit (mục 9).

**Mốc, máy đề xuất.** Giám sát gửi bảng này cùng thẻ khởi tạo, chủ kho duyệt cùng một lượt. Chủ kho đổi ngày thì giám sát sửa
`moc` của hàng và ngày của mốc trên lộ trình, trong chính PR ghi chữ dựng.

| Mốc | Hàng | Ngày đề xuất | Một nửa khả năng xong trước | Chín phần mười xong trước |
|---|---|---|---|---|
| Mốc J | DP12, DP15 | 03/01/2027 | 18 giờ ngày 01/01 | 14 giờ ngày 02/01 |
| Mốc K | DP13, DP14; KV1 nếu dựng | 05/01/2027 | 21 giờ ngày 02/01 | 21 giờ ngày 03/01 |

- *«Xong»* là hàng cuối của mốc đã gộp, cộng một vòng cắt số. Giờ tính cho lượt mở 21 giờ ngày 31/12, bằng cách rút ngẫu nhiên
  từ nhịp thật của kho từ 20/11. Chỉ đếm khung 5–22 giờ, vì 79 trong 80 lần duyệt hay ký rơi vào khung ấy. Trong khung đó, một
  việc T2 từ chữ dựng tới lúc gộp mất 6 giờ ở nửa số việc, 13 giờ ở chín phần mười (22 việc); việc T3 lâu nhất 11 giờ kể từ lúc
  duyệt phạm vi (6 việc); vòng cắt số từ 2 tới 18 giờ (12 vòng).
- Mở sáng 01/01 thì mọi giờ lùi chừng nửa ngày, hai ngày đề xuất vẫn giữ được. Chưa tính ngày nghỉ đầu năm; mẫu T3 còn nhỏ.
- Mốc chỉ cắt khi có kho chờ nhận. Mốc J xong mà chưa kho nào nhận được thì cắt chung một số với Mốc K, đỡ một vòng.
- Chỉ dựng DP15 và DP13 thì cắt chung một mốc, 03/01/2027: một nửa khả năng xong trước 10 giờ ngày 02/01, chín phần mười trước
  8 giờ ngày 03/01.
- Hàng chủ kho không quyết dựng thì rời mốc; mốc không chờ nó. KV1 xong trước lúc cắt Mốc J thì dời nó sang Mốc J.

Dãy và hàng.

1. **Hai dãy, tên D1 và D2.** Không đặt mã dãy là «G»: mã ấy là đích giám sát của sổ tin.
2. **D1 chạy DP12, DP15, DP13 rồi DP14. D2 chạy KV1.** DP12 dựng ở một phiên riêng từ 29/12; nó có mặt trong gói để bảng của
   đợt hiện đủ năm hàng, và dãy đi thẳng sang hàng kế. D1 là đường găng.
3. **Điều kiện của từng hàng, ngoài chữ dựng của chủ kho:**
   - DP15: bài thử giấy «giờ gộp» đọc kết quả tối 31/12, trước khi hỏi chữ dựng. Cách đếm và ngưỡng ở ô của nó.
   - DP13 và DP14: giấy giao việc viết tay thử tới hết 31/12. Không đạt thì gỡ hai hàng khỏi gói trước khi mở, không hỏi chữ
     dựng. DP14 chỉ được giao khi DP13 đã vào `main`. Đạt thì đặt hai ô máy đã soạn vào thư mục mở đợt trước khi gõ lệnh mở, chưa
     cần gộp: đã thử trong một bản sao, thẻ hỏi đủ hai hàng và không cảnh báo. Máy khuyên: DP13 dựng bản nhỏ, DP14 chưa dựng; số đo
     ở bản phạm vi, bảng «Chỗ trong mã».
   - KV1: ô để ngỏ tới 05/01, chờ câu trả lời của một người dùng khác. Chủ kho gọi tên thì dựng ngay, không đợi hàng nào.
   - Hàng chưa có chữ dựng thì dãy bỏ qua và làm hàng sau. DP13 không khai «sau DP15», vì nó không cần DP15.
   - **DP15 và KV1 đã có ô trên `main` ở dạng chưa quyết, nên lệnh ghi danh KHÔNG chép bản đã quyết vào cây của dãy:** nó không đè
     ô đã có (thử 29/12). Dãy làm hai hàng ấy chép `_acceptance/<slug>/opportunity.md` từ thư mục mở đợt vào cây của mình ngay sau
     `ghi-danh`, trước S0. Bỏ bước này thì dãy thấy ô trống và hỏi lại chủ kho một lần thừa.
4. **Chỗ các hàng chạm nhau.** Các hàng của D1 cùng sửa gói Điều phối nên đi lần lượt trong một dãy. KV1 không chung tệp mã
   với D1. Hàng nào sửa `hinh-dang.mjs`, `cau-hinh.mjs` hay `dot.mjs` của gói Điều phối thì sửa luôn bản chép nguyên văn ở
   `plugins/acceptance-gate/scripts/hop-thu/`; có bài kiểm so hai bản từng byte.
5. **Mỗi lúc một lượt chấm** trên máy này, qua khoá `s4` của đợt (`xin s4`); dãy kia chờ khoá. Lượt chờ dài chạy qua
   `giu-nhip.mjs`. Không tự tạo hay gỡ khoá của phiên khác, kể cả khoá của đợt khác trên cùng máy (mục 31).
6. **CỘNG phê ở Cổng Phạm vi của chính hàng** (ADR 0018). Theo bản phạm vi, phần CỘNG là: DP15 — `GG1` tới `GG6`; DP13 —
   `GV1`, `GV2`, `GV4`; DP14 — `SB1` tới `SB5`; KV1 — cả hàng, trừ `DT4`. Thẻ nêu đích danh từng mã. Mã nào chủ kho không phê
   thì cắt sang hạt giống. DP13 và DP14 cần thêm một ADR, vì danh sách quyền của ADR 0030 là danh sách đóng. Chữ dựng ở thẻ
   khởi tạo không thay được lời phê ấy.
7. **Mỗi vòng ở đây là một ngoại lệ của luật chiều rộng (b).** Chủ kho đã gọi tên cả năm hàng ngày 29/12. Thẻ Cổng Phạm vi của
   từng hàng vẫn nêu câu ngoại lệ cho đúng vòng ấy; không có lời xác nhận thì hàng không sang S3.
8. **DP14 đề nghị T3,** nên có thêm Gate 1.5. S0 đặt hạng thật.

Nơi mở và bản kit.

9. **Mở đợt ở một bản sao riêng của kho kit,** không ở thư mục mà các phiên trên máy đang nạp gói. Đợt của một kho tiêu thụ
   đang nạp gói thẳng từ thư mục ấy, nên kéo bản mới về đó là đổi bản kit giữa đợt của họ. Lệnh mở đợt thì đọc gói đợt, ô và lộ
   trình ở chính kho nó đứng, nên nó phải đứng ở bản sao đã có `main` mới nhất. Khoá chấm cấp máy vẫn dùng chung giữa hai thư
   mục. Đợt kia đã đóng và thư mục ấy đã kéo bản mới thì mở thẳng ở đó.
   - Lấy bản sao từ GitHub, không từ thư mục trên máy: đường đẩy và lệnh PR đi theo nơi nó được lấy về.
   - Cài đặt của kho kit khai nguồn gói ở GitHub, còn máy đã khai thư mục trên. Thử 29/12 bằng cấu hình tách riêng, trên một bản
     sao mới, mở phiên hai lần: cả sáu gói của kit nạp từ thư mục trên, bản 3.9.0, và nguồn gói chung của máy giữ nguyên. Mỗi lần mở,
     phiên mất chừng 25 giây để từ chối lời khai GitHub; dòng báo «source doesn't match» lúc ấy là bình thường. Máy KHÔNG khai thư mục
     trên thì ngược lại: lời khai của kho ghi đè nguồn gói chung. Mở phiên xong vẫn kiểm đường dẫn gói và số bản trước khi gõ
     lệnh mở; khác thì dừng, báo chủ kho.
10. **Đợt chạy trên bản gói mà máy đang nạp lúc mở;** đo lúc soạn, 29/12, là 3.9.0. Giám sát ghi số bản vào `BAO-CAO.md` ngay
    lúc mở. Bản sửa gộp vào `main` giữa đợt KHÔNG đổi cách đợt này gọi giám sát, phát lịch hay gộp. Trên bản 3.9.0, việc chờ
    của giám sát còn lẫn những lần máy tự giảm tải đã hết, đúng bệnh DP12 chữa: gặp loại ấy thì bỏ qua, không ghi thành
    khe mới.
11. **Giữa đợt: không nâng gói, không đổi số phiên bản, không ghim lại hồ sơ cũ.** Số đặt và ghim lại ở vòng cắt mốc. Hàng bị
    chặn thật vì một hồ sơ cũ thì ghi sổ và ghim riêng hồ sơ ấy. Thợ không lấy tệp của cây đang sửa thay cho bản đã cài để
    chạy đợt hay chấm chính mình.
12. **Mỗi lần giám sát lách tay một lỗi của gói, ghi một dòng vào `BAO-CAO.md` của đợt**: lỗi nào, lách thế nào, tốn bao lâu.
    Khe của gói thành hạt giống lúc đóng đợt, không thành hàng.
13. **Ba điều của lượt chấm.** Khuôn luật của bản 3.9.0 chưa có chúng; máy nạp bản 3.11.0 trở lên thì theo khuôn. Nguyên văn ở
    `plugins/dispatch/scripts/mau/LUAT.md` trên `main`, khối `LUAT-LUOT-CHAM`:
    - trước `xin s4`, dãy chạy thử từng phép đo loại `test` và `script` của hồ sơ trên đúng commit sẽ chấm; còn đỏ thì sửa,
      chưa xin khoá. Lệnh bị lời chặn `chan-s4` chặn thì bỏ qua, không tìm đường khác. Chạy thử không phải bằng chứng;
    - sau một lượt chấm đạt, mục ngoài hợp đồng lên thẻ trước. Không ai sửa vật, sửa bộ đo hay xin lượt chấm mới cho tới khi
      chủ kho định tuyến từng mục ở Cổng Bằng chứng;
    - lượt chấm đề xuất «ghi Known limits» thì giám sát để đề xuất ấy lên thẻ nguyên văn, không đổi nó thành việc.

Phạm vi và tệp.

14. **Chạm ngoài vùng đã khai** thì khai thêm bằng `hang vung <slug> --vung <glob>` ở Cổng Phạm vi, trước khi sửa. Tệp ca
    khai theo tên tệp: mỗi hàng có một tệp ca mang slug của nó; cần thêm hay sửa tệp ca khác thì khai từng tệp, không khai
    `tests/dieu-phoi/**`. Dãy khác cần chạm vùng của mình thì gửi `cham-tep`.
15. **Tệp dùng chung** (`_acceptance/config.yaml`, `CONTEXT.md`, `docs/plans/lo-trinh-*.json`,
    `docs/research/known-limits-ledger.tsv`, `plugins/acceptance-gate/lib/p-tiers.json`, `.claude-plugin/marketplace.json`)
    chỉ thêm dòng; không sửa hay xoá dòng của người khác. Xung đột thì giữ cả hai bên. `PRODUCT-MAP.md` và `LO-TRINH.html`
    không sửa tay; vẽ lại bằng máy sau khi gộp `origin/main`.
16. **Cân trên mọi kho** (luật 26/09): mỗi hàng trả lời «kho không có sự cố này được gì, mất gì» trong hợp đồng. Khoá vắng là
    hành vi cũ, từng byte. Thư mục đợt mở bằng bản gói cũ vẫn đọc được. Ở kho không chạy đợt, bốn hàng của D1 phải không đổi gì.
17. **Phát hiện mới ngoài năm hàng** vào hạt giống ở `docs/plans/`, không thành hàng của đợt. Chủ kho gọi thêm một hàng lộ
    trình thì `hang them <mã>`: gói đã khai `nguon_hang`, nên lệnh tra ra đúng hàng. Đọc lại tên nó in ra: gõ sai mã thì
    lệnh không báo lỗi mà tạo một hàng tên lạ (mở thử 29/12).

Kho kit.

18. **Kho kit công khai.** Không đưa dữ liệu của kho tiêu thụ (tên khách, số liệu, đường máy, tên tệp hay thành phần sản
    phẩm, nội dung hồ sơ sản phẩm) vào commit; chỉ ghi tên hồ sơ làm neo.
19. **Gộp bằng commit gộp, không squash** (squash giết chữ ký Cổng Bằng chứng). Không bao giờ dùng `gh pr merge --auto`. Chỉ
    dùng lệnh `gop` của đợt (hay `gh pr merge <n> --merge --match-head-commit <sha>` khi lệnh `gop` hỏng, kèm một dòng ở
    `BAO-CAO.md`), và chỉ khi chủ kho bật tự gộp ở thẻ khởi tạo. Không có lời ấy thì bấm gộp là việc của chủ kho. Khoá
    `gop_khong_chay_lai_ci` của đợt TẮT. Bản uỷ quyền của kho (`governance/delegation.yaml`) nhận hai quyền: gộp PR theo quyền
    (`merge`) và xếp lại thứ tự gộp (`merge-order`). PR chạm `governance/`, `.github/workflows/` hay `PRODUCT-INVARIANTS.md` do
    chủ kho gộp; máy không sửa bản uỷ quyền. DP13 và DP14 làm việc quanh đúng tệp ấy: hai hàng chỉ sửa mã đọc nó.

Giao tiếp.

20. **Thợ đứng chờ người thì tự ghi yêu cầu `can-nguoi`**, kể cả khi chờ hộp quyền trong lượt chấm. Không chỉ hỏi bằng chữ
    trong hội thoại.
21. **Một cửa.** Chủ kho nói với phiên giám sát của đợt. Cổng Phạm vi, Gate 1.5 và Cổng Bằng chứng ký ở phiên thợ của hàng; chữ
    quyết do chủ kho tự gõ, máy không điền sẵn. Giám sát không chuyển lời duyệt cổng.
22. **Trả lời chủ kho bằng tiếng Việt, tiếng sản phẩm.** Mỗi tin chỉ một quyết định, trả lời được trong một chạm. Tin giữa các
    phiên mở đầu bằng `[<nguồn> → <đích>] <loại>`, với loại là `yeu-cau` · `tra-loi` · `bao` · `hoi`.
23. **Chủ kho hỏi «tiến độ» thì trả lời đủ để lập kế hoạch.** Mỗi việc chưa gộp một dòng: gộp khoảng lúc nào và muộn là lúc nào;
    việc đang đứng thì chờ gì, ai gỡ được, từ lúc nào. Thêm một dòng cho việc chạy kế và điều nó đợi, một dòng cho máy: đang
    chạy gì, hay vì sao trống. Gần đúng là được; không có căn cứ thì ghi «chưa rõ». Khuôn ở ô `_acceptance/gio-gop-ca-dot/`.
    Khung của bản 3.9.0 in «chờ việc cong-dang xong» cho dãy đang chờ chữ dựng của chủ kho, và vẫn ghi «CẦN ANH: 0»: giám sát
    nói thẳng là chờ chủ kho.

Điều đã đo ở các đợt trước (mục 24–30 giữ số của gói `dot-nhieu-may-buoc-2-1112`, viết gọn lại; **gói đợt kế chép lại mục
24–31, và bỏ mục nào đã có răng máy giữ**).

24. **Trình thẻ cổng ngay khi câu hỏi không phụ thuộc việc đang chạy nền.** Thẻ Cổng Phạm vi không chờ đường nền: nền xong đỏ
    thì dòng đỏ lên thẻ kế của vòng. Đo: hàng trình thẻ không chờ nền đi từ giao tới lượt chấm trong 36 phút; hàng chờ mất 6
    giờ.
25. **Trước Cổng Bằng chứng, ba thứ phải đủ:** CI trên PR xanh · `PRODUCT-MAP.md` và `LO-TRINH.html` đã vẽ lại · nhánh đã gộp
    `origin/main` mới nhất. Sửa sau chữ ký là thêm một lượt ghim lại (50–83 phút) cộng một vòng CI (12–45 phút).
26. **Không gộp gì vào `main` khi một hàng đang chờ CI, hay đã ký mà chưa gộp.** PR ngoài hàng (hạt giống, gói đợt) do giám sát
    gộp, xếp ngay sau hàng. Đợt trước có ba trong tám hàng mất từ 2 tới 8 giờ từ ký tới gộp, đều cùng một dây chuyền: PR khác vào
    trước → hai trang bản đồ xung đột → gộp `main` vào nhánh → bằng chứng hoá cũ → ghim lại. KV1 và một hàng của D1 cùng tới
    cổng thì cho hàng ký trước gộp trọn rồi hàng kia mới gộp `main`.
27. **Ca kiểm cần kho tiêu thụ nằm trên máy** thì viết là ô bỏ qua có tên ngay từ đầu, và `rang/chay.sh` của hồ sơ thoát 3 ngay
    đầu tệp khi kho vắng. Phép đo đọc kết quả CI thì thoát ngay kèm lý do khi commit chưa được đẩy, không ngủ chờ: đợt trước một
    phép đo như thế giữ khoá chấm 72 phút để đợi một lượt CI không thể có.
28. **Bước thi công chạy bộ test theo vùng đã khai; bộ test toàn kho chạy một lần, trên cây đã commit.** Kho kit bật
    `feature_loop.suites_from_ci`, nên «một lần» ấy là lượt CI của nhánh; khoá còn ở lại máy (`kiem_ban_cai_moc`) chạy một lần.
    Đỏ mang `maintenance.lock` hay thiếu `.git/objects` là máy tải nặng, không phải vật: tắt git tự dọn cho riêng lượt ấy rồi
    chạy lại. Đỏ riêng ca soát chung P161 ở lượt chấm đầu là thẻ của chính hồ sơ chưa dựng được, không sửa vật để chữa nó
    (trừ DP14, hàng sửa chính thẻ).
29. **Chữ của chủ kho ghi nguyên văn và commit ngay lúc chủ kho gõ** (`decisions.jsonl`). Máy không viết hộ: đợt trước giám sát tự
    ghi «chủ kho gọi tên» vào hai hàng lộ trình, phản biện bắt được. Hàng T3: không viết dòng mã nào khi hồ sơ chưa có dòng
    `gate1.5`.
30. **Giám sát là ĐIỀU PHỐI, chịu trách nhiệm kết quả của đợt.** Mỗi nhịp:
    - «mo-chip»: kiểm phiên của dãy còn sống không trước khi mở; mở nhầm là hai phiên trên một worktree;
    - gộp PR xanh đúng thứ tự (mục 19, 26), không để PR xanh nằm chờ tới nhịp sau;
    - giao hàng kế ngay trong phiên của dãy khi hàng trước gộp, kèm các bẫy đã đo của đợt; không chờ chủ kho bấm;
    - giảm tải kéo quá hai nhịp lịch mà có đơn đang xếp hàng thì báo chủ kho, không ngồi chờ. Bản đang chạy chưa tự báo điều
      này (mã `CH2` của DP12);
    - mốc sắp trễ, tức là đã qua giờ «chín phần mười» ở bảng mốc mà hàng cuối chưa tới Cổng Bằng chứng, thì báo chủ kho một dòng
      kèm giờ mới, không hỏi.

Máy đang chạy hai đợt.

31. **Máy này đang chạy một đợt sản phẩm của một kho tiêu thụ** (đo lúc soạn gói, 29/12). Khoá chấm cấp máy dùng chung và đã có
    hàng chờ theo giờ xin (NM3), nên không còn cảnh hỏi đúng lúc khoá nhả thì được. Phần chưa có răng:
    - xong lượt chấm thì nhả khoá ngay; trước khi xin gia hạn thì xem đợt kia có đơn chờ không. Đợt trước, hai lần gia hạn nối
      tiếp ở một đợt làm hàng đã ký của đợt kia chờ 2 giờ 58 phút;
    - một dãy chờ khoá chấm quá 120 phút thì giám sát báo chủ kho một dòng, không tự xin đợt kia nhường và không gỡ khoá;
    - hàng của đợt kia là sản phẩm tới tay người dùng, hàng của đợt này là sửa kit. Hai đợt tranh nhau thì đợt này nhường, và
      giám sát báo chủ kho.

Điểm dừng (giám sát dừng, báo chủ kho): một hàng vượt trần lượt gọi của hạng (T2: 3, T3: 4) · REJECT hai lượt liền · hai dãy
chồng vùng mà `cham-tep` không gỡ được · một lỗi của chính gói Điều phối chặn đợt · `tests` đỏ trên một commit gộp vào `main`
· hạn mức chạm ngưỡng bàn giao · một dãy chờ khoá chấm quá 120 phút (mục 31) · mọi việc khó đảo ngoài năm hàng (đổi cài đặt
kho trên GitHub, đẩy thẻ, xoá nhánh có commit chưa gộp, kéo bản mới về thư mục các phiên đang nạp gói, sửa
`governance/delegation.yaml`).
