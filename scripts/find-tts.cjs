const fs = require('fs');
const path = require('path');

function searchDir(dir) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);
  files.forEach(f => {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      searchDir(full);
    } else if (f.endsWith('.js') || f.endsWith('.jsx')) {
      const content = fs.readFileSync(full, 'utf-8');
      if (content.includes('speechSynthesis') || content.includes('speakText') || content.includes('stopSpeech')) {
        console.log('Found TTS reference in:', full);
      }
    }
  });
}

console.log('Searching src/ for TTS helpers...');
searchDir('src');
