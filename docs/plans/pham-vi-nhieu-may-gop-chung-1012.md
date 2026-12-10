# Bản phạm vi — kit trên nhiều máy, gộp chung một nhánh chính (đợt phạm vi `nhieu-may-gop-chung-1012`)

**Trạng thái: đề xuất, năm câu ở cuối tệp CHỜ chủ kho trả lời.** Chủ kho gọi tên ba nhu cầu ngày 10/12/2026: kit chạy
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

**Trạng thái ba khoá đã giao ở 3.7.0, tại Inventory** (ba tệp `docs/plan/dot-*/dieu-phoi.config.json` và
`_acceptance/config.yaml` trên `origin/main`; kho ghim `v3.7.0` ở cả `.claude/settings.json` lẫn `KIT_TAG` của CI):

| Khoá | Trạng thái |
|---|---|
| Ghim lại theo phần đổi (`risk_tiers.stale_scope: paths`) | **đã bật** từ 28/11 |
| Chỉ ghim lại khi đứng đầu hàng gộp (`ghim_lai_chi_dau_hang_gop`) | chưa khai ở đợt nào |
| Máy chấm phụ (`may_phu`) | chưa khai ở đợt nào; Mac mini đang dùng bằng tay (quyết định 0073) |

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

## 3. Hàng đề xuất

Thứ tự dưới đây là thứ tự làm. `NM0` không sửa kit. `NM2` là CỘNG lớn nhất và đứng trên số đo của `NM0`.

### NM0 — Bật hai khoá đã giao ở đợt studio của Inventory, đo một đợt (việc của kho, không sửa kit)

Gốc: onehub-inventory/_acceptance/lich-su-muc-thue-phi — hàng ghim lại năm lần, 251 phút, trong 18 giờ chờ gộp
(`docs/plans/2026-12-08-hat-giong-ghim-ngay-truoc-gop.md` mục 1).

| | |
|---|---|
| Làm gì | Thêm `ghim_lai_chi_dau_hang_gop: true` và khối `may_phu` vào `docs/plan/dot-studio/dieu-phoi.config.json` |
| Thước trước | Đợt studio 06–08/12: 13 lượt ghim sau chữ ký, 693 phút trên năm hàng; ghim vì nhánh chính dời chiếm 46 % số phút chạy lại (922 / 2 000) |
| Thước sau | Số lượt ghim sau ký mỗi hàng (kỳ vọng ≤ 1; cận trên tiết kiệm 382 phút); phút khoá `s4` của máy chính do ghim lại (kỳ vọng về gần 0 khi máy phụ sống); **và số lượt ghim đầu hàng bị làm cũ vì máy kia gộp giữa lượt** — đây là thước trước của `NM2` |
| Đọc ở đâu | `do-lan.jsonl` theo `khe` và `may`; `su-kien.jsonl` dòng `cap` có `don: ghim-lai`; giờ gộp PR của máy kia trên GitHub |
| Giá khi bật | Hàng đầu giữ khoá gộp suốt lượt ghim (30–90 phút), các hàng sau trong đợt chờ; Mac mini phải có đúng bản gói 3.7.0 (cài tay, phạm vi người dùng); bước vệ sinh cất tạm tệp `.env*` không do git theo dõi |
| Đường đảo | Xoá hai dòng cấu hình; không dữ liệu nào đổi dạng |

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

### NM2 — Hàng gộp chung giữa các máy, máy giữ (`HG1`, `HG2`; nối H14 và H10 của lộ trình) — CỘNG

