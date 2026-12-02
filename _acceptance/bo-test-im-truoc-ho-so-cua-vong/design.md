# Thiết kế — bộ test im trước hồ sơ của vòng (`bo-test-im-truoc-ho-so-cua-vong`, hàng TC9)

## Vấn đề, đo lại 02/12

Bốn ca của bộ test kho kit chạy `recheck-evidence.cjs` trên MỌI `evidence-report.md` thật dưới `_acceptance/`:

| Ca | Tệp | Cách quét |
|---|---|---|
| JR11b | `tests/scripts/core-untouched.test.mjs` | `assertCorpus` của `tests/scripts/mirror-sync-grandfather.mjs` |
| DV4a | `tests/scripts/premerge-repin.test.mjs` | cùng `assertCorpus` (không phải sửa tệp này) |
| L05 | `tests/scripts/lan-status-not-run.test.mjs` | `quetKho` trên cây thật và trên bản sao cây |
| HK-AC7 | `tests/scripts/hskt.test.mjs` | chạy bản đột biến của L05, ghim thông điệp «(release-2-0-0)» |

Lượt chấm S4 chạy bộ test trên cây có báo cáo của lượt trước. Báo cáo ấy là đầu vào của lượt kế, nên lượt kế đổi kết
quả khi vật không đổi.

**Đã dựng lại cả ba ca gốc (luật đợt mục 7).** Hai worktree tạm từ lịch sử hồ sơ neo `anh-ui-check-tren-the-ky`:

- `38cd5ec8` (lượt chấm 1, chưa có báo cáo): JR11b PASS · L05 PASS («256 hồ sơ, 0 vi phạm»).
- `1b38a2ca` (lượt chấm 2; báo cáo PASS của lượt 1 đã vào cây ở `d160afb5`, hợp đồng `implemented`): JR11b FAIL «hồ sơ đỏ
  NGOÀI danh sách grandfather — …: anh-ui-check-tren-the-ky» · L05 FAIL «lượt bản base hoá đỏ trên hồ sơ ĐÃ KÝ:
  anh-ui-check-tren-the-ky» · HK-AC7 FAIL «L05 mutant: exit 1, «L05 lượt bản base hoá đỏ … anh-ui-check-tren-the-ky»».

Cả ba ca đỏ vì một lẽ: hồ sơ ở trạng thái `implemented` mang báo cáo của lượt trước. Lời của sổ quyết định
(`d-20261130T164316Z-15`) đúng — báo cáo ấy có dòng verifier trỏ khoá cấu hình không có.

**Đường bắt lỗi hiện có không chạy trước chữ ký.** Chạy `pre-merge-check.sh --base cb0306df` trên `1b38a2ca`:
hồ sơ neo chỉ nhận «VIOLATION: verdict PASS but human_signoff is empty» — bước kiểm lại bằng chứng chạy sau `continue`
ở dòng 1520 nên không bao giờ tới hồ sơ chưa ký. Nếu chỉ loại hồ sơ khỏi bộ test thì lỗi verifier chỉ lộ SAU chữ ký.

## Lựa chọn

**Lọc theo TRẠNG THÁI hợp đồng, không theo nhánh git.** Bài quét bỏ qua báo cáo của hồ sơ mà hợp đồng ở `draft`,
`approved` hay `implemented`. Ở ba trạng thái ấy báo cáo trên đĩa, nếu có, là báo cáo của một lượt chấm cũ: S4 chỉ chạy
khi hợp đồng `implemented` và ghi báo cáo mới đè lên cái cũ; báo cáo hiện hành đi cùng `verified`, `machine-cleared`,
`signed-off`, `da-cham-boi-thuc-te`. Trạng thái lạ hay hợp đồng vắng thì vẫn quét (hành vi cũ).

Hệ quả, theo từng lúc bộ test chạy:

| Lúc chạy | Hồ sơ của vòng | Bài quét |
|---|---|---|
| Đường nền S1 | `draft`, chưa báo cáo | không có gì để quét — như cũ |
| Lượt chấm N ≥ 2 | `implemented`, báo cáo lượt N−1 | bỏ qua — lượt N không đổi theo lượt N−1 |
| CI trên PR sau lượt PASS (bước PR-SAN-SANG, trước thẻ) | `verified` hay `machine-cleared` | quét — lỗi báo cáo lộ TRƯỚC chữ ký |
| CI trên PR sau chữ ký, nhánh chính sau gộp | `signed-off` | quét — như cũ |
| Chiến dịch ghim lại | các hồ sơ đã ký | quét — như cũ |

Chỗ bắt lỗi của chính hồ sơ trước Cổng Bằng chứng là bộ test chạy trên PR khi hồ sơ đã `verified`/`machine-cleared`:
PR-SAN-SANG đẩy nhánh trước khi dựng thẻ, và luật đợt mục 25 đòi CI xanh trước Cổng Bằng chứng.

Một vị từ, một chỗ: hàm `baoCaoCuCuaVong(root)` cùng hằng `TRANG_THAI_BAO_CAO_CU` sống ở
`tests/scripts/mirror-sync-grandfather.mjs` (tệp đã giữ `recheckCorpus`). `recheckCorpus` (JR11b, DV4a) và `quetKho`
của L05 (cây thật và bản sao) gọi nó. Mỗi lần bỏ qua in một dòng tên hồ sơ và trạng thái, để bộ lọc hỏng không trông y
hệt một lượt sạch. Bộ lọc hồ sơ khép của L05 giữ nguyên từng ký tự (HK-AC7 ghim nó làm điểm đột biến).

## Lối đã loại

- **Lọc theo nhánh git** (hồ sơ có tệp đổi giữa merge-base với nhánh chính và cây). Trên một nhánh ghim lại nhiều hồ sơ
  nó bỏ qua đúng những hồ sơ cần quét; và nó vẫn bỏ qua hồ sơ của vòng sau lượt PASS, nên lỗi lộ sau chữ ký.
- **Khoá «chỉ trước khi gộp»** (một khoá bộ test mới chạy quét trọn, tắt trong lượt chấm). Là CỘNG (luật đợt mục 5) và
  cần sửa `.github/workflows/` — vùng cấm của đợt; lối trạng thái cho cùng kết quả mà không thêm khoá nào.
- **Truyền tên hồ sơ đang chấm từ S4** (biến môi trường do `s4-args.mjs` đặt). Chạm vùng TC7, và luật đợt mục 11: lượt
  chấm chạy bản đã cài nên đợt này không hưởng; trạng thái hợp đồng là vật máy giữ sẵn có.
- **Cho `pre-merge-check.sh` kiểm lại bằng chứng của hồ sơ chưa ký.** Chạm đường T3, ngoài vùng; để hạt giống.

## Cân trên mọi kho (luật 26/09)

Vòng chỉ sửa bộ test của chính kho kit; không tệp nào của `plugins/` đổi. Kho tiêu thụ không được gì, không mất gì —
không nhận gì qua thẻ. Kho kit: 0 hồ sơ trên `main` hôm nay có báo cáo ở trạng thái `draft`/`approved`/`implemented`
(đo: 251 `signed-off`, 7 `machine-cleared`, 2 `verified`, 1 `da-cham-boi-thuc-te`), nên trên `main` bộ test quét đúng tập
như trước.

## Đặc tả UX

Bỏ — vòng không chạm mặt người nhìn (dòng `descope` ở sổ).
