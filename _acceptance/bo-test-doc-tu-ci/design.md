# Thiết kế — bộ test đọc từ CI (TC10)

Ô: `_acceptance/bo-test-doc-tu-ci/opportunity.md` (Cổng Đáng 05/12: build · (a) làm · (b) tách · T2). Số đo nền ở ô.

## Vấn đề, một đoạn

Lượt chấm S4 giữ khoá `s4` của máy ~73 phút, trong đó ~61 phút là các lệnh bộ test chạy nối tiếp tại máy — đúng bộ test mà
CI của PR đã chạy trên cùng commit trong ~8–11 phút thật, 13 mảnh song song. Trong đợt nhiều dãy, cái đắt là hàng chờ sau
khoá (dãy D1: 190 phút chờ). Máy còn là bàn đo nhiễu hơn CI (commit `cb0306df`: đường nền tại máy đỏ ba khoá, CI xanh).

## Cách làm đã chọn — đọc CI ở bước SAU lượt chấm, ngoài khoá `s4`

```
S3 xong ──► đẩy nhánh + PR nháp ─────► CI chạy bộ test (GitHub, ~8–11′)
   │                                         │
   └► lượt chấm S4 (giữ khoá s4): eval + hội đồng + soát + khoá bộ test KHÔNG khai
                │                            │
                └──────► doc-ci.mjs (KHÔNG giữ khoá): chờ lượt CI xong trên ĐÚNG sha lượt chấm
                                   │ xanh → dòng SUITE- mỗi khoá, mang mã lượt CI; báo cáo ghi «ci_run»
                                   │ đỏ   → verdict REJECT, gọi tên ô đỏ và khoá → về S3 như mọi REJECT
                                   │ chưa xong → thoát 3, một dòng đang chờ gì, không ghi byte nào
                                   └ ô thiếu/bỏ qua/huỷ → không tính xanh: verdict BLOCKED gọi tên khoá
thẻ Cổng Bằng chứng + làn V: khoá bật mà báo cáo chưa có `ci_run` của đúng verified_commit → từ chối, một dòng
```

1. **Khoá cấu hình (CỘNG — chủ kho phê ở Cổng Phạm vi, ADR 0018).** `feature_loop.suites_from_ci` — danh sách chuỗi
   `"<khoá bộ test> <mẫu tên job>"`, cùng hình với `feature_loop.suite_paths` (tách ở khoảng trắng ĐẦU: khoá không có khoảng
   trắng, tên job thì có). Mẫu chỉ có ký tự đại diện `*`. Một khoá khai nhiều dòng thì mọi job khớp mọi dòng đều phải xanh.
   Khoá tuỳ chọn `feature_loop.suites_from_ci_workflow` (tên tệp workflow, vd `gate.yml`) — vắng thì đọc mọi workflow chạy
   trên sha. Tên tiếng Anh theo luật V2 của đề xuất 28/11 («máy đọc tiếng Anh»), cùng họ `suites_after_evals`.
   Khoá bộ test KHÔNG khai vẫn chạy tại máy như cũ — nhờ vậy crm (CI không build) và kit (`kiem_ban_cai_moc` không có trên
   CI) bật được.
2. **`s4-args.mjs`.** Khoá vắng → không một byte nào khác. Khoá có → lệnh của các khoá đã khai bị rút khỏi `suiteCommands`,
   ghi vào `suitesFromCi: [{key, cmd, jobs:[mẫu…]}]` + `suitesFromCiWorkflow`. Sai khuôn (dòng không có mẫu, khoá không nằm
   trong `suite_keys`) → thoát 2 có tên, không sinh tệp (luật S4-ARGS-CLAUSE). Một khoá vừa khai đọc-từ-CI vừa khai mang sang
   (`suite_paths`) thì đọc-từ-CI thắng: lệnh đã không chạy tại máy thì không có gì để mang.
   `acceptance-verify.js` KHÔNG đổi đường phán quyết của nó: nó chỉ nhận ít lệnh bộ test hơn — `dryRun` cho thấy lệnh đã khai
   không nằm trong `distinctCommands`, tức không tác tử nào chạy nó. Workflow nhận `suitesFromCi` để báo cáo ghi một dòng
   «bộ test đọc từ CI: <k> khoá — khối do bước đọc CI ghi» (không phải câu hứa xanh).
