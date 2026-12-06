---
schema_version: 1
slug: premerge-nhu-ci-truoc-khi-mo-pr
feature: Chạy lưới trước-merge đúng như CI — trên cây đã gộp nhánh chính, có base — TRƯỚC khi mở PR, để CI không là nơi đầu tiên phát hiện
owner: phanlemanh@gmail.com
stage: decided              # discovery | decided | archived
decision: build         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-06T05:21:25Z     # ISO UTC
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
lo_trinh_ma: C2
lo_trinh_tep: docs/plans/lo-trinh-kit.json
---

## Vấn đề & ai gặp

Gốc: acceptance-gate-kit/_acceptance/ma-so-quyet-dinh-duy-nhat — hồ sơ đi trong PR #168 (gộp 11/09), ba lượt push đỏ ở check gate

PR #168 (gộp 11/09/2026 `6aec9c12`) có **3 lượt push đỏ ở check `gate`** mà cả ba
đều đo được tại máy trước khi push nếu máy chạy đúng như CI:

| Push | CI đỏ vì | Vì sao máy không thấy trước |
|---|---|---|
| `b3dbe723` | t1-escape: PR chạm engine mà không mang `_acceptance/<slug>/` | PR mở mà chưa chạy `pre-merge-check.sh --base origin/main` |
| `1498b35f` | bằng chứng cũ trên CÂY MERGE (main vừa có mốc 2.11.0) + `tests` đỏ P122/P126/RT13 | chạy lưới trên cây nhánh, không trên cây gộp main; suite plugins không chạy lại sau khi hồ sơ đổi trạng thái |
| `944dce5f` | hồ sơ đã ký bị kéo vào phạm vi diff, pin cũ lộ | bước "không --base" của `gate.yml` thật ra lấy base qua env `PRE_MERGE_BASE`; chạy trần tại máy ra ~62 vi phạm nợ toàn kho nên tín hiệu thật bị chìm; và `cmd | tail` nuốt mã thoát nên push lọt |

Mỗi lượt đỏ tốn một vòng CI, một lần Auto-fix đánh thức phiên, và một lần hồ sơ
phải dựng/ghim lại SAU khi code xong. **Người trả giá:** owner (thời gian
làm-xong→quyết-được của luật (c) kéo dài) và mọi repo tiêu thụ có agent mở PR theo
cùng nếp.

**Trace:** nguyên tố 2 (bằng chứng không tự dối — lưới máy phải chạy trên đúng cây
sẽ được gộp) và đảo-rẻ của nguyên tố 3. **Mở dưới luật nới 07/09/2026** (vế «không
CỘNG» tạm ngưng): ô này CỘNG một bước kiểm trước khi mở PR; phải trả bằng số lượt
CI đỏ giảm, và không được thêm lượt gọi người nào.

### Ca kho tiêu thụ — Inventory PR #185 (đo 05/12/2026)

Nhánh `claude/trong-chan-khung-chu-trinh-duyet` của `onehub-inventory`, kit `v3.5.0`
(chưa có TC10), hồ sơ `trong-chan-khung-chu-trinh-duyet`. 15 lượt CI trong một
ngày, 11 đỏ và 4 bị huỷ vì lần đẩy sau đè lên. Đọc từ log của từng lượt:

| Đỏ ở | Số lượt | Lớp | Lưới tại máy có đổi gì? |
|---|---|---|---|
| `gate` — hồ sơ `approved`/`implemented`, chưa có báo cáo bằng chứng | 3 | dở theo thiết kế (vòng chưa chấm) | không — in ra, để đẩy đi |
| `gate` — `verdict=REJECT` | 3 | dở theo thiết kế (vòng còn đỏ) | không |
| `gate` — hạng T2 chạm `t3_paths`, chưa có chữ ký người | 1 | dở theo thiết kế (chờ ký Cổng Bằng chứng) | không |
| `gate` — báo cáo PASS không qua thanh bằng chứng (`L2 SUBSTANCE`, verifier `ui-check`), lượt 47495009089 | 1 | **tránh được** | có — chặn trước khi đẩy |
| `quick` (bài đơn vị của kho) | 2, một lượt trùng dòng trên | ngoài lưới | không — lưới không chạy bài của kho |
| `e2e-db` (bài trình duyệt có đăng nhập), 65 và 80 phút | 2 | ngoài lưới | không |

