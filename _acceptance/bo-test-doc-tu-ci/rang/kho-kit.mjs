#!/usr/bin/env node
// kho-kit.mjs — ca DC10 của hồ sơ bo-test-doc-tu-ci (AC-10): kho kit là kho mẫu thật.
// (1) Mỗi khoá khai trong `feature_loop.suites_from_ci` của `_acceptance/config.yaml` khớp ≥ 1 ô của lượt CI `gate`
//     sự kiện pull_request kết luận success mới nhất (gh THẬT) — đọc bằng chính bộ đọc của doc-ci (`--kiem-khop <id>`);
// (2) mọi khoá trong `suite_keys` trừ `kiem_ban_cai_moc` đã khai, và `kiem_ban_cai_moc` ở lại máy;
// (3) khối DOC-CI của SKILL feature-loop có lệnh đẩy cuối S3 (`--cuoi-s3`), lệnh `doc-ci.mjs --write`, đứng TRƯỚC dòng
//     «set contract `status: verified`» của mục S4, và câu trần chờ (hai lần thoát 3 liền → BLOCKED).
// Không đọc được gh → thoát 2 «không đọc được ở đây» (không phải xanh). Đường dẫn suy từ vị trí tệp.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const KIT = path.resolve(HERE, '..', '..', '..');
const req = createRequire(import.meta.url);
const core = req(path.join(KIT, 'plugins', 'acceptance-gate', 'lib', 'evidence-core.cjs'));
const tt = req(path.join(KIT, 'plugins', 'acceptance-gate', 'scripts', 'doc-ci-trang-thai.cjs'));
const hong = [];
const ok = (d, m) => { if (!d) hong.push(m); return d; };

const cfg = fs.readFileSync(path.join(KIT, '_acceptance', 'config.yaml'), 'utf8');
const khai = tt.docKhaiCi(cfg, core);
const keys = tt.khoaKhai(khai);
const suiteKeys = core.resolveConfigList(cfg, 'feature_loop.suite_keys');
const NGOAI = 'executors.test.kiem_ban_cai_moc';
const thieu = suiteKeys.filter(k => k !== NGOAI && !keys.includes(k));
ok(khai.bat && !khai.loi, `DC10 khai suites_from_ci hỏng: ${khai.loi || 'vắng'}`);
ok(thieu.length === 0, `DC10 khoá suite_keys chưa khai: ${thieu.join(', ')}`);
const ngoai = suiteKeys.includes(NGOAI) && !keys.includes(NGOAI);
ok(ngoai, 'DC10 kiem_ban_cai_moc phải ở lại máy');

const ds = spawnSync('gh', ['run', 'list', '--workflow', 'gate.yml', '--event', 'pull_request', '--status', 'success', '--limit', '1', '--json', 'databaseId'], { cwd: KIT, encoding: 'utf8' });
let id = null;
try { id = JSON.parse(ds.stdout)[0].databaseId; } catch { id = null; }
if (ds.status !== 0 || !id) { console.log(`DC10 không đọc được ở đây — gh run list: ${(ds.stderr || ds.error || '').toString().trim().split('\n')[0]}`); process.exit(2); }
const kk = spawnSync(process.execPath, [path.join(KIT, 'plugins', 'feature-loop', 'scripts', 'doc-ci.mjs'), '--root', KIT, '--ag-root', path.join(KIT, 'plugins', 'acceptance-gate'), '--kiem-khop', String(id)], { cwd: KIT, encoding: 'utf8' });
let kq = null;
try { kq = JSON.parse(kk.stdout); } catch { kq = null; }
if (!kq) { console.log(`DC10 không đọc được ở đây — doc-ci --kiem-khop ${id} thoát ${kk.status}: ${kk.stderr.trim()}`); process.exit(2); }
const khop = keys.filter(k => (kq.khop[k] || []).length > 0).length;
ok(khop === keys.length && kq.thieu.length === 0, `DC10 khoá không khớp ô nào của lượt ${id}: ${kq.thieu.join(', ')}`);

const skill = fs.readFileSync(path.join(KIT, 'plugins', 'feature-loop', 'skills', 'feature-loop', 'SKILL.md'), 'utf8');
const m = skill.match(/<!-- <<<DOC-CI -->([\s\S]*?)<!-- DOC-CI>>> -->/);
const khoi = m ? m[1] : '';
const iKhoi = m ? m.index : -1;
const iVerified = skill.indexOf('set contract `status: verified`');
const truoc = Boolean(m) && /pr-san-sang\.mjs[^\n]*--cuoi-s3/.test(khoi) && /doc-ci\.mjs[^\n]*--write/.test(khoi) && iVerified > 0 && iKhoi < iVerified;
ok(truoc, 'DC10 khối DOC-CI thiếu lệnh đẩy / doc-ci --write, hoặc không đứng trước bước đặt verified');
const tm = khoi.match(/(hai|\d+) lần thoát 3 liền → BLOCKED/);
const tran = tm ? (tm[1] === 'hai' ? 2 : Number(tm[1])) : 0;
ok(tran === 2, 'DC10 khối DOC-CI thiếu câu trần chờ (hai lần thoát 3 liền → BLOCKED)');

console.log(`DC10 khoa ${khop}/${keys.length} khop · thieu ${thieu.length} · ${ngoai ? 'ngoai kiem_ban_cai_moc' : 'kiem_ban_cai_moc trong'} · skill DOC-CI ${truoc ? 'truoc verified' : 'sai cho'} · tran ${tran}`);
for (const h of hong) console.log(`  ${h}`);
console.log(hong.length ? '  FAIL: [DC10]' : '  PASS: [DC10]');
process.exit(hong.length ? 1 : 0);
