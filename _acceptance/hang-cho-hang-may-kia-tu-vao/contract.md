---
schema_version: 1
feature: Trong một đợt Điều phối – Thợ, hàng khai «sau» trỏ tới một hàng không thuộc đợt được bộ phát lịch giao ngay khi hàng kia đã vào nhánh chính của kho, không cần giám sát thêm tay; «sau» trỏ tới mã không có ở đâu thì vẫn chờ kèm cờ vàng như trước
slug: hang-cho-hang-may-kia-tu-vao
owner: phanlemanh@gmail.com
risk_tier: T2               # vật chạm: plugins/dispatch/scripts/lich.mjs · phat-lich.mjs · một tệp ca — KHÔNG khớp t3_paths
surfaces: [cli]
status: machine-cleared
design_doc: docs/superpowers/specs/2026-12-11-hang-cho-hang-may-kia-tu-vao-design.md
approved_by: Manh Phan
approved_at: 2026-12-11
---

# Acceptance Contract: hang-cho-hang-may-kia-tu-vao

## Context

Gốc: `_acceptance/hang-cho-hang-may-kia-tu-vao/opportunity.md` (ô Cổng Đáng đã quyết `build`, chủ kho 11/12) · hàng NM1 của
`docs/plans/lo-trinh-kit.json` · bản phạm vi `docs/plans/pham-vi-nhieu-may-gop-chung-1012.md` (mục NM1, mã `PT1`).

**Cơn đau:** hàng khai «sau» trỏ ra ngoài đợt thì bộ phát lịch chờ mãi kèm cờ vàng, nên kho đứng sau không đưa hàng ấy vào
đợt mà dặn giám sát thêm tay khi hàng kia gộp — hồ sơ gốc ghi 14 lần thêm tay trong ba ngày, bảy hàng chỉ sống bằng lời dặn.

**Người hưởng:** phiên giám sát của máy đứng dưới (thôi thêm hàng tay), và chủ kho (thôi gặp hàng đứng vì không ai thêm).

**Cân trên mọi kho (luật 26/09):** đợt không khai «sau» ra ngoài đợt — không lệnh git thêm, không byte nào đổi (AC-4). Đợt có
— hàng sau được giao ở nhịp kế khi bản kéo của bộ phát lịch thấy hàng trên đã gộp; điều duy nhất đổi là một trạng thái hôm
nay là ngõ cụt. Cờ vàng `sau_khong_co` giữ cho tham chiếu không có ở đâu (AC-3). Không khoá cấu hình, không cờ lệnh, không
dữ liệu đổi dạng; thư mục đợt của bản gói cũ đọc được (AC-5). Đường đảo: bỏ «sau» khỏi hàng và thêm tay như hôm nay.

## Criteria

