### S4 round 1 — wf_4926a3db-ceb (20 agent, 71,419 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 23 | 17,796 | 46 | 1,761,874 | 212 |
| review:measurement | claude-opus-5-5 | 8 | 11,020 | 16 | 326,226 | 110 |
| synthesize:report | claude-sonnet-5-5 | 2 | 9,871 | 4 | 39,466 | 52 |
| review:conventions | claude-opus-5-5 | 15 | 9,786 | 30 | 844,118 | 96 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 6,766 | 6 | 69,518 | 36 |
| triage | claude-sonnet-5-5 | 2 | 3,564 | 4 | 28,749 | 25 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 4 | 1,774 | 8 | 93,500 | 15 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 4 | 1,639 | 8 | 90,518 | 13 |
| refute:tep-lenh.cjs | claude-sonnet-5-5 | 5 | 1,545 | 10 | 122,457 | 15 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 4 | 1,381 | 8 | 92,051 | 12 |
| refute:tep-lenh.cjs | claude-sonnet-5-5 | 4 | 1,317 | 8 | 84,493 | 13 |
| machine:bash _acceptance/luoi-sau-chu-ky-chan-oa | claude-haiku-5-5 | 2 | 697 | 4 | 26,692 | 8 |
| machine:bash _acceptance/luoi-sau-chu-ky-chan-oa | claude-haiku-5-5 | 2 | 668 | 4 | 26,692 | 9 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 645 | 4 | 26,685 | 5 |
| machine:bash _acceptance/luoi-sau-chu-ky-chan-oa | claude-haiku-5-5 | 2 | 584 | 4 | 26,692 | 10 |
| machine:bash _acceptance/luoi-sau-chu-ky-chan-oa | claude-haiku-5-5 | 2 | 581 | 4 | 26,692 | 7 |
| machine:bash _acceptance/luoi-sau-chu-ky-chan-oa | claude-haiku-5-5 | 2 | 479 | 4 | 26,692 | 18 |
| machine:bash _acceptance/luoi-sau-chu-ky-chan-oa | claude-haiku-5-5 | 2 | 471 | 4 | 26,692 | 8 |
| machine:bash _acceptance/luoi-sau-chu-ky-chan-oa | claude-haiku-5-5 | 2 | 470 | 4 | 26,692 | 9 |
| capture:provenance | claude-sonnet-5-5 | 2 | 365 | 4 | 21,903 | 5 |


wall: 320s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 6,766 | 69,518 | 36 | 17:46:54 | 17:47:29 |
| judge | 3 | 4,794 | 276,069 | 16 | 17:46:54 | 17:47:10 |
| machine | 8 | 4,595 | 213,529 | 19 | 17:46:54 | 17:47:13 |
| review | 3 | 38,602 | 2,932,218 | 216 | 17:46:59 | 17:50:34 |
| triage | 1 | 3,564 | 28,749 | 25 | 17:50:34 | 17:51:00 |
| refute | 2 | 2,862 | 206,950 | 16 | 17:51:00 | 17:51:16 |
| capture | 1 | 365 | 21,903 | 5 | 17:51:16 | 17:51:21 |
| synthesize | 1 | 9,871 | 39,466 | 52 | 17:51:21 | 17:52:14 |

- **claude-opus-5-5**: 3 agent · 46 calls · out 38,602 · in 92 · cache_read 2,932,218 · cache_create 277,220
- **claude-sonnet-5-5**: 9 agent · 30 calls · out 28,222 · in 60 · cache_read 642,655 · cache_create 331,959
- **claude-haiku-5-5**: 8 agent · 16 calls · out 4,595 · in 32 · cache_read 213,529 · cache_create 187,865

### S4 round 2 — wf_2fb077e4-a2d (18 agent, 42,462 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:measurement | claude-opus-5-5 | 10 | 8,729 | 20 | 418,410 | 88 |
| review:bugs | claude-opus-5-5 | 20 | 8,661 | 40 | 1,270,021 | 92 |
| synthesize:report | claude-sonnet-5-5 | 2 | 6,033 | 4 | 34,678 | 33 |
| review:conventions | claude-opus-5-5 | 10 | 5,791 | 20 | 384,019 | 59 |
| triage | claude-sonnet-5-5 | 2 | 2,086 | 4 | 25,708 | 17 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 3 | 1,899 | 6 | 53,538 | 17 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 3 | 1,691 | 6 | 56,809 | 19 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 4 | 1,428 | 8 | 94,432 | 17 |
| refute:luoi-sau-chu-ky-chan-oan.test.mjs | claude-sonnet-5-5 | 4 | 1,102 | 8 | 76,263 | 20 |
| machine:bash _acceptance/luoi-sau-chu-ky-chan-oa | claude-haiku-5-5 | 2 | 660 | 4 | 26,665 | 7 |
| machine:bash _acceptance/luoi-sau-chu-ky-chan-oa | claude-haiku-5-5 | 2 | 657 | 4 | 26,665 | 18 |
| machine:bash _acceptance/luoi-sau-chu-ky-chan-oa | claude-haiku-5-5 | 2 | 603 | 4 | 26,665 | 7 |
| machine:bash _acceptance/luoi-sau-chu-ky-chan-oa | claude-haiku-5-5 | 2 | 584 | 4 | 26,665 | 9 |
| machine:bash _acceptance/luoi-sau-chu-ky-chan-oa | claude-haiku-5-5 | 2 | 579 | 4 | 26,665 | 10 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 559 | 4 | 23,131 | 5 |
| machine:bash _acceptance/luoi-sau-chu-ky-chan-oa | claude-haiku-5-5 | 2 | 546 | 4 | 26,665 | 9 |
| machine:bash _acceptance/luoi-sau-chu-ky-chan-oa | claude-haiku-5-5 | 2 | 492 | 4 | 26,665 | 9 |
| capture:provenance | claude-sonnet-5-5 | 2 | 362 | 4 | 21,876 | 5 |


wall: 173s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 23,181 | 2,072,450 | 97 | 20:02:38 | 20:04:15 |
| judge | 3 | 5,018 | 204,779 | 21 | 20:02:38 | 20:02:59 |
| machine | 8 | 4,680 | 209,786 | 20 | 20:02:38 | 20:02:57 |
| triage | 1 | 2,086 | 25,708 | 17 | 20:04:15 | 20:04:32 |
| refute | 1 | 1,102 | 76,263 | 20 | 20:04:32 | 20:04:52 |
| capture | 1 | 362 | 21,876 | 5 | 20:04:52 | 20:04:57 |
| synthesize | 1 | 6,033 | 34,678 | 33 | 20:04:58 | 20:05:31 |

- **claude-opus-5-5**: 3 agent · 40 calls · out 23,181 · in 80 · cache_read 2,072,450 · cache_create 212,363
- **claude-sonnet-5-5**: 7 agent · 20 calls · out 14,601 · in 40 · cache_read 363,304 · cache_create 244,559
- **claude-haiku-5-5**: 8 agent · 16 calls · out 4,680 · in 32 · cache_read 209,786 · cache_create 191,174

