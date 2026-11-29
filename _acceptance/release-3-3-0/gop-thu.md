# Gộp thử — 2026-11-29 (không chạy lượt rà; đo vì sao)

Chủ kho duyệt ở Cổng Phạm vi (Hỏi-3): bỏ lượt rà bộ kiểm trên commit gộp thử khi cây gộp thử trùng byte cây đã chấm.
Lượt đo dài đã dùng: 2/4 (làn ghim lại, lượt chấm 1). Bước này không tốn lượt nào.

Đo ngày 29/11, sau lượt chấm 1, trên đầu nhánh `efc1055d`:

- Nhánh chính `origin/main` là `9a3a1ef8` (gốc nhánh mốc). Nó chưa tiến từ lúc mở vòng nên vẫn là TỔ TIÊN của đầu nhánh.
  `git merge-tree --write-tree origin/main HEAD` cho cây `9ed2494a`, trùng byte cây đầu nhánh: gộp không thêm tệp nào.
- Cây đã chấm là cây của `ad9f45cc`. Từ đó tới đầu nhánh đổi đúng chín tệp, đều do bước ghi bằng chứng sau lượt chấm:
  - `CHANGELOG.md`: một câu về `_acceptance/config.yaml`, sửa theo phiếu chưa đạt của hội đồng E8. Tệp nằm trong
    `t1_skip_globs`, nên bằng chứng không hoá cũ (dòng sổ d-20261129T134736Z-19).
  - `docs/research/known-limits-ledger.tsv`: một hàng sổ giới hạn.
  - Bảy tệp của `_acceptance/release-3-3-0/`: hợp đồng sang `verified` kèm dòng Ngoài-1 ở Notes, sổ quyết định, báo
    cáo bằng chứng, tệp phát hiện, sổ chạy, tệp args, báo cáo token.

  Không tệp nào dưới `plugins/`, `tests/` hay `tools/` đổi.
- Chạy lại trên đầu nhánh ba phép đo đọc đúng các tệp vừa đổi:
  - Vùng 3 của suite plugins (có ca P179 đọc sổ giới hạn) thoát 0, «all plugin tests passed».
  - `product-map.mjs --check` thoát 0.
  - `pre-merge-check.sh . --base origin/main` thoát 0, «clean». Hồ sơ mốc được đọc là xanh-sạch làn V vì mục ngoài hợp
    đồng duy nhất đã có đường định tuyến trong sổ. Mốc vẫn trình Cổng Bằng chứng: việc gắn thẻ và tạo bản phát hành là
    KHÓ-ĐẢO, và đề bài đòi chủ kho ký.

Phần chưa đo ở máy này là trọn mười một lệnh suite trên cây đầu nhánh. Cây đã chấm thì đã đo ở lượt chấm 1, cả mười
một thoát 0. CI của PR mốc chạy trọn bộ kiểm trên chính bản gộp của PR, và job `tests` trên commit gộp chạy lại lần nữa
trước khi gắn thẻ. Nếu nhánh chính tiến thêm trước khi gộp thì phải đo lại mục này.
