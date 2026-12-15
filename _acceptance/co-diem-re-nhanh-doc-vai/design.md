# Thiết kế: cờ điểm rẽ nhánh đọc lời gọi, không đọc chữ

Ô: `_acceptance/co-diem-re-nhanh-doc-vai/opportunity.md` (Cổng Đáng `build`, 14/12). Mã ở `origin/main` `80b199b56`
(gốc vòng, ghi ở `duong-nen.md`). Vòng chạm `plugins/acceptance-gate/lib/**` nên là T3.

## Vấn đề, đọc lại trên mã

- Cờ «tệp lệnh tự tính điểm rẽ nhánh» (C7) do `tuTinhMergeBase` ở `plugins/acceptance-gate/lib/tep-lenh.cjs` tính:
  một dòng không BẮT ĐẦU bằng `#` hay `//` mà chứa chữ `merge-base` là lên cờ. `coVangEval` chỉ đọc tệp có tên trong
  `cmd` (`moiTepLenh`). Ba bên đọc: `s4-args.mjs` in một dòng cảnh báo, `gate-card.js` (~:1276, ~:1569) in một dòng trên
  thẻ và khoá `merge_base_tu_tinh` của bản trích, `acceptance-verify.js` (~:2372, ~:2402) ghi eval mang cờ là «chạy mà
  rỗng» trong bảng điều kiện. Cờ không chạm phán quyết (khối `DUNG-BANG` chỉ đọc).
- Đo lại ở S1 trên tệp thật (bản sao ở thư mục tạm, không chép vào kho):
  - `e2e-main-het-gio` trước d-16 (`407868cc`): `BASE="$(git merge-base HEAD origin/main)"` rồi `git show "$BASE:…"` làm
    chiều đỏ — cờ ĐÚNG. Trước d-17 (`c74536a0`): `git merge-base --is-ancestor "$BASE" HEAD || {` — báo oan.
  - `nang-kit-3-8-0` (nhánh `claude/nang-kit-3-8-0-719877`): 11/14 tệp lệnh nhập `./kit.mjs`; 6 tệp nhập đúng hàm
    `mergeBase` (E1 `settings`, E3 `ci-line`, E6 `gate-control`, E7 `signed-cards`, E10 `two-way`, E14 `dot-and-scope`).
    Bộ dò hôm nay lên cờ E6, E7, E10, E14 chỉ vì chữ «(merge-base)» trong thông điệp, và IM ở E1, E3 — hai eval so tệp
    của HEAD với tệp ở điểm rẽ («khác nhánh chính đúng một dòng»): sau khi gộp hiệu rỗng và eval đỏ. Vậy ngả 4 bỏ lọt
    không chỉ là giả thuyết: có hai ca thật.

## Giả định 1 của ô — kết luận: SAI trên bộ ca thật

Xếp vai bằng tay rồi thử luật máy trên đúng bộ ấy:

| Ca | Điểm rẽ dùng để | Vai (tay) | Dấu hiệu chữ trong tệp |
|---|---|---|---|
| d-16 `chay.sh` | `git show "$BASE:tệp"` làm chiều đỏ | mốc chiều đỏ | đọc tệp ở điểm rẽ |
| E1, E3 | `git show ${mergeBase()}:tệp` rồi so «khác đúng một dòng» | mốc chiều đỏ | đọc tệp ở điểm rẽ |
| E10 `two-way` | `git show ${BASE}:tệp` làm vật đỏ; CŨNG `worktree(BASE)`, `recheck(BASE)` | mốc chiều đỏ | đọc tệp + dựng cây |
| E6 `gate-control` | dựng cây ở điểm rẽ, chạy hai bản kit, so kết quả | cây được đo | dựng cây, `--base` |
| E7 `signed-cards` | dựng cây ở điểm rẽ; CŨNG `git show ${sha}:contract.md` để đếm hồ sơ đã ký | cây được đo | dựng cây + đọc tệp |
| E14 `dot-and-scope` | `--base <điểm rẽ>` cho bộ kiểm vùng phủ | cây được đo | `--base` |

