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

### S4 lượt 2 — wf_64cc18b0-3e3 (17 agent, 40,143 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 6 | 11,689 | 12 | 220,371 | 112 |
| review:conventions | claude-opus-5-5 | 8 | 6,863 | 16 | 271,889 | 183 |
| review:measurement | claude-opus-5-5 | 7 | 6,061 | 14 | 263,779 | 61 |
| synthesize:report | claude-sonnet-5-5 | 2 | 5,355 | 4 | 36,333 | 29 |
| triage | claude-sonnet-5-5 | 2 | 2,872 | 4 | 26,159 | 21 |
| refute:tep-lenh.cjs | claude-sonnet-5-5 | 3 | 887 | 6 | 51,788 | 8 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 2 | 796 | 4 | 26,218 | 8 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 2 | 627 | 4 | 26,218 | 7 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 2 | 616 | 4 | 26,218 | 102 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 2 | 607 | 4 | 26,218 | 9 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 2 | 604 | 4 | 26,218 | 7 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 2 | 593 | 4 | 26,218 | 12 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 2 | 580 | 4 | 26,218 | 27 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 2 | 578 | 4 | 26,218 | 8 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 547 | 4 | 22,687 | 5 |
| machine:bash _acceptance/co-diem-re-nhanh-doc-va | claude-haiku-5-5 | 2 | 515 | 4 | 26,218 | 6 |
| capture:provenance | claude-sonnet-5-5 | 2 | 353 | 4 | 21,398 | 5 |


wall: 246s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 24,613 | 756,039 | 183 | 09:05:07 | 09:08:10 |
| machine | 10 | 6,063 | 258,649 | 103 | 09:05:07 | 09:06:50 |
| triage | 1 | 2,872 | 26,159 | 21 | 09:08:10 | 09:08:31 |
| refute | 1 | 887 | 51,788 | 8 | 09:08:31 | 09:08:39 |
| capture | 1 | 353 | 21,398 | 5 | 09:08:39 | 09:08:44 |
| synthesize | 1 | 5,355 | 36,333 | 29 | 09:08:44 | 09:09:13 |

- **claude-opus-5-5**: 3 agent · 21 calls · out 24,613 · in 42 · cache_read 756,039 · cache_create 166,160
- **claude-sonnet-5-5**: 4 agent · 9 calls · out 9,467 · in 18 · cache_read 135,678 · cache_create 143,342
- **claude-haiku-5-5**: 10 agent · 20 calls · out 6,063 · in 40 · cache_read 258,649 · cache_create 245,863

