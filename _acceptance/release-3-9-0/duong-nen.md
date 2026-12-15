---
slug: release-3-9-0
at: 2026-12-15T16:15:43.477Z
sha: 8d01ec6b05676c50825c0cb18a0fda4348eedce2
nen: do
cong_cu: xanh
suite: do
luoi: do
engine: xanh
doc_lai: khong
---

## Dòng đỏ

- nen suite: DO SAN executors.test.scripts_mjs_1 ma 1
- nen suite: DO SAN executors.test.scripts_mjs_3 ma 1
- nen luoi: 2 vi pham co san
- VIOLATION [release-3-1-0]: evidence is stale — code changed after verify (verified_commit 8b760277bfd05023edd7d4713733d6b39e5259e7); re-run verify before merge. Changed:
- VIOLATION [release-3-8-0]: evidence is stale — code changed after verify (verified_commit 4a9fcf321107f1ec8697ba19d57456fe07616408); re-run verify before merge. Changed:

## Dòng vàng

- nen luoi: 1 vi pham cua chinh vong (khong tinh)
- VIOLATION [release-3-9-0]: hồ sơ có bằng chứng nhưng status chưa arm cổng — status=approved; PR đổi code chịu cổng (plugins/acceptance-gate/.claude-plugin/plugin.json…) mà hồ sơ trong PR chưa arm. Cổng chỉ chấm hồ sơ ở implemented/verified/signed-off, hồ sơ này đang tàng hình. Đặt status: implemented để cổng chấm, hoặc gỡ evidence-report.md / tách hồ sơ khỏi PR nếu bằng chứng thuộc phạm vi đã bỏ.
