### S4 round 1 — wf_d84a1e3c-df2 (20 agent, 141,132 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-fable-5-2 | 26 | 33,420 | 52 | 2,954,735 | 1846 |
| review:conventions | claude-fable-5-2 | 37 | 32,795 | 74 | 4,938,286 | 1651 |
| review:measurement | claude-fable-5-2 | 13 | 31,718 | 26 | 1,219,256 | 680 |
| synthesize:report | claude-sonnet-5-5 | 3 | 9,044 | 6 | 130,600 | 55 |
| machine:bash _acceptance/luat-mau-luot-cham-cua- | claude-haiku-5-5 | 18 | 7,592 | 36 | 804,243 | 1897 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 6,692 | 6 | 98,846 | 45 |
| triage | claude-sonnet-5-5 | 2 | 2,905 | 4 | 44,618 | 23 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 2 | 2,580 | 4 | 39,378 | 22 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 2 | 2,312 | 4 | 39,380 | 19 |
| triage | claude-sonnet-5-5 | 2 | 2,272 | 4 | 42,586 | 20 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 2 | 2,148 | 4 | 35,533 | 17 |
| machine:bash _acceptance/luat-mau-luot-cham-cua- | claude-haiku-5-5 | 2 | 1,149 | 4 | 39,215 | 13 |
| refute:evals.yaml | claude-sonnet-5-5 | 3 | 1,065 | 6 | 79,908 | 13 |
| machine:bash _acceptance/luat-mau-luot-cham-cua- | claude-haiku-5-5 | 2 | 994 | 4 | 39,215 | 13 |
| machine:bash _acceptance/luat-mau-luot-cham-cua- | claude-haiku-5-5 | 2 | 953 | 4 | 39,215 | 13 |
| machine:bash _acceptance/luat-mau-luot-cham-cua- | claude-haiku-5-5 | 2 | 928 | 4 | 39,215 | 11 |
| machine:bash _acceptance/luat-mau-luot-cham-cua- | claude-haiku-5-5 | 2 | 922 | 4 | 39,215 | 20 |
| machine:bash _acceptance/luat-mau-luot-cham-cua- | claude-haiku-5-5 | 2 | 696 | 4 | 39,215 | 10 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 595 | 4 | 35,561 | 7 |
| capture:provenance | claude-sonnet-5-5 | 2 | 352 | 4 | 34,333 | 7 |


wall: 2016s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 8 | 13,829 | 1,075,094 | 1898 | 03:52:13 | 04:23:51 |
| baseline | 1 | 6,692 | 98,846 | 45 | 03:52:13 | 03:52:58 |
| judge | 3 | 7,040 | 114,291 | 24 | 03:52:13 | 03:52:37 |
| review | 3 | 97,933 | 9,112,277 | 1851 | 03:52:20 | 04:23:11 |
| triage | 2 | 5,177 | 87,204 | 44 | 04:23:51 | 04:24:35 |
| refute | 1 | 1,065 | 79,908 | 13 | 04:24:35 | 04:24:48 |
| capture | 1 | 352 | 34,333 | 7 | 04:24:48 | 04:24:55 |
| synthesize | 1 | 9,044 | 130,600 | 55 | 04:24:55 | 04:25:49 |

- **claude-fable-5-2**: 3 agent · 76 calls · out 97,933 · in 152 · cache_read 9,112,277 · cache_create 1,119,400
- **claude-sonnet-5-5**: 9 agent · 21 calls · out 29,370 · in 42 · cache_read 545,182 · cache_create 494,385
- **claude-haiku-5-5**: 8 agent · 32 calls · out 13,829 · in 64 · cache_read 1,075,094 · cache_create 377,059

### S4 round 2 — wf_b653f987-d57 (11 agent, 39,218 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| machine:bash _acceptance/luat-mau-luot-cham-cua- | claude-haiku-5-5 | 8 | 8,083 | 16 | 337,762 | 597 |
| review:bugs | claude-fable-5-2 | 10 | 7,334 | 22 | 632,151 | 98 |
| review:conventions | claude-fable-5-2 | 7 | 4,261 | 16 | 359,633 | 53 |
| review:measurement | claude-fable-5-2 | 8 | 4,119 | 16 | 510,901 | 56 |
| synthesize:report | claude-sonnet-5-5 | 2 | 3,791 | 4 | 50,869 | 31 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 3,104 | 6 | 88,792 | 30 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 2 | 2,712 | 4 | 39,360 | 22 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 2 | 2,625 | 4 | 39,358 | 22 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 2 | 2,178 | 4 | 35,513 | 18 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 657 | 4 | 35,541 | 9 |
| capture:provenance | claude-sonnet-5-5 | 2 | 354 | 4 | 34,280 | 8 |


wall: 637s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 2 | 8,740 | 373,303 | 599 | 04:35:01 | 04:44:59 |
| review | 3 | 15,714 | 1,502,685 | 99 | 04:35:01 | 04:36:39 |
| baseline | 1 | 3,104 | 88,792 | 30 | 04:35:01 | 04:35:31 |
| judge | 3 | 7,515 | 114,231 | 24 | 04:35:01 | 04:35:25 |
| capture | 1 | 354 | 34,280 | 8 | 04:44:59 | 04:45:07 |
| synthesize | 1 | 3,791 | 50,869 | 31 | 04:45:07 | 04:45:38 |

- **claude-haiku-5-5**: 2 agent · 10 calls · out 8,740 · in 20 · cache_read 373,303 · cache_create 94,891
- **claude-fable-5-2**: 3 agent · 25 calls · out 15,714 · in 54 · cache_read 1,502,685 · cache_create 256,089
- **claude-sonnet-5-5**: 6 agent · 13 calls · out 14,764 · in 26 · cache_read 288,172 · cache_create 326,993

