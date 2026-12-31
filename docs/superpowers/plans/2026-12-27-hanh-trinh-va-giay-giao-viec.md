# Hành trình và Giấy giao việc: kế hoạch nâng cấp kit

**Ngày:** 27/12/2026, sửa 31/12 · **Trạng thái:** chủ kho đã cắt bốn hàng ngày 29/12 (mục 8), cùng ngày thêm hàng DP15; sáng 30/12 hai hàng rời đợt vì giấy viết tay không đạt, tối cùng ngày thêm hàng DP16, còn DP12, DP15, DP16 và KV1; sáng 31/12 thêm hàng CN1; DP12 dựng trước ở một phiên riêng và đã gộp tối 30/12, đợt mở tối 31/12 · **Đối chiếu với:** bản 3.11.0 trên nhánh chính và Claude Code 2.1.358

Tệp này giữ trọn thiết kế và quyết định bàn từ tối 26/12/2026. Nó nằm trong kho, nên đổi tài khoản hay hết ngữ cảnh không mất. Mất máy thì chỉ còn nếu nó đã lên nhánh chính. Điều từng bàn mà không có ở đây thì coi như chưa chốt. Tệp này không phải ô, hợp đồng hay lời duyệt: mỗi hàng ở mục 8 mở bằng một Cổng Đáng riêng.

**Đọc tới đâu.** Chủ kho: mục 1, và bảng «Chưa quyết» ở mục 11. Phiên nối tiếp: mục 1, 11, 12. Người dựng: đọc hết. Từ riêng của kit tra ở [CONTEXT.md](../../../CONTEXT.md) và [CLAUDE.md](../../../CLAUDE.md). Hai từ dễ lẫn: *lượt máy* là quyền dùng máy để chấm, mỗi máy mỗi lúc một việc giữ; *lượt chấm* là một lần chấm của một việc, trần ba lần.

## 1. Đọc trong một phút

Chủ kho đang làm thay máy ba việc: hỏi xem từng phiên tới đâu, nhắc giám sát đi tìm việc đang đứng, và nối lại mọi thứ sau mỗi lần đổi tài khoản. Cả ba cùng một gốc: điều cần biết nằm trong hội thoại, không nằm ở chỗ máy đọc được.

| Vật | Trả lời câu gì | Ai đọc | Ở đâu |
|---|---|---|---|
| **Hành trình** | Việc nào tới đâu, từ bao giờ, có cần tôi không? | Chủ kho, người dùng kit, giám sát | Sổ trên máy; bảng vẽ từ sổ |
| **Kim chỉ nam** | Muốn kịp đích thì nước đi kế là gì? | Giám sát | Tính lại từ bảng mỗi khi có đổi |
| **Giấy giao việc** | Giám sát chịu trách nhiệm gì, tự làm tới đâu, lúc nào gặp chủ kho? | Giám sát và máy | Nhánh chính của kho, chủ kho viết |

Không vật nào nằm trong tài khoản, nên đổi xong mở ra là thấy lại (mục 7).

**Đang ở đâu.** Bản thử Hành trình chạy từ tối 26/12 và **đã dừng tối 29/12, không đạt**: ngay tối đầu đếm lại, bảng sai 3 trên 11 dòng (Bước 0 ở mục 8). Giấy giao việc viết tay chạy từ 08:00 ngày 27/12 và **cũng không đạt**: ngày 29/12 chủ kho phải nhắc 7 câu, mức chốt là 4. Giấy ấy vẫn có hiệu lực tới 24:00 ngày 31/12.

**Đường đi.** Ngày 29/12 chủ kho không chờ hai phép thử nữa. Mười sáu hạng mục được soát lại với những gì kit và Claude Code đã có; còn bốn hàng đáng dựng. Chiều cùng ngày chủ kho cho thêm hàng DP15. Sáng 30/12, DP13 (giấy giao việc) và DP14 (quyền sửa bài kiểm) rời đợt theo điều đã hẹn; tối cùng ngày chủ kho thêm hàng DP16, nên còn bốn hàng; sáng 31/12 thêm hàng CN1 là năm. Phạm vi, số đo và ngưỡng mở lại nằm ở [bản phạm vi 29/12](../../plans/pham-vi-giam-sat-va-khung-viec-2912.md).

| Hàng | Thêm gì | Ai được lợi | Chờ gì |
|---|---|---|---|
| DP12 | Danh sách việc chờ của giám sát báo đúng | Giám sát; chủ kho không còn thấy câu đã xong | Đã vào nhánh chính tối 30/12; tới các kho theo bản phát hành kế |
| DP15 | Mỗi việc của đợt gộp khoảng lúc nào, đang chờ gì, việc nào chạy kế | Chủ kho | DP12; bài thử giấy đọc tối 31/12 |
| DP16 | Danh sách trước giờ nghỉ, chỗ giữ câu trả lời trước, bản kê buổi sáng | Chủ kho | DP15; bài thử giấy đọc tối 31/12 |
| KV1 | Dòng trạng thái và khung mở ra cho người chạy một việc | Mọi người dùng kit | Chữ dựng của chủ kho; ô khuyên hỏi một người dùng khác trước |
| CN1 | Cây làm việc không mang ảnh của việc đã xong; gộp xong thì cây thử và tệp tạm tự gỡ | Chủ kho, mọi kho nặng hồ sơ | Chữ dựng của chủ kho |

Phần còn lại của tệp này là thiết kế để dành. Mỗi phần có một mục chờ trong lộ trình, kèm điều kiện mở lại (bảng đầu mục 8).

## 2. Vì sao

Đo trên một máy. Khoảng ngày và cách đếm của từng số ở mục 13.

| Đang xảy ra | Đo được | Chữa bằng |
|---|---|---|
| Phải hỏi mới biết tới đâu | 346 câu hỏi hiện trạng từ 01/11. 127 câu trong đó là «cần tôi gì không» | Hành trình |
| Bảng của đợt sai vì chờ người khai | 22:11 ngày 26/12, bảng ghi một câu chờ chủ kho về việc đã gộp sáu ngày trước. Bốn việc đang chờ thật thì không có | Hành trình |
| Phiên nằm im không ai biết | Năm việc viết mã 204 giờ, trong đó 54 giờ phiên nằm im | Hành trình |
| Câu hỏi bị trôi | Chừng 34 trong 540 câu gửi chủ kho từ 01/12 bị lượt sau của phiên đẩy mất | Hành trình |
| Người chạy một việc không có gì để nhìn | 24 thư mục đã dựng kit trên máy này, 5 thư mục từng có đợt | Hàng KV1 |
| Giám sát có thông tin mà không phản ứng | Trong 137 câu nhắc của mười ngày có ít nhất 46 lần giục chạy tiếp; 23 lần lộ ra một việc đang đứng. Một giờ trước mỗi lần ấy, giám sát đã thức trung vị 11 lần | Kim chỉ nam |
| Quyền đã trao rồi mất | 10 lần hỏi lại quyền cấp thêm lượt chấm, chờ tổng chừng 17 giờ. Chín câu trả lời tìm thấy đều là «cho» | Giấy giao việc |
| Vai phải nhắc lại | 16 trong 24 phiên giám sát | Giấy giao việc |
| Đổi tài khoản là phải nối lại bằng lời | 46 câu trong 22 lần đổi | Cả ba, mục 7 |
| Giám sát bị gọi vì chuyện đã qua | Từ 07/12 lịch 30 phút gọi 129 lần; 53 lần chỉ vì máy tự giảm tải, 49 lần trong đó lúc gọi đã hết | Hàng DP12 |

**Vì sao dặn thêm không chữa được.** Cùng một giám sát, hai quyền được trao cùng một buổi sáng, hai số phận. Quyền gộp đi theo từng câu ký, nên giám sát tự gộp 19 trong 25 lần. Quyền cấp thêm lượt chấm chỉ nằm trong sổ luật của đợt, nên nó quay về hỏi mười lần. Sổ ấy nay dài 5.900 dòng. Quyền nằm đúng chỗ dùng thì còn, nằm trong sổ luật thì mất.

**Trace.** Hành trình và Kim chỉ nam thuộc nguyên tố 3, khoảnh khắc quyết thật: người được gọi đúng lúc, đúng việc. Giấy giao việc thuộc nguyên tố 1: ý định của đợt chốt trước khi làm.

## 3. Kiến trúc trên một trang

```text
 các phiên ─────▶ Bộ nghe ──┐
                            ├─▶ SỔ ─▶ BẢNG ─┬─▶ dải và khung ─▶ chủ kho, người dùng kit
 hồ sơ, PR ─────▶ Bộ đọc ───┘          ▲    │
 lộ trình, máy ─▶ Bộ đọc ──────────────┘    └─▶ Kim chỉ nam ─▶ giám sát ─▶ các phiên
                                                     ▲             ▲
                              giấy giao việc ────────┴─────────────┘
```

Cách đọc:

- Hai đường vào Sổ. Phiên để lại dấu khi mở, hỏi, nghỉ, đóng; bộ đọc ghi thêm khi hồ sơ hay PR đổi. Không phiên nào phải khai trạng thái bằng tay.
- Bảng là chỗ duy nhất mọi bên cùng nhìn. Xoá bảng thì dựng lại được từ sổ. Mất cả sổ cũng không mất việc: dựng lại được từ hồ sơ và lịch sử phiên.
- Lộ trình và máy vào bảng. Sổ chỉ ghi một dòng khi lộ trình đổi bản hoặc máy đổi mức.
- Giấy giao việc đi vào hai chỗ: Kim chỉ nam lấy đích và ngân sách, giám sát lấy vai và giới hạn.

**Ba chỗ ở.** Phép thử cho mọi thứ mới thêm: mất nó thì có phải hỏi lại người không? Có thì không được để trong tài khoản.

| Chỗ ở | Giữ gì | Ai thấy |
|---|---|---|
| Kho | Ý định, hợp đồng, bằng chứng, lộ trình, quyền và giấy giao việc | Mọi máy, mọi người |
| Máy | Sổ: việc nào đang dở và đứng ở đâu, câu nào đang chờ chủ kho, phần nào chưa lưu vào nhánh | Mọi tài khoản trên máy ấy |
| Tài khoản | Hạn mức. Tên phiên, nhóm, khung: dựng lại được từ hai chỗ trên | Riêng tài khoản ấy |

## 4. Hành trình

Lộ trình là đường định đi. Hành trình là đường đã đi tới đâu. Tên chọn theo thiết bị giám sát hành trình trên xe: máy ghi, tài xế không phải viết.

> **Từ 29/12:** dòng trạng thái và khung của người chạy một việc được cắt thành hàng (KV1), cả hai đọc thẳng hồ sơ. Khung có bốn chặng mà hồ sơ có mốc: thiết kế, làm, chấm, chờ ký. Sổ, bảng nhiều phiên và bộ nghe chờ GS-C2.

### 4.1. Nhìn thấy gì

Dải nằm ngay trên ô gõ. Nó hiện khi có việc dở, khi phiên này vừa gộp xong việc, và khi kho đã dựng kit mà chưa từng có việc nào. Ngoài ba lúc ấy thì im. Năm tình huống:

```text
Không cần bạn. Viết mã, bước 4/9, 1 giờ 20 phút.
Cần bạn xem và ký. Đã chờ 8 phút.                                  Xem bảng
Lặng 42 phút, chưa rõ vì sao.                                      Xem bảng
Đã gộp lúc 14:05. Đóng phiên này được.
Chưa có việc nào. Gõ yêu cầu để mở việc đầu tiên.
```

Khung khi chạy một việc:

```text
Sửa trang đăng nhập                                     Không cần bạn lúc này

Thiết kế         24 phút
Lập kế hoạch     6 phút
Viết mã          1 giờ 20 phút     bước 4/9, việc trước thường mất 1–2 giờ
Chấm             thường 20 phút
Ký và gộp
```

Bảng khi chạy cả đợt:

