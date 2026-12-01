## Trong hợp đồng

## Ngoài hợp đồng — người quyết ở Gate 2

Các lỗi dưới đây nằm ngoài phạm vi đã duyệt ở Cổng Phạm vi và CHƯA qua bác bỏ đối kháng — người quyết, máy không sửa và không chấm thứ máy không được sửa.

- **gop --ngoai-hang cho giám sát gộp vào nhánh chính mà không đọc bản uỷ quyền, không ghi sự kiện dung-quyen trước khi gộp, và bỏ bớt phép kiểm của xetGop (trái ADR 0030)**
  Người dùng thấy gì: Giám sát có thể gộp một PR vào nhánh chính ngay cả khi kho chưa uỷ quyền việc gộp cho họ, và lần gộp đó không được ghi vào báo cáo đợt. Gộp vào nhánh chính khó đảo lại.
  Căn cứ: Việc gộp vào nhánh chính là việc khó đảo và vượt quyền đã uỷ có thể xảy ra âm thầm, nên cần một việc riêng để người quyết có nối lối này vào cơ chế uỷ quyền hay không.
  file: `plugins/dispatch/scripts/gop.mjs`
  severity: high
  Đề xuất: new-contract

- **chepODaQuyet dùng bộ đọc quyết định thứ hai, đòi `stage: decided`, trong khi luồng /dispatch:open chỉ ghi `decision: build` lên ô `stage: discovery`: ở luồng thật ô không được chép (AC-6 không chạy)**
  Người dùng thấy gì: Khi mở đợt theo luồng thật, ô đã được chủ kho quyết xây có thể không được chép sang thư mục làm việc của dãy, nên dãy vẫn không thấy ô đó ở bước đầu.
  Căn cứ: Lỗi này làm lại đúng cơn đau mà bản sửa định chữa nên đáng sửa sớm, nhưng không mất dữ liệu và chủ kho chép tay ô sang được nên không chặn bản giao này.
  file: `plugins/dispatch/scripts/hang.mjs`
  severity: high
  Đề xuất: new-contract

- **Hàm băm fnv và khối tính dấu đường tắt `tin/nhanh/` được chép y hệt vào hai hook**
  Người dùng thấy gì: Hai chỗ trong hệ thống giữ cùng một đoạn tính toán nên sau này sửa một chỗ quên chỗ kia có thể làm tin đến lệch. Hiện người dùng chưa gặp gì.
  Căn cứ: Hiện không có hậu quả nào người dùng thấy được và sửa sau vẫn rẻ, nên chấp nhận và ghi vết.
  file: `plugins/dispatch/scripts/hook-nhip.mjs`
  severity: low
  Đề xuất: wont-fix

- **Hồ sơ `draft` bị coi là «đứng ở Cổng Phạm vi», nên dãy T1 hoặc dãy có phiên chết giữa S1–S2 bị kẹt ở `cho-nguoi` mãi**
  Người dùng thấy gì: Một dãy việc nhỏ hoặc dãy mà phiên làm việc tắt giữa chừng có thể bị báo là đang chờ người, nên giám sát không mở lại phiên cho nó và dãy đứng yên.
  Căn cứ: Dãy bị kẹt không mất dữ liệu và người gỡ được bằng tay, nhưng nếu không ai để ý thì việc đứng im lâu, nên khai thành giới hạn đã biết kèm ngưỡng đếm.
  file: `plugins/dispatch/scripts/tiep-tuc.mjs`
  severity: medium
  Đề xuất: known-limits

