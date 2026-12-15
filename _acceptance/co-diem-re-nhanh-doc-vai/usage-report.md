### S4 round 1 — wf_9754792b-a18 (19 agent, 73,782 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 16 | 17,554 | 32 | 887,864 | 168 |
| review:measurement | claude-opus-5-5 | 8 | 13,937 | 16 | 442,664 | 133 |
| review:conventions | claude-opus-5-5 | 17 | 13,578 | 34 | 1,086,994 | 136 |
| synthesize:report | claude-sonnet-5-5 | 2 | 7,845 | 4 | 40,560 | 43 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 7,628 | 6 | 71,911 | 42 |
| triage | claude-sonnet-5-5 | 2 | 4,481 | 4 | 28,323 | 32 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 3 | 1,020 | 6 | 53,852 | 10 |
| refute:tep-lenh.cjs | claude-sonnet-5-5 | 3 | 947 | 6 | 51,531 | 8 |
| refute:eval-executors.md | claude-sonnet-5-5 | 4 | 896 | 8 | 80,854 | 10 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 2 | 695 | 4 | 26,159 | 10 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 2 | 680 | 4 | 26,159 | 7 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 2 | 645 | 4 | 26,159 | 12 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 2 | 637 | 4 | 26,159 | 8 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 2 | 632 | 4 | 26,159 | 6 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 2 | 607 | 4 | 26,159 | 8 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 2 | 587 | 4 | 26,159 | 30 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 2 | 565 | 4 | 26,159 | 76 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 550 | 4 | 22,628 | 5 |
| capture:provenance | claude-sonnet-5-5 | 2 | 298 | 4 | 21,339 | 4 |


wall: 264s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 45,069 | 2,417,522 | 173 | 08:30:53 | 08:33:46 |
| baseline | 1 | 7,628 | 71,911 | 42 | 08:30:53 | 08:31:35 |
| machine | 10 | 6,618 | 285,752 | 77 | 08:30:53 | 08:32:10 |
| triage | 1 | 4,481 | 28,323 | 32 | 08:33:46 | 08:34:18 |
| refute | 2 | 1,843 | 132,385 | 11 | 08:34:18 | 08:34:29 |
| capture | 1 | 298 | 21,339 | 4 | 08:34:29 | 08:34:33 |
| synthesize | 1 | 7,845 | 40,560 | 43 | 08:34:34 | 08:35:16 |

- **claude-opus-5-5**: 3 agent · 41 calls · out 45,069 · in 82 · cache_read 2,417,522 · cache_create 249,926
- **claude-sonnet-5-5**: 6 agent · 16 calls · out 22,095 · in 32 · cache_read 294,518 · cache_create 218,317
- **claude-haiku-5-5**: 10 agent · 21 calls · out 6,618 · in 42 · cache_read 285,752 · cache_create 245,616