```text
Cần bạn 1 việc.     Mốc 15/01: dự báo trễ 1 ngày.     Máy: 2 việc đợi lượt.

Cần bạn          Nhập danh sách khách    xem 40 đáp án mẫu        chờ 2 giờ
Sắp cần bạn ký   Tìm không dấu           đạt chấm, thẻ khoảng 16:30
Đang chạy        Sửa trang đăng nhập     chấm, lượt 2             35 phút
Chờ              In nhãn kho             đợi lượt máy từ 13:50, thứ nhất
Chờ              Gửi thư nhắc hạn        đợi lượt máy từ 14:05, thứ hai
Xong, còn giữ    Xuất hoá đơn            gộp 11:14
```

Bấm một dòng thì thấy sổ của việc: mỗi chặng mất bao lâu, trong đó chờ người bao lâu.

### 4.2. Luật của bảng

1. Câu đầu tiên luôn là «cần bạn» hay «không cần bạn». Nhóm «Cần bạn» đứng đầu, chờ lâu nhất ở trên.
2. Chặng viết bằng chữ thường: Thiết kế, Lập kế hoạch, Viết mã, Chấm, Ký và gộp. Không hiện mã giai đoạn của kit.
3. Đồng hồ chờ tính từ lần hỏi đầu tiên. Câu hỏi chỉ rời bảng theo các lối ở mục 4.3; tin từ phiên khác hay việc nền không làm nó mất.
4. Không có tin thì nói không có tin, kèm giờ nghe lần cuối. Phiên nghỉ mà không ghi được lý do thì hiện «chưa rõ vì sao». Không đoán.
5. Máy ghi, không ai sửa bảng bằng tay. Thấy sai thì sửa ở nguồn.
6. Bảng chỉ đọc. Không ký, không gộp, không đổi lộ trình, không cấp lượt máy. Hai nút của nó chỉ mở phiên («Tiếp việc») hoặc thêm một dòng vào sổ («Đã xong»). Trước một bước khó đảo, giám sát mở hồ sơ thật ra xem.
7. Vẽ bảng không tốn lượt Claude nào. Không chữ nào trong phiên rời khỏi máy.
8. Không đoán giờ xong của một việc. Bảng chỉ ước ba thứ, và ghi rõ là ước: lượt chấm đang chạy xong lúc nào, việc đã đạt chấm thì bao giờ có thẻ, mốc về ngày nào.

### 4.3. Một dòng đổi nhóm khi nào

| Nhóm | Vào khi | Ra khi |
|---|---|---|
| Cần bạn | Phiên hỏi hoặc xin phép; thẻ đã gửi | Người trả lời, gõ vào phiên ấy, hoặc ký; hồ sơ ghi lời quyết; phiên nói rút; chủ kho bấm «Đã xong» |
| Sắp cần bạn ký | Lượt chấm đạt, thẻ chưa gửi | Thẻ gửi đi |
| Đang chạy | Phiên có lượt mới, hoặc nghỉ mà còn lệnh nền hay còn giữ lượt máy | Phiên nghỉ thật |
| Chờ máy hoặc việc khác | Đơn xin lượt máy chưa được cấp; lộ trình nói việc này đứng sau một việc chưa xong; phiên nghỉ và có lý do ghi được | Lý do ấy hết |
| Xong, còn giữ lại | Đã vào nhánh chính | Phiên đóng |

Người gõ vào phiên mà không trả lời, ví dụ «đợi chút»: câu phiên hỏi ở lượt kế được tính là câu cũ, dòng trở về với giờ hỏi đầu tiên. Phiên quên hỏi lại thì câu ấy mất; đây là giới hạn đã biết.

Lý do chờ chỉ lấy từ dấu máy đọc được: đơn xin lượt, phép kiểm đang chạy, việc đứng trước trong lộ trình, hoặc một dòng giám sát ghi. Câu cuối của phiên được hiện nguyên văn cho người đọc, không dùng để xếp nhóm.

### 4.4. Các phần

| Phần | Làm gì | Dùng gì | Ở bản 3.11.0 đã có | Bước |
|---|---|---|---|---|
| Bộ nghe | Ghi một dòng ở năm lúc: phiên mở, có người gõ, phiên hỏi hoặc xin phép, phiên nghỉ, phiên đóng. Bước mở vòng, lệnh dựng thẻ và lệnh chấm cũng tự ghi một dòng | Hook của Claude Code, Node.js | Gói điều phối có hook cho ba trong năm lúc, chỉ phục vụ đợt đang chạy và kênh hai máy. Gói lõi chưa có | 1 |
| Bộ đọc | Mỗi phút đọc hồ sơ, nhánh, PR. Thấy đổi thì thêm một dòng kèm nguồn | Node.js, git, `gh` | Bản thử có, bằng Python, phải viết lại | 1 |
| Sổ | Tệp chữ, chỉ thêm. Mỗi máy một sổ, ngoài mọi kho; đề nghị đặt ở thư mục dữ liệu của gói, nơi mọi tài khoản trên máy dùng chung | JSON Lines | Bản thử có sổ nháp | 1 |
| Bảng | Tính lại từ sổ, hồ sơ, lộ trình và máy | JSON | Đợt có bảng riêng, một phần phải khai tay | 1, 2a |
| Dải và khung | Vẽ trong app. Nơi không vẽ được thì có lệnh xem bằng chữ | Mod của Claude Code, TSX | Gói điều phối có khung đợt. Mỗi gói được một mod; gói lõi chưa dùng chỗ của nó | 1, 2a |
| Kim chỉ nam | Hạn tính ngược, việc giữ nhiều việc nhất, nước đi | Node.js, không gọi Claude khi tính | Có phép dự báo của lộ trình | 2b |
| Gọi giám sát | Thêm một dòng vào sổ sự kiện của đợt | Lệnh đánh thức sẵn có | Gọi khi có sự kiện mới, yêu cầu chưa trả lời hay thợ chờ người. Không gọi vì một việc nằm im hay một đơn đợi lượt đã lâu | 2a, 2b |
| Kênh hai máy | Mỗi máy gửi một bảng gọn | Chưa chọn | Có kênh nhắn, chưa có bảng gọn | 3 |

Ba điều cố định cho người dựng: không máy chủ chạy nền; không cơ sở dữ liệu; mỗi máy đúng một bộ đọc, nó chết thì bộ khác thay. Dạng dòng của Sổ ở phụ lục B.

Số đo cho thấy tệp chữ là đủ: một ngày bận có khoảng 1.200 dòng, chừng 200 KB. Ghi một dòng mất khoảng 70 mili giây. Bốn mươi tiến trình ghi cùng lúc không làm hỏng dòng nào.

### 4.5. Nối lộ trình (Bước 2a)

Nối, không chép. Lộ trình nói định đi đâu, ngày nào, việc nào trước; chủ kho quyết, đổi qua PR. Sổ nói chuyện đã xảy ra; máy ghi.

- Đọc ở nhánh chính, không đọc bản nằm trong thư mục kho.
- Dùng bộ đọc lộ trình của gói lõi, thêm chỗ chọn bản. Gói điều phối còn một đoạn đọc riêng, cũng đọc từ thư mục; gom về một bộ, để hai nơi không nói khác nhau về cùng một việc.
- Bảng lấy bốn thứ: tên việc, mốc kèm ngày, việc nào chờ việc nào, việc chưa ai mở.
- Máy không tự sửa lộ trình. Máy dời được đích thì chỗ trễ bị giấu đi. Ngoại lệ sẵn có là chính sách tự áp mà chủ kho bật cho một mốc phát hành.
- Chủ kho quyết xong thì giám sát soạn bản sửa ngay trong lượt ấy.
- Bảng tự chỉ ba chỗ lệch: bản sửa lộ trình đang chờ gộp; việc đang chạy mà lộ trình không có hàng nào; việc của mốc chưa ai mở mà cũng không bị việc nào chặn.
- Kho không có lộ trình thì bảng vẫn chạy đủ, chỉ không có đích và ngày. Trên máy này có 13 kho như vậy.

Ca làm nền: ba việc được chủ kho dời khỏi mốc lúc 08:38; 22 giờ sau, lộ trình ở nhánh chính vẫn để chúng trong mốc, nên dự báo muộn hai ngày. Bản mà đợt đang đọc thì cũ tám ngày.

### 4.6. Nối máy (nhìn ở 2a, lái ở 2b)

| Tầng | Nhịp | Ai làm | Việc |
|---|---|---|---|
| Phản xạ | 5 giây | Bộ phát lịch, đã có | Cấp lượt, hãm khi thiếu bộ nhớ |
| Nhìn thấy | Mỗi phút | Bộ đọc, Sổ, Bảng | Ai giữ lượt, ai đợi từ lúc nào, thước nào sắp cạn |
| Tính trước | Khi có đổi | Kim chỉ nam, giám sát | Xếp lại lượt, chuyển máy, dời sang đêm, giữ việc mới lại |

- Bộ phát lịch là nơi duy nhất cấp và hãm lượt. Giám sát chỉ đổi thứ tự trong danh sách nó đọc.
- Không đo lại thứ bộ phát lịch đã đo (lượt chấm, bộ nhớ, bộ xử lý, hạn mức). Bộ đọc thêm bốn thứ: lịch sử đợi lượt (đơn có giờ xin, nhưng được cấp là đơn bị xoá), đĩa trống, nguồn điện, phiên nào đang dùng máy. Đo thử hết 0,06 giây mỗi phút. Hạn mức thì bộ phát lịch chỉ báo khi đã chạm mức đặt sẵn; phần nói trước bao giờ cạn là việc của Kim chỉ nam.
- Sổ chỉ ghi lúc đổi mức, khoảng 100 dòng mỗi ngày.
- Bảng có đúng một dòng Máy. Thước chỉ hiện khi đang giữ chân một việc hoặc sẽ cạn trước mốc kế; còn lại hiện «máy ổn».
- Máy rảnh không phải lỗi. Lỗi là máy rảnh trong lúc có việc đợi. Không lấy độ bận của máy làm mục tiêu.

Số nền của một đợt 20 ngày: 309 lần xin lượt đợi tổng 90 giờ, trong đó 71 giờ vì việc khác đang giữ lượt; 83 lần đợi quá 10 phút. Lượt nặng kín 28–38% số giờ từ 02:00 tới 06:00, và 65–72% từ 14:00 tới 19:00. Trong hơn hai ngày, giám sát xếp lượt bằng tin nhắn khoảng 50 lần.

### 4.7. Chuông và tên phiên (không dựng)

Claude Code đã có cả hai: app báo khi một phiên chờ người, và tự đặt tên phiên. Số đo dưới đây giữ làm căn cứ.

- **Chuông** kêu khi một việc dừng hẳn chờ chủ kho quá 10 phút. Các câu gần nhau gom một tiếng. Ban đêm theo chế độ Không làm phiền của máy. Tính lại trên 26 ngày cũ: ít nhất hai tiếng mỗi ngày, ngày bận nhất chín.
- **Tên phiên** do máy đặt theo sổ: việc, chặng, giờ. Trong tháng 12, 499 trên 585 lần đổi tên là để ghi trạng thái bằng tay.
- **Phiên nghỉ quá 10 phút** thành một dòng nhắc giám sát. Giám sát tìm phần làm trước được, hoặc ghi là phải chờ.

### 4.8. Điều bản thử đã dạy người dựng