Gốc: onehub-inventory/_acceptance/lich-su-muc-thue-phi — PR #208, có mặt ở 5 trong 6 phiếu thương lượng thứ tự gộp
giữa hai máy (#231, #233, #239, #241, #243).

Hình dạng đề xuất, để cân ở Cổng Đáng:
- **Không có bên điều phối trung tâm.** Thứ tự nằm ở MỘT ref trên chính kho của sản phẩm, cập nhật bằng lần đẩy có điều
  kiện (máy chủ git so mã commit cũ, chỉ một máy thắng). Một tiến trình trung tâm là một máy phải thức và một điểm
  hỏng; ref thì không ngủ.
- **Bên giữ hàng là script**, chính bộ phát lịch đã chạy nền ở mỗi đợt: nó chỉ cấp khoá gộp của đợt khi đợt đứng đầu
  hàng chung, và trả chỗ khi lệnh gộp xong. Mô hình chỉ vào cuộc ở ngoại lệ (xung đột, lượt ghim đỏ).
- **Là hàng chờ có thứ tự, không chỉ là khoá.** Khoá trần lặp lại đúng khe của `KC1`: ai tới trước thì được.
- **Ghim lại đứng ở đầu hàng chung**, dưới chỗ đang giữ, nên nhánh chính không dời giữa lượt ghim và lần gộp.
- **Bật theo lựa chọn** bằng một khoá cấu hình của gói đợt; vắng = như hôm nay.

| | |
|---|---|
| Thước trước | 6 trong 18 phiếu hỏi của bốn ngày là thương lượng thứ tự gộp, một phiếu dài 100 bình luận; số lượt ghim đầu hàng bị máy kia làm cũ: chưa đo, lấy từ `NM0` |
| Thước sau | 0 phiếu thứ tự gộp; 0 lượt ghim đầu hàng bị làm cũ vì một lần gộp của máy kia; phút chờ chỗ trong hàng chung mỗi lần gộp (số mới, phải nhỏ hơn phần ghim tiết kiệm được) |
| Giá khi bật | Mỗi nhịp bộ phát lịch đọc ref một lần, mỗi lần gộp đẩy ref hai lần; máy đứng đầu giữ hàng suốt lượt ghim nên máy kia chờ; mọi máy phải chạy cùng bản gói (nối `BK1`) |
| Giá với kho không bật | Không: khoá vắng thì không đọc, không đẩy ref nào |
| Đường đảo | Xoá khoá cấu hình và xoá ref; mỗi PR vẫn qua đúng phép xét gộp hiện có |
| Điều chỉ chủ kho quyết ở Cổng Đáng | Máy giữ đầu hàng chết hay quên nhả: máy kia tự thu hồi sau hạn, hay chỉ báo chủ kho (luật khoá cũ của kit là «không tự phá») |

Điều kiện mở vòng: `NM0` đã chạy một đợt và có số «lượt ghim đầu hàng bị máy kia làm cũ».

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

## 4. Chờ điều kiện

| Mục | Vì sao gác | Ngưỡng mở lại |
|---|---|---|
| `MP7` — lượt ghim trên máy phụ so với nhánh chính cũ | Chưa tái hiện; một chỗ của làn ghim dùng mã commit làm mốc (`repin-lane.mjs` dòng 843), chưa đọc hết. Khác bốn mục còn lại: nó nằm trên đường bình thường, vì ghim lại xảy ra đúng lúc nhánh chính vừa dời | Một lượt ghim thử trên Mac mini ngay sau khi bật `may_phu` ở `NM0`: ra khác máy chính trên cùng commit thì mở hàng |
| Bốn chỗ lệch còn lại của máy phụ (Ngoài-1, 5, 6, 9) | Chỉ lộ khi máy phụ hỏng hay áp kết quả hỏng; đếm hôm nay 0, 0, 0 vì chưa đợt nào bật | Ngưỡng ở mục 7 của `2026-12-09-hat-giong-may-cham-phu-khi-hong-va-khi-ap-ket-qua.md`, giữ nguyên |
| Lượt chấm đầy đủ trên máy phụ | Lượt chấm là nhiều tác tử trong một phiên; mở phiên trên máy phụ là một lượt gọi người mỗi lượt; phần cần trình duyệt không sang được | Sau một đợt có `may_phu`: còn đơn chấm chờ khe của máy chính quá 60 phút (đọc `do-lan.jsonl` theo `khe`) |
| Kit nhận khuôn «Bảng máy + phiếu hỏi» thành lệnh | Gói đã có lệnh tin trên kênh issue (hồ sơ `vong-mo-co-chu-giu`); nhận thêm là khuôn thứ hai. Sau `NM1` và `NM2`, phần còn phải đi giữa hai máy là 6 trong 18 phiếu (chạm tệp vùng máy kia), đóng trong 5–30 phút bằng khuôn của kho | Sau `NM2`: ≥ 1 phiếu quá hai nhịp phải gắn nhãn gọi chủ kho, hoặc ≥ 10 phiếu một tuần không thuộc thứ tự gộp |
| Kho git làm hộp thư; A2A | Hạt giống 13/10, ngưỡng đếm thiệt hại chưa chạm | Giữ nguyên ngưỡng của hạt giống |
| Chuyển kho sang một tổ chức GitHub (hàng chờ gộp của GitHub), mua gói Team (Claude Ship) | Khó đảo hoặc tốn tiền, và không thứ nào giữ thứ tự gộp kèm lượt ghim lại (mục 2) | Chủ kho gọi tên |

Máy mở rộng không cần kênh: máy phụ là tài nguyên, không là tác nhân; mọi lần đẩy lên GitHub vẫn do máy chính.

## 5. Ra khỏi kho (việc của người và của kho tiêu thụ, không vào lộ trình kit)

- Bật hai khoá ở đợt studio của Inventory (`NM0`) — một PR cấu hình ở Inventory.
- Chẩn đoán vì sao ô `e2e` đỏ trên nhánh chính của Inventory suốt 06–10/12, và ai đọc lưới ấy khi hai máy cùng gộp.
- Số migration kế tiếp đang giữ chỗ bằng phiếu hỏi (4 trong 18 phiếu): tài nguyên dùng chung của riêng Inventory, sửa ở
  kho ấy (luật 3 của gói đợt).
- Giữ «nhánh phải mới nhất» ở trạng thái tắt: bật thì mỗi lần nhánh chính dời mọi PR chạy lại CI, và lối gộp «không
  trùng tệp» của gói mất tác dụng. Quyết định 0067 của Inventory để ngỏ câu này.

## 6. Năm câu chờ chủ kho

| # | Câu | Khuyến nghị | Chủ kho |
|---|---|---|---|
| 1 | Ai giữ thứ tự gộp khi nhiều máy, nhiều đợt | Kit giữ bằng một ref có điều kiện trên kho của sản phẩm (`NM2`), script giữ, ghim lại ở đầu hàng; làm sau `NM0` và `NM1` | chờ |
| 2 | Khoá chấm cấp máy giữa hai đợt | Hàng chờ theo giờ xin (`NM3`) | chờ |
| 3 | Máy mở rộng | Bật ở Inventory và đo trước (`NM0`); thử `MP7` ngay lượt đầu; bốn chỗ lệch còn lại và lượt chấm đầy đủ trên máy phụ: gác theo ngưỡng | chờ |
| 4 | Máy độc lập | Không nhận khuôn phiếu hỏi thành lệnh lúc này; đo lại sau `NM2` | chờ |
| 5 | Cùng bản kit trên mọi máy | Thêm một tiêu chí vào `KM1`: kiểm ở bốn điểm dùng, cờ vàng, không chặn (`NM4`) | chờ |

## Giới hạn của số đo

- Phiếu hỏi phân loại theo tiêu đề. Thân phiếu và 100 bình luận của #243 chưa đọc.
- Sổ đợt studio nằm ở Mac Studio; phiên này chạy trên MacBook Pro nên số của đợt studio lấy lại từ hai hạt giống 08/12.
- CI đỏ trên nhánh chính của Inventory chưa chẩn đoán; không được đọc thành «hai máy gộp đè nhau».
- Điều kiện dùng hàng chờ gộp của GitHub đọc từ tài liệu, chưa thử trên kho.
- crm chưa đo lại: kho ấy chưa chạy hai máy từ khi có lệnh gộp.
