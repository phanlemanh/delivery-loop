### S4 round 1 — wf_fcd71ce5-bfa (29 agent, 214,295 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 32 | 34,181 | 64 | 2,164,342 | 3101 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 27 | 28,375 | 54 | 1,624,328 | 2738 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 26 | 26,124 | 52 | 1,556,291 | 2601 |
| synthesize:report | claude-sonnet-5-6 | 11 | 16,170 | 22 | 1,045,742 | 3274 |
| baseline:diffBase | claude-sonnet-5-6 | 3 | 12,829 | 6 | 52,211 | 685 |
| machine:bash -c 'set -o pipefail; node --test -- | claude-haiku-5-5 | 11 | 11,200 | 22 | 511,397 | 1034 |
| judge:E8:domain-correctness | claude-sonnet-5-6 | 3 | 11,194 | 6 | 156,730 | 238 |
| judge:E8:operational-feasibility | claude-sonnet-5-6 | 4 | 9,523 | 8 | 305,851 | 238 |
| review:measurement | claude-opus-5-6 | 6 | 9,252 | 12 | 430,045 | 527 |
| review:conventions | claude-opus-5-6 | 7 | 8,816 | 14 | 597,559 | 369 |
| judge:E8:spec-alignment | claude-sonnet-5-6 | 3 | 8,520 | 6 | 150,633 | 292 |
| review:bugs | claude-opus-5-6 | 8 | 7,149 | 16 | 601,851 | 496 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 7 | 5,932 | 14 | 289,172 | 674 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 8 | 3,830 | 16 | 294,832 | 1249 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,356 | 6 | 88,963 | 3129 |
| refute:chay.sh | claude-sonnet-5-6 | 4 | 2,579 | 8 | 145,870 | 3165 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 6 | 2,515 | 12 | 191,043 | 958 |
| refute:chay.sh | claude-sonnet-5-6 | 3 | 2,422 | 6 | 87,578 | 3160 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 5 | 2,171 | 10 | 142,098 | 998 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,680 | 4 | 39,476 | 160 |
| triage | claude-sonnet-5-6 | 2 | 1,553 | 4 | 43,345 | 3140 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 3 | 939 | 6 | 52,335 | 834 |
| machine:bash _acceptance/release-3-11-0/chay.sh | claude-haiku-5-5 | 2 | 709 | 4 | 39,492 | 168 |
| machine:bash _acceptance/release-3-11-0/chay.sh | claude-haiku-5-5 | 2 | 660 | 4 | 39,492 | 163 |
| machine:bash _acceptance/release-3-11-0/chay.sh | claude-haiku-5-5 | 2 | 643 | 4 | 39,491 | 149 |
| machine:bash _acceptance/release-3-11-0/chay.sh | claude-haiku-5-5 | 2 | 553 | 4 | 39,490 | 176 |
| machine:bash _acceptance/release-3-11-0/chay.sh | claude-haiku-5-5 | 2 | 515 | 4 | 39,492 | 155 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 504 | 4 | 39,492 | 140 |
| capture:provenance | claude-sonnet-5-6 | 2 | 401 | 4 | 38,077 | 3170 |


wall: 3522s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 17 | 123,887 | 7,191,226 | 3377 | 03:31:43 | 04:27:59 |
| synthesize | 1 | 16,170 | 1,045,742 | 3522 | 03:31:43 | 04:30:24 |
| baseline | 1 | 12,829 | 52,211 | 933 | 03:31:43 | 03:47:15 |
| judge | 3 | 29,237 | 613,214 | 540 | 03:31:43 | 03:40:42 |
| review | 3 | 25,217 | 1,629,455 | 775 | 03:31:43 | 03:44:38 |
| refute | 2 | 5,001 | 233,448 | 3413 | 03:31:43 | 04:28:35 |
| triage | 1 | 1,553 | 43,345 | 3388 | 03:31:43 | 04:28:10 |
| capture | 1 | 401 | 38,077 | 3418 | 03:31:43 | 04:28:41 |

