# Hình tại điểm quyết định — eval-chay-dung-moi-truong

| Điểm | Đếm | Hình |
|---|---|---|
| Hỏi-1 — ngả biến lọt: bật theo lựa chọn hay đổi mặc định | hai nhánh rẽ (kho khai khoá / không khai) trên đường lệnh eval đi qua lượt chấm, ba bước nối tiếp (s4-args → nhóm lệnh → tác tử chạy) | `duong-lenh-eval` |
| Hỏi-2 — bỏ bước chạy thử từng lệnh trước lượt | dưới ngưỡng: một bước bỏ ra, không rẽ nhánh | — |

## Đề bài `duong-lenh-eval`

- Loại: flowchart trái → phải, ba làn.
- Nút: evals.yaml + config.yaml → s4-args (đọc eval_blank_env · chay_rieng · dev_server.login) → lượt chấm chia ba nhóm:
  nhóm song song · chuỗi chạy riêng (lần lượt, sau nhóm song song) · tác tử giao diện (tuần tự) → tác tử chạy lệnh.
- Nhánh rẽ (Hỏi-1): «kho khai eval_blank_env» → khung lệnh gán biến rỗng trước cmd; «không khai» → khung như cũ + một dòng cờ vàng
  khi gốc kho có .env/.env.local.
- Nhãn bằng chữ, tiếng Việt; ghi AC: AC-1/2 ở nhánh rẽ, AC-6 ở chuỗi chạy riêng, AC-7 ở tác tử giao diện.
