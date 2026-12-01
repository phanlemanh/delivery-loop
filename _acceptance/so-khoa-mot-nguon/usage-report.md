### S4 round 1 — wf_8af84a6b-fb0 (28 agent, 102,161 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 41 | 22,155 | 82 | 4,842,939 | 392 |
| review:measurement | claude-opus-5-5 | 14 | 16,333 | 28 | 1,126,172 | 196 |
| review:conventions | claude-opus-5-5 | 19 | 11,062 | 38 | 1,833,012 | 153 |
| synthesize:report | claude-sonnet-5-5 | 2 | 8,591 | 4 | 56,818 | 51 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 8,258 | 6 | 98,978 | 47 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 10 | 5,974 | 20 | 349,077 | 1284 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 9 | 5,091 | 18 | 303,401 | 1134 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 11 | 5,040 | 22 | 389,885 | 1321 |
| triage | claude-sonnet-5-5 | 2 | 4,128 | 4 | 40,799 | 29 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 7 | 2,937 | 16 | 247,656 | 25 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 940 | 4 | 38,113 | 17 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 929 | 4 | 38,113 | 24 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 914 | 4 | 38,113 | 12 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 879 | 4 | 38,113 | 14 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 863 | 4 | 38,144 | 213 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 797 | 4 | 38,113 | 12 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 776 | 4 | 38,113 | 13 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 765 | 4 | 3,381 | 327 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 744 | 4 | 38,113 | 21 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 714 | 4 | 38,113 | 12 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 653 | 4 | 38,114 | 6 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 628 | 4 | 38,104 | 7 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 618 | 4 | 38,144 | 187 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 579 | 4 | 38,144 | 118 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 517 | 4 | 38,113 | 30 |
| capture:provenance | claude-sonnet-5-5 | 2 | 429 | 4 | 33,469 | 8 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 424 | 4 | 38,088 | 118 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 423 | 4 | 38,088 | 14 |


wall: 4818s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 8,258 | 98,978 | 47 | 07:17:01 | 07:17:47 |
| machine | 21 | 31,205 | 1,903,243 | 4730 | 07:17:01 | 08:35:50 |
| review | 3 | 49,550 | 7,802,123 | 393 | 07:17:15 | 07:23:48 |
| triage | 1 | 4,128 | 40,799 | 29 | 08:35:50 | 08:36:19 |
| capture | 1 | 429 | 33,469 | 8 | 08:36:19 | 08:36:28 |
| synthesize | 1 | 8,591 | 56,818 | 51 | 08:36:28 | 08:37:19 |

- **claude-opus-5-5**: 3 agent · 74 calls · out 49,550 · in 148 · cache_read 7,802,123 · cache_create 430,124
- **claude-sonnet-5-5**: 4 agent · 9 calls · out 21,406 · in 18 · cache_read 230,064 · cache_create 220,524
- **claude-haiku-5-5**: 21 agent · 71 calls · out 31,205 · in 144 · cache_read 1,903,243 · cache_create 950,726

### S4 round 1 (thử lại) — wf_d7fd6907-bc7 (29 agent, 126,282 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 57 | 38,040 | 114 | 8,089,277 | 509 |
| review:measurement | claude-opus-5-5 | 16 | 22,614 | 32 | 1,675,726 | 271 |
| review:conventions | claude-opus-5-5 | 30 | 18,152 | 60 | 3,388,736 | 239 |
| synthesize:report | claude-sonnet-5-5 | 2 | 9,477 | 4 | 58,269 | 48 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 11 | 7,657 | 22 | 395,753 | 1351 |
| triage | claude-sonnet-5-5 | 2 | 6,186 | 4 | 42,676 | 43 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 10 | 4,792 | 20 | 350,090 | 1271 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 4,246 | 16 | 257,212 | 1119 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 1,067 | 4 | 38,150 | 13 |
| refute:so-khoa-auto-merge.test.mjs | claude-sonnet-5-5 | 3 | 1,055 | 6 | 76,727 | 11 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 1,012 | 4 | 38,150 | 9 |
| refute:so-khoa.test.mjs | claude-sonnet-5-5 | 3 | 919 | 6 | 78,272 | 12 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 899 | 4 | 38,150 | 7 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 875 | 4 | 34,753 | 244 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 850 | 4 | 38,150 | 8 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 821 | 4 | 38,150 | 8 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 773 | 4 | 38,150 | 7 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 763 | 4 | 38,125 | 18 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 659 | 4 | 38,181 | 126 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 638 | 4 | 38,150 | 7 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 635 | 4 | 38,181 | 241 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 626 | 4 | 38,150 | 26 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 605 | 4 | 38,141 | 6 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 600 | 4 | 38,181 | 259 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 540 | 4 | 38,150 | 10 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 500 | 4 | 38,150 | 7 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 470 | 4 | 38,125 | 113 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 467 | 4 | 38,151 | 5 |
| capture:provenance | claude-sonnet-5-5 | 2 | 344 | 4 | 33,506 | 7 |


