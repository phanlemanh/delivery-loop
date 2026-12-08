# Hạt giống: ghim lại theo phần đổi, và cấm vùng tệp phủ cả kho trên eval mới

Gốc: onehub-inventory/_acceptance/lich-su-muc-thue-phi/run-log.jsonl (6 dòng `kind: repin` của đợt studio, 06–08/12/2026).
Bản chẩn đoán của phiên giám sát đợt nằm ngoài kho, ở thư mục ghi chú phiên `local_d51fe69c…/chan-doan-s4.md`.

**Trạng thái:** hạt giống, kèm một PR đề xuất. Chưa phải ô vì chủ kho chưa gõ Cổng Đáng trong phiên của vòng.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.
**Hạng dự kiến:** T2. PR chạm `plugins/feature-loop/scripts/` và `plugins/acceptance-gate/scripts/`. Nó không chạm
`lib/**`, `pre-merge-check.sh` hay `recheck-evidence.cjs`.
**Loại:** CỘNG, hai khoá và một trường eval mới, cần chủ kho duyệt đích danh.

## Người dùng gặp gì

Đợt studio của onehub-inventory (7 hàng, 06–08/12) giữ khoá nặng của máy khoảng 33 giờ. Mỗi hàng chỉ cần một lượt chấm
đạt, tổng 3,5 giờ. **46 % (922 phút) là lượt ghim lại sau chữ ký**: mỗi lần main dời, lưới trước-gộp báo «bằng chứng cũ»
cho các hàng đã ký. Làn `repin-lane.mjs` rồi chạy trọn bộ: suite chung, rồi mọi eval máy của hồ sơ, mỗi lần 30–90 phút.
Hàng `lich-su-muc-thue-phi` ghim 6 lần vì main dời 3 lần trong lúc nó chờ gộp.

Kho đã bật `risk_tiers.stale_scope: paths` (28/11), nên lưới chỉ gọi hồ sơ là cũ khi diff chạm `paths` của eval. Có hai
chỗ vẫn hở:

1. **Làn không dùng `paths`.** Hồ sơ cũ vì diff chạm `paths` của E3, nhưng làn chạy lại cả E1…E12.
2. **`paths: ["**"]` vô hiệu cả bộ lọc.** Eval khai vùng phủ cả kho (pyyaml E7, migrate) thì mọi thay đổi trên main đều
   chạm nó, nên hồ sơ luôn cũ và luôn phải ghim lại.

## Nghiệm đề xuất (đúng tầng: vật máy giữ, không dặn bằng lời)

- **Ghim lại theo phần đổi.** Khoá `feature_loop.repin_scope: diff`. Làn tính `git diff <verified_commit cũ>` cho từng hồ
  sơ. Nó chạy lại mọi suite chung và các eval có `paths` giao phần đổi. Eval không giao giữ mã thoát đạt ở pin cũ. Dòng
  `repin` mang `pham_vi: "phan-doi"` và `evals_giu: {Eid: {tu, pin_cu}}`; mục Re-pin của báo cáo nêu eval nào được giữ, từ
  lượt nào, và eval nào chạy lại vì tệp nào. Mười một lý do chạy lại nằm ở khối `GHIM-PHAN-DOI-LY-DO`
  (`feature-loop/scripts/lib/ghim-theo-phan-doi.mjs`). Vị từ đóng mặc định: không chứng được thì chạy. Đường thoát chạy
  trọn bộ là cờ `--tron-bo`; khoá vắng thì làn y như trước.
- **So theo bản ghi, không theo cả tệp.** Bản đầu của vị từ chạy cả hồ sơ khi `config.yaml`, `evals.yaml` hay bất kỳ tệp nào
  của thư mục hồ sơ đổi. Mô phỏng nó trên 19 lượt ghim thật của đợt studio cho 0–3 eval giữ được mỗi lượt: khoá
  `executors` của hồ sơ khác, bước ui-check sửa sau lượt chấm và vật do lượt ký ghi (`contract.md`, `card.html`,
  `evidence/`, `*.json`) làm mọi lượt «chạy cả». Bản gộp so bản ghi đã giải của từng eval ở pin và ở HEAD (lệnh, mã mong
  đợi, `paths`), so khoá làn đổi môi trường chạy (`repin_ci_blank_env`, `model_evals`, `model_carry_cmd`), và chỉ coi MÃ
  trong thư mục hồ sơ (thư mục con khác `evidence/`, tệp cấp một mang đuôi mã) là đầu vào ngầm của mọi eval.
- **Cấm vùng phủ cả kho trên eval mới.** Một mục `paths` phủ cả kho khi glob của nó không bắt đầu bằng một thư mục hay tệp
  cố định và khớp mọi tệp git theo dõi. `s4-args.mjs` từ chối sinh args (thoát 2, gọi tên eval) cho eval mang mục ấy, trừ
  khi eval khai ngoại lệ có tên `vung_toan_kho: "<lý do>"`, dành cho suite chung. Luật chỉ bật ở kho khai
  `stale_scope: paths` hoặc `repin_scope: diff`: ở kho khác, `**` không tốn gì thêm. Mục đã có ở mốc so (nhánh chính) được
  giữ nguyên, nên hồ sơ đã ký không vỡ. Lệnh `acceptance-gate/scripts/vung-phu-kho.cjs --root . --base <ref>` dùng cùng vị
  từ cho CI hay `kiem-vung` của kho tiêu thụ.

