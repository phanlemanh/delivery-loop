---
schema_version: 1
feature: Phát hành kit 3.5.0 — Mốc C, mang ba hồ sơ được ký sau thẻ v3.4.0 của đợt moc-c-0212 (TC9 bộ test im trước hồ sơ của vòng, NV2 đường nền một lần cho một commit, TC7 lượt chấm không chạy lại điều đã biết) tới kho tiêu thụ; chiến dịch ghim lại của mốc; ghi chú phát hành nói thẳng lỗ đã biết của carry_inputs
slug: release-3-5-0
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: 5 tệp khai + câu khớp-phiên-bản của GUIDE + CHANGELOG + lộ trình + hồ sơ mốc + sổ chạy và báo cáo của hồ sơ được ghim lại + bản đồ — KHÔNG dính t3_paths
surfaces: [cli]
status: signed-off
approved_by: Phan Le Manh
approved_at: 2026-12-03
---

# Acceptance Contract: release-3-5-0

## Context

**Lời giao:** chủ kho gõ «Cắt Mốc C» ở phiên giám sát đợt `moc-c-0212` sau khi đợt đóng (03/12/2026 08:07Z, «đóng đợt:
duyệt») và chọn chạy ở phiên riêng này. Mục mốc trên lộ trình: `docs/plans/lo-trinh-kit.json`, mốc «Mốc C (số đặt lúc
cắt)», hàng TC9 · TC7 · NV2, ngày ước 11/12, kho nhận do chủ kho quyết ở Cổng Phạm vi của mốc. Lời mở phiên không phải lời
duyệt cổng nào.

**Nền:** gốc vòng `dc775d65` (đỉnh nhánh chính, gộp PR #81). CI push trên `dc775d65` xanh cả năm job (run `47059022791`,
đo 03/12 08:45Z) — vòng không cắt trên nền đỏ. Không còn đợt Điều phối nào chạy, nên không có khoá điều phối.

**Kho tiêu thụ** (đo 03/12 trên nhánh chính từng kho, `so-lieu.md`): `onehub-inventory` ghim `v3.4.0` từ `153564c4`
(02/12) — Mốc B ĐÃ được một kho nhận; `crm` ghim `v3.3.0`; `onehub-quy-hang` ghim `v3.0.0`. Vòng này KHÔNG đụng kho tiêu
thụ nào.

**Cửa sổ này có gì** — suy từ kho bằng quan hệ (AC-3), không chép tay. **Ba hồ sơ được ký** sau thẻ `v3.4.0`
(`a31a44a7`), một do máy thông làn V, hai do chủ kho ký:

| Hồ sơ | Hàng | PR · commit gộp | Trạng thái | Gói có tệp đổi |
|---|---|---|---|---|
| `bo-test-im-truoc-ho-so-cua-vong` (T2) | TC9 | #80 · `d2c4bacb` | `machine-cleared` | — (chỉ bộ test của kho kit) |
| `duong-nen-mot-lan-cho-mot-commit` (T2) | NV2 | #79 · `ae30772f` | `signed-off` | `acceptance-gate`, `feature-loop` |
| `luot-cham-khong-chay-lai-dieu-da-biet` (T2) | TC7 | #81 · `dc775d65` | `signed-off` | `acceptance-gate`, `feature-loop` |

Hai PR khác gộp trong cửa sổ không mang hồ sơ được ký: #77 (chuẩn bị đợt) và #78 (ô Cổng Đáng của đợt) — chỉ tài liệu và hồ
sơ. So thẻ `v3.4.0` với đỉnh `dc775d65`: `acceptance-gate` đổi 4 tệp, `feature-loop` 5; `dispatch`, `roadmap`,
`knowledge`, `diagram-design` không đổi.

