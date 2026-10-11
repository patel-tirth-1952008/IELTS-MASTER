const fs = require('fs');

console.log('\n🧹 Clearing Webpack cache...\n');
try {
  fs.rmSync('.next', { recursive: true, force: true });
  console.log('✅ Successfully deleted corrupt .next cache folder!');
} catch (e) {
  console.log('⚠️ Note:', e.message);
}
