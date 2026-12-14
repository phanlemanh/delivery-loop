### S4 round 1 — wf_d61b8ed5-155 (22 agent, 91,827 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 31 | 20,553 | 62 | 2,603,945 | 238 |
| review:conventions | claude-opus-5-5 | 25 | 17,065 | 50 | 1,732,023 | 165 |
| review:measurement | claude-opus-5-5 | 19 | 15,618 | 38 | 1,158,021 | 153 |
| synthesize:report | claude-sonnet-5-5 | 2 | 10,012 | 4 | 39,625 | 52 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 6,400 | 6 | 68,001 | 35 |
| triage | claude-sonnet-5-5 | 2 | 4,179 | 4 | 29,146 | 29 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 7 | 2,924 | 14 | 260,848 | 24 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 5 | 2,166 | 10 | 168,826 | 19 |
| refute:SKILL.md | claude-sonnet-5-5 | 6 | 2,132 | 12 | 168,035 | 23 |
| refute:gate-card.js | claude-sonnet-5-5 | 6 | 1,887 | 12 | 148,551 | 23 |
| refute:SKILL.md | claude-sonnet-5-5 | 5 | 1,711 | 10 | 121,599 | 21 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 4 | 1,518 | 8 | 119,909 | 13 |
| refute:muc-trong-hop-dong-chan-pass.test.mjs | claude-sonnet-5-5 | 3 | 1,011 | 6 | 59,953 | 12 |
| machine:bash _acceptance/muc-trong-hop-dong-chan | claude-haiku-5-5 | 2 | 628 | 4 | 26,121 | 5 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 611 | 4 | 22,592 | 5 |
| machine:bash _acceptance/muc-trong-hop-dong-chan | claude-haiku-5-5 | 2 | 569 | 4 | 26,121 | 5 |
| machine:bash _acceptance/muc-trong-hop-dong-chan | claude-haiku-5-5 | 2 | 569 | 4 | 26,121 | 5 |
| machine:bash _acceptance/muc-trong-hop-dong-chan | claude-haiku-5-5 | 2 | 548 | 4 | 26,121 | 46 |
| machine:bash _acceptance/muc-trong-hop-dong-chan | claude-haiku-5-5 | 2 | 494 | 4 | 26,121 | 5 |
| machine:bash _acceptance/muc-trong-hop-dong-chan | claude-haiku-5-5 | 2 | 434 | 4 | 26,121 | 4 |
| machine:bash _acceptance/muc-trong-hop-dong-chan | claude-haiku-5-5 | 2 | 428 | 4 | 26,121 | 5 |
| capture:provenance | claude-sonnet-5-5 | 2 | 370 | 4 | 21,303 | 4 |


wall: 355s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 6,400 | 68,001 | 35 | 11:12:12 | 11:12:47 |
| judge | 3 | 6,608 | 549,583 | 24 | 11:12:12 | 11:12:36 |
| machine | 8 | 4,281 | 205,439 | 47 | 11:12:12 | 11:12:59 |
| review | 3 | 53,236 | 5,493,989 | 239 | 11:12:17 | 11:16:16 |
| triage | 1 | 4,179 | 29,146 | 29 | 11:16:16 | 11:16:45 |
| refute | 4 | 6,741 | 498,138 | 26 | 11:16:45 | 11:17:11 |
| capture | 1 | 370 | 21,303 | 4 | 11:17:11 | 11:17:15 |
| synthesize | 1 | 10,012 | 39,625 | 52 | 11:17:15 | 11:18:07 |

- **claude-opus-5-5**: 3 agent · 75 calls · out 53,236 · in 150 · cache_read 5,493,989 · cache_create 311,152
- **claude-sonnet-5-5**: 11 agent · 45 calls · out 34,310 · in 90 · cache_read 1,205,796 · cache_create 465,416
- **claude-haiku-5-5**: 8 agent · 16 calls · out 4,281 · in 32 · cache_read 205,439 · cache_create 192,571

