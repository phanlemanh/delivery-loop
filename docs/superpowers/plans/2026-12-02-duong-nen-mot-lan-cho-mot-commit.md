# Kế hoạch thi công — duong-nen-mot-lan-cho-mot-commit (NV2)

Hợp đồng: `_acceptance/duong-nen-mot-lan-cho-mot-commit/contract.md` (duyệt 02/12 13:26Z) · thiết kế:
`docs/superpowers/specs/2026-12-02-duong-nen-mot-lan-cho-mot-commit-design.md`. Hạng T2, thi công tuần tự (mọi việc chạm
chung `duong-nen.mjs` hoặc tệp ca).

| # | Việc | Tệp | Kiểm từng việc | Phục vụ | independent |
|---|---|---|---|---|---|
| 1 | Viết tệp ca đỏ trước: chín ca `AC-<n>` trên kho thử do mã sinh; commit riêng, chạy thấy đỏ | `tests/scripts/duong-nen-doc-lai.test.mjs` | `node tests/scripts/duong-nen-doc-lai.test.mjs` đỏ (trừ ca đã đúng sẵn) | E1–E8 | false |
| 2 | Khuôn: `nen` thêm `dang-do`, dòng `doc_lai: khong` nguyên văn; tài liệu khoá đọc lại và mục lưu | `plugins/acceptance-gate/skills/acceptance/references/duong-nen-template.md` | ca AC-5 (bản cũ + khuôn mới) | E5, E6 | false |
| 3 | Script: cờ `--chay-lai`, tệp nền «đang đo» lúc bắt đầu, đọc/ghi mục ở git common dir theo luật cây sạch, bỏ dòng `doc_lai` khi khoá tắt | `plugins/feature-loop/scripts/duong-nen.mjs` | ca AC-1…AC-6 xanh; `tests/scripts/duong-nen.test.mjs` xanh | E1–E6 | false |
| 4 | Thẻ: `docNen` đọc `at`, `sha`, `doc_lai`; Cổng 1 «đang đo» + dòng đọc lại; Cổng 2 khối nền khi đỏ/đang đo ở hồ sơ chưa ký | `plugins/acceptance-gate/scripts/gate-card.js`, `plugins/acceptance-gate/commands/acceptance-card.md` | ca AC-6…AC-8; `tests/scripts/gate-card-duong-nen.test.mjs` xanh | E6–E8 | false |
| 5 | SKILL: bước 0 của S1 (không chờ nền, đang đo, đỏ muộn lên Cổng Bằng chứng, đọc lại, `--chay-lai`) và Gate 1.5 | `plugins/feature-loop/skills/feature-loop/SKILL.md` | đọc lại đoạn đã sửa | E9 | false |
| 6 | Bật khoá ở kho kit (một dòng thêm, D2-1 đã duyệt) | `_acceptance/config.yaml` | `resolveConfigKey` đọc ra `true` | đường đo | false |

Bộ test toàn kho chạy một lần, trên cây đã commit, ở lượt chấm (luật đợt 28).
