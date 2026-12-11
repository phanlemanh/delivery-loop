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

