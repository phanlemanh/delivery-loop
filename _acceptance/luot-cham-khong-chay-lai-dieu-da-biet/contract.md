---
schema_version: 1
feature: Lượt chấm S4 không chạy lại điều đã biết — khoá bộ test mang sang theo paths của nó, eval đỏ thì bộ test không chạy, eval khai đầu vào mang sang theo băm; kho không khai gì chạy như bản trước từng byte
slug: luot-cham-khong-chay-lai-dieu-da-biet
owner: phanlemanh@gmail.com
risk_tier: T2      # carry-plan.mjs + s4-args.mjs + acceptance-verify.js + so-khoa.cjs + tài liệu + test — không chạm lib/**, hooks/**, pre-merge-check.sh, recheck-evidence.cjs
surfaces: [cli]
status: signed-off
design_doc: _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/design.md
approved_by: Phan Le Manh
approved_at: 2026-12-03
---

# Acceptance Contract: luot-cham-khong-chay-lai-dieu-da-biet

## Context

Hàng TC7 của lộ trình kit, đợt `moc-c-0212`; Cổng Đáng ký build 02/12. Neo: crm `nang-kit-3-3-0` (ba lượt chấm 30/11, bộ test
chạy trọn ở lượt đã chắc REJECT, phép đo cây cố định chạy ở cả ba lượt) và hồ sơ kit `anh-ui-check-tren-the-ky` (lượt 2 sửa
chín dòng một tệp test mà chạy lại đủ 11 lệnh). Thiết kế, ba khai báo mới và lối đã loại: `design_doc`.

«Kho mẫu» trong mọi tiêu chí = kho git do mã sinh trong thư mục tạm, có `_acceptance/config.yaml` với hai khoá bộ test
`executors.test.a` (lệnh `bo-a`) và `executors.test.b` (lệnh `bo-b`), hồ sơ `demo` ở `implemented`. «Chạy lượt» = sinh args
bằng `plugins/feature-loop/scripts/s4-args.mjs` của cây đang chấm (`--ag-root` = `plugins/acceptance-gate` của cây ấy) rồi
chạy `plugins/feature-loop/workflows/acceptance-verify.js` qua `tests/workflows/harness.mjs` với tác tử giả trả kết quả định
sẵn cho từng lệnh; dòng run-log của lượt được ghi vào hồ sơ và commit như vòng thật. «Lời gọi chạy lệnh X» = lời gọi tác tử
nhãn `machine:X`. «Lượt 1» chạy ở commit X với mọi lệnh mã 0 trừ khi tiêu chí nói khác.

## Criteria

