# Đề bài — crm và Quỹ hàng nâng kit lên `v3.3.0`

> Viết 30/11/2026 ở phiên giữ đợt, theo lời chủ kho cùng ngày: «Nâng lên hết 3.3.0 thôi tôi đâu muốn mỗi repo một mã?».
> Lời ấy đổi quyết định 28/11 «Chỉ Inventory»: từ nay mọi kho tiêu thụ cùng đứng ở một thẻ kit. **CHƯA MỞ phiên nào**;
> mỗi kho một phiên riêng, mở khi chủ kho gọi tên. Lời mở phiên không phải lời duyệt cổng nào.
>
> **Sửa 30/11 — chỉ còn crm.** Chủ kho: «Đối với Lớp B, Quỹ hàng không còn phát triển tiếp nên bỏ nó ra khỏi danh
> sách chỉ mở phiên nâng cấp cho CRM». Quỹ hàng KHÔNG nâng; mọi chỗ nói về Quỹ hàng dưới đây không còn hiệu lực, giữ làm
> sử liệu. Phiên của crm mở cùng giờ.

## 0. Hiện trạng (phiên giữ đợt đọc 30/11, chỉ các dòng ghim)

| Kho | Đang ghim | Chỗ ghim | Ghi chú |
|---|---|---|---|
| `onehub-inventory` | `v3.3.0` | tệp cài đặt của kho · `KIT_TAG` ở `ci.yml` | xong 30/11, PR #148, commit gộp `6038c5d4` |
| `crm-onehub` (nhánh `onehub`) | `v3.1.1` | `.claude/settings.json` dòng 25 · `KIT_REF` ở `.github/workflows/tin-hieu-gom.yml` dòng 51 | `origin/onehub` `074c10a18` (25/11), 0 PR mở; lần nâng trước: hồ sơ `nang-kit-3-1-1` |
| Quỹ hàng (kho riêng tư) | `v3.0.0` | tệp cài đặt của kho · biến ghim trong CI | đọc từ bản kéo trên máy, chưa kéo mới; nhảy qua ba mốc |

Thẻ `v3.3.0` trỏ `c3db0a5c`; phép kiểm bản cài theo thẻ đạt 8/8 (phiên giữ đợt chạy lại 29/11).

## 1. Việc, giống nhau ở hai kho

1. Đổi mọi dòng ghim kit trên nhánh chính của kho sang `v3.3.0`. Quét lại trước khi sửa; số dòng ở bảng trên có thể đã trôi.
2. Đọc phần «Kho tiêu thụ làm gì khi nhận» của MỌI mốc kho nhảy qua, trong `CHANGELOG.md` của kit ở thẻ `v3.3.0`:
   crm đọc 3.2.0 và 3.3.0; Quỹ hàng đọc 3.1.0, 3.1.1, 3.2.0 và 3.3.0.
3. Lớp chép CI: kho kéo kit theo thẻ thì đổi dòng ghim là đủ; kho CHÉP lớp CI thì chép lại các tệp của khối
   INIT-CI-COPY-LIST đã đổi kể từ thẻ kho đang ghim, rồi so từng tệp với bản ở thẻ. Vòng tự xác định kho thuộc loại nào.
4. Trình ở Cổng Phạm vi của chính vòng: các đổi hành vi mặc định không qua khoá của từng mốc nhảy qua, hồ sơ đang giữa
   vòng và thẻ của chúng trước/sau, và bảng khoá chưa bật kèm một khuyến nghị cho từng dòng.
5. Hạng và đường đi do luật của chính kho quyết ở S0.

## 2. Bài học từ vòng của Inventory (PR #148) — đọc trước khi soạn hợp đồng

Vòng ấy mất hai lượt chấm vì phép đo của chính nó, không vì hai dòng đổi ghim:

- **Thẻ của hồ sơ ĐÃ KÝ có thể đổi dưới 3.3.0.** Ghi chú phát hành viết «giữ nguyên từng byte»; thực tế hồ sơ đã ký có ô
  eval mang sang ghi theo dạng cũ thì dòng đếm phép đạt tăng và thêm một dòng mang kết quả (hạt giống ở PR #62 của kho
  kit). Nếu hợp đồng có tiêu chí «thẻ hồ sơ đã ký không đổi», hãy **ghim nguyên văn các dòng được phép đổi của từng hồ sơ
  ngoại lệ ngay từ lượt đầu** — mọi khác biệt khác đều đỏ. Đừng so mẫu chữ từng dòng. Hoặc khai phần này là giới hạn ở
  Cổng Phạm vi.
