### S4 round 1 — wf_4b55cfd1-590 (19 agent, 85,448 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 26 | 19,952 | 52 | 2,599,795 | 219 |
| review:measurement | claude-opus-5-5 | 15 | 16,930 | 30 | 1,525,686 | 177 |
| review:conventions | claude-opus-5-5 | 20 | 13,018 | 42 | 1,864,207 | 149 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 7,989 | 6 | 102,539 | 46 |
| synthesize:report | claude-sonnet-5-5 | 3 | 7,249 | 6 | 124,405 | 45 |
| judge:E9:spec-alignment | claude-sonnet-5-5 | 6 | 4,469 | 12 | 267,128 | 34 |
| judge:E9:domain-correctness | claude-sonnet-5-5 | 5 | 3,303 | 10 | 226,725 | 26 |
| judge:E9:operational-feasibility | claude-sonnet-5-5 | 4 | 2,878 | 8 | 167,615 | 24 |
| triage | claude-sonnet-5-5 | 2 | 2,776 | 4 | 39,928 | 22 |
| machine:bash _acceptance/va-loi-luot-cham-issue- | claude-haiku-5-5 | 2 | 863 | 4 | 39,172 | 16 |
| machine:bash _acceptance/va-loi-luot-cham-issue- | claude-haiku-5-5 | 2 | 783 | 4 | 39,172 | 18 |
| machine:bash _acceptance/va-loi-luot-cham-issue- | claude-haiku-5-5 | 2 | 771 | 4 | 39,172 | 16 |
| machine:bash _acceptance/va-loi-luot-cham-issue- | claude-haiku-5-5 | 2 | 752 | 4 | 39,172 | 18 |
| machine:bash _acceptance/va-loi-luot-cham-issue- | claude-haiku-5-5 | 2 | 692 | 4 | 39,172 | 11 |
| machine:bash _acceptance/va-loi-luot-cham-issue- | claude-haiku-5-5 | 2 | 689 | 4 | 39,172 | 9 |
| machine:bash _acceptance/va-loi-luot-cham-issue- | claude-haiku-5-5 | 2 | 683 | 4 | 39,172 | 17 |
| machine:bash _acceptance/va-loi-luot-cham-issue- | claude-haiku-5-5 | 2 | 669 | 4 | 39,172 | 9 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 618 | 4 | 35,520 | 8 |
| capture:provenance | claude-sonnet-5-5 | 2 | 364 | 4 | 34,263 | 7 |


wall: 304s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 7,989 | 102,539 | 46 | 09:09:57 | 09:10:43 |
| judge | 3 | 10,650 | 661,468 | 41 | 09:09:57 | 09:10:38 |
| machine | 9 | 6,520 | 348,896 | 20 | 09:09:57 | 09:10:17 |
| review | 3 | 49,900 | 5,989,688 | 220 | 09:10:07 | 09:13:47 |
| triage | 1 | 2,776 | 39,928 | 22 | 09:13:47 | 09:14:09 |
| capture | 1 | 364 | 34,263 | 7 | 09:14:09 | 09:14:16 |
| synthesize | 1 | 7,249 | 124,405 | 45 | 09:14:16 | 09:15:02 |

- **claude-opus-5-5**: 3 agent · 61 calls · out 49,900 · in 124 · cache_read 5,989,688 · cache_create 390,449
- **claude-sonnet-5-5**: 7 agent · 25 calls · out 29,028 · in 50 · cache_read 962,603 · cache_create 433,344
- **claude-haiku-5-5**: 9 agent · 18 calls · out 6,520 · in 36 · cache_read 348,896 · cache_create 369,048

### S4 round 2 — wf_4e3e2854-9d3 (10 agent, 67,669 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:conventions | claude-opus-5-5 | 24 | 19,260 | 50 | 2,586,388 | 216 |
| review:bugs | claude-opus-5-5 | 25 | 17,077 | 52 | 2,464,437 | 197 |
| review:measurement | claude-opus-5-5 | 12 | 10,826 | 24 | 965,216 | 117 |
| synthesize:report | claude-sonnet-5-5 | 2 | 6,089 | 4 | 59,437 | 35 |
| judge:E9:domain-correctness | claude-sonnet-5-5 | 6 | 3,649 | 12 | 300,013 | 31 |
| judge:E9:spec-alignment | claude-sonnet-5-5 | 5 | 3,428 | 10 | 242,317 | 27 |
| triage | claude-sonnet-5-5 | 2 | 3,210 | 4 | 40,299 | 24 |
| judge:E9:operational-feasibility | claude-sonnet-5-5 | 5 | 3,201 | 10 | 239,631 | 26 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 567 | 4 | 35,560 | 13 |
| capture:provenance | claude-sonnet-5-5 | 2 | 362 | 4 | 34,303 | 7 |


wall: 281s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 47,163 | 6,016,041 | 216 | 09:30:42 | 09:34:18 |
| judge | 3 | 10,278 | 781,961 | 31 | 09:30:42 | 09:31:13 |
| machine | 1 | 567 | 35,560 | 13 | 09:30:42 | 09:30:55 |
| triage | 1 | 3,210 | 40,299 | 24 | 09:34:18 | 09:34:42 |
| capture | 1 | 362 | 34,303 | 7 | 09:34:42 | 09:34:49 |
| synthesize | 1 | 6,089 | 59,437 | 35 | 09:34:49 | 09:35:23 |

- **claude-opus-5-5**: 3 agent · 61 calls · out 47,163 · in 126 · cache_read 6,016,041 · cache_create 408,192
- **claude-sonnet-5-5**: 6 agent · 22 calls · out 19,939 · in 44 · cache_read 916,000 · cache_create 388,172
- **claude-haiku-5-5**: 1 agent · 2 calls · out 567 · in 4 · cache_read 35,560 · cache_create 44,172