- **claude-haiku-5-5**: 17 agent · 142 calls · out 123,887 · in 284 · cache_read 7,191,226 · cache_create 1,001,762
- **claude-sonnet-5-6**: 9 agent · 35 calls · out 65,191 · in 70 · cache_read 2,026,037 · cache_create 869,238
- **claude-opus-5-6**: 3 agent · 21 calls · out 25,217 · in 42 · cache_read 1,629,455 · cache_create 405,033

### S4 round 2 (BLOCKED, quá giờ) — wf_2b104d6c-d72 (27 agent, 196,898 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 37 | 35,669 | 74 | 2,463,945 | 3612 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 30 | 30,638 | 60 | 1,816,773 | 2938 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 23 | 23,447 | 46 | 1,299,682 | 2162 |
| synthesize:report | claude-sonnet-5-6 | 6 | 12,968 | 12 | 421,437 | 78 |
| baseline:diffBase | claude-sonnet-5-6 | 3 | 12,589 | 6 | 48,056 | 553 |
| machine:bash -c 'set -o pipefail; node --test -- | claude-haiku-5-5 | 10 | 9,956 | 20 | 449,357 | 806 |
| judge:E8:operational-feasibility | claude-sonnet-5-6 | 4 | 9,458 | 8 | 300,944 | 60 |
| judge:E8:domain-correctness | claude-sonnet-5-6 | 3 | 9,143 | 6 | 169,439 | 57 |
| judge:E8:spec-alignment | claude-sonnet-5-6 | 4 | 8,755 | 8 | 233,149 | 56 |
| review:measurement | claude-opus-5-6 | 5 | 7,754 | 10 | 291,529 | 126 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 8 | 6,919 | 16 | 338,459 | 559 |
| review:conventions | claude-opus-5-6 | 7 | 6,015 | 14 | 497,025 | 121 |
| review:bugs | claude-opus-5-6 | 7 | 5,716 | 14 | 490,663 | 165 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,279 | 6 | 87,796 | 55 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 6 | 2,743 | 12 | 194,588 | 955 |
| triage | claude-sonnet-5-6 | 2 | 2,105 | 4 | 38,155 | 15 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 5 | 1,613 | 10 | 143,671 | 781 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 5 | 1,610 | 10 | 142,653 | 809 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 3 | 1,253 | 6 | 51,855 | 621 |
| machine:bash _acceptance/release-3-11-0/chay.sh | claude-haiku-5-5 | 2 | 887 | 4 | 38,982 | 8 |
| machine:bash _acceptance/release-3-11-0/chay.sh | claude-haiku-5-5 | 2 | 732 | 4 | 38,982 | 7 |
| machine:bash _acceptance/release-3-11-0/chay.sh | claude-haiku-5-5 | 2 | 731 | 4 | 39,006 | 8 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 709 | 4 | 38,982 | 8 |
| machine:bash _acceptance/release-3-11-0/chay.sh | claude-haiku-5-5 | 2 | 610 | 4 | 38,982 | 7 |
| machine:bash _acceptance/release-3-11-0/chay.sh | claude-haiku-5-5 | 2 | 586 | 4 | 38,980 | 13 |
| capture:provenance | claude-sonnet-5-6 | 2 | 533 | 4 | 34,198 | 10 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 480 | 4 | 38,966 | 21 |


wall: 3774s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 17 | 121,862 | 7,261,659 | 3669 | 04:33:31 | 05:34:40 |
| baseline | 1 | 12,589 | 48,056 | 554 | 04:33:31 | 04:42:44 |
| judge | 3 | 27,356 | 703,532 | 114 | 04:34:04 | 04:35:58 |
| review | 3 | 19,485 | 1,279,217 | 248 | 04:35:14 | 04:39:22 |
| triage | 1 | 2,105 | 38,155 | 16 | 05:34:40 | 05:34:56 |
| capture | 1 | 533 | 34,198 | 10 | 05:34:56 | 05:35:06 |
| synthesize | 1 | 12,968 | 421,437 | 79 | 05:35:06 | 05:36:24 |

