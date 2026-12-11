### S4 round 1 — wf_566a6378-36a (14 agent, 54,904 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:conventions | claude-opus-5-5 | 16 | 12,124 | 32 | 913,896 | 131 |
| review:bugs | claude-opus-5-5 | 15 | 11,398 | 30 | 728,729 | 241 |
| review:measurement | claude-opus-5-5 | 8 | 9,850 | 16 | 374,271 | 95 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 6,223 | 6 | 68,491 | 53 |
| synthesize:report | claude-sonnet-5-5 | 3 | 5,012 | 6 | 80,751 | 29 |
| triage | claude-sonnet-5-5 | 2 | 2,174 | 4 | 26,043 | 17 |
| machine:bash _acceptance/hang-cho-hang-may-kia-t | claude-haiku-5-5 | 2 | 1,449 | 4 | 26,859 | 27 |
| machine:bash _acceptance/hang-cho-hang-may-kia-t | claude-haiku-5-5 | 2 | 1,405 | 4 | 26,859 | 69 |
| machine:bash _acceptance/hang-cho-hang-may-kia-t | claude-haiku-5-5 | 2 | 1,229 | 4 | 26,859 | 28 |
| machine:bash _acceptance/hang-cho-hang-may-kia-t | claude-haiku-5-5 | 2 | 1,054 | 4 | 26,859 | 14 |
| machine:bash _acceptance/hang-cho-hang-may-kia-t | claude-haiku-5-5 | 2 | 1,053 | 4 | 26,859 | 17 |
| machine:bash _acceptance/hang-cho-hang-may-kia-t | claude-haiku-5-5 | 2 | 946 | 4 | 26,859 | 13 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 617 | 4 | 23,244 | 7 |
| capture:provenance | claude-sonnet-5-5 | 2 | 370 | 4 | 21,993 | 5 |


wall: 295s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 33,372 | 2,016,896 | 242 | 06:38:13 | 06:42:15 |
| baseline | 1 | 6,223 | 68,491 | 53 | 06:38:13 | 06:39:07 |
| machine | 7 | 7,753 | 184,398 | 71 | 06:38:13 | 06:39:24 |
| triage | 1 | 2,174 | 26,043 | 17 | 06:42:15 | 06:42:32 |
| capture | 1 | 370 | 21,993 | 5 | 06:42:32 | 06:42:38 |
| synthesize | 1 | 5,012 | 80,751 | 29 | 06:42:40 | 06:43:09 |

- **claude-opus-5-5**: 3 agent · 39 calls · out 33,372 · in 78 · cache_read 2,016,896 · cache_create 228,853
- **claude-sonnet-5-5**: 4 agent · 10 calls · out 13,779 · in 20 · cache_read 197,278 · cache_create 148,073
- **claude-haiku-5-5**: 7 agent · 14 calls · out 7,753 · in 28 · cache_read 184,398 · cache_create 172,911

### S4 round 2 — wf_2b8739c0-337 (6 agent, 7,455 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| synthesize:report | claude-sonnet-5-5 | 2 | 2,801 | 4 | 32,611 | 18 |
| review:measurement | claude-opus-5-5 | 6 | 1,437 | 12 | 149,065 | 16 |
| review:bugs | claude-opus-5-5 | 5 | 1,304 | 10 | 120,194 | 22 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 799 | 4 | 23,246 | 7 |
| review:conventions | claude-opus-5-5 | 3 | 743 | 6 | 49,057 | 8 |
| capture:provenance | claude-sonnet-5-5 | 2 | 371 | 4 | 21,995 | 6 |


wall: 47s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 3,484 | 318,316 | 22 | 06:55:34 | 06:55:56 |
| machine | 1 | 799 | 23,246 | 7 | 06:55:34 | 06:55:41 |
| capture | 1 | 371 | 21,995 | 6 | 06:55:56 | 06:56:02 |
| synthesize | 1 | 2,801 | 32,611 | 18 | 06:56:03 | 06:56:21 |

- **claude-sonnet-5-5**: 2 agent · 4 calls · out 3,172 · in 8 · cache_read 54,606 · cache_create 70,436
- **claude-opus-5-5**: 3 agent · 14 calls · out 3,484 · in 28 · cache_read 318,316 · cache_create 89,749
- **claude-haiku-5-5**: 1 agent · 2 calls · out 799 · in 4 · cache_read 23,246 · cache_create 27,364

### S4 round 3 — wf_d8738ca1-725 (13 agent, 24,402 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:measurement | claude-opus-5-5 | 9 | 5,833 | 18 | 289,456 | 59 |
| review:bugs | claude-opus-5-5 | 11 | 4,407 | 22 | 456,016 | 102 |
| synthesize:report | claude-sonnet-5-5 | 2 | 3,486 | 4 | 35,367 | 21 |
| review:conventions | claude-opus-5-5 | 4 | 1,720 | 8 | 112,148 | 18 |
| machine:bash _acceptance/hang-cho-hang-may-kia-t | claude-haiku-5-5 | 2 | 1,422 | 4 | 26,864 | 15 |
| machine:bash _acceptance/hang-cho-hang-may-kia-t | claude-haiku-5-5 | 2 | 1,330 | 4 | 26,864 | 26 |
| machine:bash _acceptance/hang-cho-hang-may-kia-t | claude-haiku-5-5 | 2 | 1,256 | 4 | 26,864 | 15 |
| machine:bash _acceptance/hang-cho-hang-may-kia-t | claude-haiku-5-5 | 2 | 1,040 | 4 | 26,864 | 11 |
| machine:bash _acceptance/hang-cho-hang-may-kia-t | claude-haiku-5-5 | 2 | 1,027 | 4 | 26,864 | 11 |
| triage | claude-sonnet-5-5 | 2 | 943 | 4 | 29,140 | 9 |
| machine:bash _acceptance/hang-cho-hang-may-kia-t | claude-haiku-5-5 | 2 | 941 | 4 | 26,864 | 10 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 624 | 4 | 26,859 | 6 |
| capture:provenance | claude-sonnet-5-5 | 2 | 373 | 4 | 25,442 | 6 |


wall: 141s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 11,960 | 857,620 | 103 | 07:18:31 | 07:20:14 |
| machine | 7 | 7,640 | 188,043 | 28 | 07:18:31 | 07:18:59 |
| triage | 1 | 943 | 29,140 | 9 | 07:20:14 | 07:20:23 |
| capture | 1 | 373 | 25,442 | 6 | 07:20:23 | 07:20:28 |
| synthesize | 1 | 3,486 | 35,367 | 22 | 07:20:31 | 07:20:52 |

- **claude-opus-5-5**: 3 agent · 24 calls · out 11,960 · in 48 · cache_read 857,620 · cache_create 146,138
- **claude-sonnet-5-5**: 3 agent · 6 calls · out 4,802 · in 12 · cache_read 89,949 · cache_create 93,172
- **claude-haiku-5-5**: 7 agent · 14 calls · out 7,640 · in 28 · cache_read 188,043 · cache_create 169,349

