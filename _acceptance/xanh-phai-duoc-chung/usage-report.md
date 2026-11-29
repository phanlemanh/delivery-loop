### S4 round 1 — wf_ee487edb-fa7 (31 agent, 108,097 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 21 | 16,984 | 42 | 1,984,097 | 237 |
| review:measurement | claude-opus-5-5 | 7 | 15,034 | 14 | 465,179 | 164 |
| review:conventions | claude-opus-5-5 | 21 | 13,632 | 44 | 1,845,212 | 198 |
| synthesize:report | claude-sonnet-5-5 | 2 | 11,567 | 4 | 61,539 | 64 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 8,988 | 6 | 101,285 | 48 |
| triage | claude-sonnet-5-5 | 2 | 7,205 | 4 | 42,367 | 50 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 11 | 6,641 | 22 | 398,242 | 1368 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 5,373 | 16 | 263,325 | 1000 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 5,292 | 16 | 268,742 | 922 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 2,009 | 4 | 38,319 | 113 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,721 | 4 | 38,319 | 16 |
| refute:xanh-phai-duoc-chung.test.mjs | claude-sonnet-5-5 | 3 | 1,159 | 6 | 81,796 | 13 |
| refute:acceptance-verify.js | claude-sonnet-5-5 | 3 | 1,058 | 6 | 78,696 | 12 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 846 | 4 | 34,831 | 278 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 786 | 4 | 38,375 | 171 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 750 | 4 | 38,345 | 9 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 726 | 4 | 38,345 | 14 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 705 | 4 | 38,345 | 17 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 704 | 4 | 38,345 | 11 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 699 | 4 | 38,375 | 127 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 655 | 4 | 38,345 | 199 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 651 | 4 | 38,345 | 24 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 632 | 4 | 38,345 | 9 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 631 | 4 | 38,345 | 6 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 605 | 4 | 38,345 | 9 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 571 | 4 | 38,345 | 26 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 556 | 4 | 38,345 | 8 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 534 | 4 | 38,335 | 6 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 514 | 4 | 38,345 | 15 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 501 | 4 | 38,375 | 188 |
| capture:provenance | claude-sonnet-5-5 | 2 | 368 | 4 | 33,596 | 6 |


wall: 4329s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 8,988 | 101,285 | 48 | 03:26:16 | 03:27:04 |
| machine | 22 | 32,102 | 1,655,378 | 4195 | 03:26:16 | 04:36:11 |
| review | 3 | 45,650 | 4,294,488 | 240 | 03:26:26 | 03:30:26 |
| triage | 1 | 7,205 | 42,367 | 50 | 04:36:11 | 04:37:01 |
| refute | 2 | 2,217 | 160,492 | 14 | 04:37:01 | 04:37:16 |
| capture | 1 | 368 | 33,596 | 6 | 04:37:16 | 04:37:21 |
| synthesize | 1 | 11,567 | 61,539 | 64 | 04:37:21 | 04:38:25 |

- **claude-opus-5-5**: 3 agent · 49 calls · out 45,650 · in 100 · cache_read 4,294,488 · cache_create 366,126
- **claude-sonnet-5-5**: 6 agent · 15 calls · out 30,345 · in 30 · cache_read 399,279 · cache_create 323,576
- **claude-haiku-5-5**: 22 agent · 65 calls · out 32,102 · in 130 · cache_read 1,655,378 · cache_create 956,487

