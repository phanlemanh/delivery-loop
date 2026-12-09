---
schema_version: 1
feature: Lệnh gộp của gói Điều phối đi trọn đường — lối gộp PR ngoài hàng đọc bản uỷ quyền và ghi dòng dùng quyền kèm đường đảo trước khi gộp; lệnh gộp theo lời gặp hồ sơ máy đã thông thì gọi đúng lệnh kế; PR nháp do máy mở mà hồ sơ đã ký hay máy đã thông được chuyển sang sẵn sàng rồi gộp, còn PR người chuyển về nháp thì lệnh giữ nguyên
slug: lenh-gop-di-tron-duong
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: plugins/dispatch/scripts/** · tests/dieu-phoi/** — KHÔNG khớp t3_paths
surfaces: [cli]
status: signed-off
design_doc: docs/superpowers/specs/2026-12-08-lenh-gop-di-tron-duong-design.md
approved_by: Phan Le Manh
approved_at: 2026-12-08
---

# Acceptance Contract: lenh-gop-di-tron-duong

## Context

Gốc: `_acceptance/va-dieu-phoi-sau-dot-nen/` — `review-findings.md` mục Ngoài-1, 11, 23, 39; chủ kho chọn «mở hợp đồng
mới» ở Cổng Bằng chứng 01/12 · hàng DP10 của `docs/plans/lo-trinh-kit.json` · bản phạm vi
`docs/plans/pham-vi-va-dieu-phoi-0712.md` (mã `GO1`, `GO2`, `GO3`) · ô Cổng Đáng đã quyết `build` (chủ kho, 08/12).

**Cơn đau:** đợt `moc-c-0212` gộp hai PR ngoài hàng mà báo cáo đợt đếm 0 lần dùng quyền và không có đường đảo ghi sẵn;
hàng TC9 (PR #80) bị lệnh gộp theo lời từ chối hồ sơ máy đã thông bằng một câu không chỉ lối; hàng NV2 (PR #79) bị lệnh
gộp chặn vì PR còn nháp dù hồ sơ đã ký — cả hai lần phiên phải lách tay. **Người hưởng:** chủ kho (đọc báo cáo đợt đủ mọi
lần gộp, mỗi lần có đường đảo) và phiên giám sát, thợ ở mọi kho chạy đợt (không còn lối cụt).

Thiết kế: design doc §2. Câu chỉ chủ kho trả lời được (Hỏi-1, luật riêng mục 7): lối ngoài hàng đòi quyền `merge`, chỉ
ghi dấu, hay bỏ cờ — hợp đồng dưới soạn theo khuyến nghị «đòi khi kho có bản uỷ quyền, ghi khi chưa có» (AC-1…AC-3).
Hỏi-2 (thêm sau phản biện context sạch): PR nháp có hồ sơ đã thông thì lệnh tự chuyển sẵn sàng với mọi PR, chỉ PR máy
mở nháp, hay không bao giờ — hợp đồng soạn theo khuyến nghị «chỉ PR máy mở nháp» (AC-6, AC-7).

## Criteria

- **AC-1** — Given đợt đang chạy, ô tự gộp bật, giám sát là người gọi, nhánh chính mang `governance/delegation.yaml` nhận `merge`, PR ngoài hàng CI xanh không chạm vùng cấm, When giám sát chạy `gop <n> --ngoai-hang --phien <mã>`, Then lệnh gộp bằng `gh pr merge <n> --merge --match-head-commit <sha>`, và sổ sự kiện có đúng một dòng `dung-quyen` (`quyen: merge`, `viec` nêu «PR ngoài hàng #<n>», `duong_dao` chứa `git revert -m 1`, `sha_uy_quyen` = đỉnh `origin/main`, `can_cu: ban-uy-quyen`, `can_phan: false`) đã có mặt lúc `gh pr merge` được gọi và đứng TRƯỚC dòng `gop` của lần ấy; `dem --json` của đợt đếm `dung_quyen.theo_quyen.merge = 1`.
- **AC-2** — Given cùng điều kiện nhưng nhánh chính KHÔNG có `governance/delegation.yaml`, When giám sát chạy lối ngoài hàng, Then lệnh gộp như bản trước (cùng chuỗi lời gọi `gh pr merge`, mã 0), sổ có đúng một dòng `dung-quyen` mang `sha_uy_quyen: null`, `can_cu: o-tu-gop`, đã có mặt lúc `gh pr merge` được gọi, và `dem --json` của đợt đếm `dung_quyen.theo_quyen.merge = 1`.
- **AC-3** — Given nhánh chính mang bản uỷ quyền KHÔNG nhận `merge` (ba hàng: `delegated: [merge-order]` · tệp hỏng khuôn · lấy về hỏng mà ref cũ có tệp), When giám sát chạy lối ngoài hàng, Then lệnh chặn (mã thoát 1) nêu lý do của bộ đọc và «bấm gộp PR ngoài hàng là của người», không gọi `gh pr merge`, không ghi dòng `dung-quyen`, và khoá `merge` không còn sau lệnh. Đối chứng dương trên cùng kho: đổi bản uỷ quyền thành nhận `merge` thì gộp.
- **AC-4** — Given lối ngoài hàng không đi tới lời gọi gộp, ba hàng viết trước với câu chặn ghim: PR chạm `.github/workflows/` → mã 1, «PR chạm vùng cấm: .github/workflows/… — bấm gộp là của người» · CI chưa xanh → mã 4, câu của bước xét CI · phiên không phải giám sát → mã 1, «phiên <mã> không phải giám sát của đợt»; hàng thứ tư: lối gộp theo hàng của dãy gộp thành công. When lệnh chạy xong, Then sổ KHÔNG có dòng `dung-quyen` nào mới và không có lời gọi `gh pr merge` ở ba hàng đầu. Đối chứng dương trên CÙNG kho thử: PR ngoài hàng hợp lệ thì gộp, mã 0, đúng một dòng. Sổ hỏng (không ghi được) ở lối ngoài hàng thì lệnh ném «không ghi được sự kiện dung-quyen — không làm», không gọi gộp, khoá `merge` được nhả.
- **AC-5** — Given hồ sơ trên đầu PR ở `machine-cleared`, When chạy `gop <n> --theo-loi --slug <slug>`, Then lệnh chặn (mã 1, không gọi `gh pr merge` hay `gh pr ready`), câu báo giữ vế «lời gộp chỉ có ở hồ sơ đã ký» và nối đúng một lệnh kế: chạy trong đợt → lệnh gộp của dãy `dieu-phoi.mjs gop <n> --slug <slug>`; chạy ngoài đợt → `gh pr merge <n> --merge --match-head-commit <sha>` kèm «bấm gộp là của người». Lệnh kế phải chạy được: ca trong đợt chạy chính lệnh in ra trên CÙNG kho thử (thợ giữ khoá `merge`) và gộp, mã 0; ca ngoài đợt đòi `<sha>` trong câu bằng đầu PR. Hàng PR nháp: cùng hồ sơ `machine-cleared`, PR còn nháp → vẫn chặn như trên, 0 lời gọi `gh pr ready`. Đối chứng: hồ sơ ở `verified` giữ câu cũ từng byte; hồ sơ `signed-off` đủ sáu vế vẫn gộp.
- **AC-6** — Given PR còn nháp mà chưa từng rời nháp (dòng thời gian không có `convert_to_draft`), CI xanh, hồ sơ trên đầu PR ở `signed-off` hoặc `machine-cleared`, When thợ chạy lệnh gộp theo hàng (giữ khoá `merge`, ô tự gộp bật), Then lệnh gọi `gh pr ready <n>` đúng một lần ngay TRƯỚC `gh pr merge <n> --merge --match-head-commit <sha>`, mã 0, `ly_do` mở đầu «đã chuyển PR #<n> từ nháp sang sẵn sàng». Ba hàng cùng ca: `--xet` → không gọi `gh pr ready` hay `gh pr merge`, `ly_do` nói lệnh không `--xet` sẽ chuyển sẵn sàng · lối theo lời trên hồ sơ `signed-off` đủ sáu vế → chuyển sẵn sàng rồi gộp · lối theo quyền của giám sát trên hồ sơ `signed-off` → `gh pr ready` trước `gh pr merge`, dòng `dung-quyen` đã có mặt lúc `gh pr ready` được gọi.
- **AC-7** — Given PR còn nháp, When (a) hồ sơ trên đầu PR chưa ký, chưa thông (`verified`, `implemented`, không có hợp đồng) ở lối theo hàng; (b) hồ sơ `signed-off` nhưng dòng thời gian có `convert_to_draft` (người chuyển về nháp sau khi mở); (c) đọc dòng thời gian lỗi; hoặc (d) PR ngoài hàng (không có hồ sơ), Then lệnh chặn (mã 1), không gọi `gh pr ready` hay `gh pr merge`; câu (a) nêu «còn nháp» và trạng thái hồ sơ; câu (b) nêu «bị chuyển về nháp sau khi mở — cái giữ của người» kèm `gh pr ready <n>`; câu (c) nêu dòng lỗi; câu (d) gọi đúng lệnh kế `gh pr ready <n>`, và chạy lệnh ấy trên `gh` giả rồi chạy lại lối ngoài hàng thì gộp.
- **AC-8** — Given thư mục đợt và sổ sự kiện do CHÍNH bản gói ở nhánh chính trước vòng ghi ra (`git archive` gốc vòng, `gh` giả: một lần gộp ngoài hàng đời cũ — dòng `gop` `ngoai_hang: true`, không dòng `dung-quyen`), When bản cũ và bản mới cùng chạy `dem --json` và `xem --json`, Then cả hai mã 0, đầu ra của bản cũ có lần gộp đời cũ, và đầu ra bản mới bằng từng byte đầu ra bản cũ; và lối gộp theo quyền gọi `ghiDungQuyen` không truyền `can_cu` thì dòng sổ có đúng bảy khoá cũ (`luc`, `loai`, `quyen`, `viec`, `duong_dao`, `sha_uy_quyen`, `can_phan` — không có `can_cu`).

## Coverage

Ma trận viết trước — lối vào × trạng thái PR × trạng thái hồ sơ trên đầu PR (`morphological-scan` preset test-matrix). Lối
ngoài hàng không đọc hồ sơ nên chỉ có cột «không hồ sơ».

| Lối × PR | `signed-off` | `machine-cleared` | chưa ký/thông | không hồ sơ |
|---|---|---|---|---|
| theo hàng · sẵn sàng | gộp — hành vi cũ, ca `gop.test.mjs` | gộp — hành vi cũ | chặn — hành vi cũ | chặn — hành vi cũ |
| theo hàng · nháp máy mở | AC-6 | AC-6 | AC-7a | AC-7a |
| theo hàng · nháp người giữ | AC-7b | AC-7b (cùng nhánh mã) | AC-7a | AC-7a |
| theo lời · sẵn sàng | AC-5 (đối chứng gộp) | AC-5 | AC-5 (đối chứng `verified`) | chặn — hành vi cũ |
| theo lời · nháp máy mở | AC-6 | AC-5 (hàng PR nháp) | AC-7a (cùng `xetGop`) | AC-7a (cùng `xetGop`) |
| theo quyền · sẵn sàng | gộp — hành vi cũ, ca `uy-quyen.test.mjs` | gộp — hành vi cũ | chặn — hành vi cũ | chặn — hành vi cũ |
| theo quyền · nháp máy mở | AC-6 | AC-6 (cùng nhánh mã) | AC-7a (cùng `xetGop`) | AC-7a (cùng `xetGop`) |
| ngoài hàng · sẵn sàng | — | — | — | AC-1, AC-2, AC-3, AC-4 |
| ngoài hàng · nháp | — | — | — | AC-7d |

Trục phụ:

| Trục | Giá trị | AC |
|---|---|---|
| Bản uỷ quyền ở nhánh chính (lối ngoài hàng) | nhận `merge` · không nhận · hỏng/lấy về hỏng · không có tệp | AC-1 · AC-3 · AC-3 · AC-2 |
| Kết cục | gộp · chặn · chỉ xét (`--xet`) · sổ hỏng · đọc dòng thời gian lỗi | AC-1, AC-2, AC-6 · AC-3, AC-4, AC-5, AC-7 · AC-6 · AC-4 · AC-7c |
| Đọc cũ | sổ đời trước · bên gọi không truyền `can_cu` | AC-8 |
| Báo cáo đợt | có bản uỷ quyền · không có tệp | AC-1 · AC-2 |

Ô «(cùng nhánh mã)» / «(cùng `xetGop`)» không có hàng đo riêng: lối ấy đi qua đúng một nhánh mã mà hàng bên cạnh đã đo.
Ô Later/Never: lối gộp nhiều PR (`chuyen-gop.mjs`) gặp PR nháp · lần gộp ngoài hàng hiện ở khối «CHƯA duyệt» của thẻ
Cổng Bằng chứng — xem Out of scope.

## Out of scope

- `chuyen-gop.mjs` (gộp nhiều PR một lượt) vẫn xếp PR nháp vào «ngoài» — chưa đo lần lách nào ở lối ấy.
- Khối «CHƯA duyệt» của thẻ Cổng Bằng chứng không hiện lần gộp ngoài hàng — PR ngoài hàng không có hồ sơ để thẻ đọc.
- Sửa `pr-san-sang.mjs` hay bước S5 của SKILL feature-loop cho làn máy thông — lệnh gộp tự chuyển sẵn sàng thay (design §2.4).
- Mục «Quyền của giám sát» của khuôn `plugins/dispatch/scripts/mau/LUAT.md` (vùng của DP11).
- Đổi số phiên bản, ghim lại hồ sơ cũ (luật riêng mục 9, 10).

## Notes

- Hỏi-1 ở Cổng Phạm vi quyết AC-1…AC-3: chủ kho chọn «đòi hẳn» thì AC-2 đổi thành chặn (và ca VD-7 của
  `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs` phải sửa); chọn «chỉ ghi» thì AC-3 bỏ; chọn «bỏ cờ» thì AC-1…AC-4
  đổi thành gỡ lối.
- Hỏi-2 ở Cổng Phạm vi quyết AC-6, AC-7b: chủ kho chọn «luôn tự chuyển» thì AC-7b đổi thành chuyển rồi gộp; chọn «không
  bao giờ» thì AC-6 đổi thành chặn kèm `gh pr ready <n>` như AC-7d.
- Hai tệp ca cũ đổi theo hành vi mới, khai vùng ở Cổng Phạm vi (luật riêng mục 14): `tests/dieu-phoi/loi/gop.test.mjs`
  (ca I-3, hàng PR nháp) và `tests/dieu-phoi/loi/gop-theo-loi.test.mjs` (ca GL-6b, hàng máy đã thông).
- Ngoài-1 (máy định tuyến 2026-12-08, đề xuất S4 known-limits): Khi chế độ chỉ ghim lại đầu hàng gộp đang bật, một dãy vừa gộp xong hồ sơ muốn ghim lại hồ sơ đó sẽ bị từ chối, dù tài liệu hứa là cho qua. Người dùng phải đi đường vòng bằng tay. — `plugins/dispatch/scripts/ghi.mjs`
- Ngoài-2 (máy định tuyến 2026-12-08, đề xuất S4 known-limits): Gõ sai tên hồ sơ hoặc truyền mốc so sánh hỏng, lệnh kiểm có thể báo đạt dù chưa kiểm gì, hoặc báo lỗi với lý do sai. Người đọc kết quả có thể tin nhầm là đã được kiểm. — `plugins/acceptance-gate/scripts/vung-phu-kho.cjs`
- Ngoài-3 (máy định tuyến 2026-12-08, đề xuất S4 known-limits): Khi thư mục không phải kho git hoặc git lỗi lúc dọn, lệnh báo lỗi giống hệt trường hợp vật còn đỏ. Phiên thợ có thể đi sửa sai chỗ. — `plugins/dispatch/scripts/ve-sinh-ghim.mjs`
- Ngoài-5 (máy định tuyến 2026-12-08, đề xuất S4 known-limits): Dãy vừa gộp xong muốn ghim lại hồ sơ đã gộp sẽ bị bảo xin quyền gộp trước, dù không cần. Người dùng phải lách bằng tay. — `plugins/dispatch/scripts/ghi.mjs`
- Ngoài-6 (máy định tuyến 2026-12-08, đề xuất S4 known-limits): Bài kiểm tra tự dựng dữ liệu sổ nên nếu khuôn sổ thật đổi thì bài kiểm tra vẫn xanh trong khi tính năng đã hỏng. Người dùng có thể nhận một lần báo đạt không đáng tin. — `tests/dieu-phoi/loi/ve-sinh-ghim.test.mjs`
- Ngoài-7 (máy định tuyến 2026-12-08, đề xuất S4 known-limits): Hai bài kiểm tra lỗi có thể báo đỏ vì một lỗi khác với lỗi định bắt, nên khó biết đúng chỗ hỏng. Tính năng gộp vẫn chạy đúng cho người dùng. — `tests/dieu-phoi/lenh-gop-di-tron-duong.test.mjs`
- Ngoài-8 (máy định tuyến 2026-12-08, đề xuất S4 known-limits): Tài liệu vận hành vẫn nói lệnh gộp chặn mọi PR nháp, nên người đọc có thể tưởng lệnh không tự chuyển sẵn sàng và làm tay thừa, hoặc không biết lối ngoài hàng nay đòi bản uỷ quyền. — `plugins/dispatch/README.md`
- Ngoài-9 (máy định tuyến 2026-12-08, đề xuất S4 known-limits): Khi kho có đợt đang chạy nhưng người gõ lệnh đứng ngoài dãy hoặc đợt không cho tự gộp, câu từ chối chỉ một lệnh mà lệnh ấy sẽ báo lỗi, nên người phải tự đoán lối gộp đúng. — `plugins/dispatch/scripts/gop.mjs`
- Ngoài-10 (máy định tuyến 2026-12-08, đề xuất S4 known-limits): Nếu lời gọi lấy lịch sử PR bị sai cách, công cụ có thể không thấy việc người đã chuyển PR về nháp và tự chuyển sẵn sàng một PR người đang giữ, mà bộ kiểm thử vẫn báo xanh. — `tests/dieu-phoi/lenh-gop-di-tron-duong.test.mjs`
- Ngoài-11 (máy định tuyến 2026-12-08, đề xuất S4 known-limits): Khi kiểm thử cố ý phá lệnh, nó có thể báo đỏ vì lệnh hỏng chứ không phải vì đúng lỗi thiếu ghi sổ dùng quyền, nên người đọc khó biết bộ kiểm có thật bắt đúng lỗi không. — `tests/dieu-phoi/lenh-gop-di-tron-duong.test.mjs`
- Ngoài-2 (máy định tuyến 2026-12-09, đề xuất S4 known-limits): Vài bài kiểm tra của máy chấm phụ có thể báo xanh dù tính năng không thật sự chạy đúng, nên người đọc có thể tin nhầm là đã được kiểm. — `tests/dieu-phoi/loi/may-phu.test.mjs`
- Ngoài-3 (máy định tuyến 2026-12-09, đề xuất S4 known-limits): Nếu người cấu hình đợt gõ sai kiểu giá trị cho cờ áp lực, hệ thống nhận mà không báo lỗi và cờ đó im lặng không có tác dụng. — `plugins/dispatch/scripts/hinh-dang.mjs`
- Ngoài-4 (máy định tuyến 2026-12-09, đề xuất S4 known-limits): Nếu gỡ khai báo máy phụ giữa đợt, các đợt khác trên máy chính bị chặn khỏi máy phụ đó cho tới khi đợt hiện tại đóng. — `plugins/dispatch/scripts/phat-lich.mjs`
- Ngoài-8 (máy định tuyến 2026-12-09, đề xuất S4 known-limits): Một ca kiểm có thể bị bỏ qua mà vẫn báo xanh, nên người đọc tưởng phép so sánh đã chạy trong khi chưa chạy, nhất là trên bản tải nông. — `_acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh`
- Ngoài-10 (máy định tuyến 2026-12-09, đề xuất S4 known-limits): Một ca kiểm bị bỏ qua vẫn được đếm là xanh, nên bằng chứng không chứng minh được phép so sánh đã chạy thật. — `_acceptance/chan-doan-va-giam-tai-khong-oan/rang/chay.sh`
- Ngoài-11 (máy định tuyến 2026-12-09, đề xuất S4 known-limits): Hai bài kiểm về việc chặn khoá máy phụ không phân biệt được lý do chặn, nên có thể báo xanh vì một lý do khác lý do định kiểm. — `tests/dieu-phoi/loi/may-phu.test.mjs`
- Known limits — chọn ở Cổng Bằng chứng 2026-12-09:
  - Ngoài-2: Vài bài kiểm tra của máy chấm phụ có thể báo xanh dù tính năng không thật sự chạy đúng, nên người đọc có thể tin nhầm là đã được kiểm.
  - Ngoài-3: Nếu người cấu hình đợt gõ sai kiểu giá trị cho cờ áp lực, hệ thống nhận mà không báo lỗi và cờ đó im lặng không có tác dụng.
  - Ngoài-4: Nếu gỡ khai báo máy phụ giữa đợt, các đợt khác trên máy chính bị chặn khỏi máy phụ đó cho tới khi đợt hiện tại đóng.
  - Ngoài-8: Một ca kiểm có thể bị bỏ qua mà vẫn báo xanh, nên người đọc tưởng phép so sánh đã chạy trong khi chưa chạy, nhất là trên bản tải nông.
  - Ngoài-10: Một ca kiểm bị bỏ qua vẫn được đếm là xanh, nên bằng chứng không chứng minh được phép so sánh đã chạy thật.
  - Ngoài-11: Hai bài kiểm về việc chặn khoá máy phụ không phân biệt được lý do chặn, nên có thể báo xanh vì một lý do khác lý do định kiểm.
  - Ngoài-12: Khi chế độ chỉ ghim lại đầu hàng gộp đang bật, một dãy vừa gộp xong hồ sơ muốn ghim lại hồ sơ đó sẽ bị từ chối, dù tài liệu hứa là cho qua. Người dùng phải đi đường vòng bằng tay.
  - Ngoài-13: Gõ sai tên hồ sơ hoặc truyền mốc so sánh hỏng, lệnh kiểm có thể báo đạt dù chưa kiểm gì, hoặc báo lỗi với lý do sai. Người đọc kết quả có thể tin nhầm là đã được kiểm.
  - Ngoài-14: Khi thư mục không phải kho git hoặc git lỗi lúc dọn, lệnh báo lỗi giống hệt trường hợp vật còn đỏ. Phiên thợ có thể đi sửa sai chỗ.
  - Ngoài-16: Dãy vừa gộp xong muốn ghim lại hồ sơ đã gộp sẽ bị bảo xin quyền gộp trước, dù không cần. Người dùng phải lách bằng tay.
  - Ngoài-17: Bài kiểm tra tự dựng dữ liệu sổ nên nếu khuôn sổ thật đổi thì bài kiểm tra vẫn xanh trong khi tính năng đã hỏng. Người dùng có thể nhận một lần báo đạt không đáng tin.
  - Ngoài-18: Hai bài kiểm tra lỗi có thể báo đỏ vì một lỗi khác với lỗi định bắt, nên khó biết đúng chỗ hỏng. Tính năng gộp vẫn chạy đúng cho người dùng.
  - Ngoài-19: Tài liệu vận hành vẫn nói lệnh gộp chặn mọi PR nháp, nên người đọc có thể tưởng lệnh không tự chuyển sẵn sàng và làm tay thừa, hoặc không biết lối ngoài hàng nay đòi bản uỷ quyền.
  - Ngoài-20: Khi kho có đợt đang chạy nhưng người gõ lệnh đứng ngoài dãy hoặc đợt không cho tự gộp, câu từ chối chỉ một lệnh mà lệnh ấy sẽ báo lỗi, nên người phải tự đoán lối gộp đúng.
  - Ngoài-21: Nếu lời gọi lấy lịch sử PR bị sai cách, công cụ có thể không thấy việc người đã chuyển PR về nháp và tự chuyển sẵn sàng một PR người đang giữ, mà bộ kiểm thử vẫn báo xanh.
  - Ngoài-22: Khi kiểm thử cố ý phá lệnh, nó có thể báo đỏ vì lệnh hỏng chứ không phải vì đúng lỗi thiếu ghi sổ dùng quyền, nên người đọc khó biết bộ kiểm có thật bắt đúng lỗi không.
