#!/usr/bin/env node
// so-gioi-han.mjs — lối vào của KHO KIT cho bộ sinh hàng sổ giới hạn (hồ sơ tep-chung-khong-chan-gop AC-9; từ hồ sơ
// so-gioi-han-co-nguong thân nằm ở lõi: plugins/acceptance-gate/scripts/so-gioi-han.cjs — ghi theo mã mục, hạn, quay lại).
// Tệp này giữ tên và móc PostToolUse `--moc` của .claude/settings.json; mọi luật sống ở lõi.
//
//   node tools/so-gioi-han.mjs --slug <slug> [--root <gốc kho>] [--write]   (vắng --write: chỉ in)
//   node tools/so-gioi-han.mjs --moc     (móc PostToolUse: đọc JSON sự kiện từ stdin; chỉ chạy khi tệp vừa ghi là
//                                         _acceptance/<slug>/review-findings.md; luôn thoát 0)
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const LOI = createRequire(import.meta.url)(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'plugins', 'acceptance-gate', 'scripts', 'so-gioi-han.cjs'));
const SO = path.join('docs', 'research', 'known-limits-ledger.tsv');

export function dongBo(root, slug, { ghi = false } = {}) {
  const r = LOI.ghiHang(root, slug, { ghi });
  return { them: r.them.length, moi: r.them, ly: r.ly };
}

function chinh() {
  const a = process.argv.slice(2);
  if (a.includes('--moc')) {
    let input = ''; try { input = readFileSync(0, 'utf8'); } catch { return; }
    let ev; try { ev = JSON.parse(input); } catch { return; }
    const raw = ev && ev.tool_input && ev.tool_input.file_path; if (!raw) return;
    const tep = path.resolve(ev.cwd || process.cwd(), raw);
    const m = tep.match(/^(.*)[\\/]_acceptance[\\/]([\w.-]+)[\\/]review-findings\.md$/); if (!m) return;
    try {
      const r = dongBo(m[1], m[2], { ghi: true });
      if (r.them > 0) process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PostToolUse',
        additionalContext: `so-gioi-han: đã thêm ${r.them} hàng sổ giới hạn cho hồ sơ ${m[2]} (P179) — đưa ${SO} vào cùng commit gói bằng chứng.` } }) + '\n');
    } catch (e) {
      process.stdout.write(JSON.stringify({ hookSpecificOutput: { hookEventName: 'PostToolUse', additionalContext: `so-gioi-han: không sinh được hàng sổ (${e.message}) — chạy tay: node tools/so-gioi-han.mjs --slug ${m[2]} --write` } }) + '\n');
    }
    return;
  }
  const i = a.indexOf('--slug'); const slug = i >= 0 ? a[i + 1] : null;
  if (!slug || slug.startsWith('--')) { console.error('so-gioi-han: cần --slug <slug> (hoặc --moc)'); process.exit(2); }
  const j = a.indexOf('--root'); const root = path.resolve(j >= 0 ? a[j + 1] : '.');
  try {
    const r = dongBo(root, slug, { ghi: a.includes('--write') });
    console.log(r.them > 0 ? `so-gioi-han: ${a.includes('--write') ? 'đã thêm' : 'sẽ thêm'} ${r.them} hàng cho ${slug}` : `so-gioi-han: ${slug} — ${r.ly}`);
  } catch (e) { console.error(`so-gioi-han: ${e.message}`); process.exit(e.ma || 1); }
}
chinh();
