# Bản phạm vi — kit trên nhiều máy, gộp chung một nhánh chính (đợt phạm vi `nhieu-may-gop-chung-1012`)

**Trạng thái: chủ kho đồng ý thứ tự năm bước và nhận câu 6 về khâu cắt lượt, cùng ngày 10/12 (mục 6).** Đồng ý ở đây là
đồng ý phạm vi và thứ tự, chưa phải Cổng Đáng của hàng nào; phần CỘNG vào luật cắt (`NM6`) vẫn phải được phê đích danh
ở Cổng Phạm vi của vòng dựng nó. **Bổ sung cùng ngày, sau khi bản này đã gộp:** chủ kho bảo đối chiếu issue 114 của kho
kit; mục 2c và ba hàng `NM7`–`NM9` là phần thêm ấy, chủ kho nhận ở câu 7 cùng ngày. Nhận vẫn là nhận phạm vi và thứ
tự: hai CỘNG nhỏ `NM7`, `NM8` còn phải được phê đích danh ở Cổng Phạm vi của vòng dựng chúng. **Bước 1 đã mở ở
Inventory ngày 10/12;** năm điều nó thấy về kit nằm ở mục 2d, chủ kho bảo ghi vào cùng ngày. **Điều thứ sáu, từ giám sát Mac Studio, thêm
11/12** cũng ở mục 2d: nó làm chỗ sửa chữ thứ tư của `NM9` dài thêm một bước, không thêm hàng. Chủ kho gọi tên ba nhu cầu ngày 10/12/2026: kit chạy
trên nhiều máy · trao đổi giữa các máy theo hai mô hình đang dùng thật («máy độc lập»: hai máy, hai tài khoản, mỗi máy
một đợt; «máy mở rộng»: một máy chính, một máy chỉ chạy lượt nặng qua SSH) · máy giữ thứ tự gộp vào nhánh chính.

Bản này chỉ đo và soạn; chưa dòng mã nào của gói được sửa. Hàng của bước 2 vào lộ trình ngày 11/12 và năm ô Cổng Đáng
của chúng mở cùng ngày, chủ kho quyết `build` (đoạn «Cắt lượt 11/12» dưới khối mã).
Mọi hàng còn lại chỉ mở sau khi chủ kho duyệt ở Cổng Đáng; hàng nào là CỘNG ghi rõ (ADR 0018).

Đo ngày 10/12 trên `main` của kho kit ở `b80a7fe3c` (gói 3.7.0) và `origin/main` của Inventory ở `f95ee7c0`. Mọi lệnh
đo chỉ đọc.

<!-- <<<PHAM-VI-MA -->
```
dot: nhieu-may-gop-chung-1012
dang: chuoi
nguon: chủ kho gọi tên ba nhu cầu 10/12 · hạt giống docs/plans/2026-10-13-hat-giong-kenh-lien-may-dieu-phoi.md · docs/plans/2026-12-08-hat-giong-ghim-ngay-truoc-gop.md · docs/plans/2026-12-08-hat-giong-may-cham-phu.md · docs/plans/2026-12-09-hat-giong-may-cham-phu-khi-hong-va-khi-ap-ket-qua.md · docs/plans/2026-12-09-hat-giong-khe-kit-tu-dot-va-dieu-phoi-0712.md (mục A) · mục chân trời H10, H14 của docs/plans/lo-trinh-kit.json

- `PT1` — hàng chờ một hàng của máy kia không vào đợt được từ đầu: bộ phát lịch không tra được hàng ngoài đợt, nên giám sát thêm tay từng hàng khi hàng đứng trên đã gộp
- `HG1` — thứ tự gộp giữa hai máy không có máy giữ: hai phiên giám sát thương lượng từng lần bằng phiếu hỏi
- `HG2` — khoá gộp chỉ độc quyền trong một đợt: máy kia gộp giữa lượt ghim của hàng đứng đầu thì bằng chứng lại cũ
- `KC1` — khoá chấm cấp máy không có hàng chờ: đợt vừa nhả lấy lại ngay trong cùng nhịp, đợt kia chờ không trần
- `BK1` — lượt nặng không tự biết bản gói đang chạy lệch thẻ kho ghim; máy phụ cài gói bằng tay ở phạm vi người dùng
- `MP7` — lượt ghim trên máy phụ có thể so với một nhánh chính cũ (mục Ngoài-7), chưa tái hiện
- `CL1` — chia hàng cho hai máy bằng danh sách tay: không phép nào so vùng và phụ thuộc giữa hai đợt của cùng một kho lúc mở đợt
- `CL2` — vùng thật khai ở Cổng Phạm vi chỉ sống trong sổ của một đợt: máy kia không thấy, và chồng vùng lúc ấy chỉ được báo
- `CL3` — sáu luật cắt không có luật nào về thứ nhiều hàng cùng cắm vào: hàng chồng vùng được cắt song song, và phần nền chung không phải giao chỗ cắm
- `GD1` — lệnh gộp coi mọi ô chưa xanh là «chờ CI»: một ô không bắt buộc đã đỏ sẵn trên nhánh chính chặn mọi PR, và mỗi lần gộp quay về một lượt gọi người
- `GN1` — PR đã ký mà chỉ người được bấm gộp (chạm tệp CI, thư mục quyền, luật sản phẩm) không sinh mục chờ người nào: nó tới chủ kho chỉ khi chủ kho tự hỏi
- `KL1` — khuôn luật đợt nói «hai lệnh» trong khi gói có ba lối gộp, cấm giám sát gộp ở kho chưa có bản uỷ quyền, và trỏ mã thoát 4 tới một mục trống
- `PD1` — ở kho chưa có bản uỷ quyền, hàng đã ký chỉ gộp được từ phiên của dãy: phiên ấy chết thì hàng đứng
- `PK1` — hồ sơ có phép đo phủ cả kho bị mọi lần gộp làm cũ, và không gì xếp chỗ cho nó trong thứ tự gộp
- `GD2` — lối gộp nhanh coi mọi luồng CI đỏ ở đỉnh nhánh chính là «nhánh chính đỏ», kể cả luồng không đọc mã: khoá «không trùng tệp thì gộp ngay» bật lên cũng không đi lối nhanh
- `NL1` — thêm khoá mới vào cấu hình sống của một đợt chạy lõi cũ làm bộ phát lịch dừng, và phiên dãy mở trên gói cũ bị chặn lệnh chấm, lệnh ghim lại; không tài liệu nào dặn «nâng lõi, mở lại phiên dãy và lịch, rồi mới thêm khoá»
- `GS1` — gói đợt trong kho và bản sống của đợt lệch nhau mà không lệnh nào so
- `MP8` — đường dẫn kho trên máy phụ phải khai đầy đủ, nên tên tài khoản của máy ấy đi vào kho sản phẩm
- `MP9` — lượt tay trên máy phụ theo luật đợt và lượt bộ phát lịch giao cho máy phụ không thấy nhau
```
<!-- PHAM-VI-MA>>> -->

**Cắt lượt 11/12 — chủ kho bảo «mở bước 2».** Năm hàng của bước 2 đã vào lộ trình kit: `NM1`, `NM3`, `NM7`, `NM8`,
`NM9`. Mười một mục còn lại vào phần chờ điều kiện, mỗi mục kèm ngưỡng mở lại: `NM2`, `NM6` (bước 3), `NM4` (bước 5,
thành tiêu chí của hàng `KM1`), và `NM-C1`–`NM-C8` cho tám mã gác ở mục 4. `NM0` là việc của Inventory nên không có
hàng ở kit. Lúc cắt chưa ô Cổng Đáng nào được tạo và chưa hàng nào gắn mốc.

Răng phủ `cat-luot.mjs` in bảng phủ đủ 19 / 19 mã và thoát 1 vì cờ `[nguon-khong-phai-trang]`: nguồn của bản này bằng
chữ, như hai bản tiền lệ (`pham-vi-va-dieu-phoi-0712.md`, `pham-vi-moc-c-0212.md`) cũng đỏ đúng cờ ấy. Bốn hàng dưới
mục tiêu cỡ 8–10 (`NM1` 6, `NM3` 7, `NM8` 7, `NM9` 4) và răng gợi ý gộp `NM9` vào một trong ba hàng kia. Giữ năm hàng
riêng: mỗi hàng là một kết quả có neo riêng, và `NM9` chỉ sửa chữ nên không nên chờ theo một hàng đổi hành vi.

Cùng ngày chủ kho gõ «build cả năm» ở thẻ Cổng Đáng: năm ô `_acceptance/` của năm hàng ấy đã mở với quyết định
`build`, và năm hàng thuộc «Mốc F» của lộ trình (ngày của mốc do máy đề xuất lúc mở ô).

Cũng ngày ấy, sau khi điều thứ sáu vào mục 2d, câu giao và điều kiện bắt của hàng `NM9` ở lộ trình được sửa cho khớp
đoạn dặn ba bước, và phần chữ máy đã chép từ hàng vào ô của `NM9` sửa theo (chủ kho: «Sửa ô, gộp khi xanh»). Chữ
quyết của chủ kho trong ô không đổi. Số tiêu chí dự kiến giữ 4.

## 1. Một gốc cho cả ba nhu cầu

Bên trong một đợt, kit đã giữ tài nguyên dùng chung bằng máy: khoá chấm, khoá gộp, thứ tự gộp giám sát xếp, yêu cầu có
mã và hạn. Ra khỏi biên một đợt thì ba tài nguyên còn giữ bằng lời:

| Tài nguyên vượt biên đợt | Trong một đợt | Giữa hai đợt hay hai máy hôm nay |
|---|---|---|
| Nhánh chính (thứ tự gộp) | khoá `merge` độc quyền, thứ tự máy xếp, lệnh gộp bốn lối | luật 21, 22 của gói đợt Inventory và phiếu hỏi giữa hai giám sát |
| Sức máy nặng (lượt chấm, ghim lại) | khoá `s4` của đợt, hàng chờ theo mốc và giờ xin | khoá cấp máy lấy bằng `mkdir`, ai tới trước thì được, không hàng chờ |
| Kênh tin | yêu cầu có mã, hạn, việc chờ hiện trên bảng | issue GitHub theo khuôn riêng của Inventory («Bảng máy» + phiếu hỏi) |

## 2. Sự thật đã kiểm 10/12

**Hàng chờ gộp của GitHub không dùng được cho ba kho của chủ kho.** Nguồn: tệp nguồn của tài liệu GitHub
(`github/docs`, nhánh `main`, `data/reusables/gated-features/merge-queue.md`, đọc 10/12): hàng chờ gộp có ở kho công
khai thuộc một tổ chức, hoặc kho riêng tư của tổ chức dùng Enterprise Cloud. Ba kho `onehub-inventory`, `crm-onehub`,
`delivery-loop` đều công khai và thuộc tài khoản cá nhân (`gh api repos/<kho>`: `owner.type: User`). Chưa kiểm bằng
cách thử bật: thử bật là sửa cài đặt GitHub, vùng cấm cứng của máy.

Hai điều khiến hàng chờ gộp của GitHub không hợp kể cả khi dùng được:
- CI của Inventory không nghe sự kiện hàng gộp (0 trong 6 tệp workflow có `merge_group`); bật mà không sửa CI thì mọi
  lần gộp hỏng.
- Nó giữ «hai PR xanh riêng lẻ không cùng làm đỏ nhánh chính», không giữ chi phí lớn nhất đã đo của kit: bằng chứng cũ
  khi nhánh chính dời, phải ghim lại. Nhánh gộp thử của GitHub là một commit mới, lưới bằng chứng sẽ coi là cũ.

