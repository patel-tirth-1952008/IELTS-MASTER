const fs = require('fs');
const p = 'src/app/api/score/speaking/route.js';
let c = fs.readFileSync(p, 'utf8');

// Add debug log right after speechText calculation
const target = 'const speechText = transcript ? String(transcript)';
if (!c.includes(target)) {
  console.error('speechText line not found. File may not have the fix applied.');
  process.exit(1);
}

const debugLine = '\n    console.log("[SPEAKING DEBUG] transcript:", JSON.stringify(transcript).slice(0,80), "wordCount:", wordCount, "uniqueRatio:", uniqueRatio, "isGarbage:", isGarbage);\n';

// Insert after the isGarbage line
const insertAfter = 'const isGarbage = wordCount < 5 || uniqueRatio < 0.3;';
if (!c.includes(debugLine.trim()) && c.includes(insertAfter)) {
  c = c.replace(insertAfter, insertAfter + debugLine);
  fs.writeFileSync(p, c, 'utf8');
  console.log('Debug log added.');
} else {
  console.log('Debug log already present or insert point missing.');
}
