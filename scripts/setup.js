import { execSync } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.join(__dirname, '..');

try {
  console.log('Fetching repository...');
  execSync('git fetch origin', { cwd: projectRoot, stdio: 'inherit' });
  
  console.log('Checking out main branch...');
  execSync('git checkout main', { cwd: projectRoot, stdio: 'inherit' });
  
  console.log('Pulling latest changes...');
  execSync('git pull origin main', { cwd: projectRoot, stdio: 'inherit' });
  
  console.log('Repository setup complete!');
} catch (error) {
  console.error('Error setting up repository:', error.message);
  process.exit(1);
}
