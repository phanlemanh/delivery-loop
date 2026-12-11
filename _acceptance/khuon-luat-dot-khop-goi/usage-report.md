### S4 round 1 — wf_4a3f069b-222 (16 agent, 48,677 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 11 | 8,139 | 22 | 616,124 | 118 |
| review:measurement | claude-opus-5-5 | 7 | 7,696 | 14 | 296,996 | 72 |
| review:conventions | claude-opus-5-5 | 13 | 7,434 | 26 | 708,954 | 113 |
| synthesize:report | claude-sonnet-5-5 | 2 | 5,784 | 4 | 37,680 | 33 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 5,456 | 6 | 66,420 | 31 |
| judge:E6:domain-correctness | claude-sonnet-5-5 | 3 | 2,545 | 8 | 62,280 | 19 |
| triage | claude-sonnet-5-5 | 2 | 2,415 | 4 | 27,032 | 18 |
| judge:E6:operational-feasibility | claude-sonnet-5-5 | 3 | 2,131 | 8 | 66,043 | 17 |
| judge:E6:spec-alignment | claude-sonnet-5-5 | 2 | 1,389 | 4 | 26,591 | 12 |
| machine:bash _acceptance/khuon-luat-dot-khop-goi | claude-haiku-5-5 | 2 | 1,117 | 4 | 26,880 | 26 |
| machine:bash _acceptance/khuon-luat-dot-khop-goi | claude-haiku-5-5 | 2 | 1,080 | 4 | 26,880 | 9 |
| machine:bash _acceptance/khuon-luat-dot-khop-goi | claude-haiku-5-5 | 2 | 989 | 4 | 26,880 | 7 |
| machine:bash _acceptance/khuon-luat-dot-khop-goi | claude-haiku-5-5 | 2 | 787 | 4 | 26,880 | 28 |
| machine:bash _acceptance/khuon-luat-dot-khop-goi | claude-haiku-5-5 | 2 | 707 | 4 | 26,880 | 6 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 641 | 4 | 23,269 | 5 |
| capture:provenance | claude-sonnet-5-5 | 2 | 367 | 4 | 22,013 | 5 |


wall: 175s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 23,269 | 1,622,074 | 119 | 04:12:37 | 04:14:36 |
| baseline | 1 | 5,456 | 66,420 | 31 | 04:12:37 | 04:13:07 |
| judge | 3 | 6,065 | 154,914 | 19 | 04:12:37 | 04:12:56 |
| machine | 6 | 5,321 | 157,669 | 29 | 04:12:37 | 04:13:06 |
| triage | 1 | 2,415 | 27,032 | 18 | 04:14:36 | 04:14:54 |
| capture | 1 | 367 | 22,013 | 5 | 04:14:54 | 04:14:59 |
| synthesize | 1 | 5,784 | 37,680 | 33 | 04:14:59 | 04:15:32 |

- **claude-opus-5-5**: 3 agent · 31 calls · out 23,269 · in 62 · cache_read 1,622,074 · cache_create 221,799
- **claude-sonnet-5-5**: 7 agent · 17 calls · out 20,087 · in 38 · cache_read 308,059 · cache_create 262,479
- **claude-haiku-5-5**: 6 agent · 12 calls · out 5,321 · in 24 · cache_read 157,669 · cache_create 147,974

