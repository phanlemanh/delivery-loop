### S4 round 1 — wf_1547a0a3-7c2 (15 agent, 37,049 out-tok)

| label | model | calls | out | in | cache_read | s |
|---|---|--:|--:|--:|--:|--:|
| baseline:diffBase | claude-sonnet-5-5 | 3 | 7,855 | 6 | 72,814 | 166 |
| review:bugs | claude-opus-5-5 | 5 | 5,708 | 10 | 150,572 | 184 |
| synthesize:report | claude-sonnet-5-5 | 2 | 4,745 | 4 | 32,560 | 27 |
| review:conventions | claude-opus-5-5 | 11 | 4,179 | 22 | 453,666 | 122 |
| review:measurement | claude-opus-5-5 | 4 | 3,792 | 8 | 100,712 | 59 |
| machine:bash _acceptance/thuoc-ky-den-gop-doc-du | claude-haiku-5-5 | 2 | 2,618 | 4 | 26,836 | 25 |
| machine:node --test --test-reporter=spec tests/d | claude-haiku-5-5 | 2 | 2,236 | 4 | 26,837 | 148 |
| machine:bash _acceptance/thuoc-ky-den-gop-doc-du | claude-haiku-5-5 | 2 | 891 | 4 | 26,836 | 10 |
| machine:bash _acceptance/thuoc-ky-den-gop-doc-du | claude-haiku-5-5 | 2 | 845 | 4 | 26,836 | 11 |
| machine:bash _acceptance/thuoc-ky-den-gop-doc-du | claude-haiku-5-5 | 2 | 815 | 4 | 26,836 | 10 |
| machine:bash _acceptance/thuoc-ky-den-gop-doc-du | claude-haiku-5-5 | 2 | 799 | 4 | 26,836 | 10 |
| machine:bash _acceptance/thuoc-ky-den-gop-doc-du | claude-haiku-5-5 | 2 | 791 | 4 | 26,836 | 10 |
| machine:bash _acceptance/thuoc-ky-den-gop-doc-du | claude-haiku-5-5 | 2 | 788 | 4 | 26,836 | 10 |
| machine:node tests/scripts/kiem-ban-cai.ca.mjs - | claude-haiku-5-5 | 2 | 617 | 4 | 26,815 | 7 |
| capture:provenance | claude-sonnet-5-5 | 2 | 370 | 4 | 21,954 | 6 |


wall: 219s

| vai tro | agents | out | cache_read | wall s | bat dau | ket thuc |
|---|--:|--:|--:|--:|---|---|
| baseline | 1 | 7,855 | 72,814 | 166 | 14:00:10 | 14:02:55 |
| review | 3 | 13,679 | 704,950 | 185 | 14:00:10 | 14:03:15 |
| machine | 9 | 10,400 | 241,504 | 150 | 14:00:10 | 14:02:40 |
| capture | 1 | 370 | 21,954 | 6 | 14:03:15 | 14:03:21 |
| synthesize | 1 | 4,745 | 32,560 | 27 | 14:03:22 | 14:03:49 |

- **claude-sonnet-5-5**: 3 agent · 7 calls · out 12,970 · in 14 · cache_read 127,328 · cache_create 112,811
- **claude-opus-5-5**: 3 agent · 20 calls · out 13,679 · in 40 · cache_read 704,950 · cache_create 153,100
- **claude-haiku-5-5**: 9 agent · 18 calls · out 10,400 · in 36 · cache_read 241,504 · cache_create 218,268

