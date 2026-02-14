const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const projectRoot = '/vercel/share/v0-project';

function runCommand(cmd, args, cwd) {
  console.log(`[v0] Running: ${cmd} ${args.join(' ')}`);
  const result = spawnSync(cmd, args, { 
    cwd: cwd,
    encoding: 'utf-8'
  });
  
  if (result.stdout) console.log(result.stdout);
  if (result.stderr) console.error(result.stderr);
  
  return result.status === 0;
}

try {
  console.log(`[v0] Working in: ${projectRoot}`);
  
  // Step 1: Check git status
  console.log('[v0] Checking git status...');
  runCommand('git', ['status'], projectRoot);
  
  // Step 2: Fetch from origin
  console.log('[v0] Fetching from origin...');
  runCommand('git', ['fetch', 'origin'], projectRoot);
  
  // Step 3: List branches
  console.log('[v0] Listing branches...');
  runCommand('git', ['branch', '-a'], projectRoot);
  
  // Step 4: Checkout main
  console.log('[v0] Checking out main branch...');
  runCommand('git', ['checkout', 'main'], projectRoot);
  
  // Step 5: Pull latest
  console.log('[v0] Pulling latest changes...');
  runCommand('git', ['pull', 'origin', 'main'], projectRoot);
  
  // Step 6: Show current state
  console.log('[v0] Current HEAD:');
  runCommand('git', ['log', '--oneline', '-3'], projectRoot);
  
  // Step 7: List files
  console.log('[v0] Files in directory:');
  const files = fs.readdirSync(projectRoot);
  console.log(files.slice(0, 20));
  
  console.log('[v0] Setup complete!');
} catch (error) {
  console.error('[v0] Error:', error.message);
}
