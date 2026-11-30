### S4 round 1 — wf_a8484990-ba6 (30 agent, 106,276 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:measurement | claude-opus-5-5 | 20 | 15,978 | 40 | 1,750,543 | 279 |
| review:bugs | claude-opus-5-5 | 21 | 14,754 | 42 | 1,639,166 | 261 |
| review:conventions | claude-opus-5-5 | 25 | 14,289 | 50 | 2,024,992 | 281 |
| synthesize:report | claude-sonnet-5-5 | 2 | 11,506 | 4 | 56,971 | 67 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 8,689 | 6 | 100,060 | 63 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 14 | 6,999 | 28 | 542,622 | 1428 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 13 | 6,235 | 26 | 490,277 | 1377 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 14 | 5,575 | 28 | 547,107 | 1200 |
| triage | claude-sonnet-5-5 | 2 | 5,253 | 4 | 41,835 | 37 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 5 | 1,940 | 10 | 132,247 | 827 |
| refute:va-dieu-phoi-sau-dot-nen.test.mjs | claude-sonnet-5-5 | 5 | 1,500 | 10 | 167,054 | 24 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 4 | 1,440 | 8 | 89,658 | 616 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,138 | 4 | 38,278 | 169 |
| refute:ghi.mjs | claude-sonnet-5-5 | 3 | 1,015 | 6 | 77,069 | 13 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 838 | 4 | 38,334 | 206 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 778 | 4 | 38,334 | 291 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 751 | 4 | 38,311 | 22 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 727 | 4 | 38,278 | 23 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 686 | 4 | 38,311 | 14 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 683 | 4 | 38,311 | 22 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 674 | 4 | 38,311 | 19 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 632 | 4 | 38,294 | 7 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 612 | 4 | 38,311 | 15 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 609 | 4 | 38,311 | 26 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 562 | 4 | 38,304 | 6 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 528 | 4 | 38,311 | 12 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 524 | 4 | 38,334 | 271 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 508 | 4 | 38,311 | 20 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 499 | 4 | 38,311 | 14 |
| capture:provenance | claude-sonnet-5-5 | 2 | 354 | 4 | 33,661 | 7 |


wall: 5731s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 8,689 | 100,060 | 63 | 09:34:23 | 09:35:26 |
| machine | 21 | 32,938 | 2,414,866 | 5594 | 09:34:23 | 11:07:37 |
| review | 3 | 45,021 | 5,414,701 | 282 | 09:34:37 | 09:39:19 |
| triage | 1 | 5,253 | 41,835 | 37 | 11:07:37 | 11:08:14 |
| refute | 2 | 2,515 | 244,123 | 25 | 11:08:14 | 11:08:40 |
| capture | 1 | 354 | 33,661 | 7 | 11:08:40 | 11:08:47 |
| synthesize | 1 | 11,506 | 56,971 | 67 | 11:08:47 | 11:09:54 |

- **claude-opus-5-5**: 3 agent · 66 calls · out 45,021 · in 132 · cache_read 5,414,701 · cache_create 332,512
- **claude-sonnet-5-5**: 6 agent · 17 calls · out 28,317 · in 34 · cache_read 476,650 · cache_create 306,315
- **claude-haiku-5-5**: 21 agent · 82 calls · out 32,938 · in 164 · cache_read 2,414,866 · cache_create 982,025

### S4 round 3 — wf_e19c8144-96d (18 agent, 83,002 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:measurement | claude-opus-5-5 | 16 | 17,525 | 32 | 1,337,070 | 231 |
| review:bugs | claude-opus-5-5 | 27 | 16,900 | 54 | 2,526,069 | 255 |
| review:conventions | claude-opus-5-5 | 18 | 13,056 | 36 | 1,564,288 | 185 |
| synthesize:report | claude-sonnet-5-5 | 2 | 8,846 | 4 | 56,918 | 49 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 13 | 7,344 | 26 | 491,142 | 1382 |
| triage | claude-sonnet-5-5 | 2 | 4,527 | 4 | 41,213 | 31 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 4 | 3,819 | 8 | 86,599 | 902 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 6 | 2,632 | 12 | 178,246 | 624 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,733 | 4 | 38,223 | 15 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 1,239 | 4 | 0 | 403 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,114 | 4 | 38,223 | 111 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 800 | 4 | 6,762 | 447 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 686 | 4 | 38,239 | 7 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 668 | 4 | 38,249 | 6 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 622 | 4 | 38,279 | 118 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 613 | 4 | 38,279 | 183 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 525 | 4 | 38,279 | 124 |
| capture:provenance | claude-sonnet-5-5 | 2 | 353 | 4 | 33,606 | 6 |


wall: 3961s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 12 | 21,795 | 1,030,520 | 3875 | 14:12:35 | 15:17:10 |
| review | 3 | 47,481 | 5,427,427 | 256 | 14:12:35 | 14:16:51 |
| triage | 1 | 4,527 | 41,213 | 31 | 15:17:10 | 15:17:41 |
| capture | 1 | 353 | 33,606 | 6 | 15:17:41 | 15:17:47 |
| synthesize | 1 | 8,846 | 56,918 | 49 | 15:17:47 | 15:18:36 |

