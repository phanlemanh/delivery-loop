### S4 round 1 — wf_485acc81-0cd (18 agent, 57,883 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:conventions | claude-opus-5-5 | 25 | 13,921 | 50 | 1,974,305 | 138 |
| review:bugs | claude-opus-5-5 | 11 | 11,102 | 22 | 532,811 | 226 |
| review:measurement | claude-opus-5-5 | 6 | 7,424 | 12 | 227,100 | 70 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 6,766 | 6 | 70,138 | 39 |
| synthesize:report | claude-sonnet-5-5 | 2 | 5,407 | 4 | 33,972 | 31 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 4 | 1,987 | 8 | 112,710 | 18 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 4 | 1,875 | 8 | 108,933 | 18 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 4 | 1,756 | 8 | 123,579 | 17 |
| triage | claude-sonnet-5-5 | 2 | 1,250 | 4 | 24,480 | 10 |
| machine:bash _acceptance/soat-may-phu-luc-mo-dot | claude-haiku-5-5 | 2 | 843 | 4 | 26,929 | 12 |
| machine:bash _acceptance/soat-may-phu-luc-mo-dot | claude-haiku-5-5 | 2 | 842 | 4 | 26,929 | 8 |
| machine:bash _acceptance/soat-may-phu-luc-mo-dot | claude-haiku-5-5 | 2 | 827 | 4 | 26,929 | 125 |
| machine:bash _acceptance/soat-may-phu-luc-mo-dot | claude-haiku-5-5 | 2 | 795 | 4 | 26,929 | 12 |
| machine:bash _acceptance/soat-may-phu-luc-mo-dot | claude-haiku-5-5 | 2 | 784 | 4 | 26,929 | 11 |
| machine:bash _acceptance/soat-may-phu-luc-mo-dot | claude-haiku-5-5 | 2 | 780 | 4 | 26,929 | 11 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 701 | 4 | 26,926 | 7 |
| machine:bash _acceptance/soat-may-phu-luc-mo-dot | claude-haiku-5-5 | 2 | 459 | 4 | 26,929 | 11 |
| capture:provenance | claude-sonnet-5-5 | 2 | 364 | 4 | 22,065 | 6 |


wall: 284s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 6,766 | 70,138 | 39 | 19:38:19 | 19:38:58 |
| judge | 3 | 5,618 | 345,222 | 20 | 19:38:19 | 19:38:39 |
| machine | 8 | 6,031 | 215,429 | 126 | 19:38:19 | 19:40:25 |
| review | 3 | 32,447 | 2,734,216 | 228 | 19:38:27 | 19:42:15 |
| triage | 1 | 1,250 | 24,480 | 10 | 19:42:15 | 19:42:25 |
| capture | 1 | 364 | 22,065 | 6 | 19:42:25 | 19:42:31 |
| synthesize | 1 | 5,407 | 33,972 | 31 | 19:42:32 | 19:43:04 |

- **claude-opus-5-5**: 3 agent · 42 calls · out 32,447 · in 84 · cache_read 2,734,216 · cache_create 242,923
- **claude-sonnet-5-5**: 7 agent · 21 calls · out 19,405 · in 42 · cache_read 495,877 · cache_create 287,615
- **claude-haiku-5-5**: 8 agent · 16 calls · out 6,031 · in 32 · cache_read 215,429 · cache_create 191,930

