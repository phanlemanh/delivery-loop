### S4 round 1 — wf_c0458501-490 (27 agent, 176,437 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 66 | 50,517 | 132 | 13,190,737 | 655 |
| review:conventions | claude-opus-5-5 | 38 | 25,955 | 76 | 5,527,822 | 375 |
| review:measurement | claude-opus-5-5 | 23 | 13,209 | 46 | 3,137,715 | 164 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 12,054 | 6 | 46,867 | 547 |
| synthesize:report | claude-sonnet-5-5 | 2 | 10,724 | 4 | 56,959 | 61 |
| machine:bash -c 'set -o pipefail; node --test -- | claude-haiku-5-5 | 9 | 8,884 | 18 | 383,634 | 753 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 17 | 6,728 | 34 | 723,387 | 1748 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 11 | 6,063 | 22 | 418,652 | 1366 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 15 | 5,574 | 30 | 654,373 | 1828 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 6 | 5,134 | 12 | 228,748 | 440 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 4 | 4,654 | 8 | 183,646 | 38 |
| triage | claude-sonnet-5-5 | 2 | 4,182 | 4 | 41,136 | 30 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 6 | 3,736 | 12 | 346,309 | 37 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 6 | 3,540 | 12 | 189,579 | 845 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,360 | 6 | 82,312 | 67 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 4 | 3,279 | 8 | 174,132 | 28 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,630 | 4 | 38,485 | 19 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 3 | 1,492 | 6 | 50,295 | 671 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 3 | 1,204 | 6 | 50,368 | 704 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 700 | 4 | 38,501 | 10 |
| machine:bash _acceptance/release-3-10-0/chay.sh | claude-haiku-5-5 | 2 | 653 | 4 | 38,501 | 13 |
| machine:bash _acceptance/release-3-10-0/chay.sh | claude-haiku-5-5 | 2 | 618 | 4 | 38,501 | 10 |
| machine:bash _acceptance/release-3-10-0/chay.sh | claude-haiku-5-5 | 2 | 586 | 4 | 38,500 | 9 |
| machine:bash _acceptance/release-3-10-0/chay.sh | claude-haiku-5-5 | 2 | 566 | 4 | 38,499 | 14 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 529 | 4 | 7,072 | 582 |
| machine:bash _acceptance/release-3-10-0/chay.sh | claude-haiku-5-5 | 2 | 503 | 4 | 38,501 | 8 |
| capture:provenance | claude-sonnet-5-5 | 2 | 363 | 4 | 33,718 | 7 |


wall: 1927s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 12,054 | 46,867 | 547 | 05:45:55 | 05:55:02 |
| machine | 17 | 47,764 | 3,057,908 | 1829 | 05:45:55 | 06:16:24 |
| judge | 3 | 11,669 | 704,087 | 66 | 05:47:02 | 05:48:08 |
| review | 3 | 89,681 | 21,856,274 | 668 | 05:47:55 | 05:59:04 |
| triage | 1 | 4,182 | 41,136 | 30 | 06:16:24 | 06:16:53 |
| capture | 1 | 363 | 33,718 | 7 | 06:16:53 | 06:17:00 |
| synthesize | 1 | 10,724 | 56,959 | 61 | 06:17:01 | 06:18:02 |

- **claude-opus-5-5**: 3 agent · 127 calls · out 89,681 · in 254 · cache_read 21,856,274 · cache_create 698,536
- **claude-sonnet-5-5**: 7 agent · 23 calls · out 38,992 · in 46 · cache_read 882,767 · cache_create 549,548
- **claude-haiku-5-5**: 17 agent · 89 calls · out 47,764 · in 178 · cache_read 3,057,908 · cache_create 959,793

