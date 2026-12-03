### S4 round 1 — wf_70bb79a4-798 (25 agent, 92,684 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 19 | 18,143 | 38 | 1,743,240 | 220 |
| review:conventions | claude-opus-5-5 | 29 | 16,660 | 58 | 3,060,319 | 228 |
| review:measurement | claude-opus-5-5 | 15 | 9,289 | 32 | 1,326,544 | 123 |
| synthesize:report | claude-sonnet-5-5 | 2 | 8,960 | 4 | 54,276 | 53 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 17 | 8,235 | 34 | 720,654 | 1400 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 6,845 | 6 | 96,581 | 40 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 9 | 5,785 | 18 | 316,939 | 1136 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 12 | 4,005 | 24 | 472,613 | 1452 |
| triage | claude-sonnet-5-5 | 2 | 3,999 | 4 | 40,390 | 30 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,842 | 4 | 38,487 | 184 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 954 | 4 | 38,543 | 228 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 738 | 4 | 3,494 | 345 |
| machine:bash _acceptance/luot-cham-khong-chay-la | claude-haiku-5-5 | 2 | 708 | 4 | 38,527 | 34 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 660 | 4 | 38,513 | 6 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 632 | 4 | 38,543 | 134 |
| machine:bash _acceptance/luot-cham-khong-chay-la | claude-haiku-5-5 | 2 | 610 | 4 | 38,523 | 13 |
| machine:bash _acceptance/luot-cham-khong-chay-la | claude-haiku-5-5 | 2 | 586 | 4 | 38,519 | 9 |
| machine:bash _acceptance/luot-cham-khong-chay-la | claude-haiku-5-5 | 2 | 577 | 4 | 38,519 | 90 |
| machine:bash _acceptance/luot-cham-khong-chay-la | claude-haiku-5-5 | 2 | 568 | 4 | 38,519 | 8 |
| machine:bash _acceptance/luot-cham-khong-chay-la | claude-haiku-5-5 | 2 | 553 | 4 | 38,519 | 17 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 535 | 4 | 38,503 | 6 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 523 | 4 | 38,543 | 130 |
| machine:bash _acceptance/luot-cham-khong-chay-la | claude-haiku-5-5 | 2 | 496 | 4 | 38,519 | 29 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 431 | 4 | 38,487 | 11 |
| capture:provenance | claude-sonnet-5-5 | 2 | 350 | 4 | 33,757 | 6 |


wall: 5123s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 44,092 | 6,130,103 | 228 | 04:26:36 | 04:30:25 |
| baseline | 1 | 6,845 | 96,581 | 40 | 04:26:37 | 04:27:17 |
| machine | 18 | 28,438 | 2,052,964 | 5034 | 04:26:37 | 05:50:31 |
| triage | 1 | 3,999 | 40,390 | 30 | 05:50:31 | 05:51:01 |
| capture | 1 | 350 | 33,757 | 6 | 05:51:01 | 05:51:07 |
| synthesize | 1 | 8,960 | 54,276 | 53 | 05:51:07 | 05:51:59 |

- **claude-opus-5-5**: 3 agent · 63 calls · out 44,092 · in 128 · cache_read 6,130,103 · cache_create 403,044
- **claude-sonnet-5-5**: 4 agent · 9 calls · out 20,154 · in 18 · cache_read 225,004 · cache_create 219,587
- **claude-haiku-5-5**: 18 agent · 68 calls · out 28,438 · in 136 · cache_read 2,052,964 · cache_create 868,987