## Giới hạn đã khai, kèm ngưỡng đang đếm

- **Bên đọc không chứng lại lý do giữ.** `checkRepinEvals` đọc `evals_exit` như cũ; nó không tự tính lại diff để xác nhận
  eval được giữ thật sự không bị chạm. Tiền lệ: `evals_carry` của eval model cũng vậy. Răng bên đọc chạm `lib/**`, tức T3.
  Ngưỡng mở: ≥ 1 dòng `evals_giu` mà diff `pin_cu..sha` có chạm `paths` của eval ấy (đếm bằng lệnh ở PR).
- **Eval tin `paths` đã khai.** Một phụ thuộc gián tiếp nằm ngoài `paths` và ngoài tệp lệnh gọi tên thì không kéo eval chạy
  lại. Đây là cùng giới hạn của `stale_scope: paths`. Lưới cuối là chiến dịch mốc chạy `--tron-bo`. Ngưỡng: ≥ 1 hồ sơ đã ghim
  theo phần đổi rồi đỏ ở lượt `--tron-bo` kế mà vật của nó không đổi.
- **Tệp chưa theo dõi ngoài `_acceptance/` vô hình với `git diff`.** Giới hạn của ADR 0019; cây bẩn đã bị làn chặn.

## Cân trên mọi kho (luật 26/09)

Kho không khai khoá: không được gì, không mất gì; làn chạy từng byte như trước. Kho đã bật `stale_scope: paths`: eval mới
mang `**` bị chặn ở lượt chấm kèm lối khai ngoại lệ có tên; eval cũ không đổi. Hành vi cũ ai dựa: bên đọc dòng `repin` lọc
theo khoá, nên `evals_giu` và `pham_vi` là khoá bổ sung. Chiều im đã chứng: bộ đọc hiện tại vẫn xanh trên dòng mới (bước tự
kiểm `recheck-evidence` của làn).

## Thước năm dòng (dự báo)

làm-xong→gộp-được **↓** (đoạn ký→gộp: lượt ghim lại ngắn hơn) · lượt gọi người **=** · vòng bị hạ tầng đốt **=** · token
**=** · phút máy/lượt ghim **↓**. Điều kiện tin cậy: bộ test `repin-lane-theo-phan-doi` có chiều đỏ (eval có vùng bị chạm
phải chạy, vật hỏng thì làn đỏ) và chiều im (eval không bị chạm không chạy).

## Ước tính trên số liệu đợt studio (đo 08/12)

Cách đo: chạy chính vị từ `keHoachGhim` của nhánh này trên 15 lượt ghim lại thật của sáu hồ sơ trong cửa sổ 06–08/12 ở
onehub-inventory (gom dòng `repin`/`repin-do` từ mọi commit từng chạm `run-log.jsonl`; pin cũ = sha lượt chấm cuối hay
lượt ghim xanh liền trước; phần đổi = `git diff pin..sha`; bản ở pin đọc bằng `git show`). Kết quả: **48 / 184** eval máy
được giữ. Theo hồ sơ: sua-nhanh 9/11 mỗi lượt · pyyaml 5/9 · lich-su-muc-thue-phi 0–6/14 · them-can 2/18 · migrate-doc
0/8 (phần đổi chạm `db/**` thật — giữ 0 là đúng).

Quy ra phút: run-log không ghi thời lượng từng eval, nên mỗi làn tách T = S + E, với S là phần suite chung đo từ mtime log
của bốn làn còn trên đĩa (22, 22, 41, 42 phút) và E chia đều cho eval máy. Tiết kiệm = Σ (T − S) × giữ / tổng:

| S giả định | Phút ghim của 15 lượt | Tiết kiệm | Tỉ lệ |
|---|---|---|---|
| 22 | 727 | 126 | 17 % |
| 30 | 727 | 98 | 13 % |
| 42 | 727 | 61 | 8 % |

**Khoảng 1–2 giờ mỗi đợt, không phải 10–13 giờ như chẩn đoán dự.** Lý do: suite chung (make check, build, e2e) luôn chạy
và chiếm 330–630 phút của 727; còn số lượt ghim (15) mới là cấp số nhân. Hai đòn bẩy lớn hơn nằm ngoài vị từ này: (1) ghim
ít lần hơn — đề xuất «chỉ ghim ngay trước khi gộp» của phiên `plugins/dispatch/`; (2) đọc lại kết quả suite chung đã có
cho đúng sha thay vì chạy lại trong làn (cùng dạng `duong_nen_doc_lai` của đường nền) — chưa có hạt giống.
