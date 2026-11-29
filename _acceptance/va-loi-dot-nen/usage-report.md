### S4 round 1 — wf_e851e4ff-640 (29 agent, 113,681 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:conventions | claude-opus-5-5 | 41 | 26,928 | 82 | 4,017,985 | 405 |
| review:bugs | claude-opus-5-5 | 35 | 22,009 | 72 | 3,012,788 | 324 |
| review:measurement | claude-opus-5-5 | 10 | 12,802 | 20 | 681,138 | 164 |
| synthesize:report | claude-sonnet-5-5 | 2 | 9,297 | 4 | 56,004 | 52 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 7,802 | 6 | 97,947 | 42 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 7 | 4,914 | 14 | 214,996 | 953 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 4,827 | 16 | 263,133 | 978 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 10 | 4,751 | 20 | 367,091 | 1110 |
| triage | claude-sonnet-5-5 | 2 | 4,738 | 4 | 41,198 | 33 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,596 | 4 | 38,370 | 13 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 1,549 | 4 | 34,882 | 251 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,221 | 4 | 38,370 | 110 |
| refute:gate-card.js | claude-sonnet-5-5 | 3 | 885 | 6 | 83,889 | 11 |
| refute:gate-card.js | claude-sonnet-5-5 | 3 | 816 | 6 | 75,583 | 12 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 810 | 4 | 38,393 | 12 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 730 | 4 | 38,426 | 173 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 726 | 4 | 38,386 | 6 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 698 | 4 | 38,393 | 11 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 666 | 4 | 38,426 | 117 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 662 | 4 | 38,393 | 15 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 657 | 4 | 38,393 | 10 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 652 | 4 | 38,393 | 8 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 647 | 4 | 6,994 | 347 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 623 | 4 | 38,396 | 6 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 616 | 4 | 38,393 | 9 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 592 | 4 | 38,393 | 7 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 582 | 4 | 38,393 | 12 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 512 | 4 | 38,426 | 110 |
| capture:provenance | claude-sonnet-5-5 | 2 | 373 | 4 | 33,649 | 6 |


wall: 3932s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 61,739 | 7,711,911 | 405 | 16:07:31 | 16:14:16 |
| baseline | 1 | 7,802 | 97,947 | 42 | 16:07:31 | 16:08:13 |
| machine | 20 | 28,031 | 1,463,040 | 3828 | 16:07:31 | 17:11:19 |
| triage | 1 | 4,738 | 41,198 | 33 | 17:11:19 | 17:11:52 |
| refute | 2 | 1,701 | 159,472 | 13 | 17:11:52 | 17:12:04 |
| capture | 1 | 373 | 33,649 | 7 | 17:12:04 | 17:12:11 |
| synthesize | 1 | 9,297 | 56,004 | 52 | 17:12:11 | 17:13:03 |

- **claude-opus-5-5**: 3 agent · 86 calls · out 61,739 · in 174 · cache_read 7,711,911 · cache_create 364,706
- **claude-sonnet-5-5**: 6 agent · 15 calls · out 23,911 · in 30 · cache_read 388,270 · cache_create 304,528
- **claude-haiku-5-5**: 20 agent · 59 calls · out 28,031 · in 118 · cache_read 1,463,040 · cache_create 913,322