### S4 round 2 — wf_d83a350f-9f1 (27 agent, 111,463 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 21 | 23,121 | 42 | 1,143,319 | 2041 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 11,903 | 6 | 46,904 | 547 |
| machine:bash -c 'set -o pipefail; node --test -- | claude-haiku-5-5 | 10 | 10,468 | 20 | 438,305 | 802 |
| synthesize:report | claude-sonnet-5-5 | 2 | 8,425 | 4 | 50,794 | 51 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 15 | 6,429 | 30 | 629,299 | 1455 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 7 | 5,747 | 14 | 277,884 | 527 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 4 | 5,567 | 8 | 202,498 | 46 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 5 | 5,431 | 10 | 311,630 | 45 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 14 | 5,220 | 28 | 572,900 | 1827 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 5 | 4,155 | 10 | 263,786 | 35 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,565 | 6 | 85,970 | 46 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 6 | 3,479 | 12 | 183,343 | 882 |
| review:conventions | claude-opus-5-5 | 6 | 3,310 | 12 | 262,110 | 54 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 5 | 2,679 | 10 | 148,355 | 743 |
| review:bugs | claude-opus-5-5 | 6 | 1,953 | 12 | 238,337 | 44 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 1,684 | 4 | 38,522 | 23 |
| triage | claude-sonnet-5-5 | 2 | 1,248 | 4 | 36,378 | 12 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 3 | 1,162 | 6 | 50,386 | 709 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 837 | 4 | 7,072 | 610 |
| machine:bash _acceptance/release-3-10-0/chay.sh | claude-haiku-5-5 | 2 | 742 | 4 | 38,536 | 17 |
| machine:bash _acceptance/release-3-10-0/chay.sh | claude-haiku-5-5 | 2 | 738 | 4 | 38,537 | 14 |
| review:measurement | claude-opus-5-5 | 3 | 706 | 6 | 84,854 | 17 |
| machine:bash _acceptance/release-3-10-0/chay.sh | claude-haiku-5-5 | 2 | 674 | 4 | 38,538 | 13 |
| machine:bash _acceptance/release-3-10-0/chay.sh | claude-haiku-5-5 | 2 | 667 | 4 | 38,538 | 14 |
| machine:bash _acceptance/release-3-10-0/chay.sh | claude-haiku-5-5 | 2 | 650 | 4 | 38,538 | 13 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 456 | 4 | 38,538 | 12 |
| capture:provenance | claude-sonnet-5-5 | 2 | 447 | 4 | 33,755 | 9 |


wall: 2117s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 17 | 68,318 | 3,806,580 | 2044 | 08:33:34 | 09:07:38 |
| baseline | 1 | 11,903 | 46,904 | 547 | 08:33:34 | 08:42:41 |
| judge | 3 | 15,153 | 777,914 | 80 | 08:34:44 | 08:36:04 |
| review | 3 | 5,969 | 585,301 | 72 | 08:35:38 | 08:36:49 |
| triage | 1 | 1,248 | 36,378 | 12 | 09:07:38 | 09:07:50 |
| capture | 1 | 447 | 33,755 | 9 | 09:07:50 | 09:07:59 |
| synthesize | 1 | 8,425 | 50,794 | 51 | 09:08:00 | 09:08:51 |

- **claude-haiku-5-5**: 17 agent · 100 calls · out 68,318 · in 200 · cache_read 3,806,580 · cache_create 952,098
- **claude-sonnet-5-5**: 7 agent · 23 calls · out 37,176 · in 46 · cache_read 945,745 · cache_create 596,295
- **claude-opus-5-5**: 3 agent · 15 calls · out 5,969 · in 30 · cache_read 585,301 · cache_create 167,476