- **AC-1** — Given một đợt mở từ gói, dãy P2 có hàng `b` (đã quyết build) khai `sau: [REF]` với REF không phải mã hay slug của hàng nào trong đợt, và `origin/main` của kho git của ca có hồ sơ của hàng ngoài đợt ở trạng thái đã thông — bốn hàng viết trước: (a) REF là slug, hợp đồng `signed-off` · (b) REF là slug, `machine-cleared` · (c) REF là slug, hồ sơ hạng T1 `draft` · (d) REF là mã của một hàng trong tệp lộ trình mà nguồn hàng của đợt trỏ tới, hợp đồng của slug hàng ấy `machine-cleared` trên nhánh chính, When bộ phát lịch chạy một nhịp, Then `tiep/P2.json` ghi `hang: "b"`, `moi: true`, không có `sau_khong_co`, và sổ sự kiện có đúng một dòng `hang-ke` của P2 mang `hang: "b"`.
- **AC-2** — Given cùng đợt và hàng ngoài đợt CÓ thật mà chưa vào nhánh chính — bốn hàng viết trước: (a) hợp đồng trên nhánh chính ở `approved` · (b) ở `verified` · (c) nhánh chính chỉ có ô cơ hội của slug ấy · (d) REF là mã của tệp lộ trình nguồn hàng mà slug của nó chưa có hồ sơ trên nhánh chính, When bộ phát lịch chạy một nhịp, Then P2 không được giao (`hang: null`, `cho: "phu-thuoc"`) và `tiep/P2.json` không có `sau_khong_co`; và When `origin/main` tiến tới một commit thật đưa hợp đồng ấy sang `machine-cleared`, Then nhịp kế giao `b`, dòng `hang-ke` giao `b` mang giờ của chính nhịp ấy (đồng hồ giả), và không nhịp nào trước đó giao `b`.
- **AC-3** — Given REF không có ở đâu hoặc hàng ấy đã đóng — tám hàng viết trước: (a) slug không có hồ sơ trên nhánh chính và không có trong lộ trình · (b) mã không có trong lộ trình và không ô nào mang nó · (c) chuỗi `../x` · (d) chuỗi `a b` · (e) đợt không khai nguồn hàng và REF là mã CÓ trong tệp lộ trình của kho mà chưa có ô trên nhánh chính · (f) mã mà hai ô trên nhánh chính cùng mang, không có trong lộ trình nguồn hàng · (g) slug có ô trên nhánh chính quyết `kill`, chưa có hợp đồng đã thông · (h) slug có ô `stage: archived`, When nhịp chạy bằng bản gói ở gốc vòng (commit `7a55b5921` ghim trong tệp ca, `git archive` trọn `plugins/dispatch`; tệp chọn hàng của bản ấy phải KHÁC bản cây, không thì ca đỏ) và bằng bản gói của cây trên hai đợt mẫu giống nhau, Then `tiep/P2.json` và dòng `hang-ke` bằng nhau TỪNG BYTE giữa hai bản và mang `cho: "phu-thuoc"`, `sau_khong_co: ["b→REF"]`; lý do chờ đọc bằng `hangKeTuTiep` chứa «sau trỏ hàng không có: b→REF»; ở hàng (c)(d) bản cây không gọi lệnh git nào có chuỗi REF trong đối số; số hàng đạt = 8.
- **AC-4** — Given đợt mẫu không có «sau» nào trỏ ra ngoài đợt (hàng `b` sau hàng `a` trong đợt, hàng `c` không «sau»), kịch bản cố định bằng đồng hồ giả: nhịp, `origin/main` nhận hợp đồng `machine-cleared` của `a`, nhịp, nhịp, When chạy cùng kịch bản bằng bản gói ở gốc vòng (commit ghim của AC-3) và bằng bản gói của cây, Then sổ sự kiện, `trang-thai.json` và mọi tệp `tiep/*.json` sau từng nhịp bằng nhau TỪNG BYTE giữa hai bản (đường tạm thay bằng nhãn), và danh sách lệnh git mà hai bản gọi qua `io` bằng nhau.
- **AC-5** — Given thư mục đợt do bản gói ở gốc vòng dựng và đã chạy một nhịp bằng bản ấy (hàng `b` khai `sau` một slug ngoài đợt đã thông trên nhánh chính, nên `tiep/P2.json` đang mang `sau_khong_co`) — hai hàng viết trước: (a) đợt mở từ gói, có `goc_kho` · (b) đợt dựng tay, không `nguon_goi`, không `nguon_hang`, When bản gói của cây chạy nhịp kế trên CHÍNH thư mục ấy, Then nhịp không ném lỗi, `b` được giao và `tiep/P2.json` thôi mang `sau_khong_co`.
- **AC-6** — Given hàng `b` khai nhiều «sau» trộn trong đợt và ngoài đợt — năm hàng viết trước: (a) [`a` trong đợt chưa gộp, X ngoài đợt đã thông] → chờ · (b) [`a` đã gộp, Y ngoài đợt chưa gộp] → chờ, không `sau_khong_co` · (c) [`a` đã gộp, X đã thông] → giao · (d) [X đã thông, Z không có ở đâu] → chờ, `sau_khong_co: ["b→Z"]` · (e) REF trùng slug của hàng `a` trong đợt (chưa gộp) MÀ nhánh chính có hồ sơ `machine-cleared` cùng tên → chờ (hàng trong đợt thắng), When nhịp chạy, Then kết quả của từng hàng đúng như ghi.

## Coverage

