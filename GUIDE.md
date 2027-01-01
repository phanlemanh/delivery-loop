# Hướng dẫn sử dụng đầy đủ — Delivery Loop

> Đọc nhanh 5 phút → [QUICKSTART.md](QUICKSTART.md). Tài liệu này là **bản đầy đủ**:
> kiến trúc, cài đặt, vận hành hằng ngày, tra cứu enforcement, xử lý sự cố và tinh chỉnh.
> Khớp phiên bản: acceptance-gate 3.13.0 · feature-loop 3.13.0 · diagram-design 3.0.0 · dieu-phoi 3.13.0.

## Mục lục

0. [Giới thiệu — mục đích, mục tiêu, kim chỉ nam](#0-giới-thiệu--mục-đích-mục-tiêu-kim-chỉ-nam)
1. [Kit giải quyết vấn đề gì](#1-kit-giải-quyết-vấn-đề-gì)
2. [Kiến trúc tổng thể](#2-kiến-trúc-tổng-thể)
3. [Vòng đời một tính năng](#3-vòng-đời-một-tính-năng)
4. [Bên trong S4 VERIFY — evidence từ đâu ra](#4-bên-trong-s4-verify--evidence-từ-đâu-ra)
4.5. [Sổ quyết định & 2 công tắc design (1.11.0)](#sổ-quyết-định--2-công-tắc-design-1110)
4.6. [Chạy không-người-trông đoạn máy với /goal (1.11.1)](#chạy-không-người-trông-đoạn-máy-với-goal-1111--claude-code--21139)
4.7. [Model theo giai đoạn (feature_loop.models) (1.11.2)](#model-theo-giai-đoạn-feature_loopmodels-1112)
4.8. [Round tiết kiệm — carry-forward P1/P2/P3 (1.12.0)](#round-tiết-kiệm--carry-forward-p1p2p3-1120)
4.9. [Skill ux-ui-craft — design engineer trong kit (1.12.0 → 1.17.0)](#skill-ux-ui-craft--design-engineer-trong-kit-1120--1170)
4.10. [Công tắc coverage CT-S — chống sót AC (1.16.0)](#công-tắc-coverage-ct-s--chống-sót-ac-feature-loop-1130--acceptance-gate-1160)
4.11. [Gap-probe S1 — phản biện context sạch (1.18.0)](#gap-probe-s1--phản-biện-context-sạch-feature-loop-1140--acceptance-gate-1180)
5. [Cài đặt](#5-cài-đặt)
6. [Vận hành hằng ngày](#6-vận-hành-hằng-ngày)
7. [Tra cứu enforcement — hook và CI chặn gì](#7-tra-cứu-enforcement--hook-và-ci-chặn-gì)
8. [Tinh chỉnh cho repo của đội](#8-tinh-chỉnh-cho-repo-của-đội)
9. [Xử lý sự cố](#9-xử-lý-sự-cố)
10. [Dành cho người bảo trì kit](#10-dành-cho-người-bảo-trì-kit)

11. [Làn máy và bộ phân loại an toàn](#11-làn-máy-và-bộ-phân-loại-an-toàn)
---

## 0. Giới thiệu — mục đích, mục tiêu, kim chỉ nam

> Đọc mục này trước mọi đợt nâng cấp kit. Nó tồn tại để trả lời một câu hỏi
> duy nhất: *việc sắp làm có phục vụ đúng thứ kit sinh ra để làm không?*

### Mục đích

AI viết code nhanh hơn tốc độ con người kiểm chứng nó. Hệ quả là hai thái cực
đều tệ: người click tay 1–2 giờ mỗi tính năng, hoặc tin lời AI tự khai "done".
Kit tồn tại để thay cả hai bằng một mô hình duy nhất — **người quyết định, máy
chứng minh**: con người chỉ đưa những quyết định giá trị cao nhất (tiêu chí
nào, chấp nhận hay không), máy làm toàn bộ phần giữa và *không thể khai gian*
nhờ enforcement tất định (hook lúc ghi file + CI lúc merge). Niềm tin vào code
AI không đến từ "AI ngoan" — nó đến từ bằng chứng đối chiếu được.

### Bốn cổng người — NGUỒN CHUẨN của mô hình cổng

> Đây là **nguồn duy nhất** trả lời «kit có mấy cổng, cổng nào cần người».
> `README.md` (EN) và `QUICKSTART.md` (VI) mang **bản chép** của bảng dưới,
> giữ khớp bằng răng **P86** — sửa mô hình cổng thì sửa **ở đây** rồi đồng bộ
> hai bản kia; sửa lẻ một bản là CI đỏ, kèm dòng gọi tên đúng bản lệch.
> Khối `tsv` là bản máy đọc (tên cổng hai thứ tiếng); bảng người đọc ngay dưới
> nó là bản chiếu.

<!-- <<<GATE-MODEL -->
```tsv
id	vi	en
G-DANG	Cổng Đáng	Worth Gate
G-PHAMVI	Cổng Phạm vi	Scope Gate
G-BANGCHUNG	Cổng Bằng chứng	Evidence Gate
G-GIATRI	Cổng Giá trị	Value Gate
```
<!-- GATE-MODEL>>> -->

<!-- <<<GATE-MODEL-VI -->
| Cổng | Câu hỏi chỉ người trả lời được | Người phải xuất hiện khi |
|---|---|---|
| **Cổng Đáng** | Việc này có đáng làm không? | Luôn — một ô cơ hội mở vòng |
| **Cổng Phạm vi** | Bộ tiêu chí đã đủ và đúng chưa? | T2 **chưa** đủ điều kiện đi tiếp (gap-probe còn P0 · danh từ mờ · coverage chưa gạch · hạng T3). T2 đủ điều kiện: máy chốt phạm vi, để cửa veto mở, đi tiếp |
| **Cổng Bằng chứng** | Đã làm đúng thứ đã hứa chưa? | Bằng chứng **chưa** xanh-sạch (thiếu một trong sáu điều kiện) **hoặc** việc chạm KHÓ-ĐẢO. T2 xanh-sạch đi **làn V** — `status: machine-cleared`, không cần chữ ký |
| **Cổng Giá trị** | Thứ đã giao có ăn thua không? | Sau khi ship, cho việc sinh từ một ô cơ hội có ngưỡng đã khai |

**Ngân sách lượt gọi người:** mục tiêu **≤3 lượt/vòng** (= đúng số cổng người trong thiết kế) · vòng **T3 trần 4** (thêm Gate 1.5 duyệt plan) · **mốc phát hành ≤1** · **≤1 chạm/lượt**. Mục tiêu thật là **0 lượt ngoài thiết kế**.
<!-- GATE-MODEL-VI>>> -->

Cổng chỉ tồn tại ở chỗ **chỉ người trả lời được**: có **đánh-đổi** hoặc
**khó-đảo**, và luôn có ≥2 lối ra sống. Cổng mà câu trả lời hợp lý duy nhất là
«ừ» là **trạm thu phí, không phải điểm quyết định** — máy đi tiếp, ghi sổ, để
cửa veto mở.

### Mục tiêu (đo được — không đo được thì không phải mục tiêu)

| # | Mục tiêu | Thước đo |
|---|---|---|
| 1 | **0** defect nghiệp vụ lọt qua gate | Đếm defect phát hiện sau signoff |
| 2 | **≤3** lượt gọi người/vòng (T3 trần **4** · mốc phát hành **≤1** · **≤1** chạm/lượt) | Đếm 5 dòng số mỗi mốc phát hành (3 tay + 2 máy, luật (c) từ 14/09) — tách trong-thiết-kế / ngoài-thiết-kế; từ 23/10 vòng tính tới khi **gộp** vào nhánh chính kho tiêu thụ, dòng 1 tách làm-xong→ký / ký→gộp |
| 5 | **Chi phí máy giảm giữa hai mốc, tin cậy không đổi** — token S4/vòng đã gộp · phút máy/lượt chấm; dòng người đứng trước dòng máy | Dòng 4–5 của luật (c), máy đo (`wf-usage` → `usage-report.md`); điều kiện tin cậy: đường verdict không đổi thành phần hoặc răng cả hai chiều |
| 3 | **100%** verdict PASS có bằng chứng máy đối chiếu được | `run_id` khớp `run-log.jsonl`, `exit_code 0`, verifier thật, SHA thật |
| 4 | **1** chuẩn gate cho mọi thành viên | `lib/evidence-core.cjs` dùng chung + kỷ luật update plugin |
| 6 | **Hiệu chuẩn «đủ»** (ADR 0020) — dòng thứ sáu của hồ sơ mốc: `ĐẠT đã ký → prod đỏ: k / N` | `node scripts/hieu-chuan-moc.mjs --root <kho nhận>`; N = số hồ sơ có dòng quan sát prod; N = 0 → dòng in «vô hiệu», không bao giờ đọc thành «0 sự cố» |

### Lợi ích khi sử dụng

| Ai | Được gì |
|---|---|
| **Người duyệt** | 1–2 giờ click tay → đọc thẻ quyết định trong một phút; máy đẩy lên đúng những item nó *không dám chắc* (UNCERTAIN) thay vì giấu chúng |
| **Cả đội** | Một chuẩn nghiệm thu đếm được thay vì khẩu vị từng người; audit trail đầy đủ (`approved_by`, `human_signoff`, `bypass_used`) — ai duyệt gì, khi nào, có né gate không |
| **AI agent** | Tiêu chí chốt *trước* khi code (sửa 1 dòng ở Cổng 1 rẻ hơn 10 lần sửa sau); mỗi vòng verify nhận phản hồi tất định (file:line, exit code) thay vì nhận xét mơ hồ |
| **Sản phẩm** | Defect bị chặn ở điểm rẻ nhất; sàn chất lượng UI được ép bằng máy (contrast, layout, coverage AC) chứ không bằng lời dặn |

### Tính năng chính

| Tính năng | Một dòng | Chi tiết |
|---|---|---|
| **Gate 3-phase** (acceptance-gate) | Yêu cầu → contract + evals → evidence report; hook chặn PASS giả lúc ghi, CI chặn lúc merge | §3, §7 |
| **Decision card + evidence page** | Cổng 1/Cổng 2 trình bày để quyết trong một lượt đọc; screenshot + output thật, mở bằng `file://` | §6.3 |
| **feature-loop** | Một lệnh từ ý tưởng → PR: brainstorm, contract, plan, code song song, verify đa-agent (3 AI-judge + adversarial review), tự sửa ≤ 3 vòng | §3, §4 |
| **Skill ux-ui-craft** | Kỷ luật design-engineer tự kích hoạt: token, Layout Contract "bản vẽ", gate đo được (contrast/type/alignment) | §4.9 |
| **Skill morphological-scan (CT-S)** | Quét không gian tiêu chí theo trục chống sót AC; mục Coverage hiện trên card Cổng 1 | §4.10 |
| **Risk tiers T1/T2/T3** | Đơn giản bỏ qua gate, mặc định flow đủ, nhạy cảm ép người kiểm mọi judgment | §6 |

### Sơ đồ hoạt động

```mermaid
flowchart TB
  IN["Ý tưởng / ticket / PRD"] --> S1["Máy: contract + evals + coverage"]
  S1 --> G1{"🚪 CỔNG PHẠM VI — duyệt tiêu chí<br/>(T2 đủ điều kiện: máy chốt, cửa veto mở)"}
  G1 --> CODE["Máy: plan + code<br/>(agent thường hoặc feature-loop)"]
  CODE --> V["Máy: verify mỗi vòng<br/>evals + design gates + AI-judge + review"]
  V -- "REJECT → tự sửa (≤ 3 vòng)" --> CODE
  V -- "PASS + evidence, T2 xanh-sạch,<br/>không khó-đảo → LÀN V" --> CI2["CI pre-merge<br/>chặn report chưa ký / evidence giả / cũ"]
  V -- "còn UNCERTAIN / bypass / khó-đảo" --> G2{"🚪 CỔNG BẰNG CHỨNG — người kiểm + KÝ"}
  G2 --> CI2
  CI2 --> MERGE["Merge"]
  HK["Hook write-time<br/>chặn PASS không bằng chứng"] -. giám sát .-> V
  HK -. giám sát .-> G2
```

### Bài kiểm tra chống lạc hướng — 3 câu hỏi trước mỗi đợt nâng cấp

1. **Nó phục vụ mục tiêu số mấy ở trên?** Không chỉ ra được số → không làm.
2. **Nó có thêm một lượt gọi người ngoài bảng bốn cổng không?** Có → sai
   hướng (trừ Gate 1.5 của T3 đã định nghĩa). Kit tăng giá trị bằng cách làm
   các cổng đã có *tốt hơn* và *ít lượt hơn*, không phải *nhiều cổng hơn*.
3. **Enforcement mới có tất định không** — đếm được, chặn được bằng máy? Chỉ
   là lời khuyên trong văn bản → chưa xong việc (*"a rule you cannot verify
   is decoration"*).

## 1. Kit giải quyết vấn đề gì

AI code rất nhanh, nhưng nghiệm thu vẫn là người click tay 1–2 giờ — hoặc tệ hơn:
tin lời AI tự khai "done". Kit thay thế cả hai bằng một hợp đồng ba bên:

- **Máy chứng minh** — mỗi tiêu chí nghiệm thu có eval chạy được; PASS bắt buộc kèm
  bằng chứng máy (`run_id`, `exit_code: 0`, verifier thật, commit đã verify).
- **Người quyết** — ở **bốn cổng** (§0), và chỉ khi cổng đó thật sự cần người:
  T2 đủ điều kiện đi tiếp thì máy chốt phạm vi và thông bằng chứng, để cửa veto
  mở. Mỗi lượt đúng một phút đọc rồi quyết, **≤1 chạm**.
- **Enforcement tất định** — không dựa "AI ngoan": hook chặn ngay lúc ghi file,
  CI chặn lại lúc merge. Nói dối phải thắng được cả hai lớp máy.

Ba nguyên tắc không thương lượng:

| Nguyên tắc | Nghĩa là |
|---|---|
| **Doer ≠ grader** | Agent viết code không bao giờ tự chấm; verify luôn là agent context sạch |
| **Evidence over assertion** | REJECT/BLOCKED trung thực luôn hợp lệ; PASS không bằng chứng thì không tồn tại |
| **Cổng chỉ ở chỗ cần người** | Không bắt người kiểm lại thứ máy đã chứng minh; cổng mà lối ra duy nhất là «ừ» thì máy đi tiếp |

## 2. Kiến trúc tổng thể

> 🖼 Hình tầng 2 cho mục này: [Kit cắm vào đâu](docs/reference/figures/kit-cam-vao-dau.html) · [Kit là nan hoa, hồ sơ là trục](docs/reference/figures/kien-truc-ho-so-la-truc.html) · [Vật × vai](docs/reference/figures/vat-x-vai.html) — thứ tự đọc cả bộ ở [docs/reference/figures/index.md](docs/reference/figures/index.md). Hình là chiếu của chữ dưới đây, không phải nguồn.

Kit gồm **3 plugin** (cài trên máy dev) + **artifacts trong repo** + **1 chốt chặn CI**.
Mọi luật evidence nằm trong **một file duy nhất** (`lib/evidence-core.cjs`) được cả hook
lẫn CI re-check dùng chung — hai lớp không bao giờ lệch luật nhau.

```mermaid
flowchart TB
  subgraph DEV["🖥️ Máy dev — Claude Code + plugins"]
    FL["<b>feature-loop</b><br/>skill điều phối S0→S5"]
    AC["<b>acceptance</b><br/>skill 3 phase<br/>contract / evals / verify"]
    WF["<b>Orchestration</b><br/>Claude Workflow scripts"]
    HOOK["<b>Runtime hook khi có</b><br/>acceptance-evidence-gate.js<br/>chặn lúc ghi"]
    CORE["<b>lib/evidence-core.cjs</b><br/>một nguồn luật duy nhất"]
  end

  subgraph REPO["📁 Repo của đội"]
    CFG["_acceptance/config.yaml<br/>executors · tiers · signoff · models"]
    ART["_acceptance/&lt;slug&gt;/<br/>contract.md · evals.yaml<br/>evidence-report.md · run-log.jsonl<br/>evidence/*.png"]
    VEND["scripts/pre-merge-check.sh<br/>scripts/recheck-evidence.cjs<br/>lib/evidence-core.cjs<br/>(copy từ plugin, chạy trong CI)"]
  end

  subgraph CI["🤖 CI — mỗi PR"]
    PM["pre-merge-check.sh<br/>chặn LÚC MERGE"]
  end

  FL -->|"điều phối"| AC
  FL -->|"fan-out đa agent"| WF
  AC -->|"sinh"| ART
  WF -->|"ghi evidence + run-log"| ART
  HOOK -->|"validate mọi write vào<br/>evidence-report.md + contract.md"| ART
  HOOK --- CORE
  CFG -->|"resolve config: refs<br/>enforcement mode"| HOOK
  DL -.->|"wire qua config"| CFG
  PM -->|"đọc artifacts + git history"| ART
  PM --- VEND
```

| Thành phần | Vai trò một dòng |
|---|---|
| `acceptance` (plugin acceptance-gate) | Biến yêu cầu → contract + evals; verify → evidence report |
| `feature-loop` | "Cả con đường": brainstorm → contract → plan → code → verify đa-agent → PR |
| Hook `acceptance-evidence-gate.js` | Chặn PASS thiếu bằng chứng + contract nhảy cóc Cổng 1 khi runtime hook đang active |
| `lib/evidence-core.cjs` | Toàn bộ luật L1/L2/L3 — hook và CI re-check cùng require file này |
| `scripts/pre-merge-check.sh` | Chốt chặn CI độc lập: kiểm cả những gì hook không thấy (người sửa tay, git history) |
| `_acceptance/` trong repo | Nguồn sự thật: config + hồ sơ nghiệm thu từng tính năng |

**Vì sao cần cả hook lẫn CI?** Hook chỉ thấy những write mà runtime gửi qua hook.
Người mở editor sửa tay evidence, hoặc một runtime không bật hook, thì hook mù — CI
re-check chạy đúng bộ luật đó trên file **đã commit**, cộng thêm các kiểm tra chỉ làm
được bằng git history (evidence có bị cũ so với code không, ai đưa chữ ký vào, PR có né
gate không). Vì vậy CI là lớp enforce chung, không phụ thuộc phiên nào.

## 3. Vòng đời một tính năng

> 🖼 Hình tầng 2: [Vào cửa nào, dày bao nhiêu](docs/reference/figures/vao-cua-nao-day-bao-nhieu.html) · [Vòng LÀM S0→S5](docs/reference/figures/vong-lam-s0-s5.html) · [Trạng thái hồ sơ](docs/reference/figures/trang-thai-ho-so.html) — thứ tự đọc cả bộ ở [index](docs/reference/figures/index.md). Hình là chiếu của chữ dưới đây, không phải nguồn.

Nguồn sự thật duy nhất là frontmatter **`status`** trong `_acceptance/<slug>/contract.md`.
Mọi resume (`/feature-loop:feature-loop <slug>`) đọc status và vào đúng chỗ.

```mermaid
flowchart LR
  START(("💡 ý tưởng")) --> S1["<b>S1 DESIGN</b><br/>brainstorm → design-doc<br/>+ contract (status: draft)<br/>+ evals.yaml"]
  S1 --> G1{"🚪 <b>CỔNG PHẠM VI</b> (Cổng 1)<br/>người duyệt tiêu chí —<br/>hoặc máy chốt, để cửa veto mở"}
  G1 -->|"status: approved (+ approved_by)<br/>· hoặc T2 đủ điều kiện:<br/>veto_state: mo, approved_by RỖNG"| S2["<b>S2 PLAN</b><br/>task list + verify per-task"]
  S2 -->|"T3: 🚪 Cổng 1.5 duyệt plan"| S3["<b>S3 EXECUTE</b><br/>code; task độc lập →<br/>song song, mỗi task 1 worktree"]
  S3 -->|"status: implemented"| S4["<b>S4 VERIFY</b><br/>workflow đa-agent<br/>(xem mục 4)"]
  S4 -->|"REJECT — tự sửa,<br/>tối đa 3 vòng"| S3
  S4 -->|"PASS / PENDING-JUDGMENT<br/>status: verified<br/>+ COMMIT evidence máy-viết"| V{"máy tự xét:<br/>T2 xanh-sạch<br/>và KHÔNG khó-đảo?"}
  V -->|"CÓ — <b>làn V</b><br/>status: machine-cleared<br/>máy báo 1 dòng, cửa veto mở"| S5["<b>S5 SHIP</b><br/>tạo PR"]
  V -->|"KHÔNG"| G2{"🚪 <b>CỔNG BẰNG CHỨNG</b><br/>người kiểm UNCERTAIN<br/>+ ký signoff"}
  G2 -->|"human_signoff (COMMIT RIÊNG)<br/>status: signed-off"| S5
  S5 --> CI["CI pre-merge-check<br/>chốt chặn độc lập"]
  CI --> DONE(("✅ merge"))
```

> **Bump version thuộc S3, KHÔNG phải S5.** Bump sau Cổng 2 làm
> evidence stale — report pin commit TRƯỚC bump — nên nó huỷ chính chữ ký vừa
> lấy, và bạn phải chạy thêm một vòng verify rồi xin chữ ký lần hai. Đã dẫm
> 2026-07-26: ký ở `827f549`, bump ở `834eae8`, staleness guard nổ ngay sau đó.
> Nếu repo có suite ghim số version bằng literal thì bump còn SỬA cả suite —
> tức code đổi thật, stale là đúng luật. Cách chữa gốc: suite kiểm các manifest
> **khớp nhau** thay vì ghim một con số.

| `status` hiện tại | Ai set | Resume vào |
|---|---|---|
| *(chưa có contract)* | — | S0 → S1 |
| `draft` | S1 (máy) | Cổng 1 — trình lại gói duyệt |
| `approved` | Cổng 1 (người duyệt → máy ghi `approved_by`) | S2 PLAN (T3: Cổng 1.5 nếu plan chưa duyệt) |
| `implemented` | S3 — hành động CUỐI của agent code | S4 VERIFY |
| `verified` | S4 (sau verdict PASS/PENDING-JUDGMENT) | Cổng Bằng chứng — **sau guard staleness** (mục 7) |
| `machine-cleared` | S4 — **làn V**: T2 xanh-sạch (đủ sáu điều kiện) và KHÔNG khó-đảo; máy tự đặt, báo một dòng, cửa veto vẫn mở | S5 SHIP — không qua chữ ký |
| `signed-off` | Cổng Bằng chứng (người ký) | S5 SHIP |

**Risk tier** quyết định độ dày của gate — xác định ở S0 từ path dự kiến, đối chiếu
lại bằng diff thật ở S4:

| Tier | Là gì | Gate |
|---|---|---|
| **T1** | docs, typo, config vặt (khớp `t1_skip_globs`) | Bỏ qua kit — nhưng phải **xác nhận** bảng path→glob, và CI backstop sẽ bắt nếu PR thực tế đụng code |
| **T2** | mặc định | Flow đầy đủ, 2 cổng |
| **T3** | path nhạy cảm (`t3_paths`: auth/billing/migrations...) | Thêm Cổng 1.5 duyệt plan; verdict AI-judge chỉ tham khảo — người phải kiểm **mọi** judgment item |

## 4. Bên trong S4 VERIFY — evidence từ đâu ra

> 🖼 Hình tầng 2: [Bên trong S4](docs/reference/figures/ben-trong-s4.html) · [Chuỗi bằng chứng](docs/reference/figures/chuoi-bang-chung.html).

Hiểu mục này là hiểu vì sao evidence đáng tin: **mọi con số do máy quyết, LLM chỉ chép**.

```mermaid
sequenceDiagram
  participant M as Main loop (skill S4)
  participant W as S4 verifier/orchestrator
  participant V as Verifier agents
  participant J as Judge ×3 lens (blind)
  participant R as Review + refute
  participant P as Provenance + Scribe
  participant F as Synthesize
  participant H as Hook evidence-gate

  M->>W: args: evals đã resolve, suite_keys, round, riskTier, invokedAt, models?
  par Máy
    W->>V: mỗi lệnh DISTINCT ×N lần (variance) + ui-check + baseline A/B trên diffBase
  and Phán xét
    W->>J: mỗi judgment item ×3 judge độc lập (không thấy diff)
  and Review
    W->>R: finders tìm bug → mỗi finding bị adversarial refute
  end
  Note over W: deterministic merge: tính verdict,<br/>chốt run_id từng eval, build từng dòng run-log
  W->>P: capture bypass/enforcement/verified_commit (git rev-parse HEAD)<br/>+ scribe APPEND run-log.jsonl (chép nguyên văn)
  W->>F: viết evidence-report.md — verdict + run_id CHÉP LITERAL, không tự bịa
  F->>H: Write evidence-report.md
  H-->>F: ❌ PASS thiếu bằng chứng / run_id không có trong log / SHA giả → BLOCK
  W-->>M: verdict + reportPath + runLog (+ cảnh báo nếu scribe fail)
```

Những chốt toàn vẹn đáng chú ý:

- **Dedupe + variance**: các eval trỏ cùng một lệnh chỉ chạy 1 lần; eval ngẫu nhiên
  (`runs: N`) chạy N lần → `pass_rate` (hỗn hợp → người quyết ở Cổng 2, không auto-pass).
- **A/B baseline**: lệnh eval chạy lại trên code gốc — eval "xanh cả hai phía" bị bêu
  trong mục `## Analyst` (nó chứng minh harness, không chứng minh feature).
- **`run-log.jsonl`**: sổ cái máy ghi *tại lúc chạy*; hook + CI đối chiếu từng `run_id`
  trong report với sổ này — PASS bịa tay không qua được.
- **`verified_commit`**: evidence bị neo vào đúng cây code đã verify; code đổi sau đó
  → evidence STALE, phải verify lại (resume tự hạ status, CI chặn merge).
- **Provenance**: `enforcement_mode` / `bypass_used` đo bằng máy và đóng dấu vào report
  — merge một PASS "xanh nhưng gate đang tắt" là việc CI không cho phép.
- **Observed (v1.10):** agent ui-check phải MỞ từng frame đã lưu (Read đa
  phương thức) và ghi `observed:` — thấy gì cụ thể, đối chiếu expected — vào
  block evidence. Frame mâu thuẫn expected = eval FAIL dù lệnh exit 0. Hook
  chặn report PASS (schema v2) có `screenshot:` mà thiếu `observed:` thực chất
  — đóng lỗ "chụp mà không xem".

## Sổ quyết định & 2 công tắc design (1.11.0)

**decisions.jsonl** — mỗi workspace có sổ rationale append-only: quyết định
descope/approach/fix kèm trade-off, seal tại Gate 1 (dòng sau seal = provisional,
card Gate 2 trình riêng "CHƯA duyệt" cho bạn phê). Ledger KHÔNG override contract —
descope một AC vẫn phải sửa contract + re-approve. Card 2 gate tự render mục
"Quyết định & trade-off" (descope lên đầu); chưa ghi gì → in "(chưa ghi quyết định
nào)" để bạn đòi khi cần.

**Căn cứ của lựa chọn ở bước thiết kế (khoá `can_cu`, ADR 0022):** bước thiết kế không
dừng hỏi người. Mỗi lựa chọn brainstorm lẽ ra hỏi thành một dòng `stage:"S1"` mang thêm
khoá máy đọc `can_cu` — chép đúng một dòng của khuôn `DEC-CAN-CU-SLOT` (SKILL
feature-loop, mục «Sổ quyết định»; không viết khuôn thứ hai ở đây):
- **mục tiêu + quy tắc đã khai** (`"nguon":"muc-tieu"`, `tep` + `trich`): câu trích
  nguyên văn ở một tệp có từ trước vòng, không phải vật của chính vòng (ô cơ hội đã ký
  thì được) → máy quyết;
- **chỉ một lối ra sống** (`"nguon":"mot-loi"`, `loi_chet`) → máy quyết;
- **chỉ người có** (`"nguon":"chi-nguoi"`, `khuyen` + `loi_khac`) → câu hỏi «Hỏi-n» trên
  thẻ Cổng Phạm vi, máy soạn nháp theo khuyến nghị.

`kho_dao: true` (ship ra người dùng thật · xoá dữ liệu · cam kết ra ngoài kho) luôn là câu
hỏi. Dòng không có khoá là dòng đời trước — đọc như cũ; thẻ của hợp đồng nháp có thêm
một cờ vàng. Thẻ Cổng Phạm vi hiện ba khối: «Câu chỉ anh trả lời được» (anh trả lời
«duyệt» = nhận khuyến nghị, hoặc «sửa: Hỏi-n = lối»), «Máy đã quyết ở bước thiết kế —
anh lật được» (kèm câu trích + tệp, hoặc lối khác chết vì sao), rồi «Quyết định &
trade-off» cho phần còn lại. Mỗi dòng của hai khối căn cứ in đủ ba vế như mọi dòng sổ
(ADR 0021): quyết gì — vì sao — sai thì tốn gì, rồi mới tới căn cứ hoặc khuyến nghị; dòng
thiếu giá mang nhãn «⚠ chưa khai giá nếu sai» ngay dòng đó. Dòng căn cứ hỏng (trích không có, tự trỏ vào vật của vòng,
câu trích sinh trong nhánh, khó-đảo bị máy quyết, nguồn lạ…) → cờ đỏ có tên và dòng lệnh
duyệt không điền sẵn. Anh lật một lựa chọn ở Cổng Phạm vi → máy ghi một dòng `gate1`
theo khuôn `DEC-LAT-GATE1`. Kiểm tay: `node <gốc gói acceptance-gate>/scripts/can-cu-s1.cjs
--root . --slug <s> [--base <ref>]`; đường đo cả kho: `… --root . --dem` (kho kit dùng
`scripts/` của cây). Phiên chạy vòng gọi bộ xếp qua bộ giải gói, đúng lệnh trong SKILL
feature-loop, và đọc **dòng tổng kết** (`<slug> · câu hỏi N · … · đỏ K · …`), không đọc mã
thoát: lệnh không in dòng tổng kết là bộ xếp không chạy được (thiếu gói, gói cũ) — dừng có
tên, không phải sổ đỏ.

**Làn design — một công tắc** — CT1 (chạm UI): static checks (token/contrast/tap,
thiếu capture là BLOCKED) + screenshot như thường. Không có field tier nào —
trạng thái nhận từ artifact; D0/D1 chỉ là cách gọi. Điều kiện bật là khoá
`executors.design.*` trong `_acceptance/config.yaml`, wire bằng tay — xem mục
"Wire `executors.design`" ở §5.2. Khoá `design.surface_globs` cho S4 bắt "diff
chạm surface mà lane không có design eval".

Nghi lễ design-of-record (mockup → evidence → push) **đã lưu kho 2026-08-12**:
ba bước của nó không tự động được, và vai "khoảnh khắc visual trước Cổng 1" nay
do nghi thức S1-D (skill `design-pass`, chạy trên bản bấm được) đảm nhiệm, chấm
bằng eval `ui-check`/`design-gate`. Lý do + đường lấy lại:
**ADR 0009** trong `docs/adr/`.

## Chạy không-người-trông đoạn máy với /goal (1.11.1 · Claude Code ≥ 2.1.139)

Đoạn S2→S4 của feature-loop toàn việc máy — nhưng chỉ tự chạy khi phiên còn sống.
`/goal` của Claude Code (≥ 2.1.139, workspace trusted, hooks bật) là backstop tầng
harness: sau mỗi turn một checker nhỏ đọc transcript, điều kiện chưa thỏa thì tự nổ
turn mới. Dùng đúng cách với feature-loop:

**Khi nào — ba thời điểm, đều là lượt bạn đã có sẵn:** (1) lời mời **Cổng Đáng** của ô — dán cùng câu trả lời (bước thiết kế không còn câu xin duyệt); (2) khi **duyệt Cổng Phạm vi** — thẻ Cổng 1 in sẵn dòng goal ngay dưới dòng lệnh duyệt; (3) khi **duyệt Gate 1.5** (T3). Vì sao nhiều lần: khuôn goal coi «dừng ở một cổng có tên» là hoàn thành, nên goal kết ở mỗi cổng và đoạn máy sau cổng cần vũ trang lại. **Làn V T2 không chạm UI:** không có cổng ở giữa, lần dán ở Cổng Đáng là lần duy nhất. **Vòng mở từ một câu mô tả** (không qua Cổng Đáng) → S0 chạy tới Cổng Phạm vi trong cùng lượt, không cần vũ trang.

**Combo rời-máy trọn bộ (phiên đang chạy model đắt cho phần thiết kế):** duyệt Gate 1 →
`/model opus` + `/effort high` (alias `opus` tự trỏ bản opus mới nhất — KHÔNG ghim model ID
có số version kẻo lỗi thời; đoạn máy S2→S4 không cần tier thiết kế nhưng giữ effort cao —
S3 tuần tự + điều phối S4 chạy model phiên; CLI chưa có `/effort` thì bỏ qua, effort mặc
định auto) → dán `/goal` theo template dưới → rời máy. Các vai agent-hóa được đã
ghim qua `feature_loop.models` (xem mục "Model theo giai đoạn" ngay dưới).

**Template (điền slug của bạn, dán thành 1 dòng — xuống dòng dưới đây chỉ để dễ đọc; bản runtime nằm ngay trong SKILL feature-loop mục Gate 1, bản thứ ba là hằng trong `scripts/gate-card.js` cho thẻ Cổng 1; ba bản được test P85 giữ khớp — so sau strip, 6 dòng):**

<!-- <<<GOAL-TEMPLATE -->
```
/goal Feature <slug>: coi là HOÀN THÀNH chỉ khi transcript cho thấy phiên chính
đã trình thẻ Cổng Bằng chứng của vòng <slug>, hoặc (làn V) đã mở PR ở S5, hoặc đã dừng
ở một cổng có tên — Cổng Phạm vi, Gate 1.5, trần 3 round, dừng-vá, DỪNG-lỗi có tên.
Lượt BLOCKED vì hạ tầng chưa thử lại cùng round = CHƯA hoàn thành: máy thử lại, không hỏi.
Chỉ neo vào việc phiên đã trình trong transcript, không neo vào trạng thái tệp. Hoặc dừng
sau 15 turns.
```
<!-- GOAL-TEMPLATE>>> -->

**Vì sao template viết như vậy:** checker của `/goal` đọc *transcript*, không đọc file —
nên điều kiện neo vào việc phiên đã TRÌNH (thẻ Cổng Bằng chứng, hoặc dừng ở một cổng có tên),
không neo vào trạng thái tệp: làn V đưa hợp đồng sang `machine-cleared`, nên mệnh lệnh cũ
«set status: verified» không bao giờ thoả và Stop hook kẹt (đo 22/09). Lượt BLOCKED vì hạ
tầng KHÔNG phải điểm dừng: `s4-args` đánh số nó CÙNG round và máy thử lại một lần; khuôn cũ
coi BLOCKED là hoàn thành và ép phiên dựng lối cho người chọn đúng lúc luật S4 bảo tự chạy lại
(crm 23/09, một lượt gọi người ngoài thiết kế — hồ sơ `ha-tang-khong-dot-luot`). «15 turns» là
lối thoát để không đốt token vô ích.

**Giới hạn cứng:**
- **KHÔNG BAO GIỜ đặt goal tới `signed-off`.** Hook của kit chặn agent tự điền chữ
  ký (đúng thiết kế) → điều kiện không bao giờ thỏa bằng máy → spin đốt token tới
  bound. Gate 2 là việc của người.
- `/goal` **không thay grader**: checker chỉ trả lời "chạy tiếp không"; S4 verify
  (fresh agents + evals máy + hook) mới là chấm thật — doer≠grader giữ nguyên.
- Thẻ Cổng Bằng chứng đã trình, hoặc (làn V) PR đã mở ở S5 → goal tự thỏa và tắt; thẻ thì quay lại duyệt Gate 2 bằng mắt người như thường, làn V thì cửa veto vẫn mở, không cần duyệt.

**Phạm vi runtime:** Claude Code ≥ 2.1.139 có `/goal` native. Dùng đúng khuôn trên —
đích là việc phiên đã TRÌNH (thẻ Cổng Bằng chứng · PR mở ở S5 của làn V · một cổng có
tên); **không bao giờ** đặt goal tới `signed-off`. `/goal` là bộ kiểm tra tiếp tục/dừng, không thay grader và
không tự cấp chữ ký Gate 2. Kit không phụ thuộc: không dùng `/goal` thì mọi thứ
chạy y nguyên.

## Model theo giai đoạn (feature_loop.models) (1.11.2)

Một feature đi qua nhiều loại việc: **thiết kế** (S1 brainstorm, S2 plan — giải-không-gian
mở, sai số compound xuống dưới), **săn bug** (S4 finder — recall, không có lưới đỡ),
**thực thi + chấm scoped** (S3 coding, judge, ui — có lưới: verify per-task + S4 re-grade +
majority + người ở Gate 2), và **cơ học** (machine chạy lệnh, scribe chép log). Nguyên tắc
xếp model: **đắt nhất nơi không-có-lưới và sai số compound · vừa nơi có lưới · rẻ nơi cơ học.**

Bảng route mặc định của kit **đã encode sẵn** nguyên tắc này — machine/scribe→haiku,
ui/judge/refute/baseline/provenance/synthesize→sonnet — và **chỉ 2 vai kế thừa model
phiên**: `finder` (S4 bug-recall) và `executor` (S3 nhánh song song). Muốn ghim khác
mặc định, khai trong `_acceptance/config.yaml`:

```yaml
feature_loop:
  models:
    finder: opus      # S4 bug-recall — không kế thừa model phiên nữa
    executor: opus    # S3 nhánh song song (muốn rẻ hơn: sonnet)
```

Vai nhận override: `machine · ui · judge · finder · refute · baseline · provenance ·
scribe · synthesize` (S4 verify) + `executor` (S3 execute). Giá trị `session` = kế thừa
model phiên (mặc định của `finder`/`executor`).

**⚠ Alias model:** harness CHỈ nhận **tier alias** — `sonnet` · `opus` · `haiku` · `fable`
— alias tự trỏ bản mới nhất của tier đó. Chuỗi có số version hoặc model ID đầy đủ (kiểu
`claude-opus-5`, `sonnet-5`) bị harness **từ chối** khi spawn agent. Luôn dùng alias trần.

**Giới hạn phạm vi:** pin `executor` chỉ cắn nhánh S3 **song song** (khi plan có ≥2 task
`independent`). S3 **tuần tự** (đường mặc định) code ngay trong main loop = **model phiên** —
config không với tới; muốn đổi phải đổi ca model tại Gate 1 (xem mục /goal ở trên).

## Round tiết kiệm — carry-forward P1/P2/P3 (1.12.0)

Kiểm chứng trên 147 round S4 thật (07/2026): **50% số round là "xanh-nối-xanh"** — staleness
guard fire vì merge trực giao của feature anh em, toàn bộ dàn máy chạy lại và không phát hiện
gì mới, median 22 phút/round. Đợt 5 thu hẹp **phạm vi tính lại** mà không hạ chuẩn niềm tin:
mọi carry-forward ghi rõ nguồn round trong report + run-log; hook/CI giữ nguyên luật.

| Cơ chế | Khi nào | Làm gì |
|---|---|---|
| **P1 — delta staleness** | Round staleness (report trước PASS-family + có `verified_commit`) | Eval máy/ui khai `paths: [glob]` trong evals.yaml mà delta không chạm + round trước xanh → **không chạy lại**; block report ghi `carried_from_round: <N>` + run_id gốc. Bộ test chạy lại, trừ khoá khai `suite_paths` (mục dưới). Thiếu `paths` → eval luôn chạy (an toàn). Round fix sau REJECT → full re-run. |
| **P2 — baseline một lần** | Mọi round | `sha256(evals.yaml)` trùng dòng `kind:"baseline"` cuối trong run-log → **không đo lại A/B baseline** (tín hiệu "eval có phân biệt" là thuộc tính của eval+code, không đổi theo re-pin); Analyst carry từ round gốc. |
| **P3 — memo judge panel** | Mọi round ≥2 | `sha256(question + inputs)` trùng dòng `kind:"panel"` cuối → **không chấm lại 3 judge**; panel giữ nguyên đề xuất + ghi "carried từ round N". Item UNCERTAIN chờ chữ ký người cũng carried — câu trả lời ở Gate 2, không ở máy. |

Sổ memo duy nhất là `run-log.jsonl` (dòng `kind:"panel"` / `kind:"baseline"` — không có
`run_id` nên hook/recheck bỏ qua an toàn; dòng eval carried mang run_id GỐC đã có trong log
→ đối chiếu pass tự nhiên). **Lưới chống rỗng:** round mà mọi thứ đều carried + suite rỗng →
BLOCKED, không bao giờ PASS chay. Card Gate 2 phải trình rõ round này carry gì.

### Ba khai báo để lượt chấm không chạy lại điều đã biết (hồ sơ luot-cham-khong-chay-lai-dieu-da-biet)

Cả ba đều tuỳ chọn. Kho không khai gì thì args và lượt chấm giống bản trước từng byte (ca LC7).

- **`feature_loop.suite_paths`** — danh sách dòng `"<khoá bộ test> <glob>"`, một glob mỗi dòng, khoá phải có trong
  `suite_keys`. Khoá có khai được **mang sang** (lệnh không chạy, dòng `SUITE-…` ghi `run_id` gốc + `carried_from_round`,
  bảng điều kiện ghi hàng `lenh` `mang-sang`) khi đủ sáu điều kiện: (1) khoá có ít nhất một glob; (2) lượt có mốc mang sang —
  `s4-args` tự tính từ `run-log.jsonl`, không cần khai (`--no-carry` tắt); (3) lượt trước có dòng `SUITE-…` của đúng lệnh ấy, mã 0, không `cannot_run`,
  `run_id` đúng hình, mọi dòng lượt trước cùng một sha; (4) không tệp nào của `git diff <anchor>..HEAD` khớp glob của khoá
  — trừ ĐÚNG hai tệp lượt chấm tự ghi (`run-log.jsonl`, `evidence-report.md` của hồ sơ đang chấm), tệp hồ sơ khác vẫn tính;
  (5) `_acceptance/config.yaml` không đổi; (6) cây không có thay đổi chưa commit (trừ hai tệp ấy). Thiếu điều kiện nào thì
  khoá chạy lại và `s4-args` in `<khoá> không mang sang — <lý do>`. Chuỗi nhiều lượt luôn trỏ lượt nơi bộ test thật sự chạy.
  Giới hạn: glob thiếu một tệp mà bộ test thật sự đọc thì lượt mang xanh cũ sang — lưới là CI chạy trọn bộ test trên PR.
  Kho kit khai `**` cho mọi khoá (chỉ lượt mà lần sửa duy nhất là hai tệp lượt chấm tự ghi mới mang sang).
- **`feature_loop.suites_after_evals: true`** — chuỗi lệnh bộ test chỉ mở sau khi nhánh lệnh eval xong; một lệnh eval đỏ
  (không tính `cannot_run`) thì không lệnh bộ test nào chạy: lượt REJECT, run-log có một dòng `kind: suite-bo-qua`
  (`evals_do`, `lenh`), bảng điều kiện ghi hàng `lenh` `khong-chay`. Giá: lượt xanh dài thêm đúng thời gian nhánh eval.
  Vắng hay `false` → hai nhánh chạy đồng thời như cũ; giá trị khác → `s4-args` dừng có tên.
- **`carry_inputs: [<glob> | git:<ref>]`** trên một eval `test`/`script` trong `evals.yaml` — eval mang sang theo **băm
  đầu vào**, không theo `paths`: sha256 của phiên bản Node · lệnh đã giải · khối định nghĩa eval · chữ tiêu chí · mỗi tệp
  khớp glob kèm blob nội dung trên đĩa · mỗi `git:<ref>` kèm sha đã giải. Nguồn = dòng mới nhất của chính hồ sơ nơi eval
  chạy thật với cùng băm, mã đúng mong đợi, không `cannot_run`, **không quá 7 ngày** — phép đo dài chạy lại ít nhất mỗi
  tuần. Không phụ thuộc mốc mang sang; `--no-carry` tắt; ref không giải được → chạy lại, lý do có tên. Dòng eval chạy thật
  ghi `carry_inputs_hash`. Giới hạn: phép đo phụ thuộc thứ ngoài tệp đã khai và ngoài phiên bản Node thì mang xanh cũ sang
  — lưới là làn ghim lại, nơi eval máy luôn chạy thật.

### Bộ test chạy lâu (khoá `feature_loop.suite_long_running`, hồ sơ bo-bai-chung-khai-duoc-lenh-dai)

Khi nào cần: một khoá bộ test của `suite_keys` chạy quá khoảng 9 phút. Công cụ chạy lệnh của tác tử chấm cắt lệnh ở 10
phút, nên lệnh ấy bị đẩy sang nền rồi quá hạn chờ, và lượt chấm BLOCKED vì hạ tầng chứ không vì vật. Khai một lần trong
`_acceptance/config.yaml`, mỗi bộ bài một dòng `"<khoá bộ test> <phút>"` (số phút là thời lượng tối đa dự kiến, nguyên
1–240 — cùng khoảng với `long_running` của eval):

```yaml
feature_loop:
  suite_keys:
    - executors.test.e2e
  suite_long_running:
    - "executors.test.e2e 40"
```

Lượt chấm S4 chạy lệnh của khoá ấy theo **đường lệnh dài** (chạy nền, nhật ký ở `.acceptance-runs/<slug>/s4-lenh-dai/`,
chờ bằng lệnh máy sinh, quá số phút khai thì lệnh bị dừng và lượt ghi `cannot_run`) — vẫn một lần, vẫn đúng chỗ trong
chuỗi bộ test tuần tự, không chia mảnh. Lệnh bộ bài trùng lệnh của một eval khai `long_running` thì hạn chờ là số lớn
hơn của hai bên.

- **Khoá vắng** → mọi bộ bài đi đường thường; args và lượt chấm bằng hệt bản trước.
- **Khoá thuộc `feature_loop.suites_from_ci`** → bộ bài ấy không chạy trong lượt chấm: `s4-args` in một dòng rồi bỏ qua.
- **Khoá không có trong `suite_keys`** → `s4-args` cảnh báo một dòng nêu tên khoá rồi bỏ qua (cùng lệ `suite_paths`) —
  bộ bài gõ sai tên vẫn đi đường thường, đọc stderr của `s4-args` để thấy.
- **Giá trị sai** (thiếu phút, thừa chữ, không nguyên, ngoài 1–240) hay **một khoá khai hai lần** → `s4-args` dừng mã 2,
  thông điệp nêu `feature_loop.suite_long_running` và nguyên văn dòng, không sinh tệp args.
- **Làn ghim lại không đổi:** nó chạy bộ bài không qua công cụ có trần 10 phút nên không đọc khoá này; trần của làn là
  `feature_loop.repin_budget_min`.

### Bộ test đọc từ CI (khoá `feature_loop.suites_from_ci`, hồ sơ bo-test-doc-tu-ci)

Kho khai khoá thì lượt chấm S4 **không chạy** các khoá bộ test đã khai tại máy: `s4-args.mjs` rút chúng khỏi
`suiteCommands` và ghi chúng vào `suitesFromCi` của args. CI của PR chạy chúng song song với lượt chấm. Khối `DOC-CI` của
skill feature-loop đặt hai lệnh:

- **cuối S3** — `pr-san-sang.mjs --cuoi-s3`: đẩy nhánh; nhánh chưa có PR thì mở PR **nháp** (chủ kho chọn nháp ở Cổng
  Phạm vi); đã có PR thì chỉ đẩy, không đổi trạng thái nháp. Bước PR sẵn sàng ở Cổng Bằng chứng giữ như cũ.
- **sau lượt chấm**, ngoài khoá `s4` của đợt — `doc-ci.mjs --write --cho 30`: tìm lượt CI **đã xong mới nhất** trên đúng
  sha `verified_commit` của báo cáo (lọc sha ở phía doc-ci, không tin bộ lọc của gh; khai `suites_from_ci_workflow` thì chỉ
  đọc workflow ấy), đọc kết luận **từng ô** khớp mẫu của từng khoá — không đọc kết luận cả lượt, vì ô `gate` đỏ chờ ký không
  phải bộ test đỏ. Ghi một dòng `SUITE-<khoá>` mỗi khoá vào run-log (`run_id: ci-<id lượt>-<khoá>`, `ci_run_id`), khối «Bộ
  test đọc từ CI» và `ci_run: <id> <sha>` vào báo cáo. Chạy lại không nhân đôi. Bước này **chỉ hạ** phán quyết: ô đỏ →
  REJECT; ô bị bỏ qua, huỷ hay mẫu không khớp ô nào → BLOCKED.

Mã thoát của `doc-ci.mjs`: 0 xanh · 1 đỏ · 2 dùng sai, khoá vắng, hay phiên còn giữ khoá `s4` của đợt · 3 lượt CI trên
đúng commit chưa xong (không ghi byte nào) · 4 ô không đọc được (có ghi), hoặc sha lượt chấm chưa lên PR — không có lượt
nào và sha không phải đầu nhánh của PR (không ghi). Hai lần thoát 3 liền → BLOCKED hạ tầng, gọi người.

Dòng khai: `"<khoá đầy đủ> <mẫu tên job>"`, tách ở khoảng trắng đầu; `*` là đại diện duy nhất, mọi ký tự khác so nguyên
văn. Một khoá khai nhiều mẫu thì mọi mẫu phải khớp ≥ 1 ô và mọi ô khớp phải xanh. Khoá phải có trong `suite_keys`; khai sai
khuôn → `s4-args` dừng có tên trước khi ghi tệp.

Thẻ Cổng Bằng chứng và bước máy đã thông (`khong-can-nguoi.mjs`) dùng chung một bộ đọc (`doc-ci-trang-thai.cjs`): hồ sơ
đang trình ký chưa có `ci_run` trên đúng `verified_commit` thì thẻ thoát 2 `gate-card: chờ lượt CI — …` và máy không
thông. Màu dòng bộ test trên thẻ suy từ mã thoát các dòng `SUITE-` mang mã lượt ấy trong run-log, không từ sự có mặt của
`ci_run`. Kho không khai khoá (hay khai danh sách rỗng): args, lượt chấm, thẻ và bước máy đã thông như bản trước từng byte.

Chốt chỉ áp cho lượt chấm đã thật sự rút bộ test: lượt chấm khi khoá bật ghi một dòng `kind: suites-from-ci` (các khoá đã
rút) vào run-log. Hồ sơ chấm trước khi kho bật khoá — bộ test đã chạy tại máy, run-log không có dòng ấy trên
`verified_commit`, chưa có `ci_run` — đi đường đọc cũ: thẻ dựng như thường kèm dòng «Bộ test đọc từ CI: không áp · lượt
chấm trên <sha7> chạy bộ test tại máy», máy thông như trước; không phải chấm lại khi nâng kit.

Kho kit bật khoá cho chính nó: mười khoá đọc từ CI, `kiem_ban_cai_moc` ở lại máy (CI không có ô tương ứng); ba mảnh
`scripts_mjs` tại máy ứng với bảy ô `tests · scripts mjs */7` — mỗi khoá đòi cả bảy ô xanh. Giới hạn: GitHub hỏng thì vòng
BLOCKED, không tự rơi về chạy tại máy — đường lui là gỡ khối khoá. Làn ghim lại và đường nền vẫn chạy bộ test tại máy.

## Skill ux-ui-craft — design engineer trong kit (1.12.0 → 1.17.0)

Từ 1.12.0, plugin acceptance-gate ship kèm skill `ux-ui-craft` (`skills/ux-ui-craft/`):
kỷ luật design-engineer cho MỌI task chạm UI. **Không cần gọi** — skill tự kích hoạt khi
task tạo/sửa thứ người dùng nhìn thấy, kể cả ask mơ hồ ("làm đẹp hơn") và tiếng Việt.
Đã kiểm chứng blind A/B trên bề mặt sản phẩm thật: thắng 3/4 test case; giá trị lặp lại
được rõ nhất là **gate Type budget** — không skill, model trôi 11-15 cỡ chữ (5/5 lần đo);
có skill → 6-7 cỡ, đếm bằng getComputedStyle trên artifact render. Từ 1.15.0 có thêm
gate **Alignment budget** cho bố cục, cùng nguyên tắc: đếm trên bản render, báo ô tệ nhất.

| Trong kit | Skill làm gì |
|---|---|
| S1-D (nghi thức design-pass) | **System mode**: bám token của design system repo (không hex/webfont mới); **Prototype mode**: quyết định nằm trong control bấm được, done = ma trận state × theme × viewport được capture — khớp chuẩn design-of-record; khai nấc ngữ cảnh (`context:` 3 nấc — `standalone` cần cảnh ngữ-cảnh hoặc descope có tên trước Cổng 1) |
| Review UI có sẵn | **Audit mode** (1.13.0): đo trước phán sau — chạy gate table trên bản render, findings chia 3 sổ (defect đo được / drift đếm được / taste dán nhãn), kèm "cái gì phải giữ lại" |
| Form / wizard / connector | **guidance-craft** (1.14.0): helper-text chỉ đường cho giá trị ngoài hệ thống (API key lấy ở đâu, shape mẫu), error = what + why + nút bấm kế tiếp; **Access-per-contract**: mỗi noun quen (player, table, wizard…) kèm ARIA pattern chuẩn, walk present/descoped như control thường |
| Màn nhiều vùng / "bố cục loạn" | **layout-craft** (1.15.0): khai grid cùng token (≤3-4 container width, MỘT hệ gutter, indent 1 bước) + chọn archetype theo job (focus flow · two-seat split · master–detail · dashboard grid · full-bleed · prose spine) + phép thử tận-dụng-desktop; kèm **gate Alignment budget** đếm được — mép trái các block dùng lại ≈≤8-10 đường đã khai/màn desktop, mép lẻ không khai báo = lệch hàng. Đo trên bản render (getBoundingClientRect, cụm ±3px). Hiệu chuẩn trên bề mặt thật: trang bị chê "loạn" đo 37 đường/23 mép lẻ, shell kỷ luật 6/1 |

Chi phí thực đo: +10-35% token/lần chạy — đáng trên surface mới, wizard, settings,
trang khách; với micro-edit (đổi 1 label) cứ nói "bỏ qua ux-ui-craft". Version skill nằm
trong frontmatter `SKILL.md` (`version:`); nguồn phát triển + eval harness bảo trì ngoài
kit, đổ về qua release có test đầy đủ.

**1.17 — Layout Contract + máy đo layout (skill 1.4.0).** Skill buộc
viết "bản vẽ" trước màn hình đầu tiên: khối `:root` (`--container-*` / `--gutter` /
`--space-*` 3 cấp tăng dần) + named grid lines + sitemap ≤10 dòng; code chỉ được tiêu
`var()`. Máy đo `skills/ux-ui-craft/scripts/measure_layout.js` chạy trong browser thật
(Playwright / console — jsdom không có layout) đếm đường canh lề, singleton, container
widths, gap lệch scale — trả evidence JSON (`run_id`/`verdict`/`exit_code`, chuẩn
evidence của kit). Gate mới **Structure–space coherence**: khoảng cách giữa 2 block phải
đúng cấp với khoảng cách trong sitemap, ngân sách lệch = 0. Cùng đợt đó, rule
**layout-token-only** (BLOCK raw px/rem trong margin/padding/gap/inset/top/right/bottom/
left + Tailwind `mt-[13px]` ngoài tầng token) được đưa vào máy đo design của kit.

## Công tắc coverage CT-S — chống sót AC (feature-loop 1.13.0 · acceptance-gate 1.16.0)

Kit vốn **dày ở verify, mỏng ở discovery**: S4 có fan-out evals + judge panel + adversarial
review, nhưng bộ AC đầu vào sinh từ brainstorm tự do — AC bị sót thì S4 dày mấy cũng không
cứu (máy chỉ chấm được thứ đã viết ra). CT-S cân lại đầu vào bằng skill
`morphological-scan` (plugin acceptance-gate ≥ 1.16): quét không gian AC theo Zwicky box
— chọn trục (First Principles) → quét MECE từng trục, bắt buộc nêu *thước CE* = nguồn đối
chiếu ("đủ" phải kiểm được: bug history, user journey, spec…) → cắt Pareto Core/Later/Never.

Chống bỏ-qua-thầm-lặng bằng đảo mặc định + 3 lớp:

| Lớp | Cơ chế |
|---|---|
| Kích hoạt | CT-S bật ⟺ tier T2/T3 (máy-derive ở S0, zero phán đoán ngữ nghĩa). Bỏ quét phải append entry `descope` — bỏ im lặng là vi phạm |
| Structural slot | Contract PHẢI có section `## Coverage` (trục + thước CE, hoặc 1 dòng skip trỏ entry) — thiếu thì chưa vào được Gate 1 |
| Card render | Card Cổng 1 hiện khối "Độ phủ AC" + cờ vàng khi thiếu section hoặc trục còn `[CE chưa kiểm chứng]` |

Máy chỉ enforce **có mặt + truy vết được**; "đủ thật hay chưa" là việc human soi ở Gate 1 —
cùng phân công máy/người như judgment eval. Workspace cũ (contract trước 1.13) → cờ vàng
trên card, không chặn resume, không bắt migrate. Output scan map thẳng vào artifact:
Core → AC (cỡ theo khối `CAT-LUOT-CO` của skill cắt lượt: mục tiêu 8–10 · cho phép tới 12 · từ 13 —
từ 13 tách thành nhiều vòng hoặc ghi dòng sổ `giữ cỡ — <lý do>`; thẻ Cổng 1 chặn hợp đồng `draft` từ 13
tiêu chí không dòng ấy) · Later/Never → Out of scope + entry
`descope` · trục + thước CE → `## Coverage`. Preset sẵn trong skill: entity-feature,
test-matrix, content-matrix, benchmark, risk-premortem, metrics-tree — giá trị trục đứng
hai chân: chân sản phẩm từ Product Context per-repo (CLAUDE.md `## Product Context` → đào
repo → hỏi user; repo mới tinh đi thẳng nấc hỏi) + chân ngành bắt buộc (preset + đối chiếu
chuẩn/sản phẩm thật có tên — nguồn sinh chính khi repo mới, ứng viên chờ người gật/cắt).
Chân ngành có **thang nguồn riêng** (biết chắc tên → web-search tìm+xác minh tên → neo
chuẩn/cận-kề CÓ TÊN + hạ `[GIẢ ĐỊNH: chưa có chuẩn ngành]`): không được dừng ở "không biết
ngành" mà bỏ, cũng không bịa tên. Repo mới chưa có thước CE nội bộ (spec/bug/analytics) thì
chính đối chiếu ngành làm thước, coverage là "đủ-để-bắt-đầu" — dữ liệu thật đầu tiên đưa
ngược vào trục (đóng vòng).

## Đường nền hạ tầng và cửa cho thước (2.16 · hồ sơ thuoc-co-cua)

**Đường nền hạ tầng — đầu S1, trước khi vòng viết tệp nào.** `feature-loop/scripts/duong-nen.mjs`
chạy nền, không LLM, bốn chân: từ đầu của mọi lệnh executor có trên máy · các lệnh suite chạy
một lần, lần lượt, rồi cây còn sạch · lưới trước-merge chạy như CI (có base, không thu phạm vi
theo slug) · ba bản bộ máy (chép trong repo · plugin cache · bản đang chạy). Kết quả vào
`_acceptance/<slug>/duong-nen.md` và khối «Nền hạ tầng» trên thẻ Cổng Phạm vi. Đỏ ở đây theo
định nghĩa không phải lỗi của vòng: máy tự gỡ thứ gỡ được, thứ chỉ người gỡ được gom một lần
vào lời mời cổng. Vòng soạn S1 song song với nền nên nền thấy cả tệp của chính vòng: tệp mang
slug (`_acceptance/<slug>/…`, spec/plan theo khuôn tên, thư mục mới tên slug), `_acceptance/config.yaml`
và `VIOLATION [<slug>]` của chính hồ sơ vào mục **Dòng vàng** — có tên trên thẻ, không lật nền, không
phải lý do chạy lại (2.31 · hồ sơ nen-khong-tinh-tep-cua-vong). Khuôn tệp, khuôn dòng đỏ và dòng vàng:
`skills/acceptance/references/duong-nen-template.md`.

**Trong lượt chấm:** lệnh eval tự khai `status: not-run` không bị thi hành (bộ sinh args dùng
cùng hàm của `lib/evidence-core.cjs` với làn ghim lại), báo cáo nói ra chúng bằng một dòng; các
lệnh suite chạy lần lượt, lệnh eval vẫn song song.

**Cửa cho thước.** `feature-loop/scripts/thuoc-vat.mjs` xếp mỗi tệp đổi vào một lớp (ngoài ·
thước · hồ sơ · vật, bằng `feature-loop/scripts/lib/phan-loai.mjs` — cùng tập mẫu với vùng vật
của bộ sinh args) và đếm **nhát sửa thước**: commit sau mốc `implemented` chỉ chạm phép đo.
Commit S3 trước mốc không bao giờ bị đếm; commit chạm cả vật lẫn thước là «lẫn». Từ 3 nhát,
`s4-args.mjs` thoát mã 4 và không sinh args — ba lối: khai giới hạn có tên · đổi cách đo · mở
vòng có chủ ngữ là thước (một dòng lệnh in sẵn). Người chọn lối một hoặc hai → dòng sổ
`revisit` mở đầu `trần thước — ` được commit, mốc đếm dời tới đó. Sau mỗi lượt chấm,
`thuoc-vat.mjs --write` nối một dòng đếm vào run-log; thẻ Cổng Bằng chứng in nó thành một dòng
«vật · thước · nhát». `--giua-hai-luot` liệt kê tệp thước đổi giữa hai lượt chấm theo sha của
run-log — script, không làn LLM nào soi hồ sơ.

## Gap-probe S1 — phản biện context sạch (feature-loop 1.14.0 · acceptance-gate 1.18.0)

CT-S quét *không gian* AC (liệt kê có hệ thống); gap-probe bổ khuyết chiều còn
lại: **đối kháng trên bản nháp cuối** ngay trước điểm cam kết Gate 1 — chỗ
sửa-trên-giấy rẻ nhất. Cuối S1 (T2/T3), một subagent context sạch (doer ≠
grader) nhận đúng 4 file — design doc, contract, evals, ledger; không hội
thoại, không code — và câu hỏi giả-định-sẵn-thiếu-sót, trả tối đa 5 finding
(mỗi cái bắt buộc kịch bản fail + thước đo, thiếu = loại; cross-check AC↔eval,
GWT đo được, trục Coverage có AC), hoặc verdict `clean` — escape hatch tường
minh chống chế-lỗ-để-thỏa-giả-định. Main loop định đoạt one-pass (P0 = sửa
artifact ngay hoặc `human-gate1`, không im lặng; không re-probe — code đã có 3
round S4), ghi `_acceptance/<slug>/gap-probe.md`; card Cổng 1 render khối
"Phản biện context sạch" + cờ vàng khi vắng/probe-failed — backward-tolerant:
workspace cũ không bắt migrate, bỏ chủ động = entry `descope` bắt đầu
`"bỏ gap-probe"` (dấu vết hiện trên thẻ). Không thêm pre-mortem lens riêng cho
T3 — preset `risk-premortem` của morphological-scan đã phủ. Spec:
`docs/superpowers/specs/2026-07-23-s1-gap-probe-design.md`.

## Vào phiên bằng /acceptance-gate:start (1.30.0)

Bước 0 của mọi phiên — mở Claude Code lên rồi *gõ gì đầu tiên* — vốn là
xổ số câu chữ: mỗi cách mở đầu ra một biến thể phiên, có phiên đọc đúng việc
đang chờ, có phiên tự chọn việc, có phiên hỏi lan man. `/acceptance-gate:start` thay câu tự do
bằng một nghi thức: **người gõ một lệnh — máy nhìn quanh xưởng — người chọn
một chữ cái — bàn giao**.

Thẻ trình đúng ba nhóm, theo thứ tự ưu tiên:

| Nhóm | Nghĩa |
|---|---|
| Chờ chữ ký của anh | Các cổng đang đợi người quyết — cổng chờ lâu nhất lên đầu |
| Đang dở | Các vòng đang giữa chừng — mỗi vòng một dòng: người dùng sẽ được gì + bước kế |
| Bắt đầu việc mới | Đúng ba lối: ý mơ hồ → buổi khai thác; việc rõ → `/feature-loop:feature-loop`; việc vặt miễn T1 → sửa thẳng |

Người chọn một dòng là lệnh bàn giao sang nghi thức đích (thẻ cổng, vòng lặp,
hay buổi khai thác) — lệnh **không tự làm nội dung**, không đọc/ghi file sản
phẩm; phần phân loại nằm trong bộ quét `scripts/start-scan.mjs` (chỉ-đọc).
Thẻ nói luôn bản đồ sản phẩm đang mới hay đã lệch, để người biết mình đang
nhìn bức tranh nào. Chọn tiếp một vòng dở khi cây làm việc đang bẩn
hay dùng chung → lệnh nhắc mở worktree/phiên riêng trước.

Đây là thao tác cổng người thứ sáu: khoá model-invocation ở CẢ HAI harness
(cùng lý do ADR 0002) — nghi thức vào phiên là của người; model tự gọi giữa
chừng chỉ tạo nhiễu định hướng lại, đúng loại biến thể lệnh này sinh ra để
diệt.

## Bản đồ sản phẩm và phiên nghiệm thu (1.31.0)

Trước bản này, câu "đội đang làm gì, và những thứ đã giao có ăn thua không?"
chỉ trả lời được bằng cách mở từng thư mục hồ sơ ra đọc. Hai thứ mới lấp chỗ đó.

**`PRODUCT-MAP.md` ở gốc repo** — một trang, mở đầu bằng sơ đồ các chặng kèm số
việc thật ở mỗi chặng, rồi danh sách từng việc đang nằm đâu. Nó là **view máy
sinh**, không phải kho: mỗi lần một cổng người đóng lại, `/acceptance-gate:approve`, `/acceptance-gate:signoff`
và phiên nghiệm thu vẽ lại nó và đưa vào chính commit chữ ký. Không ai sửa tay
bản đồ; muốn bản đồ khác thì sửa hồ sơ.

Vì nó máy sinh, `acceptance-init` xếp nó vào `risk_tiers.t1_skip_globs` — bắt
một view tự sinh phải đi qua cổng nghiệm thu là bắt người ký một thứ máy vừa
viết. Đổi lại, CI chạy `product-map.mjs --root . --check`: bản đồ lệch với hồ
sơ, hay biến mất, thì đỏ. Đó là cổng canh duy nhất của miễn trừ này — lý do và
đánh đổi ghi ở [ADR 0007](docs/adr/0007-product-map-t1-exemption.md).

Repo dựng trước 1.31.0 không tự bật: các thân cổng đọc `t1_skip_globs`, không
thấy `PRODUCT-MAP.md` thì **bỏ qua** bước vẽ lại và in hai dòng chỉ cách bật.
Không có bước này thì chính commit chữ ký làm bằng chứng cũ đi và merge kẹt.

**Kho cài plugin `roadmap`** (hồ sơ kho-moi-cai-goi-road-map): chạy `/acceptance-gate:acceptance-init` (an toàn trên kho
đã có cấu hình) — bước 5d làm sẵn mọi việc dưới đây: tệp `docs/plan/lo-trinh.json` rỗng đúng khuôn, khoá, miễn trừ,
bản chép CI, trang. Chỉ khi `.claude/settings.json` của kho bật `roadmap`; kho không cài plugin thì không đổi byte nào.

**Kho cam kết có lộ trình — chặn mở việc ngoài kế hoạch** (hồ sơ kho-cam-ket-co-lo-trinh, nấc 4 + nấc 3 của ADR 0025).
Mặc định TẮT. Kho bật bằng hai điều kiện cùng lúc: plugin `roadmap` cài cho cả đội (`--scope project`, tức bật ở
`.claude/settings.json` — `settings.local.json` và phạm vi người dùng không tính) và một dòng `chan: true` (khoá `lo_trinh.chan`) trong khối
`lo_trinh:` của `_acceptance/config.yaml`. Khi bật: (1) ghi `contract.md` hay `opportunity.md` mở một hồ sơ MỚI không thuộc
hàng nào bị chặn lúc ghi, thông điệp nêu hai lối — mở từ một hàng, hoặc để máy thêm hàng; (2) lưới trước-merge chặn hồ sơ
mới không thuộc hàng nào trong diff của PR; (3) mở vòng từ một câu mô tả thì feature-loop tự thêm một hàng mã = slug vào
tệp lộ trình đầu tiên (khối `S0-THEM-HANG`). Hồ sơ đã có từ trước không bị chấm. Tắt: đặt `chan: false` hoặc xoá dòng —
hết chặn ngay. Giá trị khác `true`/`false` thì bị từ chối có tên. Giới hạn: tệp ghi bằng dòng lệnh (Bash) và
`ACCEPTANCE_GATE_BYPASS` né được kiểm lúc ghi — lưới trước-merge bắt lúc gộp; lưới không có `--base` chỉ in một dòng
`NOTE … NOT ENFORCED`; hai phiên cùng thêm hàng một lúc có thể mất một hàng (đọc-sửa-ghi không khoá).

**Lộ trình cạnh bản đồ (hồ sơ viec-ke-theo-plan)** — kho tự viết một tệp ý định JSON (khuôn
`skills/acceptance/references/lo-trinh-template.json`: mỗi hàng `ma` · `cau_giao` bắt buộc; `hang` ·
`vi_sao` · `dung_tren` · `slug` · `bat_khi` · `trang_thai` · `gio_may` tuỳ chọn; khối `moc`, `da_bac`, `tu_vung`
cấp tệp; mọi trường khác là trường tự do của kho) rồi bật bằng hai dòng:

```yaml
lo_trinh:
  tep: docs/plan/lo-trinh.json
```

**Giờ máy trên lộ trình (hồ sơ lo-trinh-gio-may).** Khoá `gio_may` trên hàng là ước giờ máy chủ kho khai — một số giờ
dương hoặc cặp `[thấp, cao]`; sai dạng thì trang có cờ và hàng coi như chưa khai. Đường đọc-cũ: hàng thiếu khoá: máy tự ước
— theo luật (T2 4–7 · T3 7–10 · hàng nhóm `phat-hanh` là phần cắt bản 1,5–2), hoặc theo số đo khi kho đã có từ năm vòng
cùng hạng mang dòng `gio-may` — và trang đếm số hàng máy tự ước trong một dòng. Mốc cộng giờ máy các hàng chưa giao, cộng
gộp 1–1,5 mỗi hàng và cắt bản ở mốc phát hành; `ngay` của mốc đọc là MỤC TIÊU. `lo-trinh.mjs --xem` (lệnh xem bản đồ của plugin `roadmap`) in ngày bắt đầu và hoàn tất
dự kiến; `--mo-o` đóng băng dự báo vào `_acceptance/<slug>/du-bao.json`; bước đo vòng (khối `S4-DO-VONG` của feature-loop)
ghi giờ máy và token thật; `lo-trinh.mjs --do-lech` so dự báo đóng băng với ngày khép thật.

và thêm `LO-TRINH.html` vào `risk_tiers.t1_skip_globs` cạnh `PRODUCT-MAP.md` (cùng lý do: view máy
sinh, `--check` canh). Từ đó mỗi lần bản đồ được vẽ lại, `LO-TRINH.html` được vẽ cùng lượt — trạng
thái từng hàng suy từ hồ sơ, không gõ tay — và thẻ `/acceptance-gate:start` in ba dòng: hàng kế, hàng
trễ theo mốc, số hàng tin theo lời. Kho dùng chữ trạng thái riêng thì khai `tu_vung` để kit so được
lời tự khai với hồ sơ. Kit **không bao giờ ghi** vào tệp ý định. Kho không khai khoá thì không thấy
gì khác.

Trang đọc trong một phút (vòng `trang-lo-trinh-doc-mot-phut`): mở bằng một thẻ mỗi lộ trình — làm
tiếp (kèm lệnh mở chép được), số chỗ cần sửa trong kế hoạch, mốc kế tiếp và số ngày còn lại, tiến
độ — rồi mỗi lộ trình một mục: chỗ lệch bằng tiếng sản phẩm, việc còn mở, việc đã giao gập lại, dải
mốc. Hồ sơ không thuộc kế hoạch nào gập ở cuối trang, một lần. Trang tĩnh, tất định, đọc được trên
điện thoại; số ngày còn lại do một đoạn script nhỏ tính lúc xem, tắt script trang vẫn đủ.

Từ vòng `lo-trinh-tren-du-lieu-that` (chạy thử trên lộ trình OKR thật của crm):

- **So theo nhóm.** Lời tự khai so với hồ sơ theo ba nhóm — đã giao · đang làm · chưa làm — không
  theo từng chữ tên ô; «đã lên onehub» khớp cả «Đã giao» lẫn «Đã giao — chờ phiên nghiệm thu». Hàng
  khai slug mà kho không có hồ sơ đó, lời khai lại nói đã giao hay đang làm, được nêu tên và không
  bao giờ là hàng kế.
- **Nối hai chiều.** Ô cơ hội ghi `lo_trinh_ma: <mã>` (và `lo_trinh_tep` khi kho nhiều lộ trình) là
  hồ sơ nhận hàng đó: hàng không slug lấy trạng thái từ hồ sơ nhận nó, slug sai thì có cờ. Hồ sơ cũ
  không phải sửa.
- **Nhiều lộ trình.** `tep:` nhận một danh sách (`- docs/a.json` hoặc `[a, b]`); trang có một mục mỗi
  lộ trình, thẻ in từng lộ trình. Mã trùng giữa hai tệp thì gọi `<tệp>:<mã>`.
- **Mở việc từ hàng.** `/feature-loop:feature-loop <mã hàng>` (hoặc chọn «mở hàng kế» trên thẻ
  `/acceptance-gate:start`): hàng chưa có hồ sơ → máy dựng `opportunity.md` từ hàng (ngưỡng đề xuất
  từ `bat_khi` và ngày mốc) rồi dừng ở Cổng Đáng; hàng đã có hồ sơ → vào thẳng vòng đó.
- **Đường vào trang.** Thẻ `/acceptance-gate:start` luôn có một dòng mở `LO-TRINH.html`, `PRODUCT-MAP.md` trỏ sang
  trang, và thẻ cảnh báo khi kho khai lộ trình mà chưa bật bản đồ (khi đó bốn lệnh đóng cổng không
  vẽ lại trang).
- **Sửa tệp ý định bằng PR** làm trang lệch cho tới khi vẽ lại: CI của kho đỏ với đúng lệnh
  `node scripts/product-map.mjs --root .` — chạy lệnh đó trong cùng PR.

**Gộp nhánh chính không dừng ở hai tệp sinh — bật theo lựa chọn** (vòng `tep-sinh-khong-chan-gop`). `PRODUCT-MAP.md` và
`LO-TRINH.html` vẽ trọn từ nguồn, nên hai PR sửa hai nguồn khác nhau vẫn xung đột ở hai tệp ấy mỗi lần nhánh chính dời.
Kho nào muốn hết dừng thì khai hai dòng dưới vào `.gitattributes` và chạy dòng lệnh một lần trên MỖI bản clone (mọi
worktree của bản clone dùng chung cấu hình). Driver `true` giữ bản của nhánh đang đứng, nên git ghi hai tệp là đã gộp
sạch; bản ấy cũ so với nguồn vừa gộp — vẽ lại bằng `node scripts/product-map.mjs --root .` rồi commit, quên thì
`--check` đỏ đúng tệp lệch. Xung đột ở tệp nguồn (hồ sơ, tệp lộ trình) vẫn dừng như thường.
<!-- <<<GITATTR-TEP-SINH -->
```
PRODUCT-MAP.md merge=tep-sinh
LO-TRINH.html merge=tep-sinh
git config merge.tep-sinh.driver true
```
<!-- GITATTR-TEP-SINH>>> -->
Giới hạn: bản clone chưa chạy lệnh cấu hình gộp như hôm nay (git gặp driver chưa khai thì gộp văn bản); forge (GitHub) không
chạy driver của máy nên trên web PR vẫn báo xung đột ở hai tệp — cố ý, tín hiệu xung đột của forge không đổi; PR cắt
trước khi nhánh có hai dòng vẫn xung đột ở lần gộp đầu. Bật không bớt lần gộp lại khi nhánh chính dời, chỉ bớt phần gỡ tay.
Kho không khai thì không có gì đổi.

**Hai view rời git — PR thôi chạm chúng, bật theo lựa chọn** (vòng `tep-chung-khong-chan-gop`). Kho khai
`ban_do.ngoai_git: true` thì `PRODUCT-MAP.md` và `LO-TRINH.html` không còn được git theo dõi: bốn lệnh cổng vẫn vẽ lại tại
chỗ nhưng không đưa chúng vào commit, nên PR không còn xung đột ở hai tệp — cả ở máy lẫn trên web của forge — và lối gộp
không-trùng-tệp của gói điều phối dùng được. `--check` khi bật đo đúng vật của chế độ này: hai tệp không trong git, bị
`.gitignore` bỏ qua, và vẽ được từ nguồn; sửa hồ sơ mà không vẽ lại không làm đỏ. Bật bằng ba bước, trong MỘT PR:
<!-- <<<BAN-DO-NGOAI-GIT -->
```
printf 'PRODUCT-MAP.md\nLO-TRINH.html\n' >> .gitignore
git rm --cached -- PRODUCT-MAP.md LO-TRINH.html
printf 'ban_do:\n  ngoai_git: true\n' >> _acceptance/config.yaml
```
<!-- BAN-DO-NGOAI-GIT>>> -->
**Kho có bên đọc hai view qua git hay forge** (một trang đọc tệp qua GitHub, một workflow chạy khi tệp đổi — đo 21/11:
`crm-onehub` có cả hai) PHẢI khai thêm nhánh view và dán job sau gộp dưới đây trong CÙNG PR bật, rồi trỏ bên đọc sang
nhánh ấy; không thì bên đọc mất nguồn. Kho bật mà không khai nhánh view thì `--check` in một dòng cảnh báo. Job vẽ hai view
từ nhánh chính và đẩy chúng thành một commit lên nhánh view (không đổi nhánh chính; view không đổi thì không đẩy) — nhánh
view không được nằm trong luật khoá nhánh của kho:
<!-- <<<BAN-DO-NHANH-VE -->
```yaml
# _acceptance/config.yaml:   ban_do:  ngoai_git: true  ·  nhanh_ve: ban-do
# .github/workflows/ban-do.yml
on:
  push:
    branches: [main]          # nhánh mặc định của kho
permissions:
  contents: write
concurrency: { group: ban-do, cancel-in-progress: false }
jobs:
  ve:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with: { fetch-depth: 0 }
      - uses: actions/setup-node@v4
        with: { node-version-file: .nvmrc }
      - run: node scripts/product-map.mjs --root . --day-nhanh-ve   # bản chép của kho; không có thì đường gói
```
<!-- BAN-DO-NHANH-VE>>> -->
Giới hạn: PR mở trước lần bật vẫn vấp một lần (sửa ↔ xoá) ở lần gộp đầu; kho bật không còn đọc hai view trên web ở nhánh
chính — đọc ở nhánh view, hoặc vẽ tại chỗ.

Từ vòng `lo-trinh-cat-luot` (lát 2): **cắt lượt** — skill `/acceptance-gate:scope-slice` biến một bản phạm
vi (tệp markdown trong git, khuôn `skills/acceptance/references/pham-vi-template.md`) thành hàng và
chân trời của lộ trình, mỗi hàng mang `dot` và `phu`. Răng `scripts/cat-luot.mjs --pham-vi <tệp>
--lo-trinh <tệp>` chỉ đọc: mỗi mã ở đúng một chỗ cùng đợt, chân trời có lý do, hàng cùng đợt qua khuôn
và luật ngày/mốc; hàng cắt tay đời trước chỉ thành cảnh báo. `--nhip` in nhịp theo hạng đo từ hồ sơ đã
ký. Trang lộ trình in thêm dòng «bước kế» cho hàng có hồ sơ, suy từ ô bản đồ — không gõ tay `buoc_ke`.

Từ vòng `xuat-du-lieu-lo-trinh` (hàng X1): `LO-TRINH.html` mang thêm MỘT khối dữ liệu máy đọc
(`<script type="application/json" id="lo-trinh-du-lieu">`), vẽ cùng lượt với trang, từ cùng kết quả
phân tích. Bản chiếu ngoài kho — trang «Lộ trình» trong một công cụ của đội, trang chia sẻ — đọc khối
này thay vì tự tính trạng thái: mỗi hàng đã mang chữ trạng thái, nhóm tiến độ, hồ sơ nhận, cờ đã dịch;
việc duy nhất bản chiếu tự làm là so ngày mốc với hôm nay. Khuôn, cách rút khối và luật so ngày:
`skills/acceptance/references/lo-trinh-du-lieu.md`. Không tệp mới, không khoá cấu hình mới; người xem
trang không thấy gì khác.

Từ vòng `trang-ho-so-mot-viec` (hàng X2): `node scripts/evidence-page.js --root . --slug <slug>` vẽ
**trang hồ sơ một việc** — dải một phút (đã giao gì · vì sao · trạng thái + ngày · đã lên production chưa
· đo gì, khi nào · kết quả · chưa làm gì · ai quyết, cùng một dòng số cho chủ kho) rồi các mục gập: vì sao
làm · đã hứa · thiết kế · quyết định (lọc máy/người) · bằng chứng · tài nguyên từng lượt chấm · giới hạn và
ngoài hợp đồng · giao · giá trị. Mọi ô vẽ từ vật của hồ sơ qua `scripts/ho-so-tom-tat.cjs`, không gọi
model; tệp vắng thì ô in «chưa có — <tệp>». Khối dữ liệu lộ trình lên **phiên bản 2**: mỗi hàng có hồ sơ
mang cùng dải ở `tom_tat` (trang bản 1 vẫn đọc được). Câu giao in ra đã bỏ đúng một cặp «» bao trọn câu —
tệp kế hoạch của kho giữ nguyên.

**Phiên nghiệm thu (Cổng Giá trị)** — cổng người sau khi ship, cho những việc
đi từ một cơ hội đã quyết `build`/`iterate`. Cổng Bằng chứng hỏi "làm đúng thứ
đã hứa chưa?"; Cổng Giá trị hỏi "thứ đó có ăn thua không?". Nghi thức chép
nguyên văn ngưỡng đã chốt từ lúc mở vòng và **cấm sửa ngưỡng sau khi thấy số**,
thu điểm kín trước mọi thảo luận chung, rồi người — không phải agent — điền
`verdict`: `release`, `iterate`, hay `kill`. Kết quả `kill` là **thành công của
quy trình**: câu trả lời mua bằng giá một vòng dựng.

Kết quả phiên ghi vào `_acceptance/<slug>/uat-session.md`; `/acceptance-gate:start` và bản đồ
đọc nó để biết việc đã nghiệm thu hay còn chờ.

**Lái-thử Người-lạ (tiền trạm của phiên nghiệm thu)** — trước khi mời người
dự, một phiên máy ngữ-cảnh-trắng lái thử sản phẩm như người lạ và bàn giao
nhật-ký-vấp, để phiên nghiệm thu không cháy vì build vấp và phút của người chỉ
tiêu vào việc của người: phán giá trị. Nghi thức, hai ổ cắm vào vòng, và luật
dùng/không-dùng: [docs/reference/lai-thu-nguoi-la.md](docs/reference/lai-thu-nguoi-la.md).

## Cửa tín hiệu và gom nhóm (hồ sơ cua-tin-hieu-gom-nhom · hàng L3)

Mọi người gửi tín hiệu vào MỘT cửa của kho; phiên gom thành nhóm bằng tiếng sản phẩm; cắt lượt biến
nhóm thành hàng; người gửi thấy tín hiệu của mình đi tới đâu. Kho bật bằng một khối trong
`_acceptance/config.yaml` — không khai thì không gì đổi:

```yaml
tin_hieu:
  nguon: [<thư mục tín hiệu>, …]   # mỗi tín hiệu một tệp <id>.json
  gom: <thư mục bản gom>           # các tệp *.md trong git
```

- **Khuôn tín hiệu = khuôn yêu cầu của gói Điều phối** (một hộp thư): `{phien, loai, hang, noi_dung, luc}`,
  kiểm bằng chính `kiemYeuCau` của gói đó. Khuôn, loại được gom và khuôn bản gom:
  `skills/acceptance/references/tin-hieu-template.md`. Tín hiệu người KHÔNG đi vào thư mục yêu cầu của
  đợt — nó nằm ở nguồn kho khai.
- **Gom:** skill `gom-tin-hieu` — chính sách trục ở khối `GOM-TRUC` (`ket-qua`), chủ kho chốt một lần ở
  Cổng Đáng. Bản gom cũng là bản phạm vi: chuyển thẳng cho skill `cat-luot`.
- **Răng phủ:** `node scripts/tin-hieu.mjs --root . --rang` — mỗi tín hiệu gửi không sau mốc `den` ở đúng
  một chỗ; «đã phủ» chỉ trỏ hồ sơ đã giao; bản gom phải có trong git.
- **Đường đi:** `--duong [--id <id>]`; kho khai cả lộ trình thì khối dữ liệu của `LO-TRINH.html` mang khoá
  tuỳ chọn `tin_hieu` (tài liệu: `skills/acceptance/references/lo-trinh-du-lieu.md`, khối
  `LO-TRINH-DU-LIEU-TUY-CHON`).
- **CI chép tay:** bảy tệp của cửa trong danh sách chép (§5.3) chỉ cần khi kho khai `tin_hieu`.

## Cho một hồ sơ nghỉ (2.17 · hồ sơ ho-so-nghi)

Một hồ sơ đã ký đôi khi hứa một điều không còn kiểm lại được: kho nguồn của một
phần phụ thuộc biến mất, nhà cung cấp gỡ một mô hình, hoặc chính đội đã cố ý đổi
vật sau chữ ký. Cổng vẫn đòi ghim lại, và không ai ghim được. Lối ra **không**
phải sửa chữ ký cũ — chữ ký là sử liệu. Lối ra là cho hồ sơ **nghỉ**: một dòng
trong sổ quyết định, có tên người và một câu lý do.

**Chỉ hồ sơ ĐÃ CÓ CHỮ KÝ NGƯỜI mới nghỉ được.** «Nghỉ» là lối ra cho một lời hứa
đã ký nay không kiểm lại được; hồ sơ chưa ai ký thì chưa có lời hứa nào để cho
nghỉ — bác hoặc xếp lại nó ở tầng cơ hội. Hồ sơ «máy đã thông» (làn V, không chữ
ký) cũng vậy: ký trước, rồi mới nghỉ được.

Chạy ở gốc kho, thay bốn chỗ trong ngoặc nhọn:

<!-- <<<NGHI-LINE-RECIPE -->
```bash
L=_acceptance/<slug>/decisions.jsonl; { printf '{"id":"d-%s-%s",' "$(date -u +%Y%m%dT%H%M%SZ)" "$(( $(cat "$L" 2>/dev/null | grep -c '') + 1 ))"; tr -d '\n' <<JSON; printf '}\n'; } >> "$L"
"type":"nghi","stage":"gate2","at":"$(date -u +%Y-%m-%dT%H:%M:%SZ)","by":"<tên người>","decision":"<lý do một câu>","impact":"<hồ sơ thôi hứa gì>"
JSON
```
<!-- NGHI-LINE-RECIPE>>> -->

Sau đó:

- Lưới trước-merge in một dòng ghi chú nêu tên người, ngày và lý do, rồi thôi
  chấm hồ sơ ấy ở phần còn lại của lưới — gồm ba luật hay chặn hồ sơ chết tiền
  đề: bằng chứng cũ hoá · làn ghim lại · làn eval. Miễn trừ là **toàn phần** cho
  hồ sơ ấy, và vì thế nó chỉ mở cho hồ sơ đã qua Cổng Bằng chứng có chữ ký.
- `contract.md`, `evidence-report.md`, `run-log.jsonl` **không đổi một byte**.
- Thẻ và bản đồ xếp hồ sơ vào «đã giao — đã nghỉ, giữ sử liệu».

**Chưa có chữ ký thì dòng nghỉ không có hiệu lực** — lưới in một dòng nói rõ, và
hồ sơ vẫn bị chấm như đang sống.

**Thiếu tên người hoặc thiếu lý do thì không tính là nghỉ** — lưới chấm như hồ sơ
đang sống và nói ra vế nào thiếu. Một câu văn xuôi trong một dòng loại khác cũng
không tính: sự thật phải ở dạng máy đọc được, không phải một câu để người diễn
giải.

**Mở lại** khi tiền đề sống lại: thêm một dòng sổ mang `"supersedes":"<id dòng
nghỉ>"`. Hồ sơ quay về đúng luật cũ, và phải ghim lại như thường.

**Giới hạn đã khai:** dòng nghỉ nằm cùng tầng tin cậy với chữ ký duyệt — kit tin
sổ quyết định do người viết. Một lệnh có khoá chống máy tự gọi là việc của vòng
sau; lưới hiện tại là sổ để lại vết và cửa veto.

## Máy tự định tuyến mục ngoài hợp đồng (hồ sơ ngoai-n-tu-dinh-tuyen)

Làn V (máy thông, không mời ký Cổng Bằng chứng) chỉ chạy khi mọi mục Ngoài-n trong
`review-findings.md` đã có dòng sổ `gate2`. Ở đợt crm `sau-14-10` nó bắn 0/71 hồ sơ vì
mục nào cũng chờ người — trong khi người định tuyến trùng đề xuất của máy 94,9 %. Kho
bật một khoá thì máy tự ghi dòng sổ cho những mục mà CHÍNH nó đề xuất.

<!-- <<<NGOAI-N-TU-DINH-TUYEN -->
- **Bật:** `feature_loop.route_out_of_contract: true` trong `_acceptance/config.yaml` (tên cũ
  `ngoai_n_tu_dinh_tuyen` vẫn đọc được, kèm cờ vàng — mục «Sổ khoá» §8).
  Giá trị `true | false`, **mặc định tắt** (khoá vắng = như trước: không ghi byte nào);
  giá trị khác làm lệnh thoát 2 gọi tên khoá.
- **Máy ghi gì:** ở hồ sơ T2 · `status: verified` · PASS · 0 UNCERTAIN · không bypass ·
  phân loại phạm vi chạy trọn, mỗi mục đề xuất `known-limits` hoặc `wont-fix` chưa có
  dòng `gate2` nhận một dòng sổ mang khoá `may: dinh-tuyen-ngoai-n` (KHÔNG có
  `decided_by`), kèm `tieu_de` của mục và lệnh đảo ở khoá `dao`. Mục `known-limits` thêm
  một gạch vào `## Notes` của hợp đồng. Mục `new-contract`, hồ sơ T3, hồ sơ có UNCERTAIN
  vẫn của người. Báo cáo bằng chứng KHÔNG bị chạm (mục Known limits của nó giữ rỗng).
- **Ai gọi:** feature-loop, khối `DINH-TUYEN-MAY` của SKILL — trước `khong-can-nguoi.mjs
  --write`. Gọi tay: `node <acceptance-gate>/scripts/dinh-tuyen-may.cjs --check|--write
  --root . --slug <slug>`.
- **Thẻ:** mục máy định tuyến là dòng báo «Máy đã định tuyến … — đảo: …», không vào
  «VIỆC CỦA ANH»; dòng sổ của nó hiện ở khối «Quyết định CHƯA duyệt» với chữ «máy định
  tuyến».
- **Đảo:** dán lệnh ở khoá `dao` —
  `/acceptance-gate:signoff <slug> Ngoài-<n>: mở hợp đồng mới; Ký` —
  sửa chữ sau `Ngoài-<n>:` nếu muốn lối khác. Lệnh ghi một dòng sổ người
  MỚI (không sửa dòng máy); thẻ lấy dòng mới nhất nên người thắng. Đảo đi qua chữ ký: chưa
  có lệnh đảo-mà-không-ký — mở khi ≥1 lần owner cần đảo một mục mà không muốn ký hồ sơ.
- **Giới hạn đã khai:** một lượt chấm mới đổi thứ tự mục làm dòng máy cũ trỏ nhầm mục.
  Bên ghi (thoát 2) và thẻ (cờ «dòng máy trỏ mục đã đổi») bắt bằng so `tieu_de`; lưới
  trước-merge thì KHÔNG (bộ đọc trong `lib/` không đổi). So tiêu đề gỡ nhãn lượt «(rN…)»
  trước, nên mục mang sang lượt sau không bị coi là mục đã đổi. Ngưỡng mở vòng sửa lưới:
  ≥1 hồ sơ có dòng máy mà `tieu_de` khác tiêu đề mục hiện tại — đếm trên cả kho bằng
  `node <acceptance-gate>/scripts/dinh-tuyen-may.cjs --soat-lech --root .` (in số hồ sơ, thoát
  2 khi có; không đọc khoá kho, không xét trạng thái hồ sơ, không ghi gì).
- **Bản cài chưa có bên ghi** (kho chưa nâng kit): bộ giải gói thoát 1, vòng lặp báo một dòng,
  coi như khoá tắt và đi tiếp — không dừng chờ người.
<!-- NGOAI-N-TU-DINH-TUYEN>>> -->

## 5. Cài đặt

### 5.1 Mỗi máy dev (một lần)

<!-- <<<GUIDE-PLUGIN-DECLARE -->
Repo đã chạy `/acceptance-gate:acceptance-init` **khai sẵn bộ plugin** trong `.claude/settings.json`
(khoá `extraKnownMarketplaces` + `enabledPlugins`), nên chỉ **máy đầu tiên** của một
repo phải cài tay đủ để chạy init; **máy sau** mở repo là Claude Code nhắc bật đúng bộ:

- acceptance-gate@delivery-loop
- feature-loop@delivery-loop
- diagram-design@delivery-loop
- superpowers@claude-plugins-official

<!-- <<<GUIDE-MAY-DAU -->
**Máy đầu tiên của repo** (repo chưa có `.claude/settings.json`):

```bash
claude plugin marketplace add phanlemanh/delivery-loop
claude plugin install acceptance-gate@delivery-loop
```

rồi chạy `/acceptance-gate:acceptance-init` — bước 5b của nó ghi file khai plugin; **commit file đó**.
<!-- GUIDE-MAY-DAU>>> -->

<!-- <<<GUIDE-MAY-SAU -->
**Máy sau** (repo đã có file khai):

```bash
claude plugin marketplace add phanlemanh/delivery-loop
```

rồi mở repo trong Claude Code — harness đọc `enabledPlugins` và nhắc bật phần còn thiếu.
<!-- GUIDE-MAY-SAU>>> -->

File khai **không pin phiên bản**: `enabledPlugins` bật theo tên; phiên bản vẫn đi theo
mốc release của kit và lệnh cập nhật ngay dưới đây.

**Kỷ luật cập nhật** — hai dev chạy 2 version kit trên cùng repo = 2 chuẩn gate khác
nhau (verifier bị chặn "oan", feature lọt eval). Chạy khi có release hoặc đầu sprint —
**cả bốn, không bỏ cái nào**:

```bash
claude plugin update acceptance-gate@delivery-loop
claude plugin update feature-loop@delivery-loop
claude plugin update diagram-design@delivery-loop
claude plugin update superpowers@claude-plugins-official
```
<!-- GUIDE-PLUGIN-DECLARE>>> -->

Sau khi cài, **mở phiên Claude Code mới** để runtime nạp plugin. Khi runtime hook
chưa bật hoặc bị tắt, CI vendored vẫn là lớp enforce chung và có thẩm quyền.

### 5.2 Mỗi repo (một lần)

1. Chạy **`/acceptance-gate:acceptance-init`** — trả lời lệnh test/smoke của repo, path nhạy cảm
   (`t3_paths`), glob bỏ qua (`t1_skip_globs`), người ký. Kết quả:
   `_acceptance/config.yaml` (indent **2-space bắt buộc** — parser của kit đọc theo dòng).
2. Repo có web UI: `npm i -D jsdom` (design gate chạy chế độ DOM; thiếu → eval design BLOCKED).

#### Wire `executors.design` (repo có web UI)

Không còn lệnh khởi tạo riêng cho làn design — thêm tay vào `_acceptance/config.yaml`:

```yaml
executors:
  design:
    static: "node scripts/design-scan.js --slug {slug}"   # lệnh THẬT của repo bạn
    gate:   "node scripts/design-gate.mjs --slug {slug}"
    floor:  "node <acceptance-gate>/scripts/design-floor-s4.mjs --root ."   # tuân thủ design system ở S4 (design-floor)
    khuon:  "node <acceptance-gate>/scripts/design-floor-khuon.mjs --kiem --root ."   # chấm vật theo bản đồ khuôn design/patterns/ (khuon-loi)
design:
  surface_globs:                    # để S4 bắt "diff chạm surface mà lane không có design eval"
    - "src/app/**"
    - "src/components/**"
design_floor:                       # bậc design-floor của kho (M2 = khai tokens + registry)
  tokens: "design/tokens.json"
  registry: "design/component-registry.json"
  sinh_lai:                         # lệnh sinh lại tệp dẫn xuất, chạy cuối S3 sau autofix — commit trước S4
    - "npm run tokens:build"
```

**Bản đồ khuôn (`executors.design.khuon`).** Kho khai `design/patterns/<nhóm>.md` (khuôn tệp:
`skills/acceptance/references/ban-do-khuon-template.md`; sinh nhóm mới bằng `design-floor-khuon.mjs --tao <nhóm>`) thì nối
dòng `khuon:` trên và mỗi hồ sơ chạm vùng một nhóm khai một eval `cmd: config:executors.design.khuon` (khối mẫu:
`--goi-y-eval --nhom <nhóm>`); thiếu eval ấy thì `s4-args` dừng lượt chấm và gọi tên nhóm; tệp bản đồ hỏng đến mức mất nhóm (không đọc được, thiếu `nhan_dien`) thì `s4-args` cũng dừng và gọi tên tệp. Luật lint của kho đọc cùng bản
đồ bằng `createRequire('<acceptance-gate>/scripts/ban-do-khuon.cjs')` hoặc CLI `ban-do-khuon.cjs --root . --json`. Giới
hạn: kho để `**/*.md` ở T1 (`risk_tiers.t1_skip_globs`) thì sửa bản đồ không làm hồ sơ nào hoá cũ — gỡ
`design/patterns/**` khỏi T1 nếu muốn sửa bản đồ kéo xét lại hồ sơ của nhóm. `nhan_dien` dạng sổ đăng ký (không có
`tep:`) thì nhóm «không đọc được ở đây» và không bị chấm. Mục `ngoai_le` không có `khoi` (vắng hẳn khoá, có `ly_do`) là
tệp rời nhóm: tệp ấy không thuộc nhóm khai nó — không bị chấm lệch hay nợ cũ theo nhóm ấy, không làm vòng bị đòi eval khuôn
của nhóm ấy; mục có `khoi` chỉ miễn khối đó. Ở S1, bước nạp ghi lựa chọn: `--nap --slug <s> --nhom <nhóm>`
ghi nhóm và băm màn mẫu vào `khuon-nap.json`, thẻ Cổng Phạm vi in khối «Khuôn» (nhóm · màn mẫu · Thẻ việc cạnh việc nhóm
nhận, cờ khi màn mẫu đổi sau khi đọc); `--nhom-moi <tên> [--gan <nhóm>]` dành cho màn không vào nhóm nào — lệnh in một
dòng câu hỏi chỉ-người cho sổ, lên thẻ thành một Hỏi-n. Thẻ Cổng Bằng chứng gọi tên tệp và khối lệch (tối đa năm dòng)
và cờ khi vật chạm nhóm khác nhóm đã chọn. Kho không có `design/patterns/` → mọi lệnh khuôn im.

**Đặc tả UX từ sổ màn (`scripts/so-man.cjs`).** Kho có lệnh đọc màn `tools/design-assembly/screen-facts.mjs` thì kit
GỌI lệnh ấy (không tự mở sổ màn hay bảng trạng thái bắt buộc của kho): `so-man.cjs --root . --dien [--man <mã,mã>]` in
sẵn hàng «Kiểm kê màn» và khối «Bảng trạng thái» (mã `ST-<mã màn>-<trạng thái>`, trạng thái sổ bắt phải có đứng trước,
cột chỉ việc biết để ô khuôn); `so-man.cjs --root . --kiem --slug <hồ sơ>` (hoặc `--tep <bản thiết kế>`) so bảng với
sổ và nêu đích danh màn, trạng thái lệch. Thoát 0 xanh · 1 đỏ · 2 không kiểm được ở đây (lệnh đọc lỗi, quá hạn 10 giây —
`SO_MAN_HAN_MS` đổi được —, câu trả lời hỏng). Thẻ Cổng Phạm vi của hồ sơ nháp in khối «Bảng trạng thái ↔ sổ màn»
(thông tin, tối đa năm câu đỏ); khối không chặn cổng, không vào pre-merge, không thành eval mặc định. Ô «Màn» phải là mã
màn hoặc đường dẫn của sổ — hồ sơ cũ viết tên riêng sẽ thấy câu đỏ trong khối: chạy `--dien` rồi chép lại các cột người
viết. Giới hạn: lệnh kiểm so với sổ LÚC CHẠY, nên màn mới của chính việc đỏ cho tới khi sổ ghi nó (khối `UX-SO-MAN-S1`
dặn giữ hàng); ô có `\|` không đọc được; sổ ghi tên dạng tách dấu sẽ không khớp vì kit gửi tên dạng NFC. Kho không có lệnh
đọc → hai lệnh im, thẻ không đổi.

`floor` chỉ đọc: hex thô trên tệp giao diện mà vòng chạm, độ phủ token trên trang HTML ở M2/M3, chặn theo bậc (M1 hex
thô · M2 hex thô, độ phủ token chỉ cảnh báo · M3 cả hai). `<acceptance-gate>` là đường bản kit đang cài — ghim lại theo
mỗi bản phát hành như `product_map`. Cuối S3, khối `DESIGN-FLOOR-S3` của feature-loop autofix và chạy `sinh_lai` rồi
commit, nên S4 không bao giờ ghi tệp.

Thiếu khối này thì làn design tắt: feature chạm UI vẫn chạy được, chỉ mất eval
design và kit sẽ cảnh báo một dòng ở Cổng 1 (không chặn).

Tham chiếu đầy đủ `config.yaml` — mục 8 có phần tinh chỉnh:

| Khóa | Ý nghĩa | Khi thiếu |
|---|---|---|
| `enforcement` | Hook: `strict` chặn · `warn` chỉ cảnh báo · `off` tắt | `strict` |
| `recheck` | CI re-check evidence đã commit: `strict`/`warn`/`off` | `warn` (repo mới nên để `strict`) |
| `gap_probe` | Luật phản biện context sạch ở pre-merge check: `required` (chặn) / `advisory` (NOTE) / `off` (im) | `advisory` — bỏ qua vẫn thấy được, nhưng không chặn merge của repo chưa quen |
| `executors.test.*` `executors.script.*` | Lệnh thật của repo; evals chỉ tham chiếu `config:executors...` | — |
| `executors.design.*` | Design gate (wire tay — xem §5.2) | design eval bị skip |
| `risk_tiers.t1_skip_globs` | Glob an toàn bỏ qua gate (docs, *.md). Cú pháp là mẫu `case` của shell: `*` vượt `/` (nên `*.md` bắt markdown ở mọi tầng); từ mốc phát hành sau 2.9.0 `**/` là không-hoặc-nhiều thư mục như gitignore (nên `**/*.md` bắt cả `AGENTS.md` ở gốc kho). Từ 1.31.0 `/acceptance-gate:acceptance-init` phát sẵn `PRODUCT-MAP.md` — bản đồ là view máy sinh lại ở mỗi lần đóng cổng, không phải thứ để nghiệm thu | `PRODUCT-MAP.md` |
| `risk_tiers.t3_paths` | Path critical → T3 | không gì bị nâng T3 |
| `signoff.required_for` | Tier nào bắt buộc ký trước merge | `[T2, T3]` |
| `signoff.approvers` | Danh sách người được ký — **thông tin, KHÔNG được cổng cưỡng chế** (1.24.0: bốn bản vá cố đọc khoá này từ YAML bằng công cụ text của shell đều hỏng theo một hình dạng hợp lệ mới, nên cả lớp bị gỡ). Chữ ký vẫn bị kiểm bằng chốt rỗng + lưới giữ-chỗ | — |
| `signoff.require_human_commit` | ĐÃ HẾT HIỆU LỰC từ 2.1 (ADR 0012) — còn khai thì pre-merge nhắc một dòng, không chặn | — |
| `signoff.agent_authors` | ĐÃ HẾT HIỆU LỰC từ 2.1 (ADR 0012) — như trên | — |
| `dev_server.start` / `url` | Cho eval `ui-check` | ui-check bị hạ cấp |
| `capture.ui` | Lệnh chụp `<cmd> <url> <out.png>` → slideshow Cổng 2 | evidence UI = HTML |
| `feature_loop.suite_keys` | Lệnh chạy MỌI vòng verify (build/typecheck...) — S4 tự hỏi rồi tự ghi | S4 hỏi một lần |
| `feature_loop.models.<role>` | Override model từng vai trò verify (mục 8) | bảng default |
| `feature_loop.ui_standards_skill` | Tên skill chuẩn-plugin/DS của repo (vd `create-<org>-plugin`) — feature chạm UI thì S1 BẮT BUỘC nạp nó trước khi sinh contract/evals (đối trọng chuẩn nội với vật liệu ngoài) | ghi chú vàng 1 dòng trong gói Cổng 1, không chặn |
| `design_pass.ds_skill` | Tên skill chuẩn DS/plugin của repo (vd `<plugin>:<skill>`) — nghi thức thiết kế nạp nó làm nguồn luật; vắng thì tụt xuống thang DS (từ vựng token của repo → shadcn) | finding Nhóm 2 nêu nấc đã dùng, không chặn |

### 5.3 Wire CI (bắt buộc để gate có răng ở PR)

**Đường mặc định (owner quyết 23/09/2026): CI chạy cổng từ MỘT bản kit ghim sha,
KHÔNG chép tệp nào vào repo.** Lý do đo được ở
`docs/findings/2026-09-23-nang-sau-kho-len-2-18-1.md`: sáu kho nâng cùng ngày,
danh sách chép thiếu tệp lần thứ ba cùng một lớp, bốn kho chạy CI với 7–8/15 lớp
mà không tín hiệu nào nói ra, một kho giữ bản fork 508 dòng. Mọi bộ đọc của cổng
(`pre-merge-check.sh`, `recheck-evidence.cjs`, `product-map.mjs`) tìm `lib/` theo
thư mục của **chính nó**, nên chạy từ bản kit là đủ.

Ba bước, mỗi bước một dòng cấu hình của kho:

1. **Ghim sha.** Lấy đúng sha mà máy dev đang chạy, để bản ở máy và bản ở CI là
   một: `git -C ~/.claude/plugins/marketplaces/delivery-loop rev-parse HEAD`.
   Nâng kit = đổi một dòng sha này trong tệp workflow, bằng PR có chủ đích mỗi
   mốc — không auto-follow, vì đổi engine dưới chân một vòng đang chạy là điều
   kit cấm (§7.1).
2. **Trong job CI**, lấy kit về NGOÀI cây repo (để `_acceptance/` của kit không bị
   quét lẫn với hồ sơ của kho), rồi trỏ `CLAUDE_PLUGIN_ROOT` vào thư mục plugin lõi
   `plugins/acceptance-gate` của bản ấy (từ 3.0 gốc kho kit không còn là gốc plugin lõi) —
   mọi lệnh trong khuôn `_acceptance/config.yaml` vốn đã viết theo biến này:

   ```yaml
   acceptance-gate:
     runs-on: ubuntu-latest
     env:
       KIT_SHA: <sha ghim>                       # đổi dòng này mỗi mốc
     steps:
       - uses: actions/checkout@v4
         with: { fetch-depth: 0 }                # cần lịch sử để kiểm verified_commit + chữ ký
       - name: Lấy kit ở sha ghim
         run: |
           git init -q "$RUNNER_TEMP/kit"
           git -C "$RUNNER_TEMP/kit" fetch -q --depth 1 https://github.com/phanlemanh/delivery-loop "$KIT_SHA"
           git -C "$RUNNER_TEMP/kit" checkout -q FETCH_HEAD
           echo "CLAUDE_PLUGIN_ROOT=$RUNNER_TEMP/kit/plugins/acceptance-gate" >> "$GITHUB_ENV"
       - run: bash "$CLAUDE_PLUGIN_ROOT/scripts/pre-merge-check.sh" . --base "origin/$GITHUB_BASE_REF"
       - run: node "$CLAUDE_PLUGIN_ROOT/scripts/product-map.mjs" --root . --check
   ```

3. **Khai tệp workflow ấy là T1** trong `risk_tiers.t1_skip_globs` — ĐÍCH DANH tên
   tệp (ví dụ `.github/workflows/acceptance-gate.yml`), KHÔNG phải `.github/**`
   (án bác ở `.out-of-scope/t1-skip-globs-github-and-manifests.md`). Tiền lệ là
   chính kit: `.github/workflows/gate.yml` nằm trong `t1_skip_globs` của kit.
   Không có dòng này thì mỗi PR đổi sha đỏ T1-escape.

**Kho đang ở đường chép muốn rời** (đo trên oneflow #129, 23/09 — verdict 51/51 dòng
giống hệt trước/sau): trong MỘT PR — (1) xoá mọi tệp kit-owned đã chép (`cmp` với bản
kit ở sha ghim để chắc là tệp kit, không phải tệp của kho); (2) sửa workflow như trên;
(3) **GIỮ NGUYÊN** các dòng `t1_skip_globs` khai tệp kit đã chép — chúng là lịch sử:
luật stale đếm «tệp đổi từ `verified_commit` tới nay ngoài `t1_skip_globs`», nên gỡ dòng
khai là biến chính việc XOÁ tệp kit thành «code đổi sau lượt verify» cho mọi hồ sơ ký
trước đó (artifact-platform #392: 144 → 146 hồ sơ hết hạn trên lượt `push`; khai lại
19 tên → về 144). Tệp kit đã chép mà **chưa từng khai** trong `t1_skip_globs` (oneflow: `lib/lop-nhin-thay.cjs`
chép ở a282fed, không khai) → KHAI THÊM khi xoá, cùng lý do. Chỉ gỡ loại-trừ vendored trong
linter của kho. Lượt đo TRƯỚC↔SAU phải có thêm MỘT lần **không `--base`** (cả cây): có `--base` cổng chỉ soi hồ sơ trong
diff nên không thấy lớp này; (4) khoá `paths:` trong `evals.yaml` GIỮ NGUYÊN (kit vẫn
đọc cho P1); (5) grep các script riêng của kho còn gọi `scripts/pre-merge-check.sh` —
chúng sẽ không tìm thấy cổng, đổi sang `"$CLAUDE_PLUGIN_ROOT/scripts/pre-merge-check.sh"`
hoặc ghi nợ có tên. Kho có hồ sơ `status: machine-cleared` (grep `contract.md`) chờ mốc kế
vì hai dòng 376/397 nêu dưới.

Chạy ở máy dev: cùng lệnh, với `CLAUDE_PLUGIN_ROOT` = thư mục plugin lõi của **bản clone marketplace**
(`~/.claude/plugins/marketplaces/delivery-loop/plugins/acceptance-gate`; bản clone là nơi lấy sha ở bước 1 —
không phải thư mục `cache/…/<phiên bản>`), và phải **`export`** trước: viết
`CLAUDE_PLUGIN_ROOT=… bash "$CLAUDE_PLUGIN_ROOT/…"` trên một dòng thì shell mở
rộng `$CLAUDE_PLUGIN_ROOT` TRƯỚC khi gán, lệnh rỗng. Job chạy trên `push` không có
`GITHUB_BASE_REF`: giữ khuôn cũ của kho (`--base HEAD~1 --no-t1-escape`, xem dưới)
hoặc `${GITHUB_BASE_REF:+--base "origin/$GITHUB_BASE_REF"}`. Các dòng `t1_skip_globs`
khai tệp kit (kể cả tên đuôi `.js` cũ) GIỮ NGUYÊN như đã nói ở mục (3).
Giới hạn khai thẳng: CI phụ thuộc việc tải kit từ GitHub (kho public, cùng loại
phụ thuộc với mọi action); từ 2.18.2 kit gắn tag mốc tại commit ký mốc, nên kho có
thể ghim `KIT_SHA` bằng sha hoặc lấy kit bằng tag — `git fetch --depth 1 origin refs/tags/v2.18.2`
(ở bước «Lấy kit» thay `"$KIT_SHA"` bằng `refs/tags/v2.18.2`); hai dòng
`pre-merge-check.sh:376` và `:397` còn đọc lib theo đường của kho — chỉ chạm hồ sơ
`machine-cleared`, kho có hồ sơ ấy chờ mốc kế (hạt giống
`docs/plans/2026-09-23-hat-giong-lop-chep-tu-xoa-2-18-3.md`). Kho đang giữ bản
sửa riêng của cổng: đo trước bằng cách chạy hai gate cạnh nhau trên vài merge
gần nhất (`--base <cha thứ nhất>`), như đã làm cho oneflow.

**Đường cũ — còn chạy, không còn khuyến nghị, sẽ xoá ở mốc kế:** Copy **đủ 42 file**
từ plugin vào repo, giữ đúng layout (re-check `require ../lib`; đuôi `.cjs` là cố
ý — repo khai `"type": "module"` sẽ đọc file `.js` chép sang thành ESM và
`require()` bên trong nổ ReferenceError, lớp cưỡng chế chết câm). Danh sách này
ĐÃ BIẾT thiếu `skills/acceptance/references/opportunity-template.md` mà
`product-map.mjs` đọc (đo 23/09) — chép thêm nó nếu vẫn đi đường này; nâng theo
DANH SÁCH, không theo con số «thêm N tệp» của CHANGELOG. Thiếu một tên nào dưới
đây thì lớp tương ứng **tắt im lặng** — CI vẫn xanh:

<!-- <<<GUIDE-CI-COPY-LIST -->
- `scripts/pre-merge-check.sh` — chính cổng merge
- `scripts/recheck-evidence.cjs` — chấm lại evidence đã commit; thiếu → cổng chỉ in NOTE
- `lib/evidence-core.cjs` — thước bằng chứng dùng chung với hook; thiếu → re-check không nạp nổi
- `scripts/so-khoa.cjs` — sổ khoá MỘT nguồn: `evidence-core` và lưới trước-merge đọc tên khoá cũ qua nó (`ngoai_n_tu_dinh_tuyen`, `gop_theo_loi_ky`, `do_san_tren_nen`) và báo đỏ khoá ghi cả hai tên khác giá trị; thiếu → tên cũ không được đọc, khoá ghi tên cũ coi như vắng (với `do_san_tren_nen` là cổng đóng: dòng ghim mang nhãn thành VIOLATION) — kho dùng tên mới không bị ảnh hưởng
- `lib/gap-probe.cjs` — luật phản biện context sạch; thiếu → mọi lần chạy in `GAP-PROBE: NOT ENFORCED`
- `lib/workspace-record.cjs` — bộ đọc danh sách config dùng chung; thiếu → rơi về nhánh `sed` yếu hơn; luật eval thay bởi (2.24) cũng đọc nó — thiếu thì ô khai `superseded_by` vẫn là xung đột (`khong-tra-duoc`)
- `lib/ac-line.cjs` — bộ đọc dòng tiêu chí cho răng xuyên tầng; thiếu → rơi về `awk` rộng hơn, có thể chặn oan; luật eval thay bởi (2.24) cũng đọc nó — thiếu thì ô khai `superseded_by` vẫn là xung đột (`khong-tra-duoc`)
- `lib/md-section.cjs` — ranh giới mục, `ac-line` `require` nó
- `lib/eval-yaml.cjs` — bộ đọc `evals.yaml` mà luật làn-eval của re-pin dùng để liệt kê eval máy; cũng là MỘT nguồn `checkRepinEvals` và luật nhất-quán L1 của `evaluateEvidence` đọc `expected_exit`; thiếu → luật làn-eval fail-closed trên mọi làn khuôn mới, và cả hai đường đọc `expected_exit` fail-closed trên eval khai giới hạn
- `lib/lop-nhin-thay.cjs` — MỘT nguồn cho «bề mặt người nhìn thấy» (`ui`/`web`/`web-ui`) và nghĩa vụ ui-observed; làn NOTE của pre-merge đọc nó qua `classify`; thiếu → làn đó in «không kiểm được» và không bao giờ chặn
- `lib/nhan-canh-gay.cjs` — MỘT nguồn cho cạnh gãy ở Cổng Bằng chứng (đỏ vì bàn đo · đỏ vì vật · hệ thống chết) và cho «ký trên cạnh gãy có tên»; lưới trước-merge và re-check cùng gọi; thiếu → báo cáo BLOCKED có chữ ký vẫn là VIOLATION (cổng đóng, không mở)
- `lib/do-san-tren-nen.cjs` — MỘT luật cho nhãn trạng thái «đỏ sẵn trên nền»: dòng ghim mang `do_san` chỉ được nhận khi luật này thấy đúng cái đỏ ấy đã ghi trên nhánh chính; `checkRepinEvals` nạp nó lúc cần; thiếu → mọi dòng ghim mang nhãn vẫn là VIOLATION (cổng đóng, không mở)
- `lib/khoa-mac-dinh.cjs` — MỘT nguồn giá trị mặc định của năm khoá lớp lượt chấm bật khi kho chưa khai (`red_on_base`, `risk_tiers.stale_scope`, …); lưới trước-gộp đọc `stale_scope` qua nó, `do-san-tren-nen.cjs` nạp nó; thiếu → lưới in một dòng NOTE và đọc `stale_scope` là `all`, mọi dòng ghim mang nhãn vẫn là VIOLATION (cổng đóng, không mở)
- `scripts/product-map.mjs` — bước CI `product_map:` của khuôn config chạy THẲNG tệp này; thiếu → bước đó không chạy được
- `scripts/trang-thai-ho-so.cjs` — bảng nhãn trạng thái MỘT nguồn mà `product-map.mjs` `require`; chép bản đồ mà thiếu nó là `MODULE_NOT_FOUND` ngay lượt CI đầu của kho tiêu thụ (crm, 22/09/2026)
- `scripts/khong-can-nguoi.mjs` — vị từ làn V «không cần người» mà `product-map.mjs` nạp để từ chối hồ sơ tự khai máy-thông không có vật
- `scripts/doc-ci-trang-thai.cjs` — bộ đọc khoá `feature_loop.suites_from_ci` mà `khong-can-nguoi.mjs` nạp để chặn máy-thông khi chưa đọc lượt CI trên commit lượt chấm; thiếu → lệnh máy-thông lỗi nạp ở kho bật khoá
- `lib/nguong-o-co-hoi.cjs` — bộ đọc ngưỡng ô cơ hội mà `product-map.mjs` `require` cho ô Cổng Giá trị
- `lib/out-of-contract.cjs` — bộ đọc DUY NHẤT của `review-findings.md`; luật làn V ở lưới trước-merge và `khong-can-nguoi.mjs` cùng hỏi nó mục ngoài hợp đồng nào chưa được người định tuyến. **Đổi tên từ `.js` ở 2.18.1** — kho tiêu thụ chép lại thì XOÁ tệp đuôi cũ
- `scripts/lo-trinh-khoa.cjs` — bộ đọc DUY NHẤT của khoá ổ cắm lộ trình `lo_trinh.tep` mà `product-map.mjs` `require` ở MỌI lượt; thiếu → bước bản đồ `MODULE_NOT_FOUND` kể cả ở kho không khai lộ trình
- `scripts/lo-trinh.mjs` — bộ đọc + vẽ trang lộ trình mà `product-map.mjs` chỉ nạp khi kho khai `lo_trinh.tep`; kho khai mà thiếu tệp này thì bước bản đồ đỏ to, không bao giờ im lặng thiếu `LO-TRINH.html`
- `scripts/ho-so-tom-tat.cjs` — bộ đọc hồ sơ DUY NHẤT mà `lo-trinh.mjs` `require` cho dải tóm tắt của khối dữ liệu và phép bỏ một cặp «» quanh câu giao; thiếu → bước bản đồ `MODULE_NOT_FOUND` (đỏ to) ở kho khai `lo_trinh.tep`
- `scripts/gio-may.mjs` — phép ước giờ máy mà `lo-trinh.mjs` import lúc nạp (ước hàng, tổng mốc, dự báo); thiếu → bước bản đồ `ERR_MODULE_NOT_FOUND` (đỏ to) ở kho khai `lo_trinh.tep`
- `lib/chan-lo-trinh.cjs` — bộ đọc DUY NHẤT của luật chặn lộ trình `lo_trinh.chan` mà lưới trước-merge gọi cho hồ sơ mới ngoài lộ trình; chỉ cần khi kho khai `lo_trinh.tep` — thiếu ở kho đã bật thì lưới in một dòng `NOTE: luật chặn lộ trình NOT ENFORCED`
- `lib/ho-goi.cjs` — bảng tên họ plugin MỘT nguồn mà `chan-lo-trinh.cjs` `require` để biết tên gói lộ trình — chỉ cần khi kho khai `lo_trinh.tep`; có `chan-lo-trinh.cjs` mà thiếu tệp này → bộ đọc thoát lỗi và lưới ghi `VIOLATION [chan-lo-trinh]` (cổng đóng, không mở)
- `scripts/tin-hieu-khoa.cjs` — bộ đọc khoá cửa tín hiệu `tin_hieu.nguon`/`tin_hieu.gom`; `product-map.mjs` nạp KHOAN DUNG — kho không khai `tin_hieu` chạy được khi thiếu nó, kho khai mà thiếu thì bước bản đồ đỏ to
- `scripts/tin-hieu.mjs` — bộ đọc tín hiệu + răng phủ + đường đi; `product-map.mjs` chỉ nạp khi kho khai `tin_hieu` — chỉ cần khi đó
- `scripts/cat-luot.mjs` — bộ đọc bản phạm vi `docPhamVi` mà `tin-hieu.mjs` import — chỉ cần khi kho khai `tin_hieu`
- `scripts/co-hop-dong.cjs` — bộ đọc cỡ hợp đồng MỘT nguồn mà `cat-luot.mjs` `require` lúc nạp (khoảng cỡ, số tiêu chí, dòng giữ) — chỉ cần khi kho khai `tin_hieu`; thiếu → `MODULE_NOT_FOUND` khi `tin-hieu.mjs` import `cat-luot.mjs`
- `scripts/tim-skill.cjs` — bộ tìm SKILL.md theo khối đánh dấu mà `co-hop-dong.cjs` và `tin-hieu.mjs` `require` lúc nạp — chỉ cần khi kho khai `tin_hieu`; thiếu → `MODULE_NOT_FOUND` khi `tin-hieu.mjs` nạp
- `scripts/hop-thu/hinh-dang.mjs` — hàm kiểm khuôn yêu cầu `kiemYeuCau` mà mọi tín hiệu phải qua (một hộp thư với gói Điều phối; lõi mang bản chép nguyên văn ở `scripts/hop-thu/` từ hồ sơ goi-cheo-loi-dieu-phoi — trước đó chép từ `dieu-phoi/scripts/`) — chỉ cần khi kho khai `tin_hieu`
- `scripts/hop-thu/cau-hinh.mjs` — hằng số `hinh-dang.mjs` import — chỉ cần khi kho khai `tin_hieu`
- `scripts/hop-thu/dot.mjs` — bộ đọc `hinh-dang.mjs` import — chỉ cần khi kho khai `tin_hieu`
- `skills/acceptance/references/tin-hieu-template.md` — danh sách loại tín hiệu MỘT nguồn mà `tin-hieu.mjs` đọc lúc chạy — chỉ cần khi kho khai `tin_hieu`
- `scripts/tri-thuc-khoa.cjs` — bộ đọc MỘT nguồn của ổ cắm tri thức `tri_thuc`; `lo-trinh.mjs` chỉ nạp lười ở lối `--mo-o` cho hàng có `dot`, răng phủ của `cat-luot.mjs` chỉ khi có tệp — bước vẽ bản đồ không nạp — chỉ cần khi kho khai `tri_thuc`
- `scripts/tri-thuc-nguon.cjs` — bên ghi và bên đọc dòng «Nguồn:» của ô cơ hội; `lo-trinh.mjs` chỉ nạp lười ở lối `--mo-o` — bước vẽ bản đồ không nạp — chỉ cần khi kho khai `tri_thuc`
- `scripts/tri-thuc.mjs` — lint tri thức và bộ chọn trang `chonTrang`; `lo-trinh.mjs` chỉ nạp lười ở lối `--mo-o` — bước vẽ bản đồ không nạp — chỉ cần khi kho khai `tri_thuc`
- `scripts/tri-thuc-tra.cjs` — bộ đọc dòng tra tri thức và bộ tra sổ hồ sơ trước `traSo`; `tri-thuc.mjs` chỉ nạp ở lối `--tra` — bước vẽ bản đồ không nạp — chỉ cần khi kho khai `tri_thuc`
- `scripts/can-cu-s1.cjs` — ngưỡng độ dài câu trích MỘT nguồn `TRICH_MIN` mà `tri-thuc-tra.cjs` nạp lười khi dựng căn cứ từ một dòng sổ trước — bước vẽ bản đồ không nạp — chỉ cần khi kho khai `tri_thuc`
- `scripts/luat-san-pham.cjs` — bộ đọc luật sản phẩm mà `can-cu-s1.cjs` nạp khoan dung lúc nạp — cùng lối `--tra` — chỉ cần khi kho khai `tri_thuc`
- `scripts/tro-ly-quyet-dinh.cjs` — bộ đọc mặc-ký mà `can-cu-s1.cjs` nạp khoan dung lúc nạp (vắng thì mọi câu chỉ-người vẫn là câu hỏi) — cùng lối `--tra` — chỉ cần khi kho khai `tri_thuc`
- `skills/acceptance/references/tri-thuc-template.md` — khuôn MỘT nguồn của kho tri thức (frontmatter trang, loại, dòng raw, đường trỏ băm) mà `tri-thuc.mjs` và `tri-thuc-nguon.cjs` đọc lúc chạy; thiếu → `ENOENT` ở lần đọc tri thức đầu — chỉ cần khi kho khai `tri_thuc`
<!-- GUIDE-CI-COPY-LIST>>> -->

> Nguồn chuẩn là khối `INIT-CI-COPY-LIST` trong `commands/acceptance-init.md`;
> danh sách ở đây là bản chiếu của nó. Hai bản khai lệch nhau một tên là repo
> tiêu thụ dựng cổng thiếu lớp mà CI vẫn xanh — đã xảy ra thật với
> `lib/eval-yaml.cjs` và `lib/lop-nhin-thay.cjs`.

GitHub Actions mẫu:

```yaml
acceptance-gate:
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v4
      with: { fetch-depth: 0 }   # cần lịch sử để kiểm verified_commit + chữ ký
    - run: bash scripts/pre-merge-check.sh . --base "origin/$GITHUB_BASE_REF"

```

Job chạy trên `push` (không phải PR) cần một bước RIÊNG — và phải chép lại
`scripts/pre-merge-check.sh` từ plugin trước, vì bản cũ nuốt cờ lạ thành đường
dẫn rồi thoát 0 với TOÀN BỘ cổng không chạy (cần acceptance-gate 1.22.0+ — bản 1.21.0 phát hành KHÔNG có cờ này lẫn chốt cờ-lạ, thêm cờ trên bản đó là tự kích hoạt đúng lỗ vừa tả):

```bash
# CẦN fetch-depth: 0 ở bước checkout (y như job PR). Với fetch-depth: 1 mặc
# định, `git rev-parse HEAD~1` chết trong command substitution mà bash -e của
# GithubActions KHÔNG bắt được — cờ suy biến thành --base "" và cả gap-probe
# lẫn T1-escape tắt kèm declared-off trong khi job vẫn xanh. Dùng dạng ref
# trần (HEAD~1) thay vì $(rev-parse): ref không resolve được thì cổng exit 2
# to tiếng, không suy biến im lặng.
bash scripts/pre-merge-check.sh . --base HEAD~1 --no-t1-escape
```

Răng T1-escape đòi thay đổi phải kèm `_acceptance/<slug>/` — tiền đề đó sai với
commit đóng gói bản phát hành / đồng bộ bản sao trên nhánh chính, để nguyên là
job đỏ vĩnh viễn. VẪN giữ `--base`: luật gap-probe cần phạm vi diff. Xem
[ADR 0005](docs/adr/0005-t1-escape-opt-out-flag.md).

#### Bỏ job nặng cho PR không chạm vật (tuỳ chọn — `--hang-pr`)

Kho trả tiền phút Actions (kho riêng tư) có thể cho job test sản phẩm bỏ qua PR chỉ đổi tệp T1 hay hồ sơ
`_acceptance/`. Cổng có sẵn một chế độ in hạng PR — dùng CHÍNH bộ khớp và CHÍNH `risk_tiers.t1_skip_globs` /
`t3_paths` của kho: không danh sách thứ hai, không chép hàm nào. Kho không truyền cờ thì cổng không đổi gì.

```yaml
hang-pr:
  runs-on: ubuntu-latest
  outputs:
    cham_vat: ${{ steps.hang.outputs.cham_vat }}
  steps:
    - uses: actions/checkout@v4
      with: { fetch-depth: 0 }                 # cần merge-base để tính diff của PR
    # lấy kit ở sha ghim như bước 2 phía trên; kho đang chép kit thì gọi bản chép scripts/pre-merge-check.sh
    - id: hang
      run: bash "$CLAUDE_PLUGIN_ROOT/scripts/pre-merge-check.sh" . ${GITHUB_BASE_REF:+--base "origin/$GITHUB_BASE_REF"} --hang-pr
test:
  needs: hang-pr
  if: ${{ !cancelled() && needs.hang-pr.outputs.cham_vat != 'false' }}
  # … các bước test của kho
```

Đầu ra — ba dòng `khoá=giá-trị` ra stdout, nối vào `$GITHUB_OUTPUT` khi có, một dòng vào `$GITHUB_STEP_SUMMARY`:

| Khoá | Giá trị |
|---|---|
| `hang` | `T1` (mọi tệp khớp `t1_skip_globs`) · `ho-so` (chỉ `_acceptance/`, có thể kèm tệp T1) · `T2` · `T3` · `khong-ro` |
| `cham_vat` | `false` chỉ khi `hang` là `T1` hoặc `ho-so`; mọi ca khác `true` |
| `ly_do` | `phan-loai` · `khong-co-pham-vi-diff` · `diff-rong` · `doi-danh-sach-hang` · `cau-hinh-loi` · `khong-phan-loai-duoc` |

Ba điều đừng rút gọn:

1. `!cancelled() &&` là bắt buộc. Biểu thức `if:` không gọi hàm trạng thái nào thì GitHub ngầm ghép `success()`:
   job `hang-pr` đỏ (lấy kit hỏng, runner lỗi) làm job `test` bị BỎ QUA — và job bị bỏ qua báo «Success» kể cả khi
   là check bắt buộc, nên PR chạm vật gộp được mà không test. So `!= 'false'` chứ không `== 'true'`, để đầu ra vắng
   vẫn chạy test. Bốn hàng: `hang-pr` xanh + `false` → bỏ · xanh + `true` → chạy · xanh + đầu ra vắng → chạy ·
   `hang-pr` đỏ → chạy.
2. Lọc bằng `if:` ở cấp job, đừng bằng `paths-ignore` ở cấp workflow: workflow bị lọc không chạy thì check bắt buộc
   của nó treo «Expected — Waiting for status» và PR không gộp được.
3. Job nào đọc hồ sơ thì đừng gắn vào bit: bit chỉ nói «chạm vật», không nói «chạm thước của hồ sơ». Ví dụ crm:
   `oxlint` ở job `check` quét cả `_acceptance/**/rang/*.mjs` — giữ `check` chạy, chỉ gắn `test`.

Nghi ngờ thì chạy đủ: chế độ chỉ nói `cham_vat=false` khi chứng minh được. Không `--base` (sự kiện `push`), ref
không giải được, lịch sử rời, diff rỗng, cấu hình hỏng, hay PR tự sửa `t1_skip_globs`/`t3_paths` → `cham_vat=true`;
các ca do lỗi thêm một dòng `::warning` lên PR. Chế độ luôn thoát 0 khi đã in kết quả — chỉ lỗi cú pháp tham số
thoát 2 — vì bước phân loại đỏ là test bị bỏ. Giới hạn đã biết: `git diff` bọc tên tệp có dấu, nên cổng (và chế độ)
coi tệp ấy ngoài T1 — chạy đủ (hạt giống `docs/plans/2026-10-11-hat-giong-ba-ngu-nghia-glob-t1-skip.md`).

**Cách gộp của kho: commit gộp.** Bật «Allow merge commits» cho kho và gộp PR bằng commit gộp, không gộp dồn
(squash). Hai chỗ của kit dựa vào nó: bộ đo ký → gộp (`plugins/dispatch/scripts/do-gop.mjs`) đọc commit gộp mang chữ
ký — vòng gộp dồn không có lúc ký riêng nên không đo được; và lệnh gộp của gói điều phối luôn gộp bằng `--merge`, kho
chỉ cho gộp dồn thì `gh` từ chối. Kho dùng một công cụ dựng kho có khoá cách gộp thì khai commit gộp ở chính khoá ấy.
Ví dụ `repo-setup` từ 0.10.3: đặt `merge_method: merge` trong `governance/autonomy.yaml` ngay trong PR nâng bản, vì
bản nâng tự thêm `merge_method: squash` cho kho chưa khai và lượt áp cài đặt GitHub kế tiếp sẽ đặt kho về gộp dồn.

### Sổ luật-đã-chạy (acceptance-gate 1.22.0+)

`pre-merge-check.sh` chỉ in `clean` khi CHỨNG MINH được rằng các luật đã chạy:
mỗi khối luật kết thúc bằng đúng một dòng `ran <tên>` hoặc `declared-off <tên>`.

`declared-off` nghĩa là luật đó KHÔNG cưỡng chế trong lần chạy này, và có hai
nhóm nguyên nhân — nhóm thứ hai là nhóm hay bị đọc nhầm:

- **Tắt có chủ đích:** cờ `--no-t1-escape`; khoá `gap_probe: off` trong config
  (kể cả khi giá trị sai chính tả rơi về `off` sau `VIOLATION [config]`); chạy
  không có `--base` — trường hợp này sinh `declared-off` cho CẢ HAI luật
  `t1-escape` và `gap-probe`, vì không luật nào xác định được phạm vi diff.
- **Môi trường không cho cưỡng chế** (danh sách MỞ — mọi đường đi qua
  `gap_probe_not_enforced`): runner không có `node`; repo tiêu thụ chép
  `scripts/` mà quên `lib/gap-probe.cjs`; `node lib/gap-probe.cjs classify` lỗi
  trên một slug; `git diff <base>...HEAD` thất bại dù ĐÃ truyền `--base` (clone
  shallow/grafted, lịch sử rời nhau, base bị force-push).

Nên khi trực CI thấy `declared-off gap-probe` mà không ai truyền cờ và config
không `off`, đừng dừng ở ba nguyên nhân đầu — đọc dòng `GAP-PROBE: NOT ENFORCED
reason=` ngay phía trên, nó nói đúng nguyên nhân. Một lần chạy chỉ cưỡng chế
được MỘT PHẦN (classifier chạy ở slug này, hỏng ở slug kia) cũng khai là
`declared-off`: cưỡng chế một phần không phải là đã chạy.

Cuối mỗi lần chạy có một dòng máy-đọc:

```
pre-merge-check: rules ran=<n> declared-off=<m> expected=<k>
```

`k` tính từ danh sách EXPECTED cố định trong script, KHÔNG phải `n+m` — nhờ vậy
dòng này hiển thị được sự lệch thay vì luôn tự khớp.

Dòng này KHÔNG in ở lối thoát sớm `no _acceptance/ — nothing to check` (chưa có
đối tượng nào để luật chạy), và cũng không in khi `enforcement: off`. Nếu CI của
bạn muốn chặn cả trường hợp chạy sai thư mục — `working-directory` đặt nhầm,
chạy từ subdir — thì hãy fail-closed bằng cách đòi dòng `pre-merge-check: rules
ran=` phải có mặt. Ba cái bẫy trong đoạn dưới đều là bẫy thật, đừng rút gọn:

```bash
# 1. `set +e`: GitHub Actions chạy step dưới `bash -e`, nên nếu không tắt thì
#    phép gán ABORT ngay khi cổng thoát khác 0 — không dòng output nào được in,
#    kể cả dòng NOTE giải thích VIOLATION [ledger].
set +e
out="$(bash scripts/pre-merge-check.sh . --base "origin/$GITHUB_BASE_REF" 2>&1)"; st=$?
set -e
printf '%s\n' "$out"

# 2. Chỉ đòi dòng sổ khi lần chạy ĐÃ kết luận sạch (st = 0). Cổng thoát 1 hoặc 2
#    thì đã có kết luận riêng, và exit 2 ở vòng parse vốn KHÔNG in dòng sổ.
# 3. `enforcement: off` tắt cả sổ một cách hợp lệ — đòi dòng đó ở repo như vậy
#    là job đỏ vĩnh viễn kèm chẩn đoán trỏ sai nguyên nhân.
if [ "$st" -eq 0 ] \
   && ! grep -qE '^enforcement[[:space:]]*:[[:space:]]*off[[:space:]]*(#.*)?$' _acceptance/config.yaml \
   && ! printf '%s\n' "$out" | grep -q '^pre-merge-check: rules ran='; then
  echo "cổng thoát 0 mà KHÔNG chạy luật nào — kiểm lại đường dẫn repo (working-directory)"
  exit 1
fi

# giữ NGUYÊN mã thoát của cổng: 1 = feature vi phạm, 2 = lỗi nội tại của cổng.
exit $st
```

Nếu sổ lệch, script in `VIOLATION [ledger]: ...` và thoát **2**. Đây là lỗi NỘI
TẠI của cổng — một khối luật bị trượt qua — **không phải** lỗi trong thay đổi
của bạn: gửi toàn bộ output cho maintainer của kit, đừng sửa feature để né nó.
`enforcement: off` tắt cả sổ (off là off toàn cục); `warn` KHÔNG hạ điểm nghẽn.
Lý do và trade-off: [ADR 0006](docs/adr/0006-rules-ledger-fail-closed-at-output.md).


`--base` bật **backstop chống né T1**: PR đổi code gated mà không mang artifact
`_acceptance/` nào → VIOLATION. Không truyền base → backstop chỉ in NOTE (chủ đích,
để nâng cấp kit không làm đỏ CI cũ — nhưng hãy wire nó).

### 5.4 Chuyển từ chợ cũ `acceptance-gate-kit`

Dành cho kho đang chạy kit 2.39 trở về trước, cài từ chợ `acceptance-gate-kit`. Từ 3.0.0 kit sống ở kho
`phanlemanh/delivery-loop`: chợ tên `delivery-loop`, sáu plugin ở `plugins/<tên>/`. Ba plugin đổi tên (`dieu-phoi` →
`dispatch`, `road-map` → `roadmap`, `tri-thuc` → `knowledge`), mười hai lệnh và hai skill đổi tên, **không có bí danh
tên cũ**. Bảng tên đủ ở CHANGELOG, mục 3.0.0 «Ai bị ảnh hưởng»; dạng máy đọc ở `migration/chay-thu-phien/bang-ten.json`.

**Cài chợ mới KHÔNG tự chuyển một kho đang dùng kit cũ.** Nó thêm sáu plugin mới CẠNH plugin cũ. Máy còn bật plugin
của chợ cũ ở phạm vi người dùng thì một phiên nạp CẢ HAI bản và có lệnh trùng tên. Vì thế kho phải tự đổi năm chỗ dưới
đây; bốn chỗ đầu đi chung MỘT PR, chỗ thứ năm làm trên từng máy trước khi gộp PR ấy.

1. **`.claude/settings.json` của kho.** Khai chợ `delivery-loop`, bật sáu plugin dạng `<tên>@delivery-loop`, và TẮT
   ĐÍCH DANH (`false`) sáu plugin của chợ cũ dạng `<tên>@acceptance-gate-kit` — dòng tắt ở phạm vi kho thắng dòng bật ở
   phạm vi người dùng, nên máy nào còn bật bản cũ cũng không nạp nó trong kho này. Mười hai dòng bật/tắt:

   ```json
   {
     "extraKnownMarketplaces": {
       "delivery-loop": {
         "source": { "source": "github", "repo": "phanlemanh/delivery-loop" }
       }
     },
     "enabledPlugins": {
       "acceptance-gate@delivery-loop": true,
       "feature-loop@delivery-loop": true,
       "diagram-design@delivery-loop": true,
       "dispatch@delivery-loop": true,
       "roadmap@delivery-loop": true,
       "knowledge@delivery-loop": true,
       "acceptance-gate@acceptance-gate-kit": false,
       "feature-loop@acceptance-gate-kit": false,
       "diagram-design@acceptance-gate-kit": false,
       "dieu-phoi@acceptance-gate-kit": false,
       "road-map@acceptance-gate-kit": false,
       "tri-thuc@acceptance-gate-kit": false
     }
   }
   ```

   Các dòng khác đang có trong tệp (ví dụ `superpowers@claude-plugins-official`) giữ nguyên. `dispatch`, `roadmap`,
   `knowledge` là ba plugin bật theo lựa chọn của kho: kho trước đây không bật bản cũ của plugin nào thì bỏ dòng
   `true` của plugin ấy, vẫn giữ đủ sáu dòng `false`.
2. **Lượt kiểm tự động (§5.3).** Đổi kho kéo kit sang `https://github.com/phanlemanh/delivery-loop`, ghim ở thẻ
   `v3.0.0` (`KIT_SHA` mang sha của thẻ, hoặc bước «Lấy kit» lấy `refs/tags/v3.0.0`), và đặt `CLAUDE_PLUGIN_ROOT` vào
   `<bản kit>/plugins/acceptance-gate` — gốc kho kit không còn là gốc plugin lõi. Kho nào tự gọi thêm script của
   feature-loop qua gốc lõi thì đổi sang `<bản kit>/plugins/feature-loop/scripts/…`. Hồ sơ nào có eval kéo kit theo
   thẻ thì ghim lại sau khi đổi.
3. **Tệp của kho đọc khoá `<tên>@acceptance-gate-kit` để tìm gốc kit** (script, cấu hình — tìm bằng
   `git grep -n 'acceptance-gate-kit'`): đổi sang khoá `<tên>@delivery-loop`, ba plugin đổi tên thì đổi cả tên. Gốc
   plugin lõi trong bản clone chợ nay là `~/.claude/plugins/marketplaces/delivery-loop/plugins/acceptance-gate`.
4. **Tệp sống còn nhắc tên lệnh cũ** (tài liệu, cấu hình, lời dặn cho phiên như `CLAUDE.md`): đổi theo bảng tên. Hồ
   sơ đã khép là sử liệu — để nguyên.
5. **Trên từng máy dev, TRƯỚC khi gộp PR.** Thêm chợ mới rồi cài sáu plugin `<tên>@delivery-loop`, để phiên mở sau
   khi gộp có sẵn bản mới. Lệnh thêm chợ và lệnh cài ở §5.1 — mục này không chép lại; ba plugin bật theo lựa chọn
   cài ở phạm vi kho, như README trong `plugins/<tên>/` của từng plugin dặn. Kiểm bản cài bằng chế độ `--may` của §7.2.

**Không phải đổi:** hồ sơ `_acceptance/` đã có (phán quyết của lưới trước-merge trên chúng không đổi) · khoá cấu
hình trong `_acceptance/config.yaml` (không khoá mới, không khoá đổi tên) · giá trị trạng thái hồ sơ và khuôn hồ sơ ·
tên tác tử chấm, chữ người đọc (thẻ, thông báo, tên các cổng), tên script nội bộ.

**PR chuyển chợ có thể là một vòng có cổng người.** PR ấy chạm tệp workflow và `.claude/settings.json`; đường nào
trong đó kho khai ở `risk_tiers.t3_paths` thì lưới trước-merge đòi PR mang một hồ sơ nghiệm thu được chấm cho chính
thay đổi ấy. Mở vòng bằng `/feature-loop:feature-loop` như mọi việc T3 — không sửa tay rồi gộp.

**Tự kiểm bằng tay sau khi gộp.** Mở một phiên MỚI ở gốc kho rồi xem danh sách plugin phiên đã nạp: plugin của kit
chỉ còn sáu dòng `@delivery-loop` (hoặc ít hơn, đúng số dòng `true` kho giữ), không dòng `@acceptance-gate-kit` nào,
và không lệnh nào hiện hai lần.

**Lỗi sau khi chuyển: sửa đi lên, không lùi về chợ cũ.** Kho cũ đã đóng băng ở `v2.39.0` và không nhận bản vá nào
nữa. Gặp lỗi do bản mới thì mở vấn đề ở kho này; bản vá đi trong một mốc 3.x kế tiếp, rồi kho đổi thẻ đã ghim ở
bước 2 (và `ref` của chợ trong `.claude/settings.json`, nếu kho có ghim) sang mốc ấy. Hồ sơ `_acceptance/` không
phải đổi khi đổi mốc.

## 6. Vận hành hằng ngày

### 6.1 Luồng khuyến nghị — `/feature-loop:feature-loop`

```
/feature-loop:feature-loop <mô tả tính năng>     # bắt đầu
/feature-loop:feature-loop <slug>                # resume — đọc status, vào đúng stage
```

Máy tự chạy S1→S5; bạn chỉ làm việc ở các điểm dừng:

**🚪 Cổng 1 — duyệt tiêu chí (điểm dừng đáng giá nhất).** Máy trình thẻ quyết định
(`/acceptance-gate:acceptance-card <slug>`) bằng ngôn ngữ sản phẩm: "sẽ làm / sẽ KHÔNG làm" + cờ phủ
biên. Bạn kiểm:

- Tiêu chí Given/When/Then đúng ý nghiệp vụ? Thiếu ca biên/ca *không được xảy ra*?
- `Out of scope` có tối thiểu 2 mục thật không?
- Mỗi AC có ≥1 eval, executor hợp lý (ưu tiên máy nhất có thể)?

Duyệt xong máy ghi `approved_by` + `approved_at` (hook chặn contract tiến lên mà thiếu
bước này). Muốn bỏ cổng? Nói rõ — máy ghi `gate1_skipped: true` làm dấu vết audit.

**🚪 Cổng 1.5 (chỉ T3)** — duyệt plan: task list + files + thứ tự.

**🚪 Cổng 2 — ký nghiệm thu.** Evidence máy-viết đã được **commit trước đó**
(cuối S4). Bạn:

1. Đọc thẻ quyết định / trang `evidence-page` (bảng per-eval, screenshot slideshow).
2. Tự tay kiểm **chỉ** các item `UNCERTAIN` (T3: **mọi** judgment item) → nhờ agent điền
   `human_override: <Tên> <ngày>` (agent ghi thì hook mới re-validate được).
3. Verdict `PENDING-JUDGMENT` → nhờ agent nâng thành `PASS`.
4. Điền `human_signoff: <Tên> <ngày>`.
5. **Commit các sửa đổi Cổng-2** — một lượt, không phải tách riêng (ADR 0012).
   Dấu vết "người đã duyệt" nằm ở forge: bạn approve / bấm merge PR. Lưới
   trước-merge in một dòng «chữ ký mới trong diff — <tên> <ngày>» khi chữ ký
   xuất hiện lần đầu trong PR, để chỗ đó không vô hình với người merge.

Sau đó máy set `status: signed-off` và S5 tạo PR theo quy trình repo.

### 6.2 Luồng gọn — chỉ plugin acceptance-gate

Không dùng feature-loop (không cài superpowers, muốn tự code tay):

```
/acceptance <tên tính năng>   # Phase 1+2: contract + evals → Cổng 1
# ... code như bình thường; xong thì agent set contract status: implemented ...
/acceptance <slug>            # Phase 3: verify subagent context sạch → evidence → Cổng 2
```

Khác biệt: verify chạy bằng một fresh context/subagent khi runtime có, hoặc một
grader pass tách biệt khi không (không fan-out đa agent như S4), nhưng **cùng
template, cùng evidence rules, cùng CI** — mức bằng chứng không đổi.

### 6.3 Lệnh tiện ích

| Lệnh | Dùng khi |
|---|---|
| `/acceptance-gate:acceptance-status` | Xem trạng thái mọi tính năng trong `_acceptance/` |
| `/acceptance-gate:acceptance-card <slug>` | Render thẻ quyết định Cổng 1/Cổng 2 (tự nhận cổng theo trạng thái) |
| `/acceptance-gate:approve [slug]` | Ghi quyết định Cổng 1: card → 1 câu hỏi → máy ghi `approved_by`/`approved_at` sau YES tường minh (không bao giờ tự duyệt) |
| `/acceptance-gate:signoff [slug]` | Trợ lý Cổng 2: precondition → `human_override`/`human_signoff` → ghi và commit một lượt → re-check pre-merge |
| `/acceptance-gate:acceptance-report` | Sức khoẻ cổng: verdict mix, số vòng verify, vệ sinh gate (skip/bypass/stale) — read-only |
| `node scripts/evidence-page.js --root . --slug <slug>` | Trang HTML evidence đầy đủ: output, screenshot slideshow, checklist Cổng 2 |
| `node scripts/eval-coverage-lint.js . --slug <slug>` | Lint phủ biên: tiêu chí ngưỡng thiếu ca *không-được-bắn*, out-of-scope thiếu eval âm |
| `node scripts/config-patch.mjs --key <a.b.c> --value <v> --write` | Ghi key mới vào config.yaml an toàn (dry-run mặc định, `.bak`, từ chối đè key sống) |

### 6.4 Quy tắc vàng khi bị chặn

Hook chặn nghĩa là **bằng chứng thiếu, không phải chữ sai**. Sửa evidence — chạy
verifier thật, điền số thật. REJECT trung thực luôn hợp lệ và không bao giờ bị chặn;
mọi cách "sửa lời cho lọt" đều để lại dấu vết ở lớp sau (re-check, provenance, run-log).

### 6.5 Lượt soi ngoài-hợp-đồng — `/code-review ultra` tại Cổng 2 (tuỳ chọn)

Lưới của kit chỉ đo **cái đã khai**: một bug không nằm trong AC nào — race,
lỗ bảo mật, ca biên chưa ai nghĩ ra để khai — thì mọi eval vẫn xanh và hai cổng
vẫn qua. `/code-review ultra` của Claude Code (đội agent trên cloud tìm bug +
bước verify lọc tố-oan) không biết hợp đồng của bạn, và chính vì thế nó phủ
đúng lớp mù đó. Ràng buộc cứng: **người bấm mới chạy** (máy không được tự gọi)
và **tính phí theo lượt** — nên nó là bảo hiểm mua lẻ, không phải một tầng lưới
thường trực.

**Nhịp bấm** — dính vào phiên ký Cổng 2 để không tốn thêm thời gian chờ hay
lần gọi người nào:

1. S4 PASS, máy báo chờ ký → việc **đầu tiên** của phiên ký là bấm
   `/code-review ultra` trên nhánh.
2. Trong lúc nó chạy trên cloud (~5–10 phút, terminal vẫn rảnh), đọc thẻ quyết
   định / trang evidence như thường.
3. Finding về trước lúc ký → ký hoặc veto **một lần**. Finding đỏ thật → veto;
   vòng lặp tự xử đúng nghi thức (sửa → evidence stale → vòng verify mới).

**Đừng** bấm sau khi đã ký: finding lúc đó ép sửa code sau verify, evidence hoá
stale và chữ ký vừa ký thành vô hiệu. Cũng đừng bấm giữa lúc S4 còn lặp — soi
bản nháp là đốt một lượt phí lên code sắp đổi.

**Khi nào đáng bấm** — phép thử một câu, hỏi ngay trước khi mở phiên ký:

> Nếu vòng này có một bug KHÔNG nằm trong AC nào lọt qua, đảo nó sau merge có
> đắt hơn một lượt soi (phí một lượt + ~10 phút) không?

- **Đắt → bấm**: PR chạm `t3_paths` (bug thành false-green im lặng trên mọi
  repo dùng kit); chiến dịch phát hành; code chạm tiền / dữ liệu người dùng /
  bảo mật; diff rộng hơn hẳn phần AC phủ.
- **Rẻ → thôi**: vòng T1/T2 thường (lưới eval + reviewer S4 là đủ);
  docs/config/bản đồ máy vẽ (không có lớp bug-ngoài-hợp-đồng để tìm).

Mục này là khuyến nghị vận hành, **không có răng máy** — không hook/CI nào
chặn theo nó; finding của lượt soi là chất liệu cho người quyết tại cổng,
không thay được evidence của eval.

### 6.6 Chạy đợt Điều phối – Thợ (plugin dispatch)

Khi kho có nhiều hàng làm song song, plugin thứ tư `dispatch` chạy chúng thành một
**đợt**: một **phiên giám sát**, vài **dãy** (mỗi dãy một phiên thợ làm tuần tự
các hàng của nó bằng `/feature-loop:feature-loop`), và một **bộ phát lịch** giữ
khoá tài nguyên (S4, đường nền, merge) để hai dãy không chấm chồng nhau. Từ vựng
ở `CONTEXT.md`, mục «Điều phối – Thợ».

**Cài theo kho, không theo máy.** Bật gói ở phạm vi dự án của đúng kho cần chạy
đợt (cách cài gói: mục 5), cùng số phiên bản với feature-loop. `/acceptance-gate:acceptance-init`
không tự bật nó; ở kho không có đợt, bốn hook của gói im.

**Gói đợt — khai một lần mỗi kho.** Ổ cắm `dieu_phoi.goi_dot` trong
`_acceptance/config.yaml` trỏ thư mục gói đợt, `{ten}` thay bằng tên đợt (ví dụ
`goi/dot-{ten}`). Thư mục ấy có `dieu-phoi.config.json`, `hang-viec.json` (các dãy
và hàng) và `LUAT-rieng.md` (luật riêng của kho cho thợ). Hàng có thể lấy thẳng từ
lộ trình bằng khoá `nguon_hang` (`<tệp>:<mã>` hoặc `<tệp>@<ngày mốc>`); gói chỉ khai
phần thi công (dãy, ưu tiên). Vắng khoá → `/dispatch:open` dừng và nói đúng việc
khai, không dựng đợt tay.

**Năm lệnh:**

| Lệnh | Làm gì | Ai gõ |
|---|---|---|
| `/dispatch:open <tên>` | Dựng đợt từ gói, trình **thẻ khởi tạo** (dãy, hàng; hỏi quyền tự merge và `build` cho hàng còn chờ Cổng Đáng), rồi khi người duyệt thì chạy bộ phát lịch và mở chip cho từng dãy. Chạy lại được: chẩn đoán trước, làm đúng phần thiếu | người, ở phiên sẽ làm giám sát |
| `/dispatch:status` | Pha, khoá đang giữ, hàng chờ lượt, chờ người, tiến độ từng dãy kèm nhóm kế hoạch. Chỉ đọc; cùng hàm mô hình với **bảng đợt** `bang.html` | bất kỳ phiên nào |
| `/dispatch:close` | Trình **thẻ đóng đợt** (hàng phát sinh, lớp phủ ưu tiên), khi người duyệt thì hoàn tất merge dở, dừng bộ phát lịch, dọn | người, ở phiên giám sát |
| `/dispatch:resume` | Nối lại đợt sau khi app khởi động lại, hết ngữ cảnh, Monitor hết hạn hay đổi tài khoản: nhận vai giám sát, chạy lại bộ phát lịch nếu chết, giăng lại Monitor và lịch 30′, chỉ mở chip cho dãy không còn **nhịp sống**. Dạng `--nhe` cho mỗi lần thức | người, ở bất kỳ phiên nào trong kho |
| `/dispatch:handoff [lý do]` | Bàn giao trước khi đổi tài khoản: ngừng cấp lượt mới, nhắc thợ commit WIP và báo xong, máy dựng hồ sơ bàn giao từ git rồi báo một câu để tài khoản kia gõ `/dispatch:resume`. Bộ phát lịch cũng tự vào bàn giao khi mức dùng chạm ngưỡng của đợt | người, hoặc giám sát khi nhận sự kiện chạm hạn mức |

Cả năm lệnh **không** khoá model-invocation (khác bảy thao tác cổng người), nhưng
`mo-dot` và `dong-dot` mang khối «chữ quyết của người»: chữ duyệt thẻ, chữ `build`,
quyền tự merge chỉ nhận từ người gõ — máy chép nguyên văn vào hồ sơ, không tự
sinh, không điền sẵn vào dòng mời.

**Vòng đời đợt.** Pha `nhap` (vừa mở, chờ duyệt thẻ) → `dang-chay` ⇄ `tam-dung` →
`dang-dong` (chỉ còn cấp khoá merge). Đổi pha bằng CLI của gói kèm người và lý do;
mỗi lần đổi ghi một dòng Nhật ký ở `LUAT.md` của đợt. Đổi kế hoạch giữa đợt
(đẩy một hàng lên, thêm hàng, cho một dãy nghỉ) đi qua lệnh `hang` của CLI và
là lớp phủ CỦA ĐỢT — đổi lâu dài thì sửa tệp lộ trình bằng PR.

**Hai kho, một máy.** Khoá S4 có thêm một tầng cấp máy (`~/.claude/dieu-phoi/may/`):
hai kho chạy đợt trên cùng máy không bao giờ chấm S4 chồng nhau; khoá của đợt đã
đóng hay đã chết được thu hồi.

**Vào phiên khi đợt đang chạy.** `/acceptance-gate:start` in một dòng «đợt <tên>
đang chạy → /dispatch:status», và hàng kế của lộ trình mà một dãy đang giữ không còn
là lựa chọn mở — tránh hai phiên mở cùng một hàng.

**Sau sự cố: một lệnh `/dispatch:resume`.** CLI tính kế hoạch cho từng dãy — không làm gì (còn nhịp sống
hoặc giữ khoá), nhắn dãy giăng lại lệnh chờ, mở phiên mới, hay báo người (worktree mất, dãy đứng chờ người, đợt
chưa có nhịp sống) — phiên chỉ làm đúng hành động ấy. Lịch 30′ của đợt chạy `danh-thuc`: chỉ khi CÓ việc chờ
(yêu cầu chưa trả lời, dãy chờ người, sự kiện cần phán sau lần thức cuối, đợt đứng quá ngưỡng) thì mới nhắn giám sát, và báo chủ
kho khi giám sát không còn nhịp sống. Thợ và giám sát ghi vào thư mục đợt bằng lệnh con của CLI (`xin`, `nha`,
`yeu-cau`, `tra-loi`, `nhat-ky`) — không dùng công cụ ghi tệp, vì thư mục đợt nằm ngoài worktree của phiên.
Kho khai thêm phép kiểm môi trường riêng (`.env`, Docker…) bằng khoá `kiem_moi_truong` của cấu hình đợt.

**Đổi tài khoản giữa đợt: `/dispatch:handoff` rồi `/dispatch:resume`.** Mức dùng hạn mức đọc từ mod của
gói (mỗi khi một cửa sổ nhích một điểm), từ `get_usage` mỗi lần giám sát thức và mỗi lần lịch 30′ chạy, vào
`han-muc.json` của đợt. Khoá `han_muc` của cấu hình đợt khai bốn ngưỡng (khuôn đề xuất `80 · 90 · 20 · 45`;
chủ kho duyệt khẩu vị ở thẻ khởi tạo): chạm ngưỡng báo trước → một dòng báo; chạm ngưỡng bàn giao mà cửa sổ sắp
đặt lại → máy tự chờ, không đổi tài khoản; còn xa → đợt tự vào **bàn giao tài khoản**. Thợ nhận lời nhắc ngay
trong phiên, commit WIP và báo xong; máy dựng `ban-giao.json` từ git; chủ kho đăng nhập tài khoản kia, mở một
phiên trong kho và gõ `/dispatch:resume` — lệnh đọc mức dùng của tài khoản mới, đóng bàn giao vào lịch sử và
đưa đợt về đúng pha trước đó. Thợ chết vì hạn mức giữa chừng thì hook `StopFailure` commit WIP thay (trừ khi
đang chấm) và đưa đợt vào bàn giao.

## 7. Tra cứu enforcement — hook và CI chặn gì

```mermaid
flowchart LR
  subgraph W["⏱️ Lúc AI GHI file — hook (chỉ thấy agent edit)"]
    direction TB
    W1["L1 SHAPE — PASS thiếu run_id / exit 0 /<br/>verifier / verified_at; verified_commit không phải SHA"]
    W2["L1 CONSISTENCY — report PASS chứa<br/>exit≠0 hay 'verdict: FAIL'"]
    W3["L2 SUBSTANCE — verifier manual/không tồn tại"]
    W4["L2 PROVENANCE — run_id không có trong run-log.jsonl"]
    W5["L3 JUDGMENT — UNCERTAIN thiếu human_override<br/>(T3: mọi judgment item)"]
    W6["Contract guard — nhảy cóc Cổng 1"]
  end
  subgraph C["🚦 Lúc MERGE — CI pre-merge (thấy mọi thứ đã commit + git history)"]
    direction TB
    C1["Gate 1 có thật: approved_by / gate1_skipped"]
    C2["Report PASS + human_signoff"]
    C3["Provenance: bypass_used / enforcement_mode"]
    C4["Chữ ký người: quyết định ghi trong hồ sơ<br/>(trách nhiệm đọc ở forge)"]
    C5["Evidence không STALE (verified_commit vs diff)"]
    C6["Re-check L1/L2/L3 trên file đã commit (recheck)"]
    C7["Backstop T1: code gated đổi mà PR không có artifact"]
    C8["Lint config.yaml 2-space"]
  end
  W -->|"commit"| C
```

**Hook** (`enforcement: strict|warn|off`; bypass khẩn cấp `ACCEPTANCE_GATE_BYPASS=1`):

| Luật | Chặn khi | Xử lý đúng |
|---|---|---|
| L1 SHAPE | PASS thiếu `run_id`(≥4 ký tự)/`exit_code: 0`/`verifier`/`verified_at`; `verified_commit` có mặt nhưng không phải hex SHA 7-40 | Chạy verifier thật; `verified_commit` = nguyên văn `git rev-parse HEAD` |
| L1 CONSISTENCY | Report PASS chứa token `exit_code: 1`/`exit=1` hay chuỗi `verdict: FAIL` (kể cả trong log dán) | Sanitize excerpt; nếu có eval fail thật → verdict REJECT |
| L2 SUBSTANCE | Verifier là "manual review"/heuristic, script không tồn tại, `config:` key không resolve | Verifier = script thật hoặc `config:executors.<type>.<surface>` |
| L2 PROVENANCE | `run-log.jsonl` tồn tại mà report chứa `run_id` không có trong log | Verify lại — không mint run_id tay |
| L3 JUDGMENT | `UNCERTAIN` chưa có `human_override` giá trị thật; T3 thiếu override trên mọi judgment | Người kiểm rồi điền qua agent |
| L2 OBSERVED | Report PASS schema v2: block có `screenshot:` thiếu `observed:` thực chất (≥20 ký tự, không placeholder) — chặn cả lúc hook ghi lẫn CI recheck | Mở từng frame bằng Read, viết observed thật; report cũ (v1) chỉ bị NOTE |
| Contract guard | Đặt `status: approved/signed-off` khi `approved_by` rỗng; `draft` → `implemented/verified` nhảy cóc (tha khi `gate1_skipped: true`) | Duyệt Cổng 1 tử tế |

**CI pre-merge** — với mọi feature T2/T3 có status `implemented`+:

| VIOLATION (chặn merge) | NOTE (cảnh báo, không chặn) |
|---|---|
| Thiếu evidence-report / verdict ≠ PASS | `recheck: warn` — banner "backstop đang advisory" |
| `approved_by` rỗng, không `gate1_skipped` | `gate1_skipped: true` — dấu vết bỏ Cổng 1 |
| `bypass_used: true` không có `bypass_ack` | Report cũ không có `verified_commit` / `run-log.jsonl` |
| `enforcement_mode: off` lúc verify | `verified_commit` không tìm thấy trong clone (rebase/shallow) |
| `human_signoff` rỗng | Không truyền `--base` — backstop T1 tắt |
| `human_signoff` là **giữ-chỗ** — khớp tiền tố `pending`/`tbd`/`todo`/`n/a`/`none`/`unsigned`/`waiting`, một `>` `|` `-` trần, hay template `<…>` chưa điền (1.24.0) | Kèm dòng NOTE nói rõ bảng tiền tố này NGẮN và CỐ ĐỊNH — `FIXME`, `LGTM`, `ok`, hay một cách viết bằng ngôn ngữ khác đều QUA; đổi cách viết **không** phải là cách sửa |
| Thư mục **tự khai đã phát hành** (evidence `verdict: PASS`, hoặc contract `status: implemented`+) nhưng **không có `contract.md`** — slug vô hình với cổng (1.24.0) | |
| Thư mục tự khai đã phát hành nhưng contract **thiếu `risk_tier` hoặc `status`** — cùng lớp tàng hình (1.24.0) | Scaffold bỏ hoang (chưa khai gì, **không** evidence, PR không chạm code chịu cổng) vẫn im lặng — đúng thiết kế, không phải lỗ |
| Hồ sơ **status chưa arm cổng** (`draft`/`approved`) mà **đã có `evidence-report.md`** (verdict bất kỳ) trong phạm vi diff PR — hoặc nằm trong PR **đổi code chịu cổng** — «hồ sơ có bằng chứng nhưng status chưa arm cổng»: cửa thứ ba của lớp tàng hình, vấp thật vòng 4 `release-2-2-0` (2.2.x). Hai lối ra trong thông điệp: đặt `implemented` để cổng chấm, hoặc gỡ evidence / tách hồ sơ khỏi PR | Không dựng được phạm vi diff (không `--base`) → xét mọi slug như luật staleness |
| `gap_probe: required` + slug trong diff PR thiếu `gap-probe.md` hợp lệ và thiếu entry descope | `gap_probe: advisory` (mặc định) cùng tình huống · `verdict: probe-failed` · đã bỏ có chủ đích theo entry ledger · không có `--base` nên luật bỏ qua |
| `gap_probe` khai giá trị không hợp lệ (sai chính tả) | |
| Chữ ký là chuỗi giữ-chỗ (không nêu tên người) | Chữ ký sinh cùng commit với thân báo cáo — từ 2.1 KHÔNG còn là vi phạm (ADR 0012) |
| Evidence STALE — file ngoài `_acceptance/` + ngoài `t1_skip_globs` đổi sau `verified_commit` | |
| `recheck: strict` + evidence đã commit rớt luật L1/L2/L3 | |
| Làn re-pin chống lưng `verified_commit` **không chạy lại eval máy của hồ sơ** — dòng `kind:repin` thiếu `evals_exit` (kể cả dòng đời cũ, không mốc ngày), thiếu eval `test`/`script` nào của `evals.yaml`, có eval ≠ 0, hoặc hồ sơ không có `evals.yaml` — soi MỌI hồ sơ trong kho, không thu theo diff PR (2.9.0, xem §7.1) | |
| Backstop T1 (`--base`): đổi `t3_paths`/file non-T1 mà PR không có `_acceptance/` | |
| config.yaml có tab / indent lẻ | |

**Sau chữ ký — lưới không chặn oan** (hồ sơ `luoi-sau-chu-ky-chan-oan`). Bốn luật, mỗi luật kèm đối chứng: vật đổi thật
sau chữ ký thì vẫn chặn như trước.

- **Móc trước khi đẩy — lớp «đã ký, chờ ghim lại»** (`[da-ky-cho-ghim-lai]`). Hồ sơ đã ký (`signed-off` hay
  `machine-cleared`) vừa gộp nhánh chính thì lưới in «bằng chứng cũ» vì tệp nhánh chính mang vào. Móc cho lần đẩy này đi,
  in khối dưới «dở theo thiết kế» kèm dòng lối ra, **chỉ khi** mọi tệp cũ (dòng lưới in và danh sách bộ xét của móc) có
  nội dung ở cây gộp trùng đỉnh nhánh chính — nhánh không tự đổi vật nào sau ký. Một tệp nhánh tự đổi, hay không đọc được
  danh sách → chặn như trước. **CI vẫn chặn gộp** với cùng dòng «bằng chứng cũ» tới khi ghim lại xong: móc chỉ thôi chặn
  lần đẩy mà lối ra (ghim lại, cần CI chạy trên chính commit ấy) cần tới.
- **Lệnh commit và đẩy một dòng.** Móc chạy TRƯỚC lệnh, nên `git commit … && git push` bị xét trên cây chưa có commit sắp
  tạo. Khi móc chặn một lệnh như thế, lời chặn thêm đúng một dòng cuối: tách thành hai lệnh (commit, rồi đẩy). Lệnh đẩy đơn
  và lần đi: chữ như trước từng byte.
- **Tệp chữ do kho khai — khoá `tep_chu_ho_so`.** Ngoài `opportunity.md` và `decisions.jsonl`, kho khai được tệp chữ riêng
  của mình ở gốc thư mục hồ sơ (tệp đo, tệp ghi chép): `tep_chu_ho_so: [so-do-vong.json]` (hay danh sách khối `- tên`).
  PR chỉ đổi những tệp ấy thì hồ sơ không bị xét bằng chứng cũ — lưới in `NOTE [<hồ sơ>]: sửa tệp chữ …`. Mỗi mục phải là
  một tên tệp trơn — không `/`, không glob — và không trùng tệp khuôn vật của kit (khối `TEP-KHUON-VAT` của
  `lib/evidence-core.cjs`: `contract.md`, `evals.yaml`, `evidence-report.md`, `run-log.jsonl`, …). Mục sai bị bỏ — tệp
  mang tên ấy vẫn là vật — và lưới in một dòng `NOTE: tep_chu_ho_so bỏ mục sai dạng — …` gọi tên nó. Lưới đọc khoá ở
  **nhánh chính**, không ở đỉnh PR: PR vừa thêm khoá vừa đổi tệp vẫn bị xét. Eval có `paths` phủ tệp thì tệp là vật. PR
  đổi tệp chữ cùng một tệp vật vẫn bị xét. Kho không khai khoá: lưới chạy như trước từng byte.
- **Luật cross-layer đọc mọi mã trong `criterion`.** Eval `layer: backend-effect` khai `criterion` là danh sách
  (`AC-1, AC-2, AC-3` hay `[AC-1, AC-3]`) nay phủ mọi mã trong danh sách, không chỉ mã đứng đầu. Biên không-số giữ
  nguyên: `AC-1` không khớp `AC-16`, `AC-7 (ghi sổ phía sau)` vẫn khớp `AC-7`.

Cùng hồ sơ, ở lượt chấm, chỉ ở kho khai `risk_tiers.stale_scope: paths` (kho mặc định không chạy bộ lọc nên không có gì
để cảnh báo): khai báo làm bộ lọc bằng chứng cũ theo `paths` lùi về luật «mọi vật đổi là cũ» — mục `paths` sai dạng (gạch
chéo cuối, `./`, khoảng trắng, glob khớp thư mục) hay eval `judgment`/`ui-check` không khai `paths` mà không tự khai
`status: not-run` — nay có một dòng cảnh báo của `s4-args` mỗi mục và một cờ vàng trên thẻ Cổng Bằng chứng. Không chặn,
tệp args không đổi.

**Các lối thoát đều CÓ dấu vết** — dùng được, nhưng không tàng hình:

| Lối thoát | Dấu vết để lại |
|---|---|
| `gate1_skipped: true` | NOTE ở mọi lần pre-merge |
| `ACCEPTANCE_GATE_BYPASS=1` | `bypass_used: true` đóng dấu trong report; CI chặn tới khi có `bypass_ack: <tên> <ngày>` |
| `enforcement: warn/off` | Đóng dấu `enforcement_mode` — CI cảnh báo/chặn |
| `recheck: warn/off` | Banner WARNING mỗi lần chạy CI |
| Entry `decisions.jsonl` mở đầu `"bỏ gap-probe"` | NOTE nêu `id` entry ở mỗi lần pre-merge; thẻ Cổng 1 cũng nhận cùng luật |
| `gap_probe: advisory/off` | `advisory` in NOTE mỗi lần chạy; `off` thì im — dùng khi repo cố ý không theo nghi thức này |

### 7.1 Re-pin theo bản phát hành, không theo từng lần merge

Mỗi lần một thay đổi **chạm engine** vào nhánh chính, mọi hồ sơ đã ký trước đó
hoá cũ — đó là ĐẶC TÍNH của luật staleness, không phải lỗi. Cái phải quản là
**nhịp trả giá**, vì nó nhân thẳng theo số vòng chạy đồng thời: N vòng × mỗi
lần merge = N−1 hồ sơ phải ghim lại. Từ 16/08 ghim lại là **làn máy-một-mình**
(nghi thức re-pin trong `feature-loop/skills/feature-loop/SKILL.md`: một lượt
làn, N chữ ký) — không tốn lượt gọi người, nhưng vẫn tốn lượt chấm và thời
gian CI cho mỗi hồ sơ.

Chính sách (owner duyệt trong charter 07/08, mục 1d):

- Thay đổi chạm engine **gom về một mốc phát hành**, không rải lẻ.
- Ghim lại chạy **một chiến dịch cho mỗi bản phát hành**, không phải mỗi lần
  merge. Trong một bản phát hành, hồ sơ cũ hoá cũ là trạng thái **chấp nhận
  được** — không ai phải đuổi theo.
- Repo tiêu thụ nhận engine mới **theo bản phát hành có chủ đích**; không đổi
  engine dưới chân một tính năng đang giữa vòng lặp.
- Một vòng đang chạy bị chặn thật vì hồ sơ hoá cũ giữa hai bản phát hành thì
  đó là **vấp thật** — ghi sổ và ghim lại riêng làn đó, đừng nâng thành chiến
  dịch ngoài lịch.
- **Mốc phát hành KHÔNG dựng răng** — ca vĩnh viễn P200 canh nhất quán, người
  đọc diff 3 dòng (bài học ba mốc 2.0.0/2.1.0/2.2.0 đều tự dựng răng dùng-một-lần
  và đều thủng — `_acceptance/release-2-2-0/contract.md` Notes + gap-probe P0).

Máy đã có sẵn hai đường rẻ để chiến dịch không phình: ghim lại **theo diff**
(chỉ làn nào thật sự bị diff chạm mới phải chạy lại) và **một làn máy — nhiều
chữ ký** (đo một lần, ký gộp).

**Làn ghim lại phải chạy lại eval của CHÍNH hồ sơ (2.9.0).** Trước 07/09/2026
làn re-pin chỉ chạy bốn lệnh suite của kho; dòng `kind:repin` chỉ mang
`suites_exit`, không gì buộc chạy lại `evals.yaml` của hồ sơ được ghim. Ca thật
(kho `crm-onehub`, sổ vấp 07/09): một hồ sơ đã ký mất tiền đề sau lần hợp nhất
88 commit vẫn ghim lại xanh và đi thẳng nhánh chính, CI xanh suốt — luật
lệch-cây chỉ so `verified_commit` với cây, còn cái pin thì làn dời được. Nay làn
là **một script**, không phải lời dặn: `plugins/feature-loop/scripts/repin-lane.mjs`
chạy `feature_loop.suite_keys` **và mọi eval `test`/`script` của từng hồ sơ**
tại HEAD (lệnh trùng chạy một lần), đỏ thì exit 1 và không ghi gì, xanh thì tự
ghi dòng repin có `evals_exit` + section Re-pin rồi tự kiểm bằng
`recheck-evidence.cjs`. Bên đọc (recheck + pre-merge, MỘT nguồn luật
`checkRepinEvals` trong `lib/evidence-core.cjs`; repo tiêu thụ vendor thêm
`lib/eval-yaml.cjs` theo danh sách chép của `acceptance-init`) đòi đúng vật đó
trên làn chống lưng `verified_commit`. **Nhịp KHÔNG đổi**: vẫn một chiến dịch
mỗi bản phát hành — cái đổi là *một lượt làn* nay chứng cả eval của hồ sơ, không
chỉ suite của kho; «ghim lại theo diff» vẫn là đường rẻ hợp lệ, nhưng nó đi
vòng S4 delta (carry P1 theo `paths`), không đi re-pin. **Không có đường
đọc-cũ (owner quyết 08/09/2026, bỏ mốc `REPIN_EVALS_SINCE` đặt hôm trước):** làn
suite-only chưa bao giờ chứng được pin, nên hồ sơ ghim bằng nó là **nợ thật** —
recheck đỏ dù dòng ghi khi nào. Với chính kho kit, 49 hồ sơ đã ký mang nợ này
lúc luật ra đời (đo 08/09): **25** ghim lại ngay bằng một làn eval (run_id
`repin-20260908T035246Z-95429`), **24** còn lại — 6 eval đỏ thật vì răng mất
tiền đề sau các mốc sau chúng, 18 trỏ khoá `mirror_sync` đã gỡ — **lưu kho** theo
ADR 0015 (mốc `truoc-luu-kho-no-lan-2026-09-08`). Danh sách nợ
`SUITE_ONLY_LANE_DEBT` trong `tests/scripts/mirror-sync-grandfather.mjs` giữ
khung rỗng: nợ mới (nếu có) phải đặt tên ở đó, hai chiều, không nới reader. Ba
hồ sơ cuối trỏ khoá `mirror_sync` đã gỡ (ADR 0010) cũng lưu kho cùng ngày (mốc
`truoc-luu-kho-mirror-sync-2026-09-08`), nên cả hai danh sách nợ RỖNG và
`--recheck-all` trên kit về 0 vi phạm: từ 08/09 một hồ sơ đỏ ở recheck là lỗi mới. **Không phạm vi diff** (owner quyết
08/09, lần hai): luật soi MỌI hồ sơ trong kho ở MỌI lượt pre-merge, khác luật
recheck/staleness vốn thu theo diff PR (ADR 0010) — pin chưa chứng không được
nằm im chỉ vì PR không chạm nó. Hệ quả nhận: pre-merge của chính kit đỏ 49 vi
phạm cho tới khi chiến dịch ghim lại xong; repo tiêu thụ đỏ mọi PR kể từ mốc nhận
luật cho tới khi ghim lại mọi hồ sơ đã ký bằng làn eval — không có cờ nới. **Giới hạn khai, một ngưỡng ĐẾM ĐƯỢC:**
eval `ui-check`/`judgment` không chạy được trong làn máy nên re-pin KHÔNG chứng
lại chúng. Từ 2.18 làn nói ra thay vì im: dòng `kind:repin` mang
`evals_not_machine` (mọi id ngoài làn máy) và `evals_not_machine_touched` (những
id mà `git diff <pin cũ> HEAD` chạm `paths` của chính chúng), section Re-pin nêu
thêm `AC không có chốt máy`, và thẻ Cổng Bằng chứng in cả hai (từ 2.21 dòng ấy
mang thêm `wall_s` và `so_lenh` — thời lượng làn, không phải giới hạn; xem «Làn đỏ để lại
vết» bên dưới; từ 2.23 thêm `tong_ket` — tổng kết cuối lượt, cũng không phải giới hạn; xem «Năm khoá
của làn» bên dưới). Hồ sơ mang
`evals_not_machine_touched` phải đi vòng S4 delta — làn vẫn ghi pin, nó KHÔNG
chặn. Ngưỡng mở vòng CHẶN, đếm giữa hai bản phát hành:

```bash
grep -l '"evals_not_machine_touched"' _acceptance/*/run-log.jsonl 2>/dev/null | wc -l | tr -d ' '
```

≥1 hồi quy UI lọt qua một lượt ghim mang khoá đó → mở vòng. Lý do và các lối bị
loại: ADR 0014; ba lối tách hai nghĩa của `ui-check`:
`docs/plans/2026-09-20-hat-giong-tach-hai-nghia-ui-check.md`.

**Làn đỏ để lại vết (2.21).** Lệnh đỏ trong làn ghi nhật ký TRỌN (stdout + stderr) ra
`.acceptance-runs/<slug đầu>/repin-<run_id>/NN-<nhãn>.log` và in đường dẫn kèm 30 dòng cuối như
cũ; lệnh xanh không sinh tệp. Làn đỏ chạy `--write` để MỘT dòng `kind: repin-do` ở run-log mỗi
slug — lệnh đỏ, mã, đường nhật ký, `wall_s`, `so_lenh`, tải máy (`tai`) — không chống lưng pin
nào; mọi bộ đọc sổ lọc theo loại dòng riêng nên đọc qua im (đo 03/10). Dòng `kind: repin` xanh
mang thêm `wall_s` + `so_lenh`. Kho tiêu thụ thêm `.acceptance-runs/` vào `.gitignore` nếu chưa có.
Đếm lượt đỏ giữa hai mốc:

```bash
cat _acceptance/*/run-log.jsonl 2>/dev/null | grep -c '"kind":"repin-do"'
```

**Năm khoá của làn — chạy lại, trần, môi trường giống CI, tổng kết (2.23, hồ sơ gia-lan-ghim-lai) — và
khoá thứ sáu `model_carry_cmd` (hồ sơ eval-goi-model-that-khong-chay, mục ngay dưới bảng) — và khoá thứ bảy `repin_scope`
(hạt giống ghim-lai-theo-phan-doi, mục «Ghim lại theo phần đổi» dưới bảng) — và khoá thứ tám `eval_blank_env` (hồ sơ
eval-chay-dung-moi-truong, dùng chung với lượt chấm S4).**
Mọi khoá dưới `feature_loop`, VẮNG = như 2.22 (khoá thứ sáu vắng = như 2.26; khoá thứ tám vắng = eval chạy với môi
trường của phiên, như trước vòng). Danh sách nguồn là khối `LAN-KHOA` trong
`feature-loop/scripts/lib/lan-khoa.mjs`; giá trị sai → làn thoát 2 gọi tên khoá.

| Khoá | Giá trị | Làm gì | Gợi ý cho crm |
|---|---|---|---|
| `repin_retry` | `0` · `1` | Lệnh (suite hay eval máy) lệch kỳ vọng thì chạy lại ĐÚNG lệnh đó một lần, một mình, sau khi khối suite song song xong; lần hai đạt → dòng pin mang `chap_chon` gọi tên ca (rút từ nhật ký: bun, vitest/jest, playwright, node:test — kể cả khi dòng mang tiền tố một cụm của bộ chạy monorepo như turbo `<gói>:<tác vụ>: `). Không chạy lại eval trong `model_evals`, lệnh lần đầu dài hơn 30 phút, hay khi trần còn lại ít hơn thời lượng lần đầu. | `1` |
| `model_evals` | danh sách `<slug>/<Eid>` | Eval gọi model thật: không bao giờ chạy lại (chạy lại là chọn lượt rút tốt hơn), đếm ở tổng kết «eval model thật: gọi n». Ở lượt chấm S4 (từ hồ sơ `lenh-dai-chay-rieng`): chạy RIÊNG — tuần tự, sau mọi lệnh máy khác (eval song song và chuỗi suite), để tiến trình chung nó dựng không chồng suite. Eval model chạy quá ~9 phút thì khai thêm `long_running: <phút>` trên chính eval (eval-executors.md). Eval không gọi model mà dựng tài nguyên chung (cơ sở dữ liệu thử, thư mục tạm) thì hồ sơ tự khai `chay_rieng: true` trên chính eval — cùng chuỗi chạy riêng, bật theo lựa chọn, không khai thì như cũ. | crm liệt kê (`tro-ly-doc-kho/E15`, …) |
| `repin_budget_min` | số phút > 0 | Trần mỗi lượt (cờ `--tran-phut` thắng khoá). Chạm trần → dừng lệnh bằng cách thu cả cây tiến trình rồi SIGTERM → SIGKILL sau 10 s, **thoát 4**, không ghi pin, `repin-do` `ly_do: "vuot-tran"` + `chua_chay`. Đặt DƯỚI trần của công cụ chạy làn — ngắt cứng (SIGKILL) thì không gì kịp ghi dấu. | `80` (công cụ ngắt ở 90) |
| `repin_cost_cmd` | lệnh in một số tăng theo chi tiêu | Làn chạy nó trước lệnh đầu và lúc tổng kết; «chi phí đo» = chênh — gồm mọi phiên chạy cùng lúc. Lỗi → «chi phí đo: lỗi (…)», kết cục làn không đổi. | lệnh in tổng đã dùng của AI Gateway — kiểm khi bật |
| `repin_ci_blank_env` | danh sách tên biến | Suite chạy với các biến này đặt RỖNG tường minh (giống CI không có khoá; xoá biến thì bộ nạp `.env` điền lại — đo 06/10); khoá này không chạm eval — eval theo `eval_blank_env`; dòng pin mang `suites_env: "ci"`. **Giới hạn:** test tự bỏ qua khi thiếu khoá mất phủ ở làn — lưới là eval chạy có khoá; mã đọc khoá bằng `??` coi rỗng là «có khoá». | `[ZALO_BOT_TOKEN, …]` — crm liệt kê |
| `eval_blank_env` | danh sách tên biến | Eval máy chạy với các biến này gán RỖNG tường minh — gán rỗng, không xoá (xoá thì bộ nạp `.env` điền lại). Cùng khoá với lượt chấm S4 (`eval-executors.md` «Environment of an eval command»), nên làn không xanh nhờ biến lọt trong khi S4 đỏ. Dòng pin mang `evals_env_trong`; suite vẫn theo `repin_ci_blank_env`; eval trùng nguyên văn lệnh suite vẫn chạy riêng. Vắng = eval chạy với môi trường của phiên như trước. | `[DATABASE_URL]` khi lệnh eval tự nạp `.env.local` |
| `model_carry_cmd` | lệnh in dấu vân tay môi trường model | Bật DÙNG LẠI kết quả eval trong `model_evals` khi băm năm lớp đầu vào không đổi (hạn 7 ngày). Lệnh chạy một lần mỗi lượt, trần 60 s; đầu ra chỉ vào băm, không bao giờ ghi ra. Lỗi, hết giờ hay in rỗng → lượt đó không dùng lại. Chi tiết ngay dưới bảng. | lệnh in id model Gateway trả (lời dò như E15 AC-11) + băm `bun.lock` |
| `repin_scope` | `diff` · `full` | `diff`: suite chung luôn chạy; eval máy chỉ chạy lại khi `paths` (hay tệp lệnh gọi tên) giao phần đổi từ `verified_commit` cũ, eval khác giữ mã đạt ở pin cũ — dòng pin mang `pham_vi: "phan-doi"` + `evals_giu`. Vắng / `full` = chạy mọi eval. Cờ `--tron-bo` chạy trọn ở một lượt. Chi tiết dưới bảng. | `diff` khi đã bật `stale_scope: paths` |

Bật mặc định, không khoá (chỉ thêm, không đổi kết cục làn nào): dòng stderr cuối `[lane] TỔNG KẾT`
và khoá `tong_ket` (kết cục · phút · số lệnh · eval model thật đã gọi · `model_carry` = số eval model
dùng lại ở lượt, 0 khi `model_carry_cmd` vắng · số chập chờn · chi phí đo) ở JSON stdout, dòng `repin` và `repin-do`; bắt SIGTERM/SIGINT/SIGHUP
→ dừng cả cây, `repin-do` `ly_do: "bi-ngat"`, thoát 128 + số hiệu. Đếm lượt dừng sớm giữa hai mốc:

```bash
cat _acceptance/*/run-log.jsonl 2>/dev/null | grep -cE '"ly_do":"(vuot-tran|bi-ngat)"'
```

**Ghim lại theo phần đổi — `repin_scope: diff` (hạt giống `docs/plans/2026-12-08-hat-giong-ghim-lai-theo-phan-doi.md`).**
Đợt studio của onehub-inventory (06–08/12) tốn 922 phút ghim lại sau chữ ký vì làn chạy mọi eval mỗi lần main dời. Bật
khoá thì với từng hồ sơ làn tính `git diff <verified_commit cũ>` (cây làm việc tính luôn, cả tên cũ lẫn tên mới của tệp dời)
và xét từng eval máy theo một vị từ đóng mặc định (`feature-loop/scripts/lib/ghim-theo-phan-doi.mjs`, khối
`GHIM-PHAN-DOI-LY-DO`): chạy cả hồ sơ khi pin cũ không giải được · khoá làn đổi môi trường chạy eval
(`repin_ci_blank_env`, `model_evals`, `model_carry_cmd`, và `eval_blank_env` khi khai) · MÃ trong thư mục hồ sơ đổi (tệp ở thư mục con khác `evidence/`,
hay tệp cấp một mang đuôi mã — răng `rang/` nạp tệp anh em mà lệnh không gọi tên); chạy một eval khi lệnh trùng một suite ·
BẢN GHI của nó đổi so pin (lệnh đã giải qua `config.yaml` của từng bên, mã mong đợi, `paths`; eval mới cũng vậy) · không
khai `paths` hay có mục không chứng được · lệnh mang biến shell · phần đổi chạm `paths` hay tệp lệnh gọi tên · không có mã
đạt ở pin cũ. So theo bản ghi, không theo cả tệp: đo trên 19 lượt ghim của đợt studio, so cả tệp làm mọi lượt «chạy cả» —
khoá `executors` của hồ sơ khác, bước ui-check sửa sau lượt chấm, và vật do chính lượt ký ghi vào thư mục hồ sơ
(`contract.md`, `card.html`, `evidence/`, `*.json`) đều làm tệp «đổi». Văn bản và dữ liệu của hồ sơ chỉ kéo một eval chạy
lại khi `paths` của nó phủ chúng. Còn lại thì GIỮ: `evals_exit` mang mã ở pin cũ (bên đọc đòi đủ eval máy), `evals_giu.<Eid>` = `{tu: <lượt đã CHẠY
eval ấy>, pin_cu: <pin liền trước>}`, mục Re-pin nêu eval giữ từ đâu và eval chạy lại vì đâu. Nguồn mã ở pin cũ là dòng
`repin` mới nhất có `sha` bằng pin; không có thì khối eval của báo cáo đã ký. **Giới hạn đã khai:** bên đọc
(`checkRepinEvals`) không tính lại diff để chứng lý do giữ — như `evals_carry`; ngưỡng mở răng bên đọc (T3): ≥ 1 dòng
`evals_giu` mà diff `pin_cu..sha` chạm `paths` của eval ấy. Eval tin `paths` đã khai — phụ thuộc gián tiếp ngoài `paths`
không kéo nó chạy; **chiến dịch mốc chạy `--tron-bo`**. Đếm eval đã giữ giữa hai mốc:

```bash
cat _acceptance/*/run-log.jsonl 2>/dev/null | grep '"pham_vi":"phan-doi"' | grep -o '"evals_giu":{[^}]*}' | wc -l
```

**Vùng phủ cả kho trên eval mới bị chặn ở lượt chấm.** Kho khai `stale_scope: paths` hay `repin_scope: diff` thì
`s4-args.mjs` thoát 2 cho eval mang mục `paths` phủ cả kho (`**`, `**/*` — glob không mở bằng thư mục cố định và khớp mọi
tệp git theo dõi): eval ấy bị mọi thay đổi chạm, nên hồ sơ luôn cũ. Suite chung cố ý đo cả kho khai ngoại lệ có tên
`vung_toan_kho: "<lý do>"` trên eval. Mục đã có ở mốc so của cùng eval được giữ — hồ sơ đã ký không vỡ. CI hay phép kiểm
riêng của kho gọi cùng vị từ: `node "$AG/scripts/vung-phu-kho.cjs" --root . --base origin/main` (thoát 1 khi có vi phạm).

**Dùng lại eval model thật theo băm đầu vào — `model_carry_cmd` (hồ sơ eval-goi-model-that-khong-chay).**
Đo 11/10 ở crm: 14/44 lần chạy lại eval model trong làn ghim lại có đầu vào không đổi; 15 làn gọi model
trong 4 ngày tốn 15,67 USD. Khoá bật thì với mỗi eval trong `model_evals`, làn băm NĂM LỚP đầu vào (khối
`CARRY-INPUT-LAYERS` của `feature-loop/scripts/lib/dung-lai-model.mjs`):

1. lệnh đã giải (đổi một khoá khác của `config.yaml` không đổi băm);
2. tệp git-theo-dõi tại HEAD khớp `paths` của eval (cùng bộ đọc/phân loại `paths` với lưới hoá cũ);
3. cây hồ sơ `_acceptance/<slug>/` trừ `run-log.jsonl` và `evidence-report.md` — gồm `evals.yaml`, nên
   khối eval và mã thoát mong đợi đi qua lớp này;
4. tệp lệnh gọi tên — từ của lệnh trỏ ĐÚNG một tệp, giải theo gốc kho và theo mỗi `cd <thư mục>` trong
   lệnh; đối số `cd` và tên thư mục không kéo cả thư mục (lệnh chạy cả thư mục test thì tệp phải nằm
   trong `paths`);
5. dấu vân tay môi trường — đầu ra của `model_carry_cmd`. **Lệnh này phải in mọi thứ làm kết quả model
   đổi mà không nằm trong tệp:** id model nhà cung cấp trả (lời dò nhỏ, như crm E15 AC-11), băm khoá gói
   (`bun.lock`, `package-lock.json`), phiên bản runtime khi đáng kể. Đầu ra chỉ vào băm, KHÔNG bao giờ
   ghi ra sổ hay nhật ký. Khai `echo co-dinh` là tự bỏ lớp này — làn không cảnh báo được.

Nguồn = dòng `repin` mới nhất của CHÍNH hồ sơ nơi eval thật sự chạy (chuỗi dàn phẳng), cùng băm, mã đạt
kỳ vọng, không quá **7 ngày** trước lượt này. Có nguồn → eval KHÔNG chạy: `evals_exit` mang mã của
nguồn, `evals_carry: {E: run_id}`, section thêm ` · dùng lại theo băm đầu vào (không gọi model):
E←<run_id>`, stderr `<slug> <E>: dùng lại theo băm …`, tổng kết `carry 1`. Lượt ghim lại đầu tiên sau
khi bật chạy trọn (dòng đời trước không có `evals_hash`).

Eval vẫn chạy thật — stderr `<slug> <E>: không dùng lại — <lý do>` (khối `CARRY-LY-DO-CHAY` và
`CARRY-LY-DO-NGUON`): lệnh dấu vân tay thoát khác 0 · hết giờ · in rỗng · ép bằng `--chay-lai-model`
(lượt ép vẫn ghi băm, thành nguồn mới) · làn chạy `--allow-dirty` · eval không khai `paths` · `paths` có
mục không chứng được · lệnh có biến hoặc thay thế lệnh của shell (`$`, backtick) · cây hồ sơ hoặc tệp
đầu vào chưa commit · lệnh đã chạy ở lượt này (trùng một suite) · băm đổi · chưa có nguồn cùng băm ·
nguồn quá 7 ngày · cùng băm từng cho kết quả khác.

**Tự kiểm `carry_lech`.** Eval chạy thật với băm từng có ở một lượt chạy thật mà mã KHÁC → dòng (`repin`
hay `repin-do`) mang `carry_lech: [E]`, tổng kết in `carry_lech: E (slug)`, và eval đó thôi dùng lại
tới khi băm đổi. Bên đọc pin KHÔNG đổi (`evals_exit` vẫn đủ; khoá mới bị bộ đọc cũ bỏ qua) — kho tiêu
thụ không phải chép lại lớp CI.

**Đếm — đường đo và bốn giới hạn khai, mỗi cái một ngưỡng:**

```bash
node <feature-loop>/scripts/dem-dung-lai-model.mjs --root . --tu 2026-11-01
```

In `model_goi`, `model_carry`, số lượt `carry_lech` (mỗi lượt gắn nhãn «lệch không tất định» khi không
tệp git nào đổi giữa sha nguồn và sha lượt lệch, hoặc «nghi thiếu đầu vào: <tệp>») và mỗi dòng «nguồn
không có» (`evals_carry` trỏ run_id không có trong run-log của hồ sơ).

- `paths` thiếu đầu vào → dùng lại kết quả mà đầu vào thật đã đổi. Ngưỡng mở vòng siết: ≥ 1 lượt
  «nghi thiếu đầu vào» ở bất kỳ kho nào.
- Tệp chưa theo dõi ngoài cây hồ sơ và ngoài `paths` vô hình với băm (như `--skip-unchanged`, ADR 0019).
  Cùng ngưỡng.
- Model trôi mà giữ nguyên id không bắt được trong 7 ngày — hạn là trần tuổi (owner chấp nhận ở crm
  E15, 10/10).
- Bên đọc không chứng lại chuỗi dùng lại. Ngưỡng mở vòng răng bên đọc (T3): ≥ 1 dòng «nguồn không có».

**Hoá cũ theo `paths` và suite song song — kho tự bật (2.21).** Hai khoá, mặc định TẮT:
`risk_tiers.stale_scope: paths` — lưới trước-merge chỉ gọi hồ sơ là cũ khi diff chạm `paths` của eval
trong hồ sơ ấy. Đây là BỘ LỌC đặt sau luật cũ, chỉ bớt tệp: hồ sơ có eval máy thiếu `paths`, không
có hoặc hỏng `evals.yaml`, hay không eval nào khai `paths` thì giữ luật cũ; tệp bị bỏ qua được
in thành một dòng NOTE mang tên hồ sơ. `--skip-unchanged` của làn hỏi CÙNG hàm. **Chiến dịch ghim
lại ở mốc phải chạy lưới với `--stale-all`** (ép luật cũ): `paths` của kho tiêu thụ hiếm khi trỏ vào
engine đã chép vào, nên không có cờ thì chiến dịch chọn gần 0 hồ sơ. `feature_loop.repin_parallel_suites:
true` — các lệnh suite trong làn chạy cùng lúc, eval vẫn nối đuôi; kết quả ghi theo thứ tự
`suite_keys`. Trước khi bật: chạy làn hai cách trên cùng một cây và so mã thoát; kho có suite cùng
ghi một tài nguyên (DB test) hoặc eval tự gọi làn bên trong thì chưa nên bật. Giới hạn khai: tệp
phụ thuộc gián tiếp nằm ngoài `paths` không làm hồ sơ cũ — lưới cuối là chiến dịch mốc. **Đóng mặc định (2.24, hồ sơ `loc-paths-dong-mac-dinh`):** bộ lọc chỉ bớt tệp khi MỌI mục `paths` của hồ sơ chứng được là hiểu đúng trên danh sách tệp git của bản đang kiểm (lưới và làn dựng bằng `git ls-files -z`): tệp có thật · glob kết bằng `/**` khớp ≥ 1 tệp · glob khác khớp tệp và không khớp thư mục nào · thư mục viết trơn có thật (hiểu là `<thư mục>/**`). Chỉ `*` và `?` là ký tự glob; `[` `(` `{` là chữ thường. Một mục không chứng được thì CẢ hồ sơ giữ luật cũ và dòng NOTE «bộ lọc paths không áp (<mã>:<eval>:<mục>)» gọi tên mục — kho sửa mục theo mã: `dang-khai-la` → viết lại mục (bỏ `./`, `../`, `/` đầu, `/` cuối, `\`, khoảng trắng; glob khớp thư mục thì thêm `/**`) · `paths-khong-tro-toi-tep` → mục trỏ tệp đã dời hay glob không khớp gì: trỏ lại tệp mới hoặc bỏ mục · `evals-hong` → mục rỗng, sửa hoặc bỏ · `thieu-cay` → bên gọi không có danh sách tệp (`git ls-files` lỗi, hoặc lớp chép trong kho cũ hơn bản này): cập nhật lớp chép. Điều kiện bật khoá: kho đã nhận bản mang hồ sơ này; kho đang dùng lưới tạm riêng cho dạng khai lạ (crm: `scripts/kiem-paths-dong.mjs` + bước CI «Paths đóng mặc định») gỡ nó cùng lượt nhận.

**Làn bỏ qua khi cây BẰNG PIN — `--skip-unchanged` (2.14).** Đo 14/09: một chữ ký
mất **54 phút · ≈ 42 M token** từ lúc owner gõ «Ký» tới READY, và **7/7** chữ ký
từ 08/09 đều chạy **ba** lượt làn ≈ 13 phút. Phần lớn số đó chứng lại một cây
KHÔNG đổi: chữ ký chỉ chạm vật hồ sơ và một bản ghi mốc. Nay làn nhận cờ tường
minh `--skip-unchanged` (mặc định vẫn chạy trọn): cây bằng pin — 0 tệp
git-theo-dõi ngoài `_acceptance/` (tính theo **phân đoạn** đường dẫn, mọi độ sâu)
và ngoài `risk_tiers.t1_skip_globs` đổi so `verified_commit` — thì làn in một
dòng rồi bỏ qua, exit 0, không chạy suite nào. Vị từ ấy **là** ngữ nghĩa
`stale_files()` của lưới trước-merge, tái dùng chứ không dựng phép đo mới: rỗng
nghĩa là lưới sẽ không gọi hồ sơ này stale. **Fail-CLOSED ba chỗ:**
`--skip-unchanged` đi cùng `--write` → usage exit 3 (một lượt bỏ qua không chạy
phép đo nào nên không có tư cách ghi pin); `verified_commit` vắng hoặc trỏ SHA
không có trong kho → KHÔNG bỏ qua, in lý do, chạy trọn; cây đã đổi sau verify →
chạy trọn và luật đỏ không đổi một li, nên vụ sinh ra bước 7b
(`duong-lui-phai-song`) vẫn bị bắt. Cờ này đi cùng **ADR 0019** — bản ghi mốc
định tuyến của kho kit thành vật T1 máy sinh, dòng của nó sinh ở bước 7a-bis của
`/acceptance-gate:signoff` — vì thiếu vế đó thì tệp baseline (là code) bẩn ở mọi lượt ký và
không lượt nào bỏ qua được.

**Ghim lại chấm theo kỳ vọng đã khai, không theo số 0 (2.11.0).** Một eval
`test`/`script` có thể khai trước, ngay trong `evals.yaml`, rằng mã thoát mong
đợi của nó khác 0 — ca thật đã xảy ra ở kho tiêu thụ: một hồ sơ đã ký đứng
trên một giới hạn có thật, nhưng phải giấu con số vào một trường tự đặt vì
luật nhất-quán cũ chỉ hiểu «khác 0 là trượt», nên không ghim lại được. Từ nay
làn ghim lại và luật nhất-quán cùng đọc kỳ vọng đó từ một nguồn
(`lib/eval-yaml.cjs`): lệnh trả đúng mã đã khai là **đạt-có-giới-hạn**, không
phải trượt — mã thật vẫn ghi nguyên trong khối eval, và báo cáo phải nói ra
bằng một dòng ở mục Known limits, không được lặng lẽ coi là PASS trơn. Nhưng
một mã khác 0 chỉ chống lưng được một pin khi ĐỦ HAI VẾ: đã khai trong
`evals.yaml`, VÀ báo cáo đã ký từng ghi đúng mã đó trước khi làn chạy — thiếu
vế sau nghĩa là mã khác 0 mới xuất hiện là một tiền đề vừa mất, không phải
giới hạn ai đã nhận, và làn phải đỏ đúng chỗ đó thay vì tự nhận nó là quen
thuộc. Giới hạn của chính luật này không đổi: `ui-check` và `judgment` không
khai được kỳ vọng khác 0 — hai loại đó không chạy lệnh nên không có mã thoát
để so, và làn ghim lại bằng máy vẫn không chạy được chúng. Lý do đầy đủ và các
lối bị loại: ADR 0016.

**Eval bị một hồ sơ đã ký khác thay (2.24 · hồ sơ eval-thay-boi-co-chung).** Một lượt sản phẩm gỡ
hẳn một tính năng đã ký thì các eval cũ đo nó mất vật đo. Khai ô cũ không chạy thôi là chưa đủ: báo
cáo đã ký vẫn mang mã thoát cho ô đó, và luật hai vế (2.12.0) chặn — đúng, vì «thêm một dòng khai»
không được thành đường né đo. Lối hợp lệ là khai ô cũ không chạy KÈM con trỏ tới tiêu chí đo lại nó
ở hồ sơ thay:

<!-- <<<EVAL-THAY-BOI-TEMPLATE -->
```yaml
  - id: <id>
    criterion: AC-1
    executor: test
    cmd: <giữ nguyên>
    status: not-run
    superseded_by: <slug thay>#<AC-n>
```
<!-- EVAL-THAY-BOI-TEMPLATE>>> -->

Làn ghim lại, lưới trước-merge và `recheck-evidence.cjs` cùng nhận ô đó khi đủ chín điều kiện ở
chính kho đang kiểm, gãy ở điều nào thì vẫn chặn và gọi tên điều đó:

- con trỏ đúng dạng `<slug>#AC-<số>` (`con-tro-hong`) và không trỏ chính hồ sơ (`tu-tro`);
- hồ sơ thay có trong `_acceptance/` (`ho-so-thay-vang`), có **chữ ký người** — `status: signed-off`;
  hồ sơ máy đã thông phải ký trước (`ho-so-thay-chua-ky`) — và chưa nghỉ hay được thực tế đóng
  (`ho-so-thay-da-khep`);
- **hồ sơ thay tự nhận việc thay**: `contract.md` của nó, hoặc tệp `design_doc:` nó trỏ (trong kho),
  nêu thẻ `<slug cũ>/<id cũ>` đứng riêng — một bảng «eval cũ → AC mới» trong design doc của lượt mới
  là đủ (`thay-khong-nhan`);
- AC được trỏ có trong tiêu chí của hợp đồng thay (`ac-thay-vang`) và còn ít nhất một eval không khai
  không-chạy, có mã thoát 0 (hoặc đúng mã đã khai) trong báo cáo ĐÃ KÝ của hồ sơ thay
  (`ac-thay-khong-con-eval`).

Bên đọc kiểm lại chuỗi đó ở MỌI lượt: hồ sơ thay sau này nghỉ hay lùi trạng thái thì xung đột quay
lại. Pin nói ra ô nào thay bởi đâu bằng hậu tố ` · thay bởi hồ sơ đã ký: <E>→<hồ sơ>#<AC>` trên dòng
`sha:`. Kho không khai con trỏ: đầu ra của cổng giữ nguyên từng byte. Bộ máy cũ (chưa chép
`lib/evidence-core.cjs` mới) thấy con trỏ thì vẫn chặn — hướng an toàn; luật cần thêm
`lib/ac-line.cjs` và `lib/workspace-record.cjs`, cả hai đã có trong danh sách chép.

**Giữ bộ hồ sơ đã ký luôn tươi (hồ sơ ho-so-da-ky-giu-tuoi · hàng K-A).** Một PR gộp vào nhánh chính
có thể làm cũ hồ sơ đã ký của người khác; cái đỏ thường lộ ra ở vòng kế tiếp tình cờ chạm vào, không
tới PR đã gây ra nó. Lệnh giữ tươi xử lý theo một khoảng gộp:

```bash
node <kit>/plugins/feature-loop/scripts/giu-tuoi.mjs --root . --tu <sha đầu khoảng> [--write] [--json]
```

- **Khi nào chạy:** sau một đợt gộp, trên cây sạch ở đỉnh nhánh chính (`--den` mặc định là đỉnh).
  `<sha đầu khoảng>` = đỉnh nhánh chính ở lần giữ tươi trước. Cây bẩn ngoài `_acceptance/` → thoát 2,
  «cây bẩn ngoài _acceptance/». Lệnh không commit, không đổi nhánh.
- **Chọn hồ sơ nào:** hồ sơ cũ ở đỉnh mà còn tươi ở đầu khoảng — chính lưới trước-merge chạy hai lần,
  không có luật «cũ» thứ hai. Hồ sơ đã cũ từ trước khoảng là **tồn đọng**: in tên, không ghim.
- **Không `--write`:** chỉ in bảng, không ghi gì. **Có `--write`:** hồ sơ xanh được ghim lại (suite
  chung chạy một lần cho cả lượt, một hồ sơ đỏ không kéo hồ sơ khác đỏ theo), hồ sơ đỏ nhận một
  **dòng nền đỏ** (`kind: "nen-do"`) trong `run-log.jsonl` của nó.
- **Đọc bảng:** mỗi hồ sơ một dòng — hồ sơ · kết cục · phút máy. Năm kết cục:

  | Kết cục in ra | Nghĩa | Ai gỡ |
  |---|---|---|
  | «tươi lại» | ghim lại xanh trên đỉnh | không ai |
  | «đỏ do PR #n» | đúng một gộp trong khoảng chạm `paths` của eval đỏ, và eval xanh ở đầu khoảng | chủ PR #n |
  | «nhiều PR cùng chạm (#a, #b)» | nhiều gộp trong khoảng cùng chạm `paths` | chủ kho chọn người gỡ |
  | «đỏ sẵn trước khoảng» | chạy lại lệnh đỏ ở đầu khoảng vẫn đỏ, cùng thông điệp | không PR nào trong khoảng — cái đỏ có từ trước |
  | «không quy được — hạ tầng (từ..đến)» | lệnh không chạy được (mã 127), bị ngắt (≥ 128) hay chạy lại trên đỉnh thì xanh | người kiểm lại cặp sha in kèm; không gọi tên PR nào |

  Dòng cuối: «tồn đọng N hồ sơ không ghim · tổng giờ máy X». `--json` cho cùng tập kết cục theo từng
  hồ sơ, cộng `quy_ve` (PR, sha trước, sha sau).
- **Kho tự commit:** `--write` chỉ ghi tệp dưới `_acceptance/`. Kho tự commit pin mới và dòng nền đỏ
  thành một PR vào nhánh chính — dòng nền chỉ có hiệu lực cho vòng khác khi đã nằm trên nhánh chính.
- **Nhãn «đỏ sẵn trên nền» — kho tự bật:** `feature_loop.red_on_base: true` (tên cũ `do_san_tren_nen`) trong
  `_acceptance/config.yaml` (vắng hay `false` = tắt; giá trị khác → lỗi gọi tên khoá và `true | false`).
  Khi bật, lượt ghim lại của một vòng KHÁC gặp đúng cái đỏ đã có dòng nền trên nhánh chính — cùng
  eval, cùng ca, cùng thông điệp lỗi, định nghĩa eval không đổi — thì vẫn ghim: dòng ghim mang
  `do_san`, mục Re-pin thêm « · đỏ sẵn trên nền: E←<lượt nền>», lưới trước-merge in NOTE thay vì
  VIOLATION, thẻ và bản đồ hiện nhãn và không bao giờ in «ĐẠT» cạnh nó. Lệch vế nào → đỏ như cũ, kèm
  câu nêu vế hỏng. Khoá tắt: lưới, thẻ, bản đồ và lượt ghim lại cho đầu ra như trước bản này (đo trên
  bộ hồ sơ thật của các kho có trên máy — `tests/scripts/ho-so-da-ky-giu-tuoi-cac-kho.mjs`).
- **Lời gộp trong câu ký — kho tự bật:** `feature_loop.merge_on_signoff: true` (tên cũ `gop_theo_loi_ky`) trong
  `_acceptance/config.yaml` (chỉ `true` là bật; vắng, `false` hay giá trị khác = tắt). Khi bật, thẻ
  Cổng Bằng chứng của hồ sơ chờ chữ ký người in sẵn `gộp: khi CI xanh` ngay trước `ký hay trả: ___`;
  người dán dòng và gõ chữ ký, hoặc sửa ô thành `gộp: chưa` để ký mà chưa gộp. Lệnh ký chép trọn câu
  vào sổ; vòng chạy ngoài đợt thì máy gộp bằng `dieu-phoi.mjs gop <số PR> --theo-loi --slug <slug>
  --cho-ci 30` khi mọi check của PR xanh — commit gộp, đúng commit đã kiểm, không tự gộp của GitHub.
  Cần gói `dispatch` cài cho kho; chưa cài thì lời gộp chỉ được ghi, việc gộp vẫn của người. Kho có
  check không bắt buộc hay đỏ thì máy không gộp và báo một dòng. Khoá tắt: thẻ và hành vi như trước bản
  này từng byte (ADR 0029; hồ sơ `loi-gop-trong-cau-ky`).
- **Giới hạn:** nhãn chỉ áp cho eval — suite chung đỏ vẫn chặn mọi vòng. Tồn đọng không được ghim
  (cần một vòng dọn riêng của kho). Quy về PR theo `paths` cộng một lần chạy lại ở đầu khoảng, không
  chia đôi; eval không khai `paths` thì mọi gộp có mã trong khoảng là ứng viên, bảng ghi chú «eval
  không khai paths».

### 7.2 Kiểm bản cài sau phát hành (`plugins/acceptance-gate/scripts/kiem-ban-cai.mjs`)

Thứ kho tiêu thụ cài về không phải lúc nào cũng là thứ đã chấm: chợ plugin của kit là kiểu THƯ MỤC, nên bản
cài chép cây đang checkout lúc cài; và bộ đệm khoá theo số — lệnh cập nhật plugin báo «đã mới nhất» mà giữ
nội dung cũ (ca «2.27.0 = main» ở M5), còn bản cài thiếu `feature-loop/agents/` làm A1 chưa chạy sống lần nào.
Lệnh kiểm bản cài có hai chế độ, mỗi dòng `[kiem-ban-cai] ĐẠT|ĐỎ|VÀNG <mục>: …`, dòng cuối `TỔNG KẾT:` —
**đọc dòng TỔNG KẾT** (`ĐẠT` · `ĐỎ` · `KHÔNG CHẠY ĐƯỢC`), không đọc mã thoát một mình:

- `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --ref <tag|sha>` — cài đúng cây của ref vào một cấu hình Claude cách ly
  (`CLAUDE_CONFIG_DIR` tạm, không chạm `~/.claude`) + một kho giả lập do code sinh, rồi kiểm tám mục: số phiên
  bản · khớp tag (thiếu/lệch đỏ, tệp thừa chỉ vàng) · thư mục gói · tác tử chấm · móc nối · thẻ cổng · lưới
  trước-gộp (hai chiều) · gói `dieu-phoi`.
- `node plugins/acceptance-gate/scripts/kiem-ban-cai.mjs --may --ref <tag>` — CHỈ ĐỌC sổ cài `plugins/installed_plugins.json` của máy
  và so mọi bản ghi của chợ kit cùng số với cây của tag. `ĐỎ may:` = bản cài lệch tag hoặc thiếu thư mục → gỡ
  rồi cài lại theo bốn bước của mục A1 (CHANGELOG 2.27.0); `VÀNG may:` = bản ghi còn số cũ (cây phụ chưa nâng).

**Lúc nào chạy:** lượt chấm của hồ sơ cắt mốc tự chạy (khoá `kiem_ban_cai_moc` trong `feature_loop.suite_keys`
chỉ chạy trọn khi số trong `.claude-plugin/plugin.json` khác gốc vòng; vòng thường in một dòng `BỎ QUA`). Người
cắt mốc chạy `--ref v<số>` SAU khi gắn tag; máy nhận chạy `--may --ref v<số>` SAU khi cài. Giới hạn (hồ sơ
`kiem-ban-cai-sau-phat-hanh`, design §4): tác tử chấm đo tĩnh (tệp định nghĩa có mặt và đúng — lỗi nạp ở tầng
Claude Code lọt); CI GitHub không chạy (không có CLI `claude`); bước sau-tag là lời dặn; nhận diện lượt mốc theo
số của gói gốc.

## 8. Tinh chỉnh cho repo của đội

**Model routing** (`feature_loop.models.<role>`) — chỉnh chi phí/chất lượng đội verify
mà không sửa plugin. Không khai gì = default (đã cân nhắc):

```yaml
feature_loop:
  models:            # optional
    judge: opus      # ví dụ: judge mạnh hơn cho nghiệp vụ khó
    finder: session  # 'session' = kế thừa model phiên chính
```

| Vai trò | Default | Làm gì |
|---|---|---|
| `machine`, `scribe` | haiku | Chạy lệnh/chép file — thuần cơ học |
| `ui`, `judge`, `refute`, `baseline`, `provenance`, `synthesize` | sonnet | Việc scoped, không cần suy luận sâu |
| `finder` (review tìm bug), `executor` (S3 code) | *kế thừa session* | Chỗ trí tuệ tạo giá trị — dùng model lớn nhất đang chạy |

**Ghi config bằng máy?** Luôn đi qua `scripts/config-patch.mjs` (dry-run mặc định,
`--write` tạo `.bak`, **từ chối đè key đang tồn tại**, tự kiểm kết quả bằng đúng parser
của hook). Sửa tay thì được — nhưng CI lint sẽ chặn tab/indent lẻ.

**Sổ khoá — mọi khoá kit đọc, một nguồn** (hồ sơ so-khoa-mot-nguon). `plugins/acceptance-gate/scripts/so-khoa.cjs`
giữ mỗi khoá một dòng: tên, tên cũ còn đọc được, làn (máy bật sẵn · chính sách rủi ro · người quyết · khai báo của kho),
lợi · mất · cách đảo, kèm giá trị khi bật, có tốn thêm giờ máy không, có khó đảo không. Ba lệnh:

```bash
node <acceptance-gate>/scripts/so-khoa.cjs --kiem --root .          # chỉ đọc: khoá nào bật, lợi gì, mất gì, đảo sao
node <acceptance-gate>/scripts/so-khoa.cjs --nang --root .          # vòng nâng kit: khoá chờ quyết, khoá đang bật mặc định, nhắc khai báo
node <acceptance-gate>/scripts/so-khoa.cjs --nang --root . --bat gap_probe,feature_loop.repin_scope --write   # ghi giá trị bật qua config-patch.mjs
```

`--nang` in mỗi khoá chờ quyết (làn người quyết hay chính sách, kho chưa khai) một dòng năm ô «khoá · lợi · đánh đổi ·
cách đảo · khuyến nghị»; mỗi khoá làn máy bật kho chưa khai một dòng «đang bật mặc định» kèm cách tắt; mỗi khai báo của lớp
lượt chấm còn thiếu một dòng nhắc. `--bat` kiểm mọi khoá trước khi ghi — khoá lạ, khoá khai báo hay khoá sổ chưa có giá
trị bật thì thoát 2 và không ghi khoá nào; khoá sống ở tệp khác (`dieu-phoi.config.json`) chỉ in chỗ sửa tay.
`--bat-san` cũ còn chạy nhưng không ghi gì (hồ sơ luot-cham-chi-sinh-khi-vat-doi).

Tên cũ (`ngoai_n_tu_dinh_tuyen`, `gop_theo_loi_ky`, `do_san_tren_nen`; `tu_merge` của tệp điều khiển đợt) vẫn đọc được
— lệnh kiểm in một cờ vàng mỗi tên, không chặn gì. Viết cả tên cũ lẫn tên mới mà khác giá trị là đỏ, gọi tên cả hai. Khoá
làn máy bật **bật mặc định**: kho không khai thì bật, giá trị lấy từ `lib/khoa-mac-dinh.cjs`; tắt bằng khai giá trị tắt
tường minh. Khoá các làn khác vắng là hành vi cũ. Bảng dưới rút từ sổ bằng
`so-khoa.cjs --bang` — không sửa tay (ca SK-06 giữ hai bên khớp từng byte):

<!-- <<<GUIDE-SO-KHOA -->
| Khoá | Tên cũ còn đọc được | Làn | Giải thích |
|---|---|---|---|
| `schema_version` (config.yaml) | — | Khai báo của kho | Phiên bản khuôn của tệp cấu hình; hôm nay là 1. |
| `enforcement` (config.yaml) | — | Chính sách rủi ro | Mức chặn của móc ghi tệp và sổ luật trước-gộp: strict chặn, warn chỉ cảnh báo, off tắt cả hai. |
| `gap_probe` (config.yaml) | — | Người quyết | Luật phản biện context sạch ở lưới trước-gộp: required chặn, advisory chỉ ghi chú, off tắt (vắng = advisory). |
| `recheck` (config.yaml) | — | Chính sách rủi ro | Mức kiểm lại bằng chứng đã commit ở CI: strict, warn hay off. |
| `tep_chu_ho_so` (config.yaml) | — | Chính sách rủi ro | Tên tệp chữ riêng của kho ở gốc thư mục hồ sơ (tệp đo, tệp ghi chép) — PR chỉ đổi chúng không kéo hồ sơ vào xét bằng chứng cũ, như opportunity.md và decisions.jsonl. Lưới đọc khoá ở nhánh chính; mục phải là tên tệp trơn (không /, không glob) và không trùng tệp khuôn vật của kit, mục sai bị bỏ kèm một dòng NOTE; eval có paths phủ tệp thì tệp vẫn là vật; vắng = như trước từng byte. |
| `executors.*` (config.yaml) | — | Khai báo của kho | Lệnh chạy được của kho, theo loại và tên (executors.<loại>.<tên>); eval trỏ tới bằng cmd: config:<khoá>. |
| `risk_tiers.t1_skip_globs` (config.yaml) | — | Khai báo của kho | Mẫu tệp thuộc hạng T1 (tài liệu, cấu hình thuần) — vòng chỉ chạm chúng thì thoát vòng lặp. |
| `risk_tiers.t3_paths` (config.yaml) | — | Khai báo của kho | Mẫu tệp nhạy cảm — chạm một tệp khớp là hạng T3 (thêm Gate 1.5). |
| `risk_tiers.stale_scope` (config.yaml) | — | Máy bật sẵn | Phạm vi «bằng chứng cũ»: paths (vắng) chỉ coi là cũ khi diff chạm paths của eval; all là luật cũ — mọi tệp vật. |
| `signoff.required_for` (config.yaml) | — | Khai báo của kho | Hạng cần chữ ký người ở Cổng Bằng chứng (mặc định T2, T3). |
| `signoff.approvers` (config.yaml) | — | Khai báo của kho | Danh sách người ký — chỉ để thông tin, lưới không cưỡng chế; nấc cuối khi suy tên người ký. |
| `signoff.require_human_commit` (config.yaml) | — | Khai báo của kho | Khoá đời trước (hết hiệu lực từ 2.1, ADR 0012); lưới chỉ in ghi chú khi còn khai. |
| `signoff.agent_authors` (config.yaml) | — | Khai báo của kho | Khoá đời trước (hết hiệu lực từ 2.1, ADR 0012); lưới chỉ in ghi chú khi còn khai. |
| `dev_server.start` (config.yaml) | — | Khai báo của kho | Lệnh khởi bản chạy của kho cho eval ui-check. |
| `dev_server.url` (config.yaml) | — | Khai báo của kho | Địa chỉ bản chạy cho eval ui-check. |
| `dev_server.api_base` (config.yaml) | — | Khai báo của kho | Danh sách tiền tố API thật khi khác gốc của url — khoanh lưới mạng của ui-check. |
| `dev_server.login` (config.yaml) | — | Khai báo của kho | Đường tương đối gốc kho tới một tệp của kho mô tả lối đăng nhập thử trên máy cục bộ (hàm thử, người dùng gieo, hộp thư thử) — con trỏ, không chứa mã hay bí mật; hồ sơ có eval ui-check thì người chấm được chỉ tới tệp ấy, tệp không có thì s4-args dừng; vắng = lời gọi ui-check như trước. |
| `capture.ui` (config.yaml) | — | Khai báo của kho | Lệnh chụp màn ra tệp cho trình chiếu bằng chứng ở Cổng Bằng chứng. |
| `discovery.brainstorm_skill` (config.yaml) | — | Khai báo của kho | Skill nghĩ ý của kho mà lệnh vào phiên gợi ý ở bước khám phá. |
| `production.nhanh` (config.yaml) | — (đề nghị đổi: `production.branch`) | Khai báo của kho | Nhánh đang phục vụ người dùng thật — bộ đọc hồ sơ dùng để biết vật đã tới prod chưa. |
| `design.surface_globs` (config.yaml) | — | Khai báo của kho | Mẫu tệp giao diện của kho — bật làn thiết kế và lưới lệch hạng thiết kế ở lượt chấm. |
| `design_floor.tokens` (config.yaml) | — | Khai báo của kho | Tệp token thiết kế của kho cho sàn thiết kế. |
| `design_floor.registry` (config.yaml) | — | Khai báo của kho | Sổ thành phần của kho cho sàn thiết kế. |
| `design_floor.niem_phong` (config.yaml) | — (đề nghị đổi: `design_floor.sealed`) | Người quyết | Niêm phong bậc M3 của sàn thiết kế — chỉ người ghi; bật thì độ phủ token cũng chặn. |
| `design_floor.sinh_lai` (config.yaml) | — (đề nghị đổi: `design_floor.regen_cmds`) | Khai báo của kho | Lệnh sinh lại của kho chạy cuối S3 sau khi tự sửa trang giao diện. |
| `design_pass.proto_route` (config.yaml) | — | Khai báo của kho | Đường của bản mẫu bấm được cho nghi thức thiết kế. |
| `design_pass.ds_skill` (config.yaml) | — | Khai báo của kho | Skill chuẩn hệ thiết kế của kho mà nghi thức thiết kế nạp làm nguồn luật. |
| `design_pass.dev_cmd` (config.yaml) | — | Khai báo của kho | Lệnh khởi bản mẫu cho nghi thức thiết kế. |
| `design_pass.host_embed.guide` (config.yaml) | — | Khai báo của kho | Tài liệu nhúng bản mẫu vào bản chạy của kho. |
| `design_pass.host_embed.route` (config.yaml) | — | Khai báo của kho | Đường nhúng bản mẫu trong bản chạy. |
| `design_pass.host_embed.dev_flag` (config.yaml) | — | Khai báo của kho | Cờ bật chế độ nhúng bản mẫu. |
| `feature_loop.suite_keys` (config.yaml) | — | Khai báo của kho | Danh sách khoá executors chạy ở mỗi lượt chấm và mỗi lượt ghim lại. |
| `feature_loop.suite_paths` (config.yaml) | — | Khai báo của kho | Glob của từng khoá bộ test, mỗi dòng là tên khoá, một dấu cách, một glob: lượt có mốc mang sang (máy tự tính từ run-log) mang kết quả khoá sang khi lần sửa không chạm glob của nó, lượt trước xanh, cấu hình không đổi, cây sạch; vắng = bộ test luôn chạy lại. |
| `feature_loop.suite_long_running` (config.yaml) | — | Khai báo của kho | Thời lượng tối đa (phút, 1..240) của từng khoá bộ test, mỗi dòng là tên khoá, một dấu cách, số phút: lượt chấm chạy lệnh của khoá ấy theo đường lệnh dài (chạy nền, chờ bằng lệnh máy sinh, hạn = số phút) thay vì để công cụ cắt ở trần 600 giây; vắng = bộ test đi đường thường. |
| `feature_loop.suites_after_evals` (config.yaml) | — | Máy bật sẵn | Chuỗi lệnh bộ test chỉ mở sau nhánh eval, và không mở khi một lệnh eval đỏ (lượt REJECT, dòng suite-bo-qua); vắng = bật; false = hai nhánh chạy đồng thời. |
| `feature_loop.suites_from_ci` (config.yaml) | — | Chính sách rủi ro | Khoá bộ test đọc từ CI, mỗi dòng là tên khoá, một dấu cách, một mẫu tên job (* là đại diện): lượt chấm không chạy các khoá này tại máy, doc-ci.mjs đọc kết luận từng job khớp mẫu trên đúng commit lượt chấm; thẻ Cổng Bằng chứng và bước máy đã thông chờ tới khi đã đọc; vắng hay rỗng = như trước từng byte. |
| `feature_loop.pre_push_premerge` (config.yaml) | — | Chính sách rủi ro | Mỗi lần đẩy nhánh ở phiên (móc PreToolUse của feature-loop) và mỗi lần pr-san-sang.mjs đẩy, chạy lưới trước-gộp tại máy trên cây đã gộp nhánh chính: khối tránh được thì chặn và gọi tên hồ sơ, khối dở theo thiết kế (vòng chưa chấm, chờ ký) thì in ra mà đi; sổ chạy ở <git-common-dir>/truoc-khi-day.jsonl; vắng hay khác true = như trước từng byte. |
| `feature_loop.suites_from_ci_workflow` (config.yaml) | — | Khai báo của kho | Tên workflow CI mà doc-ci.mjs đọc lượt của nó; vắng = mọi workflow chạy trên commit. |
| `feature_loop.models` (config.yaml) | — | Khai báo của kho | Model theo vai của tác tử chấm (judge, finder…); session = kế thừa model phiên. |
| `feature_loop.ship_default` (config.yaml) | — | Khai báo của kho | Cách S5 giao vật: pr (vắng = pr), merge, branch hay ask. |
| `feature_loop.ui_standards_skill` (config.yaml) | — | Khai báo của kho | Skill chuẩn giao diện của kho mà S1 nạp làm đối trọng chuẩn nội. |
| `feature_loop.review_skill` (config.yaml) | — | Khai báo của kho | Đường tới SKILL.md quy trình soát của kho; s4-args đưa nó vào lượt chấm, lượt chấm thiếu nó không qua được. |
| `feature_loop.repin_parallel_suites` (config.yaml) | — | Chính sách rủi ro | Làn ghim lại chạy các suite song song (eval vẫn tuần tự). |
| `feature_loop.repin_retry` (config.yaml) | — | Máy bật sẵn | Chạy lại một lệnh đỏ của làn ghim lại một lần, riêng lẻ; gọi tên ca chập chờn (không bao giờ eval model); vắng = 1. |
| `feature_loop.model_evals` (config.yaml) | — | Khai báo của kho | Các eval gọi model thật — không bao giờ chạy lại, đếm riêng; lượt chấm chạy chúng sau cùng. |
| `feature_loop.model_carry_cmd` (config.yaml) | — | Khai báo của kho | Lệnh in dấu vân tay môi trường model — bật dùng lại kết quả eval model theo băm đầu vào. |
| `feature_loop.repin_budget_min` (config.yaml) | — | Khai báo của kho | Trần phút của làn ghim lại (đặt dưới trần công cụ); vượt thì thoát 4. |
| `feature_loop.repin_cost_cmd` (config.yaml) | — | Khai báo của kho | Lệnh in một số tăng theo chi phí; dòng tổng kết của làn ghi phần chênh. |
| `feature_loop.repin_scope` (config.yaml) | — | Chính sách rủi ro | Phạm vi làn ghim lại: diff chỉ chạy lại eval có paths giao phần đổi từ pin cũ (suite chung luôn chạy), eval khác giữ kết quả đạt kèm vết; full (vắng) chạy mọi eval. |
| `feature_loop.repin_ci_blank_env` (config.yaml) | — | Khai báo của kho | Biến môi trường đặt RỖNG cho suite của làn ghim lại (như CI); eval theo khoá eval_blank_env. |
| `feature_loop.eval_blank_env` (config.yaml) | — | Khai báo của kho | Biến môi trường gán RỖNG (không xoá — xoá thì bộ nạp .env điền lại) cho lệnh eval test/script ở lượt chấm (thường · lệnh dài · đường nền) và ở làn ghim lại; run-log mang env_trong, dòng repin mang evals_env_trong; bộ test không đổi; vắng = eval chạy với môi trường của phiên chấm, và s4-args in một dòng cờ vàng khi gốc kho có .env hay .env.local. |
| `feature_loop.red_on_base` (config.yaml) | `feature_loop.do_san_tren_nen` | Máy bật sẵn | Nhận nhãn «đỏ sẵn trên nền»: dòng ghim lại mang do_san chỉ được nhận khi cùng chỗ đỏ đã ghi trên nhánh chính; vắng = bật. |
| `feature_loop.duong_nen_doc_lai` (config.yaml) | — (đề nghị đổi: `feature_loop.baseline_reuse`) | Chính sách rủi ro | Đường nền đọc lại kết quả bộ test XANH đã có cho đúng commit gốc (mọi worktree của bản clone) thay vì chạy lại; vắng = chạy mỗi lần. |
| `feature_loop.cung_luot_khi_vat_khong_doi` (config.yaml) | — | Máy bật sẵn | Lượt REJECT mà từ đó tới nay vật không đổi (chỉ thước, hồ sơ hay cấu hình đổi) thì lần chấm kế giữ CÙNG lượt, một lần, không đếm vào trần ba lượt; vắng = bật. |
| `feature_loop.route_out_of_contract` (config.yaml) | `feature_loop.ngoai_n_tu_dinh_tuyen` | Chính sách rủi ro | Máy tự ghi định tuyến cho mục ngoài hợp đồng mà chính máy đề xuất ghi-giới-hạn hay chấp-nhận (hồ sơ T2 · PASS · 0 UNCERTAIN). |
| `feature_loop.merge_on_signoff` (config.yaml) | `feature_loop.gop_theo_loi_ky` | Người quyết | Lời gộp trong câu ký: thẻ Cổng Bằng chứng in ô «gộp: khi CI xanh»; câu ký mang lời gộp thì máy gộp khi CI xanh. |
| `tro_ly_quyet_dinh.mac_ky` (config.yaml) | — (đề nghị đổi: `decision_assistant.default_sign`) | Người quyết | Mặc-ký có phủ quyết: câu chỉ-người đảo được, có tiền lệ thì máy đi theo khuyến nghị, người phủ quyết trước khi gộp. |
| `tro_ly_quyet_dinh.nguong_hoi` (config.yaml) | — (đề nghị đổi: `decision_assistant.*`) | Khai báo của kho | Ngưỡng của trợ lý quyết định: số lần hỏi trước khi một loại câu được mặc-ký. |
| `tro_ly_quyet_dinh.nguong_theo` (config.yaml) | — (đề nghị đổi: `decision_assistant.*`) | Khai báo của kho | Ngưỡng của trợ lý quyết định: số lần người theo khuyến nghị. |
| `tro_ly_quyet_dinh.nguong_lam_lai` (config.yaml) | — (đề nghị đổi: `decision_assistant.*`) | Khai báo của kho | Ngưỡng của trợ lý quyết định: số lần làm lại làm giáng một loại câu. |
| `tro_ly_quyet_dinh.kiem_mau_moi` (config.yaml) | — (đề nghị đổi: `decision_assistant.*`) | Khai báo của kho | Nhịp kiểm mẫu của trợ lý quyết định. |
| `tro_ly_quyet_dinh.nguoi_quyet` (config.yaml) | — (đề nghị đổi: `decision_assistant.*`) | Khai báo của kho | Tên người quyết mà trợ lý quyết định ghi vào sổ. |
| `tro_ly_quyet_dinh.loai_tat` (config.yaml) | — (đề nghị đổi: `decision_assistant.*`) | Khai báo của kho | Loại câu kho tắt mặc-ký. |
| `tro_ly_quyet_dinh.thang_cap` (config.yaml) | — (đề nghị đổi: `decision_assistant.*`) | Khai báo của kho | Loại câu chủ kho đã ký thăng cấp. |
| `tro_ly_quyet_dinh.khong_bao_gio` (config.yaml) | — (đề nghị đổi: `decision_assistant.*`) | Khai báo của kho | Vùng không bao giờ tự quyết. |
| `lo_trinh.tep` (config.yaml) | — (đề nghị đổi: `roadmap.file`) | Khai báo của kho | Tệp ý định (lộ trình) của kho — một tệp hay danh sách; bật trang LO-TRINH.html. |
| `lo_trinh.chan` (config.yaml) | — (đề nghị đổi: `roadmap.block`) | Chính sách rủi ro | Chặn hồ sơ mới ngoài lộ trình: lưới trước-gộp đòi mỗi hồ sơ mới có hàng ở tệp ý định. |
| `tin_hieu.nguon` (config.yaml) | — (đề nghị đổi: `signals.sources`) | Khai báo của kho | Nguồn tín hiệu của cửa tín hiệu (danh sách). |
| `tin_hieu.gom` (config.yaml) | — (đề nghị đổi: `signals.collect_dir`) | Khai báo của kho | Thư mục gom nhóm tín hiệu. |
| `tri_thuc.noi` (config.yaml) | — (đề nghị đổi: `knowledge.*`) | Khai báo của kho | Nơi đặt kho tri thức của kho (trong cây hay kho riêng). |
| `tri_thuc.cong_khai` (config.yaml) | — (đề nghị đổi: `knowledge.*`) | Khai báo của kho | Kho công khai: tri thức sống ở kho riêng đi kèm. |
| `tri_thuc.kho.ten` (config.yaml) | — (đề nghị đổi: `knowledge.*`) | Khai báo của kho | Tên kho tri thức riêng. |
| `tri_thuc.kho.duong` (config.yaml) | — (đề nghị đổi: `knowledge.*`) | Khai báo của kho | Đường kho tri thức riêng, tương đối gốc checkout chính. |
| `tri_thuc.kho.remote` (config.yaml) | — (đề nghị đổi: `knowledge.*`) | Khai báo của kho | Địa chỉ clone kho tri thức riêng. |
| `dieu_phoi.goi_dot` (config.yaml) | — (đề nghị đổi: `dispatch.batch_pack`) | Khai báo của kho | Thư mục gói đợt của gói điều phối; {ten} thay bằng tên đợt. |
| `dieu_phoi.lich_su` (config.yaml) | — (đề nghị đổi: `dispatch.history`) | Khai báo của kho | Lịch sử đợt mà lệnh kiểm chuyển đọc. |
| `ban_do.ngoai_git` (config.yaml) | — (đề nghị đổi: `product_map.outside_git`) | Người quyết | Bản đồ sản phẩm sống ngoài git (nhánh riêng do CI ghi) thay vì commit cùng chữ ký. |
| `ban_do.nhanh_ve` (config.yaml) | — (đề nghị đổi: `product_map.branch`) | Khai báo của kho | Nhánh CI ghi bản đồ khi ban_do.ngoai_git bật. |
| `known_limits.ledger` (config.yaml) | — | Khai báo của kho | Đường tới sổ giới hạn đã biết (TSV); có thì lượt chấm tự ghi hàng cho mục known-limits và thẻ Cổng Bằng chứng in khối «Sổ giới hạn» — vắng thì không bước nào đọc hay ghi sổ. |
| `known_limits.thresholds` (config.yaml) | — | Chính sách rủi ro | Bảng ngưỡng theo lớp (TSV class·max_song): lớp có số hàng sống vượt ngưỡng được in trên thẻ Cổng Bằng chứng. |
| `known_limits.due_days` (config.yaml) | — | Chính sách rủi ro | Số ngày từ lúc ghi hàng sổ tới hạn; hàng còn sống quá hạn hiện trên thẻ Cổng Bằng chứng kế. |
| `nhanh_chinh` (dieu-phoi.config.json) | — | Khai báo của kho | Nhánh chính của kho mà đợt gộp vào. |
| `tick_giay` (dieu-phoi.config.json) | — | Khai báo của kho | Chu kỳ giây của bộ phát lịch. |
| `han_thue_phut` (dieu-phoi.config.json) | — | Khai báo của kho | Hạn thuê khoá theo loại lượt (s4, ghim-lai, duong-nen, merge). |
| `nhip_cu_phut` (dieu-phoi.config.json) | — | Khai báo của kho | Số phút không nhịp thì khoá bị coi là cũ. |
| `suc_khoe` (dieu-phoi.config.json) | — | Khai báo của kho | Ngưỡng sức khoẻ máy cho bộ phát lịch (áp lực, swap, chỗ trống mỗi lượt). |
| `s4_tran_gom_phut` (dieu-phoi.config.json) | — | Khai báo của kho | Trần phút gom lượt chấm. |
| `bao_ve` (dieu-phoi.config.json) | — | Khai báo của kho | Tệp dùng chung chỉ được thêm dòng. |
| `goc_kho` (dieu-phoi.config.json) | — | Khai báo của kho | Gốc kho của đợt. |
| `nguon_hang` (dieu-phoi.config.json) | — | Khai báo của kho | Nguồn hàng của đợt (tệp lộ trình). |
| `kiem_moi_truong` (dieu-phoi.config.json) | — | Khai báo của kho | Lệnh kiểm môi trường trước khi chạy đợt. |
| `han_muc` (dieu-phoi.config.json) | — | Khai báo của kho | Ngưỡng hạn mức (báo trước, bàn giao) của đợt. |
| `gop_khong_chay_lai_ci` (dieu-phoi.config.json) | — | Người quyết | Gộp PR không trùng tệp với nhánh chính mà không chạy lại CI. |
| `gop_tha_o_do_san` (dieu-phoi.config.json) | — | Người quyết | Lệnh gộp tha ô kiểm KHÔNG bắt buộc đã đỏ thật cùng tên ở đỉnh nhánh chính; mỗi lần tha ghi tên ô vào dòng sự kiện. |
| `luoi_gop_nhanh` (dieu-phoi.config.json) | — | Chính sách rủi ro | Tên các luồng CI của nhánh chính là lưới của lối gộp nhanh: chỉ luồng này đỏ mới đưa về lối cũ; luồng lưới vắng ở đỉnh cũng về lối cũ. |
| `chuyen_gop` (dieu-phoi.config.json) | — | Chính sách rủi ro | Chuyến gộp: gom PR đã đạt bằng chứng trong một cửa sổ, kiểm một lần trên ngọn. |
| `ghim_lai_chi_dau_hang_gop` (dieu-phoi.config.json) | — | Chính sách rủi ro | Hàng đã ký chỉ được cấp lượt ghim lại khi đứng đầu hàng gộp, rồi gộp ngay sau lượt ghim. |
| `may_phu` (dieu-phoi.config.json) | — | Chính sách rủi ro | Máy chấm phụ nối qua SSH: khe nặng thứ hai cho ghim lại và đường nền; máy phụ chết thì lượt về máy chính. |
| `lan_db` (dieu-phoi.config.json) | — | Chính sách rủi ro | Lệnh dựng và hạ một lane DB; lượt nặng mang --db tự dựng lane của nó và hạ lane khi xong hay bị dừng. |
| `auto_merge` (dieu-khien.json) | `tu_merge` | Người quyết | Quyền tự gộp của đợt — chủ kho trả ở thẻ khởi tạo; lệnh pha ghi, lệnh gộp đọc. |
<!-- GUIDE-SO-KHOA>>> -->

**Siết dần theo mức trưởng thành của repo:** repo mới scaffold sẵn mức chặt
(`recheck: strict`); repo cũ nâng cấp kit thì các luật mới
chỉ NOTE cho artifact cũ (presence-based) — bật chặt khi đội sẵn sàng.

### 8.1 Second-opinion khác nhà cho frame UI (tùy chọn)

Grader cùng một nhà model chia sẻ cùng thiên kiến "trông-có-vẻ-xong". Kit mở
seam cho một model khác nhà (mặc định Gemini) đọc lại frame đã lưu và trả lời
MỘT câu hỏi đóng YES/NO — là assertion, không phải judge:

- `/acceptance-gate:acceptance-init` bước 3c scaffold `scripts/vlm-assert.mjs` (script sống ở
  repo, key `GEMINI_API_KEY` của repo — kit không ôm dependency). Model mặc
  định `gemini-3.5-flash`; đổi qua env `VLM_MODEL` (đổi provider = sửa 1 URL +
  1 payload trong script).
- Mỗi assertion = một wrapper mỏng (`scripts/vlm/<ten>.sh`) mà eval `script`
  trỏ tới; exit 0=YES, 1=NO, 2=không-chạy-được → BLOCKED, không bao giờ
  xanh-giả.
- CHỈ câu hỏi đóng ("có thấy video player không?"); câu hỏi mở về thẩm mỹ
  thuộc judgment/design-pass — No blind VLM judge. Opt-in từng eval, EVAL-GEN
  không tự thêm.

### 8.2 Luật sản phẩm của kho (`PRODUCT-INVARIANTS.md`)

Kho nào có luật sản phẩm phải đúng xuyên mọi tính năng — ví dụ «khác nhau giữa các tổ chức là cấu
hình, không ghi cứng» — thì viết chúng vào **một tệp ở gốc kho**, tên cố định `PRODUCT-INVARIANTS.md`,
theo khuôn `skills/acceptance/references/product-invariants-template.md` (khối marker
`PRODUCT-INVARIANTS-TEMPLATE`). Tệp là **của kho**: chủ kho viết và sửa bằng commit riêng; máy không
bao giờ sửa nó. **Kho không có tệp thì không gì đổi** — không dòng nạp, không cờ, thẻ y nguyên.

Mỗi luật: `## SP-<số> · <câu luật>` + các dòng `Mức` (`thường` / `khó đảo`) · `Chủ luật` · `Giữ bằng`
· `Dấu hiệu` (tuỳ chọn, biểu thức chính quy cho dòng mã mới trái luật) · `Phạm vi` (tuỳ chọn, glob) ·
`Vì sao`. Khối sai khuôn bị bỏ và thẻ gọi tên nó; luật còn lại vẫn đọc.

**Bước thiết kế** (S1 bước 0b của feature-loop) đọc trọn tệp và ghi một dòng nạp theo khuôn
`DEC-LUAT-NAP` — dòng mang `luat_nap: {ban, so}`, `ban` = `git hash-object PRODUCT-INVARIANTS.md`.
Lựa chọn theo một luật ghi căn cứ nguồn mục-tiêu trỏ tệp luật + câu luật (thẻ in «theo luật SP-n»).
Lựa chọn trái một luật là câu chỉ-người mang `"pham_luat":"SP-<số>"` trong `can_cu`, `kho_dao: true`
khi luật khó đảo; thẻ Cổng Phạm vi hỏi «Phạm luật SP-n — <câu> (chủ luật: <tên>)». Ba dòng đỏ:
phạm luật mà ghi máy đã quyết · mã luật không có trong tệp · luật khó đảo mà thiếu nhãn khó-đảo.
Hồ sơ nháp ở kho có tệp mà thiếu dòng nạp, hoặc tệp đổi sau khi nạp → cờ vàng.

**Lượt chấm** (S4 «Mọi verdict») chạy `scripts/luat-san-pham.cjs --quet --write`, ghi
`_acceptance/<slug>/luat-cham.json`: chỗ dòng mã mới khớp dấu hiệu của một luật, và các commit sửa tệp
luật — tách **máy** (có dòng `Co-Authored-By: Claude`) khỏi **chủ kho**. Thẻ Cổng Bằng chứng in khối
«Luật sản phẩm bị chạm»; mỗi mã một ô trả lời:

- `SP-<số>: sửa vật` (máy điền sẵn khuyến nghị) — trả hồ sơ về sửa; lượt này không ký.
- `SP-<số>: chấp nhận có tên` — ngoại lệ có chủ ý: một dòng sổ `gate2` + một gạch known-limits.
- `Tệp luật: <đã tách / lý do>` — chỉ khi máy sửa tệp luật trong vòng (cờ đỏ).

Có chạm luật, máy sửa tệp luật, hoặc chưa soi luật trên bản đã chấm → vòng không đi làn V (cần người).

**Để bộ tìm lỗi ở lượt chấm thấy luật**, thêm một dòng trỏ vào `CLAUDE.md` của kho: bộ tìm lỗi đọc
`CLAUDE.md` / `CONTRIBUTING.md`, không đọc tệp luật hay hợp đồng. Mục ngoài hợp đồng nhắc một mã có
trong tệp mang nhãn «luật SP-n · <mức>» trên thẻ.

**Đường đo cho Cổng Giá trị:** `node scripts/luat-san-pham.cjs --root . --dem --tu <ngày khai>` —
mỗi hồ sơ một hàng: dòng nạp · phạm ở thiết kế · chạm trên diff · nhãn ngoài hợp đồng · máy sửa tệp
luật · chủ kho sửa tệp luật. Ngày khai (commit đầu thêm tệp luật) lệnh in ra.

**Giới hạn đã khai** (ADR 0024): bộ soi khớp chữ theo dấu hiệu kho tự khai; lưới trước-gộp (CI) không
biết luật sản phẩm — chặn nằm ở thẻ và làn V.

## 9. Xử lý sự cố

| Triệu chứng | Nguyên nhân thường gặp | Xử lý |
|---|---|---|
| `BLOCKED by acceptance-evidence-gate` khi ghi report | Xem bảng hook (mục 7) — message nói rõ thiếu gì | Sửa **evidence**, đừng sửa chữ |
| `BLOCKED by ... (Gate-1 contract guard)` | Contract tiến status khi chưa duyệt Cổng 1 | Duyệt Cổng 1, hoặc user chủ động skip → `gate1_skipped: true` |
| Verdict `BLOCKED` từ S4 | Verifier không chạy được: thiếu env, DB local chưa bật, script không tồn tại | Sửa môi trường rồi chạy lại **cùng round** — không phải sửa code |
| `evidence is stale — code changed after verify` | Code đổi sau khi verify (kể cả sửa theo review PR) | Resume → kit tự hạ `implemented` → S4 round mới |
| `run_id(s) not found in run-log.jsonl` | Report bị sửa tay / synthesize bịa id | Verify lại; nếu scribe fail, main loop tự append `result.runLog` |
| `signoff ... also edits the report body` | Chữ ký commit chung với body report | Tách: commit evidence trước, chữ ký là commit riêng (mục 6.1 bước 5) |
| `T3 paths changed but the PR carries NO _acceptance/...` | Khai T1 nhưng PR đụng code gated | Chạy gate cho phần code đó, hoặc sửa khai báo tier |
| Design eval `BLOCKED` hàng loạt | Thiếu `jsdom` trong repo web UI | `npm i -D jsdom` |
| Verifier bị chặn "oan" khác nhau giữa 2 máy | 2 dev chạy 2 version plugin | cả đội cập nhật theo §5.1 |
| Workflow S4 đứt giữa chừng | Crash/cancel | Resume cùng round nếu chưa sửa code; đã sửa code → chạy round mới |
| `config.yaml breaks the 2-space line schema` | Tab / indent lẻ sau khi sửa tay | Sửa indent; lần sau ghi qua `config-patch.mjs` |
| Slug bị "chiếm" (`_acceptance/<slug>/` của feature khác) | Trùng tên tính năng | Kit bắt đổi slug (suffix) — không im lặng ghi đè |

## 10. Dành cho người bảo trì kit

```bash
# chạy toàn bộ 8 suite test của kit (fixture-driven, không cần framework)
# design-floor cần `npm ci --prefix tests/design-floor` trước; design-eval cần `npm ci --prefix tests/design-eval` cho ca dom
for t in hooks scripts plugins design-eval workflows skills design-floor; do bash tests/$t/run-tests.sh; done
node --test --test-reporter=tap "tests/dieu-phoi/**/*.test.mjs"
```

CI chạy 7 trong 8 suite trên (mọi suite trừ `skills`) — nguồn là
[`.github/workflows/gate.yml`](.github/workflows/gate.yml), danh sách ở đây là bản chiếu của nó.

- Luật gate mới → thêm vào `plugins/acceptance-gate/lib/evidence-core.cjs` (hook + CI tự hưởng), kèm case trong
  `tests/hooks` hoặc `tests/scripts`, và cập nhật prompt synthesize trong
  `plugins/feature-loop/workflows/acceptance-verify.js` nếu luật ảnh hưởng report.
- 2 file workflow trong `plugins/feature-loop/workflows/` **không** parse được bằng `node --check`
  (top-level return) — suite `tests/workflows` nạp chúng qua `vm` với harness giả lập; bảng routing
  bị pin bởi test W10/E05.
- Bump version khi ship (minor cho luật gate mới) → 8 suite xanh → commit theo
  nhóm logic. Lưu ý: suite `plugins` PIN version release (skill-routing) — bump
  release là phải chạy CẢ 8 suite, không chỉ suite của phần vừa sửa (đợt 1.16 từng
  để một suite đỏ 1 ngày vì chỉ chạy 3 suite).

### Chuẩn tự phản biện trước push (áp dụng từ 1.17)

Chạy TRƯỚC khi push mọi đợt. Mỗi nhóm phải có bằng chứng dán được — một ô
không có bằng chứng là một ô FAIL, không phải "chắc ổn":

| Nhóm | Câu hỏi phải trả lời | Bằng chứng bắt buộc |
|---|---|---|
| **A. Đúng hướng** | Đợt phục vụ mục tiêu số mấy (§0)? Có thêm điểm dừng người? Enforcement mới có tất định? | Trả lời 3 câu §0 thành văn |
| **B. Đúng lời** | Mọi con số/khẳng định trong docs và commit message đối chiếu được với artifact thật? | Lệnh đếm + output thật |
| **C. Code** | Review bởi context sạch (doer ≠ grader)? File <800 dòng, function tập trung, không secret/debug sót? | Báo cáo reviewer độc lập + grep |
| **D. Kiểm chứng** | Mỗi behavior mới có test? TDD có RED thật trước GREEN? 8 suite xanh? | Output 8 suite, log RED |
| **E. Nhất quán** | Version khớp 3 tầng (manifest × pin test × docs)? | `git status` rỗng |
| **F. Giới hạn** | Giới hạn và rủi ro đã ghi thành văn (spec/report), không im lặng? | Trỏ tới mục known-limits |

Backward-tolerant là mặc định: luật mới trên artifact cũ ra NOTE, chỉ enforce
cứng khi artifact có field mới.


## 11. Làn máy và bộ phân loại an toàn

<!-- <<<GUIDE-CLASSIFIER-LANE -->

Mỗi lệnh Bash của mỗi agent đều phải qua bộ phân loại an toàn của harness. Một
vòng nghiệm thu tung 26–30 agent là một cơn bão request: xác suất cả vòng sống
là pⁿ, nên chỉ cần một lệnh trúng lúc nghẽn là cả vòng hỏng mà không sinh được
dòng bằng chứng nào. Đo được ở kho này: ~15 vòng chết trong ba tuần
(`docs/findings/2026-08-25-retro-classifier-va-nghi-thuc-khong-hoc.md`).

**Kho tự khai luật cho-phép.** `.claude/settings.json` khai `permissions.allow`
cho đúng các **lệnh kiểm** cố định chạy mỗi vòng — các lệnh khai ở `feature_loop.suite_keys`.
Mỗi entry khớp CHÍNH XÁC một lệnh, không dùng `*`. Đánh đổi khai thẳng: các lệnh
đó bỏ qua bộ phân loại; chấp nhận được vì danh sách ĐÓNG và đảo lại chỉ bằng
cách xoá luật. Nói cho đúng mức: phiên chạy cổng luôn đứng trên NHÁNH đang xét,
nơi chính các script ấy có thể vừa bị sửa bởi thay đổi đang chờ duyệt — nên tin
cậy ở đây đặt vào NGƯỜI mở nhánh, không phải vào một lượt rà soát đã xảy ra. Răng của từng hồ sơ cố ý
KHÔNG nằm trong danh sách: tên chúng đổi theo hồ sơ nên mọi luật cho chúng hoặc
lỗi thời hoặc phải nới rộng.

**Nghi thức có đường thoái hoá.** Khi một lượt bị chặn vì bộ phân loại, vòng lặp
KHÔNG tung bầy lại: lượt kế đi verify độc lập, chạy lệnh tuần tự. Luật sống giữa
mốc neo `CLASSIFIER-FALLBACK` trong skill `feature-loop` — một chỗ duy nhất.
<!-- GUIDE-CLASSIFIER-LANE>>> -->

---

*Tài liệu đồng hành: [README.md](README.md) (tổng quan + giới hạn đã biết) ·
[QUICKSTART.md](QUICKSTART.md) (lối 5 phút cho thành viên mới).*