**Công cụ có sẵn của Claude Code không xếp thứ tự gộp.** Nguồn: bài công bố Claude Ship 23/11/2026
(`claude.com/blog/introducing-claude-ship`) và ba trang tài liệu `code.claude.com/docs/en/` (`claude-ship`,
`pr-steward`, `approvals`), đọc 10/12; phiên điều phối gửi kết quả tra trước, phiên này mở lại bốn trang ấy.
- Claude Ship (soát mã, tác tử theo PR, duyệt theo chính sách) chỉ có cho tổ chức Claude gói Team hoặc Enterprise. Nó
  trả lời «PR này sẵn sàng chưa» cho TỪNG PR; không trang nào mô tả một hàng gộp riêng hay thứ tự giữa các PR.
- Tác tử theo PR không tự gộp. Phần duyệt theo chính sách không đọc được kết quả CI, nên ô `gate` của kit vẫn phải là
  ô bắt buộc riêng.
- Lệnh theo PR dùng được ở tài khoản cá nhân chỉ chạy khi người gõ: mỗi PR một lượt gọi người, ngược mục tiêu của đợt.
- Chưa kiểm: kho GitHub thuộc tài khoản cá nhân có nối được với một tổ chức Claude hay không (các trang đã đọc không
  nói); trang về luật GitHub và hàng chờ gộp của phần duyệt (`approvals-github-rules`) chưa đọc.

Hệ quả cho câu 1: chuyển kho sang một tổ chức GitHub mở được hàng chờ gộp của GitHub, mua gói Team mở được Claude
Ship, nhưng không thứ nào trong hai giữ thứ tự gộp giữa hai máy kèm lượt ghim lại bằng chứng. Chọn «kit giữ» ở câu 1
nghĩa là KHÔNG chuyển kho và không mua gói vì việc này; cả hai vẫn là quyết định riêng của chủ kho.

**Ruleset của `main` ở Inventory** (`gh api repos/phanlemanh/onehub-inventory/rulesets/<id>`, hai bộ đang bật): cấm xoá
và cấm đẩy đè · bắt đi qua PR, 0 người duyệt · ô kiểm bắt buộc gồm `check`, `gate`, `autonomy`, `secret-scan`,
`conventional-title`, `conventional-commits` · «nhánh phải mới nhất» **tắt** ở cả hai bộ · không ai được miễn · không
có luật hàng chờ gộp (`mergeQueue: null`). Kho cho gộp bằng commit gộp; gộp tự động đang được phép ở mức kho (luật 8
của đợt cấm dùng).

**Trạng thái bốn khoá của gói đã giao, tại Inventory** (ba tệp `docs/plan/dot-*/dieu-phoi.config.json` và
`_acceptance/config.yaml` trên `origin/main`; kho ghim `v3.7.0` ở cả `.claude/settings.json` lẫn `KIT_TAG` của CI):

| Khoá | Trạng thái |
|---|---|
| Ghim lại theo phần đổi (`risk_tiers.stale_scope: paths`) | **đã bật** từ 28/11 |
| Gộp không chạy lại CI khi PR không trùng tệp với phần nhánh chính vừa tiến (`gop_khong_chay_lai_ci`) | chưa khai ở đợt nào: nhánh chính dời một commit là mọi PR đang chờ phải gộp nhánh chính vào rồi chờ CI lại |
| Chỉ ghim lại khi đứng đầu hàng gộp (`ghim_lai_chi_dau_hang_gop`) | chưa khai ở đợt nào |
| Máy chấm phụ (`may_phu`) | chưa khai ở đợt nào; Mac mini đang dùng bằng tay (quyết định 0073) |

Khoá thứ hai bị sót ở bản đầu của tệp này. Chưa đo bao nhiêu lượt chờ thuộc loại ấy; lệnh gộp ghi lối đi của từng lần
gộp, đợt đầu sau khi bật sẽ cho số.

**Kênh hai máy của Inventory, 06–09/12** (`gh issue list`, nhãn `hoi:*`; phân loại theo tiêu đề, chưa đọc thân):

| Loại phiếu hỏi | Số phiếu | Ghi chú |
|---|---:|---|
| Thứ tự gộp giữa hai PR của hai máy | 6 | PR #208 (`lich-su-muc-thue-phi`) có mặt ở 5 phiếu; phiếu #243 dài 100 bình luận và còn mở |
| Chạm tệp trong vùng của máy kia, thêm dòng tệp trục | 6 | đóng trong 5–30 phút |
| Giữ số migration kế tiếp | 4 | một phiếu còn mở |
| Thử kênh, báo sẵn sàng | 2 | |
| **Cộng** | **18** | 16 đã đóng; hai issue «Bảng máy» có 0 bình luận (sửa thân tại chỗ) |

**Việc giám sát làm tay ở đợt MacBook, 07–10/12** (`su-kien.jsonl` của đợt, dòng `doi-ke-hoach`): 14 lần thêm hàng,
26 lần mở rộng vùng tệp, 5 lần ghi phụ thuộc «sau». Chưa tách bao nhiêu trong 14 lần thêm thuộc bảng bảy hàng của
luật 22.

**Nhánh chính của Inventory từ khi chạy hai máy** (`gh run list --branch main`, từ 06/12): 18 lượt CI chạy xong đều đỏ
(13 lượt chỉ đỏ ô `e2e`, ô này không nằm trong các ô bắt buộc; 2 lượt ngày 08/12 đỏ cả ô bắt buộc `check`), 23 lượt bị huỷ vì lần gộp kế tới, 2 lượt xanh đều
trước giờ mở kênh hai máy. Bốn cặp PR gộp cách nhau dưới 10 phút. **Chưa chẩn đoán nguyên nhân đỏ**; số này không
chứng minh hai máy gộp đè nhau, nó cho thấy lưới «lỗi lọt thì CI trên nhánh chính bắt» đang không có ai đọc.

**Thời gian mở PR → gộp ở Inventory** (`gh pr list --state merged`): 22/11–05/12 trung vị 3,6 giờ, p75 8,8 giờ (78
PR); từ 06/12 trung vị 4,5 giờ, p75 24,2 giờ (44 PR). Chưa tách nguyên nhân; cửa sổ khác với số 3,0 → 5,9 giờ của
phiên trước.

**Khâu cắt lượt và khai vùng ở Inventory** (chủ kho hỏi 10/12: gốc của việc đụng nhau nằm ở khâu cắt, có nguyên tắc nào
giải từ đó). Đo trên `docs/plan/lo-trinh.json`, danh sách hàng của hai đợt, sổ đợt MacBook và tệp của 64 PR từ 06/12
(44 đã gộp, 20 đang mở; `gh pr list --json files`, PR từ 100 tệp lấy đủ bằng `gh api`). Thư mục hồ sơ `_acceptance/`
không tính là tệp chung.

| Điều đo | Số |
|---|---|
| Hàng lộ trình có ghi vùng mã dự kiến | 113 / 113 |
| Cặp hàng của hai máy (11 hàng MacBook × 15 hàng Mac Studio) chồng vùng ngay trên lộ trình | 30 / 165 |
| Hàng của máy này khai «đứng trên» hàng của máy kia | 6 (13a, 16, 19a, 1x của MacBook; 18a, 18b của Mac Studio) |
| PR mang hồ sơ của một hàng | 35; cặp mở cùng lúc: 151; cặp chạm chung ít nhất một tệp: 60 (40 %) |
| Trong 60 cặp ấy, cặp chỉ chạm chung ở tệp mà mọi hàng đều phải sửa | 20 |
| Lượt chạm chung, chia theo loại tệp (430 lượt) | thước liệt kê mọi màn, mọi vai: 128 · tệp máy sinh ra rồi commit: 127 · sổ đăng ký một dòng mỗi mục: 85 · mã của tính năng: 90 |
| Mã của tính năng bị chạm chung nhiều nhất | ba tệp của màn lưới kho (`inventory/page.tsx` 11 cặp, `inventory-grid.tsx` 10, `data-region.tsx` 9) |
| Vùng ghi lúc cắt đoán trúng bao nhiêu cặp chạm chung ở mã của tính năng (21 PR khớp một hàng lộ trình, 69 cặp mở cùng lúc) | 16 / 34 |
| Cặp PR của hai máy mở cùng lúc | 16; chạm chung thật: 13; vùng lúc cắt đoán trúng: 0 |
| Lần hàng khai thêm vùng thật ở Cổng Phạm vi (đợt MacBook) | 27 |
| Lần máy thấy chồng vùng ở Cổng Phạm vi | 17, cả 17 «chỉ báo, hai hàng vẫn chạy» |

Ba điều rút ra:
- Vùng ghi lúc cắt là dự đoán thô: sót hơn nửa số cặp chạm chung ở mã, và sót cả 13 cặp của hai máy. Vùng sát thật hơn có ở
  Cổng Phạm vi, khi thiết kế đã xong và mã chưa viết; mục 2b đo lại: ở đó nó vẫn chỉ phủ 33–69 % tệp thật.
- Ở Cổng Phạm vi máy đã thấy chồng vùng nhưng chỉ báo, và chỉ thấy các hàng trong cùng một đợt. Máy kia không đọc được
  vùng ấy, nên chuyện «ai gộp trước» dồn về sau chữ ký, đúng lúc mỗi lần đổi thứ tự là một lượt ghim lại.
- Bốn phần năm số lượt chạm chung (340 / 430) nằm ở ba loại tệp mà cách cắt nào cũng không tránh được: mọi hàng thêm một
  màn hay một thao tác đều phải sửa chúng.

**Khung trước, tính năng sau: ý của chủ kho 10/12, đo trên một tháng của Inventory.** Chủ kho nêu kinh nghiệm: ứng
dụng mới nên chốt từ phần ít đổi (khung ứng dụng, đầu trang, điều hướng, cấu trúc thông tin) xuống chi tiết; chỉ cắt
theo tính năng thì đổi một thành phần là va chạm hàng loạt. Đo trên 210 lần gộp vào nhánh chính từ 10/11 tới 10/12
(`git diff --name-status` từng lần gộp, chỉ đọc). «Bộ thử đã có phải sửa» là tệp `tests/e2e*/**.spec.ts` có trước lần
gộp và bị lần gộp ấy sửa: thước của màn khác gãy theo.

| Điều đo | Số |
|---|---|
| Hàng khung (khung ứng dụng, lưới, điều hướng, hệ thiết kế, cấu trúc thông tin) đã gộp | 20 |
| 8 hàng khung giao trong sáu ngày đầu (tới 16/11; mỗi hàng gặp 1–30 bộ thử đã có) | sửa 5 bộ thử đã có, trung vị 0 mỗi hàng; trung vị 9,5 tệp phải sửa |
| 12 hàng khung giao từ 26/11 (mỗi hàng gặp 40–92 bộ thử đã có) | sửa 79 bộ thử đã có, trung vị 6 mỗi hàng; trung vị 27,5 tệp phải sửa |
| Hàng khung muộn nặng nhất | `chuan-hoa-he-design-2` sửa 19 / 65 bộ thử · `mot-cho-cai-dat` 13 / 80 · `cot-thu-hai-chi-noi-chon` 11 / 92 · `app-shell-khuon-dau-trang` 10 / 40 |
| Khung ứng dụng được làm lại | 4 hàng: 11/11, 12/11, 26/11, 08/12 — dù Inventory ĐÃ cắt khung trước |
| Tệp khung bị sửa nhiều nhất | `nav.ts` ở 18 lần gộp · `layout.tsx` 12 · `app-shell.tsx` 10 |
| Hàng tính năng (36) phải sửa tệp khung | 14; phải sửa thành phần dùng chung: 21 |
| Hàng tính năng sửa bộ thử đã có | 95 lượt trên 36 hàng, trung vị 2 mỗi hàng — tổng còn nhiều hơn 84 lượt của 20 hàng khung |
| Cửa sổ hai máy 06–10/12: PR chạm chung với PR mở cùng lúc | 5 PR đổi khung: 56 % số cặp, trung vị 26 tệp chung · 9 PR tính năng từ 50 tệp: 68 %, trung vị 67 tệp chung |
| Hai đợt đã cắt mà chưa chạy: cặp hàng chồng vùng không có thứ tự nào giữa chúng | `nap-tep-1`: 8 / 21 cặp · `zalo-1`: 1 / 28 cặp |

