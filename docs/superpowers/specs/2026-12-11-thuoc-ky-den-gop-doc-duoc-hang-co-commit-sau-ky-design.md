# Thước «ký → gộp» đọc được hàng có commit sau chữ ký — thiết kế

Hồ sơ: `_acceptance/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky/` · hàng NM10 của `docs/plans/lo-trinh-kit.json` ·
issue 128 của kho kit. Hạng T2.

## Vấn đề

`soDoGop` (`plugins/dispatch/scripts/do-gop.mjs`) tìm commit gộp mang chữ ký vào nhánh chính bằng

```
git rev-list --first-parent --reverse --ancestry-path <commit ký>..<nhánh chính>
```

rồi lấy phần tử đầu nằm trên lối cha-đầu của nhánh chính. Với `--first-parent`, phép duyệt không đi qua cha thứ hai của
commit gộp. Commit ký ở nhánh phụ chỉ nối được tới lối cha-đầu khi chính nó là cha thứ hai của commit gộp, tức khi nó là
đỉnh nhánh lúc gộp. Nhánh có bất kỳ commit nào sau chữ ký thì câu trả rỗng, và cả bốn số (`ky_luc`, `gop_luc`,
`ky_den_gop_phut`, `gop_vao_nhanh`) thành `null`. Commit sau chữ ký có thể là ghim lại, kéo nhánh chính vào nhánh, hay cập
nhật bằng chứng. Hàng rơi vào `chua_do` của lệnh đếm, nên thước chỉ còn đọc được các hàng nhanh. Ở một kho tiêu thụ thước
rỗng phần lớn hồ sơ đã gộp, và trung vị đọc được thấp hơn nhiều so với trung vị tính tay (số đo ở issue 128).

## Cách sửa

Câu tìm hậu duệ đổi thành

```
git rev-list --topo-order --reverse --ancestry-path <commit ký>..<nhánh chính>
```

và giữ nguyên bước lọc: phần tử đầu nằm trên lối cha-đầu (`chaDau`). Mọi phần khác của hàm giữ nguyên: cách tìm commit ký,
nhận diện ký thẳng trên nhánh chính (squash, commit thẳng), cách đếm lần gộp nhánh chính vào nhánh.

**Vì sao thêm `--topo-order` chứ không chỉ bỏ `--first-parent` như issue đề nghị.** Không có `--topo-order`, `rev-list` duyệt
theo giờ commit. Một commit trên lối cha-đầu nằm sau commit gộp mà mang giờ sớm hơn (đẩy bản đã rebase, đồng hồ máy lệch)
có thể được in trước commit gộp, và bước lọc chọn nó. Đã thử trên kho dựng: chỉ bỏ `--first-parent` thì giờ gộp ra commit
13:00 nằm SAU commit gộp 15:03. Thêm `--topo-order` thì cha luôn đứng trước con trong danh sách đảo, nên phần tử đầu thuộc
lối cha-đầu là commit gộp đầu tiên mang chữ ký vào. Đây là AC-6.

**Giữ chuỗi hai nhát tiêm cũ.** `tests/dieu-phoi/ky-den-gop-mutants.test.mjs` (ngoài vùng của hàng) tiêm vào hai chuỗi của
`do-gop.mjs`: `['rev-list', '--first-parent', nhanh]` và `.find((x) => chaDau.has(x));`. Vật giữ nguyên cả hai chuỗi, nên
tệp ca ấy không phải sửa.

## Hành vi theo hình dạng lịch sử

| Hình dạng | Trước | Sau |
|---|---|---|
| ký là đỉnh nhánh lúc gộp, gộp `--no-ff` | đủ số | đủ số, bằng từng byte (AC-3) |
| hồ sơ đã lên nhánh chính từ trước giờ ký | đủ số | đủ số, bằng từng byte (AC-3) |
| gộp squash / ký thẳng trên nhánh chính | `ky_luc` null, có `gop_luc` | như cũ (AC-3) |
| commit thường sau chữ ký | rỗng | đủ số (AC-1) |
| kéo nhánh chính vào nhánh sau chữ ký | rỗng | đủ số, `gop_vao_nhanh` đếm cả lần sau chữ ký (AC-2) |
| ký rồi chưa gộp | rỗng | rỗng (AC-4) |
| nhánh gộp sớm trước chữ ký, gộp lại sau chữ ký | rỗng | giờ gộp là lần mang chữ ký (AC-5) |
| giờ commit trên nhánh chính lệch | — | chọn theo đồ thị (AC-6) |

Bộ phát lịch ghi số đo vào dòng `hang-gop` bằng chính hàm này, và lệnh đếm đọc dòng ấy. Lệnh đếm không đổi. Hàng có commit
sau chữ ký thôi rơi vào `chua_do` và vào mẫu số của trung vị (AC-7).

## Không làm

- Không tính lại sổ của đợt đã chạy. Dòng `hang-gop` cũ giữ nguyên; số mới chỉ có ở hàng gộp sau khi kho cài bản này.
- Không đổi định nghĩa giờ ký (commit đầu tiên đưa trạng thái sang đã thông) hay giờ gộp. Không đo được giờ ký của PR gộp
  squash — như cũ.
- Không đổi lệnh đếm (`dem.mjs`), không thêm khoá cấu hình hay cờ lệnh (luật riêng của đợt).

## Kiểm

Một tệp ca, `tests/dieu-phoi/thuoc-ky-den-gop-doc-duoc-hang-co-commit-sau-ky.test.mjs`. Mọi kho là kho git thật do mã dựng
trong lượt, với giờ commit đặt tay: kho trần làm `origin`, bản clone đẩy lên rồi kéo về để có `origin/main`. Số kỳ vọng tính
tay từ giờ đã đặt. Tên ca mở đầu bằng mã tiêu chí. Mỗi ca «-do» chạy chính hàm kiểm trên bản sao trọn `plugins/dispatch`
bị tiêm đúng một chỗ. Ca chỉ tính sau khi bản lành xanh trên cùng kho, bước tiêm đã đổi tệp, và thông điệp đúng lỗi được
tiêm. AC-3 so bản cây với bản gốc vòng `65b4ce4a1` (`git archive … plugins/dispatch`, trọn thư mục; sha ghim trong tệp ca).
