### S4 round 1 — wf_db94ead5-089 (19 agent, 96,639 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| judge:E7:operational-feasibility | claude-sonnet-5-6 | 3 | 16,520 | 6 | 221,351 | 97 |
| judge:E7:spec-alignment | claude-sonnet-5-6 | 4 | 14,973 | 8 | 422,786 | 101 |
| judge:E7:domain-correctness | claude-sonnet-5-6 | 4 | 13,504 | 8 | 423,513 | 87 |
| synthesize:report | claude-sonnet-5-6 | 10 | 11,131 | 20 | 562,204 | 98 |
| baseline:diffBase | claude-sonnet-5-6 | 3 | 8,469 | 6 | 32,107 | 426 |
| machine:bash -c 'set -o pipefail; node --test -- | claude-haiku-5-5 | 7 | 6,382 | 14 | 198,316 | 505 |
| review:bugs | claude-opus-5-6 | 7 | 6,315 | 14 | 443,497 | 67 |
| review:conventions | claude-opus-5-6 | 7 | 6,244 | 14 | 392,336 | 63 |
| review:measurement | claude-opus-5-6 | 6 | 4,749 | 12 | 277,179 | 49 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,280 | 6 | 60,390 | 25 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 762 | 4 | 3,536 | 412 |
| machine:bash _acceptance/release-3-12-0/chay.sh | claude-haiku-5-5 | 2 | 720 | 4 | 27,040 | 6 |
| machine:bash _acceptance/release-3-12-0/chay.sh | claude-haiku-5-5 | 2 | 620 | 4 | 27,038 | 7 |
| machine:bash _acceptance/release-3-12-0/chay.sh | claude-haiku-5-5 | 2 | 586 | 4 | 27,040 | 5 |
| machine:bash _acceptance/release-3-12-0/chay.sh | claude-haiku-5-5 | 2 | 580 | 4 | 27,039 | 5 |
| machine:bash _acceptance/release-3-12-0/chay.sh | claude-haiku-5-5 | 2 | 486 | 4 | 27,040 | 5 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 484 | 4 | 23,488 | 8 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 460 | 4 | 27,040 | 6 |
| capture:provenance | claude-sonnet-5-6 | 2 | 374 | 4 | 22,238 | 4 |


wall: 1055s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| judge | 3 | 44,997 | 1,067,650 | 102 | 08:26:30 | 08:28:12 |
| baseline | 1 | 8,469 | 32,107 | 426 | 08:26:30 | 08:33:36 |
| machine | 10 | 14,360 | 447,967 | 952 | 08:26:30 | 08:42:21 |
| review | 3 | 17,308 | 1,113,012 | 73 | 08:26:30 | 08:27:43 |
| capture | 1 | 374 | 22,238 | 4 | 08:42:22 | 08:42:26 |
| synthesize | 1 | 11,131 | 562,204 | 98 | 08:42:26 | 08:44:05 |

- **claude-sonnet-5-6**: 6 agent · 26 calls · out 64,971 · in 52 · cache_read 1,684,199 · cache_create 825,396
- **claude-haiku-5-5**: 10 agent · 26 calls · out 14,360 · in 52 · cache_read 447,967 · cache_create 298,276
- **claude-opus-5-6**: 3 agent · 20 calls · out 17,308 · in 40 · cache_read 1,113,012 · cache_create 312,917