### S4 round 2 — wf_1d6a37ef-ab2 (26 agent, 47,319 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| baseline:diffBase | claude-sonnet-5-5 | 3 | 7,729 | 6 | 98,036 | 41 |
| synthesize:report | claude-sonnet-5-5 | 2 | 5,904 | 4 | 48,490 | 34 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 4,485 | 16 | 259,873 | 1003 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 9 | 4,470 | 18 | 306,091 | 1176 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 7 | 4,248 | 14 | 215,897 | 950 |
| review:measurement | claude-opus-5-5 | 9 | 4,008 | 18 | 426,147 | 69 |
| review:bugs | claude-opus-5-5 | 7 | 2,049 | 14 | 277,297 | 43 |
| review:conventions | claude-opus-5-5 | 7 | 1,948 | 14 | 282,491 | 38 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,187 | 4 | 38,434 | 114 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,157 | 4 | 38,434 | 13 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 945 | 4 | 38,490 | 188 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 708 | 4 | 38,457 | 12 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 687 | 4 | 38,490 | 116 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 683 | 4 | 38,460 | 6 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 667 | 4 | 38,450 | 6 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 652 | 4 | 38,457 | 9 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 651 | 4 | 38,490 | 129 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 634 | 4 | 38,457 | 16 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 633 | 4 | 6,994 | 342 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 630 | 4 | 38,457 | 9 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 621 | 4 | 38,457 | 14 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 616 | 4 | 38,457 | 12 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 592 | 4 | 38,457 | 7 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 554 | 4 | 38,457 | 9 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 485 | 4 | 34,946 | 244 |
| capture:provenance | claude-sonnet-5-5 | 2 | 376 | 4 | 33,713 | 6 |


wall: 3987s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 7,729 | 98,036 | 41 | 17:26:30 | 17:27:11 |
| machine | 20 | 25,305 | 1,400,705 | 3947 | 17:26:30 | 18:32:16 |
| review | 3 | 8,005 | 985,935 | 79 | 17:26:30 | 17:27:48 |
| capture | 1 | 376 | 33,713 | 6 | 18:32:16 | 18:32:22 |
| synthesize | 1 | 5,904 | 48,490 | 34 | 18:32:22 | 18:32:56 |

- **claude-sonnet-5-5**: 3 agent · 7 calls · out 14,009 · in 14 · cache_read 180,239 · cache_create 157,441
- **claude-haiku-5-5**: 20 agent · 58 calls · out 25,305 · in 116 · cache_read 1,400,705 · cache_create 909,849
- **claude-opus-5-5**: 3 agent · 23 calls · out 8,005 · in 46 · cache_read 985,935 · cache_create 162,191

### S4 round 3 — wf_4ba1ec47-7ae (17 agent, 35,776 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 14 | 7,802 | 28 | 828,691 | 110 |
| synthesize:report | claude-sonnet-5-5 | 2 | 5,282 | 4 | 52,264 | 31 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 4,402 | 16 | 260,978 | 1101 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 3,728 | 16 | 257,263 | 1000 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 6 | 3,277 | 12 | 171,359 | 966 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 2,041 | 4 | 38,419 | 114 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,602 | 4 | 38,419 | 14 |
| review:conventions | claude-opus-5-5 | 4 | 1,246 | 8 | 118,622 | 20 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 1,148 | 4 | 38,475 | 175 |
| review:measurement | claude-opus-5-5 | 3 | 1,107 | 6 | 80,496 | 18 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 855 | 4 | 38,428 | 250 |
| triage | claude-sonnet-5-5 | 2 | 801 | 4 | 36,515 | 8 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 570 | 4 | 38,475 | 116 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 535 | 4 | 38,435 | 6 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 511 | 4 | 38,475 | 110 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 508 | 4 | 38,445 | 5 |
| capture:provenance | claude-sonnet-5-5 | 2 | 361 | 4 | 33,698 | 5 |


wall: 3901s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 11 | 19,177 | 997,171 | 3856 | 18:35:51 | 19:40:07 |
| review | 3 | 10,155 | 1,027,809 | 112 | 18:35:51 | 18:37:43 |
| triage | 1 | 801 | 36,515 | 8 | 19:40:07 | 19:40:15 |
| capture | 1 | 361 | 33,698 | 5 | 19:40:15 | 19:40:21 |
| synthesize | 1 | 5,282 | 52,264 | 31 | 19:40:21 | 19:40:52 |

- **claude-opus-5-5**: 3 agent · 21 calls · out 10,155 · in 42 · cache_read 1,027,809 · cache_create 163,452
- **claude-sonnet-5-5**: 3 agent · 6 calls · out 6,444 · in 12 · cache_read 122,477 · cache_create 153,436
- **claude-haiku-5-5**: 11 agent · 38 calls · out 19,177 · in 76 · cache_read 997,171 · cache_create 535,287