- AC-1: Given kho mẫu khai `suite_paths` `"executors.test.a src/a/**"` và `"executors.test.b src/b/**"`, lượt 1 đã chạy, lần sửa chỉ đổi `docs/ghi.md`, When chạy lượt 2 với `--carry-anchor X`, Then args có `carriedSuites` đúng hai mục, không có lời gọi chạy `bo-a` hay `bo-b`, run-log lượt 2 có hai dòng `SUITE-…` mang đúng `run_id` lượt 1 và `carried_from_round: 1`, bảng điều kiện có hai hàng `lenh` trạng thái `mang-sang` vòng 1, và dữ liệu mang sang gửi tác tử tổng hợp ghép mỗi lệnh với lượt 1; và khi chạy tiếp lượt 3 (`--carry-anchor` = commit lượt 2, lần sửa chỉ đổi `docs/ghi2.md`) thì hai dòng `SUITE-…` lượt 3 vẫn mang `run_id` lượt 1 và `carried_from_round: 1`, không cặp lệnh–lượt nào trỏ lượt 2.
- AC-2: Given kho mẫu của AC-1, lần sửa đổi `src/a/x.js`, When chạy lượt 2 với `--carry-anchor X`, Then có đúng một lời gọi chạy `bo-a` và dòng `SUITE-…` của nó mang `run_id` mới không có `carried_from_round`, còn `bo-b` mang sang như AC-1; `s4-args` in dòng `executors.test.a không mang sang — lần sửa chạm src/a/x.js`.
- AC-3: Given kho mẫu của AC-1 và mười ca dựng từ nó — (a) khoá `b` không có dòng `suite_paths`; (b) `SUITE-…` của `bo-b` lượt 1 mã 1; (c) lượt 1 `bo-b` `cannot_run`; (d) lệnh của khoá `b` đổi thành `bo-b2`; (e) lần sửa đổi `_acceptance/config.yaml`; (f) cây còn tệp chưa commit `src/c.js`; (g) lượt 2 chạy `--no-carry`; (h) dòng lượt 1 mang hai sha khác nhau; (i) cả hai khoá khai `**` và lần sửa đổi `_acceptance/demo/evals.yaml`; (j) cả hai khoá khai `**` và lần sửa chỉ đổi `_acceptance/demo/run-log.jsonl` cùng `_acceptance/demo/evidence-report.md`; (k) cả hai khoá khai `**` và `_acceptance/demo/evals.yaml` sửa mà chưa commit — When chạy lượt 2, Then ở mười ca (a)–(i), (k) có lời gọi chạy `bo-b` và khoá `b` không nằm trong `carriedSuites`, ở ca (j) cả hai khoá mang sang (đối chứng dương) — và ở (b)–(i), (k) `s4-args` in một dòng lý do nêu khoá `b`, ở (a) không dòng nào nêu khoá `b`.
- AC-4: Given kho mẫu khai `suites_after_evals: true` và hai eval máy E1 (lệnh `do-1`), E2 (lệnh `do-2`), tác tử giả trả `do-2` mã 1, When chạy lượt 1, Then verdict REJECT, không có lời gọi chạy `bo-a` hay `bo-b`, run-log có đúng một dòng `kind: suite-bo-qua` với `evals_do: ["E2"]` và `lenh` gồm `bo-a`, `bo-b`, và bảng điều kiện có hai hàng `lenh` trạng thái `khong-chay` lý do nêu «E2».
- AC-5: Given kho mẫu của AC-4, When chạy lượt 1 với (a) mọi eval mã 0, (b) `do-2` `cannot_run`, (c) khoá `suites_after_evals` vắng và `do-2` mã 1, Then ở (a) mọi lời gọi chạy `bo-a`, `bo-b` BẮT ĐẦU sau khi mọi lời gọi chạy `do-1`, `do-2` KẾT THÚC (so thứ tự sự kiện, không so đồng hồ) và verdict PASS; ở (b) `bo-a`, `bo-b` có chạy và verdict BLOCKED; ở (c) `bo-a`, `bo-b` có chạy và ít nhất một lời gọi chạy bộ test bắt đầu trước khi `do-2` kết thúc (hành vi cũ).
- AC-6: Given kho mẫu, eval E3 (lệnh `do-3`) khai `carry_inputs: [rang/dau-vao.txt, "git:<sha commit đầu kho mẫu>"]` và `paths: ["**"]`, lượt 1 chạy E3 mã 0, When chạy lượt 2 (lần sửa đổi `src/a/x.js`), lượt 3 (lần sửa đổi `src/b/y.js`) và tám biến thể của lượt 2 — (a) đổi một byte `rang/dau-vao.txt`; (b) đổi ref thành `git:HEAD`; (c) đổi chữ tiêu chí AC của E3 trong hợp đồng; (d) lượt 1 E3 mã 1; (e) `--no-carry`; (f) E3 khai `git:nhanh-do` từ lượt 1, `evals.yaml` giữ nguyên, nhánh `nhanh-do` tiến một commit; (g) E3 khai `git:khong-co` từ lượt 1 (ref không giải được); (h) dòng lượt 1 của E3 có `ts` sớm hơn lượt 2 tám ngày — Then lượt 2 và lượt 3 không có lời gọi chạy `do-3` và dòng E3 của cả hai mang `run_id` lượt 1 cùng `carried_from_round: 1`; mỗi biến thể (a)–(h) có đúng một lời gọi chạy `do-3`, và (g) có một dòng lý do nêu `khong-co`; dòng E3 nơi nó chạy thật mang `carry_inputs_hash` 64 ký tự hex.
- AC-7: Given kho mẫu không khai `suite_paths`, `suites_after_evals` hay `carry_inputs`, When sinh args lượt 1 và lượt 2 (`--carry-anchor`) bằng `s4-args.mjs` của cây đang chấm và bằng `s4-args.mjs` của commit gốc vòng (dựng bằng `git archive` trọn `plugins/`), rồi chạy mỗi bộ args qua workflow của cây và workflow của commit gốc với cùng tác tử giả, Then hai tệp args giống nhau từng byte sau khi thay đường gốc của mỗi bản dựng bằng cùng một nhãn và bỏ hai trường mang giờ chạy `invokedAt` và `cayChup`, và hai lượt cho cùng dãy nhãn lời gọi tác tử, cùng các dòng run-log và cùng verdict — so cả ca mọi lệnh xanh và ca một lệnh eval đỏ.
- AC-8: Given bản sao của các tệp vật, When chạy phép đo của AC-1 đến AC-6 trên bản chưa tiêm rồi trên bảy bản tiêm — (a) carry-plan bỏ phép so `paths` của khoá → «LC2 bo-a mang sang khi lần sửa chạm paths»; (b) workflow vẫn chạy lệnh khoá đã mang sang → «LC1 bo-a chạy khi đã mang sang»; (c) workflow mở chuỗi bộ test cùng lúc nhánh eval khi khoá bật → «LC4 bộ test chạy khi eval đỏ»; (d) băm đầu vào bỏ nội dung tệp → «LC6 do-3 mang sang khi đầu vào đổi»; (e) lần sửa trừ cả thư mục hồ sơ thay vì hai tệp → «LC3 khoá b mang sang khi hồ sơ đổi»; (f) bỏ phép kiểm cây sạch → «LC3 khoá b mang sang khi cây bẩn»; (g) băm đầu vào bỏ danh sách ref đã giải → «LC6 do-3 mang sang khi ref đổi» — Then bản chưa tiêm xanh và mỗi bản tiêm đỏ với đúng thông điệp ghim; mỗi kim tiêm khớp đúng một lần trong nguồn trước khi tin màu đỏ.
- AC-9: Given `_acceptance/config.yaml`, `plugins/acceptance-gate/scripts/so-khoa.cjs` và `GUIDE.md` ở commit đang chấm, When đọc, Then mỗi khoá trong `feature_loop.suite_keys` của kho kit có ít nhất một dòng `suite_paths` mà glob của nó khớp `_acceptance/x/run-log.jsonl`; `SO_KHOA` có đúng một dòng cho `feature_loop.suite_paths` và một dòng cho `feature_loop.suites_after_evals`; và bảng sổ khoá trong `GUIDE.md` bằng từng byte đầu ra `so-khoa.cjs --bang`.
- AC-10: Given diff từ commit gốc vòng tới commit đang chấm, When liệt tệp đổi, Then mọi tệp thuộc danh sách vùng của hàng (`carry-plan.mjs`, `s4-args.mjs`, `acceptance-verify.js`, SKILL `feature-loop`, `so-khoa.cjs`, `GUIDE.md`, `tests/workflows/**`, `tests/scripts/s4-args-*`, `_acceptance/luot-cham-khong-chay-lai-dieu-da-biet/**`, tệp hạt giống `docs/plans/2026-12-03-hat-giong-kho-kit-khai-paths-tung-khoa-bo-test.md` mà OOS-1 trỏ, `tests/scripts/xanh-phai-duoc-chung.test.mjs` chỉ thêm ô ma trận, `docs/research/known-limits-ledger.tsv` chỉ thêm hàng của hồ sơ này) hoặc là `_acceptance/config.yaml` chỉ THÊM dòng (0 dòng xoá), `PRODUCT-MAP.md`, `LO-TRINH.html`.