3. **Cuối S3 — `pr-san-sang.mjs --cuoi-s3`.** Đẩy nhánh; chưa có PR thì mở một PR **nháp** (CI chỉ chạy khi có PR,
   `on: pull_request`); đã có PR thì chỉ đẩy. Bước PR-SAN-SANG ở Cổng 2 giữ nguyên như bản trước. Lối này là câu chỉ chủ kho
   trả lời (sổ, dòng thay d-…-4): ở kho kit CI chạy trên PR nháp và chuyển sẵn sàng KHÔNG mở thêm lượt (0/139 commit có ≥ 2
   lượt `gate`, ô cơ hội mục 2), nên «nháp» không mất gì ở kho mẫu của vòng; bẫy `ready_for_review` chỉ có ở crm và Inventory,
   hai kho vòng này không bật. Lối kia — PR sẵn sàng ngay — đổi bước Cổng 2 của mọi kho và lộ PR cho người duyệt, bot duyệt
   từ cuối S3, kể cả qua các lượt REJECT. Không cần hợp đồng `verified`.
4. **`doc-ci.mjs` (mới, `plugins/feature-loop/scripts/`).** Đọc `invokedSha` của tệp args lượt cuối (cùng bộ chọn tệp args
   với `thuoc-vat.mjs`), hỏi `gh run list --commit <sha> --json databaseId,headSha,status,conclusion,updatedAt,workflowName`,
   LỌC `headSha === sha` (không tin bộ lọc của gh — đối chứng), chọn lượt `completed` có `updatedAt` mới nhất (lượt đang chạy
   mới hơn bị bỏ qua), đọc `gh run view <id> --json jobs`, khớp mẫu từng khoá. Chờ bằng `--cho <phút>` nhịp 30″ (biến
   `DOC_CI_NHIP_MS` cho test). Ghi khi `--write`: run-log trước (một dòng `SUITE-<khoá>` mỗi khoá: `run_id: ci-<id lượt>-<khoá>`,
   `exit_code` 0/1 hoặc `cannot_run`, `cmd`, `ci_run_id`, `ci_sha`, `ci_jobs`), rồi báo cáo: frontmatter `ci_run: <id> <sha>`,
   khối «### Bộ test đọc từ CI» theo khuôn SUITE-BLOCK-TEMPLATE (cùng `run_id` — bộ đối chiếu L2 thấy), và đỏ thì
   `verdict: REJECT`, thiếu ô thì `verdict: BLOCKED` (chỉ HẠ, không bao giờ nâng). Mã thoát: 0 xanh · 1 đỏ · 3 chờ · 4 ô không đọc
   được · 2 dùng sai/khoá vắng. `gh` gọi bằng tên trong PATH — test đặt `gh` giả đầu PATH.
   Hai chốt trước khi chờ (phản biện F3, F4): (a) **ngoài khoá s4** — phiên là thợ của một đợt (`trong-dot.mjs` trả `thu_muc`,
   `day`) mà `<thu_muc>/khoa/s4/chu.json` ghi `phien` bằng dãy của mình → thoát 2 «đang giữ khoá s4 — nhả trước khi đọc CI»,
   không gọi `gh`; bất biến «chờ CI không nằm trong khoá» do vật giữ, không do lời dặn. (b) **sha chưa lên PR** — không lượt
   nào (kể cả đang chạy) trên sha, và `gh pr view --json headRefOid` khác sha hoặc không có PR → thoát 4 «sha <sha7> chưa lên
   PR»; sha là đầu PR mà chưa có lượt → 3.
