const fs = require('fs');
const path = require('path');

['ReadingTest.js', 'WritingTest.js'].forEach(file => {
  const p = path.join('src/components', file);
  if (fs.existsSync(p)) {
    console.log(`\n================ ${file} ================`);
    console.log(fs.readFileSync(p, 'utf-8'));
  }
});
