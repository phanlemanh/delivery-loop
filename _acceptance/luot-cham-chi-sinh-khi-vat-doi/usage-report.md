### S4 round 1 — wf_a0e8e715-abf (20 agent, 94,809 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 37 | 32,476 | 74 | 4,932,189 | 413 |
| review:conventions | claude-opus-5-5 | 26 | 16,147 | 54 | 3,099,131 | 185 |
| review:measurement | claude-opus-5-5 | 14 | 13,951 | 30 | 1,432,075 | 144 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 10,546 | 6 | 109,312 | 57 |
| synthesize:report | claude-sonnet-5-5 | 2 | 7,678 | 4 | 52,388 | 45 |
| triage | claude-sonnet-5-5 | 2 | 3,530 | 4 | 40,446 | 26 |
| machine:bash _acceptance/luot-cham-chi-sinh-khi- | claude-haiku-5-5 | 2 | 1,056 | 4 | 38,913 | 27 |
| machine:bash _acceptance/luot-cham-chi-sinh-khi- | claude-haiku-5-5 | 2 | 874 | 4 | 38,910 | 12 |
| machine:bash _acceptance/luot-cham-chi-sinh-khi- | claude-haiku-5-5 | 2 | 808 | 4 | 35,374 | 17 |
| machine:bash _acceptance/luot-cham-chi-sinh-khi- | claude-haiku-5-5 | 2 | 797 | 4 | 38,910 | 10 |
| machine:bash _acceptance/luot-cham-chi-sinh-khi- | claude-haiku-5-5 | 2 | 764 | 4 | 38,910 | 21 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 762 | 4 | 38,903 | 7 |
| machine:bash _acceptance/luot-cham-chi-sinh-khi- | claude-haiku-5-5 | 2 | 761 | 4 | 38,910 | 18 |
| machine:bash _acceptance/luot-cham-chi-sinh-khi- | claude-haiku-5-5 | 2 | 751 | 4 | 38,910 | 14 |
| machine:bash _acceptance/luot-cham-chi-sinh-khi- | claude-haiku-5-5 | 2 | 747 | 4 | 38,910 | 19 |
| machine:bash _acceptance/luot-cham-chi-sinh-khi- | claude-haiku-5-5 | 2 | 740 | 4 | 38,910 | 13 |
| machine:bash _acceptance/luot-cham-chi-sinh-khi- | claude-haiku-5-5 | 2 | 711 | 4 | 38,910 | 14 |
| machine:bash _acceptance/luot-cham-chi-sinh-khi- | claude-haiku-5-5 | 2 | 690 | 4 | 38,910 | 9 |
| machine:bash _acceptance/luot-cham-chi-sinh-khi- | claude-haiku-5-5 | 2 | 669 | 4 | 38,910 | 14 |
| capture:provenance | claude-sonnet-5-5 | 2 | 351 | 4 | 34,106 | 7 |


wall: 503s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 10,546 | 109,312 | 57 | 18:19:07 | 18:20:05 |
| machine | 13 | 10,130 | 502,290 | 35 | 18:19:07 | 18:19:42 |
| review | 3 | 62,574 | 9,463,395 | 414 | 18:19:19 | 18:26:13 |
| triage | 1 | 3,530 | 40,446 | 26 | 18:26:13 | 18:26:39 |
| capture | 1 | 351 | 34,106 | 7 | 18:26:39 | 18:26:45 |
| synthesize | 1 | 7,678 | 52,388 | 45 | 18:26:45 | 18:27:30 |

- **claude-opus-5-5**: 3 agent · 77 calls · out 62,574 · in 158 · cache_read 9,463,395 · cache_create 520,889
- **claude-sonnet-5-5**: 4 agent · 9 calls · out 22,105 · in 18 · cache_read 236,252 · cache_create 232,804
- **claude-haiku-5-5**: 13 agent · 26 calls · out 10,130 · in 52 · cache_read 502,290 · cache_create 532,444