Luật máy thử: (a) «đọc tệp ở điểm rẽ (`<rev>:<đường>`) = mốc chiều đỏ» — sai ở E7. (b) «dựng cây hay `--base` = cây được
đo» — sai ở E10. Mỗi tệp trộn cả hai dạng, nên không luật chữ nào trên tệp tách được: vai nằm ở chỗ kết quả đọc ở điểm rẽ
được PHÁN thế nào (phải đỏ hay phải bằng), tức là nghĩa. Ở chính kho này cũng vậy: «bản gốc vòng» lấy bằng
`git archive <merge-base> plugins` vừa làm chiều đỏ, vừa làm phép so «trùng từng byte với trước vòng» cùng một dạng lệnh.
Lối còn lại là một khoá khai tay mỗi eval (CỘNG, ADR 0018) — đúng «Kết quả CHẾT» của ô, nên ngả 3 về hạt giống
`docs/plans/2026-11-28-hat-giong-dua-moc-so-cho-lenh.md` không cần hỏi lại (sổ `d-20261215T071043Z-12`). Hệ quả khai
thẳng: sau vòng E6, E7, E14 VẪN mang cờ (nay qua hàm nhập, không qua chữ). Đánh đổi MỚI lộ ra ở S1 — thiếu ngả 3 thì ngả 4
làm kho tiêu thụ thêm dòng vàng ở ca so tương đối — là Hỏi-1 (`d-20261215T071105Z-13`): (a) giao 1+2+4 · (b) giao 1+2,
giữ 4 · (c) khoá khai tay; số ở bảng cuối mục «Số đo S1». Hợp đồng viết theo khuyến nghị (a).

## Lựa chọn

1. **Ngả 1 — đọc tuỳ chọn của lệnh con.** Lời gọi `merge-base` mang `--is-ancestor` hay `--independent` không in điểm rẽ
   nào (một mã thoát; một danh sách tham chiếu) → không tính. `--fork-point` và `--octopus` IN một điểm rẽ → vẫn tính.
   Ô ghi `--fork-point` vào ngả báo oan; đọc lại thì nó tính điểm rẽ lúc chạy, sau khi gộp cũng trùng HEAD — câu hỏi phép
   đo của ô («cờ có lên đúng … ở eval mà điểm rẽ tính lúc chạy») giữ cờ cho nó. Sổ S1 ghi lý do.
2. **Ngả 2 — nhận LỜI GỌI, không nhận chữ.** Một dòng tính khi phần mã của nó (sau khi bỏ chú thích, kể cả chú thích
   CUỐI dòng, theo trạng thái nháy) có một trong hai hình: (A) `git` [tuỳ chọn chung `-C x`/`-c x`] rồi `merge-base` —
   dạng lệnh shell, kể cả trong `"$(…)"`, và chuỗi lệnh `execSync("git merge-base …")`; (B) chuỗi `merge-base` là
   chuỗi ĐẦU TIÊN của lời gọi hay mảng gần nhất, bỏ qua chuỗi `git` và cặp `-C x`/`-c x`, và không phải khoá đối tượng —
   phần tử đối số (`git(root, "merge-base", …)`, hàm bọc tên khác `g('merge-base', 'HEAD', nhanh)` ở `dp7-chieu-im`,
   `['-C', r, 'merge-base', …]`, Python). `git(GOC, 'grep', '-l', 'merge-base', sha)` và `{ 'merge-base': sha }` im. Giới
   hạn còn lại: lời gọi không phải git mà chuỗi đầu là `merge-base` vẫn lên cờ — `.includes('merge-base')` ở
   `phan-du-bo-cuc-moi-vong-ba/rang/giu-khoa-3.mjs` (8 eval) và `banSao('merge-base', …)` ở `dp8-crm-that` (1 eval) của kho
   kit (sổ `d-20261215T071106Z-14`). Chữ
   trong thông điệp («(merge-base)», «so với merge-base») không có hình nào → im. Kiểu chú thích theo đuôi tệp: họ JS
   (`.js .mjs .cjs .ts`) bỏ `//` và `/* … */`; còn lại bỏ `#` đứng sau khoảng trắng. Không đuôi (lời gọi cũ
   `tuTinhMergeBase(text)`) → bỏ cả hai kiểu đầu dòng như hôm nay, nên ca VN-07 `chu-thich` (`va-loi-dot-nen.test.mjs:206-207`)
   xanh nguyên văn. Lối bỏ: «bỏ mọi chuỗi trong nháy» — chết, vì lệnh con của JS CHÍNH LÀ một chuỗi và lệnh shell của d-16
   nằm trong `"$(…)"`; bỏ chuỗi là bỏ lọt cả d-16 lẫn `kit.mjs`.
