# Việc chờ của giám sát báo đúng — kế hoạch dựng

> Thực thi tuần tự trong phiên của vòng (superpowers:executing-plans), từng task một. T2: không dừng duyệt kế hoạch.

**Goal:** danh sách việc chờ chỉ còn việc chưa xong mà giám sát làm được, và có một việc khi đợt đứng thật.

**Architecture:** mỗi nguồn việc chờ tự nói «còn chưa xong» và «của ai» ở `viec-cho.mjs`; đợt đứng là một trạng thái do bộ
phát lịch giữ trong `trang-thai.json`, không phải một biến cố trong sổ. Ghi thêm, không đổi dạng dữ liệu cũ.

**Tech Stack:** Node ESM không phụ thuộc ngoài, `node:test`, git thật trong kho tạm.

**Spec:** `docs/superpowers/specs/2026-12-29-viec-cho-bao-dung-design.md` · hợp đồng và phép đo:
`_acceptance/viec-cho-bao-dung/{contract.md,evals.yaml}`. Số hàng ma trận, tên mutant và thông điệp ghim lấy từ `evals.yaml`,
không chép lại ở đây.

## Global Constraints

- Đường dẫn ngắn tính từ `plugins/dispatch/scripts/`. `dot.mjs`, `hinh-dang.mjs`, `cau-hinh.mjs` có bản chép ở
  `plugins/acceptance-gate/scripts/hop-thu/`, phải bằng từng byte: sửa gốc rồi chép.
- Ca đỏ commit trước vật. Mỗi mutant tiêm vào bản sao trọn gói; tiêm không áp được là đỏ.
- Ngưỡng `suc_khoe.dot_dung_phut`: mặc định 20, số dương. Trần cộng mỗi nhịp: 120 giây.
- Không đổi: cách đo tải, tên hành động `mo-chip`, phép đếm hộp quyết định, đường `tin XONG` cho yêu cầu cũ.
- Chuỗi mà ca phá thử cũ tìm trong mã phải còn nguyên; bài kiểm cũ chỉ sửa đúng danh sách ở mục Notes của hợp đồng.
- Không tên máy, tên tài khoản, mã phiên hay tên kho tiêu thụ trong tệp nào. Mỗi lượt kiểm tối đa ba tiến trình, kèm `nice`.

## Review Focus

- Mã hồ sơ gõ sai ở câu hỏi: dạng lạ (`../x`) bị từ chối, không ghi gì; hồ sơ chưa có thì câu ở lại tới khi có lệnh đóng (Task 4).
- Nhãn giờ trông như ngày (`cong-pham-vi 2`, bộ đọc giờ của Node nhận được): vẫn phải ra giờ thật (Task 6).
- `dot_dung` hỏng hay thiếu số trong trạng thái cũ: mở quãng mới, không ra NaN và không im mãi (Task 3).
- Đồng hồ máy lùi giữa hai nhịp: cộng 0, không trừ (Task 3).
- Đóng một câu hai lần, hay câu đã được trả lời qua giám sát: không đè lời đã có, thoát 0 (Task 2).

---

### Task 1: Ca đỏ và lệnh đo

**Files:** Create `tests/dieu-phoi/viec-cho-bao-dung.test.mjs`, `_acceptance/viec-cho-bao-dung/rang/{chay.sh,bo-dieu-phoi.sh}`.
**Phục vụ:** E1–E11 · `independent: false` · **Kiểm:** `bash _acceptance/viec-cho-bao-dung/rang/chay.sh VB-<n>`.

**Produces:** tên ca «VB-<n> …»; bộ dựng dùng chung trong tệp: `khoDot(tuyChon)` mở đợt bằng lệnh thật,
`cli(cwd, doiSo, {goi, ms})` chạy lệnh thật dưới đồng hồ giả nạp trước qua `--import`, `nhip(goi, dot, so)` chạy `motNhip` thật
dưới cùng đồng hồ.

- [ ] Viết mười ca theo `evals.yaml`, thêm năm ca ở Review Focus vào ca sở hữu (tên cùng tiền tố `VB-<n> `).
- [ ] `chay.sh`: thiếu dòng «ok … - VB-<n> » là đỏ; dòng mang `# SKIP`/`# TODO` là đỏ kèm «không đọc được ở đây».
- [ ] `bo-dieu-phoi.sh`: ba tiến trình; đếm dòng ca, so với mốc đếm ở gốc vòng ghi trong tệp; dòng cuối theo E11.
- [ ] Chạy: cả mười đỏ, mỗi ca đỏ vì đúng «chiều đỏ» của nó, không vì hạ tầng. Commit.

### Task 2: Mỗi nguồn tự nói «của ai» (CH1, CH4, CH6, đường đo)

**Files:** Modify `viec-cho.mjs`, `danh-thuc.mjs`, `phat-lich.mjs` (dòng `giam-tai`, `suKienDem`), `ghi.mjs`, `yeu-cau.mjs`,
`dieu-phoi.mjs`, `mau/LUAT.md`. **Phục vụ:** E1, E5, E6 · `independent: false`.

**Produces:** mục việc chờ thêm khoá `con` (loại con, vắng khi không có); `loaiViec(v): string` xuất từ `viec-cho.mjs`;
`danhThuc(...).viec: string[]`; `dongCauCanNguoi(cwd, ma): string` xuất từ `ghi.mjs`, lệnh con `yeu-cau-xong <mã>`.

