const fs = require('fs');
const path = require('path');

const categories = [
  { name: 'reading', count: 19 },
  { name: 'listening', count: 14 },
  { name: 'writing', count: 20 },
  { name: 'speaking', count: 20 }
];

let imports = [];
let exportsList = [];

categories.forEach(cat => {
  for (let i = 1; i <= cat.count; i++) {
    const varName = `${cat.name}Test${i}`;
    const filePath = `./${cat.name}/${cat.name}-test-${i}`;
    imports.push(`import ${varName} from "${filePath}";`);
    exportsList.push(varName);
  }
});

const fileContent = `// Auto-generated full exam registry
${imports.join('\n')}

export const allExams = [
  ${exportsList.join(',\n  ')}
];

export default allExams;
`;

fs.writeFileSync(path.join(process.cwd(), 'src', 'data', 'exams', 'index.js'), fileContent, 'utf8');
console.log('? Successfully registered all 73 exams in src/data/exams/index.js!');
