---
schema_version: 1
feature: Lượt chấm chạy mỗi eval trong đúng môi trường kho đã khai — lệnh eval không nhận biến lọt từ phiên chấm, eval khai chạy riêng không chạy song song với eval khác, tác tử chấm giao diện được trỏ tới lối đăng nhập thử của kho
slug: eval-chay-dung-moi-truong
owner: phanlemanh@gmail.com
risk_tier: T2
surfaces: [cli, docs]
status: signed-off
design_doc: _acceptance/eval-chay-dung-moi-truong/design.md
approved_by: Manh Phan
approved_at: 2026-12-15T01:20:06Z
---

# Acceptance Contract: eval-chay-dung-moi-truong

## Context

Gốc: ô `_acceptance/eval-chay-dung-moi-truong/opportunity.md` (Cổng Đáng `build`, chủ kho 14/12; issue #138 mục 1 và 3,
#95 phần a). Ca thật: `onehub-inventory/_acceptance/ghi-cuoc-goi/` (14a lượt 1 và 2),
`onehub-inventory/_acceptance/anh-va-san-sang-ban/` (PR #204), `onehub-inventory/_acceptance/lien-he-tren-luoi/` (PR
#221), `onehub-inventory/_acceptance/nhap-tep-khi-may-chu-loi/` (11a lượt 6 — ra khỏi vòng, xem Out of scope). Thiết kế
và căn cứ từng lựa chọn: design doc ở frontmatter.

«Lệnh eval» = `cmd` của eval `test`/`script` mà lượt chấm giao cho tác tử chạy lệnh — đường thường, đường lệnh dài
(`long_running`) và đường nền (baseline). «Khung lệnh» = chuỗi lượt chấm đưa tác tử chạy bằng Bash. «Bộ test» = các
khoá `feature_loop.suite_keys`.

## Criteria

- **AC-1:** Given kho khai `feature_loop.eval_blank_env: [DATABASE_URL, X_Y]` và hồ sơ có eval thường, eval lệnh dài và
  lượt có đường nền, When `s4-args` sinh args rồi lượt chấm giao lệnh cho tác tử, Then args mang `evalBlankEnv` đúng hai
  tên theo thứ tự khai, và khung lệnh của MỌI đường chạy lệnh eval (thường · lệnh dài · đường nền) gán hai biến ấy rỗng
  trước `cmd`; khung lệnh của bộ test không đổi. Khung rút từ lời gọi thật, chạy bằng bash trong phiên có
  `DATABASE_URL=lot`, in giá trị rỗng cho cả hai biến.
- **AC-2:** Given kho KHÔNG khai `feature_loop.eval_blank_env`, When lượt chấm chạy cùng hồ sơ của AC-1, Then mọi lời gọi
  tác tử và mảng run-log trùng từng byte với lần chạy cùng tác tử đóng hộp trên mã trước vòng; và khi gốc kho có `.env`
  hay `.env.local`, `s4-args` in đúng một dòng cờ vàng nêu tên khoá và báo cáo bằng chứng của lượt mang đúng một dòng do
  máy chèn (không do tác tử tổng hợp soạn) «lệnh eval chạy với môi trường của phiên chấm — kho chưa khai
  feature_loop.eval_blank_env»; gốc kho không có tệp nào trong hai tệp ấy thì không có dòng nào.
- **AC-3:** Given khoá khai một tên sai khuôn (`1ABC`, `A-B`) hay khai dạng không phải danh sách, When chạy `s4-args`,
  Then lệnh thoát khác 0, thông điệp nêu `feature_loop.eval_blank_env` và giá trị sai, không sinh tệp args; khai đúng
  thì thoát 0.
- **AC-4:** Given kho khai khoá ở AC-1, When lượt chấm ghi run-log, Then mỗi dòng eval máy mang `env_trong` bằng danh sách
  khai; kho không khai thì không dòng nào mang khoá ấy.
- **AC-5:** Given kho khai `feature_loop.eval_blank_env` và một hồ sơ có eval `test`, When làn ghim lại chạy eval ấy
  trong phiên có biến được khai mang giá trị, Then lệnh eval thấy biến rỗng và dòng `repin` mang `evals_env_trong`; kho
  không khai thì eval thấy giá trị cũ và dòng không mang khoá; bộ test vẫn theo `repin_ci_blank_env` như trước vòng.
- **AC-6:** Given hồ sơ có hai eval `test` khai `chay_rieng: true` và một eval không khai, When `s4-args` sinh args và lượt
  chấm chạy, Then `evalsChayRieng` có đúng hai mã ấy (hợp với mã từ `feature_loop.model_evals`, không trùng); hai lệnh
  ấy nằm ở chuỗi chạy riêng — tác tử của lệnh sau chỉ được gọi khi lệnh trước đã trả về, và cả hai sau nhóm song song —
  còn eval không khai ở nhóm song song; giá trị `chay_rieng` khác `true`/`false` → `s4-args` thoát khác 0 nêu mã eval.
  Không khai ở eval nào → args và thứ tự gọi trùng bản trước vòng.
- **AC-7:** Given kho khai `dev_server.login: tests/e2e/dang-nhap-thu.md` và hồ sơ có eval ui-check, When `s4-args` sinh
  args và lượt chấm gọi tác tử chấm giao diện, Then args mang `devServerLogin` là đường tuyệt đối của tệp, và lời gọi
  có một dòng nêu đường ấy, nói đó là lối đăng nhập thử do kho gieo trên máy cục bộ và tác tử đọc tệp ấy để đăng nhập;
  tệp không có → `s4-args` thoát khác 0 nêu khoá; kho không khai → không trường nào, lời gọi trùng bản trước vòng.
- **AC-8:** Given hai ca dựng lại từ ca thật — (a) 14a lượt 1: cây tạm có `.env.local` mang `DATABASE_URL`, lệnh eval chỉ
  đạt khi biến ấy rỗng, kho khai khoá; (b) PR #204/#221: hai eval cùng một thư mục tạm, mỗi eval đỏ khi thấy eval khác
  đang giữ nó, hồ sơ khai `chay_rieng` — When dựng lại bằng mã sau vòng, Then (a) khung lệnh chạy bằng bash ra mã 0, và
  (b) hai lệnh không chồng nhau trong thứ tự gọi; trên mã trước vòng (a) ra mã khác 0 và (b) hai lệnh cùng nhóm song
  song — chiều đỏ nằm trong lịch sử; ca đối chứng có vật đỏ thật (eval đỏ dù biến rỗng) vẫn đỏ sau vòng.
- **AC-9 (judgment):** Given chữ người đọc của vòng — `eval-executors.md`, `GUIDE.md`, mục «Chưa phát hành» của
  `CHANGELOG.md`, When đọc cùng hợp đồng này, Then chúng nói đúng ba khai báo mới (`feature_loop.eval_blank_env`, trường
  `chay_rieng`, `dev_server.login`): mỗi khai báo là bật theo lựa chọn, kho không khai thì lượt chấm như cũ; nghĩa «gán
  rỗng, không xoá»; `dev_server.login` là con trỏ tới tệp của kho, không chứa mã hay bí mật; và không còn câu nào nói
  eval luôn chạy môi trường đầy đủ.

## Coverage

Trục quét (preset risk-premortem rút gọn, quét tay trong design): **ngả** {biến lọt · chạy song song · đăng nhập} ×
**đường chạy lệnh** {thường · lệnh dài · đường nền · làn ghim lại · bộ test} × **khai báo** {khai đúng · khai sai · không
khai} × **bên đọc** {s4-args · lượt chấm · run-log · làn ghim lại · chữ người đọc}.
Thước CE: ngả biến lọt × mọi đường chạy → AC-1 (ba đường của S4 + bộ test không đổi), AC-5 (làn ghim lại); × khai báo →
AC-1/AC-2/AC-3; × run-log → AC-4. Ngả chạy song song × khai báo → AC-6. Ngả đăng nhập × khai báo → AC-7. Ca thật → AC-8.
Chữ → AC-9. Ô bỏ có tên: «đăng nhập × tác tử thật» (không dựng được ở kho không có bản dev — Đường đo); «biến lọt × bước
chạy thử trước lượt» (Out of scope). `[CE chưa kiểm chứng]` ở ô «đường nền × khoá khai» — đường nền chỉ chạy khi lượt có
eval mới trên nhánh; AC-1 dựng lượt có đường nền bằng args tường minh.

## Đường đo

- Ca 14a lượt 1 và PR #204/#221 không còn đỏ vì môi trường; ca đối chứng vẫn đỏ — số từ: dựng lại trên fixture mã sinh
  (bộ nạp `.env` thật của Node, không viết tay; va chạm thư mục tạm xảy ra thật trong lời gọi) · AC-8. Giới hạn: ca 14a
  dựng bằng mô hình, không bằng lệnh thật của onehub-inventory. Căn cứ rằng «gán rỗng» là nghĩa kho ấy dùng: lệnh kho
  khai `e2e: "DATABASE_URL= make e2e"` và `rang/chay.sh` của `ghi-cuoc-goi` («DATABASE_URL= npx playwright test»). Đọc
  thật ở lượt chấm đầu tiên của kho sau khi cài và khai khoá; ngưỡng mở lại: ≥1 eval đã khai khoá mà vẫn đỏ vì biến.
- Kho không khai thì không gì đổi (giá «0 kho trả giá») — số từ: so từng byte với mã trước vòng · AC-2, AC-6, AC-7.
- Ca 14a lượt 2 (tác tử không đăng nhập được) — số từ: lượt chấm có eval ui-check đầu tiên của onehub-inventory sau khi
  kho cài bản có vòng này và khai `dev_server.login` · không AC, đọc ở đợt kế.
- Ngưỡng «đợt kế: lượt đỏ không sửa mã vì môi trường từ 6 xuống 0–1» — số từ: soát lại như bình luận #95 ở đợt kế của
  kho tiêu thụ, đọc RIÊNG cho hồ sơ của kho đã khai khoá, kèm số kho đã khai (kho chưa khai không vào mẫu số) · không AC.
- Ngưỡng «0 lượt gọi người thêm» — số từ: lượt gọi người mỗi vòng ở hồ sơ mốc phát hành kế (luật (c) dòng 2); vòng này
  không thêm cổng nào và cờ vàng lên báo cáo của cổng đã có · không AC, đếm ở mốc.
- Giả định 1 của ô (môi trường sạch không đỏ eval đang xanh đúng) — đổi tính chất: khoá bật theo lựa chọn nên không kho
  nào trả giá khi không khai; kho khai tự chọn danh sách · không AC.

## Out of scope

- Bước chạy thử nguyên văn từng `cmd` trước lượt (ca 11a lượt 6 — lane Postgres chưa dựng) — Hỏi-2, ghi hạt giống.
- Đặt tên cơ sở dữ liệu tạm theo eval, hay viết lệnh dựng/hạ cơ sở dữ liệu thay kho — kit chỉ cấp thứ tự; `lan_db` vẫn
  là lệnh kho khai.
- Tác tử chấm giao diện tự bật máy chủ và để lại tiến trình lạc (#138 mục 2) — «lớp gần» của ô, không gom.
- Gán biến rỗng cho bộ test ở lượt chấm S4, hay đổi `repin_ci_blank_env` của làn ghim lại.
- Sửa bộ đọc `evals.yaml` ở `plugins/acceptance-gate/lib/`.

## Notes

- Hỏi-1 (sổ S1): ngả biến lọt bật theo lựa chọn (khoá, mặc định cũ + cờ vàng) — khuyến nghị; lối khác: đổi mặc định
  (mọi kho chạy eval với danh sách biến trống mặc định) — AC-2 đổi thành «lệnh eval chạy với danh sách mặc định» và vòng
  phải đo giả định 1 trên hai kho trước khi gộp.
- Hỏi-3 (sổ S1): ngả chạy song song bằng thứ tự (`chay_rieng`) — khuyến nghị; lối khác: kit cấp tên theo eval, eval vẫn
  song song, kho sửa bộ chạy để đặt tên cơ sở dữ liệu theo tên ấy — AC-6 và AC-8(b) đổi sang «khung lệnh mang biến tên
  riêng mỗi eval».
- Hỏi-2 (sổ S1): bước chạy thử từng lệnh trước lượt — khuyến nghị ra khỏi vòng; lối khác thêm một AC và một bước máy ở
  `s4-args`.
- Hạt giống của Hỏi-2: `docs/plans/2026-12-15-hat-giong-chay-thu-lenh-eval-truoc-luot.md` (sổ, không ô) — ca 11a, giá,
  ngưỡng mở lại «một ca nữa BLOCKED vì lane chưa dựng sau khi vòng gộp».
- Ngoài-1 (máy định tuyến 2026-12-15, đề xuất S4 known-limits): Nếu một eval có lệnh giống hệt lệnh của bộ test, lượt chấm thường có thể báo xanh nhờ biến môi trường còn lọt, trong khi lần ghim lại sau đó báo đỏ cho cùng eval. Người dùng có thể thấy kết quả hai lần chấm lệch nhau mà không hiểu vì sao. — `plugins/feature-loop/workflows/acceptance-verify.js`
- Ngoài-2 (máy định tuyến 2026-12-15, đề xuất S4 known-limits): Khi một eval đỏ lúc ghim lại, báo cáo không cho biết nó đã chạy với các biến được gán rỗng. Người đọc khó phân biệt đỏ vì vật sai với đỏ vì môi trường đã chỉnh. — `plugins/feature-loop/scripts/repin-lane.mjs`
- Ngoài-4 (máy định tuyến 2026-12-15, đề xuất S4 known-limits): Vừa khai khoá xong, trong tối đa bảy ngày lần ghim lại có thể dùng lại kết quả cũ chạy khi biến còn lọt, mà vẫn ghi là đã chạy với biến rỗng. Người dùng có thể tin nhầm kết quả đó. — `plugins/feature-loop/scripts/repin-lane.mjs`
- Ngoài-5 (máy định tuyến 2026-12-15, đề xuất S4 known-limits): Một hàng kiểm thử về khai báo sai dạng không thật sự chứng minh thông báo lỗi nêu đúng giá trị người dùng khai. Nếu sau này thông báo bớt chi tiết, bộ kiểm thử vẫn xanh. — `tests/workflows/eval-chay-dung-moi-truong.test.mjs`
- Ngoài-6 (máy định tuyến 2026-12-15, đề xuất S4 known-limits): Không có phép kiểm nào bảo vệ cách xử lý eval trùng lệnh bộ test, nên sau này ai đổi cách xử lý ca ấy sẽ không bị báo đỏ. Người dùng có thể gặp kết quả đổi hành vi mà không ai hay. — `tests/workflows/eval-chay-dung-moi-truong.test.mjs`
- Ngoài-3 (Cổng Bằng chứng 2026-12-15): mở hợp đồng mới — hạt giống
  `docs/plans/2026-12-15-hat-giong-mang-sang-sau-khi-khai-bien-rong.md` (sổ, không ô).
- Known limits — chọn ở Cổng Bằng chứng 2026-12-15:
  - Ngoài-1: Eval có lệnh trùng lệnh bộ test chạy trong khung bộ test ở lượt chấm (biến không gán rỗng), còn làn ghim lại chạy nó với biến gán rỗng — hai lần chấm có thể lệch nhau.
  - Ngoài-2: Dòng ghim lại đỏ không ghi rằng eval đỏ đã chạy với biến gán rỗng.
  - Ngoài-4: Vừa khai khoá, làn ghim lại có thể dùng lại kết quả eval model cũ (tối đa bảy ngày) dù kết quả ấy chạy khi biến còn lọt.
  - Ngoài-5: Hàng «không phải danh sách» của EM-3 không chứng được thông điệp lỗi nêu đúng giá trị người khai.
  - Ngoài-6: Không phép kiểm nào giữ cách xử lý eval trùng lệnh bộ test.
