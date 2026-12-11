### S4 round 1 — wf_336956ae-bec (15 agent, 55,854 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 19 | 14,070 | 38 | 1,111,523 | 159 |
| review:measurement | claude-opus-5-5 | 8 | 11,045 | 16 | 363,947 | 105 |
| review:conventions | claude-opus-5-5 | 14 | 10,465 | 28 | 839,554 | 128 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 6,879 | 6 | 73,933 | 37 |
| synthesize:report | claude-sonnet-5-5 | 2 | 4,827 | 4 | 34,250 | 30 |
| triage | claude-sonnet-5-5 | 2 | 1,615 | 4 | 24,978 | 13 |
| machine:bash _acceptance/khoa-cham-cap-may-co-ha | claude-haiku-5-5 | 2 | 1,047 | 4 | 26,867 | 17 |
| machine:bash _acceptance/khoa-cham-cap-may-co-ha | claude-haiku-5-5 | 2 | 894 | 4 | 26,867 | 9 |
| machine:bash _acceptance/khoa-cham-cap-may-co-ha | claude-haiku-5-5 | 2 | 890 | 4 | 26,867 | 9 |
| machine:bash _acceptance/khoa-cham-cap-may-co-ha | claude-haiku-5-5 | 2 | 885 | 4 | 26,867 | 7 |
| machine:bash _acceptance/khoa-cham-cap-may-co-ha | claude-haiku-5-5 | 2 | 800 | 4 | 26,867 | 7 |
| machine:bash _acceptance/khoa-cham-cap-may-co-ha | claude-haiku-5-5 | 2 | 775 | 4 | 26,867 | 6 |
| machine:bash _acceptance/khoa-cham-cap-may-co-ha | claude-haiku-5-5 | 2 | 702 | 4 | 26,867 | 6 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 590 | 4 | 26,861 | 5 |
| capture:provenance | claude-sonnet-5-5 | 2 | 370 | 4 | 22,000 | 4 |


wall: 208s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 35,580 | 2,315,024 | 160 | 04:17:52 | 04:20:32 |
| baseline | 1 | 6,879 | 73,933 | 37 | 04:17:52 | 04:18:29 |
| machine | 8 | 6,583 | 214,930 | 18 | 04:17:52 | 04:18:10 |
| triage | 1 | 1,615 | 24,978 | 13 | 04:20:32 | 04:20:45 |
| capture | 1 | 370 | 22,000 | 4 | 04:20:45 | 04:20:49 |
| synthesize | 1 | 4,827 | 34,250 | 30 | 04:20:50 | 04:21:20 |

- **claude-opus-5-5**: 3 agent · 41 calls · out 35,580 · in 82 · cache_read 2,315,024 · cache_create 232,872
- **claude-sonnet-5-5**: 4 agent · 9 calls · out 13,691 · in 18 · cache_read 155,161 · cache_create 144,672
- **claude-haiku-5-5**: 8 agent · 16 calls · out 6,583 · in 32 · cache_read 214,930 · cache_create 191,798

### S4 round 2 — wf_9e4364f7-215 (7 agent, 44,697 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 15 | 16,136 | 30 | 856,298 | 181 |
| review:conventions | claude-opus-5-5 | 13 | 12,276 | 26 | 695,074 | 115 |
| review:measurement | claude-opus-5-5 | 8 | 9,437 | 16 | 330,908 | 100 |
| synthesize:report | claude-sonnet-5-5 | 3 | 3,873 | 6 | 85,304 | 23 |
| triage | claude-sonnet-5-5 | 2 | 1,940 | 4 | 25,537 | 16 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 658 | 4 | 23,192 | 7 |
| capture:provenance | claude-sonnet-5-5 | 2 | 377 | 4 | 21,941 | 6 |


wall: 228s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 37,849 | 1,882,280 | 182 | 04:46:05 | 04:49:07 |
| machine | 1 | 658 | 23,192 | 7 | 04:46:05 | 04:46:12 |
| triage | 1 | 1,940 | 25,537 | 16 | 04:49:07 | 04:49:23 |
| capture | 1 | 377 | 21,941 | 6 | 04:49:23 | 04:49:29 |
| synthesize | 1 | 3,873 | 85,304 | 23 | 04:49:31 | 04:49:53 |

- **claude-opus-5-5**: 3 agent · 36 calls · out 37,849 · in 72 · cache_read 1,882,280 · cache_create 223,889
- **claude-sonnet-5-5**: 3 agent · 7 calls · out 6,190 · in 14 · cache_read 132,782 · cache_create 112,040
- **claude-haiku-5-5**: 1 agent · 2 calls · out 658 · in 4 · cache_read 23,192 · cache_create 27,294

### S4 round 3 — wf_f29874e0-eda (6 agent, 30,137 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 12 | 14,261 | 24 | 558,915 | 160 |
| review:measurement | claude-opus-5-5 | 10 | 10,375 | 20 | 512,853 | 100 |
| synthesize:report | claude-sonnet-5-5 | 2 | 2,846 | 4 | 34,178 | 18 |
| review:conventions | claude-opus-5-5 | 4 | 1,646 | 8 | 93,125 | 17 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 635 | 4 | 26,819 | 6 |
| capture:provenance | claude-sonnet-5-5 | 2 | 374 | 4 | 21,958 | 5 |


wall: 186s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 1 | 635 | 26,819 | 6 | 05:07:19 | 05:07:25 |
| review | 3 | 26,282 | 1,164,893 | 161 | 05:07:19 | 05:10:00 |
| capture | 1 | 374 | 21,958 | 5 | 05:10:00 | 05:10:05 |
| synthesize | 1 | 2,846 | 34,178 | 18 | 05:10:07 | 05:10:25 |

- **claude-opus-5-5**: 3 agent · 26 calls · out 26,282 · in 52 · cache_read 1,164,893 · cache_create 185,989
- **claude-sonnet-5-5**: 2 agent · 4 calls · out 3,220 · in 8 · cache_read 56,136 · cache_create 71,953
- **claude-haiku-5-5**: 1 agent · 2 calls · out 635 · in 4 · cache_read 26,819 · cache_create 23,693

