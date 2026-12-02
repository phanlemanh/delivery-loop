---
schema_version: 1
feature: Kết quả đường nền gắn với commit gốc và được dùng chung — vòng hay dãy thứ hai trên cùng commit đọc lại kết quả bộ test thay vì chạy lại (kho tự bật); tệp nền có từ lúc bắt đầu với trạng thái «đang đo», thẻ Cổng Phạm vi không chờ nền, và dòng đỏ của nền xong muộn lên thẻ Cổng Bằng chứng
slug: duong-nen-mot-lan-cho-mot-commit
owner: phanlemanh@gmail.com
risk_tier: T2
surfaces: [cli, docs]
status: signed-off
design_doc: docs/superpowers/specs/2026-12-02-duong-nen-mot-lan-cho-mot-commit-design.md
approved_by: Phan Le Manh
approved_at: 2026-12-02T13:26:34Z
---

# Acceptance Contract: duong-nen-mot-lan-cho-mot-commit

## Context

Gốc: ô `_acceptance/duong-nen-mot-lan-cho-mot-commit/opportunity.md` (Cổng Đáng `build`, chủ kho 02/12, hàng `NV2`, mã
`B4a` và `B4b` của `docs/plans/pham-vi-moc-c-0212.md`). Neo: hồ sơ `_acceptance/anh-ui-check-tren-the-ky/` — tệp nền ghi
lúc 11:15Z trên commit gốc `cb0306df` mà dãy kia vừa đo; thẻ Cổng Phạm vi trình muộn hai giờ. Thiết kế và căn cứ từng lựa
chọn: design doc ở frontmatter.

Thuật ngữ:
- **kho thử**: kho git tạm do `dungKho()` của `tests/scripts/duong-nen-fixture.mjs` dựng trong lượt; bộ test của nó là hai
  lệnh ghi dấu `<tên>.start`/`<tên>.end` vào tệp dấu NGOÀI cây — số dòng dấu là số lệnh bộ test đã chạy.
- **khoá đọc lại**: dòng `duong_nen_doc_lai: true` dưới `feature_loop:` của `_acceptance/config.yaml`.
- **mục đọc lại**: tệp JSON script ghi dưới `<git common dir>/duong-nen/`, tên `<sha>-<băm danh sách lệnh bộ test>.json`.
- **tệp nền**: `_acceptance/<slug>/duong-nen.md`.

## Criteria

- AC-1: Given kho thử bật khoá đọc lại, cây sạch, và lần nền đầu cho hồ sơ `a` đã xong xanh, When chạy nền lần hai cho hồ
  sơ `a` trên cùng commit trong lúc cây có tệp của chính vòng chưa commit — tệp thiết kế
  `docs/superpowers/specs/<ngày>-a-design.md` và tệp trong `_acceptance/a/` — Then tệp dấu không thêm dòng nào, tệp nền ghi
  `suite: xanh` và `doc_lai: <at của lần đầu> · a`, mã thoát 0, và chân lưới vẫn chạy (stderr có dòng `luoi:`); lần nền đầu
  (đối chứng, cùng kho) đã thêm đúng bốn dòng dấu.
- AC-2: Given kho thử bật khoá đọc lại, lần nền của hồ sơ `a` đã xong xanh ở worktree chính, và một worktree thứ hai
  (`git worktree add`) đứng trên cùng commit, When chạy nền cho hồ sơ `b` ở worktree thứ hai, Then tệp dấu không thêm dòng
  nào và tệp nền của `b` ghi `doc_lai` trỏ lần của `a`.
- AC-3: Given kho thử bật khoá đọc lại có một mục đọc lại xanh do lần nền trước ghi, When (a) HEAD sang commit khác,
  (b1) cây có tệp mã `README.md` sửa chưa commit, (b2) `_acceptance/config.yaml` sửa chưa commit, (c1) danh sách lệnh bộ
  test ghi trong mục khác danh sách lần này, (c2) phiên bản Node ghi trong mục khác phiên bản đang chạy, hoặc (d) mục là
  JSON hỏng, Then bộ test chạy lại (tệp dấu thêm bốn dòng) và tệp nền ghi `doc_lai: khong`; ở (b1), (b2) mục không bị ghi
  lại; ở (c1), (c2), (d) stderr có một dòng nêu trường khác hoặc mục hỏng, và mã thoát 0.
- AC-4: Given kho thử bật khoá đọc lại, When lần nền kết thúc với bộ test đỏ, hoặc bộ test để cây bẩn, Then không mục đọc
  lại nào được ghi và lần nền kế trên cùng commit chạy lại bộ test; When có mục khớp mà gọi kèm `--chay-lai`, Then bộ test
  chạy lại, tệp nền ghi `doc_lai: khong`, và mục được ghi lại với `at` mới.