**Hai PR hạt giống còn mở lúc mở vòng** (đo 03/12 08:42Z): #82 (hạt giống cho Ngoài-1 của TC7) và #83 (hai hạt giống của
đợt). Cả hai chỉ thêm tài liệu hay chữ hồ sơ, không chạm `plugins/`. Vòng KHÔNG chạm hai nhánh ấy. Gộp trước khi PR mốc gộp
→ hạt giống vào trước mốc: nhánh mốc gộp nhánh chính vào, không ghim lại (`docs/**` thuộc `t1_skip_globs`, tệp hồ sơ là vật
hồ sơ), thẻ vẫn gắn commit gộp PR mốc. Gộp sau → vào sau mốc. Bản ghi cuối nằm ở dòng «Kho nhận» của mục CHANGELOG.
- **#82 đã gộp giữa vòng** (`28e63d6c`, 03/12, trước Cổng Phạm vi): thêm `docs/plans/2026-12-03-hat-giong-mang-sang-giu-ma-mong-doi.md`
  và một dòng Notes trỏ hạt giống ấy trong hợp đồng TC7 — **vào TRƯỚC mốc**. Nhánh mốc đã gộp nhánh chính vào, không ghim lại.
- **#83 còn mở** lúc trình Cổng Phạm vi: hai hạt giống `docs/plans/` và một dòng trong `_acceptance/o-chi-mo-khi-co-neo-ngoai/opportunity.md`.

**Vật của mốc** (trên nền `dc775d65`):

1. Năm gói `acceptance-gate`, `feature-loop`, `dispatch`, `roadmap`, `knowledge` lên số mốc; `diagram-design` giữ `3.0.0`.
   Luật đánh số là ca vĩnh viễn P200: năm gói lõi CÙNG một số, nên `dispatch`, `roadmap` và `knowledge` lên số dù thư mục
   không đổi. Mô tả hai gói lõi đổi mục của số mới; câu «Khớp phiên bản» của GUIDE đổi theo.
2. Mục mới của `CHANGELOG.md`: đổi gì, ai bị ảnh hưởng, kho tiêu thụ làm gì khi nhận, lớp chép CI, giới hạn đã khai (kể cả
   lỗ đã biết của `carry_inputs` cùng đường lui), năm dòng số, dòng «khoá đã phát hành: k/N kho bật», dự báo, điều kiện tin
   cậy, dòng hiệu chuẩn — một nguồn, hồ sơ không chép lại.
3. **Chiến dịch ghim lại của mốc** (GUIDE mục 7.1): một làn máy `--tung-ho-so` tại commit đã nâng số cho mười bốn hồ sơ
   (danh sách và lý do chọn ở Notes «Kế hoạch chiến dịch ghim lại») (AC-7). Hồ sơ không ghim được: nêu tên và lý do ở Notes.
4. Mục Mốc C trên `docs/plans/lo-trinh-kit.json` mang số và ngày thật; `PRODUCT-MAP.md` và `LO-TRINH.html` vẽ lại bằng máy.
5. Hồ sơ này với `chay.sh` (bản của release-3-4-0; nhóm `goi-doi` so BA gói chỉ đổi số — Notes), gọi lại `lop-chep-doi.sh`
   (release-3-1-0) với mốc `v3.4.0`, và nhóm `ghim-lai` (vị từ «bằng chứng còn mới» sẵn có của kit); dòng 1 của luật (c)
   đo bằng `do-dong-1.sh` của hồ sơ release-3-1-1 (kết quả `do-dong-1.md`); nguồn đếm năm dòng ở `so-lieu.md`.

Số đề xuất **3.5.0** (minor — Hỏi-1): cửa sổ thêm bề mặt mới, cả bốn bật theo lựa chọn — khoá
`feature_loop.duong_nen_doc_lai` (NV2), `feature_loop.suite_paths` và `feature_loop.suites_after_evals` (TC7), trường eval
`carry_inputs` (TC7); kho không khai chạy như bản trước (AC-5 của NV2, AC-7 của TC7). Không gỡ bề mặt nào, không đổi khuôn
hồ sơ. Các đổi hành vi không qua khoá (tệp nền «đang đo» của NV2) khai ở Notes «Cân trên mọi kho».

Source input: `git log v3.4.0..origin/main --first-parent` · nếp phát hành `_acceptance/release-3-4-0/` · Notes, sổ quyết
định và `review-findings.md` của ba hồ sơ trong cửa sổ · báo cáo đợt `moc-c-0212` (thư mục đợt không vào git — số chép vào
`so-lieu.md`).

## Criteria

Mọi lệnh `chay.sh <nhóm>` đo ở HEAD: thẻ `v<số>` gắn vào commit gộp PR mốc (Notes «Thẻ gắn vào đâu»).