- **Phiên đang hỏi.** Có bốn dấu máy đọc được: hộp hỏi đang mở, ô câu hỏi trong lời kết lượt của app, thẻ cổng đã gửi, câu giám sát ghi vào sổ đợt. Câu hỏi chỉ viết thường ở cuối tin thì không có dấu nào chắc.
- **Câu hỏi đã đóng.** Lượt sau của phiên kết mà để trống ô câu hỏi thì câu cũ đã đóng. Bản thử lại so chữ để đoán: tối 29/12 hai dòng báo «chờ bạn» cho việc chủ kho làm xong từ gần hai giờ trước, một dòng do đọc ngược câu «không còn lệnh nào chờ anh». Chỉ đọc ô câu hỏi cuối của phiên thì cùng lúc ấy cả mười một dòng đều đúng về chuyện có chờ chủ kho hay không; mới thử một tối.
- **Người đã trả lời.** Lịch sử phiên ghi rõ tin nào do người gõ, tin nào từ phiên khác. Người có khi trả lời ở phiên khác, nên lời quyết ghi trong hồ sơ cũng phải gỡ câu hỏi.
- **Câu hỏi không thuộc việc nào** (không hồ sơ, không nhánh) thì bản thử phải khai và đóng bằng tay. Bản thật nhận dòng theo phiên đã hỏi, và chủ kho đóng bằng nút «Đã xong».
- **Phiên nào giữ việc nào.** Đoán theo nhánh sai 3 trên 6 lần, vì các nhánh chồng nhau. Bước mở vòng phải tự ghi điều này một lần.
- **Một phiên có thể có hai tệp lịch sử.** Lấy tệp mới nhất; bản dựng đầu từng lấy một câu cũ ba ngày.
- **Phiên nghỉ mà đang giữ lượt máy** là đang chạy, không phải đang đứng.
- **Đọc mọi câu còn mở trong sổ đợt,** không chỉ tin mới nhất của giám sát.
- **Điều kiện đóng một dòng** không được trỏ vào tệp tạm. Tệp bị dọn thì dòng ở lại mãi.
- **Phép dự báo của lộ trình** đọc thư mục đang đứng. Thư mục cũ thì ra mốc cũ mà không báo gì.

## 5. Kim chỉ nam

> **Từ 29/12:** chờ GS-C3. Danh sách việc chờ phải đúng trước (hàng DP12); nó còn sai thì nước đi tính ra cũng sai.

Kim chỉ nam là một phép tính, không phải một phiên. Nó trả lời bốn câu rồi ra đúng một nước đi:

1. **Đích nào, ngày nào?** Giấy giao việc gọi tên mốc; ngày lấy ở lộ trình trên nhánh chính.
2. **Chặng kế phải xong trước mấy giờ?** Tính ngược từ ngày của mốc, theo thời gian thật của các việc đã gộp trong đợt.
3. **Việc nào đang giữ nhiều việc khác nhất?**
4. **Máy còn đủ sức không?** Giờ máy còn cần đặt cạnh giờ máy còn lại tới hạn, theo nhịp ngày đo được. Dự báo hiện có cộng giờ chờ đo được của các vòng đã xong, nhưng coi máy chạy đủ 24 giờ mỗi ngày.

Tính lại sau mỗi chữ ký, mỗi lần gộp, mỗi lượt chấm chưa đạt, khi máy đổi mức, và trước 22:00. Tính thì không tốn lượt Claude nào. Nước đi khác tờ trước thì mới ghi một dòng vào sổ và gọi giám sát; trùng thì im. Không kể lúc máy đổi mức, đợt vừa rồi có khoảng 9 lúc như vậy mỗi ngày.

```text
Kim chỉ nam                                                  tính lúc 14:20
Đích        Mốc 15/01. Dự báo 16/01, trễ 1 ngày.
Nút thắt    Gửi thư nhắc hạn: 3 việc đứng sau.
Hạn kế      Việc ấy phải gộp trước 05:00 ngày 13/01.
Máy         Cần 22 giờ, còn 31 giờ.
Nước đi     Đưa Gửi thư nhắc hạn lên trước In nhãn kho trong hàng đợi lượt máy.
Ai làm      Giám sát, trong quyền.
```

Sáu nước đi về máy:

| Thấy | Nước đi | Ai quyết |
|---|---|---|
| Việc giữ nhiều việc nhất đang đợi sau một việc không gấp | Đưa lên trước | Giám sát |
| Lượt chấm dài rơi vào giờ đông | Dời sang đêm hoặc sang máy kia | Giám sát |
| Một phiên dùng nhiều máy mà không giữ lượt | Nhắc phiên ấy đợi lượt | Giám sát |
| Giờ máy còn cần vượt giờ còn lại tới hạn | Bớt việc hay dời ngày | Chủ kho |
| Hạn mức cạn trước lúc đặt lại | Chọn giờ đổi tài khoản, trước một lượt chấm dài | Chủ kho |
| Đĩa sẽ cạn trong vài giờ | Dọn, kèm danh sách xoá được | Chủ kho |

**Mỗi người chỉ thấy con số mình làm gì được với nó.** Đưa cả năm số North Star vào mọi phiên thì phản tác dụng.

| Số của North Star | Phiên làm việc và người dùng kit | Giám sát |
|---|---|---|
| Từ làm xong tới gộp | Thấy: đã bao lâu, đang chờ ai | Thấy: hạn chặng kế, việc giữ nhiều việc nhất |
| Số lần gọi người | Không. Phiên sẽ ngại hỏi cả câu phải hỏi | Chưa. Sổ đợt ghi 10 lần, đếm tay trên một máy được 548 |
| Vòng chấm hỏng vì máy | Chỉ khi chính việc ấy dính | Thấy |
| Token | Không | Chỉ hạn mức còn lại |
| Phút máy mỗi vòng | Không | Để báo cáo cuối đợt |

Lần thử tay đầu tiên, 06:19 ngày 27/12: trong chưa đầy một phút, giám sát tính lại dự báo và gửi máy thứ hai bảng hạn của năm việc nối nhau. Đây mới là phản ứng; chưa có số nào cho thấy việc được gộp sớm hơn.

## 6. Giấy giao việc

> **Từ 30/12:** giấy chờ DP13, quyền sửa bài kiểm chờ DP14; cả hai là mục chờ điều kiện, không còn là hàng của đợt. Bảng nước đi (6.3) và chốt lúc nghỉ (6.4) chờ GS-C3, danh sách đầu ngày (6.7) chờ GS-C4.

### 6.1. Một luật thay ba câu nhắc

**Mỗi việc đang đứng phải có một trong ba thứ: một nước đi, một lý do kèm giờ xem lại, hoặc một câu hỏi cho chủ kho.**

| Chủ kho hay nhắc | Chỗ trống phía sau | Luật lấp bằng |
|---|---|---|
| «Bạn chịu trách nhiệm hiệu quả cho toàn bộ…» | Vai và quyền sống trong lời nhắc, mất theo mỗi lần đổi phiên giám sát | Giấy ở nhánh chính, đọc mỗi lần thức |
| «Thúc đẩy các phiên…» | Giám sát chỉ thức khi có ai gọi; không ai đi tìm việc đang đứng | Ba câu tự hỏi, và chốt lúc nghỉ |
| «Có thể mở phiên nào…» | App chỉ cho mở phiên trong lượt chủ kho gõ | Một danh sách đầu ngày, chủ kho gõ một chữ |

### 6.2. Giấy và quyền nằm ở đâu

Hai tệp cạnh nhau trong `governance/` của kho tiêu thụ, chủ kho viết, kit chỉ đọc, luôn đọc ở nhánh chính:

| Tệp | Nói gì | Sống bao lâu | Hôm nay |
|---|---|---|---|
| Bản uỷ quyền, `delegation.yaml` | Tên từng quyền giám sát được tự dùng | Lâu dài | Có, từ ADR 0030 |
| Giấy giao việc, mỗi đợt một tệp (tên đề nghị: `assignments/<tên đợt>.md`) | Đích, ngân sách, giờ gặp chủ kho | Tới ngày hết hạn ghi trong giấy | Chưa có |

- Mỗi đợt một giấy vì mỗi máy có một giám sát và một đợt riêng.
- Giám sát không tự nới được việc cho mình: hai lối gộp của giám sát từ chối mọi PR chạm `governance/`. Hai lối gộp của dãy chưa có phép chặn này (mục 10).
- Kho không có giấy thì đợt chạy y như hôm nay.
- Hết hạn thì máy thôi đọc giấy. Chủ kho nói «dừng giấy giao việc» thì giám sát thôi dùng ngay và ghi một dòng vào sổ; lần thức nào cũng đọc dòng ấy trước khi đọc giấy. Tệp ở nhánh chính xoá sau, qua PR.

Khuôn đầy đủ ở phụ lục A.

### 6.3. Mỗi lần giám sát thức

Lúc đợt đông việc, giám sát thức chừng 11 lần mỗi giờ. Vì vậy máy lọc trước, chỉ đưa việc mới đứng hoặc đã quá giờ xem lại.

1. Đọc một trang: đích và ngày, việc đang đứng, máy trống, lượt sắp hết hạn, câu chưa ai trả lời.
2. Trả lời ba câu tự hỏi trong giấy (phụ lục A).
3. Cho mỗi việc đứng một trong ba thứ. Việc giữ nhiều việc nhất đi trước.
4. Ghi vào Sổ: nước đi, mong gì, xem lại lúc mấy giờ.
5. Tới giờ ấy máy tự so. Chưa chuyển thì đổi cách. Hai lần chưa chuyển thì đưa chủ kho, kèm một khuyến nghị.

| Thấy | Làm ngay trong lượt ấy | Đã gặp |
|---|---|---|
| Một việc chờ việc khác | Hỏi có thật phải chờ: làm trước phần không vướng, ghép sẵn lên bản đã chấm đạt, hoặc làm việc giấy | 25 |
| Phiên hỏi mà chưa ai trả lời | Trả lời trong quyền; ngoài quyền thì gom lên chủ kho | 25 |
| Thứ tự lượt không còn hợp | Xếp lại theo việc giữ nhiều việc nhất | 17 |
| Máy hay lượt trống trong lúc có việc làm được | Đưa việc vào; máy này kín thì gửi sang máy kia nếu bên ấy nhận | 16 |
| Lượt sắp hết hạn mà còn đang chạy | Gia hạn | 4 |
| Một phép kiểm đỏ | Sửa ngay, không đợi hết lượt chấm | 2 |

«Đã gặp» là 89 tin giám sát gửi ngay sau các câu giục, đọc và xếp loại bằng tay.

### 6.4. Chốt lúc giám sát nghỉ

Lúc giám sát định nghỉ, máy đối chiếu Bảng. Còn việc đứng thiếu cả ba thứ thì chưa nghỉ được. Máy giữ lại đúng một lần; vẫn sót thì việc ấy hiện lên Bảng cho chủ kho thấy, giám sát được nghỉ. Không có gì sót thì không tốn lượt Claude nào. Kit đã có một chốt cùng khuôn cho lời giao chưa ai nhận, dùng lại khuôn ấy.

### 6.5. Hai quyền mới, có tên

Từ 29/12 cả hai không vào bốn hàng. Bộ phát lịch đã xếp lượt máy theo ghim trước gộp, mốc, rồi giờ xin. Bản 3.11.0 đã tự chấm lại cùng lượt một lần khi vật không đổi, tức chừng 9 trong 22 câu xin thêm lượt; phần còn lại đo lại sau khi kho chạy đợt lên bản ấy (GS-C1).

Theo ADR 0030, một quyền chỉ được nhận khi kit có lệnh dùng nó và phép so trước và sau. Mỗi lần dùng thì ghi một dòng kèm đường đảo, trước khi làm.

| Quyền | Lệnh | Máy so gì | Đường đảo |
|---|---|---|---|
| Xếp thứ tự lượt máy | Mở rộng lệnh xếp thứ tự gộp sẵn có | Danh sách mới là hoán vị đúng tập đơn đang chờ; mỗi đơn vẫn qua phép cấp như cũ | Xoá thứ tự đã xếp |
| Cấp thêm lượt chấm quá trần ba lượt | Chưa có, phải dựng kèm chỗ chặn | Tiêu chí và bộ đo không đổi so với lượt trước; việc chưa có lượt nào đạt; phần chấm lại đúng bằng kế hoạch kit tính (ô đỏ, và ô xanh bị bản sửa chạm); số lượt đã cấp cho việc ấy còn dưới mức trong giấy | Dừng lượt đang chạy; vật không đổi |

