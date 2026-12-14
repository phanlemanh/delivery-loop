---
schema_version: 1
slug: phat-lich-chet-co-nguoi-thay
feature: Bộ phát lịch chết giữa hai lần thức thì máy tự thấy và dựng lại một lần — không chờ giám sát tình cờ chạy tiep-tuc, không để luật bằng lời trong sổ của giám sát làm răng
owner: phanlemanh@gmail.com
stage: decided                # discovery | decided | archived
decision: park         # build | iterate | park | kill — người ký Cổng 0 điền
decided_by: Phan Le Manh
decided_at: 2026-12-14T07:35:05Z     # ISO UTC — chủ kho gõ «Theo khuyến nghị» cho phiếu Cổng Đáng năm ô ở phiên mở ô 14/12, máy chép
prototype:
  base_commit:     # điểm cắt nhánh proto khỏi nhánh chính — guard diffBase khi keep
  disposition:     # keep | archive
---

# Cơ hội: bộ phát lịch chết phải có người thấy

**Mở:** 2026-12-14, chủ kho gọi tên «mở ô cho việc 5» sau bản đối chiếu 12 issue mở với v3.8.0 (việc 5 trong năm việc:
#138 mục 11). Bản đối chiếu khuyên vào hạt giống trước vì mới một ca; ô mở theo lời chủ kho và khai thẳng số đo nhỏ ở
dưới — Cổng Đáng có lối park về hạt giống.

## Vấn đề & ai gặp

Gốc: onehub-inventory/_acceptance/e2e-main-het-gio/

Vì sao: 12/12 (đợt studio, kit 3.7.0), bộ phát lịch của đợt chết khoảng 10:09 giờ VN, trùng lúc tiến trình Claude Code
của phiên giám sát khởi động lại khi nén ngữ cảnh. Sổ của giám sát (`.acceptance-runs/dieu-phoi-studio/LUAT.md` dòng 507,
ngoài git) ghi: đơn xin khoá `s4` của PR #217 — hồ sơ `e2e-main-het-gio`, dãy A — gửi 10:25:35 «nằm chờ ~3 phút không ai
cấp», tới khi giám sát tự chạy `tiep-tuc` lúc 10:28 và bộ phát lịch chạy lại (sự kiện `chay` pid 99578, 03:28:02Z; khoá cấp
03:28:03Z — nhãn sự kiện ghi `them-can`, hàng đầu dãy A, là lỗi nhãn #138 mục 18 chứ không phải hồ sơ khác). Ghi chép
lỗi kit của đợt (`loi-kit-2026-12-12.md` mục D1) đã đối chiếu mã: kit khởi bộ phát lịch đúng cách, cái giết nó là app.

**Người trả giá: chủ kho, qua đường găng và qua một luật bằng lời.** Số đo trên ca này NHỎ: 19′ không bộ cấp khoá nào
sống (10:09–10:28), nhưng 12′ đầu khoá `s4` vẫn do dãy L giữ hợp lệ, nên đúng một đơn trả giá ~3′. Cái giá lớn hơn là hình
dạng của nghiệm hôm ấy: giám sát tự ghi vào sổ «từ nay sau mỗi lần phiên khởi động lại, G chạy tiep-tuc dạng đầy đủ và
kiểm tiến trình phat-lich.mjs» — một bất biến sống trong đầu một phiên LLM, đúng thứ hiến pháp kit cấm làm nghiệm
(dặn-bằng-lời). Và theo K8, *hệ thống chết* là một trong hai loại tự sinh việc — «thử lại MỘT lần» — nhưng không gì trong
kit phát hiện được bộ phát lịch chết để thử lại.

| Ngả | Đo được | Chỗ trong mã ở v3.8.0 (`5c653064`) | Issue |
|---|---|---|---|
| **Lệnh đánh thức 30′ không xét bộ phát lịch còn sống** | 12/12: 19′ không ai cấp khoá, 1 đơn `s4` chờ ~3′; chỉ phát hiện vì giám sát tình cờ đọc `trang-thai.json` | `plugins/dispatch/scripts/danh-thuc.mjs:17-35` — chỉ đọc việc chờ và nhịp của giám sát; không gọi `pidSong`. Đơn chưa trả lời có đếm là việc chờ (`viec-cho.mjs:31`), nhưng nếu giám sát vừa thức dưới 40′ thì kết luận `khong`; khi nhắn thì lời nhắn không nói bộ phát lịch đã chết | #138 mục 11 |
| **Bộ phát lịch chết không để dấu** | `phat-lich.log` 0 byte suốt đợt; tiến trình bị giết từ ngoài nên không có sự kiện `dung` | `plugins/dispatch/scripts/dieu-phoi.mjs:127-137` `chayPhatLich` — `detached` + `unref`, log đổ vào tệp; chỉ `chan-doan.mjs:61` và chính `chayPhatLich` đọc `pidSong` (`dieu-phoi.mjs:95`) | #138 mục 11 |

Đường dựng lại đã có: `tiep-tuc` gọi `chay(cwd)` ở cả dạng `--nhe` (`tiep-tuc.mjs:197`; CLI truyền `chayPhatLich`,
`dieu-phoi.mjs:433`). Thiếu là không gì GỌI nó khi bộ phát lịch chết giữa hai lần thức — nghiệm nhỏ nhất có thể chỉ là
một lần đọc `pidSong` ở lệnh đánh thức.

## Giả định chốt sinh tử

| # | Giả định | Nếu sai thì | Phép thử rẻ nhất | Trạng thái |
|---|---|---|---|---|
| 1 | Bộ phát lịch chết chỉ vì app dọn tiến trình con của phiên — lệnh đánh thức 30′ (chạy ở phiên lịch ngắn, khác phiên giám sát) còn sống để thấy | cùng cú dọn giết cả nguồn phát hiện; phải ra ngoài app (`launchd`, `setsid`) | trong một đợt thử: nén ngữ cảnh phiên giám sát, kiểm cái gì còn sống | Chưa thử |
| 2 | Tự dựng lại MỘT lần ở lệnh đánh thức không đẻ hai bộ phát lịch chạy song song (`pidSong` đọc tệp pid đủ tin) | hai bộ cấp cùng một khoá | ca đỏ: hai lệnh đánh thức chạy sát nhau khi bộ phát lịch đã chết — đếm tiến trình | Chưa thử |
| 3 | Lớp này lặp ở đợt khác chứ không chỉ một ca | ô là phanh xả vào sổ — đúng bệnh luật «ô chỉ mở khi có neo ngoài» chặn | đếm sự kiện `chay` không đi kèm `dung` hay lệnh mở đợt trên sổ sự kiện các đợt đã đóng của các kho | Chưa thử |

## Ngưỡng chết / ngưỡng UAT

- Câu hỏi phép đo trả lời: khi bộ phát lịch chết giữa hai lần thức mà còn đơn chờ cấp, máy có tự thấy và dựng lại một lần trong một chu kỳ đánh thức, không cần giám sát hay người gõ gì không?
- Kết quả nào là SỐNG: ca dựng lại 12/12 (giết bộ phát lịch, một đơn `s4` chờ) → lần đánh thức kế dựng lại và đơn được cấp; ca đối chứng bộ phát lịch còn sống → lệnh đánh thức im như hôm nay; luật bằng lời ở sổ giám sát gỡ được
- Kết quả nào là CHẾT: giả định 3 đếm ra 0 ca nữa trên các đợt đã đóng — park về hạt giống; hoặc giả định 1 sai và nghiệm buộc kit chạy dịch vụ nền ngoài app
- Timebox: 2026-12-21 — một tuần cho phép đếm giả định 3 trước; đếm ra 0 ca nữa thì park về hạt giống

## Kết quả prototype

Chưa dựng.

## Nguồn ngoài & phạm vi kế thừa

| Món vật liệu | Nguồn (đường dẫn/tên gói) | Phân loại | Kế thừa? | Người ký |
|---|---|---|---|---|
| Ca thật 12/12 | kho `onehub-inventory`: hồ sơ `_acceptance/e2e-main-het-gio/`; `.acceptance-runs/dieu-phoi-studio/` (`LUAT.md` dòng 507, `su-kien.jsonl` 03:21:38Z–03:28:03Z, `loi-kit-2026-12-12.md` mục D1) — thư mục đợt ngoài git | bằng chứng thực địa | có | — |
| Hồ sơ đã ký dạy lệnh đánh thức đọc nhịp giám sát | kho này, `_acceptance/danh-thuc-doc-nhip-dung-ma/` | tiền lệ thiết kế | có | — |
| Issue | `phanlemanh/delivery-loop` #138 mục 11 | đề bài | có | — |

## Cổng 0

- **decision = park** Căn cứ: chủ kho gõ «Theo khuyến nghị» cho phiếu Cổng Đáng năm ô ở phiên mở ô 14/12, máy chép — mới một ca, giá đo được ~3′. Ý sống tiếp ở hạt giống `docs/plans/2026-12-14-hat-giong-phat-lich-chet-co-nguoi-thay.md`, ngưỡng mở lại: ≥1 ca nữa trên sổ sự kiện của bất kỳ đợt nào.
  và K8 thiếu răng cho «hệ thống chết». Lối park: chuyển thành hạt giống với ngưỡng «≥1 ca nữa trên sổ sự kiện của bất kỳ
  đợt nào» (giả định 3 là phép đếm).
- **disposition** — không áp: chưa dựng prototype.
- **Ngưỡng chốt cùng lúc ký:** đã gỡ tiền tố `[đề xuất]`, giữ nguyên chữ và số ở section Ngưỡng.

## Thước đo thành công → ứng viên criterion

- Ca dựng lại: bộ phát lịch bị giết, còn đơn chờ → đỏ (không ai dựng) trên bản trước vòng, xanh (dựng lại một lần, đơn
  được cấp) trên bản sau vòng.
- Ca đối chứng: bộ phát lịch sống → lệnh đánh thức cho đúng kết quả như bản trước vòng.
- Ca hai lệnh đánh thức sát nhau → đúng một tiến trình bộ phát lịch.

## Out of scope từ khám phá

- Không chạy bộ phát lịch dưới `launchd` hay dịch vụ nền ngoài app trừ khi giả định 1 sai — đó là bề mặt mới (CỘNG).
- Không sửa nhãn khoá rơi về hàng đầu dãy (#138 mục 18) — chỉ ghi để người đọc sổ sự kiện khỏi lạc.
- Không đổi cách app dọn tiến trình con khi nén ngữ cảnh — ngoài kit.