- **`sau` sinh từ `dung_tren` ghi bằng mã trần, nhưng bộ đọc tra mã trên MỌI tệp lộ trình nên có thể nối nhầm hàng**
  Người dùng thấy gì: Nếu hai lộ trình trong cùng một đợt có hàng trùng mã, thứ tự chờ nhau có thể nối nhầm sang hàng của lộ trình kia, làm một hàng chờ sai hoặc chạy sớm.
  Căn cứ: Chỉ xảy ra khi mã trùng giữa các lộ trình, hiếm và người nhìn thấy được trên lịch, nên ghi giới hạn và sửa khi gặp thật.
  file: `plugins/dispatch/scripts/goi-dot.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 5 (tuyên ma trận viết trước nhưng chỉ có điểm-case): VD-3 không quét hết lớp trạng thái hợp đồng, bỏ chiều risk_tier**
  Người dùng thấy gì: Phép kiểm tự động chưa phủ hồ sơ việc nhỏ và vài trạng thái hồ sơ khác, nên một lỗi ở những trường hợp đó có thể lọt qua mà không bị phát hiện.
  Căn cứ: Đây là lỗ hổng trong lưới kiểm chứ không phải lỗi người dùng đang gặp, và bổ sung ca kiểm sau rẻ.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (sửa theo lớp, đo một điểm): VD-1 chỉ đo đường PostToolUse, bỏ sót các bản sửa cùng lớp ở hook-cho-nguoi và hook-tin**
  Người dùng thấy gì: Hai đường đưa tin khác chưa có phép kiểm riêng, nên nếu sau này ai đó hoàn lại bản sửa ở đó thì tin gửi giám sát có thể rơi nhầm phiên mà không bị báo.
  Căn cứ: Hành vi hiện tại đúng, chỉ thiếu lưới giữ về sau; thêm ca kiểm sau rẻ và không ảnh hưởng người dùng hôm nay.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 (ma trận điều kiện chặn thiếu phần tử): VD-7 không có hàng CI đỏ dù AC-7 hứa «chỉ khi CI xanh»**
  Người dùng thấy gì: Chưa có phép kiểm tự động cho trường hợp PR chưa qua kiểm tra mà giám sát vẫn gộp được, nên nếu cửa này bị hỏng thì không ai biết.
  Căn cứ: Hành vi hiện tại có thể đúng, nhưng gộp khi CI đỏ khó đảo nên nên ghi rõ lưới còn thiếu và bổ sung sớm.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 (fixture viết tay theo khuôn bên đọc): VD-8 tự tay ghi chu.json «đúng hình dạng bộ phát lịch để lại» thay vì để bộ phát lịch cấp thật**
  Người dùng thấy gì: Ca kiểm tự dựng trạng thái đã cấp khoá nên nếu bộ phát lịch đổi cách ghi thì ca vẫn xanh, che mất một lỗi thật.
  Căn cứ: Không ảnh hưởng người dùng hôm nay, chỉ làm lưới kiểm kém nhạy về sau, và sửa sau rẻ.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 4 (âm-tính-một-mình, không ghim thông điệp hoặc không có đối chứng dương): VD-8 `rut la`, VD-7 kq4/kq5, VD-9 Notification/Stop**
  Người dùng thấy gì: Một số ca kiểm chỉ kiểm lệnh bị từ chối mà không kiểm lý do, nên lệnh có thể hỏng vì lý do khác mà vẫn cho kết quả xanh.
  Căn cứ: Không gây hại cho người dùng, chỉ làm lưới kiểm bớt đáng tin, và gia cố sau rẻ.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: low
  Đề xuất: known-limits

- **gop --ngoai-hang dùng quyền gộp của giám sát mà không đọc bản uỷ quyền, không ghi dung-quyen trước khi gộp, và nới phép kiểm của xetGop (trái ADR 0030) (r4)**
  Người dùng thấy gì: Ở kho chưa uỷ quyền gộp, giám sát vẫn có thể gộp PR vào nhánh chính bằng lệnh mới, và lần gộp đó không để lại dấu dùng quyền nên báo cáo đợt không đếm được.
  Căn cứ: Gộp vào nhánh chính là việc khó đảo và mất dấu kiểm toán, nên cần một hợp đồng riêng quyết cho lối này có phải qua uỷ quyền hay không.
  file: `plugins/dispatch/scripts/gop.mjs`
  severity: high
  Đề xuất: new-contract

- **chepODaQuyet dựng bộ đọc quyết định của ô thứ hai, lệch bộ đọc một-nguồn trangThaiQuyet/truongFm của chính gói (r4)**
  Người dùng thấy gì: Với ô ghi quyết định theo cách hơi khác thường (có nháy, viết hoa, thiếu trạng thái), thợ có thể không thấy ô ở worktree dù lịch đã giao hàng đó.
  Căn cứ: Chỉ ảnh hưởng ô viết lệch khuôn, người dùng tự khắc phục được bằng cách ghi đúng khuôn, và thợ chỉ thiếu ô chứ không mất dữ liệu.
  file: `plugins/dispatch/scripts/hang.mjs`
  severity: medium
  Đề xuất: known-limits

- **Nhánh cho-nguoi theo trạng thái `draft` bỏ qua luật T1 của gói: hồ sơ T1 giữ draft mãi nên dãy kẹt ở «chờ người» (r4)**
  Người dùng thấy gì: Một dãy việc rủi ro thấp đang làm dở mà phiên đã tắt sẽ bị báo là đang chờ người mãi, không được mời mở phiên mới.
  Căn cứ: Chỉ làm dãy T1 dừng chờ chứ không mất dữ liệu, giám sát gỡ tay được, và ca này hiếm so với dãy T2.
  file: `plugins/dispatch/scripts/tiep-tuc.mjs`
  severity: medium
  Đề xuất: known-limits

- **Lệnh `rut` và `gop --ngoai-hang` không có trong LUAT.md mẫu hay README: thợ và giám sát đọc luật đợt sẽ không biết lệnh tồn tại (r4)**
  Người dùng thấy gì: Thợ và giám sát đọc luật của đợt sẽ không biết hai lệnh mới có tồn tại, nên có thể vẫn lách tay như trước.
  Căn cứ: Chỉ là thiếu hướng dẫn, không mất dữ liệu, và bổ sung một dòng tài liệu sau này rất rẻ.
  file: `plugins/dispatch/scripts/mau/LUAT.md`
  severity: medium
  Đề xuất: known-limits

- **Hàm băm fnv và khối khoá dấu `tin/nhanh/` được chép y hệt vào hai hook (r4)**
  Người dùng thấy gì: Hôm nay người dùng không thấy gì; về sau nếu một bản đổi mà bản kia không đổi thì đường tắt tin có thể lệch.
  Căn cứ: Hai bản đang khớp và không gây hại cho người dùng, còn gộp lại là việc dọn mã chi phí nhỏ, có thể làm khi chạm vào đó.
  file: `plugins/dispatch/scripts/hook-nhip.mjs`
  severity: low
  Đề xuất: wont-fix

- **Hồ sơ ở draft/verified làm ghi-danh từ chối chip mới dù phiên cũ đã chết, nên đường gỡ mà ly_do chỉ ra bị chặn (r4)**
  Người dùng thấy gì: Khi phiên chết lúc hồ sơ đang ở cổng chờ người, phiên mới mở theo lời nhắc sẽ bị từ chối ghi danh, nên giám sát phải gỡ tay worktree cũ mới nối lại được.
  Căn cứ: Làm dãy bị kẹt và lời nhắc dẫn vào ngõ cụt, nhưng không mất dữ liệu và gỡ tay được; sửa cần quyết định thiết kế riêng nên nên dựng hợp đồng khác.
  file: `plugins/dispatch/scripts/tiep-tuc.mjs`
  severity: high
  Đề xuất: new-contract

- **rut báo «đã rút» trong khi bộ phát lịch vẫn có thể cấp khoá cho đơn đã chụp, khe hở chưa được đóng (r4)**
  Người dùng thấy gì: Hiếm khi, dãy rút đơn đúng lúc hệ thống đang cấp khoá thì vẫn bị cấp và khoá treo cho đến hết hạn thuê.
  Căn cứ: Chỉ xảy ra trong một khe thời gian rất hẹp, khoá tự hết hạn nên tự lành, và đóng khe này đòi sửa phức tạp.
  file: `plugins/dispatch/scripts/ghi.mjs`
  severity: medium
  Đề xuất: known-limits

- **dung_tren ghi `sau` bằng mã trần, mất tệp lộ trình, nên trỏ nhầm hàng khi hai tệp lộ trình cùng mã (r4)**
  Người dùng thấy gì: Khi hai lộ trình có hàng cùng mã, một dãy có thể chờ nhầm hàng, bị giữ sai hoặc giao quá sớm.
  Căn cứ: Chỉ xảy ra khi gói đợt có mã trùng giữa các tệp, hiếm, và người lập gói đổi mã để tránh được.
  file: `plugins/dispatch/scripts/goi-dot.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 2 — fixture viết tay đúng khuôn bên đọc: ô đã quyết của VD-6 tự ghi sẵn `stage: decided`, không sinh từ bộ ghi thật (r4)**
  Người dùng thấy gì: Phép kiểm cho việc chép ô đã quyết chưa chứng minh nó chạy đúng với ô do chính lệnh mở ô tạo ra, nên có thể bỏ sót ô thật.
  Căn cứ: Là điểm yếu của bộ kiểm chứ không phải lỗi người dùng thấy ngay, và dựng thêm ca khứ hồi có thể làm sau.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 — ma trận VD-3 chỉ quét trục trạng thái, ghim cứng risk_tier T2 trong khi hồ sơ T1 giữ `draft` suốt vòng (r4)**
  Người dùng thấy gì: Phép kiểm chưa phủ dãy rủi ro thấp, nên lỗi dãy T1 bị báo chờ người sẽ không bị bắt tự động.
  Căn cứ: Chỉ là khoảng trống của bộ kiểm, gắn với giới hạn T1 đã nêu, và thêm một hàng ca khi sửa rất rẻ.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 5 — VD-1 chỉ đo một lối đưa tin (PostToolUse) trong khi diff đổi cùng phép chặn ở hai lối hook khác (r4)**
  Người dùng thấy gì: Hai đường đưa tin khác chưa có phép kiểm, nên nếu chúng gửi nhầm tin cho phiên không phải giám sát thì sẽ không bị phát hiện tự động.
  Căn cứ: Khoảng trống của bộ kiểm ở phần ngoài AC; nếu hỏng thì tin rơi nhầm phiên, tự phục hồi được, nên ghi lại là đủ.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 — nhánh chặn chỉ ghim mã thoát, không ghim thông điệp (VD-8 `rut la`, VD-7 kq2/kq5) (r4)**
  Người dùng thấy gì: Một lệnh bị chặn vì lý do khác với lý do dự kiến vẫn khiến phép kiểm xanh, nên bộ kiểm kém nhạy hơn mức có thể.
  Căn cứ: Mức độ thấp, chỉ làm bộ kiểm kém nhạy chứ không ảnh hưởng người dùng, và hành vi chặn đã đúng.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: low
  Đề xuất: wont-fix

