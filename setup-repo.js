const { spawnSync } = require('child_process');
const fs = require('fs');

const gitDir = '/vercel/share/v0-project/.git';
const mainDir = '/vercel/share/v0-project';

console.log('[v0] Git directory exists:', fs.existsSync(gitDir));
console.log('[v0] Main directory exists:', fs.existsSync(mainDir));

// Run git commands with proper working directory
const gitCommands = [
  { cmd: 'git', args: ['fetch', 'origin', 'main'] },
  { cmd: 'git', args: ['checkout', 'main'] },
  { cmd: 'git', args: ['log', '--oneline', '-1'] }
];

for (const { cmd, args } of gitCommands) {
  console.log(`[v0] Running: ${cmd} ${args.join(' ')}`);
  const result = spawnSync(cmd, args, {
    cwd: mainDir,
    stdio: 'inherit',
    shell: true
  });
  
  if (result.error) {
    console.error('[v0] Error:', result.error.message);
  }
}

console.log('[v0] Setup attempt complete');
