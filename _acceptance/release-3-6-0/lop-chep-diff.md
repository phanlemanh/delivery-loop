# Bằng chứng vế (2) của E8 — sinh bằng lệnh, không viết tay

Sinh 05/12 trên `f3d8f3d53` bằng hai lệnh dưới (hội đồng lượt 1 xin đúng hai thứ này).

## `bash _acceptance/release-3-6-0/chay.sh lop-chep`

```
lớp chép: 41 tệp · đổi từ 1d35cf2b0d55a280e3dd0d30f6decc4107bcd0e6: scripts/doc-ci-trang-thai.cjs scripts/khong-can-nguoi.mjs scripts/so-khoa.cjs
ghi chú 3.6.0 kể: scripts/doc-ci-trang-thai.cjs scripts/khong-can-nguoi.mjs scripts/so-khoa.cjs
XANH: đúng 3 tệp đổi như ghi chú 3.6.0 kể
```

## `git diff --numstat v3.5.0 HEAD` trên ba tệp và `git diff v3.5.0 HEAD -- scripts/so-khoa.cjs`

```
90	0	plugins/acceptance-gate/scripts/doc-ci-trang-thai.cjs
10	0	plugins/acceptance-gate/scripts/khong-can-nguoi.mjs
7	0	plugins/acceptance-gate/scripts/so-khoa.cjs

diff --git a/plugins/acceptance-gate/scripts/so-khoa.cjs b/plugins/acceptance-gate/scripts/so-khoa.cjs
index 3491ba072..9448e5100 100644
--- a/plugins/acceptance-gate/scripts/so-khoa.cjs
+++ b/plugins/acceptance-gate/scripts/so-khoa.cjs
@@ -98,6 +98,13 @@ const SO_KHOA = [
     loi_ich: 'lượt đã chắc REJECT không tốn giờ máy chạy bộ test', danh_doi: 'lượt xanh dài thêm đúng thời gian nhánh eval',
     cach_dao: 'xoá dòng khoá hay đổi thành false', so_do: null,
   },
+  {
+    khoa: 'feature_loop.suites_from_ci', tep: 'config.yaml', ten_cu: [], lan: 'chinh-sach', dieu_kien: null, thuoc: 'phút máy/lượt chấm',
+    giai_thich: 'Khoá bộ test đọc từ CI, mỗi dòng là tên khoá, một dấu cách, một mẫu tên job (* là đại diện): lượt chấm không chạy các khoá này tại máy, doc-ci.mjs đọc kết luận từng job khớp mẫu trên đúng commit lượt chấm; thẻ Cổng Bằng chứng và bước máy đã thông chờ tới khi đã đọc; vắng hay rỗng = như trước từng byte.',
+    loi_ich: 'lượt chấm giữ khoá s4 ngắn đi đúng phần bộ test đã khai', danh_doi: 'vòng chờ lượt CI trên đúng commit sau lượt chấm; GitHub hỏng thì vòng BLOCKED, không tự chạy tại máy',
+    cach_dao: 'xoá khối khoá', so_do: null,
+  },
+  kb('feature_loop.suites_from_ci_workflow', 'Tên workflow CI mà doc-ci.mjs đọc lượt của nó; vắng = mọi workflow chạy trên commit.'),
   kb('feature_loop.models', 'Model theo vai của tác tử chấm (judge, finder…); session = kế thừa model phiên.', { khuon: '#   models: { judge: opus, finder: session }   # tuỳ chọn: model theo vai của tác tử chấm' }),
   kb('feature_loop.ship_default', 'Cách S5 giao vật: pr (vắng = pr), merge, branch hay ask.', { khuon: '#   ship_default: pr         # pr (vắng = pr) | merge | branch | ask' }),
   kb('feature_loop.ui_standards_skill', 'Skill chuẩn giao diện của kho mà S1 nạp làm đối trọng chuẩn nội.', { khuon: '#   ui_standards_skill: <skill chuẩn giao diện của kho>' }),
```