5. **Thẻ và làn V.** `gate-card.js` (Cổng 2, hồ sơ chưa ký) và `khong-can-nguoi.mjs`: khoá bật mà frontmatter báo cáo
   thiếu `ci_run`, hoặc sha của nó khác `verified_commit` → thẻ thoát 2 với `gate-card: chờ lượt CI — …` (ngoài khối
   NO-DOSSIER-GUARD, không đụng năm thông điệp cũ), làn V thoát 2 «còn cần đọc CI». Có `ci_run` → thẻ in một dòng
   mà màu suy từ **run-log**, không từ sự có mặt của `ci_run` (phản biện F2): mọi dòng `SUITE-` mang `ci_run_id` ấy mã 0 →
   «Bộ test đọc từ CI: xanh · lượt <id> trên <sha7> · k khoá»; có mã ≠ 0 → «đỏ · khoá <…>»; có `cannot_run` hoặc thiếu khoá →
   «chưa đọc được · khoá <…>». Khoá «bật» = danh sách có ≥ 1 dòng; vắng hay rỗng là tắt (AC-1). Bộ đọc chung một vị từ nhỏ đặt
   trong `plugins/acceptance-gate/scripts/` (không chạm `lib/**` — giữ T2).
6. **Skill `feature-loop`.** Một khối marker `DOC-CI`: khoá bật → cuối S3 chạy `--cuoi-s3`; sau Workflow — trong đợt: nhả
   khoá s4 NGAY khi Workflow ghi verdict — rồi, TRƯỚC khi đặt `verified`/chạy DINH-TUYEN/`khong-can-nguoi`, chạy
   `doc-ci.mjs --write --cho 30`; thoát 1 → REJECT như thường; 3 → chạy lại một lần nữa, vẫn 3 → BLOCKED hạ tầng gọi người
   (trần chờ 60′); 4 → BLOCKED hạ tầng (thử lại một lần); 2 vì còn giữ khoá → nhả khoá rồi chạy lại.
7. **Kho kit bật khoá (kho mẫu, dogfood) — CỘNG, chủ kho phê ở Cổng Phạm vi.** Mười khoá ánh xạ vào job CI (`scripts_mjs_1..3`
   → `tests · scripts mjs *`, `hooks`/`workflows`/`product_map` → `tests · hooks + workflows + ban do`…); `kiem_ban_cai_moc` ở
   lại máy. Lượt chấm của CHÍNH vòng này chạy theo cách mới (S4 dùng bản của cây — hồ sơ so-khoa-mot-nguon).

## Lối đã loại

- **Đọc CI trong workflow bằng một tác tử chờ** — workflow không có gh/fs, tác tử chờ phải ôm khoá s4 suốt thời gian chờ và
  vượt trần 600″ của công cụ chạy lệnh: trái đúng ý «khoá s4 chỉ giữ chặng nhanh».
- **Đọc kết luận cả workflow** — 11/25 lượt PR đỏ gần nhất chỉ đỏ ô `gate` (chờ ký), bộ test xanh. Phải đọc từng job.
- **Tự rơi về chạy tại máy khi GitHub hỏng** — giấu sự phụ thuộc chủ kho đã chấp nhận; đường đảo là tắt khoá (một dòng).
- **Mở PR sẵn sàng ngay cuối S3** — bản thiết kế đầu chọn lối này với căn cứ «một lối»; phản biện F1 chỉ ra lối nháp còn
  sống ở kho kit (CI chạy trên nháp, chuyển sẵn sàng không mở thêm lượt). Nay là câu hỏi cho chủ kho, máy khuyên nháp.
- **Ánh xạ khoá↔job bằng tên tự suy** — kit chia 3 mảnh mjs, CI chia 7; kho phải khai.

## Giới hạn đã biết

- `doc-ci` tin tên job; job đổi tên trong workflow mà cấu hình không đổi → mẫu không khớp → thoát 4 có tên (fail-closed, không xanh giả).
- CI chạy bộ test của cây PR (merge ref) chứ không đúng cây lượt chấm khi nhánh chính đã tiến — cùng giới hạn với lời gộp
  «khi CI xanh» hôm nay; `headSha` vẫn là đúng commit lượt chấm.
- Inventory chưa bật được (e2e chỉ trên `main`); quyết của kho, không phải của vòng.
