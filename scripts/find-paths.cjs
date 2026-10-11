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
console.log('\n--- LOCATED PROJECT FILES ---');
files.forEach(f => {
  const norm = f.replace(/\\/g, '/');
  if (norm.includes('Footer') || norm.includes('UserContext') || norm.includes('Navbar')) {
    console.log(' - ' + norm);
  }
});
