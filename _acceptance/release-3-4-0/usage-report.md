### S4 round 1 — wf_4a4a41fd-aaf (26 agent, 116,511 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| judge:E8:domain-correctness | claude-sonnet-5-5 | 14 | 19,885 | 28 | 1,396,408 | 144 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 8 | 16,199 | 16 | 733,710 | 120 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 6 | 12,213 | 12 | 395,719 | 87 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 11,348 | 6 | 46,226 | 537 |
| synthesize:report | claude-sonnet-5-5 | 3 | 9,449 | 6 | 111,287 | 57 |
| review:measurement | claude-opus-5-5 | 9 | 6,376 | 18 | 444,693 | 76 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 12 | 6,134 | 24 | 446,909 | 1368 |
| review:bugs | claude-opus-5-5 | 12 | 5,164 | 24 | 661,331 | 69 |
| review:conventions | claude-opus-5-5 | 12 | 4,902 | 24 | 678,561 | 67 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 7 | 4,835 | 14 | 215,658 | 970 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 10 | 4,691 | 20 | 349,679 | 1171 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 4 | 3,626 | 8 | 129,083 | 130 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,333 | 6 | 83,530 | 29 |
| machine:bash _acceptance/release-3-4-0/chay.sh l | claude-haiku-5-5 | 2 | 902 | 4 | 38,414 | 7 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 891 | 4 | 38,407 | 254 |
| machine:bash _acceptance/release-3-4-0/chay.sh g | claude-haiku-5-5 | 2 | 850 | 4 | 38,415 | 8 |
| triage | claude-sonnet-5-5 | 2 | 742 | 4 | 35,954 | 8 |
| machine:bash _acceptance/release-3-4-0/chay.sh d | claude-haiku-5-5 | 2 | 716 | 4 | 38,414 | 6 |
| machine:bash _acceptance/release-3-4-0/chay.sh g | claude-haiku-5-5 | 2 | 698 | 4 | 38,414 | 6 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 641 | 4 | 34,957 | 226 |
| machine:bash _acceptance/release-3-4-0/chay.sh c | claude-haiku-5-5 | 2 | 586 | 4 | 38,413 | 6 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 546 | 4 | 38,398 | 11 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 517 | 4 | 38,414 | 6 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 472 | 4 | 38,454 | 127 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 468 | 4 | 38,398 | 115 |
| capture:provenance | claude-sonnet-5-5 | 2 | 327 | 4 | 33,660 | 6 |


wall: 4479s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| judge | 3 | 48,297 | 2,525,837 | 144 | 01:45:21 | 01:47:45 |
| baseline | 1 | 11,348 | 46,226 | 537 | 01:45:21 | 01:54:18 |
| review | 3 | 16,442 | 1,784,585 | 83 | 01:45:21 | 01:46:44 |
| machine | 16 | 29,906 | 1,643,957 | 4408 | 01:45:21 | 02:58:49 |
| triage | 1 | 742 | 35,954 | 8 | 02:58:49 | 02:58:57 |
| capture | 1 | 327 | 33,660 | 6 | 02:58:57 | 02:59:03 |
| synthesize | 1 | 9,449 | 111,287 | 57 | 02:59:03 | 02:59:59 |

- **claude-sonnet-5-5**: 7 agent · 38 calls · out 70,163 · in 76 · cache_read 2,752,964 · cache_create 723,523
- **claude-opus-5-5**: 3 agent · 33 calls · out 16,442 · in 66 · cache_read 1,784,585 · cache_create 212,969
- **claude-haiku-5-5**: 16 agent · 58 calls · out 29,906 · in 116 · cache_read 1,643,957 · cache_create 741,448

