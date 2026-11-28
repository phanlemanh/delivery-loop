### S4 round 1 — wf_e851e4ff-640 (29 agent, 113,681 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:conventions | claude-opus-5-5 | 41 | 26,928 | 82 | 4,017,985 | 405 |
| review:bugs | claude-opus-5-5 | 35 | 22,009 | 72 | 3,012,788 | 324 |
| review:measurement | claude-opus-5-5 | 10 | 12,802 | 20 | 681,138 | 164 |
| synthesize:report | claude-sonnet-5-5 | 2 | 9,297 | 4 | 56,004 | 52 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 7,802 | 6 | 97,947 | 42 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 7 | 4,914 | 14 | 214,996 | 953 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 4,827 | 16 | 263,133 | 978 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 10 | 4,751 | 20 | 367,091 | 1110 |
| triage | claude-sonnet-5-5 | 2 | 4,738 | 4 | 41,198 | 33 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,596 | 4 | 38,370 | 13 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 1,549 | 4 | 34,882 | 251 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,221 | 4 | 38,370 | 110 |
| refute:gate-card.js | claude-sonnet-5-5 | 3 | 885 | 6 | 83,889 | 11 |
| refute:gate-card.js | claude-sonnet-5-5 | 3 | 816 | 6 | 75,583 | 12 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 810 | 4 | 38,393 | 12 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 730 | 4 | 38,426 | 173 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 726 | 4 | 38,386 | 6 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 698 | 4 | 38,393 | 11 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 666 | 4 | 38,426 | 117 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 662 | 4 | 38,393 | 15 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 657 | 4 | 38,393 | 10 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 652 | 4 | 38,393 | 8 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 647 | 4 | 6,994 | 347 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 623 | 4 | 38,396 | 6 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 616 | 4 | 38,393 | 9 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 592 | 4 | 38,393 | 7 |
| machine:bash _acceptance/va-loi-dot-nen/rang/cha | claude-haiku-5-5 | 2 | 582 | 4 | 38,393 | 12 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 512 | 4 | 38,426 | 110 |
| capture:provenance | claude-sonnet-5-5 | 2 | 373 | 4 | 33,649 | 6 |


wall: 3932s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 61,739 | 7,711,911 | 405 | 16:07:31 | 16:14:16 |
| baseline | 1 | 7,802 | 97,947 | 42 | 16:07:31 | 16:08:13 |
| machine | 20 | 28,031 | 1,463,040 | 3828 | 16:07:31 | 17:11:19 |
| triage | 1 | 4,738 | 41,198 | 33 | 17:11:19 | 17:11:52 |
| refute | 2 | 1,701 | 159,472 | 13 | 17:11:52 | 17:12:04 |
| capture | 1 | 373 | 33,649 | 7 | 17:12:04 | 17:12:11 |
| synthesize | 1 | 9,297 | 56,004 | 52 | 17:12:11 | 17:13:03 |

- **claude-opus-5-5**: 3 agent · 86 calls · out 61,739 · in 174 · cache_read 7,711,911 · cache_create 364,706
- **claude-sonnet-5-5**: 6 agent · 15 calls · out 23,911 · in 30 · cache_read 388,270 · cache_create 304,528
- **claude-haiku-5-5**: 20 agent · 59 calls · out 28,031 · in 118 · cache_read 1,463,040 · cache_create 913,322

