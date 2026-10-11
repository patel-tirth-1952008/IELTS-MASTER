const fs = require('fs');
const path = require('path');

const dirPath = path.join(process.cwd(), 'src', 'data', 'exams');
if (!fs.existsSync(dirPath)) {
  console.log('ℹ️ src/data/exams folder not found.');
  process.exit(0);
}

const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.js') && f !== 'index.js');
console.log(`🔍 Auditing ${files.length} exam files (excluding index.js)...`);

let errorCount = 0;
files.forEach(file => {
  const fullPath = path.join(dirPath, file);
  const content = fs.readFileSync(fullPath, 'utf8');

  if (!content.includes('export default')) {
    console.error(`❌ ${file}: Missing export default declaration`);
    errorCount++;
  }

  if (content.includes('questions: [{') && file.includes('-summary')) {
    console.error(`❌ ${file}: Summary file has object array for questions instead of Number`);
    errorCount++;
  }
});

if (errorCount === 0) {
  console.log(`✅ All exam data files satisfy data contract rules!`);
} else {
  console.error(`⚠️ Found ${errorCount} schema errors in test files.`);
}
