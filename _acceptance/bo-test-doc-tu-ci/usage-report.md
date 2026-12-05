### S4 round 1 — wf_2b4a7b84-4cd (20 agent, 73,558 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:measurement | claude-opus-5-5 | 16 | 15,601 | 32 | 1,310,112 | 180 |
| review:conventions | claude-opus-5-5 | 23 | 13,503 | 46 | 1,832,399 | 172 |
| review:bugs | claude-opus-5-5 | 9 | 11,994 | 18 | 516,567 | 129 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 9,550 | 6 | 104,896 | 54 |
| synthesize:report | claude-sonnet-5-5 | 2 | 8,705 | 4 | 56,543 | 53 |
| triage | claude-sonnet-5-5 | 2 | 5,197 | 4 | 42,290 | 36 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 842 | 4 | 38,730 | 10 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 815 | 4 | 38,730 | 12 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 760 | 4 | 38,730 | 12 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 701 | 4 | 38,730 | 9 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 690 | 4 | 38,730 | 9 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 683 | 4 | 38,730 | 34 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 653 | 4 | 38,730 | 10 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 644 | 4 | 38,730 | 11 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 640 | 4 | 38,730 | 12 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 624 | 4 | 35,120 | 6 |
| machine:node _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 559 | 4 | 38,729 | 11 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 503 | 4 | 38,730 | 12 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 457 | 4 | 38,730 | 14 |
| capture:provenance | claude-sonnet-5-5 | 2 | 437 | 4 | 33,866 | 12 |


wall: 295s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 9,550 | 104,896 | 54 | 06:00:08 | 06:01:02 |
| machine | 13 | 8,571 | 499,879 | 35 | 06:00:08 | 06:00:43 |
| review | 3 | 41,098 | 3,659,078 | 181 | 06:00:20 | 06:03:21 |
| triage | 1 | 5,197 | 42,290 | 37 | 06:03:21 | 06:03:58 |
| capture | 1 | 437 | 33,866 | 12 | 06:03:58 | 06:04:10 |
| synthesize | 1 | 8,705 | 56,543 | 53 | 06:04:10 | 06:05:03 |

- **claude-opus-5-5**: 3 agent · 48 calls · out 41,098 · in 96 · cache_read 3,659,078 · cache_create 296,893
- **claude-sonnet-5-5**: 4 agent · 9 calls · out 23,889 · in 18 · cache_read 237,595 · cache_create 228,329
- **claude-haiku-5-5**: 13 agent · 26 calls · out 8,571 · in 52 · cache_read 499,879 · cache_create 509,289

### S4 round 2 — wf_5306551c-0f7 (19 agent, 71,180 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:conventions | claude-opus-5-5 | 25 | 19,891 | 50 | 2,349,266 | 223 |
| review:bugs | claude-opus-5-5 | 22 | 16,392 | 44 | 1,782,890 | 192 |
| review:measurement | claude-opus-5-5 | 7 | 13,037 | 14 | 403,895 | 135 |
| synthesize:report | claude-sonnet-5-5 | 2 | 7,687 | 4 | 55,690 | 42 |
| triage | claude-sonnet-5-5 | 2 | 5,639 | 4 | 42,642 | 38 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 832 | 4 | 38,854 | 10 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 819 | 4 | 38,854 | 10 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 713 | 4 | 38,854 | 10 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 712 | 4 | 38,854 | 10 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 621 | 4 | 38,854 | 9 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 607 | 4 | 38,854 | 9 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 605 | 4 | 38,854 | 12 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 601 | 4 | 38,854 | 10 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 572 | 4 | 38,854 | 8 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 563 | 4 | 35,244 | 6 |
| machine:node _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 554 | 4 | 38,853 | 11 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 498 | 4 | 38,854 | 24 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 473 | 4 | 38,854 | 11 |
| capture:provenance | claude-sonnet-5-5 | 2 | 364 | 4 | 33,990 | 6 |


wall: 320s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 13 | 8,170 | 501,491 | 25 | 06:51:45 | 06:52:11 |
| review | 3 | 49,320 | 4,536,051 | 223 | 06:51:56 | 06:55:39 |
| triage | 1 | 5,639 | 42,642 | 38 | 06:55:39 | 06:56:17 |
| capture | 1 | 364 | 33,990 | 6 | 06:56:17 | 06:56:23 |
| synthesize | 1 | 7,687 | 55,690 | 42 | 06:56:23 | 06:57:05 |

- **claude-opus-5-5**: 3 agent · 54 calls · out 49,320 · in 108 · cache_read 4,536,051 · cache_create 340,352
- **claude-sonnet-5-5**: 3 agent · 6 calls · out 13,690 · in 12 · cache_read 132,322 · cache_create 166,800
- **claude-haiku-5-5**: 13 agent · 26 calls · out 8,170 · in 52 · cache_read 501,491 · cache_create 511,636

### S4 round 3 — wf_73549d31-1de (20 agent, 75,249 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:conventions | claude-opus-5-5 | 28 | 19,939 | 56 | 2,619,371 | 226 |
| review:bugs | claude-opus-5-5 | 22 | 18,175 | 44 | 1,912,917 | 207 |
| review:measurement | claude-opus-5-5 | 13 | 16,978 | 26 | 1,080,389 | 171 |
| synthesize:report | claude-sonnet-5-5 | 2 | 6,174 | 4 | 52,241 | 34 |
| triage | claude-sonnet-5-5 | 2 | 4,063 | 4 | 40,495 | 29 |
| triage | claude-sonnet-5-5 | 2 | 1,221 | 4 | 40,659 | 11 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 814 | 4 | 38,901 | 10 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 760 | 4 | 38,901 | 10 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 723 | 4 | 38,901 | 10 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 668 | 4 | 38,901 | 9 |
| machine:node _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 667 | 4 | 38,900 | 13 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 632 | 4 | 38,901 | 13 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 621 | 4 | 38,901 | 13 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 606 | 4 | 38,901 | 9 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 602 | 4 | 38,901 | 27 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 584 | 4 | 35,291 | 6 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 566 | 4 | 38,901 | 10 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 557 | 4 | 38,901 | 9 |
| machine:bash _acceptance/bo-test-doc-tu-ci/rang/ | claude-haiku-5-5 | 2 | 540 | 4 | 38,901 | 11 |
| capture:provenance | claude-sonnet-5-5 | 2 | 359 | 4 | 34,037 | 6 |


wall: 317s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 13 | 8,340 | 502,102 | 29 | 07:09:36 | 07:10:05 |
| review | 3 | 55,092 | 5,612,677 | 226 | 07:09:47 | 07:13:33 |
| triage | 2 | 5,284 | 81,154 | 40 | 07:13:33 | 07:14:14 |
| capture | 1 | 359 | 34,037 | 6 | 07:14:14 | 07:14:19 |
| synthesize | 1 | 6,174 | 52,241 | 34 | 07:14:20 | 07:14:53 |

- **claude-opus-5-5**: 3 agent · 63 calls · out 55,092 · in 126 · cache_read 5,612,677 · cache_create 366,713
- **claude-sonnet-5-5**: 4 agent · 8 calls · out 11,817 · in 16 · cache_read 167,432 · cache_create 205,061
- **claude-haiku-5-5**: 13 agent · 26 calls · out 8,340 · in 52 · cache_read 502,102 · cache_create 512,399