Số đo ủng hộ một nửa ý và sửa một nửa:
- **Ủng hộ:** giá của một lần đổi khung lớn theo số màn đã có. Khung giao sớm hầu như không làm gãy thước nào; khung
  giao muộn gãy trung vị 6 bộ thử và kéo gấp ba số tệp phải sửa.
- **Sửa:** Inventory đã cắt khung trước (8 hàng trong sáu ngày đầu) mà vẫn làm lại khung ứng dụng ba lần nữa, vì hình
  dạng đúng của khung chỉ lộ ra khi đã có màn thật. Thứ tự cắt không đủ; thiếu một định nghĩa đo được của «đã chốt».
- **Sửa:** va chạm hàng loạt không chỉ đến từ hàng khung. Hàng tính năng đụng nhau nhiều hơn, qua những thứ nhiều
  hàng cùng phải sửa mà không có chỗ cắm: 14 / 36 hàng tính năng phải sửa tệp khung, và tỉ lệ ấy không giảm theo
  thời gian (7 / 18 hàng đầu, 7 / 18 hàng sau).

Biến thật vì thế không phải «khung hay tính năng» mà là **số hàng cùng cắm vào một thứ**.

## 2b. Bốn nguyên tắc gốc, thử lại trên ca thật

Chủ kho yêu cầu 10/12: rút nguyên tắc gốc, thử lại trên các ca đã xảy ra, rồi mới đề xuất cách cắt. Mẫu: 98 PR mang hồ
sơ của một hàng trong 210 lần gộp của Inventory, 10/11–10/12; giờ mở và giờ gộp lấy từ GitHub. Hai PR «chạm chung» khi
cùng mở một lúc và cùng đụng một tệp ngoài thư mục hồ sơ.

| # | Nguyên tắc | Phép thử có thể bác nó | Kết quả |
|---|---|---|---|
| G1 | Va chạm = hai việc mở cùng lúc × cùng ghi một chỗ; chỗ ghi chung dồn vào rất ít thứ | Nếu chỗ ghi chung rải đều thì không có vài tệp nào gánh phần lớn | **Đứng.** 172 / 208 cặp mở cùng lúc chạm chung. 50 tệp (3,6 % số tệp) gánh 86 % số lượt chạm; 10 tệp gánh 45 % |
| G2 | ĐỔI một thứ thì trả theo số thứ đã cắm vào nó; THÊM vào nó thì không | Nếu sai, số bộ thử phải sửa không đi theo số bộ thử đã có | **Đứng, và chỉ cho ĐỔI.** Hàng khung: tương quan hạng 0,69 (20 hàng). Hàng tính năng: −0,02 (36 hàng), trả đều khoảng 2 bộ thử dù sớm hay muộn |
| G3 | Chỗ một hàng sẽ ghi không biết đủ trước khi viết mã | Nếu sai, vùng khai trước phủ gần hết tệp thật | **Đứng.** Vùng ghi lúc cắt phủ 7–26 % tệp thật của hàng; lần khai đầu ở Cổng Phạm vi 33–69 %; cộng mọi lần khai thêm 48–88 % (năm hàng đợt MacBook) |
| G4 | Thứ tự mua an toàn bằng thời gian chờ, và đắt | Nếu sai, xếp nối tiếp các hàng chạm chung không kéo dài thời gian mở → gộp | **Đứng.** Bảng mô phỏng dưới |

**Một thí nghiệm đã tự xảy ra cho G1.** Ngày 21/11 Inventory cho các tệp máy sinh và tệp nhật ký một chủ (PR #100; trước
đó `LO-TRINH.html`, `PRODUCT-MAP.md`, `wiki/log.md` bị 46–47 trong 47 PR của tuần đầu sửa). Không có luật thứ tự nào
được thêm:

| Cửa sổ | Cặp PR mở cùng lúc chạm chung | Lần nhánh chính dời trúng tệp của một hàng đang mở |
|---|---|---|
| 10–20/11 | 105 / 105 | 128 / 129 (99 %) |
| 21–30/11 | 17 / 18 | 45 / 64 (70 %) |
| 01–10/12, hai máy từ 06/12 | 50 / 79 (63 %) | 58 / 193 (30 %) |

Hai trong ba tệp đứng đầu là tệp do chính kit sinh (trang lộ trình, bản đồ sản phẩm) mà kho commit trong mỗi PR.

**Mô phỏng các cách cắt trên lịch sử thật.** Mỗi hàng giữ nguyên giờ sẵn sàng và thời lượng thật; cách cắt chỉ đổi giờ
bắt đầu (hàng phải chờ hàng mà luật bắt nó đứng sau). Thật: trung vị mở → gộp 6,8 giờ, p75 16,4 giờ, cả chuỗi 29,2 ngày.

| Cách cắt | Trung vị mở → gộp | p75 | Cả chuỗi | Cặp còn chạm chung |
|---|---:|---:|---:|---:|
| Như thật, không thứ tự | 6,8 giờ | 16,4 giờ | 29,2 ngày | 172 |
| Mọi cặp chạm chung đều xếp nối tiếp | 160 giờ | 248 giờ | 45,7 ngày | 0 |
| Chỉ xếp nối tiếp theo vùng ghi lúc cắt | 21,7 giờ | 69,4 giờ | 36,9 ngày | 99 |
| 50 tệp đứng đầu có chỗ cắm, không thứ tự | 6,8 giờ | 16,4 giờ | 29,2 ngày | 62 |
| 50 tệp đứng đầu có chỗ cắm, phần còn lại xếp nối tiếp | 18,7 giờ | 86,1 giờ | 36,3 ngày | 0 |

Cho 50 tệp ấy chỗ cắm còn bớt số lần nhánh chính dời trúng tệp của một hàng đang mở từ 231 xuống 73, không thêm phút
chờ nào.

**Ca PR #208** (ghim lại năm lần trong 18 giờ): trong 37 giờ nó mở, 11 PR khác gộp, 5 PR trúng tệp của nó. Có chỗ cắm
cho 50 tệp thì còn 2 PR trúng. Khoá «chỉ ghim khi đứng đầu hàng gộp» đưa năm lượt về một, bất kể mấy PR trúng.

**Điều các phép thử lật lại ở chính bản này:**
- «Hai hàng chồng vùng phải có thứ tự» (vế 1 của `NM6` bản trước) **sai ở dạng tổng quát**: nó kéo thời gian mở → gộp
  lên ba lần mà vẫn sót 99 cặp. Thứ tự chỉ đáng mua ở chỗ va chạm đắt, tức hàng ĐỔI một thứ nhiều hàng đã cắm vào (G2).
- «Chốt thứ tự ở Cổng Phạm vi là đủ tin» (nửa đầu `NM2` bản trước) **quá lời**: ở đó vùng khai mới phủ 33–69 % tệp thật.
- «Soi chéo vùng lúc mở đợt» (`NM5` bản trước) **yếu**: vùng lúc cắt phủ 7–26 % tệp thật. Chuyển xuống mục 4.

**Điều chưa chứng được, nói thẳng:** tỉ lệ chạm chung giảm (100 % → 63 %) trong khi trung vị mở → gộp TĂNG (3,1 → 18,4
giờ qua ba cửa sổ). Chạm chung ít đi chưa kéo thời gian gộp xuống; phiên này chưa tách được vì sao. Vì thế mọi hàng
dưới đây đứng sau số đo của `NM0`.

## 2c. Đối chiếu issue 114 của kho kit (bổ sung 10/12)

Issue 114 (chủ kho mở 10/12, 04:07 UTC) ghi sáu khe từ đợt studio của Inventory ngày 09–10/12, lúc đợt còn chạy gói
3.6.0. Bản đầu của tệp này không đọc issue ấy. Bảng dưới đặt từng khe vào chỗ của nó. Cột «Đã kiểm lại» là điều phiên
này đọc lại ngày 10/12 trên mã gói 3.7.0 và trên GitHub của Inventory, chỉ đọc; số nào lấy nguyên từ issue thì ghi rõ.

| Khe | Issue nói | Đã kiểm lại | Về đâu trong bản này |
|---|---|---|---|
| 1 | Lệnh gộp chặn khi có bất kỳ ô nào đỏ, kể cả ô không bắt buộc đã đỏ sẵn trên nhánh chính | Đúng ở 3.7.0: phép kiểm «CI xanh» của lệnh gộp duyệt mọi ô (`plugins/dispatch/scripts/gop.mjs`, `ciXanh`), lối chuyến gộp dùng cùng hàm. Ba PR #249, #252, #265 mỗi PR có 17 ô xanh và 6 ô đỏ; sáu ô ấy cùng tên với sáu ô đỏ ở đỉnh nhánh chính sau #256. Hai bộ luật nhánh chính của Inventory đòi sáu ô (`check`, `gate`, `autonomy`, `secret-scan`, `conventional-title`, `conventional-commits`), không đòi ô `e2e-db` nào | Hàng mới `NM7` |
| 2 | Thứ tự gộp không có vật nào giữ; PR ngoài hàng và PR chờ người bấm không vào danh sách nào | Lệnh xếp thứ tự chỉ nhận các dãy đang xin gộp và đòi bản uỷ quyền (`thu-tu-gop.mjs`). Hai lối gộp của giám sát trả «bấm gộp là của người» khi PR chạm vùng cấm rồi dừng; không lối nào ghi mục chờ người | Thứ tự: `NM2`. PR chờ người bấm: hàng mới `NM8`. Lệnh xếp thứ tự: mục 5 |
| 3 | Chỉ phiên của dãy gộp được; phiên chết thì hàng đã ký đứng, chủ kho phải gõ lại lời gộp | Lối giám sát gộp thay dãy đã có, đòi bản uỷ quyền nhận quyền gộp và ô tự gộp của đợt bật. Đỉnh nhánh chính của Inventory không có `governance/delegation.yaml`. Vế «phiên dãy từ chối lời gộp chuyển tiếp» issue ghi là chưa kiểm; phiên này cũng chưa kiểm | Mục 5 (quyết định của chủ kho) và mục 4 (`PD1`) |
| 4 | PR có phép đo phủ cả kho bị mọi PR khác làm cũ, mỗi lần khoảng 65 phút ghim lại (số của issue) | Trường khai «phép đo phủ cả kho» có ở 3.7.0 và chỉ làn chấm đọc; lệnh gộp và bộ phát lịch không đọc | Mục 4 (`PK1`), đo ở `NM0` |
| 5 | Khuôn luật đợt cấm giám sát gộp ngoài hai lệnh, mà hai lệnh ấy chặn ở kho chưa có bản uỷ quyền; mã thoát 4 trỏ tới một mục trống | Đúng (`plugins/dispatch/scripts/mau/LUAT.md` dòng 88, 167, 173). Thêm một chỗ lệch issue chưa nêu: gói 3.7.0 có lối thứ ba, giám sát gộp PR ngoài hàng, chạy được cả khi kho chưa có bản uỷ quyền miễn ô tự gộp bật; khuôn luật không nhắc lối ấy | Hàng mới `NM9` |
| 6 | Hai giám sát giữ nhánh chính cho nhau bằng lời xin, ít nhất năm lần ngày 10/12 (số của issue) | Chưa đọc lại từng lần trên phiếu #243 | Đã là `HG1`, `HG2`: `NM2` và hàng một làn ở mục 4. Năm lần xin ấy là thước trước của `NM2` |
| Đã có ở kit | Ba khoá chưa bật; thước ký → gộp chỉ đo được 3 / 11 hàng (số của issue) | Trùng mục 2 của bản này | `NM0` |

