## Luật riêng của kho kit (chép vào LUAT.md của đợt moc-b-2911)

Đợt `moc-b-2911` đưa bốn hàng vào `main` rồi cắt **Mốc B** cho Inventory nhận. Chủ kho quyết ngày 29/11: «Đợt tới Mốc B» —
một đợt thay cho gõ «Mở …» từng vòng; DL3 và Mốc C đi riêng. Bản phạm vi: `docs/plans/pham-vi-moc-b-2911.md`. Hàng trên lộ
trình: AN1, V2a, DL5, DP9 của `docs/plans/lo-trinh-kit.json`. V2b chưa có neo nên ở mục chờ điều kiện, không thuộc đợt.

Dãy và hàng.

1. **Hai dãy, tên D1 và D2.** Không đặt mã dãy là «G»: mã ấy trùng đích giám sát của sổ tin (issue #9, chưa vá ở bản đang
   chạy).
2. **D1 chạy theo `uu_tien`: AN1 → V2a → DL5.** Hàng sau chỉ mở khi hàng trước đã gộp và `tests` trên commit gộp xanh.
   - AN1 chạm `plugins/acceptance-gate/scripts/gate-card.js`, cùng tệp với vòng `the-cong-pham-vi-noi-that-thu-tu`. Vòng ấy
     chưa gộp (và chủ kho chưa bảo gác) thì AN1 không nhận chữ `build`, D1 bắt đầu từ V2a.
   - DL5 khai `sau: V2a` (khoá mới của DL5 vào sổ khoá bằng tên tiếng Anh ngay từ đầu).
   - **D2 chạy DP9 song song với D1.**
3. **V2a và DP9 chồng vùng ở `plugins/dispatch/scripts/`** (V2a đổi tên khoá `tu_merge`). Gói không khai `sau` tay: lịch
   biết tệp tự thêm `sau: DP9` cho V2a khi tới lượt giao mà DP9 còn dở. DP9 chậm mà V2a đã sẵn sàng thì Cổng Phạm vi của V2a
   được tách phần đổi tên `tu_merge` ra sau, khai bằng `hang vung`.
4. **Mỗi lúc một lượt chấm** trên máy này, qua khoá `s4` của đợt (`xin s4`); dãy kia chờ khoá. Lượt chờ dài chạy qua
   `giu-nhip.mjs`. Không tự tạo hay gỡ khoá của phiên khác.
5. **CỘNG phê ở Cổng Phạm vi của chính hàng** (ADR 0018): V2a, DL5. Ở DP9, mục 6 (lối gộp ngoài hàng) và mục 16 (rút đơn)
   mà Cổng Phạm vi xếp là CỘNG thì chủ kho phê ở đó, không phê thì cắt sang hạt giống. Thẻ khởi tạo không thay được lời phê
   ấy.
6. **V2a không lật nghĩa của khoá vắng.** «Bật sẵn» là máy ghi khoá vào cấu hình kho; khoá vắng vẫn là hành vi cũ. Tên cũ vẫn
   đọc được kèm cờ vàng (đường đọc-cũ).
7. **DL5 đổi cấu trúc `docs/research/known-limits-ledger.tsv`** — tệp nằm trong `bao_ve` (chỉ thêm dòng). Đây là ngoại lệ có
   tên: khai ở Cổng Phạm vi của DL5, giữ mọi hàng cũ từng byte trừ khi hợp đồng nói khác.
8. **DP9 vượt mười hai tiêu chí ở Cổng Phạm vi thì tách hai hàng trong D2** (tin và chẩn đoán · mở đợt và gộp), không ép vào
   một hợp đồng.

Bản kit và bản đang chạy.

9. **Không đổi số phiên bản** trong đợt (`plugin.json`, `marketplace.json`, đầu mục CHANGELOG). Số đặt ở vòng Mốc B.
10. **Không ghim lại hồ sơ cũ giữa đợt.** Ghim lại chạy một chiến dịch ở vòng Mốc B. Hàng bị chặn thật vì một hồ sơ cũ thì
    ghi sổ và ghim riêng hồ sơ ấy.
11. **Không nâng plugin `acceptance-gate`/`feature-loop`/`dispatch` giữa một lượt S4.** Đợt chạy trên gói nạp từ thẻ
    `v3.3.0`; lõi điều phối chép vào thư mục đợt lúc `chay`, nên DP9 và V2a gộp vào `main` giữa đợt không đổi bản đang chạy.
