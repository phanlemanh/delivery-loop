### S4 release-3-5-0 lượt 1 — wf_7967a986-00c (26 agent, 152,657 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 32 | 28,492 | 64 | 3,868,086 | 327 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 6 | 16,949 | 12 | 466,898 | 118 |
| review:conventions | claude-opus-5-5 | 30 | 16,825 | 62 | 4,072,828 | 209 |
| review:measurement | claude-opus-5-5 | 21 | 12,693 | 44 | 2,495,925 | 152 |
| synthesize:report | claude-sonnet-5-5 | 2 | 11,037 | 4 | 54,857 | 60 |
| baseline:diffBase | claude-sonnet-5-5 | 2 | 10,914 | 4 | 46,271 | 52 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 4 | 10,243 | 8 | 197,523 | 70 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 6 | 9,797 | 12 | 443,328 | 74 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 8 | 6,179 | 16 | 321,606 | 47 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 5,405 | 16 | 266,097 | 1048 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 6 | 4,555 | 12 | 178,585 | 889 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 9 | 4,251 | 18 | 365,407 | 143 |
| triage | claude-sonnet-5-5 | 2 | 2,827 | 4 | 39,522 | 21 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 5 | 2,595 | 10 | 88,773 | 1202 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,704 | 4 | 38,598 | 14 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 1,131 | 4 | 35,044 | 207 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 971 | 4 | 38,598 | 176 |
| machine:bash _acceptance/release-3-5-0/chay.sh g | claude-haiku-5-5 | 2 | 825 | 4 | 38,615 | 10 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 775 | 4 | 38,607 | 229 |
| machine:bash _acceptance/release-3-5-0/chay.sh c | claude-haiku-5-5 | 2 | 755 | 4 | 38,613 | 7 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 718 | 4 | 38,654 | 110 |
| machine:bash _acceptance/release-3-5-0/chay.sh d | claude-haiku-5-5 | 2 | 688 | 4 | 38,614 | 8 |
| capture:provenance | claude-sonnet-5-5 | 3 | 611 | 6 | 74,497 | 12 |
| machine:bash _acceptance/release-3-5-0/chay.sh l | claude-haiku-5-5 | 2 | 608 | 4 | 38,614 | 7 |
| machine:bash _acceptance/release-3-5-0/chay.sh g | claude-haiku-5-5 | 2 | 588 | 4 | 38,614 | 6 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 521 | 4 | 38,614 | 6 |


wall: 4166s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 10,914 | 46,271 | 52 | 20:19:19 | 20:20:11 |
| review | 3 | 58,010 | 10,436,839 | 328 | 20:19:19 | 20:24:47 |
| judge | 3 | 36,989 | 1,107,749 | 120 | 20:19:19 | 20:21:18 |
| machine | 16 | 32,269 | 1,641,653 | 4073 | 20:19:19 | 21:27:12 |
| triage | 1 | 2,827 | 39,522 | 21 | 21:27:12 | 21:27:33 |
| capture | 1 | 611 | 74,497 | 12 | 21:27:33 | 21:27:44 |
| synthesize | 1 | 11,037 | 54,857 | 60 | 21:27:44 | 21:28:44 |

- **claude-opus-5-5**: 3 agent · 83 calls · out 58,010 · in 170 · cache_read 10,436,839 · cache_create 534,536
- **claude-sonnet-5-5**: 7 agent · 25 calls · out 62,378 · in 50 · cache_read 1,322,896 · cache_create 647,307
- **claude-haiku-5-5**: 16 agent · 58 calls · out 32,269 · in 116 · cache_read 1,641,653 · cache_create 801,967

