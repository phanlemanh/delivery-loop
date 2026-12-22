---
schema_version: 1
feature: Lượt chấm chỉ sinh khi vật đổi — mốc mang sang do máy tính, mốc so lấy origin trước, vá hai lỗ xanh giả của mang sang theo paths, vật không đổi thì chấm lại cùng lượt một lần, sổ khoá xếp làn theo tốn tiền và khó đảo
slug: luot-cham-chi-sinh-khi-vat-doi
owner: phanlemanh@gmail.com
risk_tier: T3      # s4-args.mjs + carry-plan.mjs + so-khoa.cjs + lenh-so-khoa.cjs + bộ đọc khoá (chay-lai, lan-khoa) + lib/khoa-mac-dinh.cjs (mới) + lib/do-san-tren-nen.cjs + lib/tep-lenh.cjs + pre-merge-check.sh (AC-11) + tài liệu + test
surfaces: [cli]
status: signed-off
design_doc: _acceptance/luot-cham-chi-sinh-khi-vat-doi/design.md
approved_by: Phan Le Manh
approved_at: 2026-12-21
---

# Acceptance Contract: luot-cham-chi-sinh-khi-vat-doi

## Context

Ô `opportunity.md` (Gốc: hồ sơ 18d ở `onehub-inventory`, 9 lần chấm, 0 eval mang sang, bốn bước chuyển vật không đổi). Bảng
hình dạng đã đóng và còn hở: `bang-hinh-dang.md`. Thiết kế, số đo năm kho, bảng mặc định/lựa chọn và dự báo năm dòng:
`design_doc`.

«Kho mẫu» trong mọi tiêu chí = kho git do mã sinh trong thư mục tạm, có `_acceptance/config.yaml` (một khoá bộ test), hồ
sơ `demo` ở `implemented` với ba eval máy E1 (`paths: [src/a/**]`), E2 (`paths: [src/b/**]`), E3 (`cmd` gọi
`_acceptance/demo/rang/chay.sh`, `paths: [_acceptance/demo/rang/**]`), và remote `origin` là một kho trần cũng do mã sinh. «Sinh args» = chạy
`plugins/feature-loop/scripts/s4-args.mjs` của cây đang chấm. «Ghi lượt» = nối vào `run-log.jsonl` dòng eval và dòng
`round-tally` (`ts`, `sha`, `round`, `verdict`) theo đúng khuôn bộ chấm ghi.

## Criteria