- AC-5: Given kho thử KHÔNG khai khoá đọc lại, When chạy nền hai lần trên cùng commit, Then cả hai lần chạy bộ test (tám dòng
  dấu), không thư mục `duong-nen` nào được tạo trong git common dir, và tệp nền cuối bằng từng byte tệp do bản `v3.4.0`
  của `duong-nen.mjs` ghi trên cùng kho thử, sau khi bỏ dòng `at:`.
- AC-6: Given kho thử có bộ test dừng ở giữa cho tới khi tệp mở khoá xuất hiện, When đường nền đang chạy, Then tệp nền đã có
  với `nen: dang-do` và bốn chân `dang-do`, và thẻ Cổng Phạm vi dựng được (mã 0) với khối «Nền hạ tầng» ghi
  «đang đo» kèm lúc bắt đầu và sha ngắn, không cờ «Chưa có số liệu nền hạ tầng»; When mở khoá và nền xong, Then cùng thẻ ghi
  `Nền: xanh`. Given cấu hình thiếu `feature_loop.suite_keys`, Then mã 2 và không tệp nền nào được ghi.
- AC-7: Given tệp nền của hồ sơ `b` do script ghi ở AC-1 (đọc lại từ `a`), When dựng thẻ Cổng Phạm vi của `b`, Then khối
  «Nền hạ tầng» có một dòng «bộ kiểm đọc lại từ lần <at của a> (a)» và `--extract` mang `nen.doc_lai` bằng đúng giá trị tệp
  ghi; Given tệp nền ghi `doc_lai: khong` (đối chứng), Then khối không có dòng ấy. Given tệp nền do bản `v3.4.0` của
  `duong-nen.mjs` ghi (không có khoá `doc_lai`), When dựng thẻ Cổng Phạm vi bằng `gate-card.js` mới, Then mã 0 và khối
  «Nền hạ tầng» bằng từng byte khối do `gate-card.js` bản `v3.4.0` dựng trên cùng hồ sơ.
- AC-8: Given một hồ sơ `status: verified` ở Cổng Bằng chứng (báo cáo PASS) có tệp nền do script ghi, When tệp nền mang
  `nen: do`, Then thẻ Cổng Bằng chứng có khối «Nền hạ tầng» in nguyên văn từng dòng đỏ của tệp; When tệp nền mang
  `nen: dang-do`, Then khối ghi «đang đo»; When tệp nền mang `nen: xanh` hoặc vắng (đối chứng), Then thẻ không có khối ấy;
  Given cùng tệp nền đỏ trên hồ sơ `status: signed-off` (đối chứng), Then thẻ không có khối ấy.
- AC-9: Given bước 0 của S1 trong `plugins/feature-loop/skills/feature-loop/SKILL.md` sau thay đổi, When phiên đọc nó, Then
  nó nói: thẻ Cổng Phạm vi trình ngay khi hồ sơ đủ, không chờ nền; tệp nền `dang-do` lên thẻ thành «đang đo»; nền xong đỏ
  sau khi thẻ đã trình thì dòng đỏ lên thẻ Cổng Bằng chứng, và vòng T3 trình kèm dòng đỏ hay «đang đo» của tệp nền ở Gate
  1.5; kho bật khoá đọc lại thì lần nền cùng commit đọc lại kết quả và `--chay-lai` buộc chạy lại. (judgment)

## Coverage

Bỏ quét bằng skill `morphological-scan` — dòng sổ `descope` «bỏ coverage-scan — …». Phạm vi là hai mã đã đo ở bản phạm vi
(`B4a`, `B4b`). Trục liệt tay để người duyệt soi:

- Khoá đọc lại: bật (AC-1…AC-4) · tắt (AC-5).
- Cây lúc bắt đầu: sạch (AC-2) · chỉ bẩn ở tệp của chính vòng (AC-1) · bẩn ở tệp mã (AC-3b1) · bẩn ở cấu hình (AC-3b2).
- Mục đọc lại: khớp (AC-1) · khác commit (AC-3a) · khác lệnh (AC-3c1) · khác Node (AC-3c2) · hỏng (AC-3d) · bị bỏ qua
  (AC-4 `--chay-lai`).
- Kết quả bộ test: xanh → ghi (AC-1) · đỏ → không ghi (AC-4) · cây bẩn sau → không ghi (AC-4).
- Worktree: cùng (AC-1) · khác của cùng bản clone (AC-2).
- Thẻ × tệp nền: Cổng Phạm vi × đang đo / xanh / đọc lại / tệp đời `v3.4.0` (AC-6, AC-7) · Cổng Bằng chứng × đỏ / đang đo /
  xanh / vắng / hồ sơ đã ký (AC-8).
- Chỉ dẫn cho phiên: bước 0 của S1, Gate 1.5 của T3 (AC-9).

## Đường đo