- Hai việc này không mới với giám sát: nó đang xếp lượt máy bằng tin nhắn, và chủ kho đã trao quyền cấp thêm lượt chấm bằng lời ngày 07/12. Cái mới là có tên, có lệnh và có máy so.
- Lời trao gốc của chủ kho, 07/12: cấp từng lượt một, kèm điều kiện; sau hai lượt đã cấp mà chưa đạt thì trả về chủ kho kèm chẩn đoán.
- Ngưỡng hai lượt khớp số đo: 22 việc bị trả hoặc bị chặn ở lượt ba rồi chấm tiếp. 16 việc đạt ở lượt bốn, 2 việc ở lượt năm, 4 việc kéo tới 7–13 lượt.
- Trần ba lượt hôm nay chỉ là lời dặn; bộ chấm nhận mọi số lượt. Lệnh cấp vì vậy phải kèm chỗ chặn, không thì nó không mở khoá gì. Chỗ chặn chỉ bật ở đợt có giấy, để kho khác giữ nguyên.
- Cả hai cần một ADR, vì danh sách quyền của ADR 0030 là danh sách đóng. Quyền thứ hai không chạm quyết định 21/12: việc đã có một lượt đạt thì mục ngoài hợp đồng vẫn lên thẻ trước.
- Xếp thứ tự gộp thì đã có tên trong ADR 0030. Kho muốn dùng chỉ cần thêm tên ấy vào bản uỷ quyền; ở một kho mới khai quyền gộp, lệnh xếp lại đã bị chặn hôm 18/12.

### 6.6. Bảng quyền chung cho mọi kho chạy đợt

Thêm ngày 29/12, sau khi đếm mọi câu giám sát hỏi chủ kho trong sổ của bảy đợt ở ba kho (30/10–28/12). Đây là số mà hạt giống 21/12 ghi là còn thiếu: chủ kho bị gọi ngoài cổng vì việc gì.

- 277 câu, 171 câu ngoài cổng. Chừng 35–42 câu là quyết định sản phẩm; phần còn lại chủ yếu là vận hành.
- Nhóm vận hành lớn nhất: thêm lượt chấm 22 câu · mở, chuyển, dọn phiên 19 · sửa bài kiểm, công cụ kiểm và dòng khai hồ sơ đo 15.
- Với thêm lượt chấm và sửa bài kiểm, tìm được lời đáp của 33 trên 37 câu; cả 33 là cho.
- Tối 29/12 đọc trọn 15 câu về sửa bài kiểm, kèm hồ sơ lúc hỏi: chỉ 5 câu đủ điều kiện của quyền dưới đây. 6 câu chạm hồ sơ đã ký, 2 câu xin thêm chỗ bỏ qua hay miễn trừ, 1 câu chấm lại sau khi thấy kết quả, 1 câu xếp nhầm.
- Ở một kho, 43 câu hỏi về bốn loại quyền chủ kho đã trao trước đó. Một số ít vẫn hỏi đúng, như lượt chấm thứ tám.
- 9 câu về phiên bị hỏi vì app chỉ cho mở phiên trong lượt chủ kho gõ. Không quyền nào gỡ được; danh sách đầu ngày ở mục 6.7 gỡ phần này.

| Quyền | Kit hôm nay | Việc phải làm |
|---|---|---|
| Gộp khi đã ký và xanh; xếp thứ tự gộp | Có tên, có lệnh | Mỗi kho chạy đợt khai cả hai trong bản uỷ quyền |
| Gộp khi ô đỏ đã đỏ sẵn ở nhánh chính | Có khoá bật trong gói đợt, mặc định tắt, chỉ tha ô không bắt buộc | Kho bật nếu muốn. Máy so theo từng ô, chưa so từng bài trong ô |
| Xếp thứ tự lượt máy; thêm lượt chấm | Bộ phát lịch đã xếp lượt; thêm lượt chưa có quyền | Lượt máy: không dựng. Thêm lượt: chờ GS-C1 |
| **Sửa bài kiểm, công cụ kiểm, dòng khai hồ sơ đo giữa hai cổng** | Chưa có tên | Chờ DP14, theo điều kiện dưới đây |
| **Gia hạn giờ chạy** | Có lệnh; máy tự duyệt trong trần | Chờ DP13: thêm trần phút vào giấy. Đã có ca đứng khoảng sáu giờ vì dãy coi số phút cũ là số của chủ kho |
| **Dọn phiên và cây đã gộp** | Có tên, chưa có phép so | Cây: hàng CN1 từ 31/12. Phiên: chờ GS-C5. Phép so cần có: đỉnh nằm trong nhánh chính, cây sạch, không mục cất tạm nào trỏ về nhánh, không phiên hay tiến trình nào đứng trong cây |
| Mở dãy, chuyển hàng, phán quyết chung | Có tên, chưa có lệnh | Lát 2 của bản uỷ quyền; chờ GS-C5 |
| Đổi thứ tự lộ trình | Có tên, chưa có phép so. Gói lộ trình đã tự dời hàng theo chính sách, có hoàn tác | Không dựng |

**Quyền sửa bài kiểm** chỉ nhận khi đủ cả bốn điều; thiếu một điều thì về chủ kho:

1. Tiêu chí đã ký không đổi, và hồ sơ chưa có chữ ký Cổng Bằng chứng.
2. Số ca kiểm không giảm, không thêm chỗ bỏ qua. Máy so được hai điều này; việc một câu kiểm bị viết yếu đi thì máy chưa so được, nên mọi chỗ sửa hiện ở khối «CHƯA duyệt» của thẻ Cổng Bằng chứng.
3. Bản sửa nằm ở commit riêng và được chấm lại. Đường đảo: gỡ đúng commit ấy.
4. Kho đã bật phép chặn PR gỡ bài kiểm. Kho để mức thấp nhất thì chưa được nhận quyền này.

**Kho tự chọn, không vào mặc định:** việc hạ tầng không cần khoá bí mật, đăng nhập hay duyệt bản thật; dọn dữ liệu và container trên máy. Hai việc này gắn với hạ tầng của từng kho.

**Không chuẩn hoá:** đẩy nhánh có tả lỗi chưa chữa. Ở kho công khai, đẩy rồi thì không rút lại được. Quyền ấy chỉ sống ở đợt đã được trao.

**Khoá giữ nguyên ở mọi kho:** vùng cấm của ADR 0030, khoá bí mật, duyệt bản thật, xoá dữ liệu. Trước khi khai quyền nào, kho soát ba điều: nhánh chính có bảo vệ trên GitHub; tệp quyền chặn đọc tệp bí mật và đẩy đè; luật kho không trái luật đợt, ví dụ một bên bảo bật tự gộp còn bên kia cấm. Phần khoá thuộc bộ dựng kho, kit chỉ nêu điều kiện.

### 6.7. Lúc nào gặp chủ kho

- **Đầu ngày,** một danh sách: việc nên mở hôm nay, mỗi việc một dòng kèm điều kiện bắt đầu. Chủ kho gõ một chữ thì mở cả danh sách trong lượt ấy; phiên chưa tới lượt nằm chờ, tốn 0,2–0,3 GB bộ nhớ và không tốn bộ xử lý. Hàng kế của một dãy đã có lời quyết thì dãy tự nhận, như kit đang có.
- **Đang có từ ba việc chờ chủ kho trở lên** thì không đề nghị mở thêm. Con số ba là đề nghị, chưa đo.
- **Lúc chủ kho nói sắp nghỉ,** một danh sách: ký gì ngay, mở phiên nào, trả lời sẵn câu nào. Câu rơi vào 22:00–05:00 chờ trung vị 3 giờ 40 phút; câu ban ngày 12 phút. Ba câu hỏi cho từng chỗ sẽ dừng nằm ở [luật riêng của đợt](../../plans/dot-giam-sat-va-khung-viec-2912/LUAT-rieng.md), mục 32–37; phần cần máy giữ là hàng DP16. Bản đầu của mục này hẹn giờ cứng 22:00; nay đợi lời chủ kho, để không thêm lượt gọi.
- **Ngoài hai lúc ấy,** chỉ gọi khi có cổng, hoặc khi chuỗi việc của mốc bị chặn. Cổng nào trình lên cũng kèm sẵn khuyến nghị.
- App chỉ cho máy mở phiên trong lượt chủ kho gõ. Không tìm đường vòng.

Việc luôn là của chủ kho: danh sách «Vẫn hỏi chủ kho» ở phụ lục A.

## 7. Đổi tài khoản mà không mất việc

### 7.1. Đang mất gì

Đo 22 lần đổi trên một máy, từ 08/09 tới 15/12/2026. Mã, nhánh và hồ sơ không mất, vì chúng nằm trong kho. Thứ mất là đường quay lại.

| Mất gì | Đo được | Kit đã giữ chưa |
|---|---|---|
| Danh sách phiên | Mỗi lần đổi, trung vị 7–8 phiên vừa làm trong ngày biến khỏi thanh bên. Trong 1.320 phiên, không phiên nào từng hiện ở hai tài khoản | Có cho đợt, chưa cho việc ngoài đợt |
| Mạch việc | 15 trong 22 lần, chủ kho phải gõ ít nhất một câu chỉ để nối lại. Tổng 46 câu: 25 câu tìm việc và hỏi hiện trạng, 5 câu nhắc lại vai giám sát, 16 câu dọn phiên cũ | Chưa |
| Câu đang hỏi chủ kho | Có lần phải gõ bốn câu mới tìm lại được một phiên đang chờ ba quyết định | Có cho đợt, chưa cho việc ngoài đợt |
| Lịch hẹn | Một lịch đo hằng tuần mất 11 tuần, không ai biết | Chỉ dựng lại lịch của đợt |
| Cây làm việc | Sau khi đổi, 10 trong 108 phiên mới đứng đúng cây cũ. Có lần nối lại, năm cây của đợt đã mất; phần đã đẩy lên nhánh thì còn | Có cho đợt |
| Thứ sót ở tài khoản cũ | Lịch của một đợt đã đóng tự chạy lại sau bảy ngày, báo đợt ấy «đang chạy», và ghi vào sổ của đợt khác | Chưa |

Riêng đợt: 12 lần bàn giao, 9 lần chạy lại sau 15–62 phút (trung vị 29). Ba lần còn lại đứng từ 12 giờ tới gần 9 ngày; một phần có thể do chủ kho chọn.

**Gốc:** những gì chưa nằm trong kho đang được giữ bằng một nghi thức lúc rời đi. Nghi thức ấy chỉ phủ đợt. Nó cần còn hạn mức, còn thời gian: ở hai lần rời gấp, 5 trong 6 và 4 trong 4 dãy còn dở. Và người rời đi không thấy mình để sót gì, vì tài khoản mới không nhìn được tài khoản cũ.

### 7.2. Chọn lối nào

| Lối | Được | Mất | Kết luận |
|---|---|---|---|
| Làm dày bàn giao lúc đi | Sửa ít nhất | Vẫn là việc phải nhớ; hết hạn mức giữa chừng thì không kịp làm | Chỉ giữ phần dọn |
| Mang nguyên phiên sang tài khoản mới | Giữ trọn mạch nghĩ | Phải đọc lại cả hội thoại: có lần 22 phiên là 10,2 triệu token. Lịch sử đi sang tổ chức khác nên cần chữ chủ kho cho từng phiên | Chỉ cho phiên đang nghĩ dở |
| **Ghi sổ liên tục ở máy, đến nơi mới đọc** | Không cần nghi thức. Phiên chết đột ngột vẫn còn dòng. Dùng được cả khi hết ngữ cảnh hay khởi động lại app | Phải dựng một lần | **Chọn** |

Lệnh mở phiên làm việc sẵn có của kit không thay được. Nó đọc từng kho một, ở thư mục đang đứng: tại một kho, thư mục ấy chậm nhánh chính 2.825 commit và lệnh in ra 100 dòng chờ người. Nó cũng là một lệnh phải nhớ; lần gõ gần nhất tìm thấy là 03/10.

