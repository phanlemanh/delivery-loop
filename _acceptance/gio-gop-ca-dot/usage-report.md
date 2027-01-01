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

### S4 round 2 — wf_bdcc5cb9-42b (17 agent, 54,693 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-6 | 7 | 12,169 | 14 | 457,364 | 173 |
| synthesize:report | claude-sonnet-5-6 | 6 | 8,853 | 12 | 393,387 | 53 |
| machine:bash _acceptance/gio-gop-ca-dot/rang/bo- | claude-haiku-5-5 | 9 | 8,780 | 18 | 278,370 | 671 |
| review:measurement | claude-opus-5-6 | 5 | 7,058 | 10 | 312,352 | 97 |
| review:conventions | claude-opus-5-6 | 5 | 4,550 | 10 | 229,795 | 71 |
| refute:tien-do.mjs | claude-sonnet-5-6 | 4 | 2,751 | 8 | 95,848 | 20 |
| refute:tien-do.mjs | claude-sonnet-5-6 | 4 | 2,687 | 8 | 105,292 | 20 |
| triage | claude-sonnet-5-6 | 2 | 2,131 | 4 | 27,754 | 14 |
| machine:bash _acceptance/gio-gop-ca-dot/rang/cha | claude-haiku-5-5 | 2 | 721 | 4 | 27,565 | 7 |
| machine:bash _acceptance/gio-gop-ca-dot/rang/cha | claude-haiku-5-5 | 2 | 698 | 4 | 27,565 | 13 |
| machine:bash _acceptance/gio-gop-ca-dot/rang/cha | claude-haiku-5-5 | 2 | 679 | 4 | 27,565 | 11 |
| machine:bash _acceptance/gio-gop-ca-dot/rang/cha | claude-haiku-5-5 | 2 | 654 | 4 | 27,565 | 30 |
| machine:bash _acceptance/gio-gop-ca-dot/rang/cha | claude-haiku-5-5 | 2 | 643 | 4 | 27,565 | 18 |
| machine:bash _acceptance/gio-gop-ca-dot/rang/cha | claude-haiku-5-5 | 2 | 631 | 4 | 27,565 | 13 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 622 | 4 | 24,030 | 5 |
| machine:bash _acceptance/gio-gop-ca-dot/rang/cha | claude-haiku-5-5 | 2 | 539 | 4 | 27,565 | 7 |
| capture:provenance | claude-sonnet-5-6 | 2 | 527 | 4 | 22,776 | 5 |


wall: 871s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 23,777 | 999,511 | 175 | 10:56:37 | 10:59:32 |
| machine | 9 | 13,967 | 495,355 | 778 | 10:56:37 | 11:09:35 |
| triage | 1 | 2,131 | 27,754 | 14 | 11:09:36 | 11:09:50 |
| refute | 2 | 5,438 | 201,140 | 21 | 11:09:50 | 11:10:10 |
| capture | 1 | 527 | 22,776 | 5 | 11:10:10 | 11:10:15 |
| synthesize | 1 | 8,853 | 393,387 | 53 | 11:10:15 | 11:11:08 |

- **claude-opus-5-6**: 3 agent · 17 calls · out 23,777 · in 34 · cache_read 999,511 · cache_create 345,620
- **claude-sonnet-5-6**: 5 agent · 18 calls · out 16,949 · in 36 · cache_read 645,057 · cache_create 287,733
- **claude-haiku-5-5**: 9 agent · 25 calls · out 13,967 · in 50 · cache_read 495,355 · cache_create 247,963

