# Lưới chạy trước mỗi lần đẩy — thiết kế (hàng C2)

Ô: `opportunity.md` (Cổng Đáng ký build 06/12, T2, kho tự bật bằng khoá). Sổ quyết định: `decisions.jsonl`.

## Vấn đề, một đoạn

Lưới trước-gộp (`pre-merge-check.sh`) chỉ chạy ở CI, trên cây gộp nhánh chính. Đo 18/11→04/12 ở kho kit: 52 lượt `gate`
đỏ, máy dựng lại được cả 52 trên cây gộp tại máy; 12 lượt ở 7 PR là lỗi tránh được (bằng chứng cũ, `approved_by` trống
làn V, PR thiếu hồ sơ), tổng 16,2 giờ từ đỏ tới lượt xanh kế. 40 lượt còn lại đỏ ĐÚNG — vòng chưa chấm hay đang chờ ký.
Ca Inventory PR #185 thêm một lớp tránh được chưa ai kê (báo cáo PASS không qua thanh bằng chứng). Việc của vòng: chạy
lưới ấy tại máy trước mỗi lần đẩy, chặn lớp tránh được, để lớp dở theo thiết kế đi.

## Hình dạng

```
git push (lệnh Bash của phiên)          pr-san-sang.mjs (lệnh đẩy của máy)
        │ PreToolUse, hooks.json của feature-loop     │ trước git push
        └──────────────┬──────────────────────────────┘
                       ▼
     plugins/feature-loop/scripts/truoc-khi-day.mjs  (lõi)
       1. khoá feature_loop.pre_push_premerge ≠ true → thoát 0, im
       2. fetch nhánh chính (trần 30 giây; lỗi → ref tại máy, sổ ghi fetch: loi)   ← Hỏi-3
          dựng cây gộp: git merge-tree --write-tree <nhánh chính> HEAD → commit-tree → worktree tạm
       3. PRE_MERGE_BASE=<sha nhánh chính> pre-merge-check.sh <worktree tạm>   (spawnSync, không ống lệnh)
       4. tách khối VIOLATION; mỗi khối → lớp theo trạng thái hồ sơ đọc TRÊN cây gộp
       5. có khối «tránh được» → thoát 2, gọi tên hồ sơ; chỉ khối «dở theo thiết kế» → thoát 0, in ra
       6. một dòng sổ ở <git-common-dir>/truoc-khi-day.jsonl; gỡ worktree tạm
```

### Đơn vị phân lớp

Một **khối** = một dòng bắt đầu `VIOLATION [` cộng các dòng thụt ngay dưới nó. Lưới in MỖI vi phạm của một hồ sơ thành
một khối riêng (bằng chứng cũ và chữ ký trống là hai khối), nên hồ sơ chờ ký mà vật đổi cho một khối `cho-ky` và một khối
`evidence is stale` — khối sau chặn. Lần đẩy bị chặn khi có ÍT NHẤT MỘT khối tránh được.

### Lớp

Bảng đóng duy nhất nằm trong khối marker `LOP-DO-THEO-THIET-KE` của lõi. Một khối VIOLATION là **dở theo thiết kế** khi
và chỉ khi khớp một hàng của bảng; mọi khối khác — kể cả lớp chưa ai kê — là **tránh được** và chặn.

| Lớp | Trạng thái hồ sơ (đọc trên cây gộp) | Dòng lưới khớp |
|---|---|---|
| `vong-chua-cham` | `status` ∈ approved, implemented | không có báo cáo · `verdict=… (must be PASS to merge)` · `human_signoff is empty (Gate 2 pending)` · `evidence is stale` |
| `cho-ky` | `status: verified`, verdict PASS hoặc PENDING-JUDGMENT | `human_signoff is empty (Gate 2 pending)` · `verdict=PENDING-JUDGMENT (must be PASS to merge)` |
| `cho-ky-t3` | dòng `[PR]` t3: MỌI hồ sơ được kê chỉ có lý do «chưa có chữ ký người», status ∈ implemented, verified, machine-cleared | `T3 paths … no record in it is judged by the gate` |

Ma trận toàn phần viết trước (dòng = dạng khối lưới mà bảng nhắc tới; cột = trạng thái hồ sơ tên trong khối, đọc trên
cây gộp). «đi» = dở theo thiết kế; «chặn» = tránh được; «—» = lưới không in dạng ấy ở trạng thái ấy (vẫn chặn nếu gặp).

