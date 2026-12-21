### S4 round 1 — wf_a27845a8-e40 (31 agent, 101,502 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 7 | 17,734 | 14 | 840,842 | 152 |
| review:conventions | claude-opus-5-5 | 7 | 16,745 | 14 | 656,726 | 143 |
| review:measurement | claude-opus-5-5 | 6 | 13,352 | 12 | 290,321 | 467 |
| synthesize:report | claude-sonnet-5-5 | 2 | 12,896 | 4 | 49,270 | 70 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 8,148 | 6 | 75,286 | 45 |
| triage | claude-sonnet-5-5 | 2 | 8,113 | 4 | 34,489 | 54 |
| refute:s4-args.mjs | claude-sonnet-5-5 | 5 | 2,370 | 10 | 136,361 | 22 |
| refute:s4-args.mjs | claude-sonnet-5-5 | 5 | 1,888 | 10 | 119,983 | 20 |
| refute:s4-args.mjs | claude-sonnet-5-5 | 5 | 1,610 | 10 | 130,066 | 18 |
| refute:luot-cham-khong-xanh-gia.test.mjs | claude-sonnet-5-5 | 5 | 1,560 | 10 | 125,899 | 16 |
| refute:acceptance-verify.js | claude-sonnet-5-5 | 4 | 1,442 | 8 | 88,987 | 17 |
| refute:luot-cham-khong-xanh-gia.test.mjs | claude-sonnet-5-5 | 3 | 1,416 | 6 | 53,099 | 14 |
| refute:carry-plan.mjs | claude-sonnet-5-5 | 5 | 1,294 | 10 | 119,857 | 18 |
| refute:luot-cham-khong-xanh-gia.test.mjs | claude-sonnet-5-5 | 4 | 1,231 | 8 | 87,538 | 14 |
| refute:luot-cham-khong-xanh-gia.test.mjs | claude-sonnet-5-5 | 3 | 1,127 | 6 | 61,941 | 12 |
| refute:carry-plan.mjs | claude-sonnet-5-5 | 3 | 1,122 | 6 | 54,825 | 14 |
| refute:luot-cham-khong-xanh-gia.test.mjs | claude-sonnet-5-5 | 3 | 1,105 | 6 | 56,942 | 14 |
| refute:acceptance-verify.js | claude-sonnet-5-5 | 3 | 1,032 | 6 | 59,338 | 12 |
| refute:luot-cham-khong-xanh-gia.test.mjs | claude-sonnet-5-5 | 3 | 831 | 6 | 55,831 | 9 |
| refute:carry-plan.mjs | claude-sonnet-5-5 | 3 | 820 | 6 | 50,097 | 9 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 614 | 4 | 27,389 | 11 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 588 | 4 | 23,736 | 7 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 556 | 4 | 27,389 | 18 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 544 | 4 | 27,389 | 15 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 540 | 4 | 27,389 | 12 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 523 | 4 | 27,389 | 14 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 501 | 4 | 27,389 | 15 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 485 | 4 | 27,389 | 14 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 481 | 4 | 27,389 | 19 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 481 | 4 | 27,389 | 15 |
| capture:provenance | claude-sonnet-5-5 | 2 | 353 | 4 | 22,477 | 6 |


wall: 643s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 8,148 | 75,286 | 45 | 02:10:52 | 02:11:37 |
| machine | 10 | 5,313 | 270,237 | 20 | 02:10:52 | 02:11:12 |
| review | 3 | 47,831 | 1,787,889 | 470 | 02:11:05 | 02:18:54 |
| triage | 1 | 8,113 | 34,489 | 54 | 02:18:54 | 02:19:48 |
| refute | 14 | 18,848 | 1,200,764 | 32 | 02:19:48 | 02:20:20 |
| capture | 1 | 353 | 22,477 | 6 | 02:20:20 | 02:20:25 |
| synthesize | 1 | 12,896 | 49,270 | 70 | 02:20:25 | 02:21:35 |

- **claude-opus-5-5**: 3 agent · 20 calls · out 47,831 · in 40 · cache_read 1,787,889 · cache_create 653,285
- **claude-sonnet-5-5**: 18 agent · 63 calls · out 48,358 · in 126 · cache_read 1,382,286 · cache_create 618,465
- **claude-haiku-5-5**: 10 agent · 20 calls · out 5,313 · in 40 · cache_read 270,237 · cache_create 250,404

### S4 round 2 — wf_4e292318-d2c (17 agent, 65,693 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 9 | 19,919 | 18 | 900,575 | 174 |
| review:measurement | claude-opus-5-5 | 6 | 13,074 | 12 | 469,236 | 472 |
| review:conventions | claude-opus-5-5 | 9 | 11,539 | 18 | 793,353 | 101 |
| synthesize:report | claude-sonnet-5-5 | 2 | 7,871 | 4 | 44,073 | 41 |
| triage | claude-sonnet-5-5 | 2 | 5,416 | 4 | 31,094 | 36 |
| refute:carry-plan.mjs | claude-sonnet-5-5 | 3 | 1,664 | 6 | 54,905 | 15 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 669 | 4 | 27,395 | 16 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 665 | 4 | 27,395 | 25 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 600 | 4 | 27,395 | 11 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 599 | 4 | 27,395 | 11 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 592 | 4 | 27,395 | 15 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 567 | 4 | 27,395 | 13 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 553 | 4 | 23,742 | 7 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 543 | 4 | 27,395 | 21 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 535 | 4 | 27,395 | 11 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 533 | 4 | 27,395 | 13 |
| capture:provenance | claude-sonnet-5-5 | 2 | 354 | 4 | 22,483 | 7 |


wall: 583s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 10 | 5,856 | 270,297 | 26 | 02:53:36 | 02:54:02 |
| review | 3 | 44,532 | 2,163,164 | 477 | 02:53:43 | 03:01:40 |
| triage | 1 | 5,416 | 31,094 | 36 | 03:01:40 | 03:02:16 |
| refute | 1 | 1,664 | 54,905 | 15 | 03:02:16 | 03:02:31 |
| capture | 1 | 354 | 22,483 | 7 | 03:02:31 | 03:02:38 |
| synthesize | 1 | 7,871 | 44,073 | 41 | 03:02:38 | 03:03:19 |

- **claude-opus-5-5**: 3 agent · 24 calls · out 44,532 · in 48 · cache_read 2,163,164 · cache_create 472,705
- **claude-sonnet-5-5**: 4 agent · 9 calls · out 15,305 · in 18 · cache_read 152,555 · cache_create 159,158
- **claude-haiku-5-5**: 10 agent · 20 calls · out 5,856 · in 40 · cache_read 270,297 · cache_create 250,616

