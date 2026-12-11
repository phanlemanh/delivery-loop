# Bộ bài chung khai được lệnh dài — thiết kế

Hồ sơ: `_acceptance/bo-bai-chung-khai-duoc-lenh-dai/` · hàng NM11 của `docs/plans/lo-trinh-kit.json` · issue 129 · đợt
`nhieu-may-buoc-2-1112`, dãy D3. Gốc: `_acceptance/lenh-dai-chay-rieng/` (giới hạn «Suite KHÔNG khai được
`long_running`» ở design doc 2026-10-07, mục «Giới hạn đã khai»).

## Vấn đề

Lượt chấm S4 chạy một lệnh theo «đường lệnh dài» (chạy nền, nhật ký đường cố định, chờ bằng lệnh máy sinh, hạn chờ =
số phút khai) khi `cmdPhut(cmd) > 0`, mà `cmdPhut` chỉ đọc `longRunning` của các eval trỏ tới lệnh ấy. Lệnh của bộ bài
chung (`feature_loop.suite_keys`) không có chỗ khai thời lượng, nên một bộ bài chạy lâu hơn trần 600 giây của công cụ
chạy lệnh luôn đi đường thường: bị đẩy sang nền, tác tử chấm hết 30 phút chờ, hoặc không trả gì — lượt BLOCKED vì hạ
tầng. Ở một kho tiêu thụ (06–11/12) ít nhất 10 trong 13 lượt chặn là đúng ca này (bộ `e2e` 24 phút). Lối tạm hôm nay
phải lặp ở từng hồ sơ: một eval mang đúng lệnh của bộ bài kèm `long_running`.

## Cách làm

Một khoá cấu hình mới, **`feature_loop.suite_long_running`**: danh sách dòng `"<khoá bộ test> <phút>"`, cùng khuôn với
`feature_loop.suite_paths`, cùng khoảng hợp lệ với `long_running` của eval (khối `LONG-RUNNING-RANGE` của
`acceptance-verify.js`, hôm nay 1..240).

```yaml
feature_loop:
  suite_keys:
    - executors.test.e2e
  suite_long_running:
    - "executors.test.e2e 40"
```

**Bên viết — `s4-args.mjs`.** Đọc khoá bằng `resolveConfigList` (bộ đọc dùng chung với `suite_paths`). Mỗi dòng:
- sai khuôn (thiếu phút, thừa chữ), phút không phải số nguyên trong khoảng → dừng mã 2, thông điệp nêu
  `feature_loop.suite_long_running`, nguyên văn dòng và khoảng; không sinh tệp;
- khoá không có trong `feature_loop.suite_keys` → cảnh báo một dòng stderr nêu khoá, `feature_loop.suite_long_running` và
  `feature_loop.suite_keys`, rồi bỏ qua — cùng lệ `suite_paths`, theo thứ tự nghiệm «bộ đọc khoan dung + cờ vàng» của luật
  26/09 (một kho bỏ bộ bài khỏi `suite_keys` mà quên dòng khai không bị chặn mọi lượt chấm);
- khoá khai hai lần → dừng mã 2 (hai số phút cho một bộ bài là mâu thuẫn, máy không đoán số nào đúng);
- khoá nằm trong `feature_loop.suites_from_ci` → bỏ qua kèm một dòng stderr: bộ bài ấy không chạy trong lượt chấm.

Mọi `cmd` trong `suitesLongRunning` lấy từ CHÍNH mảng `suiteCommands` (cùng chỉ số với khoá đã lọc `suites_from_ci`), nên
bên đọc kiểm «`cmd` thuộc `suiteCommands`» không bao giờ chặn oan một cấu hình hợp lệ. Bộ bài mang sang (`suite_paths`)
vẫn nằm trong `suiteCommands` — workflow không chạy nó nên hạn chờ không dùng tới. Hai khoá giải ra cùng một lệnh → workflow
lấy số phút lớn nhất (AC-8 hàng iv).

Ra args: `suitesLongRunning: [{ key, cmd, phut }]` theo thứ tự `suite_keys`, CHỈ khi có ít nhất một dòng. Khoá vắng →
trường vắng hẳn, args như bản trước từng byte.

**Bên đọc — `acceptance-verify.js`.** Kiểm `suitesLongRunning` (mảng; mỗi phần tử có `cmd` thuộc `suiteCommands` và
`phut` nguyên trong khoảng) → sai thì BLOCKED `(args)` gọi tên lệnh và giá trị, 0 tác tử. `cmdPhut(cmd)` = số lớn nhất
của `longRunning` các eval trỏ tới lệnh VÀ `phut` khai cho bộ bài — một lần chạy phục vụ mọi bên, hạn chờ phải đủ cho
bên đòi dài nhất (cùng luật «max» của AC-2 hồ sơ gốc). Lệnh bộ bài giữ chỗ trong chuỗi tuần tự của bộ bài (thứ tự khai
không đổi); hàm dựng prompt `agentCuaLenh` đã dùng chung cho hai nhánh nên bộ bài dài tự nhận prompt hai bước. Một bộ
bài là MỘT lời gọi máy — không chia mảnh. Dry-run in thêm `longRunningPerCommand` khi có ít nhất một lệnh dài.

**Không đổi:** làn ghim lại (`repin-lane.mjs` chạy bộ bài không qua công cụ có trần — hồ sơ gốc, Out of scope), lane
baseline (không chạy lệnh chỉ-bộ-bài), lệnh đọc CI. Kho không khai khoá: args, lời gọi máy, nhóm lệnh và verdict bằng
hệt gốc vòng (`65b4ce4a1`).

## Cân trên mọi kho (luật 26/09)

Kho không có bộ bài dài: không khai, không được gì, không mất gì — args và lượt chấm bằng hệt gốc vòng (AC-7). Kho có bộ
bài dài: khai một dòng mỗi bộ, lượt chấm chạy bộ ấy theo đường lệnh dài đã có — giá là lượt chấm chờ tới số phút khai
trước khi kết luận «quá hạn» (khai quá cao thì một bộ bài treo giữ lượt lâu hơn). Không ai đang dựa vào việc bộ bài
luôn đi đường thường.

## Giới hạn đã khai

- Luật `TOOL-KILL` (`skills/acceptance/references/tool-kill-rule.md`, ngoài vùng của hàng) vẫn viết trần chờ là
  «`long_running`, vắng thì 30 phút» mà chưa nhắc bộ bài. Hạn chờ thật do vòng chờ của máy giữ (`HAN_PHUT` trong lệnh chờ
  dừng lệnh khi quá hạn, tác tử chỉ chép lại lệnh), và câu mở của prompt nêu số phút khai; AC-4 dùng 40 phút để đo đúng ca
  vượt 30. Ngưỡng sửa câu luật: một lượt chấm thật mà tác tử chấm dừng bộ bài dài trước số phút khai.
- Lane baseline vẫn không dùng đường lệnh dài (giới hạn của hồ sơ gốc, giữ nguyên).
- Tệp nhật ký sửa đổi (`CHANGELOG.md`) không có mục chưa phát hành; mục của khoá do vòng cắt mốc viết từ hồ sơ đã ký.

## Đặc tả UX

Không chạm giao diện (bề mặt `cli`) — bỏ bằng dòng `descope` trong sổ.