**Hai điều issue làm đổi trong bản này.**

1. **Khe 1 đứng ngay trước bước 1.** Trong lệnh gộp, phép kiểm «CI xanh» chạy trước mọi lối gộp. Chừng nào nhánh chính
   còn một ô không bắt buộc đỏ, mọi PR nhận «chờ CI», và khoá «không trùng tệp thì gộp ngay» sắp bật ở `NM0` không bao
   giờ được thử. Nợ đỏ ấy không phải chuyện một lần: trong 212 PR đã gộp của Inventory từ 10/11, 13 PR gộp khi sáu ô bắt
   buộc đều xanh và chỉ ô không bắt buộc đỏ (2 · 1 · 6 · 4 qua bốn cửa sổ 10–20/11, 21–30/11, 01–05/12, 06–10/12), cả
   13 đều ở họ ô `e2e-db`. Khuôn luật còn dặn thợ một vòng không có lối ra: mã thoát 4 nghĩa là «gộp nhánh chính vào
   nhánh, chờ CI, chạy lại», mà ô đỏ sẵn thì chạy lại vẫn đỏ.
2. **Một phần issue là việc của kho, không phải của kit.** Gói 3.7.0 đã có lối giám sát gộp thay dãy, lối giám sát gộp
   PR ngoài hàng và lệnh xếp thứ tự; lối đầu và lệnh xếp thứ tự đòi bản uỷ quyền mà Inventory chưa có, và chủ kho chưa
   quyết có viết nó không. Nhưng cả hai lối gộp ấy đều dừng ở PR chạm vùng cấm, và nhóm ấy không nhỏ: 31 trong 210 lần
   gộp của tháng (9 · 7 · 8 · 7 qua bốn cửa sổ), 24 lần mang hồ sơ của một hàng.

## 2d. Điều bước 1 ở Inventory thấy về kit (bổ sung 10/12)

Chủ kho bảo «Mở bước 1 ở Inventory» ngày 10/12. Phiên làm bước ấy mở PR #272 ở kho Inventory và ghi lại năm điều về
gói 3.7.0, không vá. Cột «Đã kiểm lại» là điều phiên này đọc lại trên mã gói ở `main` của kho kit; số nào là của phiên
bước 1 thì ghi rõ.

| # | Bước 1 thấy | Đã kiểm lại | Về đâu trong bản này |
|---|---|---|---|
| 1 | Lối gộp nhanh coi mọi luồng CI đỏ ở đỉnh nhánh chính là «nhánh chính đỏ» rồi quay về lối cũ | Đúng (`plugins/dispatch/scripts/gop.mjs` dòng 110–119): lệnh đọc mọi lượt chạy ở đỉnh nhánh chính, không phân biệt luồng nào đọc mã; lượt bị huỷ cũng tính là đỏ. Ở Inventory luồng phát hành đỏ ở 29 / 45 đỉnh từ 06/12 và ô chỉ chạy trên nhánh chính đỏ ở 17 / 19 lượt (hai số của phiên bước 1) | `GD2`: vế hai của `NM7` |
| 2 | Thêm khoá mới vào đợt đang chạy lõi cũ làm bộ phát lịch dừng | Đúng: bộ đọc cấu hình ném «khoá lạ» với khoá nó không biết (`hinh-dang.mjs` dòng 45); bộ đọc ở thẻ 3.6.0 không biết hai trong ba khoá (`ghim_lai_chi_dau_hang_gop`, `may_phu`). Phép kiểm môi trường của gói có nói cách đổi sang lõi mới (dừng bộ phát lịch rồi chạy lại); sách hướng dẫn và khuôn luật đợt không dặn phải làm việc ấy TRƯỚC khi thêm khoá | `NL1`: chỗ sửa chữ thứ tư của `NM9`; nối `NM4` |
| 3 | Gói đợt trong kho và bản sống của đợt lệch mà không ai thấy | Phép so đang có (`moi-truong.mjs`, mục «bản gói») so bản gói đang cài với bản lõi đợt đã chép, không so cấu hình trong kho với cấu hình đợt đang chạy. Chưa thấy lệnh nào khác làm việc ấy | Mục 4 (`GS1`) |
| 4 | Đường dẫn kho trên máy phụ phải là đường đầy đủ | Đúng (`hinh-dang.mjs` dòng 111); thư mục cây làm việc thì nhận cả dạng viết tắt thư mục nhà | Mục 4 (`MP8`) |
| 5 | Hai đường dùng máy phụ chạy chồng: lượt tay theo luật 34 của đợt studio và lượt bộ phát lịch giao | Gói có một khoá riêng cho khe máy phụ và nó thuộc đợt; lượt chạy tay ngoài gói thì khoá ấy không thấy. Chưa tái hiện | Mục 5 (luật đợt của Inventory) và mục 4 (`MP9`) |
| 6 | Thêm 11/12. Nâng lõi đợt chưa đủ: phiên dãy mở từ trước vẫn chạy bộ chặn của gói cũ, gặp khoá mới trong cấu hình sống thì chặn lệnh chấm và lệnh ghim lại; lịch 30 phút của đợt cũng gọi lệnh theo đường dẫn gói cũ | Đúng phần đọc được trên mã: bộ chặn đọc cấu hình sống ở mỗi lệnh giữ tài nguyên, bằng bộ đọc của chính gói chứa nó (`plugins/dispatch/scripts/hook-chan-s4.mjs` dòng 94), và mọi lỗi đọc đều thành «chặn để an toàn» (dòng 141–145); khuôn lịch 30 phút ghi đường dẫn gói lúc tạo lịch (`plugins/dispatch/commands/open.md`, khối `LICH-30`); phép kiểm «bản gói» chỉ so gói đang cài với lõi đợt, không thấy gói mà một phiên đang mở đã nạp. Vế «phiên giữ gói cũ cho tới khi mở lại» là lời của giám sát Mac Studio, chưa kiểm trên máy | `NL1` rộng thêm: chỗ sửa chữ thứ tư của `NM9` thêm một bước |

Điều 6 không do phiên bước 1 tìm. Giám sát đợt studio nêu nó trên phiếu #243 của Inventory ngày 10/12 sau khi đọc mã
gói 3.6.0; Inventory sửa quy trình bật khoá theo nó ở PR #282 (gộp 10/12). Chủ kho bảo «Ghi vào» ngày 11/12. Chỗ sửa
ở `NM9` là lời dặn, chưa phải máy tự thấy: gói chưa có phép kiểm nào nói «phiên này đang nạp gói cũ hơn lõi của đợt».
Phép kiểm ấy cùng họ với `NM4`; bản này chưa thêm nó vào `NM4`, để cân khi hàng ấy mở.

**Ba điều bước 1 làm đổi trong bản này.**

1. **«Một PR cấu hình» chưa bật khoá nào.** Gói đợt trong kho chỉ có hiệu lực khi mở đợt; đợt đang chạy đọc bản sống
   trên máy của nó. Hai đợt của Inventory đang chạy lõi cũ hơn 3.7.0, nên giám sát của từng đợt phải nâng lõi trước rồi
   mới thêm khoá, trên máy của đợt ấy; theo điều 6, giữa hai việc ấy còn phải mở lại các phiên dãy và dựng lại lịch. Dòng «một PR cấu hình ở Inventory» ở `NM0` và mục 5 đọc theo nghĩa này.
2. **Khoá «không trùng tệp thì gộp ngay» chưa đo được ở Inventory** chừng nào luồng phát hành và ô chỉ chạy trên nhánh
   chính còn đỏ: lệnh gộp sẽ ghi lý do và đi lối cũ. Thước «số lần gộp đi lối không trùng tệp» của `NM0` vì thế sẽ đọc
   gần 0, và số 0 ấy không nói gì về giá trị của khoá. Hai khoá còn lại không vướng điều này.
3. **`GD1` có một anh em ở tầng nhánh chính.** Cả hai cùng một lớp: lệnh gộp coi «có thứ gì đó đỏ» là «không an toàn»,
   không hỏi thứ đỏ ấy có phải lưới của kho không. Sửa một chỗ mà để chỗ kia thì kho có nợ đỏ vẫn không gộp nhanh được.

## 3. Hàng đề xuất

**Thứ tự làm chủ kho đã đồng ý 10/12:** (1) việc ở Inventory, không sửa kit: `NM0` · (2) hai sửa nhỏ ở kit, chung một
đợt vá: `NM3`, `NM1` · (3) một CỘNG vừa: `NM2` · (4) hàng gộp chung một làn và các mục máy phụ: gác kèm ngưỡng ở mục 4
· (5) `NM4`. Các mục dưới giữ mã cũ, không xếp theo thứ tự làm.

**Câu 6 chủ kho nhận cùng ngày đổi ba chỗ trong thứ tự ấy:** bước 1 thêm việc của Inventory ở mục 5 (ba lớp tệp chung
có chủ, cụm màn lưới kho) chạy cùng `NM0`; bước 3 là `NM2` bản thu hẹp, chỉ mở sau số đo của `NM0`; `NM6` đứng cùng
bước 3, cũng sau số đo ấy. Bước 2, 4, 5 không đổi.

**Phần bổ sung từ issue 114, chủ kho nhận ở câu 7 ngày 10/12:** `NM7`, `NM8`, `NM9` đứng ở bước 2, cùng đợt vá với
`NM3` và `NM1`. `NM9` là sửa chữ. `NM7` và `NM8` là CỘNG nhỏ, phải được phê đích danh; `NM7` đứng sau lần Inventory thử
làm xanh ô đang đỏ.

**Sau khi bước 1 mở (mục 2d):** bước 1 thêm hai điều kiện ở Inventory, đứng trước phép đo khoá gộp nhanh: luồng phát hành
và ô chỉ chạy trên nhánh chính phải xanh. `NM7` nhận thêm vế hai (`GD2`), `NM9` nhận thêm một chỗ sửa chữ (`NL1`); cả
hai vẫn ở bước 2. Không mở câu hỏi mới: mọi chỗ xếp ở mục 2d suy từ các câu chủ kho đã nhận, và chủ kho bác được ở PR.

### NM0 — Bật ba khoá đã giao ở đợt studio của Inventory, chẩn đoán nhánh chính đỏ, đo một đợt (việc của kho, không sửa kit)

Gốc: onehub-inventory/_acceptance/lich-su-muc-thue-phi — hàng ghim lại năm lần, 251 phút, trong 18 giờ chờ gộp
(`docs/plans/2026-12-08-hat-giong-ghim-ngay-truoc-gop.md` mục 1).

| | |
|---|---|
| Làm gì | Chẩn đoán vì sao nhánh chính đỏ 18 / 18 lượt từ 06/12 TRƯỚC khi bật khoá gộp không chạy lại CI (lối ấy dựa vào lưới nhánh chính). Rồi thêm `gop_khong_chay_lai_ci: true`, `ghim_lai_chi_dau_hang_gop: true` và khối `may_phu` vào `docs/plan/dot-studio/dieu-phoi.config.json` |
| Thước trước | Đợt studio 06–08/12: 13 lượt ghim sau chữ ký, 693 phút trên năm hàng; ghim vì nhánh chính dời chiếm 46 % số phút chạy lại (922 / 2 000) |
| Thước sau | Số lần gộp đi lối «không trùng tệp» so với lối «gộp nhánh chính vào, chờ CI» (số mới); số lượt ghim sau ký mỗi hàng (kỳ vọng ≤ 1; cận trên tiết kiệm 382 phút); phút khoá `s4` của máy chính do ghim lại (kỳ vọng về gần 0 khi máy phụ sống); **và số lượt ghim đầu hàng bị làm cũ vì máy kia gộp giữa lượt** — thước trước của `NM2` và ngưỡng của hàng một làn ở mục 4 |
| Đọc ở đâu | `do-lan.jsonl` theo `khe` và `may`; `su-kien.jsonl` dòng `cap` có `don: ghim-lai`; giờ gộp PR của máy kia trên GitHub |
| Giá khi bật | Hàng đầu giữ khoá gộp suốt lượt ghim (30–90 phút), các hàng sau trong đợt chờ; Mac mini phải có đúng bản gói 3.7.0 (cài tay, phạm vi người dùng); bước vệ sinh cất tạm tệp `.env*` không do git theo dõi |
| Đường đảo | Xoá ba dòng cấu hình; không dữ liệu nào đổi dạng |

