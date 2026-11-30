### S4 round 1 — wf_a8484990-ba6 (30 agent, 106,276 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:measurement | claude-opus-5-5 | 20 | 15,978 | 40 | 1,750,543 | 279 |
| review:bugs | claude-opus-5-5 | 21 | 14,754 | 42 | 1,639,166 | 261 |
| review:conventions | claude-opus-5-5 | 25 | 14,289 | 50 | 2,024,992 | 281 |
| synthesize:report | claude-sonnet-5-5 | 2 | 11,506 | 4 | 56,971 | 67 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 8,689 | 6 | 100,060 | 63 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 14 | 6,999 | 28 | 542,622 | 1428 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 13 | 6,235 | 26 | 490,277 | 1377 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 14 | 5,575 | 28 | 547,107 | 1200 |
| triage | claude-sonnet-5-5 | 2 | 5,253 | 4 | 41,835 | 37 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 5 | 1,940 | 10 | 132,247 | 827 |
| refute:va-dieu-phoi-sau-dot-nen.test.mjs | claude-sonnet-5-5 | 5 | 1,500 | 10 | 167,054 | 24 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 4 | 1,440 | 8 | 89,658 | 616 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,138 | 4 | 38,278 | 169 |
| refute:ghi.mjs | claude-sonnet-5-5 | 3 | 1,015 | 6 | 77,069 | 13 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 838 | 4 | 38,334 | 206 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 778 | 4 | 38,334 | 291 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 751 | 4 | 38,311 | 22 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 727 | 4 | 38,278 | 23 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 686 | 4 | 38,311 | 14 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 683 | 4 | 38,311 | 22 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 674 | 4 | 38,311 | 19 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 632 | 4 | 38,294 | 7 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 612 | 4 | 38,311 | 15 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 609 | 4 | 38,311 | 26 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 562 | 4 | 38,304 | 6 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 528 | 4 | 38,311 | 12 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 524 | 4 | 38,334 | 271 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 508 | 4 | 38,311 | 20 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 499 | 4 | 38,311 | 14 |
| capture:provenance | claude-sonnet-5-5 | 2 | 354 | 4 | 33,661 | 7 |


wall: 5731s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 8,689 | 100,060 | 63 | 09:34:23 | 09:35:26 |
| machine | 21 | 32,938 | 2,414,866 | 5594 | 09:34:23 | 11:07:37 |
| review | 3 | 45,021 | 5,414,701 | 282 | 09:34:37 | 09:39:19 |
| triage | 1 | 5,253 | 41,835 | 37 | 11:07:37 | 11:08:14 |
| refute | 2 | 2,515 | 244,123 | 25 | 11:08:14 | 11:08:40 |
| capture | 1 | 354 | 33,661 | 7 | 11:08:40 | 11:08:47 |
| synthesize | 1 | 11,506 | 56,971 | 67 | 11:08:47 | 11:09:54 |

- **claude-opus-5-5**: 3 agent · 66 calls · out 45,021 · in 132 · cache_read 5,414,701 · cache_create 332,512
- **claude-sonnet-5-5**: 6 agent · 17 calls · out 28,317 · in 34 · cache_read 476,650 · cache_create 306,315
- **claude-haiku-5-5**: 21 agent · 82 calls · out 32,938 · in 164 · cache_read 2,414,866 · cache_create 982,025

