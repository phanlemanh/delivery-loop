## Trong hợp đồng

- **Hình dạng 1 (đo CHỈ DẪN thay vì ĐẦU RA): SK-10 doc-cu và SK-10 trong-dot grep mã nguồn thay vì chạy các bên đọc** — `tests/dieu-phoi/so-khoa-auto-merge.test.mjs:62` · high · AC: AC-10
  E10/AC-10 hứa rằng với tệp đời trước (do pha.mjs bản 07ef2561 ghi), các bên đọc tho, tin-giao, gop, chuyen-gop cho cùng quyền tự gộp như auto_merge cùng giá trị, chan-doan in đúng một cờ vàng, và đầu ra trong-dot vẫn giữ khoá tu_merge. Nhưng trên tệp cũ, ca chỉ chạy đúng một bên đọc là p.docPha (dòng 53-55). Phần «mọi bên đọc» thì đo bằng chữ trong mã: dòng 65-69 grep `/docPha\(thuMuc\)\.auto_merge|dk\.auto_merge/` rồi deepEqual tên bốn tệp; dòng 70 assert.match một regex lên nguồn chan-doan.mjs; còn SK-10 trong-dot (dòng 84-85) chỉ assert.match `tu_merge: typeof dk\.auto_merge === 'boolean' ...` lên nguồn tho.mjs. Không ca nào chạy tho/tin-giao/gop/chuyen-gop/chan-doan trên thư mục đợt cũ rồi đọc đầu ra của chúng. Ví dụ một bên đọc lấy `dk` từ JSON thô thay vì từ docPha vẫn khớp `dk\.auto_merge`, ca vẫn xanh dù đợt cũ mất quyền tự gộp. Định dạng lại câu chữ (xuống dòng, đổi tên biến) thì ca đỏ dù hành vi không đổi. SK-10 hai-ten («mọi bên đọc ném lỗi») cũng chỉ gọi docPha và dựa vào phép grep này.
- **Hình dạng 4 (âm/rỗng-một-mình, không đối chứng): vế cũ = mới của SK-04 pre-merge-that không thể đỏ** — `tests/scripts/so-khoa.test.mjs:317` · medium · AC: AC-4
  Dòng 317-320 so mã thoát và các dòng VIOLATION/NOTE của pre-merge-check.sh giữa config viết `gop_theo_loi_ky/ngoai_n_tu_dinh_tuyen` và config viết `merge_on_signoff/route_out_of_contract`. Nhưng pre-merge-check.sh không đọc hai khoá này (đọc qua CFG_DOC chỉ có review_skill, dòng 425). Kho thử của khoThu cũng không có hồ sơ nào và không có diff (`--base main` trên chính main). Tôi đã chạy kiểm: bản chép scripts/lib đã XOÁ so-khoa.cjs (tức không chuẩn hoá tên cũ chút nào) vẫn cho cả hai config `rc 0` và cùng hai dòng «pre-merge-check: rules ran=4 … / clean». Vậy phép bằng nhau xanh như nhau dù bộ chuẩn hoá có chạy hay không, và không có đối chứng nào cho thấy đầu ra pre-merge phụ thuộc vào cách viết khoá. Lời hứa AC-4 «pre-merge thật trên kho tên cũ cho cùng kết luận như tên mới» vì thế không được đo. Chỉ nửa `khac` (dòng 321-323, ghim VIOLATION) là có răng.

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **`gop --ngoai-hang` lets the supervisor merge without the delegation file and without a `dung-quyen` record, which ADR 0030 requires, and no ADR replaces that rule**
  Người dùng thấy gì: Khi bật tự gộp cho cả đợt, bên giám sát có thể gộp mà không cần tệp ủy quyền và không để lại dòng ghi quyền đã dùng. Chủ kho sẽ không thấy lượt dùng quyền này trong báo cáo cuối đợt.
  Căn cứ: Quyền gộp được dùng mà không để lại dấu vết cho chủ kho, nhưng chỉ xảy ra khi đợt đã bật tự gộp và vẫn còn CI chặn phía sau; sửa là việc của hợp đồng điều phối riêng.
  file: `plugins/dispatch/scripts/gop.mjs`
  severity: medium
  Đề xuất: new-contract

- **Pre-merge `review_skill` rule calls `node -e` without checking for node; with node missing it blocks with the wrong advice**
  Người dùng thấy gì: Trên máy chưa cài node, cổng vẫn chặn đúng nhưng lời nhắc bảo người dùng sinh lại tệp tham số, trong khi việc cần làm là cài node. Người dùng mất thời gian làm theo chỉ dẫn sai.
  Căn cứ: Cổng vẫn chặn đúng nên không có hồ sơ nào lọt, chỉ gây mất công loay hoay; ca máy không có node hiếm và tự lộ ra ngay ở các bước khác.
  file: `plugins/acceptance-gate/scripts/pre-merge-check.sh`
  severity: medium
  Đề xuất: known-limits

- **Generated init template suggests `models: { judge: opus, finder: session }` (flow form), which s4-args does not read**
  Người dùng thấy gì: Kho mới bỏ chú thích dòng chọn mô hình trong khuôn khởi tạo sẽ bị bỏ qua cài đặt mà không có cảnh báo, các vai chạy mô hình mặc định. Lệnh kiểm lại báo là đã khai nên người dùng tin nhầm.
  Căn cứ: Cài đặt bị bỏ qua lặng lẽ và công cụ kiểm còn báo ngược, người dùng chỉ phát hiện sau khi đã tốn token; sửa rẻ nhưng cần một phép thử hai đầu mới.
  file: `plugins/acceptance-gate/scripts/so-khoa.cjs`
  severity: medium
  Đề xuất: new-contract