- **claude-haiku-5-5**: 17 agent · 144 calls · out 121,862 · in 288 · cache_read 7,261,659 · cache_create 983,280
- **claude-sonnet-5-6**: 7 agent · 24 calls · out 55,551 · in 48 · cache_read 1,245,378 · cache_create 766,855
- **claude-opus-5-6**: 3 agent · 19 calls · out 19,485 · in 38 · cache_read 1,279,217 · cache_create 362,395

### S4 round 2 (thử lại) — wf_ee418733-4eb (26 agent, 158,096 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 25 | 23,579 | 50 | 1,446,382 | 2332 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 22 | 22,606 | 44 | 1,226,843 | 2091 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 21 | 22,202 | 42 | 1,235,196 | 1858 |
| baseline:diffBase | claude-sonnet-5-6 | 3 | 12,568 | 6 | 48,087 | 557 |
| machine:bash -c 'set -o pipefail; node --test -- | claude-haiku-5-5 | 11 | 11,296 | 22 | 506,311 | 963 |
| synthesize:report | claude-sonnet-5-6 | 7 | 11,075 | 14 | 536,059 | 67 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 9 | 8,052 | 18 | 391,804 | 689 |
| judge:E8:operational-feasibility | claude-sonnet-5-6 | 4 | 7,682 | 8 | 231,196 | 49 |
| judge:E8:spec-alignment | claude-sonnet-5-6 | 3 | 7,553 | 6 | 108,025 | 48 |
| judge:E8:domain-correctness | claude-sonnet-5-6 | 3 | 7,016 | 6 | 158,447 | 44 |
| review:bugs | claude-opus-5-6 | 7 | 3,446 | 14 | 475,592 | 77 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,323 | 6 | 87,900 | 29 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 6 | 3,082 | 12 | 190,079 | 905 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 8 | 2,934 | 16 | 291,941 | 1063 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 6 | 2,638 | 12 | 187,797 | 932 |
| review:conventions | claude-opus-5-6 | 4 | 1,586 | 8 | 168,211 | 35 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 4 | 1,541 | 8 | 97,329 | 753 |
| review:measurement | claude-opus-5-6 | 3 | 1,275 | 6 | 109,295 | 34 |
| machine:bash _acceptance/release-3-11-0/chay.sh | claude-haiku-5-5 | 2 | 704 | 4 | 39,014 | 9 |
| machine:bash _acceptance/release-3-11-0/chay.sh | claude-haiku-5-5 | 2 | 692 | 4 | 39,013 | 8 |
| machine:bash _acceptance/release-3-11-0/chay.sh | claude-haiku-5-5 | 2 | 623 | 4 | 39,062 | 7 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 598 | 4 | 39,014 | 14 |
| machine:bash _acceptance/release-3-11-0/chay.sh | claude-haiku-5-5 | 2 | 557 | 4 | 39,014 | 9 |
| machine:bash _acceptance/release-3-11-0/chay.sh | claude-haiku-5-5 | 2 | 554 | 4 | 39,012 | 17 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 512 | 4 | 38,998 | 35 |
| capture:provenance | claude-sonnet-5-6 | 2 | 402 | 4 | 34,230 | 5 |


wall: 2436s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 17 | 105,493 | 5,934,709 | 2364 | 05:41:56 | 06:21:20 |
| baseline | 1 | 12,568 | 48,087 | 558 | 05:41:56 | 05:51:14 |
| judge | 3 | 22,251 | 497,668 | 93 | 05:42:42 | 05:44:15 |
| review | 3 | 6,307 | 753,098 | 110 | 05:43:44 | 05:45:33 |
| capture | 1 | 402 | 34,230 | 5 | 06:21:20 | 06:21:25 |
| synthesize | 1 | 11,075 | 536,059 | 67 | 06:21:25 | 06:22:32 |

- **claude-haiku-5-5**: 17 agent · 129 calls · out 105,493 · in 258 · cache_read 5,934,709 · cache_create 983,025
- **claude-sonnet-5-6**: 6 agent · 22 calls · out 46,296 · in 44 · cache_read 1,116,044 · cache_create 694,887
- **claude-opus-5-6**: 3 agent · 14 calls · out 6,307 · in 28 · cache_read 753,098 · cache_create 264,333

