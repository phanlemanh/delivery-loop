### S4 round 1 — wf_32549a60-275 (30 agent, 95,865 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:conventions | claude-opus-5-5 | 21 | 16,580 | 42 | 1,684,866 | 199 |
| review:bugs | claude-opus-5-5 | 17 | 14,903 | 34 | 1,341,392 | 230 |
| review:measurement | claude-opus-5-5 | 11 | 10,554 | 22 | 639,105 | 123 |
| synthesize:report | claude-sonnet-5-5 | 2 | 10,266 | 4 | 54,908 | 59 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 7,318 | 6 | 96,797 | 40 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 11 | 6,827 | 22 | 404,051 | 1281 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 7 | 4,659 | 14 | 216,261 | 950 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 10 | 4,295 | 20 | 352,653 | 1264 |
| triage | claude-sonnet-5-5 | 2 | 4,165 | 4 | 40,585 | 30 |
| judge:E9:spec-alignment | claude-sonnet-5-5 | 4 | 1,710 | 8 | 124,566 | 14 |
| judge:E9:domain-correctness | claude-sonnet-5-5 | 4 | 1,689 | 8 | 120,607 | 14 |
| judge:E9:operational-feasibility | claude-sonnet-5-5 | 5 | 1,349 | 10 | 171,225 | 15 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 1,027 | 4 | 34,836 | 258 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,001 | 4 | 38,208 | 111 |
| refute:duong-nen-doc-lai.test.mjs | claude-sonnet-5-5 | 3 | 918 | 6 | 76,471 | 13 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 729 | 4 | 38,264 | 210 |
| machine:bash _acceptance/duong-nen-mot-lan-cho-m | claude-haiku-5-5 | 2 | 726 | 4 | 38,241 | 10 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 703 | 4 | 38,264 | 116 |
| machine:bash _acceptance/duong-nen-mot-lan-cho-m | claude-haiku-5-5 | 2 | 648 | 4 | 38,241 | 9 |
| machine:bash _acceptance/duong-nen-mot-lan-cho-m | claude-haiku-5-5 | 2 | 604 | 4 | 38,241 | 14 |
| machine:bash _acceptance/duong-nen-mot-lan-cho-m | claude-haiku-5-5 | 2 | 582 | 4 | 38,241 | 12 |
| machine:bash _acceptance/duong-nen-mot-lan-cho-m | claude-haiku-5-5 | 2 | 574 | 4 | 38,241 | 26 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 571 | 4 | 38,224 | 7 |
| machine:bash _acceptance/duong-nen-mot-lan-cho-m | claude-haiku-5-5 | 2 | 564 | 4 | 38,241 | 10 |
| machine:bash _acceptance/duong-nen-mot-lan-cho-m | claude-haiku-5-5 | 2 | 546 | 4 | 38,241 | 15 |
| machine:bash _acceptance/duong-nen-mot-lan-cho-m | claude-haiku-5-5 | 2 | 545 | 4 | 38,241 | 13 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 508 | 4 | 38,234 | 6 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 481 | 4 | 38,264 | 119 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 474 | 4 | 38,208 | 12 |
| capture:provenance | claude-sonnet-5-5 | 2 | 349 | 4 | 33,589 | 7 |


wall: 4442s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 7,318 | 96,797 | 40 | 15:51:53 | 15:52:33 |
| machine | 19 | 26,064 | 1,581,395 | 4334 | 15:51:53 | 17:04:07 |
| judge | 3 | 4,748 | 416,398 | 25 | 15:51:53 | 15:52:18 |
| review | 3 | 42,037 | 3,665,363 | 231 | 15:52:04 | 15:55:55 |
| triage | 1 | 4,165 | 40,585 | 30 | 17:04:07 | 17:04:36 |
| refute | 1 | 918 | 76,471 | 13 | 17:04:37 | 17:04:50 |
| capture | 1 | 349 | 33,589 | 7 | 17:04:50 | 17:04:56 |
| synthesize | 1 | 10,266 | 54,908 | 59 | 17:04:56 | 17:05:55 |

- **claude-opus-5-5**: 3 agent · 49 calls · out 42,037 · in 98 · cache_read 3,665,363 · cache_create 299,227
- **claude-sonnet-5-5**: 8 agent · 25 calls · out 27,764 · in 50 · cache_read 718,748 · cache_create 405,363
- **claude-haiku-5-5**: 19 agent · 60 calls · out 26,064 · in 120 · cache_read 1,581,395 · cache_create 848,213

