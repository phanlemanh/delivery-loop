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

### S4 round 2 — wf_bf6e9ae4-de9 (23 agent, 56,834 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| synthesize:report | claude-sonnet-5-5 | 2 | 7,942 | 4 | 54,074 | 47 |
| review:bugs | claude-opus-5-5 | 10 | 6,908 | 20 | 652,419 | 152 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 13 | 5,972 | 26 | 493,088 | 1269 |
| review:conventions | claude-opus-5-5 | 9 | 5,800 | 18 | 434,766 | 189 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 9 | 5,605 | 18 | 306,855 | 1100 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 5,542 | 16 | 262,583 | 1092 |
| review:measurement | claude-opus-5-5 | 7 | 4,571 | 14 | 305,855 | 56 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,960 | 4 | 38,113 | 114 |
| triage | claude-sonnet-5-5 | 2 | 1,606 | 4 | 37,522 | 14 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,324 | 4 | 38,113 | 14 |
| machine:bash _acceptance/anh-ui-check-tren-the-k | claude-haiku-5-5 | 2 | 1,314 | 4 | 38,139 | 51 |
| refute:E8-step2.png | claude-sonnet-5-5 | 4 | 1,259 | 8 | 118,021 | 16 |
| machine:bash _acceptance/anh-ui-check-tren-the-k | claude-haiku-5-5 | 2 | 954 | 4 | 38,144 | 49 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 908 | 4 | 38,169 | 272 |
| machine:bash _acceptance/anh-ui-check-tren-the-k | claude-haiku-5-5 | 2 | 726 | 4 | 38,139 | 8 |
| machine:bash _acceptance/anh-ui-check-tren-the-k | claude-haiku-5-5 | 2 | 721 | 4 | 38,139 | 9 |
| machine:bash _acceptance/anh-ui-check-tren-the-k | claude-haiku-5-5 | 2 | 653 | 4 | 38,139 | 17 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 635 | 4 | 38,169 | 215 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 598 | 4 | 38,139 | 6 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 526 | 4 | 38,129 | 6 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 484 | 4 | 34,741 | 265 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 478 | 4 | 38,169 | 133 |
| capture:provenance | claude-sonnet-5-5 | 2 | 348 | 4 | 33,494 | 6 |


wall: 4569s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 17,279 | 1,393,040 | 189 | 15:23:02 | 15:26:12 |
| machine | 16 | 28,400 | 1,554,968 | 4487 | 15:23:02 | 16:37:49 |
| triage | 1 | 1,606 | 37,522 | 14 | 16:37:49 | 16:38:03 |
| refute | 1 | 1,259 | 118,021 | 16 | 16:38:03 | 16:38:19 |
| capture | 1 | 348 | 33,494 | 6 | 16:38:19 | 16:38:24 |
| synthesize | 1 | 7,942 | 54,074 | 47 | 16:38:24 | 16:39:12 |

- **claude-sonnet-5-5**: 4 agent · 10 calls · out 11,155 · in 20 · cache_read 243,111 · cache_create 199,062
- **claude-opus-5-5**: 3 agent · 26 calls · out 17,279 · in 52 · cache_read 1,393,040 · cache_create 221,050
- **claude-haiku-5-5**: 16 agent · 56 calls · out 28,400 · in 112 · cache_read 1,554,968 · cache_create 734,630