## Coverage

Không gian dựng tay từ ba vế của ngưỡng ở ô cơ hội và sáu điều kiện mang sang của thiết kế (dòng descope «bỏ coverage-scan» ở sổ).

- Trục A — nhánh: H2a khoá bộ test · H2b thứ tự eval→bộ test · H2c băm đầu vào [thước CE: ba mã H2 của bản phạm vi mốc] → AC-1..AC-6
- Trục B — lối của mỗi nhánh: mang sang/bỏ qua · đối chứng chạy · điều kiện chặn · chuỗi ba lượt [thước CE: điều kiện 1–6 ở thiết kế H2a; ba trạng thái eval đỏ/xanh/không chạy được; các đầu vào của băm — tệp · ref đã giải · chữ tiêu chí · định nghĩa eval · hạn] → AC-1, AC-2, AC-3, AC-5, AC-6
- Trục C — kho không khai gì [thước CE: luật đợt mục 8, luật cân trên mọi kho] → AC-7
- Trục D — chiều đỏ của phép đo mới [thước CE: luật khai sinh phép đo] → AC-8
- Trục E — khai báo của chính kho kit và tài liệu [thước CE: luật đợt mục 5, 8; sổ khoá một nguồn] → AC-9; phạm vi tệp → AC-10

| Điều kiện H2a | Ca |
|---|---|
| 1 khoá có `paths` | AC-3 (a) |
| 2 có anchor | AC-3 (g) |
| 3 lượt trước xanh, cùng lệnh, cùng sha | AC-3 (b), (c), (d), (h) |
| 4 lần sửa không chạm glob (trừ hai tệp làn ghi) | AC-1, AC-2, AC-3 (i), (j) |
| 5 cấu hình không đổi | AC-3 (e) |
| 6 cây sạch (trừ hai tệp làn ghi) | AC-3 (f), (k) |