### S4 round 2 — wf_a96c4fc1-ce6 (17 agent, 57,803 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:measurement | claude-opus-5-5 | 15 | 14,955 | 30 | 900,100 | 148 |
| review:bugs | claude-opus-5-5 | 16 | 12,576 | 32 | 786,265 | 162 |
| review:conventions | claude-opus-5-5 | 10 | 6,879 | 20 | 436,754 | 72 |
| synthesize:report | claude-sonnet-5-5 | 2 | 6,750 | 4 | 37,519 | 38 |
| triage | claude-sonnet-5-5 | 2 | 3,819 | 4 | 27,433 | 27 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 8 | 3,450 | 16 | 307,718 | 32 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 5 | 2,249 | 10 | 150,926 | 23 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 6 | 2,245 | 12 | 199,562 | 24 |
| machine:bash _acceptance/muc-trong-hop-dong-chan | claude-haiku-5-5 | 2 | 659 | 4 | 26,146 | 5 |
| machine:bash _acceptance/muc-trong-hop-dong-chan | claude-haiku-5-5 | 2 | 643 | 4 | 26,146 | 7 |
| machine:bash _acceptance/muc-trong-hop-dong-chan | claude-haiku-5-5 | 2 | 616 | 4 | 26,146 | 5 |
| machine:bash _acceptance/muc-trong-hop-dong-chan | claude-haiku-5-5 | 2 | 608 | 4 | 26,146 | 6 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 531 | 4 | 26,144 | 5 |
| machine:bash _acceptance/muc-trong-hop-dong-chan | claude-haiku-5-5 | 2 | 517 | 4 | 26,146 | 42 |
| machine:bash _acceptance/muc-trong-hop-dong-chan | claude-haiku-5-5 | 2 | 508 | 4 | 26,146 | 4 |
| machine:bash _acceptance/muc-trong-hop-dong-chan | claude-haiku-5-5 | 2 | 502 | 4 | 26,146 | 5 |
| capture:provenance | claude-sonnet-5-5 | 2 | 296 | 4 | 21,328 | 4 |


wall: 238s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 34,410 | 2,123,119 | 167 | 12:31:22 | 12:34:08 |
| judge | 3 | 7,944 | 658,206 | 32 | 12:31:22 | 12:31:53 |
| machine | 8 | 4,584 | 209,166 | 44 | 12:31:22 | 12:32:05 |
| triage | 1 | 3,819 | 27,433 | 27 | 12:34:10 | 12:34:37 |
| capture | 1 | 296 | 21,328 | 4 | 12:34:37 | 12:34:41 |
| synthesize | 1 | 6,750 | 37,519 | 38 | 12:34:41 | 12:35:19 |

- **claude-opus-5-5**: 3 agent · 41 calls · out 34,410 · in 82 · cache_read 2,123,119 · cache_create 223,785
- **claude-sonnet-5-5**: 6 agent · 25 calls · out 18,809 · in 50 · cache_read 744,486 · cache_create 269,617
- **claude-haiku-5-5**: 8 agent · 16 calls · out 4,584 · in 32 · cache_read 209,166 · cache_create 190,001

### S4 round 3 — wf_b2d7a5f6-cf6 (10 agent, 20,912 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 8 | 5,332 | 16 | 289,723 | 54 |
| synthesize:report | claude-sonnet-5-5 | 2 | 4,579 | 4 | 34,904 | 26 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 5 | 2,691 | 10 | 146,064 | 22 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 5 | 2,058 | 10 | 158,947 | 20 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 6 | 1,937 | 12 | 218,216 | 21 |
| review:conventions | claude-opus-5-5 | 4 | 1,315 | 8 | 79,875 | 15 |
| review:measurement | claude-opus-5-5 | 4 | 1,302 | 8 | 87,437 | 16 |
| triage | claude-sonnet-5-5 | 2 | 833 | 4 | 24,240 | 8 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 571 | 4 | 26,200 | 6 |
| capture:provenance | claude-sonnet-5-5 | 2 | 294 | 4 | 21,384 | 4 |


wall: 95s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 7,949 | 457,035 | 56 | 12:54:47 | 12:55:43 |
| judge | 3 | 6,686 | 523,227 | 25 | 12:54:47 | 12:55:12 |
| machine | 1 | 571 | 26,200 | 6 | 12:54:47 | 12:54:53 |
| triage | 1 | 833 | 24,240 | 8 | 12:55:43 | 12:55:51 |
| capture | 1 | 294 | 21,384 | 4 | 12:55:51 | 12:55:55 |
| synthesize | 1 | 4,579 | 34,904 | 26 | 12:55:56 | 12:56:22 |

- **claude-opus-5-5**: 3 agent · 16 calls · out 7,949 · in 32 · cache_read 457,035 · cache_create 116,446
- **claude-sonnet-5-5**: 6 agent · 22 calls · out 12,392 · in 44 · cache_read 603,755 · cache_create 259,035
- **claude-haiku-5-5**: 1 agent · 2 calls · out 571 · in 4 · cache_read 26,200 · cache_create 23,694