- AC-1: Given kho mẫu đã ghi lượt 1 (sha A, REJECT, E2 mã 1) và lượt 2 (sha B, REJECT, E2 mã 1), commit A→B chạm `src/a/x.js`, lần sửa sau B chỉ chạm `src/b/y.js`, When sinh args lượt kế (a) không khai `--carry-anchor`; (b) khai `--carry-anchor A`; (c) với sổ mà mọi dòng `round-tally` không có `sha`; (d) sau một dòng `kind: repin` sha D (D hậu duệ của B, tổ tiên của HEAD), khai `--carry-anchor D`; (e) lượt 1 BLOCKED hạ tầng sha A, thử lại không khai mốc, Then (a) `carriedEvals` gồm E1 và E3 với `fromRound: 2` và stderr có `mốc mang sang <B 12 ký tự> — tự tính từ run-log (lượt 2)`; (b) `carriedEvals` vẫn gồm E1 (dùng mốc A thì E1 phải chạy lại vì A→B chạm `src/a/**`) và stderr có đúng một dòng `--carry-anchor <A 12 ký tự> khác mốc máy tính <B 12 ký tự> — dùng mốc máy tính`; (c) `s4-args` thoát 0, `carriedEvals` rỗng, stderr có `sổ không có sha — chạy lại mọi eval`; (d) mốc dùng là D và không có dòng «khác mốc máy tính»; (e) round = 1 và eval đã xanh ở lần bị chặn nằm trong `carriedEvals`.
- AC-2: Given kho mẫu có lượt 2 sha B ghi hai lần chấm — (a) lần đầu sạch, lần sau mang dòng `cay-doi` cùng `luot_ts`; (b) lần đầu sạch, lần sau có dòng `thuoc-lech` cùng lượt ghi sau nó; (c) chỉ một lần chấm, mang `cay-doi` — When sinh args lượt 3 không khai mốc, Then ở (a) và (b) nguồn mang sang là lần sạch (`carriedEvals[].runId` của lần sạch) và mốc in ra là sha lần sạch; ở (c) không eval nào mang sang từ lượt 2 và stderr nêu `bỏ lần chấm cây đổi`; và dòng «thử lại CÙNG round» của một lượt BLOCKED hạ tầng in sha đủ 40 ký tự.
- AC-3: Given kho mẫu có `main` cục bộ đứng ở commit gốc và `origin/main` đã tiến thêm một commit chạm `src/c/z.js` (commit ấy là tổ tiên của HEAD), When sinh args, Then `diffBase` bằng merge-base với `origin/main`, vùng vật không chứa `src/c/z.js`, `mainBranch.source` là `remote` và stderr in `nhánh chính «origin/main» giải bằng remote`; đối chứng: kho mẫu không có `origin/main` thì `diffBase` bằng merge-base với `main`, `mainBranch.source` là `cuc-bo` và stderr in `giải bằng cuc-bo`.
- AC-4: Given kho mẫu có E4 khai `paths: [tests/thu-muc]` (thư mục có thật, không glob), lượt 1 E4 mã 0, lần sửa chạm `tests/thu-muc/x.mjs`, When sinh args lượt 2, Then E4 không nằm trong `carriedEvals` và stderr có một dòng vàng `E4: mục paths «tests/thu-muc» là thư mục — đọc như tests/thu-muc/**`; đối chứng: lần sửa chỉ chạm `docs/khac.md` thì E4 mang sang.
- AC-5: Given kho mẫu lượt 1 E1, E3, E5 mã 0 (E3 `paths: [_acceptance/demo/rang/**]`; E5 `cmd: config:executors.test.x`, `paths: [src/**]`), When sinh args lượt 2 sau (a) commit chỉ chạm `_acceptance/demo/kiem.mjs` (lớp `thuoc` của `phanLoai`, ngoài `paths` của E3); (b) commit chỉ đổi lệnh của `executors.test.x` trong `_acceptance/config.yaml`; (c) commit chỉ chạm `_acceptance/demo/luat-cham.json` và `_acceptance/demo/evidence-report.md` (lớp `ho-so`), Then (a) E3 không mang sang, lý do nêu `kiem.mjs`, E1 mang sang; (b) E5 không mang sang, lý do nêu `lệnh đã đổi`; (c) cả E1, E3, E5 mang sang.
- AC-6: Given kho mẫu lượt 3 REJECT ở sha C (E2 mã 1, không finding trong hợp đồng mức nặng), When sinh args sau (a) một commit chỉ chạm `_acceptance/demo/rang/chay.sh`; (b) lần chấm lại ở (a) cũng REJECT rồi thêm một commit chỉ chạm thước; (c) một commit chạm `src/b/y.js`; (d) như (a) với khoá `feature_loop.cung_luot_khi_vat_khong_doi: false`; (e) như (a) mà lượt 3 có finding trong hợp đồng mức nặng; (f) một commit chỉ chạm `tests/x.test.mjs`; (g) một commit chỉ chạm `_acceptance/config.yaml`, Then (a) và (g) `round` = 3, stderr `vật không đổi từ lượt 3 — chấm lại CÙNG lượt, không đếm vào trần`, `carriedEvals` gồm E1; (b) `round` = 4 và stderr `lượt 3 đã chấm lại một lần khi vật không đổi`; (c), (d), (e), (f) `round` = 4 và không có dòng «chấm lại CÙNG lượt». Vật = lớp `vat` của `scripts/lib/phan-loai.mjs`.
- AC-7: Given chuỗi 18d dựng lại bằng mã — chín lần chấm theo đúng dãy verdict và dãy «vật đổi / không đổi» của hồ sơ `nhan-can-va-doi-nguoi-giu` (r1 REJECT · r2 REJECT · r3 REJECT · r4 PASS, vật không đổi · r5 BLOCKED hạ tầng · r5b REJECT · r6 REJECT · r7 REJECT, vật không đổi · r8 PASS, vật không đổi), mỗi bước sinh args bằng `s4-args` của bản gốc `b51865e5a` (dựng bằng `git archive b51865e5a plugins`, khai `--carry-anchor` = sha lượt 4 ở mọi lượt sau lượt 4 như hồ sơ thật) rồi bằng `s4-args` của cây đang chấm (không khai mốc) — When đếm số lượt khác nhau, số lần chấm mang sang ≥ 1 eval, và số thẻ «Lối ra» = số lần chấm REJECT ở lượt ≥ 3 mà lần chấm kế tiếp là lượt mới (tại đó `loiRa` của bản tương ứng trả khác null), Then stdout in `18d truoc: luot <a> · loi-ra <b> · mang-sang <c> | sau: luot <x> · loi-ra <y> · mang-sang <z>` với x < a, y < b, z > c; và ca của đề bài — sổ tám lượt, lượt 8 REJECT ở sha H, một eval đỏ mà chạy riêng thì xanh, commit kế chỉ chạm thước — cho round 8, `carriedEvals` gồm mọi eval khác, và sau khi ghi lần chấm lại PASS thì `loiRa` trả null.
- AC-8: Given `so-khoa.cjs` của cây đang chấm và kho mẫu không khai khoá nào, When chạy `node plugins/acceptance-gate/scripts/so-khoa.cjs --kiem` rồi đọc ba khoá làn `may-bat` có bộ đọc ở `scripts/` (`repin_retry`, `suites_after_evals`, `cung_luot_khi_vat_khong_doi`) qua bộ đọc thật của từng khoá, Then `--kiem` xanh khi mọi dòng có `gia_tri_bat`, `ton_tien`, `kho_dao`, mọi dòng `kho_dao` ở làn `nguoi-quyet`, mọi dòng `may-bat` có `gia_tri_bat` và `kho_dao` false, làn `may-bat` có đúng năm khoá `repin_retry`, `red_on_base`, `risk_tiers.stale_scope`, `suites_after_evals`, `cung_luot_khi_vat_khong_doi`, và `lo_trinh.chan`, `repin_parallel_suites`, `route_out_of_contract` ở làn `chinh-sach`; mỗi bộ đọc trả `gia_tri_bat` khi kho không khai, trả tắt khi kho khai `false` (hay `0`), trả đúng giá trị kho khai khi kho khai giá trị khác; đối chứng đỏ: một bộ đọc đọc thẳng khoá thay cho `docKhoa` thì ca đỏ và nêu tên tệp ấy.
- AC-9: Given kho mẫu không khai khoá nào, When chạy `so-khoa.cjs --nang`, rồi `--nang --bat gap_probe,feature_loop.repin_scope --write`, rồi `--nang --bat gop_tha_o_do_san --write`, rồi `--nang --bat khong_co --write`, Then lần một in đúng một dòng cho mỗi khoá chưa khai của làn `nguoi-quyet` và `chinh-sach`, mỗi dòng đủ năm ô «khoá · lợi · đánh đổi · cách đảo · khuyến nghị», đúng một dòng «đang bật mặc định» cho mỗi khoá `may-bat` kho chưa khai, kèm cách tắt, và một dòng nhắc cho mỗi mảnh khai báo của lớp (`suite_paths`, `suites_from_ci`, `model_carry_cmd`) kho chưa khai; lần hai thêm đúng hai dòng vào `_acceptance/config.yaml` với giá trị `gia_tri_bat` của khoá (0 dòng xoá) và lần `--nang` sau không còn dòng của hai khoá ấy; lần ba không ghi `_acceptance/config.yaml` và in `gop_tha_o_do_san sống ở dieu-phoi.config.json — sửa tay ở tệp ấy`; lần bốn thoát 2 và nêu `khong_co`.
- AC-11: Given kho mẫu không khai `feature_loop.red_on_base` và `risk_tiers.stale_scope`, có một eval khai `paths` và một tệp ngoài `paths` đổi sau pin, và một đỏ có sẵn trên nhánh chính ở ô hồ sơ không chạm, When chạy `pre-merge-check.sh` và lệnh xét bằng chứng cũ (`pr-san-sang.mjs --chi-xet`), Then cả hai coi tệp ngoài `paths` là không làm bằng chứng cũ và đỏ có sẵn không chặn hồ sơ, như kho khai `stale_scope: paths` và `red_on_base: true`; kho khai `stale_scope: all` và `red_on_base: false` thì hành vi y như trước vòng; giá trị mặc định ở `lib/` khớp `gia_tri_bat` của sổ khoá (một ca so hai nguồn, đỏ khi lệch).
- AC-10: Given cây đang chấm, When đọc khối `LUAT-LUOT-CHAM` của `plugins/dispatch/scripts/mau/LUAT.md`, khối `TRAN-LUOT-LOI-RA` và đoạn S4 chuẩn bị args của SKILL `plugins/feature-loop/skills/feature-loop/SKILL.md`, bốn hạt giống `docs/plans/2026-12-21-hat-giong-carry-bo-lan-cham-cay-doi.md`, `docs/plans/2026-10-11-hat-giong-s4-args-nhanh-chinh-cuc-bo.md`, `docs/plans/2026-10-17-hat-giong-s4-args-moc-so-main-cuc-bo-cu.md`, `docs/plans/2026-11-27-hat-giong-s4-args-goc-so-nhanh-cuc-bo.md`, và `GUIDE.md`, Then khối `LUAT-LUOT-CHAM` nói điều 1 có răng `vat-khong-doi` và chỉ điều 2, 3 còn là lời dặn; khối `TRAN-LUOT-LOI-RA` nêu bước sinh args (hỏi «cùng lượt») trước khi trình thẻ ở REJECT chạm trần; SKILL không còn câu «Round ≥ 2 PHẢI khai đường carry tường minh» và không còn luật khai `--carry-anchor <verified_commit>`; bốn hạt giống mang dòng `Trạng thái: đã đóng — luot-cham-chi-sinh-khi-vat-doi`; bảng sổ khoá trong `GUIDE.md` bằng từng byte đầu ra `so-khoa.cjs --bang`.

