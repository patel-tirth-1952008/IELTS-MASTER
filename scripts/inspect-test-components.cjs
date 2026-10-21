const fs = require('fs');
const path = require('path');

function printFile(filePath) {
    if (!fs.existsSync(filePath)) {
        console.log(`? FILE NOT FOUND: ${filePath}`);
        return;
    }
    console.log(`\n==================================================`);
    console.log(`FILE: ${filePath}`);
    console.log(`==================================================`);
    const content = fs.readFileSync(filePath, 'utf-8');
    console.log(content);
}

const dir = 'src/components';
['ReadingTest', 'WritingTest', 'SpeakingTest', 'Timer'].forEach(name => {
    let p = path.join(dir, `${name}.js`);
    if (!fs.existsSync(p)) p = path.join(dir, `${name}.jsx`);
    printFile(p);
});