- Lần nền thứ hai cùng commit không chạy bộ test: ca AC-1 và AC-2 trên kho thử do mã sinh · AC-1, AC-2.
- Ngoài đời, đợt kế ở kho kit: số tệp nền của đợt mang `doc_lai` khác `khong` trên tổng số tệp nền của đợt, đọc từ các hồ sơ
  của đợt — dòng `doc_lai` do AC-1 bảo đảm; dòng bật khoá trong `_acceptance/config.yaml` của kho kit (D2-1 đã duyệt).
- Thẻ trình khi nền còn chạy: ca AC-6 · AC-6; ngoài đời: khoảng từ lúc hồ sơ đủ tới lúc thẻ trình, đọc từ sổ sự kiện của
  đợt kế — đo sau giao, không AC nào bảo đảm.

## Out of scope

- Gói điều phối không đổi: khoá `duong-nen` vẫn xếp hàng hai dãy; dãy thứ hai chờ phần còn lại của lần nền đang chạy rồi đọc
  lại trong vài giây. Bỏ qua khoá khi đã có mục đọc lại là việc khác.
- Không ghi trạng thái «chờ lượt» khi dãy còn chờ khoá `duong-nen` — thẻ đi đường «chưa có số liệu nền» như cũ.
- Không đọc lại chân lưới, công cụ, bộ máy — ba chân chạy lại mỗi lần.
- Không hạn tuổi cho mục đọc lại (câu Hỏi-3 ở Cổng Phạm vi).
- Không dọn mục đọc lại cũ trong git common dir.

## Notes

- Kho kit hưởng B4a bằng đúng một dòng `duong_nen_doc_lai: true` thêm dưới `feature_loop:` của `_acceptance/config.yaml`
  (tệp ngoài vùng của dãy D2; giám sát duyệt yêu cầu `cham-tep` D2-1 lúc 13:11Z — chỉ thêm dòng, không sửa dòng có sẵn).
  Dòng ấy chỉ có hiệu lực khi chủ kho duyệt khoá mới ở Cổng Phạm vi (Hỏi-1); không duyệt thì không thêm.
- Vòng này là một trong ba vòng sửa kit giữa Mốc B và Mốc C — ngoại lệ của luật chiều rộng (b) cần lời xác nhận của chủ kho ở
  Cổng Phạm vi (luật đợt mục 6).
- Giới hạn đã khai: mục đọc lại không mang phiên bản công cụ ngoài Node mà bộ test gọi; công cụ nâng bản giữa hai dãy trên
  cùng commit thì dãy hai đọc lại kết quả xanh cũ. Ngưỡng mở lại: ≥1 lượt chấm đỏ vì hạ tầng trên một commit mà tệp nền
  của chính vòng ghi `doc_lai` khác `khong`.
- Giới hạn đã khai: Gate 1.5 của vòng T3 là bản tóm kế hoạch trong hội thoại, không có thẻ máy dựng — dòng đỏ của nền ở
  đó dựa vào chỉ dẫn của SKILL. Ngưỡng mở lại: ≥1 vòng T3 duyệt kế hoạch khi tệp nền đỏ mà bản tóm không nêu.
- Ngoài-1 (máy định tuyến 2026-12-02, đề xuất S4 known-limits): Trên thẻ ký cuối, khối nền hạ tầng có thể hiện trước phần ý định ban đầu, nên người ký thấy thứ tự khác dự kiến. Thông tin vẫn đủ, chỉ lệch thứ tự đọc. — `plugins/acceptance-gate/scripts/gate-card.js`
- Ngoài-2 (máy định tuyến 2026-12-02, đề xuất S4 known-limits): Thẻ của hồ sơ máy đã tự thông cổng có thể hiện thêm khối nền hạ tầng mà trước đây không có. Người dùng thấy thêm một khối thông tin, không mất dữ liệu. — `plugins/acceptance-gate/scripts/gate-card.js`
- Ngoài-3 (máy định tuyến 2026-12-02, đề xuất S4 known-limits): Nếu tệp kết quả dùng chung bị ghi sai hoặc cố ý chèn nội dung lạ, tệp nền của hồ sơ khác có thể bị hỏng. Điều này chỉ xảy ra khi ai đó ghi tay vào thư mục dùng chung của kho. — `plugins/feature-loop/scripts/duong-nen.mjs`
- Ngoài-7 (máy định tuyến 2026-12-02, đề xuất S4 known-limits): Khi kho gặp lỗi khi kiểm trạng thái, hệ thống có thể coi cây là sạch và dùng lại kết quả test cũ hoặc ghi kết quả từ cây đang sửa dở cho các bản làm việc khác. Ca này hiếm. — `plugins/feature-loop/scripts/duong-nen.mjs`
- Ngoài-8 (máy định tuyến 2026-12-02, đề xuất S4 known-limits): Kiểm tra chân lưới chạy lại chỉ nhìn dòng thông báo, nên có thể không phát hiện nếu bước này bị bỏ qua mà vẫn in thông báo. Người dùng có thể tin sai rằng lưới đã chạy. — `tests/scripts/duong-nen-doc-lai.test.mjs`