Ma trận viết trước (`morphological-scan`, preset test-matrix). Chân sản phẩm: bộ chọn hàng và bộ phát lịch đang có
[SUY-TỪ-REPO: plugins/dispatch/scripts/lich.mjs] [SUY-TỪ-REPO: plugins/dispatch/scripts/phat-lich.mjs], bộ tra lộ trình
[SUY-TỪ-REPO: plugins/dispatch/scripts/nguon-hang.mjs] và mục NM1 của bản phạm vi
[SUY-TỪ-REPO: docs/plans/pham-vi-nhieu-may-gop-chung-1012.md]. Chân ngành: phụ thuộc giữa việc ở hai hệ lập lịch
[NGÀNH: GitHub Actions `needs` chỉ trong một workflow, phụ thuộc chéo qua `workflow_run` · Jenkins «Build after other
projects are built»] — phụ thuộc ra ngoài phạm vi lịch được tra trên trạng thái của hệ kia, không sao chép vào lịch; chỗ
hỏng kinh điển là tham chiếu mồ côi chờ mãi (AC-3) và hai tên trùng nhau (AC-6e).

Trục A × B — nơi tham chiếu «sau» trỏ tới × trạng thái trên nhánh chính:

| Tham chiếu × trạng thái | đã thông | có thật, chưa gộp | không có ở đâu |
|---|---|---|---|
| hàng trong đợt | giao — hành vi cũ, AC-4 | chờ — hành vi cũ, AC-4, AC-6a | — (đã trong đợt thì có) |
| slug ngoài đợt | giao — AC-1 abc | chờ, không cờ — AC-2 abc | chờ + cờ vàng — AC-3a · đã đóng (kill, lưu kho) AC-3gh |
| mã lộ trình nguồn hàng | giao — AC-1d | chờ, không cờ — AC-2d | chờ + cờ vàng — AC-3b |
| mã chỉ có trên ô nhánh chính | giao — AC-1e | chờ, không cờ (cùng nhánh mã với AC-2c) | trùng hai ô — AC-3f · chưa có ô — AC-3e |
| chuỗi không phải mã/slug | — | — | chờ + cờ vàng, không git — AC-3c |

Trục phụ:

| Trục | Giá trị | AC |
|---|---|---|
| Số «sau» của hàng | một · nhiều, trộn trong và ngoài đợt | AC-1…AC-3 · AC-6 |
| Trùng tên | tham chiếu khớp hàng trong đợt và hồ sơ trên nhánh chính | AC-6e |
| Đợt | mở từ gói, có nguồn hàng · không nguồn hàng · dựng tay | AC-1, AC-2 · AC-3d · AC-5b |
| Bản gói đã chạy thư mục đợt | cây · gốc vòng rồi cây | AC-1…AC-4, AC-6 · AC-5 |
| Thời điểm | nhánh chính chưa có · tiến tới đã thông giữa hai nhịp | AC-2 |

Thước CE: bảng trục chính 15 ô, 12 ô có nghĩa, mỗi ô trỏ một AC. Ô Later/Never: hàng ngoài đợt thuộc KHO khác · hợp đồng tự khai
park ngoài ô cơ hội · chữ trên bảng đợt — xem Out of scope và Notes.

## Đường đo

Ngưỡng của ô cơ hội đọc từ thư mục đợt (sổ sự kiện, `tiep/<dãy>.json`), không dựng phép đo mới:

- «"sau" trỏ hàng ngoài đợt đã vào nhánh chính → được giao ở nhịp kế» — dòng `hang-ke` giao hàng sau trong sổ đợt · AC-1, AC-2
  bảo đảm (AC-2 ghim «nhịp kế» bằng đồng hồ giả).
- «chưa vào nhánh chính → chưa giao (đối chứng)» — `tiep/<dãy>.json` mang `cho: "phu-thuoc"` · AC-2.
- «không có ở đâu → vẫn chờ kèm cờ vàng như bản trước» — `sau_khong_co` của `tiep/<dãy>.json` · AC-3.
- «đợt không khai "sau" ra ngoài → lịch không đổi byte» — ca đo của AC-4; không có số đọc ở đợt thật.
- «thư mục đợt mở bằng bản gói cũ vẫn đọc được» — ca đo của AC-5.
- Thước sau của bản phạm vi «phút từ lúc hàng đứng trên gộp tới lúc hàng dưới được giao» — giờ dòng `hang-ke` trừ giờ commit
  gộp trên nhánh chính, đọc tay; vòng này không thêm lệnh đếm. «0 lần thêm tay» do giám sát của đợt kế đếm ở `BAO-CAO.md`.