- AC-1: Given cây đã sửa, When chạy vùng 3 của suite plugins (ca vĩnh viễn P200), Then lệnh thoát 0 — P200 đòi năm gói lõi mang CÙNG một số hợp semver, `diagram-design` hợp semver, mô tả `acceptance-gate` có mục của đúng số ấy, mục ấy của `feature-loop` tự khai cặp `acceptance-gate >= <số>`, và câu «Khớp phiên bản» của GUIDE dựng từ số trong tệp khai.
- AC-2: Given cây đã sửa, When chạy mọi lệnh suite của lượt chấm (`feature_loop.suite_keys`: bốn mảnh scripts, hooks, ba vùng plugins, workflows, `product-map --check`, kiểm bản cài của mốc), Then mọi lệnh XANH.
- AC-3: Given tập hồ sơ ĐƯỢC KÝ (`signed-off`, `machine-cleared`, `da-cham-boi-thuc-te`) sau thẻ `v3.4.0` tới HEAD, suy từ kho (`_acceptance/release-3-5-0/chay.sh cua-so`), When so với ba hồ sơ kể trong Context, Then hai tập BẰNG NHAU.
- AC-4: Given mốc `a31a44a7` (thẻ `v3.4.0`), When so thư mục `plugins/diagram-design/` và số của nó với HEAD (`chay.sh dd-giu`), Then thư mục KHÔNG có dòng đổi VÀ số bằng số ở mốc — `diagram-design` giữ `3.0.0` là đúng.
- AC-5: Given mốc `a31a44a7`, When liệt tệp đổi dưới `plugins/dispatch/`, `plugins/roadmap/` và `plugins/knowledge/` tới HEAD (`chay.sh goi-doi`), Then tập tệp đổi BẰNG đúng ba tệp khai VÀ mọi dòng đổi là dòng `"version"`.
- AC-6: Given khối INIT-CI-COPY-LIST của `acceptance-init`, gạch «Lớp chép CI» của mục mới trong CHANGELOG và mốc `a31a44a7`, When so tệp nào của lớp chép đổi byte tới HEAD (`chay.sh lop-chep`), Then tập tệp đổi BẰNG tập ghi chú kể — ở mốc này là một tệp `scripts/so-khoa.cjs` (lớp chép 40 tệp, không tệp mới).
- AC-7: Given các hồ sơ mà chiến dịch ghim lại đã ghim, kể trong Context, When hỏi vị từ «bằng chứng còn mới» của kit cho từng hồ sơ ở HEAD (`chay.sh ghim-lai`), Then mọi hồ sơ trả «còn mới» và lệnh thoát 0 với «XANH: <n>/<n> hồ sơ của chiến dịch ghim lại còn mới ở HEAD».
- AC-8: Given mục mới của `CHANGELOG.md` cùng nguồn nó chép, When đọc từng phần, Then (i) mỗi mục con của ba hồ sơ (câu gốc, gạch «Vật:», giới hạn trích) là chữ của hồ sơ ấy, không nói rộng hơn, và số giới hạn khớp Notes và sổ quyết định của hồ sơ; (ii) năm dòng số khớp nguồn đếm (`so-lieu.md`, `do-dong-1.md`), mọi ô máy không đo được nói rõ là đếm tay hay rỗng; (iii) phần «Kho tiêu thụ làm gì khi nhận» nêu đủ năm điều, mỗi điều nói đúng phạm vi tiêu chí nó dẫn: lớp chép CI (một tệp `so-khoa.cjs`) · ba khai báo của TC7 bật theo lựa chọn, kho không khai thì như bản trước (AC-7 của TC7) · LỖ ĐÃ BIẾT của `carry_inputs` nói thẳng — eval khai cả `expected_exit` khác 0 lẫn `carry_inputs` khi được mang sang bị ghi `exit_code: 0` và mất dòng giới hạn (Ngoài-1 của TC7), đường lui (`--no-carry`, hoặc không khai `carry_inputs` cho eval ấy), và glob `carry_inputs` gõ sai mang xanh cũ tới 7 ngày (Ngoài-3 của TC7) · khoá `duong_nen_doc_lai` của NV2 bật theo lựa chọn, CÙNG các đổi hành vi không qua khoá (tệp nền «đang đo» từ lúc bắt đầu, thẻ Cổng Phạm vi không chờ nền, nền chết để tệp «đang đo» mãi — Ngoài-4, Ngoài-6 của NV2 — gỡ bằng `--chay-lai`) · TC9 không đổi gói nào; (iv) dòng «khoá đã phát hành: k/N kho bật» khớp `so-lieu.md`, và dòng hiệu chuẩn khớp lệnh `hieu-chuan-moc`. (judgment)
- AC-9: Given số trong tệp khai `acceptance-gate` ở HEAD khác gốc vòng, When chạy khoá `kiem_ban_cai_moc`, Then lệnh chạy TRỌN kiểm bản cài trên HEAD và thoát 0 với «TỔNG KẾT: ĐẠT … — HEAD (<sha>) cài đúng tag»; đỏ thì KHÔNG cắt mốc.