- Later: kho kit khai `suite_paths` hẹp theo từng khoá (cần đo đường đọc tệp của từng khoá — hạt giống). Never: mang sang bộ test khi không có `--carry-anchor`.

## Đường đo

Ba vế của ngưỡng ở ô cơ hội, mỗi vế một thước — số in từ `tests/workflows/luot-cham-khong-chay-lai.test.mjs` trong lượt chấm:

- «lần sửa chỉ chạm tệp ngoài `paths` của cả hai → lượt kế mang kết quả cả hai sang, báo cáo ghi rõ mang từ lượt nào; chạm
  một tệp trong `paths` của khoá thứ nhất → khoá ấy chạy lại, khoá thứ hai vẫn mang sang» — dòng `LC1 mang 2/2 · goi 0 · tu
  luot 1 · … · luot3 tu 1 2/2` và `LC2 bo-a chay 1 · bo-b mang · ly-do 1` · AC-1, AC-2
- «một lệnh eval đỏ → verdict REJECT và không tác tử nào chạy bộ test; mọi lệnh eval xanh → bộ test chạy» — dòng `LC4
  REJECT · goi-bo-test 0 · bo-qua 1` và `LC5 xanh: sau-eval 2/2 · PASS` · AC-4, AC-5
- «phép đo khai sha đầu vào không đổi → mang sang, đổi một sha → chạy lại» — dòng `LC6 luot2 mang · luot3 mang tu 1 · bien
  the chay 8/8 · …` · AC-6
- «args của bản trước (không khai gì) → lượt chạy đúng như bản trước» — dòng `LC7 args bang · nhan bang · runlog bang ·
  verdict bang (xanh, do)` · AC-7

## Out of scope

- Kho kit khai `suite_paths` hẹp theo từng khoá và bật `suites_after_evals`: hạt giống `docs/plans/2026-12-03-hat-giong-kho-kit-khai-paths-tung-khoa-bo-test.md`, cần đo đường đọc tệp và thời gian nhánh eval.
- Làn ghim lại (`repin-lane.mjs`) mang sang khoá bộ test: làn có luật riêng (`model_carry_cmd`), không đổi ở vòng này.
- Đường nền (`duong-nen.mjs`, NV2) và lưới trước-gộp (`pre-merge-check.sh`, `recheck-evidence.cjs`) đọc dòng `suite-bo-qua`
  hay `carry_inputs_hash`: dòng mới là trường lạ với bộ đọc cũ, bộ đọc bỏ qua.
- Dừng một tác tử đang chạy bộ test khi eval đỏ giữa chừng.

## Notes

- Lượt chấm của chính vòng này chạy `s4-args`, `carry-plan` và workflow từ bản đã cài 3.4.0 (luật đợt mục 11) — vòng không
  hưởng thay đổi của chính nó.
