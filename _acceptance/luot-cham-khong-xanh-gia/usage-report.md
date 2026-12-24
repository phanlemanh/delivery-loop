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

### S4 round 3 — wf_d8dd08a4-fda (16 agent, 72,172 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 9 | 18,803 | 18 | 942,476 | 161 |
| review:conventions | claude-opus-5-5 | 7 | 13,082 | 14 | 664,570 | 110 |
| review:measurement | claude-opus-5-5 | 6 | 12,955 | 12 | 388,578 | 394 |
| synthesize:report | claude-sonnet-5-5 | 2 | 8,536 | 4 | 46,784 | 48 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 6,784 | 6 | 71,662 | 38 |
| triage | claude-sonnet-5-5 | 2 | 5,680 | 4 | 36,831 | 38 |
| refute:carry-plan.mjs | claude-sonnet-5-5 | 3 | 900 | 6 | 51,852 | 10 |
| refute:carry-plan.mjs | claude-sonnet-5-5 | 3 | 863 | 6 | 55,095 | 9 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 706 | 4 | 27,445 | 22 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 693 | 4 | 27,445 | 19 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 631 | 4 | 27,445 | 10 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 595 | 4 | 23,792 | 6 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 540 | 4 | 27,445 | 12 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 533 | 4 | 27,445 | 23 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 518 | 4 | 27,445 | 16 |
| capture:provenance | claude-sonnet-5-5 | 2 | 353 | 4 | 22,533 | 6 |


wall: 503s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 44,840 | 1,995,624 | 400 | 16:21:17 | 16:27:57 |
| baseline | 1 | 6,784 | 71,662 | 38 | 16:21:17 | 16:21:55 |
| machine | 7 | 4,216 | 188,462 | 24 | 16:21:17 | 16:21:40 |
| triage | 1 | 5,680 | 36,831 | 38 | 16:27:57 | 16:28:35 |
| refute | 2 | 1,763 | 106,947 | 10 | 16:28:35 | 16:28:46 |
| capture | 1 | 353 | 22,533 | 6 | 16:28:46 | 16:28:52 |
| synthesize | 1 | 8,536 | 46,784 | 48 | 16:28:52 | 16:29:40 |

- **claude-opus-5-5**: 3 agent · 22 calls · out 44,840 · in 44 · cache_read 1,995,624 · cache_create 501,701
- **claude-sonnet-5-5**: 6 agent · 15 calls · out 23,116 · in 30 · cache_read 284,757 · cache_create 213,983
- **claude-haiku-5-5**: 7 agent · 14 calls · out 4,216 · in 28 · cache_read 188,462 · cache_create 177,098

### S4 round 4 — wf_7da8a159-0c7 (16 agent, 59,611 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 20 | 16,429 | 40 | 1,263,436 | 323 |
| review:measurement | claude-opus-5-5 | 12 | 13,387 | 24 | 628,857 | 127 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 7,960 | 6 | 74,894 | 45 |
| review:conventions | claude-opus-5-5 | 11 | 7,728 | 22 | 496,089 | 74 |
| synthesize:report | claude-sonnet-5-5 | 2 | 5,739 | 4 | 39,122 | 32 |
| triage | claude-sonnet-5-5 | 2 | 2,537 | 4 | 27,578 | 19 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 704 | 4 | 27,416 | 19 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 671 | 4 | 27,416 | 19 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 660 | 4 | 27,416 | 22 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 622 | 4 | 27,416 | 26 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 600 | 4 | 23,763 | 5 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 572 | 4 | 27,416 | 11 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 570 | 4 | 27,416 | 12 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 538 | 4 | 27,416 | 10 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 537 | 4 | 27,416 | 12 |
| capture:provenance | claude-sonnet-5-5 | 2 | 357 | 4 | 22,504 | 5 |


wall: 389s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 7,960 | 74,894 | 45 | 23:55:06 | 23:55:50 |
| machine | 9 | 5,474 | 243,091 | 27 | 23:55:06 | 23:55:33 |
| review | 3 | 37,544 | 2,388,382 | 329 | 23:55:11 | 00:00:39 |
| triage | 1 | 2,537 | 27,578 | 19 | 00:00:39 | 00:00:58 |
| capture | 1 | 357 | 22,504 | 5 | 00:00:58 | 00:01:03 |
| synthesize | 1 | 5,739 | 39,122 | 32 | 00:01:03 | 00:01:35 |

- **claude-opus-5-5**: 3 agent · 43 calls · out 37,544 · in 86 · cache_read 2,388,382 · cache_create 243,662
- **claude-sonnet-5-5**: 4 agent · 9 calls · out 16,593 · in 18 · cache_read 164,098 · cache_create 161,000
- **claude-haiku-5-5**: 9 agent · 18 calls · out 5,474 · in 36 · cache_read 243,091 · cache_create 226,450

