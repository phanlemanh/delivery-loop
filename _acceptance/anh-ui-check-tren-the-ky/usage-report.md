### S4 round 1 — wf_500928d2-1d6 (25 agent, 75,067 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:measurement | claude-opus-5-5 | 10 | 10,307 | 20 | 616,402 | 118 |
| synthesize:report | claude-sonnet-5-5 | 2 | 8,319 | 4 | 50,823 | 47 |
| review:conventions | claude-opus-5-5 | 15 | 6,699 | 30 | 953,679 | 107 |
| review:bugs | claude-opus-5-5 | 9 | 6,426 | 18 | 477,984 | 118 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 10 | 6,167 | 20 | 351,702 | 1266 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 5,547 | 16 | 263,819 | 1108 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 5,384 | 6 | 90,974 | 33 |
| ui:E8 | claude-sonnet-5-5 | 10 | 4,401 | 22 | 1,027,236 | 47 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 7 | 4,037 | 14 | 214,365 | 1053 |
| triage | claude-sonnet-5-5 | 2 | 2,703 | 4 | 38,617 | 20 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,956 | 4 | 38,160 | 114 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,711 | 4 | 38,160 | 17 |
| refute:lop-nhin-thay.test.mjs | claude-sonnet-5-5 | 4 | 1,683 | 8 | 127,459 | 20 |
| machine:bash _acceptance/anh-ui-check-tren-the-k | claude-haiku-5-5 | 2 | 1,356 | 4 | 38,150 | 41 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 1,320 | 4 | 38,133 | 253 |
| machine:bash _acceptance/anh-ui-check-tren-the-k | claude-haiku-5-5 | 2 | 1,006 | 4 | 38,155 | 39 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 810 | 4 | 38,186 | 7 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 793 | 4 | 38,216 | 125 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 763 | 4 | 38,216 | 206 |
| machine:bash _acceptance/anh-ui-check-tren-the-k | claude-haiku-5-5 | 2 | 725 | 4 | 38,150 | 7 |
| machine:bash _acceptance/anh-ui-check-tren-the-k | claude-haiku-5-5 | 2 | 704 | 4 | 38,150 | 7 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 684 | 4 | 38,216 | 114 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 647 | 4 | 38,176 | 6 |
| machine:bash _acceptance/anh-ui-check-tren-the-k | claude-haiku-5-5 | 2 | 570 | 4 | 38,150 | 13 |
| capture:provenance | claude-sonnet-5-5 | 2 | 349 | 4 | 33,541 | 7 |


wall: 4365s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 5,384 | 90,974 | 33 | 12:55:22 | 12:55:55 |
| review | 3 | 23,432 | 2,048,065 | 120 | 12:55:22 | 12:57:22 |
| machine | 16 | 28,796 | 1,326,104 | 4270 | 12:55:22 | 14:06:33 |
| ui | 1 | 4,401 | 1,027,236 | 47 | 12:55:22 | 12:56:10 |
| triage | 1 | 2,703 | 38,617 | 20 | 14:06:33 | 14:06:53 |
| refute | 1 | 1,683 | 127,459 | 20 | 14:06:53 | 14:07:13 |
| capture | 1 | 349 | 33,541 | 7 | 14:07:13 | 14:07:20 |
| synthesize | 1 | 8,319 | 50,823 | 47 | 14:07:20 | 14:08:07 |

- **claude-opus-5-5**: 3 agent · 34 calls · out 23,432 · in 68 · cache_read 2,048,065 · cache_create 250,175
- **claude-sonnet-5-5**: 6 agent · 23 calls · out 22,839 · in 48 · cache_read 1,368,650 · cache_create 377,121
- **claude-haiku-5-5**: 16 agent · 51 calls · out 28,796 · in 102 · cache_read 1,326,104 · cache_create 727,484