## Coverage

Không gian dựng từ bảng hình dạng (`bang-hinh-dang.md` §2) và năm mảnh của thiết kế — dòng descope «bỏ coverage-scan» ở sổ.

- Trục A — hình dạng còn hở được đóng: H1 mốc khai sai → AC-1 · H3 nguồn cây đổi → AC-2 · H2 mốc so cục bộ → AC-3 · lỗ thư mục trần → AC-4 · lỗ thước hồ sơ → AC-5 · H6 vật không đổi → AC-6, AC-7 · H7, H8 sổ khoá → AC-8, AC-9 [thước CE: bảng hình dạng §2 — mỗi hàng «nổ» có một AC hoặc một dòng Out of scope]
- Trục B — chiều của mỗi nhánh: mang/không mang · đối chứng · khai lệch · sổ đời cũ · khoá tắt · lần thứ hai [thước CE: luật K8 «thử lại MỘT lần», luật đổi schema có đường đọc cũ] → AC-1, AC-2, AC-4, AC-5, AC-6
- Trục C — đo trên ca thật dựng lại [thước CE: đề bài «ít nhất một ca dựng lại hình dạng 18d»] → AC-7
- Trục E — bật mặc định [thước CE: lời chủ kho ở Cổng Phạm vi 21/12 «khóa bật mặc định như lý do có vòng này»] → AC-8, AC-9, AC-11
- Trục D — lời thành răng [thước CE: luật «cấm dặn bằng lời làm nghiệm»] → AC-10