### 7.3. Bảng trả lời hai câu

Phép thử: đăng xuất ngay bây giờ, không bàn giao gì, rồi mở tài khoản khác. Trong một phút có biết mọi việc đang đứng ở đâu không?

```text
Trước khi đổi    Đổi được. Mọi việc đã lưu vào nhánh.
            hay  Khoan đổi: 1 việc còn phần chưa lưu, 1 lượt chấm chạy tới 07:10.

Sau khi đổi      Máy này còn 4 việc dở, 2 câu đang hỏi bạn.
                 Cần bạn   Sửa trang đăng nhập     hỏi từ 24/12            Tiếp việc
                 Cần bạn   Vá thư viện             hỏi từ 24/12            Tiếp việc
                 Dở        Nhập danh sách khách    viết mã, phiên cũ đóng  Tiếp việc
                 Đợt       tháng 12                đã bàn giao             Nối lại
```

Bốn luật:

1. *Dòng gắn với việc, không gắn với phiên.* Nhận dòng theo hồ sơ của việc; chưa có hồ sơ thì theo nhánh. Phiên và cây làm việc chỉ là nơi việc đang đứng. Riêng câu hỏi không thuộc việc nào thì nhận theo phiên đã hỏi.
2. *Ghi ở mỗi lần phiên nghỉ, không ghi lúc rời đi.*
3. *Kit dựng, không soạn.* Bước kế suy ra từ hồ sơ. Từ hội thoại chỉ lấy câu đang hỏi, nguyên văn.
4. *Chữ của phiên cũ chỉ sang tài khoản mới khi chủ kho bấm tiếp đúng việc ấy.*

### 7.4. Tám việc, nằm trong Bước 1 và Bước 2a

Từ 29/12: việc 8 vào hàng DP12. Việc 1 tới 7 chờ GS-C2.

| | Việc | Xong thì thấy gì | Bước | Loại |
|---|---|---|---|---|
| 1 | Dòng gắn với việc | Phiên đóng, đổi tài khoản hay mất cây làm việc thì dòng vẫn còn, tới khi việc gộp, hoặc bị bỏ (hồ sơ ghi bỏ, hay nhánh bị xoá) | 1 | CỘNG |
| 2 | Câu đang hỏi đi theo việc | Câu hỏi cũ hiện ở tài khoản mới, kèm ngày hỏi và các lối trả lời đã nêu | 1 | CỘNG |
| 3 | Hai câu trả lời trên dải | «Đổi được chưa» và «máy này còn gì dở». Không có gì dở thì dải im | 1 | CỘNG |
| 4 | Tiếp việc bằng một chạm | Câu mở đầu soạn sẵn cho phiên mới: hồ sơ, nhánh, câu đang hỏi | 1 | CỘNG |
| 5 | Lịch tự tắt khi đợt đã đóng | Tới giờ mà đợt của nó đã đóng, hoặc đợt đang chạy là đợt khác, thì lịch nói một dòng, tự xoá và không ghi gì | 2a | Vá lỗi |
| 6 | Lịch nào mất thì báo | Lúc nối lại, giám sát nói lịch nào có trên máy mà tài khoản này chưa hẹn; hẹn lại khi chủ kho gật | 2a | CỘNG |
| 7 | Rời đi không để sót | Bàn giao xong, phiên cũ vào nhóm «Đã bàn giao» kèm ngày | 2a | CỘNG |
| 8 | Mở đợt và nối lại thì mở thẳng phiên | Chủ kho gõ lệnh thì các dãy mở ngay trong lượt ấy, không còn nút chờ bấm từng dãy. Giám sát đã làm vậy từ giữa tháng 11; hai lệnh của kit còn ghi cách cũ, và nút ấy không hiện khi điều khiển từ máy khác | 2a | TRỪ |

**Bẫy ở việc 7.** Lưu trữ một phiên thì app mặc định dọn luôn cây làm việc của nó, kể cả tệp không nằm trong git. Vì vậy bàn giao chỉ xếp nhóm; lưu trữ chờ tới khi việc đã gộp.

## 8. Các bước

### Bốn hàng cắt ngày 29/12

Phần sau bảng này là thiết kế gốc theo bước, giữ làm căn cứ cho người dựng. Chỗ nào khác bảng thì theo bảng. Mã GS, DP13 và DP14 là mục chờ điều kiện trong lộ trình.

| Phần của thiết kế | Nay ở đâu |
|---|---|
| Dòng trạng thái, khung mở ra và lệnh xem một việc (Bước 1) | Hàng KV1, đọc thẳng hồ sơ |
| Câu đã xong rời bảng; đợt đứng thì có người được gọi; mở thẳng phiên (Bước 2a) | Hàng DP12 |
| Giấy ở nhánh chính, hạn, câu dừng, trần phút (Bước 2b) | Chờ DP13 |
| Chặn PR đổi quyền ở mọi lối gộp (Bước 2b) | Chờ GS-C8 |
| Quyền sửa bài kiểm với bốn điều kiện (Bước 2b) | Chờ DP14 |
| Thêm lượt chấm quá trần (mục 6.5) | Chờ GS-C1 |
| Sổ, bảng việc ngoài đợt, hai nút «Tiếp việc» và «Đã xong», việc 1–7 ở mục 7.4 | Chờ GS-C2 |
| Kim chỉ nam, nước đi kèm giờ xem lại, chốt lúc giám sát nghỉ | Chờ GS-C3 |
| Danh sách đầu ngày | Chờ GS-C4 |
| Hỏi trước điều đêm nay có thể phải hỏi (mục 6.7) | Hàng DP16, thêm tối 30/12; luật viết tay chạy từ đêm mở đợt |
| Mở dãy, chuyển hàng, phán quyết chung, phép so dọn phiên | Chờ GS-C5 |
| Hai máy chung một bảng (Bước 3) | Chờ GS-C6 |
| Bảng cả đợt, chuông, tên phiên, xếp lượt máy, đổi thứ tự lộ trình | Không dựng: kit hoặc app đã có |

**Cỡ giá mỗi hàng.** Nửa số vòng trước ở kho kit xong trong 11 giờ, chín phần mười trong 22 giờ. Ba vòng gần nhất: làm xong tới ký 47 phút tới 3 giờ 27; ký tới gộp 12–30 phút; gọi người 2–5 lượt; lượt chấm 110–227 nghìn token đầu ra. Từng hàng chưa ước riêng. Mục tiêu gọi người: ba lượt mỗi hàng, ở ba cổng.

**Luật mở chung.** Kho này có luật «giữa hai mốc được một kho nhận tối đa một vòng sửa kit của kit, và chỉ khi chủ kho gọi tên». Chủ kho đã gọi tên cả năm hàng; mở ô nào, lúc nào vẫn là chữ của chủ kho ở Cổng Đáng. «Nhận» là nhánh chính của kho đã cài đúng bản đó. Bản 3.11.0 (cắt 22/12) có một kho nhận ngay trong ngày; kho đang chạy đợt thì tới 29/12 chưa.

**Kho không có sự cố này được gì, mất gì.** Kho không chạy đợt: DP12 và DP15 không đổi gì. KV1 chạm mọi kho: được câu trả lời «đang ở đâu», mất một dòng trên ô gõ, tắt được bằng một khoá.

### Bước 0. Hai phép thử ngoài kit

| | Bản thử Hành trình | Giấy giao việc viết tay |
|---|---|---|
| Phạm vi | Một máy, chỉ đọc, không đụng kit hay kho nào | Một tin gửi giám sát trên một máy. Không thêm quyền mới; dùng lại lời trao ngày 07/12, gồm cấp thêm lượt chấm quá trần |
| Đạt khi | Ba tối liền (đếm lại: 29, 30, 31/12) so từng dòng với hồ sơ thật mà không dòng nào sai, và chủ kho có mở bảng ra xem | Chủ kho phải nhắc không quá 4 câu mỗi ngày, và không lật quá một nước đi |
| Không đạt | Có tối sai, hoặc chủ kho không mở tới: dừng bản thử. KV1 không phụ thuộc nó; chủ kho bỏ điều kiện ấy 29/12 | DP13 và DP14 không vào bản phát hành nào. DP12 và KV1 không phụ thuộc nó |
| Kết quả | **Không đạt, dừng tối 29/12.** Tối 28/12 sai 2 trên 9 dòng, sửa rồi đếm lại; tối 29/12 sai 3 trên 11. Từ 06:00 ngày 27/12 tới lúc dừng, chủ kho không bấm mở bảng lần nào. Không dựng bảng nhiều phiên | **Không đạt ở mức câu nhắc, kết luận sáng 30/12.** Ba ngày đầu là 4, 3 rồi 7 câu, đếm tới 06:55 ngày 30/12; nước đi bị lật: 0. Trong 14 câu ấy, 9 câu hỏi tiến độ (việc của DP15), 2 câu hỏi chung, 3 câu bảo mở hay dọn phiên, không câu nào nhắc lại vai. Ba ngày ấy chưa đổi phiên giám sát lần nào, nên chỗ giấy có thể giúp nhất vẫn chưa được thử |

### Bước 1. Khung cho người chạy một việc

> **Từ 29/12:** hàng KV1 lấy dòng trạng thái, khung mở ra (bốn chặng kèm giờ, không có hai nút) và lệnh xem một việc. Phần còn lại chờ GS-C2.

- **Gói:** `acceptance-gate` (gói lõi), kèm một dòng ghi sổ ở bước mở vòng và lệnh chấm của `feature-loop`. **Loại:** CỘNG, chủ kho phê đích danh ở Cổng Phạm vi.
- **Gồm:** bộ nghe, bộ đọc, sổ, bảng, dải, khung một việc với hai nút «Tiếp việc» và «Đã xong», lệnh xem bằng chữ, việc 1–4 của mục 7.4.
- **Không gồm:** lộ trình, máy, giám sát, chuông.
- **Xong khi:** người mới cài kit đọc được việc của mình tới đâu mà không hỏi.
- **Thử trước tiên,** hai điều quyết định đồng hồ chờ có đúng không:
  - Hook có biết một tin do người gõ hay do phiên khác gửi không? Lịch sử phiên thì có ghi.
  - Câu hỏi chỉ viết thường ở cuối tin thì nhận ra bằng gì?
  - Không trả lời được thì dải chỉ nói «phiên dừng từ mấy giờ» kèm câu cuối, không nói «chờ bạn».
- **Tiêu chí nháp:**
  1. Cài gói, mở phiên ở kho có hồ sơ: dải hiện chặng và «cần bạn» hay «không cần bạn», không phải gõ lệnh nào.
  2. Phiên hỏi bằng một trong bốn cách máy nhận ra (mục 4.8) rồi nghỉ: trong một phút dải đổi sang «cần bạn» kèm giờ hỏi. Người trả lời thì dải đổi lại.
  3. Phiên bị tắt đột ngột: dòng của việc vẫn còn, kèm chặng và câu đang hỏi.
  4. Mở phiên ở tài khoản khác trên cùng máy: bảng có đúng các việc dở và câu đang hỏi. Bấm «Tiếp việc» thì phiên mới đứng đúng nhánh.
  5. Xoá bảng: dựng lại được y nguyên từ sổ và hồ sơ.
  6. Kho chưa dựng kit, hoặc đã tắt bằng khoá: không hiện gì, không ghi gì, các lệnh cũ cho cùng kết quả từng byte.
  7. Chiều đỏ: bỏ dòng «phiên hỏi» trong một bản sao thì phép đo 2 phải đỏ. Chạm một tệp tài liệu thì bảng phải im.
- **Kho không có sự cố này:** được câu trả lời «đang ở đâu» khi mở máy sáng hôm sau, khi hết ngữ cảnh hay app khởi động lại. Mất một dòng trên ô gõ, chỉ ở ba lúc nêu tại mục 4.1.
- **Đường đảo:** một khoá tắt; xoá thư mục sổ là hết dấu.
- **Neo khi mở ô:** `Gốc: crm/_acceptance/tin-hieu-tu-ve-kho/`.

