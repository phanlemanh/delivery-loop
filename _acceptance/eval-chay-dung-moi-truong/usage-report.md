### S4 round 1 — wf_e6fb1146-aaf (19 agent, 74,581 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:measurement | claude-opus-5-5 | 12 | 16,172 | 24 | 734,387 | 153 |
| review:bugs | claude-opus-5-5 | 24 | 14,943 | 48 | 2,087,559 | 147 |
| review:conventions | claude-opus-5-5 | 20 | 12,774 | 40 | 1,487,851 | 149 |
| synthesize:report | claude-sonnet-5-5 | 2 | 7,251 | 4 | 38,920 | 38 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 6,853 | 6 | 70,087 | 36 |
| triage | claude-sonnet-5-5 | 2 | 3,387 | 4 | 27,802 | 24 |
| judge:E9:spec-alignment | claude-sonnet-5-5 | 6 | 3,305 | 12 | 199,762 | 25 |
| judge:E9:domain-correctness | claude-sonnet-5-5 | 5 | 2,793 | 10 | 150,402 | 22 |
| judge:E9:operational-feasibility | claude-sonnet-5-5 | 3 | 1,717 | 6 | 62,368 | 12 |
| machine:bash _acceptance/eval-chay-dung-moi-truo | claude-haiku-5-5 | 2 | 661 | 4 | 26,220 | 7 |
| machine:bash _acceptance/eval-chay-dung-moi-truo | claude-haiku-5-5 | 2 | 654 | 4 | 26,220 | 7 |
| machine:bash _acceptance/eval-chay-dung-moi-truo | claude-haiku-5-5 | 2 | 618 | 4 | 26,220 | 7 |
| machine:bash _acceptance/eval-chay-dung-moi-truo | claude-haiku-5-5 | 2 | 602 | 4 | 26,220 | 7 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 537 | 4 | 22,694 | 5 |
| machine:bash _acceptance/eval-chay-dung-moi-truo | claude-haiku-5-5 | 2 | 526 | 4 | 26,220 | 8 |
| machine:bash _acceptance/eval-chay-dung-moi-truo | claude-haiku-5-5 | 2 | 518 | 4 | 26,220 | 7 |
| machine:bash _acceptance/eval-chay-dung-moi-truo | claude-haiku-5-5 | 2 | 498 | 4 | 26,220 | 7 |
| machine:bash _acceptance/eval-chay-dung-moi-truo | claude-haiku-5-5 | 2 | 476 | 4 | 26,220 | 7 |
| capture:provenance | claude-sonnet-5-5 | 2 | 296 | 4 | 21,405 | 4 |


wall: 229s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 6,853 | 70,087 | 36 | 01:56:29 | 01:57:06 |
| judge | 3 | 7,815 | 412,532 | 30 | 01:56:29 | 01:56:59 |
| machine | 9 | 5,090 | 232,454 | 9 | 01:56:29 | 01:56:39 |
| review | 3 | 43,889 | 4,309,797 | 154 | 01:56:38 | 01:59:11 |
| triage | 1 | 3,387 | 27,802 | 24 | 01:59:11 | 01:59:35 |
| capture | 1 | 296 | 21,405 | 4 | 01:59:35 | 01:59:40 |
| synthesize | 1 | 7,251 | 38,920 | 38 | 01:59:40 | 02:00:18 |

- **claude-opus-5-5**: 3 agent · 56 calls · out 43,889 · in 112 · cache_read 4,309,797 · cache_create 341,368
- **claude-sonnet-5-5**: 7 agent · 23 calls · out 25,602 · in 46 · cache_read 570,746 · cache_create 281,019
- **claude-haiku-5-5**: 9 agent · 18 calls · out 5,090 · in 36 · cache_read 232,454 · cache_create 221,558

### S4 round 2 — wf_95680233-5bc (9 agent, 17,307 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| synthesize:report | claude-sonnet-5-5 | 2 | 3,870 | 4 | 34,046 | 24 |
| judge:E9:operational-feasibility | claude-sonnet-5-5 | 7 | 3,719 | 14 | 260,944 | 27 |
| judge:E9:domain-correctness | claude-sonnet-5-5 | 5 | 3,065 | 10 | 157,459 | 22 |
| judge:E9:spec-alignment | claude-sonnet-5-5 | 5 | 3,061 | 10 | 149,738 | 22 |
| review:bugs | claude-opus-5-5 | 5 | 1,237 | 10 | 121,991 | 17 |
| review:conventions | claude-opus-5-5 | 3 | 782 | 6 | 50,798 | 12 |
| review:measurement | claude-opus-5-5 | 3 | 757 | 6 | 54,772 | 8 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 510 | 4 | 22,606 | 5 |
| capture:provenance | claude-sonnet-5-5 | 2 | 306 | 4 | 21,317 | 4 |


wall: 58s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| judge | 3 | 9,845 | 568,141 | 29 | 02:20:09 | 02:20:37 |
| review | 3 | 2,776 | 227,561 | 17 | 02:20:09 | 02:20:26 |
| machine | 1 | 510 | 22,606 | 5 | 02:20:09 | 02:20:14 |
| capture | 1 | 306 | 21,317 | 4 | 02:20:37 | 02:20:42 |
| synthesize | 1 | 3,870 | 34,046 | 24 | 02:20:42 | 02:21:06 |

- **claude-sonnet-5-5**: 5 agent · 21 calls · out 14,021 · in 42 · cache_read 623,504 · cache_create 208,915
- **claude-opus-5-5**: 3 agent · 11 calls · out 2,776 · in 22 · cache_read 227,561 · cache_create 95,199
- **claude-haiku-5-5**: 1 agent · 2 calls · out 510 · in 4 · cache_read 22,606 · cache_create 27,591

