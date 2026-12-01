### S4 round 1 — wf_3122bd18-b36 (30 agent, 95,803 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 18 | 15,509 | 36 | 1,390,063 | 181 |
| review:measurement | claude-opus-5-5 | 12 | 15,080 | 24 | 905,365 | 179 |
| review:conventions | claude-opus-5-5 | 17 | 10,975 | 34 | 1,177,131 | 143 |
| synthesize:report | claude-sonnet-5-5 | 2 | 9,482 | 4 | 55,412 | 56 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 7,736 | 6 | 97,832 | 43 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 14 | 7,041 | 28 | 527,627 | 1508 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 6 | 4,067 | 12 | 173,979 | 939 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 7 | 4,011 | 14 | 220,249 | 1072 |
| triage | claude-sonnet-5-5 | 2 | 3,618 | 4 | 39,573 | 27 |
| refute:gate-card.js | claude-sonnet-5-5 | 4 | 1,492 | 8 | 116,903 | 23 |
| refute:so-gioi-han.cjs | claude-sonnet-5-5 | 4 | 1,373 | 8 | 123,830 | 20 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 1,178 | 4 | 38,337 | 13 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 1,104 | 4 | 38,424 | 206 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 1,054 | 4 | 38,337 | 10 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 1,007 | 4 | 38,337 | 11 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,000 | 4 | 38,368 | 111 |
| refute:so-gioi-han.cjs | claude-sonnet-5-5 | 2 | 984 | 4 | 37,033 | 14 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 923 | 4 | 38,337 | 10 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 872 | 4 | 38,424 | 58 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 858 | 4 | 38,337 | 7 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 789 | 4 | 38,337 | 9 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 780 | 4 | 38,337 | 8 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 776 | 4 | 38,337 | 8 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 765 | 4 | 34,940 | 249 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 725 | 4 | 38,368 | 12 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 704 | 4 | 38,394 | 6 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 577 | 4 | 38,424 | 114 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 521 | 4 | 38,384 | 6 |
| machine:bash _acceptance/so-gioi-han-co-nguong/r | claude-haiku-5-5 | 2 | 457 | 4 | 38,337 | 7 |
| capture:provenance | claude-sonnet-5-5 | 2 | 345 | 4 | 33,749 | 7 |


wall: 4395s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 7,736 | 97,832 | 43 | 15:13:15 | 15:13:59 |
| review | 3 | 41,564 | 3,472,559 | 190 | 15:13:15 | 15:16:25 |
| machine | 20 | 29,209 | 1,570,614 | 4281 | 15:13:15 | 16:24:36 |
| triage | 1 | 3,618 | 39,573 | 27 | 16:24:36 | 16:25:03 |
| refute | 3 | 3,849 | 277,766 | 24 | 16:25:03 | 16:25:27 |
| capture | 1 | 345 | 33,749 | 7 | 16:25:27 | 16:25:34 |
| synthesize | 1 | 9,482 | 55,412 | 56 | 16:25:34 | 16:26:30 |

- **claude-opus-5-5**: 3 agent · 47 calls · out 41,564 · in 94 · cache_read 3,472,559 · cache_create 304,282
- **claude-sonnet-5-5**: 7 agent · 19 calls · out 25,030 · in 38 · cache_read 504,332 · cache_create 338,650
- **claude-haiku-5-5**: 20 agent · 61 calls · out 29,209 · in 122 · cache_read 1,570,614 · cache_create 887,151

