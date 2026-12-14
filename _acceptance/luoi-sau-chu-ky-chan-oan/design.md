# Thiết kế — lưới sau chữ ký không chặn oan

Gốc: `_acceptance/luoi-sau-chu-ky-chan-oan/opportunity.md` (Cổng Đáng `build`, chủ kho 14/12). Bốn ngả, một lớp: sau
chữ ký, một lưới của kit chặn hay để lọt một thứ mà vật của hồ sơ không đổi. Mỗi ngả dưới đây nêu chỗ sửa, điều kiện
và ca đối chứng (vật đổi thật thì vẫn chặn).

## Ngả 1 — móc trước khi đẩy (`plugins/feature-loop/scripts/truoc-khi-day.mjs`)

**1a. Hồ sơ đã ký vừa gộp nhánh chính (NM8).** Lưới trước-gộp in «evidence is stale» cho hồ sơ `signed-off` /
`machine-cleared` khi nhánh đã gộp nhánh chính sau `verified_commit`: tệp nhánh chính mang vào trông như vật đổi. Bảng
`LOP_DO_THEO_THIET_KE` không có hàng cho trạng thái đã ký, nên móc chặn — mà lối ra duy nhất (ghim lại) cần CI chạy
trên chính commit bị chặn.

Sửa: thêm lớp `da-ky-cho-ghim-lai`. Một khối «evidence is stale» của hồ sơ đã ký vào lớp này CHỈ KHI mọi tệp bằng chứng
cũ của nó (danh sách lấy bằng đúng bộ xét móc đang dùng — `prSanSang … chiXet`) có nội dung ở cây gộp TRÙNG nội dung ở
đỉnh nhánh chính (`git diff --name-only <base> <cây gộp> -- <tệp>` rỗng). Nghĩa: mọi thay đổi sau ký đến từ nhánh chính,
nhánh không tự đổi vật nào. Một tệp mà nhánh tự đổi (khác nhánh chính) → khối vẫn là «tránh được» → chặn như trước vòng.
Không đọc được danh sách → chặn như trước vòng (đóng-khi-ngờ).

Lưới trước-gộp KHÔNG đổi: CI vẫn đỏ dòng «evidence is stale» tới khi ghim lại xong (giả định 1 của ô). Móc chỉ thôi chặn
lần đẩy mà lối ra cần. Dòng in cho lớp mới nói lối ra: «đã ký, vừa gộp nhánh chính — ghim lại hồ sơ (CI chạy trên commit
này) rồi đẩy commit ghim lại».

**1b. Lệnh commit và đẩy viết một dòng (NM7).** Móc là PreToolUse: chạy TRƯỚC lệnh, nên `git commit … && git push` bị xét
trên HEAD cũ — cây chưa có commit sắp tạo. Giữ cách xét (giả định 2 của ô); khi móc CHẶN và lệnh có `git commit` đứng
trước `git push` trong cùng lệnh, thêm MỘT dòng cuối: «lệnh này commit rồi mới đẩy trong cùng một lần gọi — móc xét cây
TRƯỚC commit; tách thành hai lệnh (commit, rồi đẩy) để móc xét đúng cây sẽ đẩy». Lệnh đẩy đơn: đầu ra như trước từng byte.

## Ngả 2 — tệp chữ do kho khai (`plugins/acceptance-gate/lib/evidence-core.cjs`, `pre-merge-check.sh`)

`TEP_CHU_HO_SO` chỉ miễn `opportunity.md` và `decisions.jsonl`. Kho onehub-inventory ghi `so-do-vong.json` (tệp đo của kho,
không phải của kit) vào hồ sơ đã ký → lưới kéo hồ sơ vào xét bằng chứng cũ → hai lượt chấm ngoài kế hoạch.

