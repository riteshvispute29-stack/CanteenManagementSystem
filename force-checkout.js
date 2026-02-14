const { execSync, spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const projectRoot = '/vercel/share/v0-project';

function runCmd(cmd, options = {}) {
  try {
    console.log(`[v0] Running: ${cmd}`);
    const result = execSync(cmd, {
      cwd: projectRoot,
      encoding: 'utf-8',
      stdio: 'pipe',
      ...options
    });
    console.log(result);
    return result;
  } catch (error) {
    console.error(`[v0] Error running "${cmd}":`, error.message);
    if (error.stdout) console.error('[v0] stdout:', error.stdout);
    if (error.stderr) console.error('[v0] stderr:', error.stderr);
    throw error;
  }
}

try {
  console.log('[v0] Force checkout script started');
  console.log('[v0] Project root:', projectRoot);
  
  // Step 1: Check current branch
  console.log('[v0] Step 1: Check current branch');
  runCmd('git status');
  
  // Step 2: Reset git to clear any issues
  console.log('[v0] Step 2: Reset git index');
  runCmd('git reset --hard HEAD');
  
  // Step 3: Clean working directory
  console.log('[v0] Step 3: Clean working directory');
  runCmd('git clean -fd');
  
  // Step 4: Fetch all branches
  console.log('[v0] Step 4: Fetch all branches');
  runCmd('git fetch --all');
  
  // Step 5: List all branches
  console.log('[v0] Step 5: List branches');
  runCmd('git branch -a');
  
  // Step 6: Check out main
  console.log('[v0] Step 6: Checkout main');
  try {
    runCmd('git checkout main');
  } catch (e) {
    console.log('[v0] Main not available, trying origin/main');
    runCmd('git checkout -b main origin/main');
  }
  
  // Step 7: Pull latest
  console.log('[v0] Step 7: Pull latest changes');
  runCmd('git pull origin main');
  
  // Step 8: List files in project
  console.log('[v0] Step 8: Files in project root:');
  const files = fs.readdirSync(projectRoot).filter(f => !f.startsWith('.'));
  console.log('[v0] Files:', files);
  
  console.log('[v0] Checkout complete!');
} catch (error) {
  console.error('[v0] Failed to checkout:', error.message);
  process.exit(1);
}