- Later: chạy lại eval đỏ trong workflow; băm `paths` mặc định; thẻ Cổng Phạm vi gắn cờ eval phủ trọn bộ thử. Never: bỏ trần ba lượt.

## Đường đo

- Ngưỡng SỐNG của ô «lượt mà vật không đổi không thành lượt mới và không sinh thẻ Lối ra» — dòng `18d truoc: … | sau: …` của
  `rang/chay.sh CM7` · AC-7.
- «mốc mang sang tự tính từ run-log» — dòng `mốc mang sang … — tự tính từ run-log` · AC-1.
- Ngưỡng CHẾT (tỉ lệ lượt REJECT chỉ hạ tầng ở kho nhận sau 30 ngày): CHƯA ĐO — vòng này không dựng phép đo ấy; số đọc tay
  từ dòng `round-tally` trong `run-log.jsonl` của kho nhận, như nền 11,8 % của hạt giống 18d §11.

## Out of scope

- Chạy lại eval đỏ MỘT lần trong `acceptance-verify.js` và nhãn «đỏ sẵn trên nền» ở lượt chấm (đề bài mục 2): khe C đo
  3,5–5,7 % và đã giảm theo luật «thử trước s4» của kho (18 → 3); AC-6 phủ ca vật không đổi. Ngưỡng mở: ≥ 2 vòng trong một
  tuần chạm trần với lượt đỏ chỉ vì eval ngoài vùng vật mà chạy riêng xanh — ghi vào hạt giống 17/10.
