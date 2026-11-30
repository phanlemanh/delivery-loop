#!/usr/bin/env node
// dung-mau.mjs --ra <thư mục> — dựng hồ sơ MẪU cho eval ui-check E8 của hồ sơ anh-ui-check-tren-the-ky.
//
// Trong <thư mục>/kho: một hồ sơ `mau` có eval ui-check E10 (tám khung E10-step1..8) và E11 (bốn khung step1, step10,
// step2, step9; `screenshot:` trỏ step10). Mỗi khung là một PNG thật 480×270, màu nền riêng, vẽ đúng N vạch trắng cho
// bước N — người nhìn đếm vạch là biết khung nào. Rồi vẽ trang bằng chứng bằng bộ vẽ của CÂY (đường suy từ vị trí tệp
// này) và chép RIÊNG evidence-page.html sang <thư mục>/gui/ — nơi không có evidence/. In đường bản chép.
import { mkdirSync, writeFileSync, copyFileSync, rmSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { deflateSync } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const GOC = path.resolve(HERE, '..', '..', '..');
const EP = path.join(GOC, 'plugins', 'acceptance-gate', 'scripts', 'evidence-page.js');
const a = process.argv.slice(2);
const i = a.indexOf('--ra');
const ra = i >= 0 ? a[i + 1] : null;
if (!ra) { process.stderr.write('dung-mau: thiếu --ra <thư mục>\n'); process.exit(2); }
if (!existsSync(EP)) { process.stderr.write(`dung-mau: không thấy bộ vẽ ${EP}\n`); process.exit(2); }

// ── PNG tối thiểu: RGB 8 bit, không nén lọc (filter 0) ──
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = buf => { let c = 0xffffffff; for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type, 'ascii'), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc32(td)); return Buffer.concat([len, td, c]); };
function png(w, h, pixel) {
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w * 3 + 1)] = 0; for (let x = 0; x < w; x++) { const [r, g, b] = pixel(x, y); const o = y * (w * 3 + 1) + 1 + x * 3; raw[o] = r; raw[o + 1] = g; raw[o + 2] = b; } }
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
const MAU = [[38, 70, 83], [42, 157, 143], [233, 196, 106], [244, 162, 97], [231, 111, 81], [69, 123, 157], [114, 9, 183], [56, 102, 65], [120, 85, 60], [29, 53, 87]];
// Bước N: N vạch trắng rộng 24 px, cách 14 px, cao 60 % khung, căn giữa.
const khung = n => png(480, 270, (x, y) => {
  const W = 24, G = 14, tong = n * W + (n - 1) * G, x0 = Math.floor((480 - tong) / 2);
  const trong = y >= 54 && y < 216 && x >= x0 && x < x0 + tong && (x - x0) % (W + G) < W;
  return trong ? [255, 255, 255] : MAU[(n - 1) % MAU.length];
});

const kho = path.join(ra, 'kho'); const gui = path.join(ra, 'gui');
rmSync(kho, { recursive: true, force: true }); rmSync(gui, { recursive: true, force: true });
const hs = path.join(kho, '_acceptance', 'mau'); mkdirSync(path.join(hs, 'evidence'), { recursive: true }); mkdirSync(gui, { recursive: true });
const E10 = [1, 2, 3, 4, 5, 6, 7, 8]; const E11 = [1, 10, 2, 9];
for (const n of E10) writeFileSync(path.join(hs, 'evidence', `E10-step${n}.png`), khung(n));
for (const n of E11) writeFileSync(path.join(hs, 'evidence', `E11-step${n}.png`), khung(n));
writeFileSync(path.join(hs, 'contract.md'), `---
schema_version: 1
feature: Hồ sơ mẫu tám khung
slug: mau
owner: mau@example.invalid
risk_tier: T2
surfaces: [ui]
status: verified
approved_by: Mau
approved_at: 2026-11-30T00:00:00Z
---

# Acceptance Contract: mau

## Criteria

- AC-1: Given màn mẫu, When đi tám bước, Then mỗi bước hiện đúng khung.
- AC-2: Given màn mẫu, When đi các bước 1, 2, 9, 10, Then thứ tự giữ đúng.

## Out of scope

- Không có.
`);
writeFileSync(path.join(hs, 'evals.yaml'), `evals:
  - id: E10
    criterion: AC-1
    executor: ui-check
    layer: ui-observed
    expected: "tám khung"
  - id: E11
    criterion: AC-2
    executor: ui-check
    layer: ui-observed
    expected: "bốn khung"
`);
const khoi = (id, shot) => `- eval: ${id}
  run_id: mau-${id}-001
  exit_code: 0
  verifier: ui-check
  verified_at: 2026-11-30T00:00:00Z
  screenshot: ${shot}
`;
writeFileSync(path.join(hs, 'evidence-report.md'), `---
schema_version: 1
feature_slug: mau
verdict: PASS
verified_by: subagent
enforcement_mode: strict
bypass_used: false
human_signoff:
---
| Eval | Criterion | Executor | Verdict |
|---|---|---|---|
| E10 | AC-1 | ui-check | PASS |
| E11 | AC-2 | ui-check | PASS |

## Evidence
${khoi('E10', 'evidence/E10-step1.png')}${khoi('E11', 'evidence/E11-step10.png')}
## Iterations
Round 1: mẫu.
`);
const r = spawnSync('node', [EP, '--root', kho, '--slug', 'mau'], { encoding: 'utf8' });
if (r.status !== 0) { process.stderr.write(`dung-mau: bộ vẽ thoát ${r.status}: ${r.stderr}`); process.exit(1); }
const ban = path.join(gui, 'evidence-page.html');
copyFileSync(path.join(hs, 'evidence-page.html'), ban);
process.stdout.write(`mau E10 ${E10.length} khung · E11 ${E11.length} khung\n${path.resolve(ban)}\n`);
