### S4 round 1 — wf_29ab87f8-458 (27 agent, 69,756 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 27 | 12,081 | 54 | 2,139,375 | 183 |
| review:conventions | claude-opus-5-5 | 17 | 9,510 | 34 | 1,069,603 | 117 |
| synthesize:report | claude-sonnet-5-5 | 2 | 7,438 | 4 | 49,642 | 41 |
| review:measurement | claude-opus-5-5 | 6 | 7,125 | 12 | 276,110 | 76 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 6,687 | 6 | 96,260 | 39 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 4,485 | 16 | 270,276 | 1148 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 11 | 4,202 | 22 | 403,055 | 1295 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 7 | 3,170 | 14 | 223,162 | 964 |
| triage | claude-sonnet-5-5 | 2 | 2,264 | 4 | 38,017 | 18 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,606 | 4 | 38,378 | 253 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 888 | 4 | 38,434 | 220 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 849 | 4 | 38,378 | 13 |
| refute:suc-khoe.mjs | claude-sonnet-5-5 | 3 | 793 | 6 | 78,826 | 11 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 771 | 4 | 38,434 | 102 |
| refute:suc-khoe.mjs | claude-sonnet-5-5 | 3 | 748 | 6 | 75,493 | 11 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 746 | 4 | 34,862 | 301 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 706 | 4 | 38,404 | 7 |
| machine:bash _acceptance/chan-doan-va-giam-tai-k | claude-haiku-5-5 | 2 | 665 | 4 | 38,378 | 7 |
| machine:bash _acceptance/chan-doan-va-giam-tai-k | claude-haiku-5-5 | 2 | 663 | 4 | 38,378 | 10 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 644 | 4 | 38,434 | 128 |
| machine:bash _acceptance/chan-doan-va-giam-tai-k | claude-haiku-5-5 | 2 | 627 | 4 | 38,378 | 10 |
| machine:bash _acceptance/chan-doan-va-giam-tai-k | claude-haiku-5-5 | 2 | 612 | 4 | 38,378 | 9 |
| machine:bash _acceptance/chan-doan-va-giam-tai-k | claude-haiku-5-5 | 2 | 603 | 4 | 38,378 | 10 |
| machine:bash _acceptance/chan-doan-va-giam-tai-k | claude-haiku-5-5 | 2 | 542 | 4 | 38,378 | 11 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 495 | 4 | 38,394 | 6 |
| machine:bash _acceptance/chan-doan-va-giam-tai-k | claude-haiku-5-5 | 2 | 494 | 4 | 38,378 | 9 |
| capture:provenance | claude-sonnet-5-5 | 2 | 342 | 4 | 33,645 | 6 |


wall: 4519s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 6,687 | 96,260 | 39 | 10:00:52 | 10:01:31 |
| review | 3 | 28,716 | 3,485,088 | 185 | 10:00:52 | 10:03:57 |
| machine | 18 | 22,768 | 1,468,857 | 4441 | 10:00:52 | 11:14:53 |
| triage | 1 | 2,264 | 38,017 | 18 | 11:14:53 | 11:15:11 |
| refute | 2 | 1,541 | 154,319 | 13 | 11:15:11 | 11:15:24 |
| capture | 1 | 342 | 33,645 | 6 | 11:15:24 | 11:15:30 |
| synthesize | 1 | 7,438 | 49,642 | 41 | 11:15:30 | 11:16:11 |

- **claude-opus-5-5**: 3 agent · 50 calls · out 28,716 · in 100 · cache_read 3,485,088 · cache_create 281,513
- **claude-sonnet-5-5**: 6 agent · 15 calls · out 18,272 · in 30 · cache_read 371,883 · cache_create 295,319
- **claude-haiku-5-5**: 18 agent · 56 calls · out 22,768 · in 112 · cache_read 1,468,857 · cache_create 826,698

### S4 round 2 — wf_79e0354e-61e (13 agent, 16,609 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:measurement | claude-opus-5-5 | 7 | 3,575 | 14 | 317,300 | 78 |
| synthesize:report | claude-sonnet-5-5 | 2 | 2,810 | 4 | 42,093 | 19 |
| review:bugs | claude-opus-5-5 | 7 | 2,484 | 14 | 300,115 | 81 |
| review:conventions | claude-opus-5-5 | 5 | 2,233 | 10 | 173,784 | 44 |
| machine:bash _acceptance/chan-doan-va-giam-tai-k | claude-haiku-5-5 | 2 | 775 | 4 | 38,406 | 16 |
| machine:bash _acceptance/chan-doan-va-giam-tai-k | claude-haiku-5-5 | 2 | 720 | 4 | 38,406 | 21 |
| machine:bash _acceptance/chan-doan-va-giam-tai-k | claude-haiku-5-5 | 2 | 676 | 4 | 38,406 | 24 |
| machine:bash _acceptance/chan-doan-va-giam-tai-k | claude-haiku-5-5 | 2 | 654 | 4 | 38,406 | 14 |
| machine:bash _acceptance/chan-doan-va-giam-tai-k | claude-haiku-5-5 | 2 | 618 | 4 | 38,406 | 21 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 607 | 4 | 34,907 | 12 |
| machine:bash _acceptance/chan-doan-va-giam-tai-k | claude-haiku-5-5 | 2 | 572 | 4 | 38,406 | 22 |
| machine:bash _acceptance/chan-doan-va-giam-tai-k | claude-haiku-5-5 | 2 | 543 | 4 | 38,406 | 18 |
| capture:provenance | claude-sonnet-5-5 | 2 | 342 | 4 | 33,642 | 8 |


wall: 111s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 8,292 | 791,199 | 83 | 13:52:30 | 13:53:54 |
| machine | 8 | 5,165 | 303,749 | 26 | 13:52:30 | 13:52:57 |
| capture | 1 | 342 | 33,642 | 8 | 13:53:54 | 13:54:02 |
| synthesize | 1 | 2,810 | 42,093 | 19 | 13:54:02 | 13:54:21 |

- **claude-opus-5-5**: 3 agent · 19 calls · out 8,292 · in 38 · cache_read 791,199 · cache_create 169,071
- **claude-sonnet-5-5**: 2 agent · 4 calls · out 3,152 · in 8 · cache_read 75,735 · cache_create 98,081
- **claude-haiku-5-5**: 8 agent · 16 calls · out 5,165 · in 32 · cache_read 303,749 · cache_create 314,086

