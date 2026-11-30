# Bảng rà chỗ bắt lỗi của thẻ — `plugins/acceptance-gate/scripts/gate-card.js` (AC-2)

Mỗi dòng mã có `catch (…)`/`catch {` của thẻ khớp đúng MỘT hàng dưới (theo chuỗi nhận diện — một mẩu nguyên văn của
dòng ấy), và mỗi hàng khớp đúng một dòng; ca `XC-02 bang-ra-soat` kiểm hai chiều. Kết cục:

- **nối khối** — lỗi làm một phần thẻ im thành rỗng: dòng gọi `ghiLoi('<mã>', …)` với đúng mã của hàng, lỗi vào khối
  «Thẻ không đọc được».
- **im đúng** — (a) chỗ ấy đã có cờ hay dòng có tên trên thẻ; (b) dòng sổ hỏng từng dòng bỏ qua theo nếp chung của bộ đọc
  sổ; (c) mô-đun tuỳ chọn vắng hẳn (`MODULE_NOT_FOUND` của chính mô-đun — bản cài đời trước); (d) lỗi ở nhánh từ chối
  dựng thẻ.

Hàm đọc tệp (`read`, trước ở `:63`) không còn chỗ bắt lỗi: bộ đọc `lib/doc-tep.cjs` trả ba trạng thái, tệp không đọc được
vào khối. Mô-đun tuỳ chọn mà lỗi KHÁC `MODULE_NOT_FOUND` là lỗi thật → nối khối.

| Mã | Chuỗi nhận diện | Kết cục | Lý do |
|---|---|---|---|
| danh-sach-khong-doc | `const danhSachKhongDocCua = d =>` | nối khối | trước: lỗi bộ dò trả danh sách rỗng, cờ «danh sách máy không đọc được» biến mất |
| yaml-chuan | `yamlKhongChuan(t); } catch` | im đúng | (a) cờ «Không kiểm được YAML chuẩn» |
| xuong-doc | `/* xưởng không đọc được` | im đúng | (d) nhánh từ chối dựng thẻ «không có hồ sơ» |
| thuat-ngu | `glossaryLib = require(` | nối khối | lỗi nạp bộ đọc thuật ngữ khác vắng mô-đun làm khối từ vựng biến mất; vắng mô-đun → (c) |
| glossary-git | `glossaryDeltaErr = 'git-failed'` | im đúng | (a) thẻ in ghi chú «không tính được từ vựng» |
| ban-dich | `ignoring malformed --plain` | nối khối | trước: chỉ một dòng stderr, thẻ âm thầm in chữ gốc thay chữ dịch |
| chot-may | `['executor', 'status', 'criterion']); } catch` | nối khối | trước: lỗi bộ đọc evals làm cờ chốt máy khi ghim lại biến mất |
| dong-repin | `.map(l => { try { return JSON.parse(l); } catch` | im đúng | (b) dòng sổ chạy hỏng bỏ qua từng dòng |
| do-san | `if (e.code !== 'MODULE_NOT_FOUND') throw e;` | im đúng | (c) vắng mô-đun; lỗi khác đã ném ra |
| so-quyet-dinh | `} catch (_) { broken++; }` | im đúng | (a)(b) đếm và in «N dòng ledger hỏng» |
| quet-ho-so | `q.err = String(e.message)` | im đúng | (a) cờ «Chưa đọc được trạng thái làn V» |
| co-hop-dong | `CHD = require('./co-hop-dong.cjs')` | im đúng | (a) cờ «Chưa kiểm cỡ hợp đồng» |
| can-cu-s1 | `canCu = require('./can-cu-s1.cjs')` | im đúng | (a) cờ «Không nạp được bộ đọc căn cứ bước thiết kế» |
| luat-san-pham-1 | `luatG1 = require('./luat-san-pham.cjs')` | nối khối | trước: lỗi bộ đọc luật sản phẩm làm khối luật biến mất ở Cổng 1; vắng mô-đun → (c) |
| tri-thuc-1 | `ttG1 = require('./tri-thuc-tra.cjs')` | im đúng | (a) cờ «Không nạp được bộ đọc dòng tra tri thức» |
| nguong-o-co-hoi | `rangHongNguong = e.message` | im đúng | (a) cờ «Thẻ không phân loại được ô ngưỡng» |
| rang-chong-lach | `rangHong = e.message` | im đúng | (a) cờ đỏ «Răng chống lách KHÔNG chạy được» |
| lop-nhin-thay-1 | `LNT = require(path.join(__dirname, '..', 'lib', 'lop-nhin-thay.cjs')); } catch (_) {}` | im đúng | (a) cờ «Thẻ không đọc được lib/lop-nhin-thay.cjs» |
| khuon-1 | `khuonG1 = loiKhuon(e)` | im đúng | (a) cờ «không dựng được khối Khuôn» |
| so-man | `soManG1 = require('./so-man.cjs')` | nối khối | trước: chỉ một dòng stderr, khối sổ màn biến mất; vắng mô-đun → (c) |
| san-thiet-ke | `ghiLoi('san-thiet-ke'` | nối khối | trước: `design-floor.json` hỏng làm khối sàn thiết kế biến mất |
| ma-thoat-cg | `const cgExpected = (() =>` | nối khối | trước: mã thoát đã khai mất, cạnh gãy tính trên kỳ vọng mã 0 |
| eval-meta | `const cgEvalMeta = (() =>` | nối khối | trước: khối chỗ mù mất tiêu chí của từng eval |
| lr-eval-meta | `const lrEvalMeta = (() =>` | im đúng | (a) khối «Lối ra» in cờ vàng có tên khi không đọc được eval |
| lop-nhin-thay-2 | `LNT2 = require(` | nối khối | trước: cờ bằng chứng lớp nhìn-thấy ở Cổng 2 biến mất; vắng mô-đun → (c) |
| ma-thoat-khai | `const maDaKhai = (() =>` | nối khối | trước: đếm «phép kiểm máy đạt» trên kỳ vọng mã 0 mà không nói |
| co-vang | `ghiLoi('co-vang'` | nối khối | vòng vá Ngoài-7: lỗi soát cờ C6/C7 làm thẻ trông như đã soát và sạch |
| bang-dieu-kien | `const BDK = (() =>` | nối khối | lỗi nạp bộ đọc bảng điều kiện làm khối Điều kiện của PASS biến mất; vắng mô-đun → (c) |
| luat-san-pham-2 | `luatG2 = require('./luat-san-pham.cjs')` | nối khối | như luat-san-pham-1, ở Cổng 2 |
| khuon-2 | `khuonG2 = loiKhuon(e)` | im đúng | (a) cờ «không dựng được khối Khuôn» |
| dinh-tuyen-may | `dtmLib = require('./dinh-tuyen-may.cjs')` | nối khối | trước: mục máy định tuyến mất đề xuất; vắng mô-đun → (c) |
| thuoc-vat | `return { hong: true };` | im đúng | (a) cờ «Không đọc được dòng đếm vật/thước» |
