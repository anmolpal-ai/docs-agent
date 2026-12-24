import test from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

test('Skills CLI installs the full project-docs package', t => {
  const temp = mkdtempSync(join(tmpdir(), 'docs-agent-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  cpSync(new URL('../skills/', import.meta.url), join(temp, 'source/skills'), { recursive: true });
  const options = { cwd: temp, stdio: 'inherit', env: { ...process.env, DISABLE_TELEMETRY: '1' } };
  execSync('git init -q', options);
  execSync('npx --yes skills@1.12.2 add ./source -a codex claude-code antigravity --copy -y', options);
  const src = join(temp, 'source/skills/project-docs');
  for (const folder of ['.agents', '.claude']) {
    for (const file of ['SKILL.md', ...readdirSync(join(src, 'templates')).map(f => join('templates', f))]) {
      const installed = join(temp, folder, 'skills/project-docs', file);
      assert.deepEqual(readFileSync(installed), readFileSync(join(src, file)), installed);
    }
  }
});
