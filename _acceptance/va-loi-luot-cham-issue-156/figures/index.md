# Hình tại điểm quyết định — va-loi-luot-cham-issue-156 (Cổng Phạm vi)

Nguồn chữ: `../design.md`, `../contract.md`, `../decisions.jsonl`. Hình là chiếu của nguồn chữ, không phải nguồn.

| Điểm | Đếm | Hình |
|---|---|---|
| Hỏi-2 + Hỏi-1 + lượt đối chứng dựng phụ thuộc (L1a, L1b) | 3 bước nối tiếp · 2 nhánh rẽ ở mỗi chỗ người quyết | `doi-chung-phu-thuoc` |
| Nguồn và điều kiện mang sang (L2, L3) | 2 nhánh chọn nguồn · 3 nhánh điều kiện | `mang-sang` |
| Nguồn của eval giao diện không khai `ref` (L4a) | 3 bước nối tiếp | `ref-giao-dien` |
| Tệp chạy lạc vào hồ sơ (L4b) | dưới ngưỡng: 1 bước, 0 nhánh | — |
| Một vòng cho bốn lỗi, 9 tiêu chí | dưới ngưỡng: 0 bước, 1 nhánh đã loại | — |
| Không làm mục 2 và mục 6 của issue | dưới ngưỡng: 0 bước, 0 nhánh | — |
| Bỏ quét hình thái · bỏ đặc tả UX | dưới ngưỡng: 0 bước, 0 nhánh | — |

## Đề bài từng hình

### `doi-chung-phu-thuoc` — lưu đồ (flowchart), chữ tiếng Việt

- Tiêu đề: «Lượt đối chứng: dựng phụ thuộc và đọc nhãn». Liên quan AC-1, AC-2, AC-3.
- Trên cùng, **nút quyết định của chủ kho (Hỏi-2)**, tô nổi như Hỏi-1: «Sao thư viện cho mọi kho, hay chỉ kho bật khoá?»
  — lối A (khuyến nghị) mọi kho: giá 11–32 giây mỗi lượt đối chứng, kho rất lớn đốt đủ 60 giây rồi vẫn nối liên kết;
  lối B chỉ khi kho bật khoá: giá kho gặp sự cố chỉ nhận «không so được» tới khi bật, kit thêm một khoá cấu hình. Lối B
  mà kho không bật → đi thẳng xuống «`ln -s` như cũ · dấu `lien-ket`».
- Nhiều thư mục có dấu khác nhau → dấu xấu nhất quyết cho cả lượt (`vang` trên `lien-ket` trên `sao`).
- Nửa trên (kịch bản, mỗi thư mục `node_modules`): «thử `cp -R --reflink=always`» → được: «thư mục thật · dấu `sao`»;
  không được → «macOS và cùng ổ đĩa? thử `cp -cR`» → được: `sao`; không được hoặc quá 60 giây → «`ln -s` như cũ · dấu
  `lien-ket`» → cả nối cũng hỏng: «dấu `vang`».
- Nửa dưới (bên đọc, theo dấu × kết quả lệnh): `sao` + đạt → `green`; `sao` + đỏ → `red`; `lien-ket`/`vang` + đạt →
  `green`; `vang` + đỏ → `n-a` «không so được»; `lien-ket` + đỏ → **nút quyết định của chủ kho (Hỏi-1)**, tô nổi: lối A
  (khuyến nghị) `n-a` «không so được» — giá: mất nhãn đỏ ở máy không chép-khi-ghi được; lối B giữ `red` + dòng cờ — giá:
  đỏ giả còn ở máy ấy. Không dấu (kịch bản bản trước) → đọc như cũ.
- Ghi chú chân: «Nhãn này không vào phán quyết ở cả hai lối».

### `mang-sang` — lưu đồ, chữ tiếng Việt

- Tiêu đề: «Mang sang kết quả xanh: lấy từ đâu, khi nào được mang». Liên quan AC-4, AC-5.
- Bước 1 chọn nguồn: «sổ chạy có dòng `round-tally`?» → có: «lần chấm gần nhất (kể cả lần bị chặn của chính lượt
  này)»; không: «các dòng của lượt trước — như cũ».
- Bước 2 với từng eval xanh ở nguồn: «`paths` chạm tệp đổi từ neo?» → có: chạy lại; không → «kết quả gốc có ghi
  sha?» → không: mang (như cũ); có → «đọc được sha gốc?» → không: chạy lại (lý do có tên); có → «`paths` chạm tệp đổi
  từ sha gốc?» → có: chạy lại; không: **mang**.
- Ghi chú chân: «Trước vòng: nguồn luôn là lượt trước, và chỉ xét tệp đổi từ neo».

### `ref-giao-dien` — lưu đồ nhỏ, chữ tiếng Việt

- Tiêu đề: «Eval giao diện không khai `ref`: máy chốt nguồn thế nào». Liên quan AC-6.
- «Eval tự khai `ref`?» → có: giữ nguyên. Không → thử lần lượt ba khoá `executors.ui-check` →
  `executors.design.ui_check` → `capture.ui`, mỗi khoá hỏi «lưới đọc bằng chứng nhận trên cấu hình của kho?» → khoá
  đầu tiên được nhận thành `ref` → báo cáo mang `verifier:` bằng `ref` ấy. Không khoá nào → «để như cũ + một dòng cảnh
  báo nêu mã eval», lượt chấm vẫn chạy.
