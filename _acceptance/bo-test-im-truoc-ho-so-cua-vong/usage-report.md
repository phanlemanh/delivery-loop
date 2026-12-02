### S4 round 1 — wf_7dc175aa-a06 (24 agent, 69,467 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 21 | 15,066 | 42 | 1,559,236 | 191 |
| review:conventions | claude-opus-5-5 | 20 | 11,566 | 40 | 1,164,156 | 155 |
| review:measurement | claude-opus-5-5 | 6 | 7,162 | 12 | 273,594 | 84 |
| synthesize:report | claude-sonnet-5-5 | 2 | 6,110 | 4 | 46,667 | 35 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 5,516 | 6 | 91,804 | 38 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 4,527 | 16 | 260,334 | 1116 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 12 | 3,513 | 24 | 441,111 | 1355 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 7 | 1,967 | 14 | 216,376 | 890 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,889 | 4 | 38,219 | 115 |
| triage | claude-sonnet-5-5 | 2 | 1,754 | 4 | 37,316 | 15 |
| refute:do.mjs | claude-sonnet-5-5 | 3 | 1,487 | 6 | 78,416 | 17 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 1,338 | 4 | 6,762 | 325 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 918 | 4 | 38,219 | 13 |
| machine:bash _acceptance/bo-test-im-truoc-ho-so- | claude-haiku-5-5 | 2 | 807 | 4 | 6,762 | 520 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 788 | 4 | 38,275 | 210 |
| machine:bash _acceptance/bo-test-im-truoc-ho-so- | claude-haiku-5-5 | 2 | 707 | 4 | 38,252 | 180 |
| machine:bash _acceptance/bo-test-im-truoc-ho-so- | claude-haiku-5-5 | 2 | 665 | 4 | 38,252 | 9 |
| machine:bash _acceptance/bo-test-im-truoc-ho-so- | claude-haiku-5-5 | 2 | 646 | 4 | 38,252 | 8 |
| machine:bash _acceptance/bo-test-im-truoc-ho-so- | claude-haiku-5-5 | 2 | 619 | 4 | 38,252 | 186 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 606 | 4 | 38,275 | 117 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 505 | 4 | 38,275 | 120 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 495 | 4 | 38,235 | 6 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 468 | 4 | 38,245 | 6 |
| capture:provenance | claude-sonnet-5-5 | 2 | 348 | 4 | 33,601 | 7 |


wall: 4347s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 5,516 | 91,804 | 38 | 14:35:14 | 14:35:51 |
| review | 3 | 33,794 | 2,996,986 | 192 | 14:35:14 | 14:38:26 |
| machine | 16 | 20,458 | 1,352,096 | 4272 | 14:35:14 | 15:46:26 |
| triage | 1 | 1,754 | 37,316 | 16 | 15:46:26 | 15:46:41 |
| refute | 1 | 1,487 | 78,416 | 17 | 15:46:41 | 15:46:59 |
| capture | 1 | 348 | 33,601 | 7 | 15:46:59 | 15:47:06 |
| synthesize | 1 | 6,110 | 46,667 | 35 | 15:47:06 | 15:47:41 |

- **claude-opus-5-5**: 3 agent · 47 calls · out 33,794 · in 94 · cache_read 2,996,986 · cache_create 262,217
- **claude-sonnet-5-5**: 5 agent · 12 calls · out 15,215 · in 24 · cache_read 287,804 · cache_create 245,960
- **claude-haiku-5-5**: 16 agent · 53 calls · out 20,458 · in 106 · cache_read 1,352,096 · cache_create 791,922

