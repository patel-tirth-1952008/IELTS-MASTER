const fs = require('fs');
const path = require('path');

const mockPageFile = path.join(__dirname, '../src/app/mock-test/page.js');
let code = fs.readFileSync(mockPageFile, 'utf8');

// Replace mismatching exam IDs with official registry IDs
code = code.replace('/practice/reading?exam=reading-academic-1', '/practice/reading?exam=reading-test-1');
code = code.replace('/practice/writing?exam=writing-task-2-1', '/practice/writing?exam=writing-test-1');
code = code.replace('/practice/speaking?exam=speaking-part-1-1', '/practice/speaking?exam=speaking-test-1');

fs.writeFileSync(mockPageFile, code, 'utf8');
console.log('? Successfully updated mock test exam links in src/app/mock-test/page.js');