Sửa (Hỏi-1, CỘNG): khoá cấu hình mới, cấp gốc, `tep_chu_ho_so: [<tên tệp>, …]` — tên tệp ở GỐC thư mục hồ sơ mà kho
khai là tệp chữ, cộng vào hai tệp khuôn của kit. Kho không khai → hành vi trước vòng từng byte. Ràng buộc mỗi mục: một
tên tệp trơn (`^[\w.-]+$` — không `/`, không glob), không trùng tệp khuôn vật của kit (`contract.md`, `evals.yaml`,
`evidence-report.md`, `run-log.jsonl`, `review-findings.md`, `design.md`, `gap-probe.md`). Mục sai dạng bị bỏ và lưới in
một dòng NOTE gọi tên nó — không đường im lặng. Luật «tệp chữ mà `paths` của một eval phủ là vật» áp cho tệp kho khai như
cho hai tệp khuôn. Bên đọc khoá: một hàm của `evidence-core.cjs` (`tepChuKhoKhai(configText)`) dùng bộ đọc danh sách cấu hình
dùng chung (`resolveConfigList` — nhận cả `[a, b]` lẫn danh sách khối `- a`). Lưới đọc `config.yaml` ở NHÁNH CHÍNH
(`git show <base>:_acceptance/config.yaml`), không ở đỉnh PR: một PR không tự miễn mình bằng cách thêm khoá cùng lúc;
không đọc được bản ở nhánh chính → khoá coi như vắng. Tên cấm sống trong một khối marker `TEP-KHUON-VAT` của
`evidence-core.cjs` — ca đo rút danh sách từ khối ấy.

Lối khác (chủ kho chọn được): bỏ ngả 2 khỏi kit, kho tiêu thụ ghi tệp đo ra ngoài thư mục hồ sơ — đúng tầng hơn, nhưng
mỗi kho có tệp phụ phải tự tìm ra điều này sau một lần CI đỏ.

## Ngả 3 — luật cross-layer đọc mọi mã tiêu chí (`pre-merge-check.sh`)

Bộ awk giữ giá trị `criterion` nguyên văn rồi `grep -E "^AC-n([^0-9]|$)"` — chỉ khớp mã đứng đầu. Sửa trong awk: tách
giá trị theo dấu phẩy (bỏ `[`, `]`), in mỗi mảnh đã cắt khoảng trắng; phép so giữ neo đầu + biên không-số trên từng mảnh.
`AC-7 (ghi sổ)` vẫn khớp `AC-7`; `AC-16` vẫn không khớp `AC-1` (P183).

## Ngả 4 — cờ `paths` sai dạng lúc chấm (`plugins/acceptance-gate/lib/tep-lenh.cjs`)

Bộ lọc bằng chứng cũ theo `paths` (`staleByPaths`) lùi về luật cũ — mọi vật đổi là cũ — khi một mục `paths` sai dạng
(`dang-khai-la`: gạch chéo cuối, `./`, khoảng trắng, glob khớp thư mục) hoặc khi một eval `ui-check`/`judgment` không tự
khai `not-run` mà không khai `paths`. Lúc chấm im; CI sau ký đỏ. Sửa: `coVangEval` trả thêm `pathsSaiDang: [{id, muc,
ma}]` (ma ∈ `dang-khai-la`, `thieu-paths`), `s4-args` in một dòng cảnh báo mỗi mục, thẻ Cổng Bằng chứng in một cờ vàng.
Không chặn lượt chấm (việc của kho; phần kit chỉ là cờ). `pathsVang` giữ nguyên khuôn — mọi bên đọc cũ không đổi.

## Không làm

- Không đổi luật bằng chứng cũ của lưới trước-gộp cho hồ sơ đã ký (CI vẫn là chốt — giả định 1).
- Không chọn nghiệm (b) «phép đo đọc CI thoát sớm» hay (c) «đẩy gộp trước, ghim sau» của hạt giống mục C — ô loại (b)
  trừ khi Cổng Đáng chọn; (c) là nghi thức, không phải lưới.
- Không sửa phép soát vùng của kho tiêu thụ (ngả 4).

## Đặc tả UX

Bỏ — kit không có mặt web; dòng `descope` trong sổ.
