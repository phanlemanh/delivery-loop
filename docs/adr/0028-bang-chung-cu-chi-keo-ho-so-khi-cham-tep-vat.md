# ADR 0028 — Luật bằng chứng cũ chỉ kéo hồ sơ vào xét khi PR chạm tệp vật

*2026-10-31 · hồ sơ `chi-tep-vat-keo-xet-lai` (issue #468) · chủ kho duyệt ở Cổng Phạm vi, Hỏi-1 «áp cho mọi kho».*

AC-3 của hồ sơ `stale-theo-diff-pr` (1.39.2) cố ý để «chạm hồ sơ thì bị soi lại»: PR đang đổi một hồ sơ phải mang
bằng chứng tươi. Ở kho crm, lý do ấy đổ giá sai chỗ: hai việc dọn chữ (lùi timebox ở 52 hồ sơ, chốt ngưỡng ở 51)
kéo **111 hồ sơ** phải ghim lại — khoảng 1 098 lệnh eval, ước 13 giờ máy — dù `verified_commit` không ghim hai tệp
được sửa và `stale_files` vốn đã loại `_acceptance/**`. Từ bản này, RIÊNG luật bằng chứng cũ của
`scripts/pre-merge-check.sh` đọc vị từ mới `slug_vat_in_diff`: hồ sơ chỉ vào xét khi PR đổi một **tệp vật** của
nó. Tệp chữ được liệt đích danh trong khối `TEP-CHU-HO-SO` của `lib/evidence-core.cjs` — đúng `opportunity.md` và
`decisions.jsonl` ở gốc thư mục hồ sơ, TRỪ khi `paths` của một eval phủ chúng; mọi tệp khác (kể cả tệp lạ, tệp
thư mục con trùng tên) là vật, và không phân được thì cũng là vật. Hồ sơ bỏ qua in một dòng NOTE đích danh (luật
«cắt phải thấy được» của ADR 0010). `slug_in_diff` KHÔNG đổi: gap-probe, soi lại (ADR 0010), chữ ký mới trong
diff, cửa veto ghi-ngược và chưa-arm vẫn xét hồ sơ có tệp bất kỳ trong diff.

**Đánh đổi, khai thẳng:** một PR vừa đổi mã mà hồ sơ X đo, vừa chỉ sửa tệp chữ của X, nay không bắt X — y như PR
đổi mã đó mà không chạm X, chỗ ADR 0010 đã chấp nhận cho hồ sơ ngoài diff. Lối khoá bật theo lựa chọn (kho khác
không đổi byte nào) đã cân và bị loại ở Cổng Phạm vi: kho vấp sau phải tự tìm ra khoá.

**Trigger mở lại / đảo:** (a) một hồ sơ gộp với mã trôi mà lẽ ra luật cũ bắt, và PR ấy chỉ sửa tệp chữ của nó →
cân thêm khoá bật theo lựa chọn; (b) kho nào vấp một tệp chữ khác của khuôn kit (gap-probe.md, usage-report.md …)
→ thêm vào khối `TEP-CHU-HO-SO`, không thêm danh sách thứ hai.

## Sửa 2026-11-28 — PR chạm `paths` của hồ sơ cùng tệp chữ của nó thì xét lại (hồ sơ `va-loi-dot-nen`, C8 nửa hẹp)

Ngưỡng mở lại (a) ở trên đã chạm: ở crm (commit gộp `74a29a68`) và ở một kho tiêu thụ khác, một PR vừa sửa tệp chữ của
hồ sơ đã ký vừa đổi tệp mà `paths` của chính hồ sơ ấy khai, và hồ sơ được miễn xét. Dòng NOTE của nhánh tệp chữ hứa
«đổi … tệp eval trỏ tới — thì xét lại như thường» mà bộ phân tệp không làm, vì nó chỉ nhìn tệp dưới thư mục hồ sơ.
Từ bản này `phanTepHoSo` coi mọi tệp NGOÀI thư mục hồ sơ mà một mục `paths` của hồ sơ phủ — kể cả tệp dưới
`_acceptance/` ngoài hồ sơ như `_acceptance/config.yaml` (chủ kho chọn lối A ở Cổng Phạm vi của vòng) — là đổi vật, và
hồ sơ đi lại nhánh xét như trước #468. Không thêm khoá bật theo lựa chọn: đo lịch sử từ 01/11, lần gộp bị kéo vào xét là
kit 0/57 · Inventory 0/117 · crm 1/19 (7 hồ sơ, một lần gộp) · một kho riêng tư 1/199. Phép «bằng chứng cũ» vẫn bỏ qua
tệp `_acceptance/**` (`stale_files`), nên hồ sơ bị kéo chỉ vì tệp dưới `_acceptance/` được xét mà không thành VIOLATION
ở phép ấy — số 7 là chặn trên của chi phí. Hồ sơ không có tệp nào trong diff vẫn không bị đụng (STALE-DIFF-SCOPE-GUARD,
nửa rộng — thiết kế «ghim lại theo mốc»). Đoạn quyết định ở trên giữ nguyên; mục này không viết lại lịch sử.
