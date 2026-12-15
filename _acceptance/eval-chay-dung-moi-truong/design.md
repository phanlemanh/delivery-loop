# Thiết kế: eval chạy đúng môi trường kho đã khai

Ô: `_acceptance/eval-chay-dung-moi-truong/opportunity.md` (Cổng Đáng `build`, 14/12). Mã ở `main` `ebbc838a6`
(sau v3.8.0). Ba ngả cùng một lớp: *thước chạy ở chỗ khác chỗ vật chạy*.

## Vấn đề, đọc lại trên mã

- **Ngả 1 — lệnh eval nhận biến lọt từ phiên chấm.** Lượt chấm giao từng lệnh eval cho một tác tử `cham-lenh`, chạy
  qua Bash bằng khung `BOC_LENH` (`acceptance-verify.js` ~:992): `( cd "<gốc>" || exit 97 && <cmd> )`, không `env -i`,
  không gán biến nào. Lệnh dài dùng `BOC_NEN` (~:1027), đường nền dùng `BL_KHOI` (~:1136) và còn liên kết `.env`,
  `.env.local` vào cây tạm (~:1144). Danh sách biến trống `feature_loop.repin_ci_blank_env` chỉ áp cho bộ test của làn ghim
  lại (`repin-lane.mjs:224`); eval ở làn ấy cũng chạy môi trường đầy đủ (chú thích ngay trên dòng ấy).
- **Ngả 2 — eval cơ sở dữ liệu chạy song song.** Lượt chấm chia lệnh thành ba nhóm (~:917-931): bộ test (tuần tự),
  nhóm song song (mọi lệnh eval còn lại), và chuỗi CHẠY RIÊNG (`cmdChayRieng`, chạy lần lượt SAU hai nhóm kia —
  marker `CHAY-RIENG-CHO-KIM`). Chuỗi ấy chỉ nhận eval có tên trong `feature_loop.model_evals` của kho
  (`s4-args.mjs` ~:911); không có trường nào để một hồ sơ nói «eval này chạy riêng».
- **Ngả 3 — tác tử chấm giao diện không biết lối đăng nhập thử.** Lời gọi `cham-ui` (~:1580-1596) mang URL bản dev
  (`devServerUrl` do `s4-args` giải), mã eval, các bước và kỳ vọng; không trường nào nói về người dùng thử hay lối đăng
  nhập. `eval-executors.md` không có khoá cấu hình nào cho việc ấy.

## Lựa chọn

1. **Ngả 1 bật theo lựa chọn, không đổi mặc định** (Hỏi-1). Khoá mới `feature_loop.eval_blank_env: [TÊN, …]` — cùng
   luật kiểm tên và cùng nghĩa «gán rỗng, không xoá» như `repin_ci_blank_env` (xoá thì bộ nạp `.env` điền lại). Kho
   khai → `s4-args` đưa `evalBlankEnv` vào args; lượt chấm chèn `export A= B=` ngay sau chốt `cd` trong khung của MỌI
   đường chạy lệnh eval: lệnh thường, lệnh dài, và đường nền (để hai bên so cùng môi trường). Dòng run-log của eval mang
   `env_trong: [..]`. Làn ghim lại đọc cùng khoá và chạy eval với biến trống — không thì pin xanh nhờ biến lọt mà S4
   đỏ. Bộ test không đổi (S4 đọc bộ test từ CI ở kho này; làn ghim lại giữ khoá riêng của nó). Kho không khai: mọi lời
   gọi trùng từng byte với trước vòng; `s4-args` in đúng một dòng cờ vàng khi gốc kho có `.env` hay `.env.local`.
   Căn cứ: CLAUDE.md, thứ tự chọn nghiệm «bộ đọc khoan dung + cờ vàng → bật thêm theo lựa chọn → đổi mặc định».
2. **Ngả 2 bằng THỨ TỰ, không bằng tên** — trường eval `chay_rieng: true` (test/script) đưa eval vào chuỗi chạy riêng
   đã có. Tên cơ sở dữ liệu theo eval chỉ chắn được khi MỌI bộ chạy của kho đọc tên ấy; thứ tự chắn ngay, kho chỉ thêm
   một dòng. Kit không viết lệnh dựng hay hạ cơ sở dữ liệu (`lan_db` vẫn của kho). Giá trị khác `true`/`false` → `s4-args`
   dừng. Trường đọc bằng `parseEvals` chung với danh sách trường do `s4-args` truyền — không sửa bộ đọc ở
   `acceptance-gate/lib/` (vùng T3).
3. **Ngả 3 bằng một CON TRỎ, không bằng bí mật** — khoá `dev_server.login: <đường tương đối gốc kho>` trỏ tới tệp của kho
   mô tả lối đăng nhập thử (hàm thử, người dùng gieo, hộp thư thử). `s4-args` giải thành đường tuyệt đối khi hồ sơ có
   eval ui-check; tệp không có → dừng có tên. Lời gọi `cham-ui` thêm một dòng: đọc tệp ấy để đăng nhập; đó là dữ liệu thử
   do kho gieo trên máy cục bộ. Kho không khai → lời gọi trùng từng byte với trước vòng.
4. **Không làm bước chạy thử từng `cmd` trước lượt** (Hỏi-2, ca 11a). Nó thêm giờ máy cho mọi lượt để bắt một ca lane
   chưa dựng — việc của `lan_db`/kho. Ghi hạt giống, ngưỡng mở lại: một ca nữa BLOCKED vì lane chưa dựng sau khi vòng
   gộp.

## Ca thật dựng lại

- 14a lượt 1 (E2 đỏ vì `DATABASE_URL` từ `.env.local`): cây tạm có `.env.local` mang biến; lệnh eval chỉ đạt khi biến
  rỗng. Khung lệnh rút từ lời gọi THẬT mà workflow sinh (tác tử đóng hộp ghi lại), rồi chạy bằng bash: trước vòng đỏ,
  sau vòng (kho khai khoá) xanh; ca đối chứng có vật đỏ thật vẫn đỏ.
- PR #204 / #221 (đụng tên): hai eval cùng một thư mục tạm, mỗi eval kiểm không ai khác đang giữ nó. Đo trên thứ tự
  workflow THẬT giao cho tác tử: trước vòng hai eval cùng nhóm song song; sau vòng nằm ở chuỗi chạy riêng, eval sau bắt
  đầu sau khi eval trước xong.
- 14a lượt 2 (đăng nhập): không dựng lại được bằng máy ở kho này (cần tác tử giao diện thật trên kho có bản dev) —
  máy đo lời gọi; phần «tác tử đăng nhập được» là giới hạn, đọc ở đợt kế của kho tiêu thụ.

## Nơi đổi

`plugins/feature-loop/workflows/acceptance-verify.js` · `plugins/feature-loop/scripts/s4-args.mjs` ·
`plugins/feature-loop/scripts/repin-lane.mjs` · `plugins/feature-loop/scripts/lib/lan-khoa.mjs` (bộ đọc khoá danh sách
biến) · `plugins/acceptance-gate/skills/acceptance/references/eval-executors.md` · `GUIDE.md` · `CHANGELOG.md` · ca đo
`tests/workflows/eval-chay-dung-moi-truong.test.mjs`. Không chạm `plugins/acceptance-gate/lib/**`.