- **Khuôn init mới in `models` dạng flow-map `{ judge: opus, finder: session }`, nhưng s4-args chỉ đọc dạng khối, nên kho bỏ chú thích dòng này thì model override bị bỏ qua mà không báo gì**
  Người dùng thấy gì: Kho mới làm theo khuôn khởi tạo để chọn mô hình sẽ không có hiệu lực mà không được báo. Lệnh kiểm lại báo đã khai nên người dùng tin là đang chạy mô hình mình chọn.
  Căn cứ: Cấu hình mất tác dụng trong im lặng và lệnh kiểm nói ngược, chi phí chạy sai mô hình chỉ lộ sau khi tốn token; sửa rẻ nhưng nằm ngoài các tiêu chí hiện có.
  file: `plugins/acceptance-gate/commands/acceptance-init.md`
  severity: medium
  Đề xuất: new-contract

- **pha.mjs mới chỉ ghi `auto_merge` và bỏ `tu_merge`, trong khi bản lõi chép vào thư mục của đợt cũ vẫn chỉ đọc `tu_merge`, nên đợt đang chạy mất quyền tự gộp**
  Người dùng thấy gì: Đợt mở trước khi nâng gói, nếu chủ kho đổi pha bằng gói mới, sẽ mất quyền tự gộp và mọi lần gộp dở quay về chờ người bấm. Việc này làm thêm lượt gọi người ngoài thiết kế.
  Căn cứ: Chỉ ảnh hưởng đợt đang mở đúng lúc nâng gói, không mất dữ liệu và chủ kho gộp tay hoặc mở lại đợt được; luật kit chấp nhận hồ sơ cũ lệch giữa hai bản phát hành.
  file: `plugins/dispatch/scripts/pha.mjs`
  severity: medium
  Đề xuất: known-limits

- **evidence-core (cùng gop.mjs, pre-merge-check.sh) bắt mọi lỗi khi nạp so-khoa.cjs và lặng lẽ thôi đọc tên cũ, không chỉ khi thiếu tệp**
  Người dùng thấy gì: Nếu tệp sổ khoá có mặt mà hỏng, kho dùng tên cũ sẽ bị đọc như chưa khai khoá mà không có thông báo, nên tính năng tắt lặng lẽ. Người dùng khó biết vì sao cổng đổi hành vi.
  Căn cứ: Chỉ xảy ra khi tệp sổ bị hỏng, tình huống hiếm và bị bắt ở kiểm thử của kit trước khi phát hành; hậu quả là tính năng tắt chứ không mất dữ liệu.
  file: `plugins/acceptance-gate/lib/evidence-core.cjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 2 (keo viết tay đúng khuôn bên đọc): docBash không đi lối dự phòng của pre-merge thật, nên thông điệp ghim của SK-04-do không phân biệt được**
  Người dùng thấy gì: Một phép thử của kit có thể báo đỏ cả khi hỏng do khâu dựng tệp tạm chứ không do bỏ chuẩn hoá. Người dùng cuối không bị ảnh hưởng, chỉ giảm độ tin của phép thử.
  Căn cứ: Chỉ ảnh hưởng độ chính xác của phép thử nội bộ, không đụng tới kho nào hay dữ liệu nào; sửa sau không tốn kém.
  file: `tests/scripts/so-khoa.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 (âm-tính-một-mình): VD-9 kết luận «hook im» cho Notification/Stop mà không có đối chứng dương**
  Người dùng thấy gì: Phép thử xác nhận hai hook thông báo im lặng khi không có đợt có thể xanh cả khi hook chưa từng chạy. Người dùng có thể tin hook hoạt động đúng trong khi chưa được kiểm.
  Căn cứ: Chỉ làm yếu một phép thử nội bộ của đợt khác, không ảnh hưởng người dùng ngay; xử lý trong hợp đồng của đợt đó.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: new-contract

- **Hình dạng 1 (đo đoạn mã thay vì đầu ra): cột gate-card của SK-02 ma-tran eval một lát mã cắt bằng indexOf, không dựng thẻ**
  Người dùng thấy gì: Phép thử cho ô gộp trên thẻ cổng chỉ chạy một đoạn mã cắt ra nên nếu thẻ đổi cách dùng thì phép thử vẫn xanh. Người dùng có thể thấy thẻ sai mà phép thử không báo.
  Căn cứ: Rủi ro chỉ xuất hiện nếu mã thẻ đổi sau này, hiện hành vi vẫn đúng; sửa phép thử sau không tốn kém.
  file: `tests/scripts/so-khoa.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 3 (đếm thay quan hệ): «--json cùng tập khoá» chỉ so độ dài**
  Người dùng thấy gì: Đầu ra dạng máy đọc của lệnh kiểm có thể in sai một khoá mà phép thử vẫn xanh nếu số lượng khớp. Người dùng dùng đầu ra này có thể nhận danh sách khoá sai.
  Căn cứ: Khả năng sai thấp vì cả hai đầu ra rút từ cùng một sổ, và lệnh chỉ đọc nên không làm mất gì.
  file: `tests/scripts/so-khoa.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 (đối chứng dương có thể tự tắt): đối chứng soat-kho=dat của SK-08 args-tay rơi về console.log**
  Người dùng thấy gì: Nếu môi trường thử đổi, phép đối chứng có thể biến mất mà không ai hay, khiến phép thử chỉ còn một chiều. Hiện tại người dùng chưa chịu ảnh hưởng gì.
  Căn cứ: Hiện đối chứng vẫn chạy đúng và chỉ là nguy cơ về sau; sửa rẻ khi có dịp.
  file: `tests/scripts/so-khoa.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