### Bước 2a. Bảng cả đợt

> **Từ 29/12:** danh sách việc chờ và mở thẳng phiên vào hàng DP12. Bảng cả đợt, chuông và tên phiên không dựng. Việc 5–7 ở mục 7.4 chờ GS-C2.

- **Gói:** điều phối. **Loại:** CỘNG kèm TRỪ.
- **Gồm:** khung đợt hiện nay chuyển sang đọc sổ và nở thành bảng năm nhóm; lộ trình và ba chỗ lệch, một dòng Máy, chuông, tên phiên, dòng nhắc phiên nghỉ, việc 5–8 của mục 7.4.
- **Trừ đi:** sổ câu hỏi ghi tay, đổi tên phiên bằng tay, phần chép trạng thái trong nhật ký giám sát, bước bấm nút từng dãy khi mở đợt và khi nối lại.
- **Xong khi:** ở một đợt cùng cỡ, giờ phiên nằm im dưới 13% giờ viết mã. Nền là 26%, 54 trên 204 giờ.
- **Tiêu chí nháp:**
  1. Đợt đang chạy: mọi phiên thợ có dòng, không ai phải khai; so từng dòng với hồ sơ không lệch.
  2. Câu hỏi được trả lời thì rời bảng mà giám sát không phải làm gì.
  3. Lộ trình ở nhánh chính đổi thì bảng đổi theo và nói đang dùng bản nào.
  4. Kho không có lộ trình: bảng chạy đủ, không có đích và ngày.
  5. Lịch của đợt đã đóng tới giờ: nói một dòng, tự xoá, không ghi vào sổ nào.
  6. Chủ kho gõ lệnh nối lại ở tài khoản mới: các dãy cần chạy mở thẳng phiên trong lượt ấy, không nút nào chờ bấm.
- **Đường đảo:** khoá tắt trả về khung đợt hiện nay. Khung ấy giữ lại một bản phát hành rồi mới gỡ.
- **Neo khi mở ô:** `Gốc: delivery-loop/_acceptance/khung-dot-dinh-vi/`; phần đổi tài khoản: `delivery-loop/_acceptance/dieu-phoi-doi-tai-khoan/`.

### Bước 2b. Kim chỉ nam và giấy giao việc

> **Từ 30/12:** giấy chờ DP13, quyền sửa bài kiểm chờ DP14, chặn PR đổi quyền chờ GS-C8. Kim chỉ nam chờ GS-C3, thêm lượt chấm chờ GS-C1, phép so dọn phiên chờ GS-C5.

- **Gói:** điều phối. **Loại:** CỘNG, cần một ADR cho ba quyền mới (mục 6.5, và quyền sửa bài kiểm ở mục 6.6).
- **Gồm:** Kim chỉ nam và sáu nước đi về máy; giấy ở nhánh chính, đọc mỗi lần giám sát thức; ba quyền có tên; phép so cho dọn phiên; trần phút gia hạn trong giấy; trạng thái «đứng, chưa có lý do»; dòng nước đi kèm giờ xem lại; chốt lúc giám sát nghỉ; chỗ chặn lượt chấm quá trần và phép chặn PR đổi giấy ở mọi lối gộp, chỉ bật ở kho có giấy.
- **Trừ đi:** quyền và vai ghi trong sổ luật của đợt. Từ đây chúng chỉ có một chỗ. Khuôn luật của kit cũng thôi liệt «vẫn hỏi» cho quyền kho đã khai.
- **Xong khi:** chủ kho phải nhắc không quá 4 câu mỗi ngày trong một đợt trọn, và không lần nào giám sát hỏi lại một quyền đã trao.
- **Tiêu chí nháp:**
  1. Phiên giám sát mới, ở tài khoản mới, chưa ai nhắc gì: lần thức đầu tiên nói đúng đích, ngân sách và việc đang đứng.
  2. Giấy sửa trên một nhánh chưa gộp thì không đổi gì. PR đổi giấy thì không lối gộp nào của máy gộp được.
  3. Còn việc đứng thiếu cả ba thứ: giám sát bị giữ lại đúng một lần. Không còn thì chốt im.
  4. Cấp thêm lượt chấm: đủ điều kiện thì cấp và ghi dòng trước khi làm. Thiếu bất kỳ điều kiện nào, hoặc hết mức trong giấy, thì từ chối và nói thiếu gì; lượt thứ tư chưa được cấp thì không chạy.
  5. Kim chỉ nam trùng tờ trước thì không đánh thức ai.
  6. Kho không có giấy: đợt chạy như trước, từng byte.
  7. Sửa bài kiểm: đủ bốn điều ở mục 6.6 thì làm, ghi dòng trước, và hiện trên thẻ Cổng Bằng chứng. Bớt một ca, thêm một chỗ bỏ qua, hay kho chưa bật phép chặn gỡ bài kiểm thì từ chối.
  8. Dọn phiên: cây còn việc chưa vào nhánh chính, hoặc còn phiên đứng trong cây, thì từ chối và nói còn gì.
- **Đường đảo:** xoá giấy, hoặc xoá tên quyền, ở nhánh chính.
- **Neo khi mở ô:** `Gốc: delivery-loop/_acceptance/giam-sat-doc-ban-uy-quyen/`.

### Bước 3. Hai máy chung một bảng

> **Từ 29/12:** chờ GS-C6. Hai máy đã nhắn được cho nhau qua bình luận GitHub; bảng chưa đọc kênh ấy.

- **Gói:** điều phối. **Loại:** CỘNG. Mở sau 2a; không cần 2b.
- **Gồm:** mỗi máy gửi một bảng gọn: mã việc, chặng, chờ ai, từ mấy giờ, và một dòng máy. Không kèm chữ trong phiên. Lộ trình không đi qua kênh này, vì hai máy cùng đọc một bản ở nhánh chính.
- **Luật một nhà:** sổ nằm theo máy, còn việc thuộc về điều phối đang giữ nó. Máy khác chạy giúp thì kết quả vẫn ghi về nhà, kèm tên máy đã chạy. Chuyển hẳn thì nhà cũ ghi «đã giao», nhà mới ghi «đã nhận», nên việc không hiện hai lần và không rơi mất.
- **Máy rảnh xin việc,** máy đang xếp hàng chọn việc gửi sang. Không giám sát nào ra lệnh cho máy kia.
- **Chưa chọn:** đường gửi. Bình luận GitHub từng đầy ở 2.500 bình luận.
- **Xong khi:** việc ở máy kia hiện ở đây; mất tin thì nói mất tin, kèm giờ.
- **Đường đảo:** tắt kênh; mỗi máy trở lại bảng của mình.
- **Neo khi mở ô:** `Gốc: delivery-loop/_acceptance/hang-cho-hang-may-kia-tu-vao/`.

### Giá thấy trước

Dự báo, chưa đo. Bảng năm dòng số ghi ở hồ sơ của từng hàng khi mở.

- Lợi: DP12 bớt lượt giám sát tốn cho chuyện đã qua, và bớt những giờ đợt đứng mà không ai biết. DP15 bớt số lần chủ kho phải hỏi tiến độ: 9 trong 14 câu nhắc của ba ngày 27–29/12. KV1 bớt số lần người chạy một việc phải hỏi phiên.
- Giá: KV1 đọc hồ sơ và lịch sử của nó theo nhịp, phải đo ở bước thiết kế.

Điều kiện tin cậy: không hàng nào đổi thành phần của đường ra phán quyết. Nếu mở lại DP14 thì nó cho sửa bài kiểm trong bốn điều kiện, nên răng của nó phải có hai chiều: đủ điều kiện thì cho, thiếu một điều kiện thì từ chối.

## 9. Đo và dừng

| Số | Nền | Đạt | Đo khi |
|---|---|---|---|
| Lần gọi giám sát chỉ vì một đợt giảm tải đã hết | 49 trong 129 lần, 07/12–29/12 | 0 | Sau DP12, một đợt trọn |
| Câu đã xong còn nằm trên bảng của đợt | 2 dòng, sáng 29/12 | 0 | Sau DP12 |
| Câu hỏi về sửa bài kiểm và hồ sơ đo | 15 câu trong bảy đợt, 5 câu đủ điều kiện của quyền | 0 câu mà máy so đủ bốn điều | Nếu DP14 được mở lại |
| Dòng sai trên bảng | Bản phác đầu sai 3 trên 15 dòng. Bản thử sai 2 dòng đêm 26/12 và 3 dòng sáng 27/12; đều đã sửa trước tối thử đầu tiên. Tối 28/12 sai 2 trên 9, tối 29/12 sai 3 trên 11 | 0, ba tối liền | **Không đạt,** dừng tối 29/12 |
| Câu chủ kho phải nhắc giám sát | 137 câu trong mười ngày; đang giảm, hai ngày cuối 6 và 7 câu. So với 6 | ≤ 4 mỗi ngày | **Không đạt:** 4, 3 rồi 7 câu ở ba ngày 27–29/12. Đếm lại sau DP15, một đợt trọn |
| Chỗ dừng đã thấy từ tối mà danh sách trước giờ nghỉ bỏ sót | Viết tay: sai một tối, sót một tối | Không quá 1 trong 10 | Từ đêm mở đợt, mỗi đêm có danh sách |
| Nước đi chủ kho phải lật lại | Chưa đếm | ≤ 1 cho cả giấy | 0 lần, tới sáng 30/12 |
| Việc đứng thiếu cả ba thứ, quá giờ xem lại | Chưa có bảng để đếm | 0 | Khi GS-C3 được dựng |
| Giờ phiên nằm im | 26% giờ viết mã (54 trên 204 giờ) | Dưới 13% | Khi GS-C3 được dựng, một đợt cùng cỡ |
| Câu hỏi bị trôi | Chừng 34 trên 540 | 0 với bốn loại câu máy nhận ra; câu viết thường đếm riêng | Khi GS-C2 được dựng |
| Phút từ lúc đăng nhập tới khi đợt chạy lại | 15–62, trung vị 29 | ≤ 15 | Mỗi lần đổi tài khoản |
| Câu gõ để nối lại sau khi đổi | 46 câu trong 22 lần: 25 tìm việc và hỏi hiện trạng, 16 dọn phiên, 5 nhắc vai | Khi GS-C2 được dựng: hết loại đầu. Nếu DP13 được mở lại: ≤ 1 câu mỗi lần | Mỗi lần đổi |
| Việc dở không hiện trên bảng sau khi đổi | Chưa có bảng để đếm | 0 | Mỗi lần đổi |
| Câu đang hỏi chủ kho bị khuất sau khi đổi, ngoài đợt | 3 việc, nếu đổi ngày 27/12 | 0 | Mỗi lần đổi |
| Lịch mất hoặc sót | 1 mất, 1 sót | 0 | Mỗi lần đổi |

**Dừng khi:**

- Hai phép thử đã dừng theo bảng ở Bước 0, cả hai không đạt. DP15 và DP16 mỗi hàng còn một bài thử giấy riêng, đọc tối 31/12.
- Khi phần đổi tài khoản đã dựng (GS-C2): hai lần đổi tài khoản liên tiếp mà chủ kho vẫn phải gõ câu tìm việc, hoặc có một việc dở không hiện: tắt và gỡ phần ấy, không vá thêm.
- Không chấm giám sát bằng độ bận của máy hay số phiên đang mở.

## 10. Giới hạn, không làm, chỗ dễ hỏng

**Giới hạn**

