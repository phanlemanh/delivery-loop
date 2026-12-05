# Hạt giống — lệnh gộp theo lời ký đọc CI của đầu nhánh cũ ngay sau khi đẩy

**Ngày:** 2026-12-05 · **Gốc:** `_acceptance/bo-test-doc-tu-ci/` (bước gộp sau Cổng Bằng chứng 05/12, PR #86)
· **Trạng thái:** SỔ, không phải ô. Chỉ thành ô khi có neo ngoài (luật 18/09) hoặc chủ kho gọi tên.

## Chuyện đã xảy ra

PR #86 có lượt CI 47494676300 trên `c020dde` đỏ ở job `tests · plugins vung 3` (ca VC8). Bản sửa là commit `01ef02f`.
Máy đẩy `01ef02f` rồi chạy NGAY trong cùng lệnh:

```
node plugins/dispatch/scripts/dieu-phoi.mjs gop 86 --theo-loi --slug bo-test-doc-tu-ci --cho-ci 30 --loi plugins/acceptance-gate
```

Lệnh thoát 1 trong vài giây: `gop #86: chan — CI đỏ trên đầu nhánh — tests · plugins vung 3`. Lúc ấy lượt CI của
`01ef02f` (47495263847, tạo 07:40:53Z) chưa có hoặc còn đang xếp hàng. Chạy lại cùng lệnh khi lượt mới đã vào hàng thì
lệnh chờ CI xanh và gộp bình thường (mã thoát 0, gộp lúc 07:54:07Z).

## Chỗ hở

`xetTheoLoi` trong `plugins/dispatch/scripts/gop.mjs` coi mọi check đỏ trong `statusCheckRollup` của `gh pr view` là
«đỏ hẳn» và chặn ngay, không hỏi lại. Nó không so sha của check đỏ với sha mà người gọi vừa đẩy. Ngay sau khi đẩy, GitHub
có thể còn trả đầu nhánh cũ (`headRefOid` trễ vài giây), hoặc bảng check chưa có check nào cho sha mới. Khi đó ô đỏ của
lượt CŨ chặn lượt MỚI. Hai khả năng này chưa phân biệt được, vì dòng chặn không in sha mà nó đọc. Máy không ghi lại
`headRefOid` lúc đó.

Giá phải trả: một lần chạy lệnh thất bại oan. Ở phiên có người theo dõi, đó là một lượt máy đọc lại và chạy lại. Ở dãy
thợ trong đợt, `gop` thoát 1 được hiểu là «chặn, báo giám sát», tức thêm một lượt gọi người ngoài thiết kế.

## Hướng sửa (chưa chốt)

- Dòng chặn in sha đã đọc, để lần sau phân biệt được hai khả năng trên mà không phải đoán.
- Nhận một cờ sha mong đợi (ví dụ `--sha <đầu nhánh vừa đẩy>`, mặc định `git rev-parse HEAD` khi nhánh cục bộ trùng
  nhánh PR). Khi `headRefOid` khác sha ấy thì coi là còn chờ CI, không coi là đỏ hẳn, trong giới hạn `--cho-ci`.
- Răng cả hai chiều: ca đỏ (bảng check trả sha cũ có ô đỏ, sha mong đợi khác: lệnh phải chờ, không chặn) và ca im (ô đỏ
  trên đúng sha mong đợi: lệnh vẫn chặn ngay như hôm nay).

## Ngưỡng mở ô

≥ 1 lần nữa trong một đợt `gop --theo-loi` hay `gop` của dãy thợ chặn vì «CI đỏ trên đầu nhánh» mà lượt đỏ thuộc một sha
cũ hơn đầu nhánh đã đẩy; hoặc chủ kho gọi tên.