Hai điều ca này thêm vào số của kho kit:

- **Tỉ lệ cùng cỡ:** 1 trên 8 lượt đỏ ở `gate` là tránh được (kit: 12 trên 52). Phần
  lớn lượt đỏ ở `gate` là trạng thái dở theo thiết kế, ở kho tiêu thụ cũng vậy.
- **Ba lớp bị chặn chưa phải danh sách đóng:** lớp «báo cáo PASS không qua thanh bằng
  chứng» không nằm trong ba lớp đã kê (bằng chứng cũ · `approved_by` trống làn V · PR
  thiếu hồ sơ).

Giới hạn của ca: một PR, một ngày, một kho; chưa đo cây gộp tại máy cho 8 lượt này như
đã làm ở giả định 1.

## Giả định chốt sinh tử

| # | Giả định | Nếu sai thì | Phép thử rẻ nhất | Trạng thái |
|---|---|---|---|---|
| 1 | Dựng cây gộp nhánh chính tại máy (worktree tạm hoặc `git merge-tree`) rồi chạy `PRE_MERGE_BASE=<base>` cho kết quả trùng CI | Lưới máy xanh mà CI vẫn đỏ — thêm một bước vô ích | Chạy lại đúng ba push đỏ của PR #168 qua bước mới, so với log CI đã lưu | **SỐNG (đo 04/12/2026)** — thay ba push của #168 bằng mẫu rộng hơn: mọi lượt `gate` sự kiện PR 18/11→04/12 (58 PR, 138 lượt). Dựng đúng cây gộp CI đã checkout (cặp sha trong dòng «Merge <head> into <base>» của log), chạy hai bước như `gate.yml`. Đỏ: 52/52 máy cũng đỏ, tập dòng VIOLATION **trùng hệt** CI · xanh: 86/86 máy cũng xanh · 0 lỗi hạ tầng, 0 xung đột gộp. Đối chứng của bộ so: ghép lệch cặp (lượt i với phát lại của lượt i+1) chỉ khớp 7/52 — đều là hai lượt liền nhau cùng nhánh, cùng lỗi |
| 2 | Chi phí bước mới (lưới ~vài giây; suite trên cây gộp ~10 phút) nhỏ hơn một vòng CI đỏ | Người/agent bỏ qua bước vì chậm | Đo thời gian thật trên kit và một repo tiêu thụ | **SỐNG cho lưới, CHẾT cho suite (đo 05/12/2026)** — đo trên cây gộp dựng như CI, máy đang tải 13–29 trên 14 lõi (điều kiện thật khi nhiều phiên chạy). **Lưới kit** (PR #85 gộp vào `78f52224`, 5 lượt nối đuôi): thật 87–141 giây, trung vị 122; CPU 96–119 giây, ~45 % là thời gian hệ thống (dựng tiến trình git/node cho từng hồ sơ). **Lưới crm** (#625, 396 hồ sơ, 3 lượt): thật 111–170 giây, trung vị 145; CPU trung vị 146. Ước «vài giây» sai một bậc: thật là 1,5–3 phút. **Suite kit**: 13 mảnh CI cộng nối đuôi ~54 phút (mảnh chậm nhất trung vị 7,6′; cả workflow trung vị 60 phút máy CI/lượt, 140 lượt 18/11→04/12) — ước «~10 phút» sai, và không cần: cả 12 lượt đỏ tránh được đều ở job `gate`, không lượt nào cần suite. **Cán cân (kit, 18/11→04/12):** chạy lưới mỗi lần đẩy = 140 × ~2 phút ≈ 4,7 giờ phiên chờ; đổi lại bỏ 12 lượt đỏ tránh được — mỗi lượt tốn ≥7,8 phút chờ CI + 60 phút máy CI + một lần đánh thức phiên, và tổng **16,2 giờ** từ đỏ tới xanh kế (từng lượt 0,2–2,7). Tính theo lượt: ~23 phút lưới tại máy cho mỗi lượt đỏ tránh được, so trung vị 1,3 giờ đỏ→xanh. crm: 30/51 lượt PR từ 01/11 đỏ, cả 30 ở job `acceptance gate` (trung vị 3,8′) — chưa tách tránh được / theo thiết kế |
| 3 | Chỗ gắn bước là S5 SHIP của feature-loop (và lối tắt tạo PR của máy) là đủ phủ | PR mở bằng đường khác vẫn lọt | Kê mọi đường tạo PR trong SKILL/commands | **CHẾT (đo 05/12/2026)** — kit có bốn đường mở PR: `pr-san-sang.mjs` lúc trình thẻ Cổng Bằng chứng (đường máy duy nhất, chỉ xét bằng chứng cũ của CHÍNH vòng, trên cây nhánh) · S5 khi chưa có PR (giao `superpowers:finishing-a-development-branch`, không kiểm gì) · `signoff` trong đợt («mở theo quy trình kho») · `scope-slice` bước 4 (chạy răng lộ trình, không chạy lưới). Ngoài kit: phiên giám sát, hạt giống, tài liệu mở PR tay. Thực tế 18/11→04/12: **7/61 PR** đi đường máy; 24 PR mang hợp đồng mà mở đường khác; 30 PR không có vòng. 12 lượt đỏ tránh được rơi vào: đường máy 1 · có hợp đồng mở tay 9 · không vòng 2. Hai điều khiến gắn ở S5 không đủ dù có phủ mọi đường: **6/12 lượt đỏ ở push thứ 2–3** của PR đã mở (gồm lượt duy nhất ở đường máy, #73 push 3), và **3/12 lượt là bằng chứng cũ của hồ sơ KHÁC** vòng của PR (vật trong diff chạm `paths` của hồ sơ đã ký) — phép xét theo một slug không thấy được |

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: [đề xuất] trong cửa sổ phát hành kế, bao nhiêu PR của kit có lượt push đỏ ở `gate` mà lỗi đo được bằng lưới tại máy trên cây gộp?
- Kết quả nào là SỐNG: [đề xuất] 0 lượt đỏ loại đó trên mọi PR mở sau bản phát hành chứa bước mới; bước chạy mã thoát thật của script (không qua pipe); 0 lượt gọi người thêm
- Kết quả nào là CHẾT: [đề xuất] ≥1 lượt đỏ loại đó mà bước mới đã chạy xanh (bước không trùng CI); hoặc bước làm tăng lượt gọi người
- [đề xuất sau đo 04/12] **Thu hẹp «loại đó»:** cả 52 lượt đỏ đều đo được tại máy, nhưng chỉ **12 lượt / 7 PR** là bất ngờ tránh được (8 bằng chứng cũ · 1 cũ kèm chờ ký · 2 `approved_by` trống làn V · 1 PR thiếu hồ sơ). 40 lượt còn lại là trạng thái dở THEO THIẾT KẾ — PR mở khi vòng chưa chấm xong (24) hoặc đang chờ chữ ký Cổng Bằng chứng (16) — đỏ là đúng, bước mới không được tính chúng. Cả 12 lượt tránh được đều sinh từ commit vừa đẩy, **không lượt nào** do nhánh chính đổi dưới chân (cùng head, base đổi: 0) — nên chạy một lần trước mỗi push là phủ đủ. Mỗi lượt tốn 0,2–2,7 giờ tới lượt xanh kế.
- [đề xuất sau đo 05/12] **Chỗ gắn phải là MỖI LẦN ĐẨY, ở MỌI phiên, chạy lưới TOÀN KHO** — không phải một bước của S5. Dạng đúng tầng là vật-máy-giữ (móc trước-khi-đẩy của git, hay móc công cụ của phiên trên `git push`) thay vì dặn bằng lời trong SKILL. Đó là một CỘNG — owner quyết ở Cổng Đáng, kèm giá ~80 giây mỗi lần đẩy (giả định 2).
- [đề xuất sau đo 05/12, giả định 2] **Bước chỉ chạy LƯỚI, không chạy suite; và chỉ CHẶN ba lớp tránh được** — bằng chứng cũ, `approved_by` trống làn V, PR thiếu hồ sơ — còn lớp dở theo thiết kế (vòng chưa chấm, chờ ký Cổng Bằng chứng: 40/52 lượt đỏ) thì in ra mà để đẩy đi. Chặn cả lớp ấy là khoá mọi PR đang dở, đẩy lượt gọi người lên. Giá ~2 phút mỗi lần đẩy ở kit, ~2,5 phút ở crm.
- [đề xuất sau ca Inventory 05/12] **Lớp bị chặn định nghĩa theo «lưới đỏ mà hồ sơ không ở trạng thái dở theo thiết kế», không theo danh sách ba tên** — ca PR #185 lộ lớp thứ tư. Và **thời điểm mở vòng: sau khi Mốc D (TC10) vào một kho tiêu thụ** — TC10 đẩy nhánh cuối S3 khi vòng chưa chấm, nên số lượt `gate` đỏ theo thiết kế sẽ đổi; số nền trước–sau phải đo trên kho đang chạy TC10. Hàng C2 của lộ trình giữ thứ tự ấy.
- Timebox: …

## Kết quả prototype

## Nguồn ngoài & phạm vi kế thừa

| Món vật liệu | Nguồn (đường dẫn/tên gói) | Phân loại | Kế thừa? | Người ký |
|---|---|---|---|---|
| (không có vật liệu ngoài kho) | — | — | — | — |

## Cổng 0

- **decision = build** (hạng T2, kho tự bật bằng khoá) — chủ kho gõ ở phiên của vòng 06/12, nguyên văn: «Cổng Đáng premerge-nhu-ci-truoc-khi-mo-pr: decision=build · hạng T2, kho tự bật bằng khoá · ngưỡng: sống = 0 lượt đỏ tránh được ở gate trên PR kit sau mốc chứa móc; chết = ≥1 lượt như vậy mà móc đã chạy xanh, hoặc thêm lượt gọi người · C2 dùng suất vòng của cửa sổ sau Mốc D, TC8 chờ mốc sau». Đây là chữ ký đích danh của luật CỘNG cho một móc trước-khi-đẩy. Căn cứ: giả định 1 sống (đo 04/12), giá ở giả định 2 (đo 05/12), ca Inventory PR #185.
- **Thứ tự với TC8 (chủ kho quyết cùng chữ ký):** C2 dùng suất vòng của cửa sổ sau Mốc D theo luật chiều rộng (b); TC8 chờ mốc sau.
- **disposition = —** Không có bản mẫu.
- **Ngưỡng UAT chốt cùng lúc ký:** SỐNG = 0 lượt đỏ tránh được ở `gate` trên PR của kho kit mở sau mốc phát hành chứa móc. CHẾT = ≥1 lượt đỏ tránh được mà móc đã chạy xanh trên cùng lần đẩy, hoặc móc làm tăng lượt gọi người.

## Thước đo thành công → ứng viên criterion

- Số lượt push đỏ ở `gate` mỗi PR do lỗi đo-được-tại-máy = 0 (đếm từ lịch sử check của PR).
- Thời gian làm-xong→quyết-được mỗi vòng giảm so với PR #168 (dòng số (c) của mốc).

## Out of scope từ khám phá

- Không đổi `gate.yml` hay luật trong `pre-merge-check.sh` (luật additive-only; lưới đã đúng — cái thiếu là chạy nó sớm, trên đúng cây).
- Không bắt chạy trọn bốn suite trước mọi PR nếu đo được là quá chậm — quyết ở Cổng Đáng theo số của giả định 2.
- Không gộp với ô «gỡ RT13 khỏi việc sửa hồ sơ đã ký» (đề xuất 3 của owner chưa mở) — hai lớp khác nhau.
