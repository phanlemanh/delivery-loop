# Review findings: duong-nen-mot-lan-cho-mot-commit (round 1)

## Trong hợp đồng

- **Hình dạng 6 (đo cây đang kiểm thay vì bản gốc): ca AC-5 so «bản v3.4.0» nhưng bản ấy đọc khuôn tệp của cây đang kiểm** — `tests/scripts/duong-nen-doc-lai.test.mjs:163` · medium · AC: AC-5
  AC-5 dựng bản đối chứng bằng `chayNen(kho, { cache: CACHE, slug: 'a', script: cu })` và không truyền `agRoot`. Khi thiếu `agRoot`, `chayNen` của duong-nen-fixture.mjs (dòng 148) lấy mặc định `path.join(KIT, 'plugins/acceptance-gate')`, tức plugin của cây ĐANG KIỂM. Script v3.4.0 lấy khuôn tệp nền từ đúng chỗ đó: `templateText = readFileSync(path.join(agRoot, TEMPLATE_REL))`, khối DUONG-NEN-TEMPLATE và DUONG-NEN-DONG-DO. Như vậy bản «trước vòng» và bản mới cùng ghi tệp theo duong-nen-template.md MỚI, mà tệp này nằm trong vùng vật và bị chính diff này sửa. Phép so «tệp nền bằng từng byte bản v3.4.0» (`boAt(r.tep) !== boAt(rc.tep)`) vì thế không thể đỏ khi khuôn đổi: thêm, bớt hay đổi một dòng trong khối khuôn sẽ lên cả hai phía như nhau, và lời hứa «khoá vắng là hành vi cũ từng byte» không được đo ở phần khuôn. Cùng tệp ca, AC-7 làm đúng: nó truyền `agRoot: path.join(cu, 'plugins/acceptance-gate')`, và `goc340()` đã rút sẵn `plugins/acceptance-gate` của v3.4.0. AC-5 chỉ thiếu tham số này.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **Khối nền chen vào giữa chú thích và dòng dựng khối «Ý định»: nền giờ đứng TRƯỚC ý định trên thẻ Cổng Bằng chứng**
  Người dùng thấy gì: Trên thẻ ký cuối, khối nền hạ tầng có thể hiện trước phần ý định ban đầu, nên người ký thấy thứ tự khác dự kiến. Thông tin vẫn đủ, chỉ lệch thứ tự đọc.
  Căn cứ: Chỉ đổi thứ tự hiển thị, không mất hay sai dữ liệu, người ký vẫn đọc được đủ và sửa sau rẻ.
  file: `plugins/acceptance-gate/scripts/gate-card.js`
  severity: medium
  Đề xuất: known-limits

- **NEN_G2 gõ tay danh sách trạng thái `verified|machine-cleared` thay vì rút từ một nguồn DA_THONG_CONG_2 / DA_KY_RE**
  Người dùng thấy gì: Thẻ của hồ sơ máy đã tự thông cổng có thể hiện thêm khối nền hạ tầng mà trước đây không có. Người dùng thấy thêm một khối thông tin, không mất dữ liệu.
  Căn cứ: Hậu quả nhẹ, chỉ thêm một khối thông tin trên thẻ, nhưng lệch quy ước giữ nguyên thẻ đã ký nên cần ghi lại để sửa sau.
  file: `plugins/acceptance-gate/scripts/gate-card.js`
  severity: medium
  Đề xuất: known-limits

- **Mục đọc lại dùng chung mọi worktree được tin mà không kiểm: `slug` và `at` đi thẳng vào frontmatter của duong-nen.md**
  Người dùng thấy gì: Nếu tệp kết quả dùng chung bị ghi sai hoặc cố ý chèn nội dung lạ, tệp nền của hồ sơ khác có thể bị hỏng. Điều này chỉ xảy ra khi ai đó ghi tay vào thư mục dùng chung của kho.
  Căn cứ: Khả năng xảy ra thấp vì chỉ người trong kho mới ghi được, hậu quả là một tệp nền sai và xoá đi chạy lại là xong.
  file: `plugins/feature-loop/scripts/duong-nen.mjs`
  severity: low
  Đề xuất: known-limits