Đính chính 10/12 sau khi bước 1 mở (mục 2d): thêm ba dòng vào gói đợt trong kho chưa bật khoá nào cho đợt đang chạy.
Giám sát của đợt nâng lõi lên 3.7.0, rồi thêm khoá vào bản sống. Thước trước của đợt macbook, do phiên bước 1 đo: 6 lượt
ghim sau chữ ký, 332 phút, 1 lượt bị máy kia làm cũ.

### NM1 — Hàng chờ hàng của máy kia tự vào khi hàng đứng trên đã gộp (`PT1`)

Gốc: onehub-inventory/_acceptance/gui-link — hàng 16 của đợt MacBook, chỉ được thêm khi hàng 15 của Mac Studio đã gộp
(bảng luật 22, `docs/plan/dot-macbook/LUAT-rieng.md`).

Hôm nay một hàng khai «sau» trỏ tới hàng không có trong đợt thì chờ mãi kèm cờ vàng
(`plugins/dispatch/scripts/lich.mjs`, `duPhuThuoc`), nên Inventory không đưa bảy hàng ấy vào đợt mà dặn giám sát thêm
tay. Đề xuất: «sau» trỏ hàng ngoài đợt thì bộ phát lịch tra trạng thái hàng ấy trên nhánh chính của kho (đã gộp hay
chưa), cùng phép đọc đang dùng cho hàng trong đợt.

| | |
|---|---|
| Thước trước | 14 lần giám sát thêm hàng tay ở đợt MacBook trong ba ngày; bảy hàng của luật 22 chỉ sống bằng lời dặn |
| Thước sau | 0 lần thêm tay cho hàng chỉ chờ một hàng của máy kia; phút từ lúc hàng đứng trên gộp tới lúc hàng dưới được giao (hôm nay chưa đo) |
| Giá khi bật | Kho một máy, kho không khai «sau» ra ngoài đợt: không đổi byte. Chỉ đổi một trạng thái hôm nay là ngõ cụt (chờ mãi). «Sau» trỏ mã không có ở đâu: vẫn chờ kèm cờ vàng như cũ |
| Đường đảo | Bỏ «sau» khỏi hàng, thêm tay như hôm nay |
| Loại | Sửa nhỏ, không khoá cấu hình mới |

### NM2 — Thứ tự cho các PR đụng nhau giữa các máy, chốt từ Cổng Phạm vi (`HG1`, `CL2`; nối H14 và H10 của lộ trình) — CỘNG