### S4 round 3 — wf_57690c0a-e63 (26 agent, 121,555 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 20 | 19,754 | 40 | 1,061,704 | 1916 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 19 | 17,863 | 38 | 984,968 | 1745 |
| machine:bash tests/scripts/run-tests.sh --manh m | claude-haiku-5-5 | 15 | 15,640 | 30 | 732,437 | 1373 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 12,021 | 6 | 46,953 | 545 |
| machine:bash -c 'set -o pipefail; node --test -- | claude-haiku-5-5 | 9 | 9,127 | 18 | 384,282 | 751 |
| synthesize:report | claude-sonnet-5-5 | 2 | 7,442 | 4 | 48,265 | 42 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 7 | 6,043 | 14 | 278,864 | 490 |
| judge:E8:spec-alignment | claude-sonnet-5-5 | 6 | 5,435 | 12 | 361,372 | 50 |
| judge:E8:domain-correctness | claude-sonnet-5-5 | 5 | 4,560 | 10 | 253,296 | 39 |
| judge:E8:operational-feasibility | claude-sonnet-5-5 | 5 | 3,710 | 10 | 322,120 | 34 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 3 | 3,604 | 6 | 86,093 | 56 |
| machine:bash tests/workflows/run-tests.sh | claude-haiku-5-5 | 6 | 3,483 | 12 | 192,196 | 825 |
| review:bugs | claude-opus-5-5 | 5 | 2,224 | 10 | 199,653 | 39 |
| machine:bash tests/scripts/run-tests.sh --manh b | claude-haiku-5-5 | 3 | 1,808 | 6 | 50,411 | 705 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 4 | 1,334 | 8 | 94,900 | 705 |
| review:conventions | claude-opus-5-5 | 4 | 1,227 | 8 | 133,861 | 25 |
| review:measurement | claude-opus-5-5 | 3 | 972 | 6 | 86,773 | 19 |
| machine:bash _acceptance/release-3-10-0/chay.sh | claude-haiku-5-5 | 2 | 717 | 4 | 38,588 | 10 |
| machine:bash -c 'set -o pipefail; bash tests/plu | claude-haiku-5-5 | 2 | 693 | 4 | 7,072 | 573 |
| machine:bash _acceptance/release-3-10-0/chay.sh | claude-haiku-5-5 | 2 | 658 | 4 | 38,587 | 8 |
| machine:bash _acceptance/release-3-10-0/chay.sh | claude-haiku-5-5 | 2 | 648 | 4 | 38,588 | 10 |
| machine:bash _acceptance/release-3-10-0/chay.sh | claude-haiku-5-5 | 2 | 570 | 4 | 38,586 | 13 |
| machine:node plugins/acceptance-gate/scripts/pro | claude-haiku-5-5 | 2 | 568 | 4 | 38,588 | 9 |
| machine:bash _acceptance/release-3-10-0/chay.sh | claude-haiku-5-5 | 2 | 564 | 4 | 38,588 | 8 |
| machine:bash tests/hooks/run-tests.sh | claude-haiku-5-5 | 2 | 527 | 4 | 38,572 | 15 |
| capture:provenance | claude-sonnet-5-5 | 2 | 363 | 4 | 33,805 | 7 |


wall: 1967s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| machine | 17 | 83,601 | 4,143,024 | 1917 | 09:12:32 | 09:44:30 |
| baseline | 1 | 12,021 | 46,953 | 545 | 09:12:32 | 09:21:37 |
| judge | 3 | 13,705 | 936,788 | 90 | 09:13:33 | 09:15:03 |
| review | 3 | 4,423 | 420,287 | 65 | 09:14:18 | 09:15:23 |
| capture | 1 | 363 | 33,805 | 7 | 09:44:30 | 09:44:36 |
| synthesize | 1 | 7,442 | 48,265 | 42 | 09:44:38 | 09:45:20 |

- **claude-haiku-5-5**: 17 agent · 102 calls · out 83,601 · in 204 · cache_read 4,143,024 · cache_create 908,080
- **claude-sonnet-5-5**: 6 agent · 23 calls · out 33,531 · in 46 · cache_read 1,065,811 · cache_create 525,252
- **claude-opus-5-5**: 3 agent · 12 calls · out 4,423 · in 24 · cache_read 420,287 · cache_create 158,963

