# Hạt giống — hai phép thử của đợt Mốc C có thể xanh mà không đo gì

**Ngày:** 2026-12-04 · **Gốc:** `_acceptance/release-3-5-0/` (Cổng Bằng chứng 04/12, mục Ngoài-5 và Ngoài-6 của
`review-findings.md`) · **Trạng thái:** SỔ, không phải ô. Chỉ thành ô khi có neo ngoài (luật 18/09) hoặc chủ kho gọi tên.

Cả hai nằm trong hồ sơ đã ký của đợt, nên mốc phát hành không sửa chúng (Out of scope mục 1 của hợp đồng mốc). Người dùng
cuối không thấy gì; cái mất là độ tin của chính phép thử — đúng lớp «assertion âm-tính-một-mình» và «thước phải gắn vào vật
được giao» của CLAUDE.md.

## 1. BT6 chỉ đòi «FAIL», không ghim thông điệp (Ngoài-5)

`_acceptance/bo-test-im-truoc-ho-so-cua-vong/rang/do.mjs`: nhát (a) và (b) của BT6 kết luận từ `=== 'FAIL'` mà không kiểm
khối FAIL có nêu hồ sơ neo hay không. Có đối chứng dương, thiếu vế (b) của bất biến — một FAIL vì lý do khác cũng cho cùng
màu xanh. Chính tệp đã có vị từ ghim thông điệp ở BT2; dùng lại nó là đủ. Ngưỡng mở ô: lần sửa kế tiếp chạm `do.mjs` của hồ
sơ này, hoặc một ca BT6 xanh mà vật đã đổi.

## 2. LC7 so bản cài với `origin/main` thay vì gốc vòng (Ngoài-6)

`tests/workflows/luot-cham-khong-chay-lai.test.mjs`: phép so trước–sau đọc trạng thái checkout (`origin/main`) chứ không
commit gốc vòng, nên trên bản clone mà `origin/main` đã chứa vòng, phép so là so một bản với chính nó và luôn xanh. Ngưỡng
mở ô: lần sửa kế tiếp chạm đường `s4-args` + workflow mà LC7 canh, hoặc một CI xanh trên thay đổi không khai ở đường ấy.
