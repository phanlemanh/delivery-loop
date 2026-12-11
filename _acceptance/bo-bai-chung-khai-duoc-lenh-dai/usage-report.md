### S4 lượt 1 — bo-bai-chung-khai-duoc-lenh-dai — wf_35139200-439 (20 agent, 49,238 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| review:measurement | claude-opus-5-5 | 7 | 8,763 | 14 | 315,446 | 90 |
| review:bugs | claude-opus-5-5 | 19 | 8,382 | 38 | 1,073,208 | 223 |
| baseline:diffBase | claude-sonnet-5-5 | 3 | 8,096 | 6 | 73,730 | 46 |
| synthesize:report | claude-sonnet-5-5 | 2 | 6,734 | 4 | 36,379 | 38 |
| review:conventions | claude-opus-5-5 | 14 | 5,122 | 28 | 673,301 | 181 |
| triage | claude-sonnet-5-5 | 2 | 1,612 | 4 | 25,313 | 13 |
| machine:bash _acceptance/bo-bai-chung-khai-duoc- | claude-haiku-5-5 | 2 | 1,489 | 4 | 26,936 | 33 |
| machine:bash _acceptance/bo-bai-chung-khai-duoc- | claude-haiku-5-5 | 2 | 820 | 4 | 26,936 | 10 |
| machine:bash _acceptance/bo-bai-chung-khai-duoc- | claude-haiku-5-5 | 2 | 791 | 4 | 26,936 | 8 |
| machine:bash _acceptance/bo-bai-chung-khai-duoc- | claude-haiku-5-5 | 2 | 757 | 4 | 26,936 | 10 |
| machine:bash _acceptance/bo-bai-chung-khai-duoc- | claude-haiku-5-5 | 2 | 751 | 4 | 26,936 | 8 |
| machine:bash _acceptance/bo-bai-chung-khai-duoc- | claude-haiku-5-5 | 2 | 745 | 4 | 26,936 | 8 |
| machine:bash _acceptance/bo-bai-chung-khai-duoc- | claude-haiku-5-5 | 2 | 736 | 4 | 26,936 | 10 |
| machine:bash _acceptance/bo-bai-chung-khai-duoc- | claude-haiku-5-5 | 2 | 733 | 4 | 26,936 | 8 |
| machine:bash _acceptance/bo-bai-chung-khai-duoc- | claude-haiku-5-5 | 2 | 726 | 4 | 26,936 | 9 |
| judge:E10:operational-feasibility | claude-sonnet-5-5 | 2 | 694 | 4 | 26,503 | 6 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 635 | 4 | 23,317 | 7 |
| judge:E10:domain-correctness | claude-sonnet-5-5 | 2 | 613 | 4 | 22,742 | 6 |
| judge:E10:spec-alignment | claude-sonnet-5-5 | 2 | 596 | 4 | 26,501 | 6 |
| capture:provenance | claude-sonnet-5-5 | 2 | 443 | 4 | 22,061 | 6 |


wall: 292s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 8,096 | 73,730 | 46 | 13:50:07 | 13:50:53 |
| machine | 10 | 8,183 | 265,741 | 34 | 13:50:07 | 13:50:42 |
| judge | 3 | 1,903 | 75,746 | 14 | 13:50:07 | 13:50:21 |
| review | 3 | 22,267 | 2,061,955 | 223 | 13:50:17 | 13:54:00 |
| triage | 1 | 1,612 | 25,313 | 13 | 13:54:00 | 13:54:14 |
| capture | 1 | 443 | 22,061 | 6 | 13:54:14 | 13:54:20 |
| synthesize | 1 | 6,734 | 36,379 | 38 | 13:54:21 | 13:55:00 |

- **claude-opus-5-5**: 3 agent · 40 calls · out 22,267 · in 80 · cache_read 2,061,955 · cache_create 208,785
- **claude-sonnet-5-5**: 7 agent · 15 calls · out 18,788 · in 30 · cache_read 233,229 · cache_create 244,746
- **claude-haiku-5-5**: 10 agent · 20 calls · out 8,183 · in 40 · cache_read 265,741 · cache_create 244,085

