### S4 round 1 — wf_abc248f5-76d — wf_abc248f5-76d (27 agent, 117,830 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| judge:E8:domain-correctness | claude-sonnet-5-5 | 6 | 12,187 | 12 | 475,277 | 101 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 11,990 | 6 | 46,945 | 548 |
| synthesize:report | claude-sonnet-5-5 | 2 | 11,547 | 4 | 57,832 | 68 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 17 | 8,725 | 34 | 718,335 | 1965 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 14 | 7,618 | 28 | 564,058 | 1824 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 5 | 7,490 | 10 | 268,382 | 64 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 14 | 6,406 | 28 | 565,503 | 1828 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 5 | 6,080 | 10 | 296,919 | 55 |
| review:conventions | claude-opus-5-5 | 6 | 5,873 | 12 | 287,422 | 74 |
| review:measurement | claude-opus-5-5 | 5 | 5,322 | 10 | 209,335 | 69 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 6 | 4,991 | 12 | 226,537 | 447 |
| review:bugs | claude-opus-5-5 | 6 | 4,802 | 12 | 265,127 | 68 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 7 | 4,031 | 14 | 233,863 | 1051 |
| triage | claude-sonnet-5-5 | 2 | 3,694 | 4 | 39,982 | 26 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 6 | 3,566 | 12 | 182,347 | 858 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 9 | 3,540 | 18 | 338,232 | 1024 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,267 | 6 | 81,899 | 97 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 3 | 1,316 | 6 | 49,760 | 636 |
| machine:bash _acceptance/release-3-7-0/chay.sh d | claude-haiku-5-5 | 2 | 778 | 4 | 38,516 | 9 |
| machine:bash _acceptance/release-3-7-0/chay.sh l | claude-haiku-5-5 | 2 | 771 | 4 | 38,487 | 12 |
| machine:bash _acceptance/release-3-7-0/chay.sh c | claude-haiku-5-5 | 2 | 694 | 4 | 38,486 | 8 |
| machine:bash _acceptance/release-3-7-0/chay.sh g | claude-haiku-5-5 | 2 | 665 | 4 | 38,487 | 9 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 535 | 4 | 38,471 | 42 |
| machine:bash _acceptance/release-3-7-0/chay.sh g | claude-haiku-5-5 | 2 | 529 | 4 | 38,488 | 20 |
| machine:bash _acceptance/release-3-7-0/chay.sh v | claude-haiku-5-5 | 2 | 528 | 4 | 38,485 | 16 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 527 | 4 | 38,487 | 17 |
| capture:provenance | claude-sonnet-5-5 | 2 | 358 | 4 | 33,746 | 6 |


wall: 2067s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 11,990 | 46,945 | 548 | 08:43:23 | 08:52:31 |
| machine | 17 | 48,487 | 3,268,441 | 1967 | 08:43:23 | 09:16:10 |
| judge | 3 | 25,757 | 1,040,578 | 101 | 08:44:31 | 08:46:12 |
| review | 3 | 15,997 | 761,884 | 110 | 08:45:32 | 08:47:22 |
| triage | 1 | 3,694 | 39,982 | 26 | 09:16:10 | 09:16:36 |
| capture | 1 | 358 | 33,746 | 6 | 09:16:36 | 09:16:42 |
| synthesize | 1 | 11,547 | 57,832 | 68 | 09:16:42 | 09:17:50 |

- **claude-sonnet-5-5**: 7 agent · 25 calls · out 53,346 · in 50 · cache_read 1,219,083 · cache_create 707,654
- **claude-haiku-5-5**: 17 agent · 95 calls · out 48,487 · in 190 · cache_read 3,268,441 · cache_create 947,622
- **claude-opus-5-5**: 3 agent · 17 calls · out 15,997 · in 34 · cache_read 761,884 · cache_create 188,323

