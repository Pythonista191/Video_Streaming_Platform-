import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const shell = process.platform === 'win32' ? 'powershell.exe' : 'bash';
const shellArgs = process.platform === 'win32' ? ['-NoProfile', '-Command'] : ['-lc'];

function startWorkspace(name, dir) {
  const command = process.platform === 'win32'
    ? `Set-Location "${dir}"; npm run dev`
    : `cd "${dir}" && npm run dev`;

  const child = spawn(shell, [...shellArgs, command], {
    cwd: rootDir,
    env: { ...process.env, FORCE_COLOR: '1' },
    stdio: 'inherit'
  });

  child.on('exit', (code) => {
    if (code && code !== 0) {
      console.error(`\n${name} exited with code ${code}`);
    }
  });

  return child;
}

const server = startWorkspace('server', path.join(rootDir, 'server'));
const client = startWorkspace('client', path.join(rootDir, 'client'));

function stopAll() {
  [server, client].forEach((child) => {
    if (child && !child.killed) {
      child.kill('SIGTERM');
    }
  });
}

process.on('SIGINT', () => {
  stopAll();
  process.exit(0);
});

process.on('SIGTERM', () => {
  stopAll();
  process.exit(0);
});
