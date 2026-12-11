# Kế hoạch thi công — lenh-gop-khong-chan-vi-do-san (NM7)

Hồ sơ: `_acceptance/lenh-gop-khong-chan-vi-do-san/` · thiết kế: `docs/superpowers/specs/2026-12-11-lenh-gop-khong-chan-vi-do-san-design.md`
· hạng T2 (không Gate 1.5). Cách kiểm mỗi việc: `bash _acceptance/lenh-gop-khong-chan-vi-do-san/rang/chay.sh AC-n`.

Thứ tự TDD: tệp ca viết trước (đỏ vì chưa có vật), rồi vật, rồi ca xanh; mỗi ca «-do» tiêm lỗi vào bản sao trọn gói.

| # | Việc | Tệp | Phục vụ | Độc lập |
|---|---|---|---|---|
| 1 | Tệp ca mới: kho thử git thật + `gh` giả (pr view, api graphql, run list, pr merge), mẫu graphql THẬT chụp 11/12 từ PR #122 của kho kit | `tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs` | E1–E8 | không |
| 2 | Bộ đọc cấu hình: hai khoá `gop_tha_o_do_san` (true/false), `luoi_gop_nhanh` (danh sách chuỗi không rỗng); chép bản hộp thư | `plugins/dispatch/scripts/hinh-dang.mjs`, `plugins/acceptance-gate/scripts/hop-thu/hinh-dang.mjs` | E8 | có |
| 3 | Hàm xét tha dùng chung (`xetThaO`, `docBangKiemTha`, `CAU_HOI_THA`) + gắn vào bước xét CI của `xetGop` | `plugins/dispatch/scripts/gop.mjs` | E1–E3, E7 | không (sau 2) |
| 4 | Lưới lối nhanh: lọc luồng đỏ theo `luoi_gop_nhanh`, luồng lưới vắng → lối cũ | `plugins/dispatch/scripts/gop.mjs` | E4 | không (sau 2) |
| 5 | Dòng sự kiện `gop` ở ba lối mang `tha_o`, `tha_dinh`, `luong_bo_qua` chỉ khi có | `plugins/dispatch/scripts/gop.mjs` | E5 | không (sau 3–4) |
| 6 | Chuyến gộp dùng cùng hàm xét tha; dòng `chuyen` mang `tha_o: [{pr, o}]` | `plugins/dispatch/scripts/chuyen-gop.mjs` | E6 | không (sau 3) |
| 7 | Sổ khoá (hai dòng làn chính sách) + vẽ lại khối bảng khoá GUIDE + mục README «Gộp dưới khoá merge» | `plugins/acceptance-gate/scripts/so-khoa.cjs`, `GUIDE.md`, `plugins/dispatch/README.md` | E8 | có |
| 8 | Bộ ca điều phối sẵn có xanh trọn | — | E9 | — |

Lựa chọn tải trọng (đã ghi sổ ở S1, không lật): so ở ĐỈNH nhánh chính; chỉ `FAILURE` là đỏ; không đọc được thì không tha;
khoá vắng/`false` không thêm lời gọi nào (AC-7 so chuỗi lời gọi với bản gói gốc vòng `907c91df4`).