- Giới hạn khai: kho khai `suite_paths` thiếu một tệp mà bộ test thật sự đọc thì lượt mang sang màu xanh cũ trên cây mới.
  Máy không kiểm được đường đọc tệp. Lưới: CI chạy trọn bộ test trên PR trước Cổng Bằng chứng (luật đợt mục 25). Ngưỡng mở
  lại: ≥1 lượt PASS có khoá mang sang mà CI trên cùng commit đỏ đúng khoá ấy.
- Giới hạn khai: kho khai `carry_inputs` thiếu một tệp, hay phép đo phụ thuộc thứ ngoài tệp và ngoài phiên bản Node, thì eval
  mang xanh cũ sang. CI không chạy eval của hồ sơ nên không là lưới; lưới là làn ghim lại, nơi eval máy luôn chạy thật.
  Ngưỡng mở lại: ≥1 eval từng mang sang theo `carry_inputs` mà lượt ghim lại sau đó trên cùng hồ sơ đỏ đúng eval ấy.
- Hai ngưỡng trên đếm bằng `node _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/dem.mjs`.
- Giới hạn khai: `suites_after_evals` làm lượt xanh dài thêm thời gian nhánh eval; kho kit chưa đo thời gian ấy nên chưa bật.
- Cân trên mọi kho: kho không khai gì giống bản trước từng byte (AC-7). Kho nhận mốc tự chọn khai.
- Lệnh của hồ sơ: `bash _acceptance/luot-cham-khong-chay-lai-dieu-da-biet/rang/chay.sh <ca,…>` — đỏ khi thiếu dòng
  `PASS: [<ca>]` của bất kỳ ca nào.
- Ngoài-2 (máy định tuyến 2026-12-03, đề xuất S4 known-limits): Nếu kho khai danh sách đầu vào sai dạng, lượt chấm lặng lẽ chạy lại mọi phép đo như cũ mà không báo là lời khai đã bị bỏ qua. Người dùng chỉ thấy chấm chậm hơn mong đợi, không biết vì sao. — `plugins/feature-loop/scripts/s4-args.mjs`
- Ngoài-3 (máy định tuyến 2026-12-03, đề xuất S4 known-limits): Nếu kho gõ sai đường dẫn đầu vào của một phép đo, kết quả xanh cũ có thể được mang sang tới 7 ngày dù tệp thật đã đổi. Người dùng có thể tin một kết quả xanh đã lỗi thời. — `plugins/feature-loop/scripts/s4-args.mjs`
- Ngoài-4 (máy định tuyến 2026-12-03, đề xuất S4 known-limits): Bảng khoá trong tài liệu nói khoá này không có đánh đổi, trong khi thực tế khai thiếu tệp thì xanh cũ bị mang sang. Người đọc tài liệu có thể bật nó mà không biết rủi ro. — `plugins/acceptance-gate/scripts/so-khoa.cjs`
- Ngoài-5 (máy định tuyến 2026-12-03, đề xuất S4 known-limits): Khi một tệp được chuyển ra khỏi vùng của bộ test, lượt chấm có thể mang kết quả xanh cũ sang dù chạy lại sẽ đỏ. Người dùng có thể thấy xanh sai trong ca hiếm này. — `plugins/feature-loop/scripts/s4-args.mjs`
- Ngoài-6 (máy định tuyến 2026-12-03, đề xuất S4 known-limits): Một phép đo từng chập chờn có thể được mang sang như đã ổn định, nên lượt sau báo đạt thay vì chờ người xem xét. Người ký mất tín hiệu cảnh báo về phép đo không đáng tin. — `plugins/feature-loop/scripts/carry-plan.mjs`
- Ngoài-7 (máy định tuyến 2026-12-03, đề xuất S4 known-limits): Hai ca thử có thể vẫn xanh dù điều kiện riêng của chúng bị hỏng, vì có điều kiện khác cùng chặn. Người dùng không thấy ngay, nhưng phép thử kém nhạy hơn vẻ ngoài. — `tests/workflows/luot-cham-khong-chay-lai.test.mjs`
- Hạt giống của mục mức nặng chủ kho chọn «mở hợp đồng mới» ở Cổng Bằng chứng (eval mang sang theo băm mất mã mong đợi và dòng giới hạn): `docs/plans/2026-12-03-hat-giong-mang-sang-giu-ma-mong-doi.md`.
