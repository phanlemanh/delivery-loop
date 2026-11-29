### S4 round 1 — wf_87768ec7-6da — wf_87768ec7-6da (26 agent, 92,928 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 6 | 14,507 | 12 | 443,118 | 105 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 8 | 13,141 | 16 | 743,511 | 95 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 11,348 | 6 | 46,105 | 537 |
| synthesize:report | claude-sonnet-5-5 | 2 | 8,351 | 4 | 47,710 | 48 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 6 | 7,328 | 12 | 441,564 | 54 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 11 | 5,191 | 22 | 396,879 | 1212 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 5,019 | 16 | 263,416 | 984 |
| review:measurement | claude-opus-5-5 | 6 | 4,259 | 12 | 241,456 | 57 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,491 | 6 | 83,244 | 29 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 7 | 2,763 | 14 | 217,079 | 1043 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 3 | 2,592 | 6 | 83,828 | 114 |
| review:bugs | claude-opus-5-5 | 8 | 2,334 | 16 | 368,362 | 42 |
| review:conventions | claude-opus-5-5 | 7 | 2,151 | 14 | 322,922 | 40 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,808 | 4 | 38,186 | 113 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 1,601 | 4 | 38,195 | 244 |
| triage | claude-sonnet-5-5 | 2 | 970 | 4 | 35,848 | 9 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 770 | 4 | 38,242 | 116 |
| machine:bash _acceptance/release-3-3-0/chay.sh l | claude-haiku-5-5 | 2 | 754 | 4 | 38,202 | 8 |
| machine:bash _acceptance/release-3-3-0/chay.sh g | claude-haiku-5-5 | 2 | 700 | 4 | 38,203 | 7 |
| machine:bash _acceptance/release-3-3-0/chay.sh c | claude-haiku-5-5 | 2 | 675 | 4 | 38,201 | 7 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 616 | 4 | 34,745 | 178 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 560 | 4 | 38,186 | 11 |
| machine:bash _acceptance/release-3-3-0/chay.sh g | claude-haiku-5-5 | 2 | 556 | 4 | 38,202 | 6 |
| machine:bash _acceptance/release-3-3-0/chay.sh d | claude-haiku-5-5 | 2 | 553 | 4 | 38,202 | 6 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 529 | 4 | 38,202 | 6 |
| capture:provenance | claude-sonnet-5-5 | 2 | 361 | 4 | 33,456 | 5 |


wall: 4112s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| judge | 3 | 34,976 | 1,628,193 | 106 | 12:37:01 | 12:38:47 |
| baseline | 1 | 11,348 | 46,105 | 537 | 12:37:01 | 12:45:58 |
| machine | 16 | 28,178 | 1,461,212 | 4050 | 12:37:01 | 13:44:30 |
| review | 3 | 8,744 | 932,740 | 64 | 12:37:01 | 12:38:05 |
| triage | 1 | 970 | 35,848 | 9 | 13:44:30 | 13:44:40 |
| capture | 1 | 361 | 33,456 | 5 | 13:44:40 | 13:44:45 |
| synthesize | 1 | 8,351 | 47,710 | 48 | 13:44:45 | 13:45:33 |

- **claude-sonnet-5-5**: 7 agent · 29 calls · out 56,006 · in 58 · cache_read 1,791,312 · cache_create 709,624
- **claude-haiku-5-5**: 16 agent · 54 calls · out 28,178 · in 108 · cache_read 1,461,212 · cache_create 736,859
- **claude-opus-5-5**: 3 agent · 21 calls · out 8,744 · in 42 · cache_read 932,740 · cache_create 177,964

