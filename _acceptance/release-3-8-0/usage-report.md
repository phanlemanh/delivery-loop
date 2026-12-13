### S4 round 1 — wf_14e3fc96-ee4 — wf_14e3fc96-ee4 (27 agent, 116,929 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 19 | 16,774 | 38 | 1,894,050 | 139 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 7 | 12,945 | 14 | 541,573 | 99 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 11 | 12,212 | 22 | 1,115,265 | 98 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 11,902 | 6 | 34,928 | 541 |
| synthesize:report | claude-sonnet-5-5 | 2 | 9,646 | 4 | 40,799 | 55 |
| review:conventions | claude-opus-5-5 | 9 | 8,508 | 18 | 363,417 | 81 |
| review:measurement | claude-opus-5-5 | 7 | 6,357 | 14 | 247,476 | 65 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 11 | 5,833 | 22 | 286,442 | 1122 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 11 | 5,043 | 22 | 287,957 | 1281 |
| review:bugs | claude-opus-5-5 | 9 | 4,795 | 18 | 344,337 | 54 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 10 | 4,458 | 20 | 242,593 | 775 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,390 | 6 | 54,587 | 40 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 4 | 3,197 | 8 | 89,112 | 179 |
| triage | claude-sonnet-5-5 | 2 | 1,784 | 4 | 26,058 | 14 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,616 | 4 | 26,599 | 314 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 1,313 | 4 | 26,608 | 281 |
| machine:bash _acceptance/release-3-8-0/chay.sh g | claude-haiku-5-5 | 2 | 1,261 | 4 | 26,616 | 12 |
| machine:bash _acceptance/release-3-8-0/chay.sh c | claude-haiku-5-5 | 2 | 936 | 4 | 26,614 | 8 |
| machine:bash _acceptance/release-3-8-0/chay.sh l | claude-haiku-5-5 | 2 | 758 | 4 | 26,615 | 8 |
| machine:bash _acceptance/release-3-8-0/chay.sh d | claude-haiku-5-5 | 2 | 739 | 4 | 26,615 | 7 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 739 | 4 | 26,655 | 248 |
| machine:bash _acceptance/release-3-8-0/chay.sh v | claude-haiku-5-5 | 2 | 517 | 4 | 26,613 | 8 |
| machine:bash _acceptance/release-3-8-0/chay.sh g | claude-haiku-5-5 | 2 | 494 | 4 | 26,615 | 5 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 473 | 4 | 26,655 | 195 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 469 | 4 | 26,615 | 7 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 428 | 4 | 26,599 | 10 |
| capture:provenance | claude-sonnet-5-5 | 2 | 342 | 4 | 21,830 | 6 |


wall: 1358s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 11,902 | 34,928 | 541 | 04:09:33 | 04:18:34 |
| machine | 17 | 31,664 | 1,280,110 | 1282 | 04:09:33 | 04:30:54 |
| judge | 3 | 41,931 | 3,550,888 | 141 | 04:10:08 | 04:12:29 |
| review | 3 | 19,660 | 955,230 | 107 | 04:11:47 | 04:13:34 |
| triage | 1 | 1,784 | 26,058 | 14 | 04:30:54 | 04:31:08 |
| capture | 1 | 342 | 21,830 | 6 | 04:31:08 | 04:31:14 |
| synthesize | 1 | 9,646 | 40,799 | 55 | 04:31:15 | 04:32:10 |

- **claude-sonnet-5-5**: 7 agent · 46 calls · out 65,605 · in 92 · cache_read 3,674,503 · cache_create 771,692
- **claude-opus-5-5**: 3 agent · 25 calls · out 19,660 · in 50 · cache_read 955,230 · cache_create 163,841
- **claude-haiku-5-5**: 17 agent · 63 calls · out 31,664 · in 126 · cache_read 1,280,110 · cache_create 504,221


### S4 round 2 — wf_cddc1862-868 — wf_cddc1862-868 (27 agent, 103,452 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 11 | 12,258 | 22 | 924,387 | 102 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 11,844 | 6 | 34,936 | 542 |
| review:conventions | claude-opus-5-5 | 11 | 10,983 | 22 | 548,263 | 106 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 10 | 9,932 | 20 | 761,008 | 82 |
| synthesize:report | claude-sonnet-5-5 | 2 | 9,380 | 4 | 40,496 | 54 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 11 | 7,343 | 22 | 317,603 | 1323 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 10 | 5,496 | 20 | 244,919 | 801 |
| review:measurement | claude-opus-5-5 | 8 | 5,326 | 16 | 283,199 | 54 |
| review:bugs | claude-opus-5-5 | 7 | 4,592 | 14 | 268,799 | 46 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 9 | 4,291 | 18 | 208,299 | 1190 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,391 | 6 | 54,627 | 40 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 4 | 3,152 | 8 | 89,309 | 159 |
| triage | claude-sonnet-5-5 | 2 | 2,529 | 4 | 26,525 | 19 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 4 | 2,075 | 8 | 132,689 | 19 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,647 | 4 | 26,607 | 13 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,613 | 4 | 26,607 | 303 |
| machine:bash _acceptance/release-3-8-0/chay.sh g | claude-haiku-5-5 | 2 | 1,240 | 4 | 26,624 | 10 |
| machine:bash _acceptance/release-3-8-0/chay.sh c | claude-haiku-5-5 | 2 | 971 | 4 | 26,622 | 9 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 831 | 4 | 26,616 | 258 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 772 | 4 | 26,663 | 232 |
| machine:bash _acceptance/release-3-8-0/chay.sh l | claude-haiku-5-5 | 2 | 708 | 4 | 26,623 | 7 |
| machine:bash _acceptance/release-3-8-0/chay.sh v | claude-haiku-5-5 | 2 | 614 | 4 | 26,621 | 8 |
| machine:bash _acceptance/release-3-8-0/chay.sh d | claude-haiku-5-5 | 2 | 588 | 4 | 26,623 | 6 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 586 | 4 | 26,663 | 178 |
| machine:bash _acceptance/release-3-8-0/chay.sh g | claude-haiku-5-5 | 2 | 494 | 4 | 26,623 | 5 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 460 | 4 | 26,623 | 6 |
| capture:provenance | claude-sonnet-5-5 | 2 | 336 | 4 | 21,838 | 5 |


wall: 1404s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 11,844 | 34,936 | 542 | 04:54:39 | 05:03:41 |
| machine | 17 | 34,197 | 1,234,272 | 1324 | 04:54:39 | 05:16:43 |
| judge | 3 | 24,265 | 1,818,084 | 105 | 04:55:13 | 04:56:58 |
| review | 3 | 20,901 | 1,100,261 | 140 | 04:55:32 | 04:57:53 |
| triage | 1 | 2,529 | 26,525 | 19 | 05:16:43 | 05:17:02 |
| capture | 1 | 336 | 21,838 | 5 | 05:17:02 | 05:17:07 |
| synthesize | 1 | 9,380 | 40,496 | 54 | 05:17:09 | 05:18:03 |

- **claude-sonnet-5-5**: 7 agent · 34 calls · out 48,354 · in 68 · cache_read 1,941,879 · cache_create 566,895
- **claude-opus-5-5**: 3 agent · 26 calls · out 20,901 · in 52 · cache_read 1,100,261 · cache_create 177,682
- **claude-haiku-5-5**: 17 agent · 61 calls · out 34,197 · in 122 · cache_read 1,234,272 · cache_create 504,452

