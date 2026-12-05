### S4 round 1 — wf_c2a6935f-a76 (27 agent, 88,543 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| baseline:diffBase | claude-sonnet-5-5 | 3 | 11,885 | 6 | 46,903 | 541 |
| review:measurement | claude-opus-5-5 | 12 | 9,132 | 24 | 681,764 | 107 |
| synthesize:report | claude-sonnet-5-5 | 2 | 8,239 | 4 | 50,712 | 52 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 13 | 6,381 | 26 | 507,373 | 1427 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 7 | 5,932 | 14 | 413,144 | 52 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 11 | 5,892 | 22 | 411,805 | 1308 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 7 | 5,808 | 14 | 442,388 | 50 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 10 | 5,634 | 20 | 394,329 | 1171 |
| review:conventions | claude-opus-5-5 | 10 | 4,392 | 20 | 543,305 | 63 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 3 | 3,939 | 6 | 86,929 | 34 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,212 | 6 | 81,799 | 42 |
| review:bugs | claude-opus-5-5 | 5 | 3,144 | 10 | 208,064 | 43 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 4 | 3,034 | 8 | 131,485 | 161 |
| triage | claude-sonnet-5-5 | 2 | 1,886 | 4 | 37,463 | 16 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,743 | 4 | 38,629 | 17 |
| machine:bash _acceptance/release-3-6-0/chay.sh g | claude-haiku-5-5 | 2 | 900 | 4 | 38,646 | 10 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 869 | 4 | 7,220 | 324 |
| machine:bash _acceptance/release-3-6-0/chay.sh d | claude-haiku-5-5 | 2 | 852 | 4 | 38,645 | 7 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 847 | 4 | 38,685 | 225 |
| machine:bash _acceptance/release-3-6-0/chay.sh l | claude-haiku-5-5 | 2 | 762 | 4 | 38,645 | 8 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 760 | 4 | 7,220 | 354 |
| machine:bash _acceptance/release-3-6-0/chay.sh g | claude-haiku-5-5 | 2 | 700 | 4 | 38,645 | 7 |
| machine:bash _acceptance/release-3-6-0/chay.sh c | claude-haiku-5-5 | 2 | 698 | 4 | 38,644 | 7 |
| machine:bash _acceptance/release-3-6-0/chay.sh v | claude-haiku-5-5 | 2 | 637 | 4 | 38,643 | 9 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 464 | 4 | 38,629 | 301 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 449 | 4 | 38,645 | 8 |
| capture:provenance | claude-sonnet-5-5 | 2 | 352 | 4 | 33,782 | 6 |


wall: 1503s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 11,885 | 46,903 | 541 | 16:01:27 | 16:10:28 |
| machine | 17 | 33,834 | 1,927,687 | 1429 | 16:01:27 | 16:25:16 |
| judge | 3 | 15,679 | 942,461 | 58 | 16:02:04 | 16:03:02 |
| review | 3 | 16,668 | 1,433,133 | 131 | 16:02:38 | 16:04:50 |
| triage | 1 | 1,886 | 37,463 | 16 | 16:25:16 | 16:25:32 |
| capture | 1 | 352 | 33,782 | 6 | 16:25:32 | 16:25:38 |
| synthesize | 1 | 8,239 | 50,712 | 52 | 16:25:38 | 16:26:30 |

- **claude-sonnet-5-5**: 7 agent · 26 calls · out 38,041 · in 52 · cache_read 1,111,321 · cache_create 566,780
- **claude-opus-5-5**: 3 agent · 27 calls · out 16,668 · in 54 · cache_read 1,433,133 · cache_create 200,950
- **claude-haiku-5-5**: 17 agent · 65 calls · out 33,834 · in 130 · cache_read 1,927,687 · cache_create 861,829

