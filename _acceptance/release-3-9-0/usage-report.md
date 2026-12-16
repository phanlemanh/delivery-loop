### S4 round 1 — wf_00d08390-fe3 (28 agent, 125,356 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| judge:E8:spec-alignment | claude-sonnet-5-5 | 8 | 16,093 | 16 | 570,182 | 111 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 8 | 15,021 | 16 | 650,621 | 109 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 11 | 14,818 | 22 | 1,062,962 | 107 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 11,634 | 6 | 34,257 | 537 |
| review:conventions | claude-opus-5-5 | 16 | 9,994 | 32 | 876,746 | 104 |
| synthesize:report | claude-sonnet-5-5 | 2 | 9,709 | 4 | 40,562 | 62 |
| review:bugs | claude-opus-5-5 | 10 | 6,944 | 20 | 398,578 | 98 |
| review:measurement | claude-opus-5-5 | 8 | 6,418 | 16 | 332,171 | 67 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 11 | 5,937 | 22 | 279,635 | 1351 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 9 | 4,411 | 18 | 222,902 | 1208 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 5 | 3,873 | 10 | 120,937 | 230 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,221 | 6 | 54,253 | 34 |
| triage | claude-sonnet-5-5 | 2 | 2,935 | 4 | 26,920 | 21 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 6 | 2,866 | 12 | 123,077 | 859 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,711 | 4 | 7,054 | 464 |
| refute:chay.sh | claude-sonnet-5-5 | 4 | 1,692 | 8 | 81,301 | 30 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,421 | 4 | 26,164 | 12 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 994 | 4 | 7,054 | 324 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 771 | 4 | 26,220 | 297 |
| machine:bash _acceptance/release-3-9-0/chay.sh l | claude-haiku-5-5 | 2 | 656 | 4 | 26,180 | 6 |
| machine:bash _acceptance/release-3-9-0/chay.sh c | claude-haiku-5-5 | 2 | 649 | 4 | 26,232 | 5 |
| machine:bash _acceptance/release-3-9-0/chay.sh g | claude-haiku-5-5 | 2 | 623 | 4 | 26,181 | 9 |
| machine:bash _acceptance/release-3-9-0/chay.sh g | claude-haiku-5-5 | 2 | 593 | 4 | 26,180 | 5 |
| machine:bash _acceptance/release-3-9-0/chay.sh d | claude-haiku-5-5 | 2 | 589 | 4 | 26,180 | 5 |
| machine:bash _acceptance/release-3-9-0/chay.sh v | claude-haiku-5-5 | 2 | 587 | 4 | 26,178 | 8 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 469 | 4 | 26,220 | 237 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 444 | 4 | 26,180 | 5 |
| capture:provenance | claude-sonnet-5-5 | 2 | 283 | 4 | 21,374 | 4 |


wall: 1471s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 11,634 | 34,257 | 537 | 08:15:08 | 08:24:06 |
| machine | 17 | 29,815 | 1,076,827 | 1353 | 08:15:08 | 08:37:41 |
| judge | 3 | 45,932 | 2,283,765 | 118 | 08:15:36 | 08:17:34 |
| review | 3 | 23,356 | 1,607,495 | 104 | 08:17:23 | 08:19:07 |
| triage | 1 | 2,935 | 26,920 | 21 | 08:37:41 | 08:38:02 |
| refute | 1 | 1,692 | 81,301 | 30 | 08:38:02 | 08:38:33 |
| capture | 1 | 283 | 21,374 | 4 | 08:38:33 | 08:38:37 |
| synthesize | 1 | 9,709 | 40,562 | 62 | 08:38:37 | 08:39:39 |

- **claude-sonnet-5-5**: 8 agent · 40 calls · out 72,185 · in 80 · cache_read 2,488,179 · cache_create 741,097
- **claude-opus-5-5**: 3 agent · 34 calls · out 23,356 · in 68 · cache_read 1,607,495 · cache_create 189,391
- **claude-haiku-5-5**: 17 agent · 58 calls · out 29,815 · in 116 · cache_read 1,076,827 · cache_create 543,261