- Lời chủ kho nói trong phiên mà chưa ai ghi thì máy không thấy.
- Răng của quyền nằm ở lệnh của kit. Giám sát gộp thẳng trên GitHub thì kit không chặn được, và từ 21/12 một đợt đã làm vậy. Kho muốn chặn hẳn thì đặt luật bảo vệ nhánh.
- Lệnh gộp do dãy tự chạy và chuyến gộp chưa chặn PR chạm `governance/`; hồ sơ `pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh` đã để việc ấy ngoài phạm vi. Hôm nay một dãy vẫn gộp được PR đổi quyền. Phần bịt lỗ này chờ GS-C8.
- Câu hỏi chỉ viết thường ở cuối tin thì máy không nhận chắc được. Dải nói «phiên dừng từ mấy giờ» kèm câu cuối.
- Phiên ở kho chưa cài kit chỉ hiện tên, chỗ đứng và câu cuối.
- Sổ theo thư mục cấu hình của Claude Code. Ai đặt thư mục riêng cho từng tài khoản thì mỗi tài khoản có một sổ.
- Phần chưa lưu vào nhánh chỉ có ở máy này. Bảng cảnh báo, không tự lưu hộ.
- Claude Code tự dọn hội thoại cũ hơn 30 ngày. Sổ giữ dòng việc, không giữ hội thoại.
- Kết nối dịch vụ ngoài, trang đã đăng, phiên điều khiển từ xa và phiên trên mây vẫn đi theo tài khoản. Trang chỉ là bản in; bản gốc phải nằm trong kho.
- Bấm một dòng để mở đúng phiên của tài khoản cũ, và để máy tự đổi tên phiên: chưa thử.

**Không làm**

- Không kéo thả để đổi trạng thái.
- Không tự đổi hay xoay vòng tài khoản, không giữ thông tin đăng nhập, không sửa tệp riêng của app.
- Không thêm lệnh phải nhớ, không thêm cổng. Lệnh xem bằng chữ chỉ dành cho nơi không vẽ được khung.

**Để sau:** chi phí từng việc; trang xem trên mạng; máy tự đánh thức phiên. Cái cuối chỉ đỡ thêm chừng hai trong 54 giờ, vì phần lớn thứ được chờ vẫn chưa tới.

**Đã cân và bỏ:** máy chủ chạy nền · cơ sở dữ liệu trên mây · SQLite · để Claude tự viết trạng thái vào sổ (giám sát chỉ ghi nước đi và lý do, qua lệnh) · Python trong kit · đọc lại chữ của phiên để đoán trạng thái · chép lộ trình vào sổ · bảng riêng cho máy · ghi mọi số đo 5 giây vào sổ · để giám sát cấp lượt máy thay bộ phát lịch.

**Chỗ dễ hỏng**

| Có thể hỏng | Rào |
|---|---|
| Đi nhanh mà sai, phải làm lại | Chỉ ghép lên bản đã chấm đạt |
| Mở nhiều hơn số cổng chủ kho ký kịp | Ba việc chờ chủ kho thì dừng mở |
| Ghi lý do cho xong | Lý do phải trỏ tới một việc hoặc một giờ; quá giờ hai lần thì lên chủ kho |
| Đuổi hạn bằng cách nới bộ đo | Tiêu chí không nằm trong quyền nào. Bộ đo chỉ sửa được qua quyền có tên ở mục 6.6: không bớt ca, không thêm chỗ bỏ qua, và lên thẻ Cổng Bằng chứng |
| Bảng sai mà ai cũng tin | Bước khó đảo thì mở hồ sơ thật; bảng nói giờ nghe lần cuối |

## 11. Sổ quyết định

Lời chủ kho, nguyên văn:

| Lúc | Lời | Nghĩa |
|---|---|---|
| 26/12, 21:03 | «Tôi thấy đúng hướng, và thực tế tôi nhận được ý kiến của người dùng khác khi dùng kit là không biết hiện trạng chạy như thế nào» | Phải phục vụ cả người chạy một việc, không chỉ đợt |
| 26/12, 22:16 | «Dựng bản thử» | Mở bản thử, đúng phạm vi ở Bước 0 |
| 27/12, 06:18 | «Gửi đi» | Gửi giám sát một tờ kim chỉ nam. Đã dùng, một tin |
| 27/12, 06:21 | «Đồng ý hướng, tôi muốn đào sâu hơn kiến trúc» | Hướng Kim chỉ nam |
| 27/12, 07:19 | «Nhắn đi» | Nhắn giám sát chọn trước giờ đổi tài khoản. Đã dùng, một tin |
| 27/12, 07:27 | «Trước mắt đồng ý với các kiến trúc đã thảo luận» | Kiến trúc ở mục 3, 4, 5, kể cả lộ trình và máy. Không phải lời duyệt dựng |
| 27/12, 07:59 | «Gửi giấy này» | Giấy viết tay, một máy, tới 24:00 ngày 31/12. Đã dùng, một tin. Thiết kế ở mục 6 chưa có lời đồng ý riêng |
| 27/12, 08:17 | «Hãy phân tích và tạo kế hoạch nâng cấp cho delivery-loop tránh mất theo tài khoản khi đổi?» | Mở phần đổi tài khoản. Thiết kế ở mục 7 chưa có lời đồng ý riêng |
| 27/12, 08:50 | «tôi muốn viết kế hoạch nâng cấp cho Hành Trình, Giấy Giao Việc, dành cho repo delivery loop. Tránh việc đổi tài khoản bị mất» | Tệp này |
| 28/12, tối | «Đếm lại» | Bản thử Hành trình đếm lại ba tối 29, 30, 31/12, vì bảng sai ở lượt đầu; kết luận tối 31/12, không kéo dài thêm |
| 29/12, sáng | «Đưa vào kế hoạch» | Thêm mục 6.6. Chưa phải lời trao quyền hay duyệt dựng |
| 29/12, 07:22 | «Tổng hợp lại các hạng mục trước tôi muốn dựa trên các hạng mục sẽ cắt phạm vi cho đợt thực hiện của delivery-loop mà không chờ đến ngày 31.» | Cắt phạm vi ngay, không chờ hai phép thử kết luận |
| 29/12, 07:30 | «Kiểm lại những gì kit đã có, claude code phiên bản mới nhất đã có trước.» | Soát trước khi cắt: mười sáu hạng mục còn bốn hàng |
| 29/12, 08:05 | «Cắt bốn hàng» | Nhận phạm vi và thứ tự của DP12, KV1, DP13, DP14; bỏ điều kiện «bản thử đạt mới dựng» cho riêng KV1. Chưa phải chữ dựng, chưa phê phần CỘNG |
| 29/12, 09:42 | «Thêm khung rồi gộp» | Khung mở ra của một việc vào KV1, từ 8 lên 10 tiêu chí; gộp PR cắt hàng khi xanh. Lượt cắt đầu bỏ sót khung này mà không nói |
| 29/12, 10:31 | «Soạn hai ô» | Soạn ô của DP12 và KV1. Chưa phải chữ dựng |
| 29/12, 14:19 | «Theo khuyến nghị» | Dựng DP12 ở một phiên riêng · cắt thêm hàng DP15 · KV1 để ngỏ, hỏi một người dùng khác trước |
| 29/12, 17:01 | «Theo khuyến nghị» | Duyệt phạm vi DP12 trọn gói, gồm phần CỘNG `CH2` · một tin nhờ giám sát thử trả lời «tiến độ» theo mẫu của DP15, đọc tối 31/12 |
| 29/12, 17:12 | «Chuẩn bị đợt» | Soạn gói đợt và bảng mốc; DP12 vào nhánh chính rồi thì đẩy, mở PR, gộp khi xanh. Chưa phải lời mở đợt hay duyệt ngày mốc |
| 29/12, 17:59 | «Tối 31/12» | Mở đợt tối 31/12, ở một bản sao riêng của kho kit. Chủ kho tự gõ lệnh mở và mọi chữ dựng |
| 29/12, 18:35 | Không có lời mới; làm theo điều kiện đã hẹn ở Bước 0 | Dừng bản thử Hành trình: có tối sai |
| 30/12, 06:51 | «Sửa ngay» | DP12 sửa luôn hai lỗi mà chính nó gây ra, rồi chấm lại |
| 30/12, sáng | Không có lời mới; làm theo điều kiện đã hẹn ở Bước 0 | DP13 và DP14 rời đợt, sang mục chờ: ngày 29/12 có 7 câu nhắc |
| 30/12, 07:33 | «tôi muốn rõ về phương pháp để có thể giải quyết trong tình huống chờ tôi như quyết trước, chạy và quyết sau» | Đo 23 đêm rồi đề xuất: luật ban đêm và hàng DP16. Chưa phải lời thêm |
| 30/12, tối | «Thêm vào đợt» | Luật ban đêm vào luật riêng của đợt; DP16 vào đợt, đứng sau DP15, Mốc K. Chưa phải chữ dựng |
| 30/12, 21:30 | Ký Cổng Bằng chứng của DP12 | DP12 vào nhánh chính lúc 21:45, nên gói đợt lên kho được |
| 31/12, 08:43 | «Thêm vào đợt» | Hàng CN1 vào đợt, ở dãy hai sau KV1, Mốc K. Chưa phải chữ dựng |

Ý định nền, 21/12, nằm ở [hạt giống điều phối chủ động](../../plans/2026-12-21-hat-giong-dieu-phoi-chu-dong-han-ngan-sach-quyen.md): «Tôi chỉ xuất hiện ở các cổng».

Chưa quyết, và quyết lúc nào:

| Câu | Đề nghị | Quyết ở |
|---|---|---|
| Mở ô nào trước, mốc nào nhận | DP12 trước; KV1 chạy song song được | Cổng Đáng của từng hàng |
| Phê phần CỘNG của từng hàng | Phê | Cổng Phạm vi của từng hàng |
| Giấy nằm ở đâu, tên gì | Như mục 6.2 | Cổng Phạm vi của DP13, nếu mở lại |
| Đưa quyền thêm lượt chấm vào kit không | Chờ số đo trên bản 3.11.0 | Khi GS-C1 chạm ngưỡng |
| Đưa sổ và bảng việc ngoài đợt vào kit không | Chờ một lần đổi tài khoản làm khuất việc | Khi GS-C2 chạm ngưỡng |

Để người dựng quyết: tên tệp và cách xoay sổ, tên khoá tắt, chia mô-đun, cách vẽ thanh thời gian.

## 12. Nối tiếp từ tài khoản khác hoặc máy khác

**Ở máy đang chạy bản thử, tài khoản mới:**

1. Mở phiên ở kho này. Đọc mục 1 và mục 11 của tệp này, rồi ghi nhớ của máy: `~/.claude/projects/<kho này>/memory/ban-thu-hanh-trinh.md`. Danh sách việc mỗi tối đầy đủ nằm ở đó.
2. Thư mục kho trên máy ấy cũ hơn nhánh chính (ngày 27/12: bản 3.9.0, sau 103 commit). Đọc mã và hạt giống bằng `git show origin/main:<đường dẫn>`. Không kéo hay đổi nhánh ở đó khi còn phiên đang chạy, vì skill của chúng nạp từ chính thư mục ấy.
3. Dữ liệu bản thử ở `~/.claude/plugins/data/hanh-trinh-inline/`, ngoài tài khoản nên còn nguyên. Bản thử đã dừng; chủ kho gọi thì mới gắn lại khung, theo `ban-thu/CACH-GAN-LAI.md` trong đó. Câu ngoài đợt còn chờ chủ kho nằm ở `cau-dang-hoi-ngoai-dot.md`, cùng chỗ.
4. Làm đúng việc của ngày trong bảng dưới. Không có lịch tự chạy; buổi tối chủ kho mở phiên.

| Khi nào | Làm gì |
|---|---|
| Tối 31/12 | Đọc bài thử giấy của DP15 và của DP16, theo cách đếm trong ô của từng hàng. Chạy `kien-truc/dem-cau-nhac.py` một lần, lấy số câu hỏi tiến độ mỗi ngày làm nền cho DP15. Ghi số vào `ket-qua-thu.md` |
| Lần đổi tài khoản kế tiếp (dự kiến sáng 28/12) | Đo năm dòng cuối của bảng ở mục 9, ghi vào cùng tệp. Xem giám sát mới có đọc giấy giao việc trước khi ai nhắc không. Thử một lần xem app có mở lại được phiên của tài khoản cũ không |