- Mang sang theo băm `paths` mặc định và hai lỗ của `carry_inputs` (đề bài mục 4): 0/5 kho khai `carry_inputs`; `paths` làm
  đầu vào băm mở toang ở 35 mục thư mục trần. Ngưỡng mở: ≥ 1 kho khai `carry_inputs` cho ≥ 3 eval.
- Thẻ Cổng Phạm vi gắn cờ eval có `paths` phủ trọn bộ thử hoặc `long_running` ≥ 60 (đề bài mục 6): hạt giống 18d khe F.
- `acceptance-verify.js`: không sửa. Ở `lib/**` và `pre-merge-check.sh` chỉ sửa đúng chỗ năm khoá cần — tệp mới `lib/khoa-mac-dinh.cjs` (nguồn duy nhất của giá trị mặc định), bộ đọc `red_on_base` trong `lib/do-san-tren-nen.cjs`, bộ đọc `risk_tiers.stale_scope` trong `lib/tep-lenh.cjs` và `pre-merge-check.sh` (chủ kho nhận ở Gate 1.5, 21/12); tệp khác của `lib/**` và `hooks/**` không sửa. Nhãn `cay-doi`/`lech` đọc qua `lib/nhan-canh-gay.cjs`, gọi không sửa.

## Notes

- Lượt chấm của chính vòng này chạy `s4-args` từ bản đã cài — vòng không hưởng thay đổi của chính nó.
- Đường đọc cũ: sổ không có `sha` → chạy lại hết (AC-1c); `--carry-anchor` vẫn nhận (AC-1b); dòng sổ khoá cũ không có hai
  trường mới thì bộ đọc coi là `false` và `--kiem` gọi tên dòng thiếu.
- Lệnh của hồ sơ: `bash _acceptance/luot-cham-chi-sinh-khi-vat-doi/rang/chay.sh <ca,…>` — đỏ khi thiếu dòng `PASS: [<ca>]`.
- Known limits — chọn ở Cổng Bằng chứng 2026-12-22:
  - Ngoài-1: Ma trận LS-7 chưa có ô «kho không khai stale_scope», nên cảnh báo đường dẫn sai ở mặc định mới chưa được bài
    kiểm nào đo trọn; ai đổi lại mặc định thì cảnh báo có thể lệch mà không ai hay.
  - Ngoài-2: Bản sửa sau một lần trả lại mà chỉ thêm một tệp mã mới chưa commit có thể bị coi là «vật không đổi» và chấm lại
    cùng lượt, nên trần ba lượt có thể nới ra trong ca hẹp này.
  - Ngoài-3: Ở môi trường in cảnh báo phụ, bước kiểm trước khi gộp có thể đọc nhầm khoá xét bằng chứng cũ và chặn gộp giả;
    chạy lại hoặc dọn cảnh báo là gỡ được.
  - Ngoài-4: Tệp mã hay tệp thử mới chưa commit không được tính khi quyết định chấm lại cùng lượt (cùng gốc với Ngoài-2).
  - Ngoài-5: Ở kho chưa có tệp cấu hình, bước sẵn sàng có thể báo «bằng chứng còn mới» trong khi bước trước khi gộp chặn —
    lệch về phía chặn; thêm tệp cấu hình là gỡ được.
  - Ngoài-6: Dòng «cây đổi» và «thước lệch» trong bài thử dựng tay, nên khuôn ghi thật đổi thì bài thử vẫn xanh trong khi
    luật bỏ lần chấm xấu có thể hỏng.
  - Ngoài-7: Dòng lỗi, dòng tổng kết lượt và dòng ghim lại trong bài thử cũng dựng tay, nên luật chặn chấm lại cùng lượt khi
    có lỗi nặng có thể hỏng âm thầm nếu khuôn dòng thật đổi.
  - Ngoài-8: Phép quét «không tệp nào đọc thẳng năm khoá» mới chứng minh bắt được một trong bốn cách đọc sai; ba cách còn lại
    chưa có chiều đỏ.