- **Tệp «đang đo» không có đường phát hiện nền đã chết: tiến trình chết giữa chừng để lại `nen: dang-do` vĩnh viễn, và thẻ bảo «không có gì phải làm»**
  Người dùng thấy gì: Nếu lần đo nền bị ngắt giữa chừng, thẻ cứ báo «đang đo» mãi và bảo không cần làm gì, nên người ký không biết số liệu nền sẽ không bao giờ về. Trước đây ca này hiện cờ cảnh báo thiếu số liệu.
  Căn cứ: Người dùng bị báo sai trạng thái và có thể ký khi chưa có số liệu nền, nhưng tự chạy lại nền là gỡ được; sửa cần thêm cách phát hiện nền đã chết.
  file: `plugins/acceptance-gate/commands/acceptance-card.md`
  severity: medium
  Đề xuất: new-contract

- **Khoá cấu hình MỚI đặt tên tiếng Việt trong khối `feature_loop` vừa đổi sang tiếng Anh, sinh nợ đổi tên ngay từ lúc tạo**
  Người dùng thấy gì: Tên tuỳ chọn mới viết bằng tiếng Việt trong khi các tuỳ chọn cùng nhóm là tiếng Anh, nên kho bật nó sẽ phải đổi tên cấu hình về sau.
  Căn cứ: Chỉ là lệch quy ước đặt tên, không ảnh hưởng chức năng, chủ kho đã duyệt và việc đổi tên đã có đường chuyển sẵn.
  file: `plugins/acceptance-gate/scripts/so-khoa.cjs`
  severity: low
  Đề xuất: wont-fix

- **Một lần nền chết giữa chừng để lại tệp `nen: dang-do` vĩnh viễn; thẻ đọc nó thành «đang chạy, không cần làm gì»**
  Người dùng thấy gì: Nếu tiến trình đo nền bị tắt hoặc gặp lỗi, thẻ cứ báo «đang đo» mãi và dòng đỏ của nền không bao giờ lên thẻ. Người ký có thể ký mà không biết nền đã hỏng.
  Căn cứ: Che mất lỗi nền khỏi người ký nên đáng sửa, nhưng chạy lại nền là gỡ được và cần một tính năng riêng để phát hiện nền đã chết.
  file: `plugins/feature-loop/scripts/duong-nen.mjs`
  severity: medium
  Đề xuất: new-contract

- **Lỗi `git status` bị nuốt thành «cây sạch», nên đọc/ghi mục đọc lại trên cây chưa kiểm**
  Người dùng thấy gì: Khi kho gặp lỗi khi kiểm trạng thái, hệ thống có thể coi cây là sạch và dùng lại kết quả test cũ hoặc ghi kết quả từ cây đang sửa dở cho các bản làm việc khác. Ca này hiếm.
  Căn cứ: Hiếm gặp, kết quả sai chỉ là một mục dùng chung và dùng cờ chạy lại là gỡ được, nhưng nên ghi để người dùng biết.
  file: `plugins/feature-loop/scripts/duong-nen.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 3 (assert chuỗi có mặt thay vì giá trị): AC-1 coi «chân lưới vẫn chạy» là stderr có dòng bắt đầu bằng `luoi:`**
  Người dùng thấy gì: Kiểm tra chân lưới chạy lại chỉ nhìn dòng thông báo, nên có thể không phát hiện nếu bước này bị bỏ qua mà vẫn in thông báo. Người dùng có thể tin sai rằng lưới đã chạy.
  Căn cứ: Rủi ro thấp vì chỉ làm bài kiểm tra lỏng hơn mong muốn, không làm sai kết quả với người dùng, và siết lại sau rẻ.
  file: `tests/scripts/duong-nen-doc-lai.test.mjs`
  severity: low
  Đề xuất: known-limits

⚠ Cụm ngoài vùng phủ: 2/9 lỗi rơi vào file không bộ đo nào phủ (plugins/acceptance-gate/commands/acceptance-card.md, plugins/acceptance-gate/scripts/so-khoa.cjs) — dừng và quyết: mở rộng hợp đồng hay rút phạm vi.