## Out of scope

- Hàng ngoài đợt thuộc một KHO khác — bộ phát lịch chỉ kéo nhánh chính của kho của đợt.
- Chữ «đang chờ hàng ngoài đợt» trên bảng đợt và khung trạng thái (`bang.mjs` là vùng NM8, `khung.mjs` ngoài vùng).
- Lệnh đếm phút gộp→giao — là một lệnh mới (CỘNG); số đọc được bằng tay từ sổ và lịch sử git.
- Lưu đệm kết quả tra giữa các nhịp — thêm khoá vào `trang-thai.json`.
- Đổi số phiên bản, ghim lại hồ sơ cũ (luật riêng của đợt, mục 9, 10).

## Notes

- **Giới hạn đã biết — «nhịp kế» tính từ bản kéo của bộ phát lịch:** bộ phát lịch kéo nhánh chính mỗi 5 phút và bỏ lượt
  kéo khi khoá chấm đang giữ, nên hàng sau có thể được giao muộn hơn lúc gộp thật một chu kỳ kéo hay một lượt chấm.
- **Giới hạn đã biết — mã chưa có ô trên nhánh chính, hay trùng hai ô:** mã của lộ trình khác mà hàng chưa có ô trên
  nhánh chính, và mã do hai ô cùng mang, chờ kèm cờ vàng như «không có ở đâu» (hàng sau vẫn chờ đúng; khai «sau» bằng slug
  thì tránh được). Ngưỡng mở lại: ≥1 lần giám sát của một đợt thật phải đổi mã thành slug để hàng sau được giao.
- Ngoại lệ luật chiều rộng (b): vòng NM1 là một trong năm vòng sửa kit sau Mốc E mà chủ kho gọi tên ở đợt
  `nhieu-may-buoc-2-1112` (luật riêng của đợt, mục 6) — chờ chủ kho xác nhận trong câu duyệt Cổng Phạm vi.
- Tệp thiết kế và kế hoạch ở `docs/superpowers/` khai thêm vào vùng của hàng bằng `hang vung` (luật riêng mục 14).
- Ngoài-1 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Nếu một ô đã dừng hoặc tạm gác được ghi theo kiểu khác thường (có nháy, viết hoa), hệ thống vẫn coi hàng đó là còn sống. Hàng đứng sau sẽ chờ im lặng, không có cờ vàng báo. Hôm nay các ô do kit tạo chưa ghi theo kiểu đó nên chưa ai gặp. — `plugins/dispatch/scripts/phat-lich.mjs`
- Ngoài-2 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Phần kiểm tra tự động chỉ thử với ô viết giản lược, chưa thử với ô đúng dạng kit sinh ra có kèm chú thích. Nếu sau này ai đó sửa nhầm cách đọc ô, kiểm tra vẫn báo xanh trong khi hàng đã dừng có thể mất cờ báo. — `tests/dieu-phoi/hang-cho-hang-may-kia-tu-vao.test.mjs`
- Ngoài-3 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Trường hợp hàng đứng sau khai bằng mã mà chỉ có ô cơ hội của hàng kia trên nhánh chính, chưa gộp, chưa có ca kiểm tra riêng. Nếu có lỗi, hàng đứng sau có thể bị cờ vàng sai hoặc được giao sớm hơn lúc hàng kia gộp. — `tests/dieu-phoi/hang-cho-hang-may-kia-tu-vao.test.mjs`
- Ngoài-1 (máy định tuyến 2026-12-11, đề xuất S4 known-limits): Phần kiểm tra tự động cho trường hợp hợp đồng đã ký đang lấy trạng thái từ chính nơi nó đang kiểm. Nếu sau này ai đó đổi thứ tự trong danh sách trạng thái, ca này có thể âm thầm thành bản sao của ca khác mà vẫn báo xanh. Hiện tại hàng đứng sau vẫn được giao đúng. — `tests/dieu-phoi/hang-cho-hang-may-kia-tu-vao.test.mjs`
