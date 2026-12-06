# Hạt giống — hai khe của kit đo ở vòng `sp-3-viet-lai` (onehub-inventory, gói 3.6.0)

Gốc: onehub-inventory/_acceptance/sp-3-viet-lai/ — vòng viết lại luật SP-3, PR #194 của onehub-inventory, chủ kho ký Cổng
Bằng chứng hai lần và tự gộp ngày 06/12/2026 (main `850d9037`). Số đo lấy từ sổ `decisions.jsonl` của hồ sơ (dòng -30, -31,
-32) và lịch sử nhánh `claude/sp-3-viet-lai`.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

Đây là SỔ, không phải ô: mở vòng khi chủ kho gọi tên (chủ kho dặn ghi vào hạt giống 06/12, «không mở việc mới»). Hai
mục đầu là hai lỗ giám sát đợt yêu cầu ghi lại. Mục 3 là một ghi kèm nhỏ hơn, gặp cùng vòng.

## 1. Làn trước chữ ký không tự bỏ qua khi cách khai phép đo đã được đo trên cây làm việc

**Chuyện đã xảy ra.** Ghim lại lần 2 (`repin-20261206T052806Z-86889`) đo trên cây làm việc của `e2ca377d`. Cây ấy có hai
tệp sửa chưa commit: `_acceptance/config.yaml` thêm khoá `executors.test.sp3_luat`, và `evals.yaml` đổi E7 sang
`cmd: config:executors.test.sp3_luat`. Cả hai nằm dưới `_acceptance/`, nên `--write` nhận cây bẩn. Làn ghim
`verified_commit = e2ca377d`, rồi hai tệp vào commit `d711e729`. Lúc ký, bước 7b chạy
`repin-lane.mjs --allow-dirty --skip-unchanged`. Khối `SKIP-UNCHANGED-PREDICATE` thấy hai tệp ấy khác pin và in «KHÔNG bỏ
qua — tệp định nghĩa phép đo đổi so với pin», nên làn đòi chạy trọn (khoảng 19 phút). Lần chạy ấy chỉ đo lại đúng nội dung
vừa đo.

**Vì sao nó là khe, không phải lỗi người.** Vế «tệp định nghĩa» (hồ sơ `thuoc-co-cua`, AC-3 và AC-4) cố ý: đổi
`config.yaml` hay `evals.yaml` mà bỏ qua thì lệnh MỚI không bao giờ chạy trước chữ ký. Nhưng vế ấy so tệp với COMMIT pin.
Nó không so với NỘI DUNG mà làn ghim đã đọc. Làn ghim đọc cây làm việc, còn pin chỉ ghi commit. Hễ cách khai phép đo được
sửa và đo trong cùng một lượt ghim rồi mới commit, bước ký sẽ đòi đo lại.

**Đo.** Một lần ở vòng này. Máy tự bắt đầu làn trọn khi chưa có lượt máy của giám sát đợt, dừng sau khoảng 2 phút, không ghi
gì. Sau đó máy chạy lưới trước-gộp (0 vi phạm) thay cho làn trọn và báo giám sát. Đó là lách tay, không phải đường của
`signoff.md`.

**Hướng sửa, chưa chọn.**

- Dòng `repin` ghi băm nội dung của tập tệp định nghĩa đã đọc (giống `evals_hash` của eval model). `--skip-unchanged` so băm
  với cây hiện tại, không so commit.
- Hoặc `--write` từ chối khi tệp định nghĩa của chính hồ sơ đang bẩn, để cách khai luôn vào commit trước khi ghim.

Phép thử hai chiều: sửa khai và ghim cùng lượt, rồi commit, thì làn bỏ qua. Sửa khai sau khi ghim thì làn vẫn chạy trọn.

## 2. Phép soát tại máy không có bước kiểm vùng mà cổng gộp trên CI của kho có

**Chuyện đã xảy ra.** Job `gate` trên CI của onehub-inventory có ba bước:

1. `kiem-vung.mjs` của chính kho (hồ sơ `ve-sinh-bai-do-va-luat-cham`), đòi mọi eval của hồ sơ đã ký khai `paths`;
2. `pre-merge-check.sh`;
3. `product-map.mjs --check`.

Bước 7b của `signoff.md` và lời dặn soát trước khi gộp của kit chỉ gọi lưới trước-gộp. Vì vậy máy soát xanh tại máy, nhưng
CI đỏ ngay sau commit chữ ký `fc927396` (12:57 +07) với dòng `DO thieu-vung: sp-3-viet-lai:E5`. E5 là eval judgment, không
khai `paths`. Bản sửa `94e4c608` (13:07 +07) khai bốn tệp E5 đọc. Bản sửa không chạm bằng chứng nên chữ ký giữ được, nhưng
đó là may: một bản sửa chạm vật đo sẽ làm chữ ký vừa ghi thành cũ.

**Đo.** Hai lần trong một ngày ở cùng kho: hàng 1w (`d9ac8886`, 10:13 +07, E11) và vòng này (E5). Cả hai đều là eval ngoài
làn máy thiếu `paths`. Mỗi lần mất một vòng CI và một commit sau chữ ký.

**Vì sao là khe của kit.** Bước kiểm vùng là của kho, không phải của kit. Nhưng kit không có chỗ để kho khai «các bước gộp
riêng của tôi», nên bước ký và phép soát tại máy không biết tới chúng.

**Hướng sửa, chưa chọn.**

- Thêm một khoá cấu hình liệt các lệnh gộp riêng của kho. Bước 7b và `pr-san-sang` chạy chúng cùng lưới trước-gộp, và CI
  đọc cùng khoá ấy.
- Hoặc lưới trước-gộp tự kiểm luật «eval ngoài làn máy của hồ sơ đã ký phải khai `paths`», nếu chủ kit muốn nâng luật ấy
  thành luật chung. Hôm nay nó chỉ là luật của một kho.

## 3. Ghi kèm — phép đo viết lệnh trực tiếp bị lưới ghi lúc viết chặn lên «Đạt»

`s4-args.mjs:228` cảnh báo rằng eval viết lệnh trực tiếp sẽ có verifier «không có nguồn». Sau đó lưới ghi lúc viết
(`acceptance-evidence-gate.js`, khối «L2 SUBSTANCE — verifier authenticity») chặn chính báo cáo ấy lên PASS. Ở vòng này,
E7 viết `npx vitest run …` trực tiếp. Phải chuyển lệnh y hệt sang khoá `executors.test.sp3_luat` và trỏ E7 vào khoá
(sổ -30). Chính bản sửa ấy sinh ra mục 1. Hướng: cảnh báo của `s4-args` nói luôn cách khai đúng ngay từ bước sinh eval,
hoặc bước sinh eval tự đặt lệnh vào khoá cấu hình.

## Ngưỡng mở ô

- Mục 1: một lần ký nữa ở bất kỳ kho nào mà 7b đòi chạy trọn chỉ vì tệp định nghĩa đã được đo trên cây làm việc.
- Mục 2: lần thứ ba ở bất kỳ kho nào CI gộp đỏ ở một bước mà phép soát tại máy không chạy, hoặc khi chủ kho gọi tên.
- Mục 3: mở kèm khi có vòng khác chạm `s4-args` hay bước sinh eval.