3. **Ngả 4 — theo hàm nhập một tầng, hẹp hai lần.**
   - Chỉ khi tệp lệnh NHẬP ĐÚNG TÊN một hàm mà thân hàm ấy (ở tệp nhập) có lời gọi tính điểm rẽ — không phải «tệp nhập
     có chữ merge-base». Bốn dạng nhập: `import { f [as g] } from './x'` (kể cả khối nhiều dòng), `import * as ns` +
     `ns.f`, `const { f } = require('./x')`, `const ns = require('./x')` + `ns.f`. Tái xuất (`export … from`) KHÔNG là
     dạng nhập: tệp chỉ tái xuất không chạy hàm, đi qua tệp tái xuất là tầng hai (sổ `d-20261215T071107Z-15`). Lời gọi ở cấp module (ngoài mọi hàm) của tệp
     nhập → mọi lần nhập đều tính. Đo: theo cả tệp thì 11/14 eval của `nang-kit-3-8-0` lên cờ (kể cả `tag.mjs` không bao
     giờ tính điểm rẽ); theo tên hàm thì 6/14.
   - Chỉ theo tệp nhập nằm CÙNG thư mục với tệp lệnh hoặc thư mục con — hẹp hơn chữ «một tầng» của ô, vì số đo (sổ
     `d-20261215T071042Z-11`): trên 283 + 175 hồ sơ đã ký và `nang-kit-3-8-0`, nhập qua `../` đúng tên một hàm tự tính điểm
     rẽ có 8 eval, cả 8 là `chuyen-gop` nhập mã sản phẩm `../../plugins/dispatch/scripts/chuyen-gop.mjs` (tính điểm rẽ của
     kho thử); 0 eval là hàm phụ của phép đo. Hàm phụ anh em có tính điểm rẽ (`phan-du-bo-cuc-moi/rang/giu-khoa.mjs`,
     `banGoc`) chỉ được nhập dưới tên khác.
   - Không theo tầng hai (`two-way` → `gate-control` → `kit.mjs`), không theo lời gọi tiến trình con (`node "$R/kiem-diff.mjs"`
     ở `e2e-main-het-gio`), không theo `source` của shell, không đọc gói ngoài kho.
   - Kết quả cờ mang thêm khoá `qua: "<tệp nhập>#<hàm>"` CHỈ ở ca đi qua hàm nhập; ca trực tiếp giữ đúng `{ id, tep }` —
     ca VN-07 `tu-tinh` (deepEqual `merge_base_tu_tinh`) không đổi. Ba bên đọc nối «qua hàm <hàm> của <tệp nhập>» vào dòng
     sẵn có; dòng của ca trực tiếp trùng từng byte với hôm nay.
4. **Cờ vẫn chỉ đọc.** Không đổi `DUNG-BANG`, không đổi luật «chạy mà rỗng» của bảng điều kiện; chỉ đổi TẬP eval mang cờ.
5. **Không làm độ mịn theo ca trong tệp chạy chung** (phát hiện ở S1): `tests/plugins/run-tests.sh` có ba ca tính điểm rẽ
   thật, và mọi eval gọi tệp ấy mang cờ — 483/660 cờ còn lại sau vòng trên bộ hồ sơ đã ký của kho kit. Ngoài bốn ngả ô đã
   ký; ghi sổ S1 kèm ngưỡng mở lại.

## Số đo S1 trên bộ hồ sơ đã ký (bộ dò mẫu chạy ngoài kho, cùng luật ở trên)