- **Không chuyển PR sang sẵn sàng giữa một lượt chấm.** Việc ấy mở thêm một lần CI trên cùng commit; phép đo đọc CI phải
  chọn lần đã xong mới nhất.
- **Bài kiểm có hạn giờ đỏ khi máy tải nặng.** Không chạy lượt chấm cùng lúc với một lượt chấm hay một lượt CI cục bộ khác
  trên máy này.

## 3. Bước cài trên máy

Một máy chỉ giữ MỘT bản ghi cho chợ `delivery-loop`, với một thẻ. Chủ kho đã quyết mọi kho cùng lên `v3.3.0`, nên đích
của máy là thẻ ấy. Lệnh đưa chợ sang thẻ mới và cập nhật gói theo dự án do **chủ kho chạy**; phiên của vòng in lệnh,
không tự chạy, không gỡ chợ (`marketplace remove` gỡ mọi gói cài từ chợ ấy ở mọi kho). Bộ lệnh đã thử được ghi ở phiên
giám sát đợt `moc-b-2911` của kho kit; lúc viết tệp này chưa lệnh nào được chạy thử.

## 4. Riêng từng kho

- **crm:** kho công khai, nhánh mặc định `onehub`. Workflow `tin-hieu-gom.yml` kéo kit theo `KIT_REF` rồi cài gói trong
  CI — đọc kỹ bước ấy còn đúng với bố cục và tên gói ở `v3.3.0` không.
- **Quỹ hàng:** kho RIÊNG TƯ. Không chép nội dung của kho vào bất kỳ tệp, PR hay issue công khai nào; báo cáo về phiên giữ
  đợt chỉ gồm số đếm, số PR và mã commit. Kho nhảy ba mốc: liệt kê từng đổi hành vi theo mốc, đừng gộp thành một câu.

## 5. Ràng buộc

- Cây làm việc riêng cắt từ nhánh chính mới nhất của kho; không đụng cây làm việc cũ và PR đang mở của kho.
- Nhánh chính chỉ đổi qua PR gộp bằng commit gộp, chỉ gộp khi chủ kho bảo ở chính phiên ấy; không bật tự gộp.
- Không cài hay đổi plugin ở mức máy, không sửa `~/.claude/settings.json` hay tệp cấu hình shell, không đọc hay in
  `~/.zshrc` và `.env*`.
- Không viết bản uỷ quyền, không bật khoá nào khi chủ kho chưa nói ở phiên ấy.
- Không sửa kho kit; lỗi của kit thì ghi trong báo cáo cho phiên giữ đợt.
- Không ghim lại hồ sơ hàng loạt; chỉ ghim lại hồ sơ mà chính PR nâng kit bị chặn vì nó.
- Công cụ của kit chạy dưới Node 24. Chờ CI dài: mỗi phút hỏi một lần, không dùng `gh run watch`.
- Lời duyệt cổng do chủ kho gõ ở chính phiên ấy.

## 6. Xong là

PR gộp vào nhánh chính của kho bằng commit gộp, commit ấy kéo kit ở `v3.3.0`, CI trên chính commit gộp xanh. Báo lại: số
PR, commit gộp, kết quả CI, số lượt chấm, số lượt gọi người, và câu trả lời của chủ kho cho từng dòng bảng khoá.

## 7. Lời mở phiên

crm (thư mục `~/dev/crm`):

```text
Vòng nâng kit của kho này từ v3.1.1 lên v3.3.0. Đọc đề bài: git -C ~/dev/delivery-loop fetch origin && git -C ~/dev/delivery-loop show origin/chuyen-nha:migration/de-bai-crm-quy-hang-3-3-0.md (đọc trọn, nhất là mục 2). Chạy vòng bằng feature-loop của kho theo luật của chính kho này. Lời duyệt cổng tôi gõ ở phiên này.
```

Quỹ hàng (thư mục `~/dev/onehub-quy-hang`):

```text
Vòng nâng kit của kho này từ v3.0.0 lên v3.3.0. Đọc đề bài: git -C ~/dev/delivery-loop fetch origin && git -C ~/dev/delivery-loop show origin/chuyen-nha:migration/de-bai-crm-quy-hang-3-3-0.md (đọc trọn, nhất là mục 2 và mục 4). Kho này riêng tư: không chép nội dung của kho ra chỗ công khai. Chạy vòng bằng feature-loop của kho theo luật của chính kho này. Lời duyệt cổng tôi gõ ở phiên này.
```