## Coverage

- Quét theo hai trục của nếp release-2-1-0 → 3.4.0, không quét lại: Trục A · vật của một lần cắt số (tệp khai | dòng
  khớp-phiên-bản | mô tả người-dùng-nhận-gì | phạm vi diff | gói đổi/không đổi | lớp chép CI | bản cài khớp thẻ) `[thước
  CE: bốn mươi hai mốc trước đã dùng thật]` · Trục B · hành trình hồ sơ (bằng chứng | biên merge | chiến dịch ghim lại)
  `[thước CE: xanh_sach_check + ADR 0012 + GUIDE mục 7.1]`. Ô Core → AC-1 · AC-2 · AC-3; gói giữ số → AC-4; gói chỉ đổi số →
  AC-5; lớp chép CI khớp ghi chú → AC-6; chiến dịch ghim lại → AC-7; ghi chú nhận chép đúng chữ nguồn và cân trên mọi kho →
  AC-8 (judgment); bản cài khớp thẻ → AC-9 (khoá KC1). Ô mới của mốc này: mốc phát hành KÈM một lỗ đã biết mức nặng của
  chính vật trong cửa sổ — ghi chú phải nói thẳng lỗ và đường lui (AC-8 iii, vế `carry_inputs`); ba gói chỉ đổi số thay vì
  hai (AC-5).

## Đường đo

- bỏ đường-đo — mốc phát hành không có hồ sơ cơ hội; ngưỡng của từng vòng sống ở hồ sơ của nó.

## Out of scope

- Đổi dòng mã cổng hay mã gói — mốc phát hành KHÔNG dựng răng mới và không sửa engine (GUIDE mục 7.1); thấy lỗi engine
  thì dừng và báo. Riêng Ngoài-1 của TC7 (`plugins/feature-loop/workflows/acceptance-verify.js`) và Ngoài-4, Ngoài-6 của
  NV2 là hợp đồng mới chủ kho đã chọn ở Cổng Bằng chứng của hai vòng ấy — không sửa ở mốc này (Hỏi-3).
- Cài số mới lên kho tiêu thụ nào, soạn đề bài nâng kit hay bảng khoá của từng kho — vòng khác, sau khi thẻ có.
- Đổi thẻ marketplace đang ghim trên máy làm kit — việc sau mốc.
- Sửa sử cũ: mục CHANGELOG 3.4.0 trở về trước giữ nguyên.
- Sửa `_acceptance/release-3-1-0/goi-chi-doi-so.sh` (hồ sơ mốc khác, ghi cứng hai gói) — nhóm `goi-doi` của mốc này so ba
  gói ngay trong `chay.sh`.
- Sửa chữ hợp đồng NV2 (tên tệp mục đọc lại) hay bất kỳ hồ sơ đã ký nào — Notes «Lệch chữ đã thấy».
- Gộp hay sửa PR #82, #83 — Context.
- Ghim lại hồ sơ hoá cũ từ TRƯỚC thẻ `v3.4.0` mà mốc 3.4.0 đã không ghim — xem Notes «Hồ sơ không đưa vào làn».
- Mở TC8, TC10 — mở sau khi mốc cắt (lộ trình).

> Out of scope = scope-truth (Gate 1 duyệt mục này). Rationale/trade-off từng mục → 1 entry `descope` trong `decisions.jsonl`.