12. **Đợt chạy trên chính gói đang chờ vá** (#4, #9, #53). Mỗi lần giám sát lách tay một lỗi của gói, ghi một dòng vào
    `BAO-CAO.md` của đợt: lỗi nào, lách thế nào, tốn bao lâu. Đó là số đo của hàng DP9.
13. **Ô Cổng Đáng lên `main` trước khi mở chip** (issue #4 mục 1, còn trên bản đang chạy): ô mở và quyết ở thẻ khởi tạo nằm
    ở checkout chính, không commit; giám sát đưa các ô đã quyết lên `main` bằng một PR riêng (commit gộp) rồi mới mở chip.

Phạm vi và tệp.

14. **Chạm ngoài vùng đã khai** thì khai thêm bằng `hang vung <slug> --vung <glob>` ở Cổng Phạm vi, trước khi sửa. Dãy khác
    cần chạm vùng của mình thì gửi `cham-tep`.
15. **Tệp dùng chung** (`_acceptance/config.yaml`, `CONTEXT.md`, `docs/plans/lo-trinh-*.json`,
    `docs/research/known-limits-ledger.tsv`, `plugins/acceptance-gate/lib/p-tiers.json`, `.claude-plugin/marketplace.json`)
    chỉ thêm dòng; không sửa hay xoá dòng của người khác. Xung đột thì giữ cả hai bên. Muốn sửa dòng có sẵn thì gửi yêu cầu
    `cham-tep`. `PRODUCT-MAP.md` và `LO-TRINH.html` không sửa tay; vẽ lại bằng máy sau khi gộp `origin/main`.
16. **Cân trên mọi kho** (luật 26/09): mỗi hàng trả lời «kho không có sự cố này được gì, mất gì» trong hợp đồng.
17. **Phát hiện mới ngoài bốn hàng** vào hạt giống ở `docs/plans/`, không thành hàng của đợt.

Kho kit.

18. **Kho kit công khai.** Không đưa dữ liệu của kho tiêu thụ (tên khách, số liệu, đường máy, tên tệp hay thành phần sản
    phẩm, nội dung hồ sơ sản phẩm) vào commit. `onehub-quy-hang` là kho riêng tư: chỉ ghi tên hồ sơ làm neo, không chép nội
    dung.
19. **Gộp bằng commit gộp, không squash** (squash giết chữ ký Cổng 2). Không bao giờ dùng `gh pr merge --auto`. Chỉ dùng
    `gh pr merge <n> --merge --match-head-commit <sha>` (hay lệnh `gop` của đợt), và chỉ khi Nhật ký ghi chủ kho cho tự gộp.
    Không có dòng ấy thì bấm gộp là việc của chủ kho. Kho kit chưa có `governance/delegation.yaml`.

Giao tiếp.

20. **Thợ đứng chờ người thì tự ghi yêu cầu `can-nguoi`**, kể cả khi chờ hộp quyền trong lượt chấm (giới hạn «mù» đã khai ở
    README của gói `dispatch`). Không chỉ hỏi bằng chữ trong hội thoại.
21. **Một cửa.** Chủ kho nói với phiên giám sát của đợt. Cổng Phạm vi, Gate 1.5 (chỉ V2a) và Cổng Bằng chứng ký ở phiên thợ
    của hàng; chữ quyết do chủ kho tự gõ, máy không điền sẵn. Giám sát không chuyển lời duyệt cổng.
22. **Trả lời chủ kho bằng tiếng Việt, tiếng sản phẩm.** Mỗi tin chỉ một quyết định, trả lời được trong một chạm.
23. **Tin giữa các phiên** mở đầu bằng `[<nguồn> → <đích>] <loại>`, với loại là `yeu-cau` · `tra-loi` · `bao` · `hoi`.

Điểm dừng (giám sát dừng, báo chủ kho): một hàng vượt trần lượt gọi của hạng (T2: 3, T3: 4) · REJECT hai lượt liền · hai
dãy chồng vùng mà `cham-tep` không gỡ được · một lỗi của chính gói điều phối chặn đợt · `tests` đỏ trên một commit gộp vào
`main` · hạn mức chạm ngưỡng bàn giao · mọi việc khó đảo ngoài bốn hàng (đổi cài đặt kho trên GitHub, đẩy thẻ, xoá nhánh có
commit chưa gộp).