### S4 round 2 — wf_460aab6c-59c — wf_460aab6c-59c (27 agent, 158,142 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| judge:E8:spec-alignment | claude-sonnet-5-5 | 9 | 25,605 | 18 | 905,399 | 217 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 7 | 24,731 | 14 | 565,250 | 178 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 6 | 24,412 | 12 | 430,148 | 178 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 12,027 | 6 | 47,088 | 542 |
| synthesize:report | claude-sonnet-5-5 | 3 | 11,054 | 6 | 131,253 | 67 |
| review:conventions | claude-opus-5-5 | 13 | 9,083 | 26 | 770,814 | 101 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 16 | 7,703 | 32 | 647,688 | 1695 |
| review:measurement | claude-opus-5-5 | 8 | 6,844 | 16 | 417,740 | 75 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 12 | 5,687 | 24 | 465,447 | 1495 |
| review:bugs | claude-opus-5-5 | 8 | 5,554 | 16 | 387,553 | 63 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 4,534 | 16 | 280,881 | 1024 |
| triage | claude-sonnet-5-5 | 2 | 4,165 | 4 | 40,846 | 30 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 4 | 3,704 | 8 | 133,104 | 198 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,477 | 6 | 82,183 | 46 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,629 | 4 | 38,613 | 19 |
| machine:bash _acceptance/release-3-7-0/chay.sh g | claude-haiku-5-5 | 2 | 952 | 4 | 38,630 | 11 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 920 | 4 | 6,988 | 343 |
| machine:bash _acceptance/release-3-7-0/chay.sh l | claude-haiku-5-5 | 2 | 808 | 4 | 38,629 | 8 |
| machine:bash _acceptance/release-3-7-0/chay.sh g | claude-haiku-5-5 | 2 | 742 | 4 | 38,629 | 7 |
| machine:bash _acceptance/release-3-7-0/chay.sh c | claude-haiku-5-5 | 2 | 660 | 4 | 38,681 | 7 |
| machine:bash _acceptance/release-3-7-0/chay.sh d | claude-haiku-5-5 | 2 | 632 | 4 | 38,629 | 7 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 628 | 4 | 38,629 | 9 |
| machine:bash _acceptance/release-3-7-0/chay.sh v | claude-haiku-5-5 | 2 | 603 | 4 | 38,627 | 10 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 531 | 4 | 38,669 | 250 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 529 | 4 | 6,988 | 373 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 481 | 4 | 6,988 | 365 |
| capture:provenance | claude-sonnet-5-5 | 2 | 447 | 4 | 33,888 | 8 |


wall: 1801s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 12,027 | 47,088 | 542 | 09:28:50 | 09:37:52 |
| machine | 17 | 34,220 | 1,978,003 | 1696 | 09:28:50 | 09:57:06 |
| judge | 3 | 74,748 | 1,900,797 | 223 | 09:29:29 | 09:33:12 |
| review | 3 | 21,481 | 1,576,107 | 101 | 09:32:09 | 09:33:51 |
| triage | 1 | 4,165 | 40,846 | 30 | 09:57:06 | 09:57:36 |
| capture | 1 | 447 | 33,888 | 8 | 09:57:36 | 09:57:44 |
| synthesize | 1 | 11,054 | 131,253 | 67 | 09:57:44 | 09:58:51 |

- **claude-sonnet-5-5**: 7 agent · 32 calls · out 102,441 · in 64 · cache_read 2,153,872 · cache_create 866,181
- **claude-opus-5-5**: 3 agent · 29 calls · out 21,481 · in 58 · cache_read 1,576,107 · cache_create 205,894
- **claude-haiku-5-5**: 17 agent · 67 calls · out 34,220 · in 134 · cache_read 1,978,003 · cache_create 899,820

### release-3-7-0 S4 lượt 3 — wf_88ffa86c-0d0 (27 agent, 146,025 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 6 | 26,465 | 12 | 477,270 | 184 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 5 | 18,613 | 10 | 321,310 | 132 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 7 | 16,182 | 14 | 650,187 | 117 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 12,020 | 6 | 47,094 | 543 |
| synthesize:report | claude-sonnet-5-5 | 2 | 9,800 | 4 | 53,975 | 56 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 19 | 9,440 | 38 | 844,300 | 1889 |
| review:measurement | claude-opus-5-5 | 11 | 9,277 | 22 | 619,030 | 108 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 14 | 7,266 | 28 | 587,629 | 1793 |
| review:conventions | claude-opus-5-5 | 10 | 7,110 | 20 | 568,304 | 82 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 9 | 6,252 | 18 | 338,647 | 1166 |
| review:bugs | claude-opus-5-5 | 7 | 4,735 | 14 | 308,358 | 57 |
| triage | claude-sonnet-5-5 | 2 | 3,462 | 4 | 39,566 | 26 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,397 | 6 | 82,210 | 44 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 4 | 2,999 | 8 | 132,115 | 212 |
| machine:bash _acceptance/release-3-7-0/chay.sh g | claude-haiku-5-5 | 2 | 1,111 | 4 | 38,637 | 12 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 890 | 4 | 6,988 | 466 |
| machine:bash _acceptance/release-3-7-0/chay.sh c | claude-haiku-5-5 | 2 | 883 | 4 | 38,635 | 7 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 874 | 4 | 6,988 | 424 |
| machine:bash _acceptance/release-3-7-0/chay.sh v | claude-haiku-5-5 | 2 | 849 | 4 | 38,634 | 10 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 793 | 4 | 6,988 | 378 |
| machine:bash _acceptance/release-3-7-0/chay.sh l | claude-haiku-5-5 | 2 | 635 | 4 | 38,636 | 8 |
| machine:bash _acceptance/release-3-7-0/chay.sh g | claude-haiku-5-5 | 2 | 592 | 4 | 38,636 | 7 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 532 | 4 | 38,676 | 267 |
| machine:bash _acceptance/release-3-7-0/chay.sh d | claude-haiku-5-5 | 2 | 530 | 4 | 38,636 | 7 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 502 | 4 | 38,636 | 9 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 454 | 4 | 38,620 | 16 |
| capture:provenance | claude-sonnet-5-5 | 2 | 362 | 4 | 33,895 | 6 |