| Dạng khối \ status | draft | approved | implemented | verified | machine-cleared | signed-off |
|---|---|---|---|---|---|---|
| `no evidence-report.md` | — | đi | đi | chặn | chặn | chặn |
| `verdict=REJECT/BLOCKED (must be PASS…)` | — | đi | đi | chặn | chặn | chặn |
| `verdict=PENDING-JUDGMENT (must be PASS…)` | — | đi | đi | đi | chặn | chặn |
| `human_signoff is empty (Gate 2 pending)` | — | đi | đi | đi (verdict PASS-family) | chặn | chặn |
| `evidence is stale` | — | đi | đi | chặn | chặn | chặn |
| `[PR]` t3, mọi hồ sơ chỉ «chưa có chữ ký người» | — | — | đi | đi | đi | — |
| mọi dạng khác (approved_by trống, gap-probe, kiểm lại bằng chứng, `[PR]` thiếu hồ sơ, `[config]`, `[ledger]`, …) | chặn | chặn | chặn | chặn | chặn | chặn |

Mẫu dòng rút từ chính chuỗi trong `pre-merge-check.sh`: ca kiểm đọc tệp lưới của cây và đòi mỗi mẫu có mặt (đổi chữ
ở lưới mà quên bảng thì đỏ ở ca, không chặn oan im lặng ở kho).

### Không chạy được

Xung đột gộp · không tìm được nhánh chính (`origin/HEAD`, rồi main, master) · đang đứng trên nhánh chính · không tìm
được lưới · lỗi git khi dựng cây → in đúng một dòng `lưới trước khi đẩy không chạy: <nguyên nhân>`, thoát 0, sổ ghi
`khong-chay`. Lưới chạy mà thoát khác 0 không có khối VIOLATION nào → chặn («lưới đỏ mà không đọc được dòng vi phạm»).
Lưới thoát 0 → đi, kể cả khi có chữ VIOLATION trong đầu ra (mã thoát của lưới là phán quyết; in một dòng cảnh báo).

### Lưới nào

Cây gộp có `plugins/acceptance-gate/scripts/pre-merge-check.sh` (kho kit tự host) → bản ấy, như CI kit. Ngược lại → bản
của gói acceptance-gate đã cài, giải bằng `resolve-plugin.mjs` (kho tiêu thụ ghim `KIT_TAG` cùng thẻ). Cờ `--ag-root`
cho ca kiểm và kho tự host.

### Đường vào

- **Móc phiên** — `plugins/feature-loop/hooks/hooks.json`, PreToolUse, matcher `Bash`, lệnh `sh` lọc rẻ: chỉ khi chuỗi
  lệnh có `git` … `push` mới gọi node (cùng nếp móc `ruling-truoc-khi-xoa` của acceptance-gate). `timeout: 900`. Lõi đọc
  JSON đầu vào (`tool_input.command`, `cwd`), bỏ qua `git push --delete`/`-d`/`--tags`. Chặn = thoát 2, chữ ở stderr
  (phiên đọc được). Đi kèm dòng dở theo thiết kế = thoát 0 với JSON `systemMessage`.
- **Lệnh đẩy của máy** — `pr-san-sang.mjs` gọi cùng hàm lõi ngay trước `git push`, chỉ khi khoá bật. Bị chặn → thoát 2
  (đã là mã «chưa đủ điều kiện» của lệnh), chữ gọi tên hồ sơ; khoá tắt → đường cũ từng byte.

## Lối đã loại

- **Móc pre-push của git** — Hỏi-1 ở Cổng Phạm vi (sổ). Phủ cả lần đẩy tay; giá: cài cho từng bản clone, xung đột với
  `core.hooksPath` (husky).
- **Chạy cả bộ test** — giả định 2 của ô: ~54 phút, không lượt tránh được nào cần.
- **Danh sách lớp bị chặn** — ca Inventory cho thấy danh sách ấy không đóng được.
- **Đặt móc trong `acceptance-gate/hooks/`** — đường t3, đẩy vòng lên T3 trái chữ ký Cổng Đáng (sổ).

## Giới hạn đã khai

- Lệnh `cd X && git push` hay đẩy một nhánh khác nhánh đang đứng: lõi xét HEAD của `cwd` trong JSON móc (hoặc `-C <dir>`).
- Lần đẩy ngoài phiên (terminal) không qua móc — CI vẫn là chốt.
- Nhánh chính tiến giữa lần đẩy và lúc CI chạy («base trôi») → móc xanh mà CI có thể đỏ; sổ ghi `base_sha` để tách lớp này khi đếm.
- Chưa phát lại 52 lượt đỏ đo 04/12 qua bộ phân lớp (cần log CI từng lượt) — sổ chạy đo nó trên lượt thật sau mốc.
- Đầu ra lưới đổi khuôn dòng `VIOLATION [<tên>]:` → mọi khối rơi vào «không đọc được» và chặn (an toàn, ồn).

## Đặc tả UX

Bỏ — mặt người là dòng chữ ở phiên; descope không áp (hồ sơ `surfaces: [cli]`).
