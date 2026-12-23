// Builds one pinned commit of the public source repo.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
const repo = '0n10n2006/websocket-check-temporary', ref = 'c6e5fac';
const res = await fetch(`https://codeload.github.com/${repo}/tar.gz/${ref}`);
if (!res.ok) throw new Error('Source download failed: ' + res.status);
fs.mkdirSync('app', { recursive: true });
fs.writeFileSync('src.tgz', Buffer.from(await res.arrayBuffer()));
const run = (cmd, cwd) => execSync(cmd, { cwd, stdio: 'inherit' });
run('tar -xzf src.tgz --strip-components=1 -C app');
run('npm install --include=dev', 'app');
run('npm run build', 'app');
