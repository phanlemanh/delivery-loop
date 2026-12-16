# Hạt giống — lưới trước khi đẩy khoá mọi trạng thái của hồ sơ làn V trước lượt chấm đạt

**Ngày:** 2026-12-16 · **Gốc:** `_acceptance/release-3-9-0/` — lượt chấm 1 (REJECT) và lần đẩy tay `7e9f23e03..6c0e93fe0`
ngày 16/12 · **Trạng thái:** SỔ, không phải ô. Chỉ thành ô khi có neo ngoài (luật 18/09) hoặc chủ kho gọi tên.
**Chân VC8 (cơ học, KHÔNG phải neo):** `_acceptance/o-chi-mo-khi-co-neo-ngoai/` trích lại tệp này.

## 1. Người dùng gặp gì

Chủ kho bị gọi giữa đoạn máy để tự gõ `git push --no-verify`. Đó là một lượt gọi người ngoài thiết kế, ở một hồ sơ đi
làn V, tức hồ sơ được thiết kế để không gọi ai cho tới Cổng Bằng chứng.

## 2. Vì sao kẹt

Ba luật đúng khi đứng riêng, nhưng ghép lại thì không còn lối đi:

- **Móc trước khi đẩy** (lưới trước-gộp chạy trên cây sắp đẩy) chặn mọi trạng thái đã commit của một hồ sơ làn V
  trước lượt chấm đạt:
  - `approved` mà nhánh có đổi mã → «chưa arm cổng»;
  - `implemented` chưa có báo cáo;
  - `implemented` có báo cáo REJECT.
- **Thẻ Cổng Bằng chứng** của hồ sơ `implemented` đòi một lượt CI đọc trên đúng `verified_commit` (khoá `ci_run`, do
  `doc-ci.mjs` ghi). CI chỉ chạy khi commit đã lên nhánh.
- **Ca soát chung P161** (vùng 2) đòi mọi hồ sơ trong cây dựng được thẻ. Thẻ của chính hồ sơ đang chấm chưa dựng được,
  vì chưa có lượt CI ấy.

Hệ quả là lượt chấm 1 của release-3-9-0 REJECT ở E2g chỉ vì P161. Sau khi sửa thước, commit sửa không đẩy được vì móc,
nên chủ kho phải tự đẩy bằng `--no-verify`.

## 3. Lần gặp

- release-3-9-0, lượt 1, 16/12: REJECT vì P161, rồi một lần chủ kho đẩy tay.
- co-diem-re-nhanh-doc-vai, lượt 2, 15/12: ô CI P161 đỏ trên chính hồ sơ.
- release-3-6-0, lượt 1: cùng nguyên nhân với release-3-9-0.
- Mục E của `docs/plans/2026-12-12-hat-giong-khe-kit-tu-dot-nhieu-may-buoc-2-1112.md` (NM1, NM7, NM8, NM10) là cùng họ
  «lượt chấm đầu đỏ vì ca soát chung của chính hồ sơ». Hạt giống này thêm vế móc trước khi đẩy, và đây là lần đầu vế ấy
  tốn một lượt gọi người.

## 4. Hướng nghĩ (chưa phải quyết)

Điều khoản DOC-CI đã nói trạng thái commit ở commit được chấm là `approved`, còn `implemented` đi cùng commit gói bằng
chứng. Hai lối có thể bỏ được chỗ kẹt:

- Móc trước khi đẩy coi «`approved`, làn V, chưa có báo cáo» là trạng thái giữa vòng hợp lệ và chỉ chặn ở lưới gộp, không
  chặn ở lần đẩy.
- P161 bỏ qua hồ sơ mà thẻ chỉ thiếu lượt đọc CI trên chính `verified_commit`. Đây là đỏ của chính lượt, không phải hỏng
  của thẻ.

Cần đo trước khi chọn: lối thứ nhất có mở đường đẩy mã chưa chấm lên nhánh chính không. Lưới gộp ở CI vẫn chặn, nhưng
phải chứng bằng một ca đỏ.

## 5. Ngưỡng mở lại

≥1 vòng nữa phải gọi người để đẩy tay giữa đoạn máy vì móc trước khi đẩy, hoặc ≥1 lượt chấm nữa REJECT chỉ vì P161 trên
chính hồ sơ đang chấm.

## 6. Giá nếu để nguyên

Mỗi lần gặp tốn một lượt chấm thêm (≈ 60–80 phút máy ở hồ sơ mốc). Ở hồ sơ làn V còn tốn thêm một lượt gọi người ngoài
thiết kế, đúng thứ North Star đếm.
