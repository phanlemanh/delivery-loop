# Kế hoạch thi công — luot-cham-khong-chay-lai-dieu-da-biet (S2)

Nguồn: `design.md` (luật từng nhánh), `contract.md` (AC-1…AC-10), `evals.yaml` (E1…E10, dòng ghim của từng ca). Kế hoạch
nằm trong hồ sơ vì `docs/superpowers/plans/` ở ngoài vùng của hàng (AC-10). Mọi task chạm chung `s4-args.mjs` /
`acceptance-verify.js` / tệp ca, nên tất cả `independent: false` — chạy tuần tự.

Luật chung cho mọi task (CLAUDE.md của kho):
- TDD: ca đỏ trước (commit test trước commit vật khi tách được), rồi vật.
- Mỗi phép đo mới có đối chứng dương (vật lành → xanh) và chiều đỏ ghim đúng thông điệp; kho mẫu do mã sinh trong thư mục
  tạm; mọi đường dẫn suy từ vị trí tệp ca; bản base lấy trọn thư mục bằng `git archive`.
- Tệp ca: `tests/workflows/luot-cham-khong-chay-lai.test.mjs`, chọn ca bằng biến `LC_CA=LC1,LC2`; mỗi ca in
  `PASS: [<ca>]` và đúng dòng tóm tắt mà `evals.yaml` ghim. Không có `LC_CA` thì chạy mọi ca LC1–LC8 (tệp nằm trong
  `tests/workflows/*.test.mjs` nên khoá bộ test `workflows` chạy nó).
- Kho không khai gì → args và lượt chấm giống bản trước từng byte: mọi khoá args mới chỉ CÓ MẶT khi có giá trị.
- Không đổi số phiên bản (luật đợt 9). `_acceptance/config.yaml` chỉ thêm dòng (luật đợt 15).

## T1 — H2a: khoá bộ test mang sang theo `suite_paths` (phục vụ E1, E2, E3)
Files: `plugins/feature-loop/scripts/carry-plan.mjs` (hàm xuất `planSuites`), `plugins/feature-loop/scripts/s4-args.mjs`
(đọc `feature_loop.suite_paths` bằng `resolveConfigList`, tính lần sửa = `git diff anchor..HEAD` trừ `TEP_LAN_GHI` của
`scripts/lib/dung-lai-model.mjs`, kiểm cây sạch bằng `git status --porcelain`, args `carriedSuites`, dòng stderr
`<khoá> không mang sang — <lý do>` chỉ cho khoá có khai), `plugins/feature-loop/workflows/acceptance-verify.js` (bỏ lệnh
khoá mang sang khỏi `byCmd` trừ khi eval chưa mang dùng cùng lệnh; dòng `SUITE-…` mang `run_id` gốc + `carried_from_round`;
hàng `lenh` trạng thái `mang-sang` ở `bang-dieu-kien`; báo cáo nêu khoá — lượt; chặn «không có gì FRESH» giữ nguyên),
tệp ca LC1–LC3.
Verify: `bash _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh LC1,LC2,LC3` · `node tests/workflows/carry-plan.test.mjs` ·
`node tests/workflows/acceptance-verify.test.mjs` · `for f in tests/scripts/s4-args-*.test.mjs; do node $f; done`.
independent: false.

## T2 — H2b: lệnh eval đỏ thì bộ test không chạy (phục vụ E4, E5)
Files: `s4-args.mjs` (args `suitesAfterEvals: true` chỉ khi khoá bật), `acceptance-verify.js` (chuỗi bộ test bắt đầu sau
nhánh eval; eval đỏ → không lệnh bộ test nào, dòng `suite-bo-qua`, hàng `khong-chay`, REJECT; cannotRun không tính đỏ;
nhóm chạy-riêng giữ sau cả hai), tệp ca LC4–LC5.
Verify: `rang/chay.sh LC4,LC5` + bộ test vùng như T1. independent: false.

## T3 — H2c: `carry_inputs` theo băm đầu vào (phục vụ E6)
Files: `s4-args.mjs` / `carry-plan.mjs` (băm: `process.version` · lệnh đã giải · `khoiEval` · `chuTieuChi` · `<tệp>\t<blob>`
đã sắp trên `git ls-files -co --exclude-standard` · `git:<ref>\t<sha>`; nguồn = dòng mới nhất chạy thật của chính hồ sơ,
cùng băm, mã đúng mong đợi, không cannot_run, run_id đúng hình, lượt nhỏ hơn, `ts` ≤ 7 ngày; `--no-carry` tắt; cặp
`(cross-layer)` áp trên hợp hai nhánh; ref không giải được → lý do có tên), `acceptance-verify.js` (ghi
`carry_inputs_hash` lên dòng eval khi có), tệp ca LC6.
Verify: `rang/chay.sh LC6` + bộ test vùng. independent: false.

## T4 — AC-7 byte-bằng và AC-8 bảy kim tiêm (phục vụ E7, E8)
Files: tệp ca LC7 (bản gốc vòng dựng bằng `git archive <merge-base> plugins` vào thư mục tạm), LC8 (bản sao trọn
`plugins/feature-loop/scripts` cho kim script, `srcOverride` của harness cho kim workflow; mỗi kim khớp đúng một lần).
Verify: `rang/chay.sh LC7` · `rang/chay.sh LC8`. independent: false.

## T5 — Khai báo kit, sổ khoá, tài liệu, răng LC9/LC10 (phục vụ E9, E10)
Files: `_acceptance/config.yaml` (thêm `feature_loop.suite_paths` `"<khoá> **"` cho cả 11 khoá — chỉ thêm dòng),
`plugins/acceptance-gate/scripts/so-khoa.cjs` (hai dòng SO_KHOA), `GUIDE.md` (bảng vẽ lại bằng `so-khoa.cjs --bang`; mục
mô tả ba khai báo), `plugins/feature-loop/skills/feature-loop/SKILL.md` (S4: «suite LUÔN chạy lại» → luật mới),
`_acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/do.mjs` (LC9, LC10 kèm ca đối chứng đỏ),
`_acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/dem.mjs` (lệnh đếm hai ngưỡng ở Notes của hợp đồng).
Verify: `rang/chay.sh LC9,LC10` · `node plugins/acceptance-gate/scripts/so-khoa.cjs --bang` khớp GUIDE ·
bộ test `scripts_*`, `plugins_*` của kho một lần trên cây đã commit (luật đợt 28). independent: false.