**Ở máy khác, hoặc sau khi mất máy:** bản thử không còn, và không dựng lại. Năm hàng trong lộ trình và [bản phạm vi 29/12](../../plans/pham-vi-giam-sat-va-khung-viec-2912.md) đủ để làm tiếp; kết quả của hai phép thử nằm ở Bước 0.

Phiên nối tiếp không được tự làm: dựng vào kit, gửi thêm tin cho giám sát, đặt lịch, lưu trữ phiên. Mỗi việc ấy cần một câu của chủ kho; ba tin đã duyệt cho giám sát đều đã gửi.

## 13. Căn cứ và cách đếm

- **Phạm vi số đo:** các phiên trên một máy; máy thứ hai không đọc được. Từ 01/11 cho câu hỏi hiện trạng, từ 07/12 cho đợt, từ 17/12 cho câu nhắc, từ 08/09 cho đổi tài khoản.
- **Câu hỏi hiện trạng, câu bị trôi, câu nhắc:** xếp loại bằng máy theo bộ từ soạn sau khi đọc, rồi đọc tay. Có thể lệch vài câu.
- **Câu nhắc** gồm sáu loại: hỏi tình hình, giục chạy tiếp, hỏi mở được việc gì, nhắc lại vai, bảo dọn, bảo mở việc. Con số 46 lần giục và nền 12 câu mỗi ngày trong tờ giấy đã gửi lấy từ lần đếm đầu, thiếu những câu gõ lúc giám sát đang bận; 137 là lần đếm lại, từ 17/12 tới 08:00 ngày 27/12.
- **46 câu nối lại:** đếm tay trong 310 câu chủ kho gõ ở hai giờ đầu sau mỗi lần đổi, nên là số tối thiểu.
- **Lịch sót ghi vào sổ của đợt khác:** suy từ mã của lần chạy ấy; dòng ghi đã trôi khỏi sổ nên không kiểm lại được.
- **Giờ đợi lượt máy:** dựng lại từ lịch sử phiên, vì đơn xin bị xoá lúc được cấp và sổ đợt không giữ giờ xin. Chỉ ghép được khoảng một nửa số lần cấp. Coi là ước lượng.
- **277 câu hỏi chủ kho (mục 6.6):** đọc từ sổ sự kiện của bảy đợt; kho không giữ sổ câu hỏi và máy thứ hai không đếm được. Tách câu ở cổng bằng từ khoá, rồi xếp loại phần còn lại bằng đọc tay. Lượt đọc thứ hai, không biết cách xếp đầu, trùng 133 trên 171 câu; lệch nhiều nhất giữa lộ trình và sản phẩm. Lời đáp ghép theo giờ gõ.
- **Lượt chấm bốn, năm:** đọc từ hồ sơ của cả kho, gồm việc của máy thứ hai đã gộp.
- **Phiên mới đứng đúng cây cũ:** so thư mục của phiên mở trong ba giờ sau khi đổi với các phiên vừa làm trong ngày.
- **Vì sao năm cây làm việc mất:** chưa xác định. App dọn cây khi lưu trữ phiên là một khả năng.
- **Phép đo đầu tiên của kit về đổi tài khoản,** 11/10: [`ket-qua.md`](../../../_acceptance/dieu-phoi-tho-trong-kit/discovery/do-tai-khoan/ket-qua.md).

Kế hoạch này gom các hạt giống sau; khi một hàng giao xong thì hạt giống tương ứng đóng theo:

| Hạt giống | Đi vào |
|---|---|
| [Yêu cầu cần người trả lời qua sổ](../../plans/2026-12-08-hat-giong-can-nguoi-tra-loi-qua-xong.md), 08/12 | DP12 |
| [Đợt đứng là một trạng thái](../../plans/2026-12-08-hat-giong-dot-dung-la-trang-thai-khong-phai-su-kien.md), 08/12 | DP12 |
| [Mục bấm gộp không đánh thức giám sát](../../plans/2026-12-12-hat-giong-muc-bam-gop-khong-danh-thuc-giam-sat.md), 12/12 | DP12 |
| [Đối soát câu hỏi đang mở và PR](../../plans/2026-11-24-hat-giong-doi-soat-cau-hoi-mo-va-pr.md), 24/11 | DP12 lấy phần câu hỏi; phần PR ở lại hạt giống |
| [Điều phối chủ động: hạn, ngân sách, quyền](../../plans/2026-12-21-hat-giong-dieu-phoi-chu-dong-han-ngan-sach-quyen.md), 21/12 | Phần ngân sách và quyền chờ DP13 và DP14; phần hạn chờ GS-C3, phần lượt chấm chờ GS-C1 |
| [Hiện trạng sau khi đổi tài khoản](../../plans/2026-10-14-hat-giong-hien-trang-sau-doi-tai-khoan.md), 14/10 | Chờ GS-C2 |
| [Uỷ quyền, lát 2](../../plans/2026-11-27-hat-giong-uy-quyen-lat-2.md), 27/11 | Chờ GS-C5 |
| [Kênh liên máy](../../plans/2026-10-13-hat-giong-kenh-lien-may-dieu-phoi.md), 13/10 | Chờ GS-C6 |

Những thứ đã có sẵn, soát ngày 29/12, để người dựng khỏi làm lại: thanh bên của app hiện trạng thái nhiều phiên; danh sách việc và ô bước kế trong phiên; app báo khi phiên chờ người, tự đặt tên phiên, và mở thẳng phiên trong lượt chủ kho gõ; `/goal` giữ một phiên chạy tới khi đạt đích; kit có dải và khung của đợt, dự báo mốc, bàn giao và nối lại đợt, tự duyệt gia hạn trong trần, tự dời hàng của lộ trình theo chính sách, và kênh nhắn giữa hai máy.

Quyết định đã có mà kế hoạch này dựa vào: [ADR 0002](../../adr/0002-human-gate-invocation-lock.md) (chữ quyết của người) · [ADR 0018](../../adr/0018-cong-can-phe-duyet-khong-cam-giu-don-gian.md) (CỘNG cần duyệt) · [ADR 0027](../../adr/0027-bon-chan-cua-mot-quyet-dinh-cua-nguoi.md) (chân định vị trên khung đợt, Bước 2a nối tiếp) · [ADR 0030](../../adr/0030-giam-sat-doc-ban-uy-quyen-cua-kho.md) (bản uỷ quyền).

## Phụ lục A. Khuôn giấy giao việc

Phần đầu cho máy đọc, phần dưới cho giám sát đọc. Số là giá trị đề nghị. Theo thiết kế của DP13, máy chỉ ép hai khoá `expires` và `extra_run_minutes`; các khoá khác giám sát đọc như lời dặn.

```markdown
---
version: 1
dispatch: <tên đợt>
milestone: <mã mốc trong lộ trình>
expires: 2027-01-15T23:59+07:00
review_minutes: 30
extra_grading_rounds: 2        # cho mỗi việc
extra_run_minutes: 60          # tổng phút gia hạn cho mỗi lượt chạy
stop_opening_at_waiting: 3     # số việc đang chờ chủ kho
ask_before: "22:00"
---

# Giấy giao việc cho giám sát đợt <tên đợt>

Giấy này không thêm quyền nào. Quyền nằm ở bản uỷ quyền cạnh tệp này. Lệnh nào của kit còn chặn thì để nguyên, không đi vòng.

## Bạn chịu trách nhiệm
- Chuỗi việc quyết định ngày của mốc vào nhánh chính đúng hạn.
- Không việc nào của mốc đứng mà không ai biết vì sao.

## Ba câu tự hỏi
Khi một việc đổi trạng thái, ít nhất mỗi 30 phút, và trước khi nghỉ:
1. Việc nào đang đứng mà lý do chờ không còn đúng?
2. Máy nào, lượt nào đang trống trong lúc có việc làm được?
3. Việc nào của mốc mở được mà chưa ai mở?

Mỗi việc đứng nhận đúng một trong ba thứ:
- một nước đi, kèm điều mong đợi và giờ xem lại;
- một lý do chờ, trỏ tới một việc hoặc một giờ, kèm giờ xem lại;
- một câu hỏi cho chủ kho, kèm một khuyến nghị.

Chỉ ghi việc mới đứng hoặc đã quá giờ xem lại. Tới giờ mà chưa chuyển thì đổi cách. Hai lần chưa chuyển thì đưa chủ kho.

## Tự làm, báo sau
- Cho phiên làm trước phần không vướng; ghép sẵn lên bản đã chấm đạt.
- Trả lời câu các dãy hỏi. Thiếu căn cứ thì chọn lối ít rủi ro, đảo lại được.
- Gửi lượt nặng sang máy đang rảnh, khi giám sát máy ấy nhận.
- Mọi quyền có tên trong bản uỷ quyền, trong ngân sách ghi ở đầu giấy.

## Vẫn hỏi chủ kho
Mọi cổng · đổi lời đã ký · luật sản phẩm · thêm hay bớt việc của mốc · nới hạn của mốc · gộp khi còn đỏ mà lệnh gộp không tha · chuyển cả một việc sang máy khác · xoá dữ liệu · dừng phiên · đổi tài khoản · việc nào không có đường trả lại.

## Gặp chủ kho
- Đầu ngày: một danh sách việc nên mở, mỗi việc một dòng kèm điều kiện bắt đầu.
- Trước 22:00: hỏi trước điều đêm nay có thể phải hỏi.
- Ngoài hai lúc ấy: chỉ khi có cổng, hoặc khi chuỗi việc của mốc bị chặn.
```

## Phụ lục B. Dòng của Sổ

Mỗi dòng ghi một điều đã xảy ra, không ghi điều suy ra. Mọi dòng có: giờ, kho, việc (hồ sơ; chưa có hồ sơ thì nhánh; câu hỏi không thuộc việc nào thì để trống), phiên, nguồn. Tên trường do người dựng đặt.

| Loại dòng | Khép bằng | Kèm thêm | Ai ghi | Bước |
|---|---|---|---|---|
| Mở việc | Đóng việc | Nhánh, cây làm việc, phiên đang giữ | Bước mở vòng; việc chưa mở vòng thì Bộ nghe | 1 |
| Sang chặng | | Chặng mới | Bộ đọc, từ hồ sơ | 1 |
| Vào lượt chấm | Ra lượt chấm | Lượt mấy, đạt hay không, máy nào | Lệnh chấm | 1 |
| Hỏi chủ kho | Một trong các lối ra ở mục 4.3 | Nguyên câu hỏi và các lối đã nêu | Bộ nghe | 1 |
| Phiên nghỉ | Phiên chạy tiếp | Lý do, nếu ghi được | Bộ nghe | 1 |
| Thẻ đã gửi | Chữ ký | Cổng nào | Lệnh dựng thẻ | 1 |
| Còn phần chưa lưu vào nhánh | Đã lưu | Số tệp | Bộ đọc | 1 |
| Lộ trình đổi bản | | Bản nào | Bộ đọc | 2a |
| Máy đổi mức | Về mức thường | Bắt đầu đợi, được cấp, nhả lượt; hãm quá một phút; hạn mức qua mỗi 5 điểm; đĩa qua ngưỡng | Bộ đọc | 2a |
| Lý do phải chờ | Hết lý do, hoặc quá giờ xem lại | Chờ việc nào hay giờ nào, xem lại lúc nào | Giám sát, qua lệnh | 2a |
| Kim chỉ nam đổi nước đi | | Nước đi, hạn kế | Kim chỉ nam | 2b |
| Nước đi | Đã chuyển, hoặc quá giờ xem lại | Mong gì, xem lại lúc nào | Giám sát, qua lệnh | 2b |
| Dừng giấy | | Câu chủ kho nói | Giám sát, qua lệnh | 2b |

Cặp nào chưa khép thì còn nằm trên bảng. Nhờ vậy không câu nào trôi.