### S4 round 2 — wf_1b601dc1-478 (27 agent, 114,168 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| judge:E8:spec-alignment | claude-sonnet-5-5 | 10 | 13,556 | 20 | 855,280 | 102 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 9 | 12,633 | 18 | 793,615 | 99 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 14 | 11,595 | 28 | 1,169,877 | 94 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 11,583 | 6 | 34,254 | 539 |
| review:conventions | claude-opus-5-5 | 21 | 9,896 | 42 | 1,185,214 | 110 |
| review:measurement | claude-opus-5-5 | 9 | 9,084 | 18 | 372,524 | 94 |
| synthesize:report | claude-sonnet-5-5 | 2 | 8,201 | 4 | 38,560 | 44 |
| review:bugs | claude-opus-5-5 | 10 | 6,839 | 20 | 402,422 | 93 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 10 | 5,210 | 20 | 245,215 | 1215 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 10 | 4,675 | 20 | 316,948 | 1366 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 5 | 4,112 | 10 | 121,325 | 239 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,398 | 6 | 54,310 | 36 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 6 | 2,775 | 12 | 150,880 | 890 |
| triage | claude-sonnet-5-5 | 2 | 1,942 | 4 | 25,434 | 15 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,599 | 4 | 7,054 | 493 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 859 | 4 | 7,054 | 323 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 748 | 4 | 26,216 | 299 |
| machine:bash _acceptance/release-3-9-0/chay.sh l | claude-haiku-5-5 | 2 | 704 | 4 | 26,176 | 6 |
| machine:bash _acceptance/release-3-9-0/chay.sh d | claude-haiku-5-5 | 2 | 679 | 4 | 26,176 | 6 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 657 | 4 | 26,160 | 10 |
| machine:bash _acceptance/release-3-9-0/chay.sh g | claude-haiku-5-5 | 2 | 643 | 4 | 26,176 | 6 |
| machine:bash _acceptance/release-3-9-0/chay.sh c | claude-haiku-5-5 | 2 | 576 | 4 | 26,205 | 5 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 516 | 4 | 26,216 | 240 |
| machine:bash _acceptance/release-3-9-0/chay.sh v | claude-haiku-5-5 | 2 | 484 | 4 | 26,174 | 8 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 473 | 4 | 26,176 | 5 |
| machine:bash _acceptance/release-3-9-0/chay.sh g | claude-haiku-5-5 | 2 | 433 | 4 | 26,177 | 8 |
| capture:provenance | claude-sonnet-5-5 | 2 | 298 | 4 | 21,370 | 4 |


wall: 1431s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 11,583 | 34,254 | 539 | 09:01:48 | 09:10:47 |
| machine | 17 | 28,541 | 1,164,638 | 1368 | 09:01:48 | 09:24:36 |
| judge | 3 | 37,784 | 2,818,772 | 113 | 09:02:14 | 09:04:07 |
| review | 3 | 25,819 | 1,960,160 | 112 | 09:03:49 | 09:05:41 |
| triage | 1 | 1,942 | 25,434 | 15 | 09:24:36 | 09:24:51 |
| capture | 1 | 298 | 21,370 | 5 | 09:24:51 | 09:24:55 |
| synthesize | 1 | 8,201 | 38,560 | 44 | 09:24:56 | 09:25:40 |

- **claude-sonnet-5-5**: 7 agent · 42 calls · out 59,808 · in 84 · cache_read 2,938,390 · cache_create 647,678
- **claude-opus-5-5**: 3 agent · 40 calls · out 25,819 · in 80 · cache_read 1,960,160 · cache_create 199,016
- **claude-haiku-5-5**: 17 agent · 58 calls · out 28,541 · in 116 · cache_read 1,164,638 · cache_create 570,050

