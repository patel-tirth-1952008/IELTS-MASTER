const fs = require("fs");
const path = require("path");

const baseDir = path.join(__dirname, "..", "src", "data", "exams");
const mockTestsDir = path.join(baseDir, "mock-tests");

function getFilesFromDir(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  return fs.readdirSync(dirPath).filter(file => file.endsWith(".js") && file !== "index.js");
}

const listeningFiles = getFilesFromDir(path.join(baseDir, "listening")).map(f => ({ name: f, path: `./listening/${f}` }));
const readingFiles = getFilesFromDir(path.join(baseDir, "reading")).map(f => ({ name: f, path: `./reading/${f}` }));
const writingFiles = getFilesFromDir(path.join(baseDir, "writing")).map(f => ({ name: f, path: `./writing/${f}` }));
const speakingFiles = getFilesFromDir(path.join(baseDir, "speaking")).map(f => ({ name: f, path: `./speaking/${f}` }));

const mockFiles = [];
if (fs.existsSync(mockTestsDir)) {
  const folders = fs.readdirSync(mockTestsDir);
  for (const folder of folders) {
    const folderPath = path.join(mockTestsDir, folder);
    if (fs.statSync(folderPath).isDirectory() && folder.startsWith("mock-test-")) {
      const numMatch = folder.match(/\d+/);
      const num = numMatch ? numMatch[0] : "x";
      ['listening', 'reading', 'writing', 'speaking'].forEach(mod => {
        if (fs.existsSync(path.join(folderPath, `${mod}.js`))) {
          mockFiles.push({ name: `mock-${num}-${mod}.js`, path: `./mock-tests/${folder}/${mod}.js` });
        }
      });
    }
  }
}

function camelCase(str) {
  return str.replace(/\.js$/, "").replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase());
}

let importLines = [];
const mapImports = (files) => files.map(f => {
  const varName = camelCase(f.name);
  importLines.push(`import ${varName} from "${f.path}";`);
  return varName;
});

const listeningImports = mapImports(listeningFiles);
const readingImports = mapImports(readingFiles);
const writingImports = mapImports(writingFiles);
const speakingImports = mapImports(speakingFiles);
const mockImports = mapImports(mockFiles);

const output = `${importLines.join("\n")}

export const listeningExams = [ ${listeningImports.join(",\n  ")} ];
export const readingExams = [ ${readingImports.join(",\n  ")} ];
export const writingExams = [ ${writingImports.join(",\n  ")} ];
export const speakingExams = [ ${speakingImports.join(",\n  ")} ];
export const mockExams = [ ${mockImports.join(",\n  ")} ];

const allExams = [
  ...listeningExams, ...readingExams, ...writingExams, ...speakingExams, ...mockExams
];
export default allExams;
`;

fs.writeFileSync(path.join(baseDir, "index.js"), output);
console.log("Successfully rebuilt src/data/exams/index.js with fully dynamic mock-tests support!");
