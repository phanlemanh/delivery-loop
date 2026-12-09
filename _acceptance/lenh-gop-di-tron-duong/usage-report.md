### S4 round 1 — wf_a5a6ff05-38b (20 agent, 60,350 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:measurement | claude-opus-5-5 | 7 | 10,834 | 14 | 374,073 | 113 |
| review:bugs | claude-opus-5-5 | 13 | 10,716 | 26 | 826,742 | 129 |
| review:conventions | claude-opus-5-5 | 18 | 10,093 | 36 | 1,255,319 | 135 |
| synthesize:report | claude-sonnet-5-5 | 2 | 7,422 | 4 | 51,705 | 43 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 7,193 | 6 | 97,900 | 45 |
| triage | claude-sonnet-5-5 | 2 | 2,217 | 4 | 40,039 | 18 |
| triage | claude-sonnet-5-5 | 2 | 1,824 | 4 | 42,008 | 15 |
| refute:lenh-gop-di-tron-duong.test.mjs | claude-sonnet-5-5 | 4 | 1,400 | 8 | 126,690 | 18 |
| refute:gop.mjs | claude-sonnet-5-5 | 3 | 1,213 | 6 | 81,387 | 15 |
| refute:gop.mjs | claude-sonnet-5-5 | 4 | 1,070 | 8 | 123,676 | 16 |
| machine:bash _acceptance/lenh-gop-di-tron-duong/ | claude-haiku-5-5 | 2 | 945 | 4 | 38,445 | 21 |
| machine:bash _acceptance/lenh-gop-di-tron-duong/ | claude-haiku-5-5 | 2 | 904 | 4 | 38,445 | 17 |
| machine:bash _acceptance/lenh-gop-di-tron-duong/ | claude-haiku-5-5 | 2 | 849 | 4 | 38,445 | 26 |
| machine:bash _acceptance/lenh-gop-di-tron-duong/ | claude-haiku-5-5 | 2 | 815 | 4 | 38,445 | 18 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 616 | 4 | 34,951 | 9 |
| machine:bash _acceptance/lenh-gop-di-tron-duong/ | claude-haiku-5-5 | 2 | 511 | 4 | 38,445 | 24 |
| machine:bash _acceptance/lenh-gop-di-tron-duong/ | claude-haiku-5-5 | 2 | 481 | 4 | 38,445 | 23 |
| machine:bash _acceptance/lenh-gop-di-tron-duong/ | claude-haiku-5-5 | 2 | 448 | 4 | 38,445 | 23 |
| machine:bash _acceptance/lenh-gop-di-tron-duong/ | claude-haiku-5-5 | 2 | 446 | 4 | 38,445 | 21 |
| capture:provenance | claude-sonnet-5-5 | 2 | 353 | 4 | 33,691 | 7 |


wall: 239s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 7,193 | 97,900 | 45 | 15:00:49 | 15:01:34 |
| review | 3 | 31,643 | 2,456,134 | 135 | 15:00:49 | 15:03:04 |
| machine | 9 | 6,015 | 342,511 | 28 | 15:00:49 | 15:01:17 |
| triage | 2 | 4,041 | 82,047 | 33 | 15:03:04 | 15:03:36 |
| refute | 3 | 3,683 | 331,753 | 20 | 15:03:36 | 15:03:57 |
| capture | 1 | 353 | 33,691 | 7 | 15:03:57 | 15:04:04 |
| synthesize | 1 | 7,422 | 51,705 | 44 | 15:04:04 | 15:04:48 |

- **claude-opus-5-5**: 3 agent · 38 calls · out 31,643 · in 76 · cache_read 2,456,134 · cache_create 279,725
- **claude-sonnet-5-5**: 8 agent · 22 calls · out 22,692 · in 44 · cache_read 597,096 · cache_create 401,358
- **claude-haiku-5-5**: 9 agent · 18 calls · out 6,015 · in 36 · cache_read 342,511 · cache_create 355,696