wall: 1978s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 12,020 | 47,094 | 543 | 10:05:45 | 10:14:48 |
| machine | 17 | 37,999 | 2,353,611 | 1890 | 10:05:45 | 10:37:15 |
| judge | 3 | 61,260 | 1,448,767 | 191 | 10:06:22 | 10:09:33 |
| review | 3 | 21,122 | 1,495,692 | 160 | 10:08:26 | 10:11:07 |
| triage | 1 | 3,462 | 39,566 | 26 | 10:37:15 | 10:37:41 |
| capture | 1 | 362 | 33,895 | 6 | 10:37:41 | 10:37:46 |
| synthesize | 1 | 9,800 | 53,975 | 56 | 10:37:46 | 10:38:43 |

- **claude-sonnet-5-5**: 7 agent · 27 calls · out 86,904 · in 54 · cache_read 1,623,297 · cache_create 846,034
- **claude-haiku-5-5**: 17 agent · 73 calls · out 37,999 · in 146 · cache_read 2,353,611 · cache_create 907,302
- **claude-opus-5-5**: 3 agent · 28 calls · out 21,122 · in 56 · cache_read 1,495,692 · cache_create 204,572

### release-3-7-0 S4 lượt 4 — wf_76382a94-397 (27 agent, 124,631 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 10 | 17,208 | 20 | 959,006 | 134 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 6 | 15,665 | 12 | 417,067 | 118 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 11,965 | 6 | 47,120 | 541 |
| synthesize:report | claude-sonnet-5-5 | 2 | 10,143 | 4 | 52,921 | 61 |
| review:measurement | claude-opus-5-5 | 12 | 10,001 | 24 | 693,812 | 114 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 7 | 9,836 | 14 | 541,352 | 77 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 14 | 8,194 | 28 | 569,827 | 1523 |
| review:conventions | claude-opus-5-5 | 10 | 7,165 | 20 | 517,047 | 80 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 11 | 5,622 | 22 | 417,045 | 1370 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 7 | 5,128 | 14 | 229,784 | 944 |
| review:bugs | claude-opus-5-5 | 8 | 4,496 | 16 | 401,466 | 54 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,331 | 6 | 82,282 | 39 |
| triage | claude-sonnet-5-5 | 2 | 3,298 | 4 | 39,396 | 24 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 4 | 3,161 | 8 | 132,225 | 180 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,677 | 4 | 38,645 | 17 |
| machine:bash _acceptance/release-3-7-0/chay.sh g | claude-haiku-5-5 | 2 | 995 | 4 | 38,662 | 11 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 773 | 4 | 6,988 | 349 |
| machine:bash _acceptance/release-3-7-0/chay.sh l | claude-haiku-5-5 | 2 | 769 | 4 | 38,661 | 8 |
| machine:bash _acceptance/release-3-7-0/chay.sh c | claude-haiku-5-5 | 2 | 763 | 4 | 38,713 | 8 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 711 | 4 | 6,988 | 320 |
| machine:bash _acceptance/release-3-7-0/chay.sh d | claude-haiku-5-5 | 2 | 618 | 4 | 38,661 | 6 |
| machine:bash _acceptance/release-3-7-0/chay.sh g | claude-haiku-5-5 | 2 | 606 | 4 | 38,661 | 7 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 603 | 4 | 38,701 | 227 |
| machine:bash _acceptance/release-3-7-0/chay.sh v | claude-haiku-5-5 | 2 | 601 | 4 | 38,659 | 9 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 505 | 4 | 38,661 | 8 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 433 | 4 | 6,988 | 345 |
| capture:provenance | claude-sonnet-5-5 | 2 | 364 | 4 | 33,920 | 6 |


wall: 1615s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 11,965 | 47,120 | 541 | 11:21:54 | 11:30:55 |
| machine | 17 | 34,490 | 1,800,151 | 1524 | 11:21:54 | 11:47:18 |
| judge | 3 | 42,709 | 1,917,425 | 137 | 11:22:31 | 11:24:48 |
| review | 3 | 21,662 | 1,612,325 | 170 | 11:23:52 | 11:26:42 |
| triage | 1 | 3,298 | 39,396 | 24 | 11:47:18 | 11:47:42 |
| capture | 1 | 364 | 33,920 | 6 | 11:47:42 | 11:47:48 |
| synthesize | 1 | 10,143 | 52,921 | 61 | 11:47:48 | 11:48:49 |

- **claude-sonnet-5-5**: 7 agent · 32 calls · out 68,479 · in 64 · cache_read 2,090,782 · cache_create 804,250
- **claude-opus-5-5**: 3 agent · 30 calls · out 21,662 · in 60 · cache_read 1,612,325 · cache_create 212,272
- **claude-haiku-5-5**: 17 agent · 63 calls · out 34,490 · in 126 · cache_read 1,800,151 · cache_create 897,403

