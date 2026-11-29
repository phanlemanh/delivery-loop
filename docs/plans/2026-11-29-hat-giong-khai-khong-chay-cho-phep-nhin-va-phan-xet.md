# Hạt giống — lối khai «không chạy» cho eval giao diện và eval phán xét (#51)

Gốc: `_acceptance/xanh-phai-duoc-chung/contract.md` (Out of scope, dòng #51) · issue phanlemanh/delivery-loop#51.

## Người dùng gặp gì

`status: not-run` chỉ có tác dụng với eval máy (`plugins/acceptance-gate/lib/evidence-core.cjs`, `machineEvalIdsSkipped`;
`plugins/feature-loop/scripts/s4-args.mjs`). Muốn hoãn một phép nhìn hay phán xét thì phải gỡ hẳn phép khỏi `evals.yaml` —
mất luôn dấu vết rằng phép ấy từng được hứa.

## Vì sao chưa làm ở vòng gốc

Rút eval phán xét khỏi lượt chấm đổi phán quyết của hồ sơ T3 (mọi judgment kéo PENDING-JUDGMENT; không còn judgment thì
ra PASS), trái ràng buộc «bước 1 không đổi phán quyết». Còn phải đi qua lưới trước-gộp và móc bằng chứng (khối eval vắng,
`lop-nhin-thay` đòi ui-check đạt cho mặt `ui`).

## Hướng

Khai `status: not-run` kèm lý do ở mọi loại eval; s4-args đưa danh sách sang lượt chấm; bảng điều kiện ghi hàng
`khong-chay` có tên; luật cho T3 và mặt `ui` khai riêng (vd: eval phán xét khai không chạy vẫn tính là một mục chờ người).

## Ngưỡng mở ô

≥ 2 lần một kho phải gỡ phép nhìn hay phán xét khỏi `evals.yaml` để hoãn nó (đếm bằng `git log -S 'executor: judgment'` /
`'executor: ui-check'` trên `evals.yaml` của hồ sơ đang mở), hoặc khi lát B bước 2 mở.