- **gop --ngoai-hang dùng quyền gộp của giám sát mà không qua bản uỷ quyền và không ghi sự kiện dung-quyen trước khi gộp (trái ADR 0030) (r3)**
  Người dùng thấy gì: Ở kho mà chủ kho chưa cho phép giám sát tự gộp, giám sát vẫn gộp được PR bằng lệnh mới này. Các lần gộp đó cũng không hiện trong báo cáo đợt hay trên thẻ cổng, nên chủ kho khó biết chúng đã xảy ra.
  Căn cứ: Lệnh mới bỏ qua phép kiểm quyền mà chủ kho đã viết, và các lần gộp không để lại dấu để người rà lại; hậu quả nặng nhưng chỉ xảy ra khi giám sát chủ động dùng cờ này, và sửa sau không đắt.
  file: `plugins/dispatch/scripts/gop.mjs`
  severity: high
  Đề xuất: new-contract

- **Ca VD-7 và VD-8 kết luận nhánh chặn chỉ từ mã thoát, không ghim thông điệp (lớp «assertion âm-tính-một-mình») (r3)**
  Người dùng thấy gì: Bộ kiểm có thể báo xanh dù lệnh bị chặn vì lý do khác với lý do đã hứa. Người dùng cuối không thấy ảnh hưởng, chỉ là khó phát hiện sớm nếu lý do chặn bị lệch.
  Căn cứ: Chỉ làm bộ kiểm kém nhạy, không làm sản phẩm chạy sai, và có thể siết sau mà không mất dữ liệu.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hàm băm `fnv` và khối tính dấu đường tắt được chép y hệt vào hai hook (r3)**
  Người dùng thấy gì: Hai hook giữ hai bản chép giống nhau; nếu sau này sửa một nơi mà quên nơi kia, giám sát có thể bỏ lỡ tin. Hiện tại hai bản khớp nhau nên chưa ai thấy lỗi.
  Căn cứ: Hiện không gây sai hành vi, chỉ là rủi ro lệch về sau, và gom lại sau rất rẻ.
  file: `plugins/dispatch/scripts/hook-nhip.mjs`
  severity: low
  Đề xuất: known-limits

