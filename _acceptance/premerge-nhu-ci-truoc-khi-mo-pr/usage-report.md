### S4 round 1 — wf_dde6b938-ecf (18 agent, 75,165 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:bugs | claude-opus-5-5 | 21 | 20,742 | 42 | 1,686,734 | 240 |
| review:measurement | claude-opus-5-5 | 10 | 14,952 | 20 | 684,469 | 161 |
| review:conventions | claude-opus-5-5 | 15 | 12,728 | 30 | 1,082,377 | 233 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 8,652 | 6 | 102,136 | 53 |
| synthesize:report | claude-sonnet-5-5 | 2 | 7,406 | 4 | 52,217 | 45 |
| triage | claude-sonnet-5-5 | 2 | 3,756 | 4 | 40,364 | 26 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 673 | 4 | 38,725 | 12 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 670 | 4 | 38,725 | 25 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 662 | 4 | 38,725 | 26 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 629 | 4 | 38,725 | 14 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 608 | 4 | 35,106 | 7 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 568 | 4 | 38,725 | 20 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 565 | 4 | 38,725 | 16 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 552 | 4 | 38,725 | 12 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 527 | 4 | 38,725 | 19 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 521 | 4 | 38,725 | 29 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 515 | 4 | 38,725 | 15 |
| capture:provenance | claude-sonnet-5-5 | 2 | 439 | 4 | 33,862 | 14 |


wall: 339s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 8,652 | 102,136 | 53 | 08:00:18 | 08:01:11 |
| machine | 11 | 6,490 | 422,356 | 31 | 08:00:18 | 08:00:49 |
| review | 3 | 48,422 | 3,453,580 | 247 | 08:00:25 | 08:04:32 |
| triage | 1 | 3,756 | 40,364 | 26 | 08:04:32 | 08:04:58 |
| capture | 1 | 439 | 33,862 | 14 | 08:04:58 | 08:05:12 |
| synthesize | 1 | 7,406 | 52,217 | 45 | 08:05:12 | 08:05:57 |

- **claude-opus-5-5**: 3 agent · 46 calls · out 48,422 · in 92 · cache_read 3,453,580 · cache_create 306,569
- **claude-sonnet-5-5**: 4 agent · 9 calls · out 20,253 · in 18 · cache_read 228,579 · cache_create 220,558
- **claude-haiku-5-5**: 11 agent · 22 calls · out 6,490 · in 44 · cache_read 422,356 · cache_create 431,742

### S4 round 2 — wf_bdd7a4b4-0c5 (17 agent, 21,907 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:measurement | claude-opus-5-5 | 6 | 4,210 | 12 | 295,102 | 51 |
| review:bugs | claude-opus-5-5 | 11 | 4,097 | 22 | 591,201 | 75 |
| synthesize:report | claude-sonnet-5-5 | 2 | 3,777 | 4 | 45,267 | 23 |
| review:conventions | claude-opus-5-5 | 5 | 1,782 | 10 | 180,051 | 40 |
| triage | claude-sonnet-5-5 | 2 | 1,049 | 4 | 36,703 | 10 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 757 | 4 | 38,992 | 22 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 739 | 4 | 38,992 | 20 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 695 | 4 | 38,992 | 31 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 683 | 4 | 38,992 | 38 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 612 | 4 | 38,992 | 27 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 591 | 4 | 38,992 | 13 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 570 | 4 | 38,992 | 16 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 508 | 4 | 38,992 | 19 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 506 | 4 | 38,992 | 16 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 494 | 4 | 35,373 | 7 |
| machine:bash _acceptance/premerge-nhu-ci-truoc-k | claude-haiku-5-5 | 2 | 488 | 4 | 38,992 | 13 |
| capture:provenance | claude-sonnet-5-5 | 2 | 349 | 4 | 34,110 | 6 |


wall: 121s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| review | 3 | 10,089 | 1,066,354 | 82 | 08:17:38 | 08:19:00 |
| machine | 11 | 6,643 | 425,293 | 40 | 08:17:38 | 08:18:18 |
| triage | 1 | 1,049 | 36,703 | 10 | 08:19:00 | 08:19:11 |
| capture | 1 | 349 | 34,110 | 6 | 08:19:11 | 08:19:17 |
| synthesize | 1 | 3,777 | 45,267 | 23 | 08:19:17 | 08:19:40 |

- **claude-opus-5-5**: 3 agent · 22 calls · out 10,089 · in 44 · cache_read 1,066,354 · cache_create 195,935
- **claude-sonnet-5-5**: 3 agent · 6 calls · out 5,175 · in 12 · cache_read 116,080 · cache_create 150,839
- **claude-haiku-5-5**: 11 agent · 22 calls · out 6,643 · in 44 · cache_read 425,293 · cache_create 435,324

