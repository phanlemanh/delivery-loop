### S4 round 1 — wf_8bf898d2-ad5 (19 agent, 85,174 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-6 | 8 | 17,250 | 16 | 684,718 | 154 |
| review:conventions | claude-opus-5-6 | 7 | 13,725 | 14 | 560,731 | 121 |
| review:measurement | claude-opus-5-6 | 5 | 12,701 | 10 | 302,329 | 254 |
| synthesize:report | claude-sonnet-5-6 | 4 | 10,720 | 8 | 170,387 | 60 |
| machine:bash _acceptance/gio-gop-ca-dot/rang/bo- | claude-haiku-5-5 | 9 | 8,066 | 18 | 275,486 | 708 |
| baseline:diffBase | claude-sonnet-5-6 | 3 | 7,904 | 6 | 76,174 | 44 |
| triage | claude-sonnet-5-6 | 2 | 3,458 | 4 | 30,044 | 19 |
| refute:tien-do.mjs | claude-sonnet-5-6 | 4 | 2,167 | 8 | 92,818 | 16 |
| refute:tien-do.mjs | claude-sonnet-5-6 | 5 | 2,082 | 10 | 146,471 | 17 |
| refute:tien-do.mjs | claude-sonnet-5-6 | 3 | 1,594 | 6 | 55,815 | 13 |
| machine:bash _acceptance/gio-gop-ca-dot/rang/cha | claude-haiku-5-5 | 2 | 745 | 4 | 27,523 | 23 |
| machine:bash _acceptance/gio-gop-ca-dot/rang/cha | claude-haiku-5-5 | 2 | 738 | 4 | 27,523 | 8 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 685 | 4 | 23,988 | 6 |
| machine:bash _acceptance/gio-gop-ca-dot/rang/cha | claude-haiku-5-5 | 2 | 644 | 4 | 27,523 | 16 |
| machine:bash _acceptance/gio-gop-ca-dot/rang/cha | claude-haiku-5-5 | 2 | 616 | 4 | 27,523 | 12 |
| machine:bash _acceptance/gio-gop-ca-dot/rang/cha | claude-haiku-5-5 | 2 | 595 | 4 | 27,523 | 11 |
| machine:bash _acceptance/gio-gop-ca-dot/rang/cha | claude-haiku-5-5 | 2 | 556 | 4 | 27,523 | 7 |
| machine:bash _acceptance/gio-gop-ca-dot/rang/cha | claude-haiku-5-5 | 2 | 520 | 4 | 27,523 | 12 |
| capture:provenance | claude-sonnet-5-6 | 2 | 408 | 4 | 22,734 | 4 |


wall: 909s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 43,676 | 1,547,778 | 256 | 10:05:11 | 10:09:27 |
| machine | 9 | 13,165 | 492,135 | 807 | 10:05:11 | 10:18:39 |
| baseline | 1 | 7,904 | 76,174 | 44 | 10:05:11 | 10:05:56 |
| triage | 1 | 3,458 | 30,044 | 19 | 10:18:39 | 10:18:59 |
| refute | 3 | 5,843 | 295,104 | 18 | 10:18:59 | 10:19:16 |
| capture | 1 | 408 | 22,734 | 4 | 10:19:17 | 10:19:20 |
| synthesize | 1 | 10,720 | 170,387 | 60 | 10:19:20 | 10:20:20 |

- **claude-opus-5-6**: 3 agent · 20 calls · out 43,676 · in 40 · cache_read 1,547,778 · cache_create 457,180
- **claude-sonnet-5-6**: 7 agent · 23 calls · out 28,333 · in 46 · cache_read 594,443 · cache_create 355,497
- **claude-haiku-5-5**: 9 agent · 25 calls · out 13,165 · in 50 · cache_read 492,135 · cache_create 246,973