wall: 4865s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 78,806 | 13,153,739 | 517 | 09:14:55 | 09:23:32 |
| machine | 21 | 29,495 | 1,686,393 | 4753 | 09:14:55 | 10:34:08 |
| triage | 1 | 6,186 | 42,676 | 43 | 10:34:09 | 10:34:52 |
| refute | 2 | 1,974 | 154,999 | 14 | 10:34:52 | 10:35:05 |
| capture | 1 | 344 | 33,506 | 7 | 10:35:05 | 10:35:12 |
| synthesize | 1 | 9,477 | 58,269 | 48 | 10:35:12 | 10:36:00 |

- **claude-opus-5-5**: 3 agent · 103 calls · out 78,806 · in 206 · cache_read 13,153,739 · cache_create 500,459
- **claude-sonnet-5-5**: 5 agent · 12 calls · out 17,981 · in 24 · cache_read 289,450 · cache_create 249,444
- **claude-haiku-5-5**: 21 agent · 65 calls · out 29,495 · in 130 · cache_read 1,686,393 · cache_create 917,324

### S4 round 2 — wf_53fd94c7-590 (27 agent, 59,820 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:conventions | claude-opus-5-5 | 7 | 8,253 | 14 | 327,854 | 110 |
| review:bugs | claude-opus-5-5 | 8 | 7,071 | 16 | 379,606 | 164 |
| review:measurement | claude-opus-5-5 | 8 | 5,907 | 16 | 406,465 | 68 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 5,759 | 16 | 261,409 | 1011 |
| synthesize:report | claude-sonnet-5-5 | 2 | 5,233 | 4 | 50,621 | 30 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 10 | 4,736 | 20 | 346,275 | 1322 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 12 | 4,646 | 24 | 435,025 | 1392 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 4 | 1,675 | 8 | 120,431 | 14 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,652 | 4 | 38,162 | 14 |
| triage | claude-sonnet-5-5 | 2 | 1,516 | 4 | 36,559 | 18 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 1,115 | 4 | 38,187 | 22 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 1,061 | 4 | 38,187 | 20 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 1,027 | 4 | 38,187 | 10 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,015 | 4 | 38,162 | 119 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 963 | 4 | 38,187 | 12 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 860 | 4 | 38,187 | 8 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 809 | 4 | 38,187 | 8 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 796 | 4 | 38,187 | 8 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 785 | 4 | 34,790 | 265 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 751 | 4 | 38,187 | 8 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 733 | 4 | 38,218 | 247 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 634 | 4 | 38,188 | 6 |
| machine:bash _acceptance/so-khoa-mot-nguon/rang/ | claude-haiku-5-5 | 2 | 633 | 4 | 38,187 | 29 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 633 | 4 | 38,218 | 127 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 601 | 4 | 38,218 | 193 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 525 | 4 | 38,178 | 6 |
| capture:provenance | claude-sonnet-5-5 | 2 | 431 | 4 | 33,543 | 10 |


wall: 4761s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 21,231 | 1,113,925 | 173 | 10:49:58 | 10:52:51 |
| machine | 21 | 31,409 | 1,808,957 | 4702 | 10:49:58 | 12:08:20 |
| triage | 1 | 1,516 | 36,559 | 18 | 12:08:20 | 12:08:38 |
| capture | 1 | 431 | 33,543 | 10 | 12:08:38 | 12:08:48 |
| synthesize | 1 | 5,233 | 50,621 | 30 | 12:08:48 | 12:09:19 |

- **claude-opus-5-5**: 3 agent · 23 calls · out 21,231 · in 46 · cache_read 1,113,925 · cache_create 199,174
- **claude-haiku-5-5**: 21 agent · 68 calls · out 31,409 · in 136 · cache_read 1,808,957 · cache_create 916,063
- **claude-sonnet-5-5**: 3 agent · 6 calls · out 7,180 · in 12 · cache_read 120,723 · cache_create 153,554

