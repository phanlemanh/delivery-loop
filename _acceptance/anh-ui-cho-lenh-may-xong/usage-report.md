### S4 round 1 — wf_646827ec-56e (16 agent, 61,902 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 13 | 12,274 | 26 | 747,987 | 122 |
| review:measurement | claude-opus-5-5 | 7 | 9,937 | 14 | 286,256 | 100 |
| review:conventions | claude-opus-5-5 | 10 | 8,186 | 20 | 468,059 | 80 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 7,287 | 6 | 71,213 | 38 |
| synthesize:report | claude-sonnet-5-5 | 2 | 7,200 | 4 | 39,054 | 39 |
| triage | claude-sonnet-5-5 | 2 | 4,586 | 4 | 28,786 | 34 |
| machine:bash _acceptance/anh-ui-cho-lenh-may-xon | claude-haiku-5-5 | 2 | 1,550 | 4 | 26,776 | 291 |
| machine:bash _acceptance/anh-ui-cho-lenh-may-xon | claude-haiku-5-5 | 2 | 1,548 | 4 | 26,776 | 9 |
| machine:bash _acceptance/anh-ui-cho-lenh-may-xon | claude-haiku-5-5 | 2 | 1,456 | 4 | 26,776 | 8 |
| machine:bash _acceptance/anh-ui-cho-lenh-may-xon | claude-haiku-5-5 | 2 | 1,439 | 4 | 26,776 | 8 |
| machine:bash _acceptance/anh-ui-cho-lenh-may-xon | claude-haiku-5-5 | 2 | 1,394 | 4 | 26,776 | 8 |
| machine:bash _acceptance/anh-ui-cho-lenh-may-xon | claude-haiku-5-5 | 2 | 1,380 | 4 | 26,776 | 8 |
| machine:bash _acceptance/anh-ui-cho-lenh-may-xon | claude-haiku-5-5 | 2 | 1,375 | 4 | 26,776 | 7 |
| machine:bash _acceptance/anh-ui-cho-lenh-may-xon | claude-haiku-5-5 | 2 | 1,348 | 4 | 26,776 | 7 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 586 | 4 | 23,279 | 5 |
| capture:provenance | claude-sonnet-5-5 | 2 | 356 | 4 | 22,021 | 3 |


wall: 370s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 7,287 | 71,213 | 38 | 06:39:35 | 06:40:13 |
| machine | 9 | 12,076 | 237,487 | 293 | 06:39:35 | 06:44:28 |
| review | 3 | 30,397 | 1,502,302 | 123 | 06:39:35 | 06:41:38 |
| triage | 1 | 4,586 | 28,786 | 34 | 06:44:28 | 06:45:02 |
| capture | 1 | 356 | 22,021 | 3 | 06:45:02 | 06:45:05 |
| synthesize | 1 | 7,200 | 39,054 | 39 | 06:45:05 | 06:45:45 |

- **claude-opus-5-5**: 3 agent · 30 calls · out 30,397 · in 60 · cache_read 1,502,302 · cache_create 201,776
- **claude-sonnet-5-5**: 4 agent · 9 calls · out 19,429 · in 18 · cache_read 161,074 · cache_create 153,361
- **claude-haiku-5-5**: 9 agent · 18 calls · out 12,076 · in 36 · cache_read 237,487 · cache_create 222,738