### S4 round 2 — wf_2025c029-649 (15 agent, 74,118 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 33 | 23,789 | 66 | 3,720,092 | 294 |
| review:conventions | claude-opus-5-5 | 29 | 20,178 | 58 | 3,208,047 | 242 |
| review:measurement | claude-opus-5-5 | 15 | 14,623 | 30 | 1,321,398 | 164 |
| synthesize:report | claude-sonnet-5-5 | 2 | 5,060 | 4 | 50,961 | 31 |
| triage | claude-sonnet-5-5 | 2 | 3,022 | 4 | 39,854 | 23 |
| machine:bash _acceptance/lenh-gop-di-tron-duong/ | claude-haiku-5-5 | 2 | 1,122 | 4 | 38,393 | 25 |
| machine:bash _acceptance/lenh-gop-di-tron-duong/ | claude-haiku-5-5 | 2 | 952 | 4 | 38,393 | 20 |
| machine:bash _acceptance/lenh-gop-di-tron-duong/ | claude-haiku-5-5 | 2 | 914 | 4 | 38,393 | 22 |
| machine:bash _acceptance/lenh-gop-di-tron-duong/ | claude-haiku-5-5 | 2 | 892 | 4 | 38,393 | 23 |
| machine:bash _acceptance/lenh-gop-di-tron-duong/ | claude-haiku-5-5 | 2 | 799 | 4 | 38,393 | 18 |
| machine:bash _acceptance/lenh-gop-di-tron-duong/ | claude-haiku-5-5 | 2 | 732 | 4 | 38,393 | 16 |
| machine:bash _acceptance/lenh-gop-di-tron-duong/ | claude-haiku-5-5 | 2 | 613 | 4 | 38,393 | 27 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 573 | 4 | 34,899 | 9 |
| machine:bash _acceptance/lenh-gop-di-tron-duong/ | claude-haiku-5-5 | 2 | 499 | 4 | 38,393 | 23 |
| capture:provenance | claude-sonnet-5-5 | 2 | 350 | 4 | 33,639 | 8 |


wall: 358s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 58,590 | 8,249,537 | 295 | 17:49:36 | 17:54:31 |
| machine | 9 | 7,096 | 342,043 | 28 | 17:49:36 | 17:50:05 |
| triage | 1 | 3,022 | 39,854 | 23 | 17:54:31 | 17:54:54 |
| capture | 1 | 350 | 33,639 | 8 | 17:54:54 | 17:55:03 |
| synthesize | 1 | 5,060 | 50,961 | 31 | 17:55:03 | 17:55:34 |

- **claude-opus-5-5**: 3 agent · 77 calls · out 58,590 · in 154 · cache_read 8,249,537 · cache_create 453,342
- **claude-sonnet-5-5**: 3 agent · 6 calls · out 8,432 · in 12 · cache_read 124,454 · cache_create 160,137
- **claude-haiku-5-5**: 9 agent · 18 calls · out 7,096 · in 36 · cache_read 342,043 · cache_create 355,513

### S4 round 3 — wf_efc1c4a3-a22 (8 agent, 73,844 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 34 | 31,954 | 68 | 4,020,015 | 353 |
| review:conventions | claude-opus-5-5 | 23 | 22,020 | 46 | 2,204,013 | 237 |
| review:measurement | claude-opus-5-5 | 7 | 7,535 | 14 | 363,525 | 77 |
| synthesize:report | claude-sonnet-5-5 | 2 | 6,310 | 4 | 57,805 | 37 |
| triage | claude-sonnet-5-5 | 2 | 4,201 | 4 | 41,231 | 28 |
| machine:bash _acceptance/lenh-gop-di-tron-duong/ | claude-haiku-5-5 | 2 | 891 | 4 | 38,418 | 10 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 499 | 4 | 34,924 | 7 |
| capture:provenance | claude-sonnet-5-5 | 2 | 434 | 4 | 33,664 | 10 |


wall: 429s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 2 | 1,390 | 73,342 | 12 | 23:55:01 | 23:55:13 |
| review | 3 | 61,509 | 6,587,553 | 354 | 23:55:01 | 00:00:55 |
| triage | 1 | 4,201 | 41,231 | 28 | 00:00:55 | 00:01:23 |
| capture | 1 | 434 | 33,664 | 10 | 00:01:23 | 00:01:33 |
| synthesize | 1 | 6,310 | 57,805 | 37 | 00:01:33 | 00:02:10 |

- **claude-opus-5-5**: 3 agent · 64 calls · out 61,509 · in 128 · cache_read 6,587,553 · cache_create 388,721
- **claude-sonnet-5-5**: 3 agent · 6 calls · out 10,945 · in 12 · cache_read 132,700 · cache_create 170,193
- **claude-haiku-5-5**: 2 agent · 4 calls · out 1,390 · in 8 · cache_read 73,342 · cache_create 81,379