- **Nhánh `cho-nguoi` mới theo trạng thái hồ sơ chặn `ghi-danh` của chip thay thế: dãy có phiên đã chết ở cổng không ghi danh worktree mới được (r3)**
  Người dùng thấy gì: Khi phiên thợ chết ở một cổng và giám sát mở phiên mới cho dãy đó, lệnh ghi danh có thể bị từ chối với báo lỗi sai là «còn phiên». Dãy kẹt cho tới khi người tự gỡ worktree cũ.
  Căn cứ: Gây kẹt thật nhưng người gỡ được bằng tay và không mất dữ liệu; chỉ xảy ra ở tổ hợp hiếm, sửa cần một việc riêng.
  file: `plugins/dispatch/scripts/tiep-tuc.mjs`
  severity: medium
  Đề xuất: new-contract

- **`dung_tren` → `sau` ghi MÃ trần nên mất tệp lộ trình; mã trùng giữa hai tệp lộ trình làm hàng chờ nhầm hàng (r3)**
  Người dùng thấy gì: Nếu hai lộ trình trong cùng một đợt có hàng trùng mã, một hàng có thể chờ nhầm hàng của lộ trình kia, giao sớm hoặc chờ mãi. Chỉ gặp khi đợt dùng nhiều lộ trình có mã trùng.
  Căn cứ: Hiếm gặp, người nhìn ra được vì hàng chờ sai, và đổi mã trùng là cách tránh rẻ; không mất dữ liệu.
  file: `plugins/dispatch/scripts/goi-dot.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 — assertion âm-tính-một-mình: VD-9 «ba hook im» xanh cả khi script hook không tồn tại (r3)**
  Người dùng thấy gì: Bộ kiểm «kho không đợt thì hook im» vẫn xanh kể cả khi hook bị xoá mất, nên không chứng minh hook chạy thật. Người dùng không thấy lỗi ngay nhưng có thể mất cảnh báo nếu hook hỏng.
  Căn cứ: Rủi ro nằm ở khả năng bộ kiểm không phát hiện hook hỏng, sửa bằng thêm một ca đối chứng và không đụng dữ liệu người dùng.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: high
  Đề xuất: known-limits

- **Hình dạng 5 — tuyên lớp, chỉ đo một điểm: VD-1 «tin G chỉ tới phiên giám sát thật» chỉ đo đường PostToolUse, sửa ở hook-tin.mjs (Stop) không có ca nào đỏ (r3)**
  Người dùng thấy gì: Nếu ai đó làm hỏng đường đưa tin ở hook khác, tin gửi giám sát có thể rơi nhầm phiên mà bộ kiểm không báo. Hiện đường chính đã được đo.
  Căn cứ: Rủi ro là bộ kiểm thưa, không phải lỗi đang xảy ra, và thêm ca phủ các hook còn lại là việc rẻ.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 2 — fixture viết tay đúng khuôn bên đọc: ô Cổng Đáng của VD-6 không rút từ khuôn OPP-FRONTMATTER-TEMPLATE (r3)**
  Người dùng thấy gì: Bộ kiểm dùng ô viết tay nên có thể bỏ lọt trường hợp ô thật còn chữ «build» trong chú thích mà chưa quyết. Khi đó dãy có thể nhận nhầm một ô chưa được quyết.
  Căn cứ: Chỉ xảy ra nếu bộ đọc ô bị làm lỏng sau này, hậu quả là chép thừa một ô vào worktree và người xoá được dễ dàng.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Hình dạng 4 — chặn mà không ghim thông điệp: VD-7 kq2/kq4/kq5 và VD-8 r4 chỉ ghim mã thoát 1 (r3)**
  Người dùng thấy gì: Bộ kiểm có thể xanh dù lệnh bị chặn vì lý do khác lý do đã hứa. Người dùng cuối không bị ảnh hưởng trực tiếp.
  Căn cứ: Chỉ làm bộ kiểm kém nhạy, không gây hỏng sản phẩm và siết lại rẻ.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 2 — fixture viết tay: VD-8 dựng tay khoa/s4/chu.json thay vì để bộ phát lịch cấp thật (r3)**
  Người dùng thấy gì: Nếu hình dạng khoá do bộ cấp ghi ra đổi đi, bộ kiểm vẫn xanh trong khi lệnh rút đơn có thể đọc sai. Hiện hai bên khớp nhau.
  Căn cứ: Hiện không có sai hành vi, rủi ro chỉ ở lệch về sau, và sửa chỉ là đổi cách dựng dữ liệu thử.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: low
  Đề xuất: known-limits

- **rut xét khoá theo phiên mà không theo loại: `rut ghim-lai` khi đang giữ s4 cho lượt s4 giờ bảo nhả lượt đang chạy (r2)**
  Người dùng thấy gì: Khi một dãy đang chạy lượt s4 mà người dùng rút đơn ghim-lai, hệ thống báo sai là có khoá cần nhả. Nếu làm theo lời khuyên thì lượt s4 đang chạy bị nhả mất.
  Căn cứ: Chỉ xảy ra ở tổ hợp hiếm và người dùng phải làm theo lời khuyên sai mới mất lượt; lượt mất xin lại được, không mất dữ liệu, và sửa sau vẫn rẻ.
  file: `plugins/dispatch/scripts/ghi.mjs`
  severity: medium
  Đề xuất: known-limits

- **Đọc lại khoá sau khi xoá chỉ thu hẹp khe tranh chấp chứ không đóng được, mà chú thích ghi như đã đóng (r2)**
  Người dùng thấy gì: Hiếm khi, lệnh rút báo đã rút thành công đúng lúc hệ thống cấp khoá cho đơn đó. Khoá bị giữ không ai dùng cho tới khi hết hạn thuê.
  Căn cứ: Cửa sổ xảy ra rất hẹp, hậu quả chỉ là khoá treo tạm rồi tự hết hạn, không mất dữ liệu; đóng hẳn đòi đổi cách cấp khoá nên đắt hơn hậu quả.
  file: `plugins/dispatch/scripts/ghi.mjs`
  severity: medium
  Đề xuất: known-limits

- **Nhánh mới «vừa được cấp trong lúc rút» không có ca nào chạy chiều đỏ (r2)**
  Người dùng thấy gì: Một nhánh bảo vệ phụ của lệnh rút chưa có phép thử riêng, nên nếu ai gỡ nhầm nó thì bộ kiểm vẫn xanh. Người dùng không thấy ngay, chỉ có rủi ro sau này.
  Căn cứ: Không ảnh hưởng người dùng hiện tại, chỉ làm giảm độ tin của bộ kiểm; thêm phép thử sau rẻ và không gấp.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: low
  Đề xuất: known-limits

- **rut: đọc lại khoá sau khi xoá đơn chỉ thu hẹp khe tranh chấp với bộ phát lịch, không đóng được nó — vẫn có thể báo «đã rút» trong khi khoá sắp được cấp và treo tới hết hạn thuê (r2)**
  Người dùng thấy gì: Hiếm khi, lệnh rút báo thành công trong khi hệ thống vẫn cấp khoá cho đơn vừa rút. Khoá treo cho tới khi hết hạn thuê.
  Căn cứ: Hậu quả chỉ là khoá treo tạm rồi tự hết, không mất dữ liệu, xác suất thấp; sửa đúng tầng đòi đổi bên cấp khoá nên đắt.
  file: `plugins/dispatch/scripts/ghi.mjs`
  severity: medium
  Đề xuất: known-limits

- **VD-8: ca loại lạ «rut la» chỉ kiểm mã thoát 1, không ghim thông điệp (assertion âm tính đứng một mình) (r2)**
  Người dùng thấy gì: Phép thử cho loại lượt lạ chỉ kiểm lệnh báo lỗi mà không kiểm đúng lý do, nên có thể xanh dù lệnh gãy vì chuyện khác. Người dùng không thấy ảnh hưởng trực tiếp.
  Căn cứ: Chỉ làm bộ kiểm kém nhạy ở một ca phụ; không gây mất mát cho người dùng và thêm kiểm thông điệp sau rất rẻ.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Hình dạng 2 (fixture VIẾT TAY đúng khuôn bên đọc): VD-8 tự ghi chu.json để giả «khoá đã cấp», không cho bộ phát lịch thật cấp (r2)**
  Người dùng thấy gì: Phép thử giả lập khoá đã cấp bằng tệp viết tay, nên nếu bộ cấp khoá thật đổi định dạng thì phép thử vẫn xanh còn lệnh rút thật có thể sai. Người dùng chỉ thấy khi định dạng đó đổi.
  Căn cứ: Rủi ro chỉ xuất hiện khi có thay đổi sau này ở bên cấp khoá; hiện chưa gây hại và dựng lại ca bằng nhịp thật là việc sửa vừa phải, làm sau được.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Lối `gop --ngoai-hang` cho giám sát quyền gộp mà bỏ qua bản uỷ quyền và không ghi sự kiện `dung-quyen` (trái ADR 0030) (r1)**
  Người dùng thấy gì: Giám sát có thể tự gộp một PR vào nhánh chính ở kho chưa hề uỷ quyền cho nó, và lần gộp đó không hiện trong số đếm lần máy tự dùng quyền hay ở khối chưa duyệt. Người ký có thể không biết máy đã gộp gì.
  Căn cứ: Gộp vào nhánh chính khó đảo và đi ngầm ngoài tầm nhìn của người, nên hậu quả nặng; nhưng chỉ xảy ra khi đợt đã bật cho tự gộp, và sửa là một việc riêng, rõ ràng.
  file: `plugins/dispatch/scripts/gop.mjs`
  severity: high
  Đề xuất: new-contract

- **Một số nhánh đỏ của VD-7 và VD-8 chỉ ghim mã thoát, không ghim thông điệp (r1)**
  Người dùng thấy gì: Một số ca kiểm tra từ chối có thể vẫn báo xanh dù lệnh bị chặn vì lý do khác với lý do mong đợi. Người dùng không thấy ngay, nhưng lưới kiểm kém tin hơn.
  Căn cứ: Không gây mất dữ liệu hay hành vi sai cho người dùng, chỉ làm lưới kiểm lỏng hơn; ghi lại làm giới hạn đã biết là đủ.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Khoá dấu đường tắt `tin/nhanh/` (FNV + hex cwd) chép tay ở hai hook cùng ghi một thư mục (r1)**
  Người dùng thấy gì: Nếu sau này một bên đổi cách đặt tên dấu mà bên kia không đổi theo, hai hook sẽ không còn nhận ra nhau và có thể báo trùng. Hiện chưa gây lỗi gì.
  Căn cứ: Chưa có hậu quả với người dùng, chỉ là rủi ro bảo trì về sau; sửa rẻ nhưng không gấp.
  file: `plugins/dispatch/scripts/hook-nhip.mjs`
  severity: low
  Đề xuất: known-limits

- **`rutDon` kiểm khoá rồi mới xoá đơn, không có khoá chung với bộ phát lịch (r1)**
  Người dùng thấy gì: Hiếm khi, một lệnh rút đơn đúng lúc hệ thống đang cấp khoá sẽ báo đã rút trong khi khoá vẫn bị giữ, chặn các dãy khác cho đến khi hết hạn.
  Căn cứ: Chỉ xảy ra khi trùng thời điểm, tự hết sau khi hết hạn thuê và không mất dữ liệu; người dùng chờ hoặc thử lại được.
  file: `plugins/dispatch/scripts/ghi.mjs`
  severity: low
  Đề xuất: known-limits

- **dung_tren → sau ghi mã trần, nhưng bộ lịch giải mã đó mà không xét tệp lộ trình — có thể trỏ nhầm hàng khi hai lộ trình trùng mã (r1)**
  Người dùng thấy gì: Khi một đợt gồm hai lộ trình có hàng trùng mã, một hàng có thể chờ nhầm hàng của lộ trình kia, bị giao sớm hoặc bị giữ vô cớ.
  Căn cứ: Chỉ xảy ra với tổ hợp hiếm là hai lộ trình trùng mã trong một đợt, người dùng thấy được qua lịch và chỉnh tay được.
  file: `plugins/dispatch/scripts/goi-dot.mjs`
  severity: low
  Đề xuất: known-limits

- **Fixture VIẾT TAY theo đúng khuôn bên đọc (hình dạng 2): ô đã quyết của VD-6 viết tay `stage: decided`, không đi qua bên ghi thật (r1)**
  Người dùng thấy gì: Ô cơ hội đã được chủ kho quyết xây theo đúng luồng mở đợt có thể không được chép sang thư mục làm việc của dãy, nên dãy không thấy ô đó dù thẻ coi nó là đã quyết.
  Căn cứ: Dãy thiếu ô sẽ làm việc thiếu căn cứ và người phải chép tay; lỗi dễ thấy và tự gỡ được, nhưng cần một việc riêng để nối luồng ghi với luồng đọc.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: high
  Đề xuất: new-contract

- **Assertion âm-tính-một-mình (hình dạng 4): các nhánh chặn kq4 và kq5 của VD-7 chỉ ghim mã thoát, không ghim thông điệp (r1)**
  Người dùng thấy gì: Hai ca từ chối gộp có thể báo xanh dù lệnh bị chặn vì một lý do khác lý do mong đợi, làm lưới kiểm kém chắc chắn hơn.
  Căn cứ: Chỉ ảnh hưởng độ tin của bộ kiểm, không đổi hành vi người dùng gặp; ghi giới hạn là đủ.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: medium
  Đề xuất: known-limits

- **Assertion âm-tính-một-mình (hình dạng 4): `rut la` ở VD-8 chỉ ghim mã thoát 1 (r1)**
  Người dùng thấy gì: Ca kiểm từ chối loại lượt lạ không phân biệt được lỗi đúng với một lỗi bất kỳ khác, dù người dùng vẫn thấy lệnh bị từ chối.
  Căn cứ: Hậu quả nhẹ, chỉ làm bộ kiểm lỏng hơn; không ảnh hưởng người dùng.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: low
  Đề xuất: known-limits

- **Assertion âm-tính-một-mình (hình dạng 4): VD-9 kiểm «hook im ở kho không đợt» cho Notification và Stop mà không có đối chứng dương (r1)**
  Người dùng thấy gì: Không có bằng chứng rằng hai hook thông báo và dừng thật sự chạy khi có đợt, nên việc chúng im ở kho không đợt có thể chỉ vì chúng chưa bao giờ chạy.
  Căn cứ: Hậu quả nhẹ, chỉ làm lưới kiểm kém chắc; người dùng không mất gì và sửa sau không đắt.
  file: `tests/dieu-phoi/va-dieu-phoi-sau-dot-nen.test.mjs`
  severity: low
  Đề xuất: known-limits

Cụm ngoài vùng phủ: cluster: n-a (không đo được — không eval nào khai paths, hoặc dưới ngưỡng cụm).