### S4 round 5 — wf_a74e550e-8db (20 agent, 79,797 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-6 | 11 | 14,152 | 22 | 1,129,199 | 4641 |
| synthesize:report | claude-sonnet-5-6 | 7 | 13,849 | 14 | 572,956 | 4999 |
| review:conventions | claude-opus-5-6 | 9 | 12,881 | 18 | 800,096 | 4490 |
| review:measurement | claude-opus-5-6 | 8 | 10,972 | 16 | 660,978 | 4858 |
| baseline:diffBase | claude-sonnet-5-6 | 3 | 9,136 | 6 | 79,335 | 4419 |
| triage | claude-sonnet-5-6 | 2 | 4,928 | 4 | 34,997 | 4887 |
| refute:acceptance-verify.js | claude-sonnet-5-6 | 6 | 3,432 | 12 | 195,925 | 4915 |
| refute:carry-plan.mjs | claude-sonnet-5-6 | 4 | 3,044 | 8 | 120,229 | 4912 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 754 | 4 | 27,702 | 4402 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 678 | 4 | 27,702 | 4396 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 676 | 4 | 27,702 | 4394 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 657 | 4 | 27,702 | 4383 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 653 | 4 | 27,701 | 4515 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 621 | 4 | 27,702 | 4390 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 614 | 4 | 27,702 | 4380 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 595 | 4 | 27,702 | 4380 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 590 | 4 | 27,702 | 4389 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 589 | 4 | 27,702 | 4380 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 581 | 4 | 27,703 | 4510 |
| capture:provenance | claude-sonnet-5-6 | 2 | 395 | 4 | 26,274 | 4919 |


wall: 4999s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 38,005 | 2,590,273 | 4858 | 12:19:01 | 13:39:58 |
| synthesize | 1 | 13,849 | 572,956 | 4999 | 12:19:01 | 13:42:19 |
| baseline | 1 | 9,136 | 79,335 | 4419 | 12:19:01 | 13:32:39 |
| triage | 1 | 4,928 | 34,997 | 4887 | 12:19:01 | 13:40:28 |
| refute | 2 | 6,476 | 316,154 | 4915 | 12:19:01 | 13:40:55 |
| machine | 11 | 7,008 | 304,722 | 4515 | 12:19:01 | 13:34:16 |
| capture | 1 | 395 | 26,274 | 4919 | 12:19:01 | 13:40:59 |

- **claude-opus-5-6**: 3 agent · 28 calls · out 38,005 · in 56 · cache_read 2,590,273 · cache_create 476,781
- **claude-sonnet-5-6**: 6 agent · 24 calls · out 34,784 · in 48 · cache_read 1,029,716 · cache_create 348,779
- **claude-haiku-5-5**: 11 agent · 22 calls · out 7,008 · in 44 · cache_read 304,722 · cache_create 281,237

### S4 round 6 — wf_7586063b-6ab (19 agent, 54,220 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| synthesize:report | claude-sonnet-5-6 | 7 | 11,124 | 14 | 524,663 | 65 |
| review:measurement | claude-opus-5-6 | 11 | 10,319 | 22 | 769,173 | 742 |
| review:bugs | claude-opus-5-6 | 7 | 8,605 | 14 | 476,444 | 199 |
| review:conventions | claude-opus-5-6 | 6 | 7,116 | 12 | 330,729 | 247 |
| refute:acceptance-verify.js | claude-sonnet-5-6 | 7 | 4,134 | 14 | 288,826 | 36 |
| refute:acceptance-verify.js | claude-sonnet-5-6 | 5 | 3,633 | 10 | 201,826 | 29 |
| triage | claude-sonnet-5-6 | 2 | 1,870 | 4 | 27,832 | 12 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 801 | 4 | 27,211 | 41 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 677 | 4 | 27,211 | 18 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 668 | 4 | 27,211 | 30 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 655 | 4 | 27,211 | 40 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 651 | 4 | 27,211 | 23 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 643 | 4 | 27,211 | 33 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 635 | 4 | 27,211 | 30 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 633 | 4 | 27,211 | 20 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 629 | 4 | 27,210 | 5 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 522 | 4 | 27,211 | 21 |
| machine:bash _acceptance/luot-cham-khong-xanh-gi | claude-haiku-5-5 | 2 | 515 | 4 | 27,212 | 178 |
| capture:provenance | claude-sonnet-5-6 | 2 | 390 | 4 | 25,783 | 5 |


wall: 882s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 11 | 7,029 | 299,321 | 185 | 14:22:27 | 14:25:32 |
| review | 3 | 26,040 | 1,576,346 | 744 | 14:22:46 | 14:35:10 |
| triage | 1 | 1,870 | 27,832 | 12 | 14:35:10 | 14:35:23 |
| refute | 2 | 7,767 | 490,652 | 37 | 14:35:23 | 14:36:00 |
| capture | 1 | 390 | 25,783 | 5 | 14:36:00 | 14:36:05 |
| synthesize | 1 | 11,124 | 524,663 | 65 | 14:36:05 | 14:37:09 |

- **claude-sonnet-5-6**: 5 agent · 23 calls · out 21,151 · in 46 · cache_read 1,068,930 · cache_create 324,143
- **claude-opus-5-6**: 3 agent · 24 calls · out 26,040 · in 48 · cache_read 1,576,346 · cache_create 471,275
- **claude-haiku-5-5**: 11 agent · 22 calls · out 7,029 · in 44 · cache_read 299,321 · cache_create 275,858

