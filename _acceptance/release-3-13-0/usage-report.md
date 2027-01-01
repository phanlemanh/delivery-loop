### S4 round 1 — wf_b619f13f-a14 (21 agent, 77,058 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| synthesize:report | claude-sonnet-5-6 | 6 | 13,227 | 12 | 266,983 | 78 |
| review:measurement | claude-opus-5-6 | 7 | 10,187 | 14 | 409,283 | 108 |
| baseline:diffBase | claude-sonnet-5-6 | 3 | 9,013 | 6 | 32,692 | 436 |
| review:conventions | claude-opus-5-6 | 6 | 7,301 | 12 | 329,632 | 141 |
| machine:bash -c 'set -o pipefail; node --test -- | claude-haiku-5-5 | 7 | 6,324 | 14 | 198,364 | 470 |
| judge:E9:domain-correctness | claude-sonnet-5-6 | 2 | 5,243 | 4 | 23,879 | 39 |
| review:bugs | claude-opus-5-6 | 7 | 5,015 | 14 | 406,933 | 65 |
| judge:E9:operational-feasibility | claude-sonnet-5-6 | 2 | 4,547 | 4 | 27,725 | 34 |
| judge:E9:spec-alignment | claude-sonnet-5-6 | 2 | 4,286 | 4 | 27,723 | 30 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,345 | 6 | 60,483 | 26 |
| triage | claude-sonnet-5-6 | 2 | 1,955 | 4 | 25,691 | 13 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,505 | 4 | 27,106 | 13 |
| machine:bash _acceptance/release-3-13-0/chay.sh | claude-haiku-5-5 | 2 | 752 | 4 | 27,122 | 8 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 724 | 4 | 27,162 | 199 |
| machine:bash _acceptance/release-3-13-0/chay.sh | claude-haiku-5-5 | 2 | 605 | 4 | 27,121 | 9 |
| machine:bash _acceptance/release-3-13-0/chay.sh | claude-haiku-5-5 | 2 | 595 | 4 | 27,122 | 7 |
| machine:bash _acceptance/release-3-13-0/chay.sh | claude-haiku-5-5 | 2 | 585 | 4 | 27,121 | 7 |
| machine:bash _acceptance/release-3-13-0/chay.sh | claude-haiku-5-5 | 2 | 565 | 4 | 27,121 | 8 |
| machine:bash _acceptance/release-3-13-0/chay.sh | claude-haiku-5-5 | 2 | 468 | 4 | 23,585 | 7 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 454 | 4 | 27,122 | 7 |
| capture:provenance | claude-sonnet-5-6 | 2 | 362 | 4 | 22,319 | 4 |


wall: 808s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 9,013 | 32,692 | 436 | 13:23:54 | 13:31:11 |
| machine | 11 | 15,922 | 499,429 | 711 | 13:23:54 | 13:35:45 |
| judge | 3 | 14,076 | 79,327 | 39 | 13:23:54 | 13:24:33 |
| review | 3 | 22,503 | 1,145,848 | 141 | 13:24:02 | 13:26:23 |
| triage | 1 | 1,955 | 25,691 | 13 | 13:35:47 | 13:36:00 |
| capture | 1 | 362 | 22,319 | 4 | 13:36:00 | 13:36:04 |
| synthesize | 1 | 13,227 | 266,983 | 78 | 13:36:04 | 13:37:22 |

- **claude-sonnet-5-6**: 7 agent · 19 calls · out 38,633 · in 38 · cache_read 427,012 · cache_create 572,089
- **claude-opus-5-6**: 3 agent · 20 calls · out 22,503 · in 40 · cache_read 1,145,848 · cache_create 317,321
- **claude-haiku-5-5**: 11 agent · 28 calls · out 15,922 · in 56 · cache_read 499,429 · cache_create 301,166

### S4 round 2 — wf_1e5b9f6b-21a (21 agent, 69,407 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| synthesize:report | claude-sonnet-5-6 | 4 | 9,184 | 8 | 157,807 | 51 |
| baseline:diffBase | claude-sonnet-5-6 | 3 | 9,013 | 6 | 32,692 | 419 |
| judge:E9:spec-alignment | claude-sonnet-5-6 | 2 | 7,907 | 4 | 27,723 | 49 |
| judge:E9:operational-feasibility | claude-sonnet-5-6 | 2 | 6,965 | 4 | 27,725 | 44 |
| machine:bash -c 'set -o pipefail; node --test -- | claude-haiku-5-5 | 7 | 6,687 | 14 | 198,591 | 472 |
| review:conventions | claude-opus-5-6 | 7 | 6,353 | 14 | 433,930 | 74 |
| review:measurement | claude-opus-5-6 | 5 | 6,152 | 10 | 231,875 | 72 |
| review:bugs | claude-opus-5-6 | 8 | 6,142 | 16 | 464,578 | 81 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 2,604 | 6 | 60,451 | 24 |
| judge:E9:domain-correctness | claude-sonnet-5-6 | 2 | 1,352 | 4 | 23,879 | 12 |
| triage | claude-sonnet-5-6 | 2 | 1,155 | 4 | 25,466 | 8 |
| machine:bash _acceptance/release-3-13-0/chay.sh | claude-haiku-5-5 | 2 | 703 | 4 | 27,121 | 10 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 697 | 4 | 27,162 | 241 |
| machine:bash _acceptance/release-3-13-0/chay.sh | claude-haiku-5-5 | 2 | 683 | 4 | 27,121 | 6 |
| machine:bash _acceptance/release-3-13-0/chay.sh | claude-haiku-5-5 | 2 | 660 | 4 | 27,122 | 7 |
| machine:bash _acceptance/release-3-13-0/chay.sh | claude-haiku-5-5 | 2 | 599 | 4 | 27,122 | 6 |
| machine:bash _acceptance/release-3-13-0/chay.sh | claude-haiku-5-5 | 2 | 561 | 4 | 27,121 | 7 |
| machine:bash _acceptance/release-3-13-0/chay.sh | claude-haiku-5-5 | 2 | 550 | 4 | 23,585 | 7 |
| capture:provenance | claude-sonnet-5-6 | 2 | 496 | 4 | 22,319 | 5 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 483 | 4 | 27,122 | 6 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 461 | 4 | 27,106 | 10 |


wall: 815s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 9,013 | 32,692 | 419 | 13:43:33 | 13:50:32 |
| judge | 3 | 16,224 | 79,327 | 51 | 13:43:33 | 13:44:24 |
| machine | 11 | 14,688 | 499,624 | 751 | 13:43:33 | 13:56:04 |
| review | 3 | 18,647 | 1,130,383 | 82 | 13:43:40 | 13:45:03 |
| triage | 1 | 1,155 | 25,466 | 8 | 13:56:04 | 13:56:12 |
| capture | 1 | 496 | 22,319 | 5 | 13:56:12 | 13:56:17 |
| synthesize | 1 | 9,184 | 157,807 | 51 | 13:56:17 | 13:57:07 |

- **claude-sonnet-5-6**: 7 agent · 17 calls · out 36,072 · in 34 · cache_read 317,611 · cache_create 580,841
- **claude-haiku-5-5**: 11 agent · 28 calls · out 14,688 · in 56 · cache_read 499,624 · cache_create 301,294
- **claude-opus-5-6**: 3 agent · 20 calls · out 18,647 · in 40 · cache_read 1,130,383 · cache_create 300,756

