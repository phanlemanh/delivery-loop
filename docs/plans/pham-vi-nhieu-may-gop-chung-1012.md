# Bản phạm vi — kit trên nhiều máy, gộp chung một nhánh chính (đợt phạm vi `nhieu-may-gop-chung-1012`)

**Trạng thái: chủ kho đồng ý thứ tự năm bước ngày 10/12 (mục 6); câu 6 về khâu cắt lượt còn CHỜ.** Đồng ý ở đây là
đồng ý phạm vi và thứ tự, chưa phải Cổng Đáng của hàng nào. Chủ kho gọi tên ba nhu cầu ngày 10/12/2026: kit chạy
trên nhiều máy · trao đổi giữa các máy theo hai mô hình đang dùng thật («máy độc lập»: hai máy, hai tài khoản, mỗi máy
một đợt; «máy mở rộng»: một máy chính, một máy chỉ chạy lượt nặng qua SSH) · máy giữ thứ tự gộp vào nhánh chính.

Bản này chỉ đo và soạn. Chưa ô Cổng Đáng nào được tạo, chưa hàng nào vào lộ trình, chưa dòng mã nào của gói được sửa.
Mọi hàng dưới đây chỉ mở sau khi chủ kho duyệt ở Cổng Đáng; hàng nào là CỘNG ghi rõ (ADR 0018).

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
```
<!-- PHAM-VI-MA>>> -->

Khối mã trên chưa chạy qua `cat-luot.mjs`: chưa hàng nào được cắt vào lộ trình. Hai bản tiền lệ
(`pham-vi-va-dieu-phoi-0712.md`, `pham-vi-moc-c-0212.md`) đỏ cờ `[nguon-khong-phai-trang]` vì nguồn bằng chữ; bản này
cũng sẽ đỏ đúng cờ ấy khi cắt.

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
- Vùng ghi lúc cắt là dự đoán thô: sót hơn nửa số cặp chạm chung ở mã, và sót cả 13 cặp của hai máy. Vùng thật chỉ có ở
  Cổng Phạm vi, khi thiết kế đã xong và mã chưa viết.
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

## 3. Hàng đề xuất

**Thứ tự làm chủ kho đã đồng ý 10/12:** (1) việc ở Inventory, không sửa kit: `NM0` · (2) hai sửa nhỏ ở kit, chung một
đợt vá: `NM3`, `NM1` · (3) một CỘNG vừa: `NM2` · (4) hàng gộp chung một làn và các mục máy phụ: gác kèm ngưỡng ở mục 4
· (5) `NM4`. Các mục dưới giữ mã cũ, không xếp theo thứ tự làm. `NM5`, `NM6` và nửa đầu của `NM2` là phần thêm sau
câu hỏi về khâu cắt lượt, còn chờ câu 6.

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
- **Thứ tự giữa hai hàng đụng nhau chốt ở Cổng Phạm vi, không ở lúc gộp.** Cổng Phạm vi là lúc sớm nhất vùng thật đã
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

### NM5 — Soi chéo các đợt của một kho lúc mở đợt (`CL1`) — CỘNG nhỏ, chỉ đọc; chờ câu 6

Gốc: onehub-inventory/_acceptance/lien-he-tren-luoi — hàng 13a của đợt MacBook: chồng vùng với bốn hàng của đợt Mac
Studio ngay trên lộ trình và khai đứng trên hàng 13 của đợt ấy; không phép nào nói điều đó lúc chia hàng.

Kit đã có đủ dữ liệu (vùng và «đứng trên» của từng hàng) và đủ phép so (cùng phép lịch biết tệp đang dùng trong một
đợt). Thiếu đúng một lần chạy: lúc mở hay nối lại một đợt ở kho đang có đợt khác, in các cặp hàng chồng vùng và các
phụ thuộc bắc qua hai đợt, để người chia hàng dời hàng về cùng một máy hoặc biết trước cặp nào sẽ phải xếp thứ tự.

| | |
|---|---|
| Thước trước | 30 / 165 cặp hàng của hai máy chồng vùng và 6 phụ thuộc bắc qua hai máy ở Inventory, biết được từ ngày chia hàng, không ai được báo |
| Thước sau | Mỗi lần mở đợt ở kho có đợt khác in hai con số ấy; số hàng được dời máy sau khi đọc (đếm tay ở đợt đầu) |
| Giới hạn đã đo | Vùng lúc cắt chỉ đoán trúng 16 / 34 cặp chạm chung ở mã và 0 / 13 cặp của hai máy: đây là lưới thô cho phụ thuộc và cho các cặp cùng thư mục, không thay được `NM2` |
| Giá khi bật | Kho chỉ có một đợt: không in gì, không đọc gì thêm. Kho hai đợt: một lần đọc tệp lúc mở đợt |
| Đường đảo | Chỉ in, không chặn, không ghi; gỡ là xong |

### NM6 — Cắt theo độ bền: thứ nhiều hàng cắm vào đứng trước và phải giao chỗ cắm (`CL3`) — CỘNG vào luật cắt; chờ câu 6

Gốc: onehub-inventory/_acceptance/app-shell-khuon-dau-trang — hàng 1y, lần làm lại khung ứng dụng thứ ba (26/11), sửa
10 trong 40 bộ thử đã có của các màn khác.

Sáu luật cắt hôm nay xếp hàng theo dữ liệu («hàng sau đứng trên dữ liệu thật của hàng trước») và tách lớp khó đảo. Không
luật nào nói về thứ nhiều hàng cùng cắm vào. Đề xuất bốn vế, để cân ở Cổng Đáng; cả bốn chạy trên vùng mã và «đứng
trên» lượt cắt đã ghi, không thêm trường nào vào lộ trình:

1. **Hàng chồng vùng phải có thứ tự.** Hai hàng của một đợt chồng vùng mà không hàng nào đứng trên hàng kia (kể cả bắc
   cầu) thì răng cắt gắn cờ: khai thứ tự, hoặc thu hẹp vùng cho hết chồng. Luật 2 nới một ý: «đứng trên» nhận cả
   «cắm vào thứ hàng trước dựng», không chỉ «dùng dữ liệu hàng trước».
2. **Hàng nhiều hàng khác cắm vào đứng đầu khu của nó.** Răng đếm với mỗi hàng số hàng khác chồng vùng; hàng đếm cao
   nhất của một khu phải ở thượng nguồn các hàng kia. Đợt đầu của một ứng dụng mới vì thế mở bằng một lát mỏng đi suốt
   (khung, một màn, dữ liệu, đăng nhập, đưa bản lên) trước khi các hàng tính năng chạy song song: khung chỉ lộ hình
   dạng đúng khi có màn thật cắm vào.
3. **Hàng nền chung giao CHỖ CẮM, không chỉ giao hình.** Hàng mà nhiều hàng sẽ cắm vào mang một tiêu chí đo được: thêm
   một màn (một mục điều hướng, một cột của lưới) mới mà không sửa tệp nào của phần nền chung. Đây là định nghĩa đo được
   của «đã chốt», và là thứ làm tỉ lệ 14 / 36 giảm.
4. **Đổi nền chung muộn là hàng riêng, và lượt cắt nói trước giá.** Không gói đổi khung vào một hàng tính năng. Răng in
   số bộ thử đã có nằm trong vùng của hàng ấy, để người gộp PR cắt lượt thấy giá trước khi nhận.

| | |
|---|---|
| Thước trước | 12 hàng khung muộn sửa 79 bộ thử đã có (trung vị 6); 14 / 36 hàng tính năng phải sửa tệp khung; 30 / 165 cặp hàng hai máy và 8 / 21 cặp của đợt `nap-tep-1` chồng vùng không thứ tự |
| Thước sau | Số cặp chồng vùng không thứ tự của một đợt lúc cắt: 0, hoặc từng cặp có lý do ghi ở mô tả PR; tỉ lệ hàng tính năng phải sửa tệp khung, đo lại sau một đợt; số bộ thử đã có mà một hàng nền chung muộn phải sửa, so với số răng đã in lúc cắt |
| Giá khi bật | Đợt mở chậm hơn: vài hàng nền chung chạy nối tiếp trước khi mở rộng song song. Lịch có thêm cạnh «đứng trên» nên ít hàng chạy cùng lúc hơn trong một khu. Lượt cắt thêm một lần đọc cờ |
| Giá với kho khác | Kho chưa ghi vùng: răng không xét (như năm cờ vùng hiện có). Lộ trình đã cắt: chỉ hàng của đợt đang cắt mang cờ. Kho không có giao diện: luật nói về vùng mã, không nói về màn, nên áp y như vậy cho thư viện lõi hay lược đồ dữ liệu |
| Đường đảo | Cờ ở mức cảnh báo trong mốc đầu; gỡ bốn vế là sáu luật cũ nguyên vẹn |
| Chưa chắc | Vùng lúc cắt đoán sót hơn nửa (mục 2), nên vế 1 và 2 chỉ bắt được các cặp cùng thư mục; phần còn lại vẫn cần `NM2` ở Cổng Phạm vi. Ngưỡng «nhiều hàng cắm vào» là bao nhiêu: để bước thiết kế đo |

Thử trước khi dựng, không tốn mã: đợt `nap-tep-1` của Inventory đã cắt và chưa chạy; áp vế 1 bằng tay lên 8 cặp của
nó rồi so số va chạm của đợt ấy với đợt `mvp-dot-1`.

## 4. Chờ điều kiện

| Mục | Vì sao gác | Ngưỡng mở lại |
|---|---|---|
| `MP7` — lượt ghim trên máy phụ so với nhánh chính cũ | Chưa tái hiện; một chỗ của làn ghim dùng mã commit làm mốc (`repin-lane.mjs` dòng 843), chưa đọc hết. Khác bốn mục còn lại: nó nằm trên đường bình thường, vì ghim lại xảy ra đúng lúc nhánh chính vừa dời | Một lượt ghim thử trên Mac mini ngay sau khi bật `may_phu` ở `NM0`: ra khác máy chính trên cùng commit thì mở hàng |
| Bốn chỗ lệch còn lại của máy phụ (Ngoài-1, 5, 6, 9) | Chỉ lộ khi máy phụ hỏng hay áp kết quả hỏng; đếm hôm nay 0, 0, 0 vì chưa đợt nào bật | Ngưỡng ở mục 7 của `2026-12-09-hat-giong-may-cham-phu-khi-hong-va-khi-ap-ket-qua.md`, giữ nguyên |
| Lượt chấm đầy đủ trên máy phụ | Lượt chấm là nhiều tác tử trong một phiên; mở phiên trên máy phụ là một lượt gọi người mỗi lượt; phần cần trình duyệt không sang được | Sau một đợt có `may_phu`: còn đơn chấm chờ khe của máy chính quá 60 phút (đọc `do-lan.jsonl` theo `khe`) |
| Kit nhận khuôn «Bảng máy + phiếu hỏi» thành lệnh | Gói đã có lệnh tin trên kênh issue (hồ sơ `vong-mo-co-chu-giu`); nhận thêm là khuôn thứ hai. Sau `NM1` và `NM2`, phần còn phải đi giữa hai máy là 6 trong 18 phiếu (chạm tệp vùng máy kia), đóng trong 5–30 phút bằng khuôn của kho; phần này co lại nữa khi ba loại tệp chung ở mục 5 có chủ | Sau `NM2`: ≥ 1 phiếu quá hai nhịp phải gắn nhãn gọi chủ kho, hoặc ≥ 10 phiếu một tuần không thuộc thứ tự gộp |
| Hàng gộp chung MỘT làn cho mọi máy, giữ bằng một ref có điều kiện trên kho của sản phẩm (`HG2`) | Bắt cả PR không đụng nhau chờ nhau suốt lượt ghim; thêm câu hỏi «máy giữ đầu hàng chết thì ai phá» | Sau `NM2`: ≥ 1 lần hai PR đụng nhau cùng lọt vào nhánh chính làm đỏ ô bắt buộc, hoặc ≥ 1 lượt ghim đầu hàng bị máy kia làm cũ dù thứ tự đã chốt |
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

## 6. Câu hỏi cho chủ kho

Chủ kho trả lời ngày 10/12 cho thứ tự năm bước ở đầu mục 3: «Tôi đồng ý», kèm một câu hỏi mới về khâu cắt lượt (câu 6).

| # | Câu | Khuyến nghị | Chủ kho |
|---|---|---|---|
| 1 | Ai giữ thứ tự gộp khi nhiều máy, nhiều đợt | Kit giữ, không dựng hàng chung một làn: PR không đụng nhau gộp ngay, script dừng gộp khi nhánh chính đỏ ô bắt buộc, chỉ các hàng đụng nhau mới có thứ tự (`NM2`); làm sau `NM0`. Không chuyển kho sang tổ chức, không mua gói Team vì việc này | đồng ý 10/12 |
| 2 | Khoá chấm cấp máy giữa hai đợt | Hàng chờ theo giờ xin (`NM3`) | đồng ý 10/12 |
| 3 | Máy mở rộng | Bật ba khoá ở Inventory và đo trước (`NM0`); thử `MP7` ngay lượt đầu; bốn chỗ lệch còn lại và lượt chấm đầy đủ trên máy phụ: gác theo ngưỡng | đồng ý 10/12 |
| 4 | Máy độc lập | Không nhận khuôn phiếu hỏi thành lệnh lúc này; hàng chờ hàng của máy kia tự vào đợt (`NM1`) | đồng ý 10/12 |
| 5 | Cùng bản kit trên mọi máy | Thêm một tiêu chí vào `KM1`: kiểm ở bốn điểm dùng, cờ vàng, không chặn (`NM4`) | đồng ý 10/12 |
| 6 | Gốc ở khâu cắt lượt: có nguyên tắc nào giải từ đó | Một nguyên tắc: chỗ hai hàng cùng ghi phải có đúng một chủ, định ở lúc sớm nhất đã đủ tin, không thương lượng sau chữ ký. Ba chỗ áp, theo lợi trên giá: (a) ba loại tệp mọi hàng đều sửa có chủ ở Inventory (mục 5); (b) thứ tự giữa hai hàng đụng nhau chốt ở Cổng Phạm vi, vùng thật đọc được từ máy kia (nửa đầu của `NM2`); (c) soi chéo đợt lúc mở đợt (`NM5`); (d) cắt theo độ bền: thứ nhiều hàng cắm vào đứng trước và phải giao chỗ cắm (`NM6`). Đưa (a) lên bước 1 cùng `NM0`, (c) vào bước 2, (d) thử tay trên đợt `nap-tep-1` rồi mới mở vòng | chờ |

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
