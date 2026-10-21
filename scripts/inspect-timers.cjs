const fs = require('fs');
const path = require('path');

function scanFile(filePath) {
    if (!fs.existsSync(filePath)) return `\n--- FILE NOT FOUND: ${filePath} ---\n`;
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split('\n');
    let summary = `\n--- SCAN: ${filePath} ---\n`;
    
    // Extract imports
    const imports = lines.filter(l => l.startsWith('import')).join('\n');
    summary += `IMPORTS:\n${imports}\n\n`;
    
    // Extract state and timer logic
    const hooks = lines.filter(l => l.includes('useState') || l.includes('useEffect') || l.includes('setInterval') || l.includes('clearInterval') || l.includes('Timer') || l.includes('timer') || l.includes('isRecording'));
    summary += `HOOKS & TIMER LOGIC:\n${hooks.join('\n')}\n\n`;

    // Extract metadata (for SEO check)
    const metadata = lines.filter(l => l.includes('export const metadata') || l.includes('title:') || l.includes('description:'));
    if (metadata.length > 0) summary += `SEO METADATA:\n${metadata.join('\n')}\n`;

    return summary;
}

const filesToScan = [
    'src/app/layout.js',
    'src/app/practice/reading/page.js',
    'src/app/practice/writing/page.js',
    'src/app/practice/speaking/page.js'
];

let output = '';
filesToScan.forEach(f => {
    output += scanFile(f);
});

// Look for a dedicated Timer component
const compDir = 'src/components';
if (fs.existsSync(compDir)) {
    const comps = fs.readdirSync(compDir).filter(f => f.toLowerCase().includes('timer'));
    comps.forEach(c => {
        output += scanFile(path.join(compDir, c));
    });
}

console.log(output);