### S4 round 2 — wf_ca6eda7a-f79 (27 agent, 50,087 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:measurement | claude-opus-5-5 | 7 | 7,289 | 14 | 371,171 | 93 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 11 | 6,509 | 22 | 398,437 | 1368 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 5,337 | 16 | 269,791 | 1038 |
| synthesize:report | claude-sonnet-5-5 | 2 | 4,891 | 4 | 49,946 | 28 |
| review:bugs | claude-opus-5-5 | 7 | 3,998 | 16 | 325,315 | 58 |
| review:conventions | claude-opus-5-5 | 9 | 3,697 | 18 | 420,668 | 60 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 6 | 3,362 | 12 | 172,139 | 890 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,893 | 4 | 38,295 | 111 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 1,308 | 4 | 34,807 | 273 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 896 | 4 | 38,351 | 167 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 807 | 4 | 38,321 | 12 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 804 | 4 | 38,321 | 18 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 706 | 4 | 38,321 | 6 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 706 | 4 | 38,321 | 198 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 705 | 4 | 38,321 | 26 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 681 | 4 | 38,321 | 15 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 660 | 4 | 38,351 | 114 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 659 | 4 | 38,351 | 114 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 656 | 4 | 38,321 | 10 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 654 | 4 | 38,321 | 12 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 652 | 4 | 38,311 | 6 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 641 | 4 | 38,321 | 9 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 612 | 4 | 38,321 | 17 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 564 | 4 | 38,321 | 10 |
| machine:bash _acceptance/xanh-phai-duoc-chung/ra | claude-haiku-5-5 | 2 | 545 | 4 | 38,321 | 30 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 483 | 4 | 38,295 | 11 |
| capture:provenance | claude-sonnet-5-5 | 2 | 372 | 4 | 33,572 | 6 |


wall: 4133s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 22 | 29,840 | 1,564,980 | 4098 | 04:47:31 | 05:55:49 |
| review | 3 | 14,984 | 1,117,154 | 95 | 04:47:41 | 04:49:16 |
| capture | 1 | 372 | 33,572 | 6 | 05:55:49 | 05:55:55 |
| synthesize | 1 | 4,891 | 49,946 | 28 | 05:55:55 | 05:56:23 |

- **claude-opus-5-5**: 3 agent · 23 calls · out 14,984 · in 48 · cache_read 1,117,154 · cache_create 207,559
- **claude-haiku-5-5**: 22 agent · 63 calls · out 29,840 · in 126 · cache_read 1,564,980 · cache_create 953,627
- **claude-sonnet-5-5**: 2 agent · 4 calls · out 5,263 · in 8 · cache_read 83,518 · cache_create 102,897

### S4 round 3 — wf_360b24d0-cfe (16 agent, 32,139 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 6,209 | 16 | 261,728 | 1068 |
| synthesize:report | claude-sonnet-5-5 | 3 | 5,683 | 6 | 124,668 | 36 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 10 | 5,082 | 20 | 351,121 | 1263 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 6 | 3,461 | 12 | 172,375 | 1022 |
| review:bugs | claude-opus-5-5 | 7 | 2,408 | 14 | 291,862 | 37 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,683 | 4 | 38,281 | 15 |
| review:conventions | claude-opus-5-5 | 4 | 1,284 | 8 | 131,827 | 20 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 1,077 | 4 | 38,290 | 231 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,032 | 4 | 38,281 | 111 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 816 | 4 | 38,337 | 185 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 678 | 4 | 38,337 | 121 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 674 | 4 | 38,337 | 127 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 649 | 4 | 38,297 | 6 |
| review:measurement | claude-opus-5-5 | 2 | 525 | 4 | 42,133 | 10 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 505 | 4 | 38,307 | 5 |
| capture:provenance | claude-sonnet-5-5 | 2 | 373 | 4 | 33,558 | 6 |


wall: 4197s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 11 | 21,866 | 1,091,691 | 4155 | 05:58:39 | 07:07:54 |
| review | 3 | 4,217 | 465,822 | 39 | 05:58:39 | 05:59:18 |
| capture | 1 | 373 | 33,558 | 6 | 07:07:54 | 07:08:00 |
| synthesize | 1 | 5,683 | 124,668 | 36 | 07:08:00 | 07:08:36 |

- **claude-haiku-5-5**: 11 agent · 40 calls · out 21,866 · in 80 · cache_read 1,091,691 · cache_create 534,752
- **claude-sonnet-5-5**: 2 agent · 5 calls · out 6,056 · in 10 · cache_read 158,226 · cache_create 109,772
- **claude-opus-5-5**: 3 agent · 13 calls · out 4,217 · in 26 · cache_read 465,822 · cache_create 144,875

