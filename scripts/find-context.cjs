const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) results = results.concat(walk(file));
    else results.push(file);
  });
  return results;
}

const files = walk('src');
console.log('\n--- LOCATED CONTEXT / PROVIDER FILES ---');
files.forEach(f => {
  const norm = f.replace(/\\/g, '/');
  const code = fs.readFileSync(f, 'utf8');
  if (code.includes('createContext') || code.includes('Provider') || norm.includes('context') || norm.includes('provider')) {
    console.log(' - ' + norm);
  }
});
