## Trong hợp đồng

- **Gate card treats the template's `human_signoff:  # comment` line as a signature, so the «Sổ giới hạn» block silently disappears from unsigned cards** — `plugins/acceptance-gate/scripts/gate-card.js:1711` · medium · AC: AC-5
  The new condition `!/^human_signoff:[ \t]*\S/m.test(report)` counts any non-space character after the colon as a human signature. The evidence-report template (skills/acceptance/references/evidence-report-template.md:235) writes `human_signoff:          # Gate 2 — human writes "<name> <ISO date>" AFTER review`, and real S4 reports have kept that comment: commit 75998c2a, _acceptance/rang-phep-do-viec-cua-anh/evidence-report.md line 11. On that line `\S` matches `#`, so the card decides the report is signed and skips the ledger block with no flag. The same happens for placeholders such as `pending`, `""`, `<tên>` and `none`, and for a `human_signoff:` line in the report body outside the frontmatter. Checked: the regex returns `true` on the template line, while `evidenceCore.chuKyThat(...)` returns `signed=false`. chuKyThat is the single-source signature reader and the same file already uses it at line 1375 (`GOP_THEO_LOI`). AC-4 and AC-5 require the block on every card without a human signature, and here the expiry and over-threshold lines vanish silently. Fix: use `!evidenceCore.chuKyThat(report).signed`.
- **Writer and checker disagree when two known-limits items share an item key: `--write` reports «đủ hàng» while P179 stays red on «quan hệ tổng vỡ»** — `plugins/acceptance-gate/scripts/so-gioi-han.cjs:64` · medium · AC: AC-1
  `thieuCua` deduplicates items by `key` (`daXet`), so two items with the same title in the same file get only one row. Different lines also collide, because `tepGoc` strips the line number: `a.js:12` and `a.js:40` give the same key. `muc.tong` still counts both, and `kiem` adds `tong` into `tongMuc` for the global check `rows.length < tongMuc`. On the real repo the ledger has no slack: 1517 rows against 1517 items, from running `--kiem`. Reproduced on a temp root with two items «Lỗi X» at a.js:12 and a.js:40: `ghiHang` writes 1 row; a second run returns `{them: [], ly: 'đủ hàng (1 hàng · 2 mục)'}`; `kiem` returns `['quan hệ tổng vỡ — sổ 1 hàng < 2 mục']`. P179's error message tells the user to run `so-gioi-han.cjs ... --write`, which is the command that does nothing here. Result: P179 stays red and the suggested fix cannot clear it. The writer and checker in this one source should count the same way: either drop the dedupe, or have the global check count distinct keys.
- **When an old-format record first gets keyed rows, the writer records the wrong item if the new round puts the new item first** — `plugins/acceptance-gate/scripts/so-gioi-han.cjs:76` · medium · AC: AC-1
  For a record that still has only unkeyed rows, `thieuCua` builds `chuaPhu` from every keyed item, because no keys are covered yet. It then takes `ungVien.slice(-canDem)`, the LAST items, and ignores `m.moi`. S4 puts new items at the top, ahead of items carried from the previous round (as the out-of-contract.cjs comment notes, crm-onehub#375). Reproduced: 2 old rows A and B, and a new round with `N moi` (new) followed by `A (r1)` and `B (r1)`. `ghiHang` writes exactly one row with key `B @ b.js`, so B now has a second row, and `N` gets no row: no due date, no reopen tracking. `kiem` then passes, so nothing flags it. From this point the record is checked by key, so the wrong key stays. The old generator also picked by position but did not store a key; this version stores the wrong one. When choosing uncovered items to fill the missing count, fresh items without a round label (`moi`) should come first.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Lệnh so-gioi-han.cjs không kiểm tên hồ sơ (--slug) ở biên CLI, lệch khuôn sẵn có của các script acceptance-gate**
  Người dùng thấy gì: Nếu ai đó gõ tên hồ sơ lạ (có dấu chấm chấm hoặc gạch chéo), lệnh có thể đọc một tệp ngoài thư mục hồ sơ và ghi một hàng rác vào sổ. Chỉ xảy ra khi chủ kho tự gõ sai tên.
  Căn cứ: Hậu quả nhẹ, chỉ do người chạy lệnh tự gõ sai, một hàng rác trong sổ xoá tay được và sửa sau cũng rẻ.
  file: `plugins/acceptance-gate/scripts/so-gioi-han.cjs`
  severity: medium
  Đề xuất: known-limits

- **Sổ được commit cùng gói bằng chứng nhưng máy không kiểm `known_limits.ledger` có nằm trong `t1_skip_globs`; kho tiêu thụ đặt sổ trong vùng vật sẽ làm bằng chứng hoá cũ mỗi lượt**
  Người dùng thấy gì: Kho nào đặt sổ giới hạn ở chỗ không được miễn trừ sẽ thấy bằng chứng vừa chấm bị coi là cũ sau mỗi lượt, phải chấm lại không cần thiết. Kho kit và kho không khai sổ không bị ảnh hưởng.
  Căn cứ: Chỉ ảnh hưởng kho tự khai sai chỗ đặt sổ, hậu quả là tốn thêm lượt chấm chứ không mất dữ liệu, và có thể tránh bằng cách đặt sổ đúng chỗ.
  file: `plugins/feature-loop/skills/feature-loop/SKILL.md`
  severity: medium
  Đề xuất: known-limits

- **Phép chuẩn hoá tệp `tepGoc` được chép tay thay vì rút từ một nguồn; mã mục hiện có ba bản**
  Người dùng thấy gì: Cách tính mã mục của sổ được chép ở nhiều chỗ, nếu sau này một chỗ đổi mà chỗ kia không đổi thì sổ có thể lặng lẽ lệch khỏi bộ định tuyến. Hôm nay chưa lệch.
  Căn cứ: Chưa gây sai gì cho người dùng hôm nay, chỉ là nguy cơ trôi về sau và sửa khi có người đổi luật gỡ số dòng.
  file: `plugins/acceptance-gate/scripts/so-gioi-han.cjs`
  severity: low
  Đề xuất: known-limits

- **Thresholds file declared but missing is reported as «chưa khai ngưỡng»**
  Người dùng thấy gì: Khi kho khai tệp ngưỡng nhưng gõ sai đường hoặc tệp mất, thẻ vẫn báo là chưa khai ngưỡng nên người đọc không biết phải sửa đường dẫn.
  Căn cứ: Chỉ làm thông báo gây hiểu nhầm chứ không mất dữ liệu hay sai phán quyết, và chủ kho tự sửa được khi dò lại cấu hình.
  file: `plugins/acceptance-gate/scripts/so-gioi-han.cjs`
  severity: low
  Đề xuất: known-limits

- **Assertion âm-tính-một-mình: SG-06 mang-sang chỉ kiểm «không thêm hàng», không kiểm lệnh ghi đã chạy, không có đối chứng dương**
  Người dùng thấy gì: Một phép kiểm tự động cho vế mục mang sang lượt sau có thể vẫn xanh dù bộ ghi sổ bị hỏng, nên một lỗi ở đó có thể lọt mà không ai thấy.
  Căn cứ: Không ảnh hưởng trực tiếp người dùng cuối, chỉ làm lưới kiểm lỏng ở một ca, và vá sau rẻ bằng cách thêm đối chứng.
  file: `tests/scripts/so-gioi-han.test.mjs`
  severity: medium
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