| Kho | Hồ sơ đã ký | Eval mang cờ trước → sau | Im sau vòng | Mới lên |
|---|---|---|---|---|
| delivery-loop | 283 | 710 → 660 | 50 (ngả 1: `--is-ancestor` ở `tin-hieu`, `release-*`, `ho-so-tom-tat`; ngả 2: chữ trong chuỗi ở `baseline-tran-bo-qua-don`, `ra-soat-lo-trinh`) | 0 (8 eval `chuyen-gop` không lên nhờ luật cùng thư mục) |
| onehub-inventory | 175 | 157 → 191 | 14 | 48 — đều qua hàm phụ cùng thư mục `rang/` (`mergeBase`, `prBase`, `branchBase`); đọc 5/48: cả năm thật sự tính điểm rẽ lúc chạy, vai trộn (so hiệu với điểm rẽ · «PR không đổi X») |

Hệ quả: vòng làm cờ ĐÚNG định nghĩa hơn (bỏ báo oan ngả 1–2, bắt hai ca bỏ lọt thật E1/E3), nhưng ở kho tiêu thụ số dòng
vàng tăng vì ngả 3 chưa làm — chính giá Hỏi-1 nêu.

Hỏi-1 — cùng bộ dò mẫu, ba lối (số eval mang cờ trên hồ sơ đã ký, hôm nay → sau vòng):

| Lối | Kho kit | onehub-inventory | nang-kit-3-8-0 (nhánh) |
|---|---|---|---|
| (a) giao 1+2+4 | 710 → 660 | 157 → 191 | 4 → 6 (E1 E3 E6 E7 E10 E14) |
| (b) giao 1+2, giữ 4 | 710 → 660 | 157 → 113 | 4 → 0 |
| (c) khoá khai tay (CỘNG) | 710 → 660 | 157 → 191 trừ eval kho khai | 4 → 3 (E1 E3 E10) |

(b) không phải hiện trạng: nó gỡ cờ của 30 eval ở onehub-inventory đang tính điểm rẽ thật qua hàm phụ — gồm ca mốc chiều
đỏ như E10 — vì hôm nay chúng lên cờ chỉ nhờ chữ tình cờ trong thông điệp.

## Ca thật dựng lại (đo bằng máy ở S4)

Tệp lệnh SINH bằng mã trong ca đo từ các dòng thật: mỗi tệp chép NGUYÊN khối nhập (đủ xuống dòng) cùng các dòng gọi và
dòng thông điệp có chữ `merge-base`. Nguồn: d-16 = onehub-inventory `407868cca84e`, d-17 = `c74536a0d3c1`
(`_acceptance/e2e-main-het-gio/rang/chay.sh`); E1, E3, E6, E7, E10, E14 = `1f1333ad4b6b` (nhánh
`claude/nang-kit-3-8-0-719877`, `_acceptance/nang-kit-3-8-0/rang/`); `kit.mjs` rút gọn còn `git` và `mergeBase`.
Các tệp ấy đặt vào kho git tạm, chạy `s4-args.mjs` và `gate-card.js`
THẬT. Mỗi ca chạy cả trên thư viện ở gốc vòng `80b199b56` (ghim cứng — không tự tính điểm rẽ, đúng bài học của chính
cờ này): chiều đỏ nằm trong lịch sử.

## Nơi đổi

`plugins/acceptance-gate/lib/tep-lenh.cjs` (luật dòng, luật nhập; xuất thêm hàm dò theo tệp) ·
`plugins/feature-loop/scripts/s4-args.mjs` (dòng cảnh báo nối «qua …») · `plugins/acceptance-gate/scripts/gate-card.js`
(dòng thẻ nối «qua …») · `plugins/feature-loop/workflows/acceptance-verify.js` (lý do ở bảng điều kiện nối «qua …») ·
`tests/scripts/va-loi-dot-nen.test.mjs` (ca đột biến VN-07-do dời chuỗi tiêm sang luật mới — cùng nghĩa: gỡ bộ dò thì
đỏ) · ca đo mới `tests/scripts/co-diem-re-nhanh-doc-vai.test.mjs` · bộ đếm `_acceptance/co-diem-re-nhanh-doc-vai/rang/dem-co.mjs`
· `CHANGELOG.md`. Không giao diện.