- **claude-opus-5-5**: 3 agent · 61 calls · out 47,481 · in 122 · cache_read 5,427,427 · cache_create 372,538
- **claude-sonnet-5-5**: 3 agent · 6 calls · out 13,726 · in 12 · cache_read 131,737 · cache_create 161,974
- **claude-haiku-5-5**: 12 agent · 41 calls · out 21,795 · in 82 · cache_read 1,030,520 · cache_create 646,300

### S4 round 4 — wf_6c20767a-aaf (18 agent, 85,176 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:conventions | claude-opus-5-5 | 23 | 16,973 | 46 | 2,209,009 | 246 |
| review:measurement | claude-opus-5-5 | 17 | 16,632 | 34 | 1,372,661 | 222 |
| review:bugs | claude-opus-5-5 | 24 | 16,303 | 48 | 1,984,012 | 248 |
| synthesize:report | claude-sonnet-5-5 | 2 | 9,382 | 4 | 58,734 | 53 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 5,389 | 16 | 268,340 | 1007 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 10 | 5,292 | 20 | 356,045 | 1183 |
| triage | claude-sonnet-5-5 | 2 | 4,843 | 4 | 42,304 | 34 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 7 | 2,338 | 14 | 215,505 | 985 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,507 | 4 | 38,296 | 13 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 1,335 | 4 | 0 | 416 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 990 | 4 | 38,296 | 109 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 948 | 4 | 38,352 | 166 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 671 | 4 | 38,352 | 112 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 631 | 4 | 38,322 | 6 |
| machine:bash _acceptance/va-dieu-phoi-sau-dot-ne | claude-haiku-5-5 | 2 | 545 | 4 | 6,762 | 445 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 525 | 4 | 38,312 | 5 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 518 | 4 | 38,352 | 113 |
| capture:provenance | claude-sonnet-5-5 | 2 | 354 | 4 | 33,679 | 6 |


wall: 4211s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 49,908 | 5,565,682 | 249 | 16:46:29 | 16:50:38 |
| machine | 12 | 20,689 | 1,114,934 | 4118 | 16:46:29 | 17:55:07 |
| triage | 1 | 4,843 | 42,304 | 34 | 17:55:07 | 17:55:41 |
| capture | 1 | 354 | 33,679 | 6 | 17:55:41 | 17:55:47 |
| synthesize | 1 | 9,382 | 58,734 | 53 | 17:55:47 | 17:56:40 |

- **claude-opus-5-5**: 3 agent · 64 calls · out 49,908 · in 128 · cache_read 5,565,682 · cache_create 368,299
- **claude-sonnet-5-5**: 3 agent · 6 calls · out 14,579 · in 12 · cache_read 134,717 · cache_create 164,955
- **claude-haiku-5-5**: 12 agent · 43 calls · out 20,689 · in 86 · cache_read 1,114,934 · cache_create 650,186

### S4 round 5 — wf_c245e467-81b (17 agent, 82,354 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 27 | 17,777 | 54 | 2,391,350 | 224 |
| review:measurement | claude-opus-5-5 | 13 | 15,739 | 26 | 864,579 | 177 |
| review:conventions | claude-opus-5-5 | 19 | 12,660 | 38 | 1,490,584 | 155 |
| synthesize:report | claude-sonnet-5-5 | 2 | 8,159 | 4 | 58,948 | 45 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 12 | 6,089 | 24 | 446,621 | 1354 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 5,459 | 16 | 265,979 | 1133 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 8 | 5,085 | 16 | 261,116 | 1033 |
| triage | claude-sonnet-5-5 | 2 | 4,753 | 4 | 41,989 | 33 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 2 | 1,330 | 4 | 35,207 | 257 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 2 | 1,029 | 4 | 38,579 | 114 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 915 | 4 | 38,579 | 12 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 717 | 4 | 38,635 | 189 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 631 | 4 | 38,595 | 6 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 622 | 4 | 38,605 | 6 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 522 | 4 | 38,635 | 129 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 518 | 4 | 38,635 | 123 |
| capture:provenance | claude-sonnet-5-5 | 2 | 349 | 4 | 33,962 | 6 |


wall: 4441s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 46,176 | 4,746,513 | 226 | 22:05:07 | 22:08:52 |
| machine | 11 | 22,917 | 1,279,186 | 4357 | 22:05:07 | 23:17:43 |
| triage | 1 | 4,753 | 41,989 | 33 | 23:17:44 | 23:18:17 |
| capture | 1 | 349 | 33,962 | 6 | 23:18:17 | 23:18:22 |
| synthesize | 1 | 8,159 | 58,948 | 45 | 23:18:22 | 23:19:08 |

- **claude-opus-5-5**: 3 agent · 59 calls · out 46,176 · in 118 · cache_read 4,746,513 · cache_create 314,981
- **claude-sonnet-5-5**: 3 agent · 6 calls · out 13,261 · in 12 · cache_read 134,899 · cache_create 165,129
- **claude-haiku-5-5**: 11 agent · 44 calls · out 22,917 · in 88 · cache_read 1,279,186 · cache_create 548,847

