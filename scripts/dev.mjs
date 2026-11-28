// Starts the API / multiplayer server and the Vite client together, so the game
// never runs without its backend. Ctrl+C stops both.
import { spawn } from 'node:child_process';

const procs = [
  ['api', ['npx', 'tsx', 'watch', 'src/server/index.ts']],
  ['web', ['npx', 'vite', ...process.argv.slice(2)]],
].map(([name, [cmd, ...args]]) => {
  const p = spawn(cmd, args, { stdio: ['inherit', 'pipe', 'pipe'], shell: process.platform === 'win32' });
  const tag = (chunk) =>
    chunk
      .toString()
      .split('\n')
      .filter((l) => l.length)
      .map((l) => `[${name}] ${l}`)
      .join('\n') + '\n';
  p.stdout.on('data', (d) => process.stdout.write(tag(d)));
  p.stderr.on('data', (d) => process.stderr.write(tag(d)));
  p.on('exit', (code) => {
    console.log(`[${name}] exited (${code ?? 'signal'}); stopping the rest`);
    shutdown(code ?? 0);
  });
  return p;
});

let stopping = false;
function shutdown(code) {
  if (stopping) return;
  stopping = true;
  for (const p of procs) if (p.exitCode === null) p.kill('SIGTERM');
  setTimeout(() => process.exit(code), 300);
}
process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));