Gốc: onehub-inventory/_acceptance/lich-su-muc-thue-phi — PR #208, có mặt ở 5 trong 6 phiếu thương lượng thứ tự gộp
giữa hai máy (#231, #233, #239, #241, #243), ghim lại năm lần trong 18 giờ chờ gộp.

Bản đầu của mục này đề xuất một hàng gộp chung MỘT làn cho mọi máy. Đọc lại theo đích «gộp được» thì hàng một làn bắt
cả những PR không liên quan nhau chờ nhau suốt lượt ghim (30–90 phút mỗi lượt), tức có thể kéo dài chính quãng ký →
gộp. Nó chuyển xuống mục 4 kèm ngưỡng. Hình dạng thay thế, để cân ở Cổng Đáng:

- **PR không đụng nhau không chờ ai.** Đây là lối «không trùng tệp thì gộp ngay» chủ kho đã chấp nhận 23/10; lưới của nó
  là CI trên nhánh chính, nên script dừng gộp khi nhánh chính đang đỏ ô bắt buộc.
- **Thứ tự chỉ cho hàng ĐỔI một thứ nhiều hàng đã cắm vào, chốt ở Cổng Phạm vi.** Mô phỏng ở mục 2b cho thấy xếp thứ tự
  cho mọi cặp đụng nhau đắt hơn chính va chạm; các cặp còn lại chạy song song và trả một lần ở sát lúc gộp (ba khoá của
  `NM0`). Cổng Phạm vi là lúc sớm nhất vùng thật đã
  biết (27 lần khai thêm ở đợt MacBook) và là lúc rẻ nhất để xếp: mã chưa viết, chưa có bằng chứng nào để ghim lại. Hôm
  nay máy thấy chồng vùng ở đó 17 lần và cả 17 lần chỉ báo.
- **Vùng thật phải đọc được từ máy kia.** Hôm nay nó nằm trong sổ của một đợt trên một máy. Đặt nó ở chỗ cả hai máy đọc
  được trên kho của sản phẩm (chỗ nào là việc của bước thiết kế), để phép so trùng tệp đang chạy trong một đợt nhìn được
  hàng đang làm của đợt kia.
- **Không khoá chung, không bên điều phối trung tâm.** Hai máy cùng suy một thứ tự từ cùng dữ liệu trên GitHub; không
  máy nào giữ thứ gì để chết hay quên nhả.
- **Bật theo lựa chọn** bằng một khoá cấu hình của gói đợt; vắng = như hôm nay.

Chưa chắc, để bước thiết kế trả lời: cách chống một hàng chậm bị các hàng nhanh vượt mãi (PR #208 là ca ấy), và hàng
xếp sau thì chờ hay làm tiếp trên nhánh của hàng trước.

| | |
|---|---|
| Thước trước | 6 trong 18 phiếu hỏi của bốn ngày là thương lượng thứ tự gộp, một phiếu dài 100 bình luận; 13 trong 16 cặp PR của hai máy mở cùng lúc chạm chung tệp; số lượt ghim do máy kia gộp trước: chưa đo, lấy từ `NM0` |
| Thước sau | 0 phiếu thứ tự gộp; mỗi cặp hàng đụng nhau giữa hai máy có thứ tự trước khi hàng xếp sau trình bằng chứng; số lượt ghim sau ký do một hàng ĐÃ BIẾT đụng nhau gộp trước: 0; phút PR không đụng ai phải chờ: 0 |
| Giá khi bật | Mỗi nhịp bộ phát lịch đọc thêm vùng của các hàng đang làm ở đợt kia; hàng xếp sau trong một cặp đụng nhau chờ hàng trước gộp; mọi máy phải chạy cùng bản gói (nối `BK1`) |
| Giá với kho không bật, kho một máy | Không: khoá vắng thì không đọc, không ghi gì thêm |
| Đường đảo | Xoá khoá cấu hình; mỗi PR vẫn qua đúng phép xét gộp hiện có |
| Phụ thuộc | Ba loại tệp mọi hàng đều sửa (mục 5) phải ra khỏi phép so trước, không thì mọi cặp đều «đụng nhau» và thứ tự này thành hàng một làn |
| Giới hạn đã đo | Vùng khai ở Cổng Phạm vi phủ 33–69 % tệp thật của hàng (năm hàng): thứ tự chốt ở đó vẫn sót, nên lượt ghim ở đầu hàng gộp vẫn là lưới cuối |

Điều kiện mở vòng: `NM0` đã chạy một đợt và có số; nhánh chính của Inventory có máy đọc.

### NM3 — Khoá chấm cấp máy có hàng chờ theo giờ xin giữa các đợt cùng máy (`KC1`)

Gốc: delivery-loop/_acceptance/lenh-gop-di-tron-duong — lượt chấm 3 của hồ sơ chờ khoá cấp máy 344 phút cho một lượt
12 phút, trong lúc đợt kia nhả rồi lấy lại bảy lần (`docs/plans/2026-12-09-hat-giong-khe-kit-tu-dot-va-dieu-phoi-0712.md`
mục A). Neo nằm ở kho kit vì đợt chịu chờ chạy ở đây; đợt giữ khoá là của một kho tiêu thụ trên cùng máy. Chiều
ngược lại (kho tiêu thụ chờ đợt kit) chưa đo.

Đề xuất: đợt có đơn chấm mà chưa lấy được khoá cấp máy để lại một dấu chờ mang giờ xin của đơn cũ nhất; đợt vừa nhả
chỉ lấy lại khoá khi đơn kế của nó xin sớm hơn mọi dấu chờ. Kết quả là hàng chờ theo giờ xin giữa các đợt.

| | |
|---|---|
| Thước trước | Chờ dài nhất 344 phút (bốn quãng 48–344 phút); 11 lần «nhả rồi lấy lại» khi đợt kia đang chờ; bốn tin xin nhường, ba tin không có dấu nhận |
| Thước sau | Chờ dài nhất ≤ thời lượng MỘT lượt của đợt kia; 0 lần lấy lại khi có đơn xin sớm hơn đang chờ; 0 tin xin nhường |
| Giá khi bật | Máy chỉ có một đợt: không dấu chờ nào, hành vi không đổi byte (phải có ca đối chứng). Đợt đang được lợi vì giữ khoá liên tục sẽ mất phần lợi ấy. Đợt chạy bản gói cũ trên cùng máy không ghi dấu chờ nên vẫn chịu như hôm nay |
| Đường đảo | Quay lại bản gói trước; không khoá cấu hình, không dữ liệu đổi dạng |
| Đã gạt | «Đợt vừa nhả bỏ một nhịp»: công bằng theo lượt chứ không theo giờ xin, cùng cơ chế dấu chờ nên không rẻ hơn. «Đơn ngắn đi trước»: cần ước lượng đáng tin và có thể bỏ đói lượt dài |

### NM4 — Lượt nặng tự biết bản gói lệch thẻ kho ghim (`BK1`) — thêm vào hàng KM1 đang có, không mở hàng mới

Gốc: onehub-inventory/_acceptance/them-can — hàng dùng cho lượt chấm thử trên Mac mini 08/12; máy ấy cài gói bằng tay
ở phạm vi người dùng (`docs/van-hanh/mac-mini.md`), kho nâng gói thì phải nhớ cài lại.

Hàng `KM1` (khám kho một lệnh) đã có dòng «bản cài khớp thẻ» trong câu giao và đang quá ngày mốc 12/11. Gói đã so được
bản lõi của đợt với bản đang cài (`plugins/dispatch/scripts/moi-truong.mjs`); chưa so bản đang cài với thẻ kho ghim.
Đề xuất thêm một tiêu chí vào `KM1`: bốn điểm dùng (mở đợt, nối lại đợt, đầu lượt chấm, lệnh máy phụ) tự chạy phép so
ấy, lệch thì một dòng cờ vàng và một dòng trong sổ đo, không chặn.

| | |
|---|---|
| Thước trước | Số lượt nặng chạy bằng bản gói lệch thẻ: không đếm được, không dòng sổ nào ghi bản gói của lượt |
| Thước sau | Mỗi lượt nặng có bản gói trong sổ đo; số lượt lệch đọc được bằng một lệnh; số lần máy phụ bị đánh dấu chết vì thiếu bản gói |
| Giá khi bật | Một lần đọc tệp ở mỗi điểm dùng. Phiên không chạy lượt nặng không trả gì |
| Đường đảo | Cờ vàng không chặn gì; gỡ tiêu chí là xong |
| Đã gạt | Kiểm ở lúc mở MỌI phiên: mọi phiên của mọi kho trả giá cho một lỗi chỉ gây hại ở lượt nặng |

### NM6 — Cắt để THÊM, không để SỬA (`CL3`) — CỘNG vào luật cắt; chủ kho nhận hướng 10/12, chưa phê CỘNG

Gốc: onehub-inventory/_acceptance/app-shell-khuon-dau-trang — hàng 1y, lần làm lại khung ứng dụng thứ ba (26/11), sửa
10 trong 40 bộ thử đã có của các màn khác.

Bản trước của mục này có bốn vế; vế «hàng chồng vùng phải có thứ tự» đã bị mô phỏng ở mục 2b bác và rút. Ba vế còn lại
đứng trên G1 và G2, cộng một đồng hồ thay cho vế đã rút:

1. **Đồng hồ «tệp nhiều hàng cùng sửa», in lúc cắt lượt.** Một lệnh chỉ đọc đếm từ lịch sử gộp của kho: tệp nào bị bao
   nhiêu hàng sửa. Đây là danh sách những chỗ cần một chủ hoặc một chỗ cắm; ở Inventory 50 tệp gánh 86 % số lượt chạm.
   Không thêm trường nào vào lộ trình, không chặn gì.
2. **Thứ nhiều hàng sẽ cắm vào được cắt thành hàng nền chung, đứng trước, và phải giao CHỖ CẮM.** Hàng ấy mang một tiêu
   chí đo được: thêm một màn (một mục điều hướng, một cột của lưới, một dòng sổ đăng ký) mới mà không sửa tệp nào của
   phần nền chung. Đây là định nghĩa đo được của «đã chốt». Đợt đầu của một ứng dụng mới mở bằng một lát mỏng đi suốt
   (khung, một màn, dữ liệu, đăng nhập, đưa bản lên) để khung lộ hình dạng thật trước khi các hàng tính năng chạy song
   song; vế «lát mỏng» này là suy luận từ việc khung ứng dụng bị làm lại bốn lần, chưa có phép thử riêng.
3. **Hàng ĐỔI một thứ nhiều hàng đã cắm vào là hàng riêng, và lượt cắt nói trước giá.** Không gói đổi khung vào một
   hàng tính năng. Răng in số bộ thử đã có nằm trong vùng của hàng ấy. Đây là chỗ duy nhất luật cắt đòi thứ tự: hàng
   ấy chạy khi khu của nó vắng.
4. **Hàng chỉ THÊM thì cứ chạy song song, kể cả khi chồng vùng.** Phần va chạm còn lại trả một lần ở sát lúc gộp.

| | |
|---|---|
| Thước trước | 50 tệp gánh 86 % số lượt chạm; 14 / 36 hàng tính năng phải sửa tệp khung; 12 hàng khung muộn sửa 79 bộ thử đã có (trung vị 6); 231 lần nhánh chính dời trúng tệp của một hàng đang mở |
| Thước sau | Số tệp có từ năm hàng cùng sửa trong một đợt, đo lại sau mỗi đợt (phải giảm); tỉ lệ hàng tính năng phải sửa tệp nền chung; số bộ thử đã có mà một hàng đổi nền chung phải sửa, so với số răng in lúc cắt |
| Giá khi bật | Đợt mở chậm hơn một nhịp: hàng nền chung của khu chạy trước. Lượt cắt thêm một lần đọc lịch sử gộp. Không hàng nào phải chờ chỉ vì chồng vùng |
| Giá với kho khác | Kho chưa có lịch sử gộp: đồng hồ in rỗng. Lộ trình đã cắt: không hàng nào bị gắn cờ lại. Kho không có giao diện: luật nói về tệp nhiều hàng cùng sửa, áp y như vậy cho thư viện lõi hay lược đồ dữ liệu |
| Đường đảo | Đồng hồ chỉ in; hai vế về hàng nền chung là chữ trong luật cắt, gỡ là sáu luật cũ nguyên vẹn |
| Chưa chắc | Ngưỡng «nhiều hàng» là bao nhiêu; chỗ cắm cho từng loại tệp ở Inventory tốn mấy hàng; và điều lớn nhất: chạm chung giảm có kéo thời gian mở → gộp xuống không (mục 2b) |

Thử trước khi dựng, không tốn mã: chạy đồng hồ bằng tay trên Inventory (đã có ở mục 2b), cắt một hàng nền chung cho
nhóm tệp đứng đầu còn lại (cụm màn lưới kho: `data-region.tsx`, `inventory/page.tsx`, `inventory-grid.tsx`; sổ nhãn và
sổ thao tác; ba bộ thử liệt kê), rồi đo lại bảng ba cửa sổ ở đợt kế.

### NM7 — Lệnh gộp không chặn vì ô không bắt buộc đã đỏ sẵn trên nhánh chính (`GD1`) — CỘNG nhỏ, khoá bật thêm; chủ kho nhận hướng 10/12, chưa phê CỘNG

Gốc: onehub-inventory/_acceptance/axe-cho-dung-yen — PR #252: sáu ô bắt buộc xanh, sáu ô `e2e-db` đỏ cùng tên với nhánh
chính; lệnh gộp trả «chờ CI», chủ kho gõ hai câu rồi dãy gộp bằng tay dưới khoá gộp (issue 114, khe 1).

Hôm nay lệnh gộp coi mọi ô chưa xanh là «chờ CI». Kho mang nợ đỏ ở một ô không bắt buộc thì lệnh chặn mọi PR, và mỗi
lần gộp quay về một lượt gọi người. Ngày 09–10/12, ba lượt gọi cho #252 và #249 đều nhận cùng một câu trả lời, «gộp»
(số của issue): một trạm thu phí. Nghiệm đúng tầng đứng trước là kho làm xanh ô ấy, đã nằm ở bước 1. Hàng này là lưới
cho lúc nợ đỏ còn hoặc quay lại.

Đề xuất: một khoá bật thêm ở cấu hình đợt. Khi bật, một ô đỏ không chặn nếu đủ hai điều: luật nhánh chính không đòi ô
ấy, và ô cùng tên đang đỏ ở đỉnh nhánh chính. Lệnh ghi tên các ô được tha vào sự kiện gộp. Ô bắt buộc đỏ vẫn chặn; ô
không bắt buộc mới đỏ ở PR mà nhánh chính không đỏ vẫn chặn. Lối chuyến gộp dùng chung phép kiểm nên đi cùng.

| | |
|---|---|
| Thước trước | 13 / 212 PR của tháng gộp khi ô bắt buộc đều xanh và chỉ ô không bắt buộc đỏ; ngày 09–10/12: ba PR đã ký đều bị lệnh gộp trả «chờ CI», 0 lần gộp qua lệnh; 3 lượt gọi chủ kho sau chữ ký cho #252 và #249 chỉ để nói «gộp»; ký → gộp của #249 là 12 giờ 48 phút (số của issue, chưa tách phần chờ và phần ghim lại) |
| Thước sau | Số PR đã ký phải gộp vòng qua lệnh vì ô không bắt buộc đỏ sẵn: 0; lượt gọi người sau chữ ký vì lý do ấy: 0; mỗi lần đi lối này có một dòng sự kiện nêu tên ô, đếm được |
| Giá khi bật | Mỗi lần gộp đọc thêm bảng kiểm ở đỉnh nhánh chính. Phép so theo TÊN ô, không theo từng bài thử: PR làm gãy thêm bài trong một ô vốn đỏ sẽ lọt, và lưới «CI trên nhánh chính bắt» không bắt được vì ô ấy đang đỏ. Nợ đỏ càng lâu, vùng mù càng rộng |
| Giá với kho khác | Khoá tắt: không đổi byte. Kho không khai ô bắt buộc nào: bật khoá cũng chỉ tha ô đang đỏ sẵn trên nhánh chính, mọi ô khác vẫn phải xanh |
| Đường đảo | Tắt khoá |
| Loại | CỘNG nhỏ: một khoá cấu hình, cùng họ với khoá «đỏ sẵn trên nền» làn ghim lại đã có |
| Đã gạt | Đổi mặc định thành «xanh là các ô bắt buộc xanh» cho mọi kho: kho không khai ô bắt buộc sẽ không còn gì chặn lệnh gộp, và ô không bắt buộc đỏ vì chính PR cũng lọt |
| Chưa chắc | Có đặt trần tuổi cho nợ đỏ không (ô đỏ sẵn quá N ngày thì khoá hết tác dụng), để vùng mù không thành thường trực |

**Vế hai, thêm 10/12 từ bước 1 (`GD2`).** Lối gộp nhanh đọc lưới của nó là CI trên nhánh chính, và hôm nay coi mọi luồng
đỏ ở đỉnh nhánh chính là lưới đã thủng. Luồng phát hành của Inventory không đọc mã mà vẫn làm lối nhanh đứng ở 29 / 45
đỉnh (số của phiên bước 1). Đề xuất: kho khai được danh sách luồng làm lưới của lối nhanh; vắng danh sách thì mọi luồng
đều tính, như hôm nay. Cùng một lần dựng với vế một, cùng loại CỘNG nhỏ.

| | |
|---|---|
| Thước trước | Luồng phát hành đỏ ở 29 / 45 đỉnh nhánh chính, ô chỉ chạy trên nhánh chính đỏ ở 17 / 19 lượt (số của phiên bước 1); số lần lối nhanh bị từ chối vì thế: chưa đo, khoá chưa bật |
| Thước sau | Số lần lối nhanh bị từ chối vì một luồng kho đã khai là không thuộc lưới: 0; sự kiện gộp vẫn nêu tên luồng đỏ bị bỏ qua |
| Giá khi bật | Kho khai thiếu một luồng có đọc mã thì lối nhanh gộp chồng lên một nhánh chính đỏ thật, và lỗi khó quy về một PR |
| Giá với kho khác | Kho không khai danh sách: không đổi byte |
| Đường đảo | Xoá danh sách |
| Đã gạt | Chỉ tính các ô luật nhánh chính đòi: ô chạy sau gộp trên nhánh chính (như ô đầu-cuối của Inventory) không phải ô bắt buộc của PR mà vẫn là lưới thật |

Nối hạt giống `docs/plans/2026-12-08-hat-giong-ky-va-xanh-ma-chua-gop-khong-xay-ra.md`: ngưỡng của nó đặt trên «CI xanh
trên đầu nhánh đã thông»; ở kho có nợ đỏ điều ấy không bao giờ đúng, nên đồng hồ ấy im dù PR đã ký đứng nhiều giờ.

### NM8 — PR đã ký mà chỉ người được bấm gộp tự vào hộp quyết định (`GN1`) — CỘNG nhỏ; chủ kho nhận hướng 10/12, chưa phê CỘNG

Gốc: onehub-inventory/_acceptance/nang-kit-3-7-0 — PR #265 ký 09/12 22:32 UTC, vào nhánh chính 10/12 03:48 UTC (giờ ký
là số của issue 114, khe 2); nó chạm tệp CI nên chỉ người được bấm gộp, và chỉ được xếp sau khi chủ kho tự hỏi.

Hai lối gộp của giám sát trả «bấm gộp là của người» khi PR chạm vùng cấm (tệp CI, thư mục quyền, luật sản phẩm), rồi
dừng: câu ấy về tay phiên gọi lệnh, không vào hộp quyết định trên bảng của đợt. Đề xuất: lần đầu một lối gộp trả câu ấy
cho một PR đã ký, đợt ghi một mục chờ người gồm số PR, tệp chạm vùng cấm và lệnh bấm gộp soạn sẵn; bộ phát lịch làm cùng
việc khi một hàng của đợt sang gộp. Mục tự gỡ khi PR đã vào nhánh chính.

| | |
|---|---|
| Thước trước | 31 / 210 lần gộp của tháng chạm vùng cấm, 24 lần mang hồ sơ của một hàng; #265: ký → gộp 5 giờ 16 phút, 2 lượt gọi chủ kho, 0 mục chờ người |
| Thước sau | Mỗi PR loại này có đúng một mục trong hộp quyết định, chậm nhất một nhịp sau lần lệnh gộp chặn; số lần chủ kho phải tự hỏi «PR này ai gộp»: 0; ký → gộp của nhóm này: đo, chưa đặt kỳ vọng |
| Giá khi bật | Hộp quyết định thêm một mục cho khoảng một trong bảy PR ở Inventory. Không thêm lượt gọi mới: nút ấy vốn của người, mục chỉ đưa nó tới đúng lúc |
| Giá với kho khác | Kho không có PR chạm vùng cấm, và vòng chạy lẻ ngoài đợt: không đổi byte |
| Đường đảo | Gỡ phép ghi mục; lệnh gộp vẫn trả câu chặn như hôm nay |
| Giới hạn | PR ngoài hàng mà không ai gọi lệnh gộp lên thì vẫn không sinh mục, vì đợt không biết nó đã ký. «Vị trí trong hàng gộp» issue đề nghị chưa có: gói chưa có một hàng gộp chung để chỉ vị trí (nối `NM2`) |
| Loại | CỘNG nhỏ, không khoá cấu hình mới |

### NM9 — Khuôn luật đợt nói đúng điều gói chạy được (`KL1`, `NL1`) — sửa chữ; chủ kho nhận 10/12

Gốc: onehub-inventory/_acceptance/nang-kit-3-7-0 — hai giám sát cùng viết trên phiếu #243 rằng PR #265 «không nằm trong
thứ tự», và sổ đợt có 0 dòng dùng quyền (số của issue 114, khe 5): câu luật cấm đúng việc chủ kho đã giao bằng lời.

Ba chỗ khuôn luật đợt lệch với gói 3.7.0, đều đọc được trên `plugins/dispatch/scripts/mau/LUAT.md`:
- dòng 167 ghi giám sát không gộp hay xếp thứ tự «bằng cách nào khác hai lệnh trên», trong khi gói có lối thứ ba (giám
  sát gộp PR ngoài hàng), chạy được ở kho chưa có bản uỷ quyền;
- khuôn không nói giám sát làm gì ở kho chưa có bản uỷ quyền, khi hai lệnh kia đều chặn;
- dòng 88 trỏ mã thoát 4 tới mục «Thứ tự gộp», mục ấy trống ở dòng 173.

Chỗ thứ tư, thêm 10/12 từ bước 1 (`NL1`): khuôn luật và sách hướng dẫn của gói không dặn rằng đợt đang chạy phải nâng
lõi trước rồi mới thêm khoá của bản mới vào cấu hình sống; làm ngược thì bộ phát lịch dừng ở nhịp kế. Sửa: thêm đúng
một đoạn dặn thứ tự ấy. Bộ đọc cấu hình vẫn dừng to khi gặp khoá lạ; đó là hành vi đúng, không đổi.

Thêm 11/12 (điều 6 của mục 2d): thứ tự ấy thiếu một bước. Nâng lõi xong, phiên dãy nào mở từ trước vẫn chạy bộ chặn
của gói cũ và lịch 30 phút vẫn gọi lệnh theo đường dẫn gói cũ; cả hai đọc cấu hình sống bằng bộ đọc cũ, gặp khoá mới
thì chặn lệnh chấm và lệnh ghim lại. Đoạn dặn vì thế ghi đủ ba bước: nâng lõi · mở lại mọi phiên dãy và dựng lại lịch
trên gói mới, dãy đang dở lượt chấm thì chờ nó xong · rồi mới thêm khoá. Khoá nào bản cũ đã biết thì thêm lúc nào cũng
được. Bộ chặn vẫn chặn khi đọc cấu hình lỗi; đó cũng là hành vi đúng, không đổi.

Đề xuất: sửa ba chỗ ấy thành chữ khớp với mã. Kho chưa có bản uỷ quyền: nêu rõ hàng do dãy gộp, PR ngoài hàng do giám
sát gộp bằng lối thứ ba khi ô tự gộp bật, thứ tự theo giờ máy cấp khoá gộp, và chủ kho muốn giao thêm thì viết bản uỷ
quyền. Mục «Thứ tự gộp» có một câu mặc định thay vì để trống.

| | |
|---|---|
| Thước trước | Ba chỗ lệch nêu trên; 0 dòng dùng quyền ở đợt studio (số của issue) |
| Thước sau | 0 câu trong khuôn luật trỏ tới mục trống hay tới một lệnh chặn ở mọi kho chưa có bản uỷ quyền; mỗi lối gộp của gói có đúng một chỗ nhắc trong khuôn |
| Giá khi bật | Chỉ đợt mở sau bản vá nhận khuôn mới; đợt đang chạy giữ bản luật nó đã chép |
| Giá với kho khác | Kho đã có bản uỷ quyền: chữ dài thêm vài dòng, quyền không đổi. Không lệnh nào đổi hành vi |
| Đường đảo | Hoàn commit sửa khuôn |
| Loại | Sửa chữ, không mã, không khoá |

## 4. Chờ điều kiện

| Mục | Vì sao gác | Ngưỡng mở lại |
|---|---|---|
| `MP7` — lượt ghim trên máy phụ so với nhánh chính cũ | Chưa tái hiện; một chỗ của làn ghim dùng mã commit làm mốc (`repin-lane.mjs` dòng 843), chưa đọc hết. Khác bốn mục còn lại: nó nằm trên đường bình thường, vì ghim lại xảy ra đúng lúc nhánh chính vừa dời | Một lượt ghim thử trên Mac mini ngay sau khi bật `may_phu` ở `NM0`: ra khác máy chính trên cùng commit thì mở hàng |
| Bốn chỗ lệch còn lại của máy phụ (Ngoài-1, 5, 6, 9) | Chỉ lộ khi máy phụ hỏng hay áp kết quả hỏng; đếm hôm nay 0, 0, 0 vì chưa đợt nào bật | Ngưỡng ở mục 7 của `2026-12-09-hat-giong-may-cham-phu-khi-hong-va-khi-ap-ket-qua.md`, giữ nguyên |
| Lượt chấm đầy đủ trên máy phụ | Lượt chấm là nhiều tác tử trong một phiên; mở phiên trên máy phụ là một lượt gọi người mỗi lượt; phần cần trình duyệt không sang được | Sau một đợt có `may_phu`: còn đơn chấm chờ khe của máy chính quá 60 phút (đọc `do-lan.jsonl` theo `khe`) |
| Kit nhận khuôn «Bảng máy + phiếu hỏi» thành lệnh | Gói đã có lệnh tin trên kênh issue (hồ sơ `vong-mo-co-chu-giu`); nhận thêm là khuôn thứ hai. Sau `NM1` và `NM2`, phần còn phải đi giữa hai máy là 6 trong 18 phiếu (chạm tệp vùng máy kia), đóng trong 5–30 phút bằng khuôn của kho; phần này co lại nữa khi ba loại tệp chung ở mục 5 có chủ | Sau `NM2`: ≥ 1 phiếu quá hai nhịp phải gắn nhãn gọi chủ kho, hoặc ≥ 10 phiếu một tuần không thuộc thứ tự gộp |
| Hàng gộp chung MỘT làn cho mọi máy, giữ bằng một ref có điều kiện trên kho của sản phẩm (`HG2`) | Bắt cả PR không đụng nhau chờ nhau suốt lượt ghim; thêm câu hỏi «máy giữ đầu hàng chết thì ai phá» | Sau `NM2`: ≥ 1 lần hai PR đụng nhau cùng lọt vào nhánh chính làm đỏ ô bắt buộc, hoặc ≥ 1 lượt ghim đầu hàng bị máy kia làm cũ dù thứ tự đã chốt |
| Soi chéo vùng giữa các đợt của một kho lúc mở đợt (`CL1`) | Vùng ghi lúc cắt phủ 7–26 % tệp thật của hàng và đoán trúng 0 / 13 cặp của hai máy; phần phụ thuộc bắc qua hai đợt (6 hàng) đã nằm ở `NM1` | Một đợt đo lại mà vùng ghi lúc cắt phủ từ một nửa tệp thật của hàng |
| Hàng đã ký có đường gộp khi phiên của dãy chết, ở kho CHƯA có bản uỷ quyền (`PD1`) | Lối giám sát gộp thay dãy đã có và đòi bản uỷ quyền; viết bản ấy là quyết định của chủ kho (mục 5). Gói không tìm lối vòng qua phép kiểm quyền của một phiên | Sau khi Inventory có bản uỷ quyền nhận quyền gộp: ≥ 1 hàng đã ký đứng quá 60 phút vì phiên của dãy không còn sống |
| Chỗ trong thứ tự gộp cho hồ sơ có phép đo phủ cả kho (`PK1`) | Khoá «chỉ ghim khi đứng đầu hàng gộp» ở `NM0` đưa số lượt ghim của một hàng về một bất kể nó đứng đâu trong đợt; phần còn lại là máy kia gộp giữa lượt ghim, đã ở hàng một làn bên dưới | Sau một đợt có khoá ấy: một hồ sơ phủ cả kho vẫn ghim lại từ hai lần sau chữ ký. `NM0` đo thêm số này |
| So gói đợt trong kho với bản sống của đợt (`GS1`) | Lệch hôm nay là có chủ đích (đợt studio đổi hạn mức ở bản sống theo luật 33 của nó) và chưa gây hại | ≥ 1 lần một đợt mở lại từ gói cũ làm mất một thay đổi của bản sống, hoặc một giám sát áp nhầm vì đọc gói thay cho bản sống |
| Đường dẫn kho trên máy phụ nhận dạng viết tắt thư mục nhà (`MP8`) | Ở Inventory tên tài khoản ấy đã có sẵn trong kho (187 lần, số của phiên bước 1), nên không thêm gì lộ ra | Một kho công khai bật máy phụ mà tên tài khoản của máy ấy chưa có trong kho |
| Lượt tay và lượt của bộ phát lịch trên máy phụ thấy nhau (`MP9`) | Chưa tái hiện; cách chữa gần nhất là luật đợt của kho (mục 5) | ≥ 1 lượt trên máy phụ hỏng hoặc chậm vì hai đường chạy chồng |
| Kho git làm hộp thư; A2A | Hạt giống 13/10, ngưỡng đếm thiệt hại chưa chạm | Giữ nguyên ngưỡng của hạt giống |
| Chuyển kho sang một tổ chức GitHub (hàng chờ gộp của GitHub), mua gói Team (Claude Ship) | Khó đảo hoặc tốn tiền, và không thứ nào giữ thứ tự gộp kèm lượt ghim lại (mục 2) | Chủ kho gọi tên |

Máy mở rộng không cần kênh: máy phụ là tài nguyên, không là tác nhân; mọi lần đẩy lên GitHub vẫn do máy chính.

## 5. Ra khỏi kho (việc của người và của kho tiêu thụ, không vào lộ trình kit)

- Bật ba khoá ở đợt studio của Inventory (`NM0`) — một PR cấu hình ở Inventory.
- Chẩn đoán vì sao ô `e2e` đỏ trên nhánh chính của Inventory suốt 06–10/12, và ai đọc lưới ấy khi hai máy cùng gộp.
- Số migration kế tiếp đang giữ chỗ bằng phiếu hỏi (4 trong 18 phiếu): tài nguyên dùng chung của riêng Inventory, sửa ở
  kho ấy (luật 3 của gói đợt).
- **Ba loại tệp mọi hàng đều sửa cần một chủ, ở chính kho Inventory** (340 / 430 lượt chạm chung, mục 2). Đây là kiến
  trúc của kho, kit không sửa hộ; cách chữa quen thuộc của từng loại, để phiên của Inventory cân:
  - tệp máy sinh ra rồi commit (`src/generated/**`, `design/export/system/**`, `DESIGN.md`; 127 lượt): không ai sửa tay
    và không gộp tay, sinh lại từ nguồn ở bước gộp hoặc thôi commit;
  - sổ đăng ký một dòng mỗi mục (`ontology/actions.yaml`, `ontology/labels.yaml`, `architecture/modules.yaml`,
    `src/app/(app)/nav.ts`; 85 lượt): mỗi mục một tệp trong một thư mục, máy gom lại, để hàng mới THÊM tệp thay vì sửa
    tệp chung;
  - thước liệt kê mọi màn, mọi vai (`tests/vong-doi-thao-tac.test.ts`, `tests/vai-man-nut-sinh.test.ts`,
    `tests/db/bang-quyen.db.test.ts`, `db/tests/cach-ly.sql`; 128 lượt): thước đọc danh sách từ sổ đăng ký thay vì chép
    tay một danh sách phải sửa mỗi lần thêm màn.
- Màn lưới kho là chỗ nhiều hàng cùng cắm vào (ba tệp, 9–11 cặp mỗi tệp): hàng thêm cột hay nút vào lưới nên xếp nối
  nhau trên cùng một máy, hoặc lưới có chỗ cắm để hàng mới thêm tệp. Quyết định của kho.
- Giữ «nhánh phải mới nhất» ở trạng thái tắt: bật thì mỗi lần nhánh chính dời mọi PR chạy lại CI, và lối gộp «không
  trùng tệp» của gói mất tác dụng. Quyết định 0067 của Inventory để ngỏ câu này.
- **Bản uỷ quyền của Inventory** (issue 114, khe 2, 3, 5): chủ kho chưa quyết có viết `governance/delegation.yaml` hay
  không. Có bản ấy nhận quyền gộp và quyền xếp thứ tự thì giám sát gộp được hàng đã ký khi phiên của dãy chết, và xếp
  được thứ tự các dãy đang xin gộp bằng lệnh. Không có thì hai việc ấy ở lại tay dãy và tay chủ kho. Đây là đánh đổi
  về lòng tin, chỉ chủ kho cân được. Bản ấy không gỡ được `GD1` và `GN1`.
- Họ ô `e2e-db` đỏ trên nhánh chính của Inventory từ PR #256 (09/12): làm xanh nó là nghiệm đúng tầng của `GD1` và đứng
  trước việc bật ba khoá, vì ô ấy còn đỏ thì lệnh gộp chặn mọi PR. Cập nhật 10/12: PR #266 của Inventory đã làm xanh họ
  ô này trên nhánh chính.
- **Hai luồng còn đỏ trên nhánh chính của Inventory** (mục 2d): luồng phát hành, và ô chỉ chạy trên nhánh chính. Luồng
  phát hành có hai cách chữa, chủ kho chọn: gộp PR phát hành đang mở (kéo theo việc đưa bản lên môi trường thử), hoặc
  giới hạn độ sâu quét. Ô chỉ chạy trên nhánh chính đã có một PR nháp chẩn đoán đúng, đứng từ 08/12 vì thiếu hồ sơ
  nghiệm thu. Cả hai còn đỏ thì khoá gộp nhanh không đo được.
- Luật 34 của đợt studio cho dãy tự chạy việc nặng trên máy phụ bằng tay; bật máy phụ ở cấu hình thì cần sửa luật ấy để
  hai đường không chồng (`MP9`).
- Áp khoá là việc của giám sát từng đợt trên máy của đợt ấy: nâng lõi lên 3.7.0, mở lại các phiên dãy và dựng lại
  lịch trên gói mới, rồi thêm khoá vào bản sống. Inventory đã ghi thứ tự này ở tài liệu ba khoá của nó (PR #282, 10/12).

## 6. Câu hỏi cho chủ kho

Chủ kho trả lời ngày 10/12 cho thứ tự năm bước ở đầu mục 3: «Tôi đồng ý», kèm một câu hỏi mới về khâu cắt lượt (câu 6).
Sau khi đọc bốn nguyên tắc và mô phỏng ở mục 2b, chủ kho trả lời câu 6 cùng ngày: «Nhận câu 6». Câu 7 thêm sau khi
chủ kho bảo đối chiếu issue 114 («Bổ sung»); lời ấy là bảo ghi vào bản này. Sau khi đọc phần đối chiếu, chủ kho trả lời
câu 7 cùng ngày: «Nhận câu 7». Cùng ngày chủ kho bảo «Mở bước 1 ở Inventory», rồi «Ghi vào» cho năm điều bước ấy thấy
về kit (mục 2d). Ngày 11/12 chủ kho bảo «Ghi vào» cho điều thứ sáu, cũng ở mục 2d. Mục 2d không mở câu mới.

| # | Câu | Khuyến nghị | Chủ kho |
|---|---|---|---|
| 1 | Ai giữ thứ tự gộp khi nhiều máy, nhiều đợt | Kit giữ, không dựng hàng chung một làn: PR không đụng nhau gộp ngay, script dừng gộp khi nhánh chính đỏ ô bắt buộc, chỉ các hàng đụng nhau mới có thứ tự (`NM2`); làm sau `NM0`. Không chuyển kho sang tổ chức, không mua gói Team vì việc này | đồng ý 10/12 |
| 2 | Khoá chấm cấp máy giữa hai đợt | Hàng chờ theo giờ xin (`NM3`) | đồng ý 10/12 |
| 3 | Máy mở rộng | Bật ba khoá ở Inventory và đo trước (`NM0`); thử `MP7` ngay lượt đầu; bốn chỗ lệch còn lại và lượt chấm đầy đủ trên máy phụ: gác theo ngưỡng | đồng ý 10/12 |
| 4 | Máy độc lập | Không nhận khuôn phiếu hỏi thành lệnh lúc này; hàng chờ hàng của máy kia tự vào đợt (`NM1`) | đồng ý 10/12 |
| 5 | Cùng bản kit trên mọi máy | Thêm một tiêu chí vào `KM1`: kiểm ở bốn điểm dùng, cờ vàng, không chặn (`NM4`) | đồng ý 10/12 |
| 6 | Gốc ở khâu cắt lượt: nguyên tắc nào, cách cắt nào | Bốn nguyên tắc đã thử lại ở mục 2b. Cách cắt: (a) cắt để THÊM — thứ nhiều hàng cùng sửa có một chủ hoặc một chỗ cắm trước khi mở song song; ở Inventory là việc của kho (mục 5), ở kit là đồng hồ in lúc cắt và hai vế về hàng nền chung (`NM6`); (b) chỉ hàng ĐỔI nền chung mới có thứ tự, chạy khi khu vắng, răng in giá; (c) KHÔNG xếp nối tiếp các hàng chỉ vì chồng vùng — phần còn lại trả một lần ở sát lúc gộp bằng ba khoá của `NM0`; (d) `NM2` thu hẹp về (b) và chỉ mở sau số đo của `NM0`. Đưa việc ở Inventory lên bước 1 cùng `NM0` | nhận 10/12 |
| 7 | Bốn khe của issue 114 bản này chưa phủ | Ba hàng mới vào bước 2, cùng đợt vá với `NM3`, `NM1`: `NM9` sửa chữ khuôn luật; `NM8` PR chờ người bấm tự vào hộp quyết định; `NM7` khoá bật thêm cho ô không bắt buộc đỏ sẵn, sau khi Inventory đã thử làm xanh ô ấy. Hai khe còn lại gác kèm ngưỡng (`PD1`, `PK1`, mục 4). Bản uỷ quyền của Inventory là quyết định riêng ở kho ấy (mục 5), không nằm trong câu này | nhận 10/12 |

## Giới hạn của số đo

- Phiếu hỏi phân loại theo tiêu đề. Thân phiếu và 100 bình luận của #243 chưa đọc.
- Sổ đợt studio nằm ở Mac Studio; phiên này chạy trên MacBook Pro nên số của đợt studio lấy lại từ hai hạt giống 08/12.
- CI đỏ trên nhánh chính của Inventory chưa chẩn đoán; không được đọc thành «hai máy gộp đè nhau».
- Điều kiện dùng hàng chờ gộp của GitHub đọc từ tài liệu, chưa thử trên kho.
- crm chưa đo lại: kho ấy chưa chạy hai máy từ khi có lệnh gộp.
- Ba loại tệp chung phân theo TÊN tệp bằng mẫu viết tay, chưa đọc nội dung từng tệp. «Chạm chung một tệp» chưa phải
  xung đột git và chưa phải một lượt ghim lại: chưa đo bao nhiêu trong 60 cặp dẫn tới ghim lại thật.
- PR được gán vào hàng theo thư mục hồ sơ nó mang; 35 PR mang hồ sơ, 21 PR khớp một hàng lộ trình. Cửa sổ 06–10/12, một
  kho. Các tỉ lệ ở mục «Khâu cắt lượt» là của mẫu ấy.
- 30 / 165 đếm trên danh sách hàng lúc mở hai đợt; hàng giám sát thêm tay sau đó không tính.
- Hàng khung (20) do phiên này xếp tay theo câu giao; ranh «sớm / muộn» đặt ở 16/11 vì lịch sử có khoảng trống
  16–26/11. «Bộ thử đã có phải sửa» là thước thay cho «thước của màn khác gãy»; chưa đo số lượt ghim lại một hàng khung
  gây ra cho các hồ sơ đã ký. Một kho, một tháng: chưa có kho thứ hai để so.
- Mô phỏng ở mục 2b giữ nguyên thời lượng thật của từng hàng, mà thời lượng ấy đã gồm cả phần chờ do va chạm: nó nói quá
  giá của việc xếp nối tiếp và không tính phần lợi. «Chạm chung» ở đó là cùng đụng một tệp, rộng hơn xung đột thật.
  «Có chỗ cắm cho 50 tệp» là giả định rằng 50 tệp ấy thôi bị nhiều hàng sửa; chưa ai ước giá dựng chỗ cắm.
- Bảng ba cửa sổ là quan sát, không phải thí nghiệm có đối chứng: cỡ hàng, số máy và lưới chấm cũng đổi qua ba cửa sổ.
- Phần bổ sung từ issue 114: giờ ký, số lượt gọi chủ kho, «65 phút», «năm lần xin giữ nhánh chính», «0 dòng dùng quyền»
  và «3 / 11 hàng» là số của issue, phiên này không đo lại được vì sổ đợt studio ở máy khác. Bảng kiểm của PR đọc ở
  trạng thái hôm nay trên GitHub, tức lần chạy cuối của từng ô, không phải lúc lệnh gộp xét. 13 / 212 đếm theo tên sáu ô
  bắt buộc của hai bộ luật hôm nay; luật có thể đã khác trong tháng. Ngoài 13 PR ấy còn 11 PR gộp khi một ô bắt buộc
  chưa xanh ở lần chạy cuối, chưa đọc vì sao. 31 / 210 đếm theo ba đường dẫn vùng cấm của gói 3.7.0. Lối gộp theo lời
  ký và lối gộp của dãy có kiểm vùng cấm hay không: chưa đọc.
- Mục 2d: 29 / 45, 17 / 19, «187 lần», số của đợt macbook (6 lượt, 332 phút, 1 lượt) và nguyên nhân từng luồng đỏ là số
  và lời của phiên bước 1, phiên này chưa đếm lại. Điều 5 chưa tái hiện. Điều 3 kiểm bằng cách đọc phép so đang có,
  chưa dò hết mọi lệnh của gói.
- Điều 6 của mục 2d kiểm bằng cách đọc mã gói 3.7.0 ở `main` của kho kit, không đọc gói 3.6.0 và không tái hiện trên
  một đợt. Phiên đang mở nạp gói nào, và lịch đã tạo giữ đường dẫn nào, là hành vi của ứng dụng chạy phiên: phiên này
  chưa kiểm. Thân phiếu #243 chưa đọc; lời của giám sát Mac Studio lấy qua PR #282 của Inventory.