- [ ] Giảm tải: dòng sổ `can_phan: false`; `viecCho` bỏ mọi dòng `giam-tai`, kể cả dòng cũ. → VB-1 xanh.
- [ ] Nút gộp: `viecCho` bỏ tệp `bam-gop`; dòng `cho-nguoi` của `bam-gop` và `can-nguoi` mang `can_phan: false`. → VB-6 xanh.
- [ ] Câu cần người: việc chờ chỉ khi tới sau lần thức; lệnh đóng ghi đúng `{ket_qua, boi, luc}`, chỉ nhận câu `can-nguoi` của
      chính dãy, có trả lời rồi thì không đè; `yeu-cau can-nguoi` in lệnh đóng ở dòng hai. → VB-5 xanh. Commit.

### Task 3: Đợt đứng thật (CH2)

**Files:** Modify `phat-lich.mjs` (`capPhat`, `motNhip`), `may.mjs`, `cau-hinh.mjs`, `hinh-dang.mjs`, `viec-cho.mjs`, `README.md`; chép
hai tệp sang `hop-thu/`. **Phục vụ:** E2, E3 · `independent: false`.

**Produces:** `chuMaySong(ten = 's4'): object|null` ở `may.mjs`, chỉ đọc, `thuHoiMayChet` dùng cùng phép xét; `capPhat` trả
`{ hangCho, nangCho }` với `nangCho: [{phien, loai, thieu}]` là đơn nặng còn chờ, trừ đơn ghim chưa tới lượt gộp;
`xetDotDung(cu, dauVao): object|null` ở `phat-lich.mjs`, thuần; khoá trạng thái `dot_dung: {tu, dem_giay, ly_do, bao_luc}`.

- [ ] Kiểm hình dạng và mặc định của ngưỡng.
- [ ] Quãng mở khi đủ ba điều, pha `dang-chay`, không chờ đặt lại hạn mức; thiếu một điều ở một nhịp thì khoá vắng.
- [ ] Tới ngưỡng: `bao_luc` và đúng một dòng sổ `dot-dung`; `viecCho` đọc trạng thái, bỏ dòng sổ cùng loại. → VB-2, VB-3 xanh. Commit.

### Task 4: Câu hỏi mang tên hồ sơ (CH3)

**Files:** Modify `hoi.mjs`, `dieu-phoi.mjs`, `commands/resume.md` bước 6, `README.md`. **Phục vụ:** E4 · `independent: true`.

**Produces:** `ghiHoi(thuMuc, {cau, phien, hoSo, nowMs})`; `hoSoDaKy(thuMuc, slug): boolean` (một bản đã thông là đủ, xét worktree
mọi dãy và gốc kho); cờ `hoi --ho-so <slug>`.

- [ ] `hoiMo` bỏ câu có `ho_so_da_ky: false` khi hồ sơ đã ký; câu không mang khoá thì như cũ. → VB-4 xanh. Commit.

### Task 5: Dòng tin quá hạn kèm lệnh đóng (CH5)

**Files:** Modify `dieu-phoi.mjs` (`dongTin`). **Phục vụ:** E7 · `independent: true`.

- [ ] Nối ` · đóng: <lệnh>` ở cuối dòng; giữa hai dãy thì ` · chạy ở <dãy>` đứng trước. Hỏi thì `XONG <mã> '<câu trả lời>'`,
      giao thì `XONG <mã> --vat '<vật>'`, giám sát gửi thì `HUỶ <mã> '<lý do>'`. Đường dẫn qua `nhayDoiSo`. → VB-7 xanh. Commit.

### Task 6: Giờ xin, và dòng nào cũng có giờ (CH8)

**Files:** Modify `dot.mjs` (chép sang `hop-thu/`), `ghi.mjs`, `may-phu.mjs`, `hang.mjs`. **Phục vụ:** E9 · `independent: true`.

- [ ] `ghiSuKien` chỉ giữ `luc` là chuỗi ISO đầy đủ đọc được; khác thế dùng giờ hiện tại. Nhãn trùng tệp sang `luc_xet`.
- [ ] Dòng `xin-luot` ghi ngay sau tệp đơn, ở cả lệnh xin và lượt xếp lại. → VB-9 xanh. Commit.

### Task 7: Mở thẳng phiên (CH7)

**Files:** Modify `commands/open.md`, `commands/resume.md`, `mau/LUAT.md`, `README.md`, `tiep-tuc.mjs`. **Phục vụ:** E8 · `independent: true`.

- [ ] Phiên giám sát mở phiên từng dãy `mo-chip` bằng công cụ mở phiên của app, mỗi dãy một worktree riêng, kèm nguyên văn
      `ghi_danh`; đường lùi in lời ghi danh và số dãy còn chờ, cùng một bước. → VB-8 xanh. Commit.

### Task 8: Đọc thư mục cũ, trọn bộ, ghi chú phát hành

**Files:** Modify các bài kiểm cũ ở mục Notes của hợp đồng, `CHANGELOG.md`. **Phục vụ:** E10, E11 · `independent: false`.

- [ ] VB-10 xanh cả hai chiều; sửa đúng các bài kiểm cũ đã nêu tên, mỗi bài một câu vì sao.
- [ ] `bash _acceptance/viec-cho-bao-dung/rang/bo-dieu-phoi.sh` xanh, sau khi đọc khoá máy của đợt đang chạy. Commit.