## Notes

- Hạng T2: không tệp nào của PR mốc khớp `t3_paths`. Trần 3 lượt gọi người; dự kiến 2 (Cổng Phạm vi, Cổng Bằng chứng).
  Cổng Phạm vi dừng chờ người vì có câu thật (Hỏi-1 … Hỏi-4).
- `.claude-plugin/marketplace.json` không mang số kit nào nên không đổi.
- **Thẻ gắn vào đâu.** Thẻ `v<số>` gắn vào commit gộp PR mốc, sau khi job `tests` trên chính commit gộp ấy xanh — nếp của
  mọi mốc trừ 3.1.1. Lối B của 3.1.1 (thẻ vào commit cuối nhánh mốc) chỉ dùng khi một PR đổi `plugins/` hoặc mang hồ sơ
  được ký gộp vào nhánh chính giữa vòng. PR chỉ tài liệu (như #82, #83) gộp giữa vòng thì gộp nhánh chính vào nhánh, không
  ghim lại.
- **Nhóm `goi-doi` so ba gói ngay trong `chay.sh`.** `release-3-1-0/goi-chi-doi-so.sh` ghi cứng `roadmap`, `knowledge`;
  ở cửa sổ này `dispatch` cũng chỉ đổi số. Chiều đỏ, đo 03/12 trên `dc775d65` (cây chưa nâng số): thoát 1 «ĐỎ: tập tệp đổi
  khác ba tệp khai»; mốc lùi về thẻ `v3.0.0`: thêm «ĐỎ: dòng đổi ngoài "version":» kèm các dòng README của `dispatch`.
- **Nhóm `cua-so`.** Chiều đỏ, đo 03/12 trên `dc775d65`: `chay.sh cua-so c3db0a5c` (mốc lùi về thẻ `v3.3.0`) thoát 1 «hồ sơ
  ĐƯỢC KÝ trong cửa sổ mà mốc KHÔNG kể: anh-ui-check-tren-the-ky so-gioi-han-co-nguong so-khoa-mot-nguon
  va-dieu-phoi-sau-dot-nen».
- **Kế hoạch chiến dịch ghim lại** (đo 03/12 trên `dc775d65` bằng vị từ `pr-san-sang.mjs --chi-xet` cho mọi hồ sơ đã ký):
  còn mới 1 trên 262 (`luot-cham-khong-chay-lai-dieu-da-biet`), 261 cũ. Hoá cũ TRONG cửa sổ: hai hồ sơ của cửa sổ
  (`bo-test-im-truoc-ho-so-cua-vong` — vật của NV2 và TC7 gộp sau nó; `duong-nen-mot-lan-cho-mot-commit` — vật của TC7) và
  mười một hồ sơ mà làn của mốc 3.4.0 đã ghim (`anh-ui-check-tren-the-ky`, `so-gioi-han-co-nguong`, `so-khoa-mot-nguon`,
  `va-dieu-phoi-sau-dot-nen`, `dac-ta-ux-doc-so-man`, `doi-ten-ban-uy-quyen`, `giam-sat-doc-ban-uy-quyen`,
  `s4-scope-triage`, `tep-chung-khong-chan-gop`, `va-loi-dot-nen`, `xanh-phai-duoc-chung` — cùng 14 tệp vật của NV2 và
  TC7). Commit nâng số dự kiến làm cũ nốt `luot-cham-khong-chay-lai-dieu-da-biet` (chưa đo — đo lại sau commit nâng số;
  còn mới thì nó vẫn vào làn, làn ghim một hồ sơ còn mới không hại). Làn máy chạy MỘT lần với cờ `--tung-ho-so` tại commit
  nâng số cho mười bốn hồ sơ ấy (trừ hồ sơ mốc `release-3-4-0`). Hồ sơ làn không ghim được thì AC-7 thu lại và Notes nêu lý
  do.
- **Hai hồ sơ ra khỏi làn — AC-7 thu về mười hai** (đo 03/12 trên `c50025c8`, lượt làn đầu tại commit nâng số):
  `bo-test-im-truoc-ho-so-cua-vong` (E5, ca `BT5`) và `luot-cham-khong-chay-lai-dieu-da-biet` (E10, ca `LC10`) mang một
  tiêu chí đo «diff từ gốc chung với nhánh chính tới HEAD chỉ chạm vùng của hàng». Trên nhánh mốc ca đọc diff của chính vòng
  mốc nên đỏ («BT5 tep-doi 20 · ngoai-vung 18», «LC10 tep-doi 20 · ngoai-vung 17»); trên nhánh chính diff rỗng nên cũng đỏ
  (`BT5` đòi ít nhất 3 tệp, `LC10` đòi diff khác rỗng). Hai hồ sơ ấy không ghim lại được ở đâu — cùng lớp với
  `nang-repo-setup-0-10-4`, hạt giống `docs/plans/2026-11-28-hat-giong-eval-vung-vat-chan-ghim-lai.md`. Chúng ra khỏi làn
  TRƯỚC khi làn ghi gì: làn `--tung-ho-so --write` sẽ ghi dòng `repin-do` vào sổ chạy của hồ sơ đỏ, kéo hồ sơ vào diff
  của PR mốc và thành VIOLATION «evidence is stale» (điều 2 của hạt giống ấy). Hệ quả khai thẳng: hai trong ba hồ sơ mà mốc
  này mang tới kho tiêu thụ đi ra với bằng chứng cũ so với HEAD của mốc — vật của chúng đã gộp và đã ký; chỉ bằng chứng là
  chưa được chứng lại ở commit nâng số.
- **Hồ sơ không đưa vào làn** (giữ lý do của mốc 3.4.0, không đo lại): `release-3-4-0` (hồ sơ mốc, đo một thời điểm) · 247
  hồ sơ cũ từ trước cửa sổ — `bang-chung-cu-theo-dau-vao`, `doi-soat-ban-giao` (hạt giống
  `docs/plans/2026-11-28-hat-giong-eval-vung-vat-chan-ghim-lai.md`) · `nang-repo-setup-0-10-4` (gốc ghi cứng) · hồ sơ mốc
  `release-3-0-0` … `release-3-3-0` · bốn hồ sơ cửa sổ 3.1.x và các hồ sơ ghim trước thẻ `v3.0.0` — nợ đã biết, lưới
  trước-gộp chỉ xét bằng chứng cũ của hồ sơ có tệp trong diff của PR.
- **Đường nền đầu vòng không chạy** (tiền lệ release-3-1-1 → release-3-4-0): nền đối chiếu bằng CI push trên chính gốc vòng
  `dc775d65` (run `47059022791`, xanh). Bộ kiểm toàn kho chạy trong làn ghim lại và lượt chấm — không chạy thêm lần riêng.
- **Hạn mức tuần** của tài khoản 18 % lúc mở vòng (đặt lại 08/12 00:00Z).
- **Cân trên mọi kho** — chi tiết ở mục mới của CHANGELOG (AC-8 soi). TC9 không đổi tệp nào dưới `plugins/` (AC-5 của nó).
  TC7: kho không khai gì giống bản trước từng byte trên đường `s4-args` + workflow (AC-7 của nó); sổ khoá thêm dòng nên
  `so-khoa.cjs --kiem` của mọi kho chép lớp CI liệt thêm khoá «vắng». NV2: khoá vắng → bộ test chạy như cũ và tệp nền CUỐI
  bằng bản `v3.4.0` (AC-5 của nó); NHƯNG mọi kho nhận tệp nền ghi từ lúc bắt đầu với `nen: dang-do` (sổ
  `d-20261202T131511Z-5`, AC-6 của nó), thẻ Cổng Phạm vi trình không chờ nền (AC-9), và nền chết giữa chừng để lại
  `dang-do` vĩnh viễn (Ngoài-4, Ngoài-6 — hợp đồng mới chưa làm; gỡ tay bằng `duong-nen.mjs --chay-lai`). Thẻ Cổng Bằng
  chứng của hồ sơ `machine-cleared` có thể in thêm khối «Nền hạ tầng» — AC-8 của NV2 chỉ đo `verified`.
- **Lỗ đã biết mang theo mốc** (Hỏi-3): Ngoài-1 của TC7 — eval khai cả `expected_exit` khác 0 lẫn `carry_inputs` khi được
  mang sang bị ghi `exit_code: 0` và mất dòng giới hạn (`plugins/feature-loop/workflows/acceptance-verify.js`); chủ kho chọn
  «mở hợp đồng mới» ở Cổng Bằng chứng TC7 (sổ `d-20261203T072043Z-33`, hạt giống ở PR #82). Đo 03/12: 0/3 kho tiêu thụ khai
  `carry_inputs` ở bất kỳ `evals.yaml` nào trên nhánh chính (`so-lieu.md`). Nhẹ hơn, cùng loại: Ngoài-3 của TC7 (glob gõ
  sai mang xanh cũ tới 7 ngày), Ngoài-4/Ngoài-6 của NV2.
- **Lệch chữ đã thấy** (không sửa — hồ sơ đã ký): Context hợp đồng NV2 tả mục đọc lại là `<sha>-<băm danh sách lệnh>.json`,
  còn khuôn và mã (`duong-nen.mjs`) dùng `<sha>.json` với danh sách lệnh so ở trường `lenh` bên trong. Mục CHANGELOG nói theo
  vật, không theo chữ lệch.
- **Luật chiều rộng (b):** Mốc B nay ĐƯỢC một kho nhận (Inventory, `153564c4`). Giữa Mốc B và mốc này có ba vòng sửa kit,
  mỗi vòng có lời xác nhận ngoại lệ gõ ở Cổng Phạm vi của chính nó (TC9 `d-20261202T131635Z-7` và hai vòng kia, theo tiền lệ
  28/11). Vế «mốc chỉ cắt khi có kho chờ nhận» chưa có răng — câu trả lời Hỏi-2 ghi vào mục CHANGELOG và lộ trình.
- **Bẫy đã đo ở đợt:** sau MỖI lượt chấm chạy khối `SO-GIOI-HAN-SAU-S4` nếu sổ giới hạn thiếu dòng, đưa sổ vào CÙNG commit
  bằng chứng (P179). Trước khi trình Cổng Bằng chứng: CI trên PR xanh, bản đồ đã vẽ lại, nhánh đã gộp `origin/main` mới nhất.
- Ngoài-2 (máy định tuyến 2026-12-03, đề xuất S4 known-limits): Khi một phép kiểm có giới hạn đã khai được mang kết quả cũ sang lượt chấm mới, báo cáo hiện như xanh thường và dòng giới hạn biến mất. Người đọc có thể tưởng giới hạn đã hết. — `plugins/feature-loop/scripts/carry-plan.mjs`
- Ngoài-3 (máy định tuyến 2026-12-03, đề xuất S4 known-limits): Nếu phép đo nền bị ngắt giữa chừng, thẻ cổng vẫn báo đang đo mãi, trông như nền còn chạy và lỗi nền bị che đi. Người dùng phải chạy lại phép đo nền bằng tay. — `plugins/feature-loop/scripts/duong-nen.mjs`
- Ngoài-4 (máy định tuyến 2026-12-03, đề xuất S4 known-limits): Nếu khai sai đường dẫn đầu vào cho phép kiểm dài, hệ thống vẫn dùng lại kết quả xanh cũ tới 7 ngày dù dữ liệu thật đã đổi. Người dùng có thể tin nhầm một kết quả đã lỗi thời. — `plugins/feature-loop/scripts/s4-args.mjs`
- Known limits — chọn ở Cổng Bằng chứng 2026-12-04:
  - Ngoài-2: Eval khai cả mã thoát mong đợi khác 0 lẫn đầu vào mang sang thì khi được mang sang hiện như xanh thường và mất dòng giới hạn; tránh bằng `--no-carry` hoặc không khai `carry_inputs` cho eval ấy.
  - Ngoài-3: Đường nền bị ngắt giữa chừng để thẻ báo «đang đo» mãi; gỡ bằng `duong-nen.mjs --chay-lai`.
  - Ngoài-4: Glob đầu vào mang sang gõ sai hay khớp tệp bị bỏ qua thì kết quả xanh cũ được dùng lại tới 7 ngày dù đầu vào thật đã đổi.

Hai mục chủ kho chọn «mở hợp đồng mới» (Ngoài-5, Ngoài-6) ghi ở hạt giống
`docs/plans/2026-12-04-hat-giong-hai-phep-thu-xanh-rong-moc-c.md`, không tạo ô.
