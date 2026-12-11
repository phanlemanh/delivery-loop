# Kế hoạch thi công — pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh (NM8)

Nguồn: `docs/superpowers/specs/2026-12-11-pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh-design.md` ·
hợp đồng `_acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/contract.md` (đã duyệt 11/12) · tiêu chí đo `evals.yaml`.
Gốc vòng (bản gói «trước vòng» cho AC-6, AC-7, AC-8): `66677ab6bf6c084e3d4ab75491bfdbd37961ebbd`.

Vùng được sửa (ranh giới của hàng): `plugins/dispatch/scripts/{gop,phat-lich,yeu-cau,bang}.mjs`,
`plugins/dispatch/README.md`, `tests/dieu-phoi/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh.test.mjs`. Cần chạm tệp khác → dừng, hỏi.

## Nhiệm vụ 1 — tệp ca (commit TRƯỚC vật, chạy phải đỏ)

`tests/dieu-phoi/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh.test.mjs`, tên ca đúng bảng `CA` của `rang/chay.sh`. Khung:
kho thử bằng `dungDot`/`taoIo` của `tests/dieu-phoi/loi/suc-khoe-chung.mjs` (như ca NM1) cho phần bộ phát lịch; `gh` giả
như ca NM7 (`tests/dieu-phoi/lenh-gop-khong-chan-vi-do-san.test.mjs`) cho phần lệnh gộp; nhánh PR là commit git thật để
`git diff` chạy thật. Ca «-do»: bản sao trọn `plugins/dispatch` tiêm đúng một chỗ (`banSaoTiem`), bản lành xanh trước,
ghim thông điệp. Ca so với gốc vòng: `git archive <gốc vòng> plugins/dispatch`.

## Nhiệm vụ 2 — `gop.mjs`

- `tepCamCuaPr(io, { sha, nhanh })` (export): `git fetch -q origin <nhanh>` → `merge-base <sha> origin/<nhanh>` →
  `diff --name-only --no-renames` → `tepChamVungCam`, xếp theo chữ. Hai lối gộp gọi nó thay cho hai khối lặp hôm nay.
- `ghiMucBamGop(thuMuc, { pr, sha, tepCam, hang, nguon })` (export): tệp `cho-nguoi/gop-<pr>.json`, khuôn của thiết kế;
  tệp đã có → giữ `luc`, đè phần còn lại; ghi nguyên tử (`ghiJsonNguyenTu`). `goMucBamGop(thuMuc, pr)` (export).
- Gọi ghi mục ở hai lối gộp ngay chỗ dựng câu «PR chạm vùng cấm» (sau khi `xetGop` đã cho gộp). Lối `--theo-loi` và lối
  của dãy không đổi.

## Nhiệm vụ 3 — `phat-lich.mjs`

- Sau `tienDoCua`, trước khi đọc `cho-nguoi/`: `xetMucBamGop(thuMuc, cfg, hangViec, tienDo, io)`:
  1. rà mục đang có (`gh pr view <n> --json state,headRefOid`): MERGED/CLOSED → gỡ; OPEN đầu khác → tính lại, còn chạm
     thì đè (tin thêm «đầu PR đổi từ <7 ký tự>»), hết chạm thì gỡ; lỗi → giữ nguyên byte.
  2. hàng `ky` chưa có mục (theo `hang` của các mục): nhánh của worktree dãy (`git -C <wt> rev-parse --abbrev-ref HEAD`)
     → `gh pr list --head <nhánh> --state open --json number,headRefOid` → `tepCamCuaPr` → chạm thì ghi `nguon: phat-lich`.
  Mọi lỗi của một hàng/mục: bắt, bỏ qua ở nhịp này. Không hàng `ky` và không mục → không lời gọi nào (đợt không đổi byte).
- Mục mang `phien: "PR #<n>"` không mang `link` dãy (lienKetCua không khớp) — bảng hiện như mục thường.

## Nhiệm vụ 4 — README

Mục «Chặn S4 và việc chờ người» thêm một gạch: tên tệp `cho-nguoi/gop-<số PR>.json`, ba nguồn (`gop-theo-quyen`,
`gop-ngoai-hang`, `phat-lich`), luật gỡ (`MERGED`, `CLOSED`, đầu đổi hết chạm), giữ khi đọc lỗi, cách tắt (gỡ phép ghi mục).

## Nhiệm vụ 5 — xác minh

`bash _acceptance/pr-cho-nguoi-bam-gop-vao-hop-quyet-dinh/rang/chay.sh AC-1` … `AC-8` xanh; bộ ca điều phối sẵn có xanh
(`node --test tests/dieu-phoi/*.test.mjs`).
