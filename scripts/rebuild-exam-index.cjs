const fs = require("fs");
const path = require("path");

const baseDir = path.join(__dirname, "..", "src", "data", "exams");
const mockDir = path.join(baseDir, "mock-tests", "mock-test-1");

function getFilesFromDir(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  return fs.readdirSync(dirPath).filter(file => file.endsWith(".js") && file !== "index.js");
}

const listeningFiles = getFilesFromDir(path.join(baseDir, "listening")).map(f => ({ name: f, path: `./listening/${f}` }));
const readingFiles = getFilesFromDir(path.join(baseDir, "reading")).map(f => ({ name: f, path: `./reading/${f}` }));
const writingFiles = getFilesFromDir(path.join(baseDir, "writing")).map(f => ({ name: f, path: `./writing/${f}` }));
const speakingFiles = getFilesFromDir(path.join(baseDir, "speaking")).map(f => ({ name: f, path: `./speaking/${f}` }));

const mockFiles = [];
if (fs.existsSync(mockDir)) {
  mockFiles.push({ name: "mock-1-listening.js", path: "./mock-tests/mock-test-1/listening.js" });
  mockFiles.push({ name: "mock-1-reading.js", path: "./mock-tests/mock-test-1/reading.js" });
  mockFiles.push({ name: "mock-1-writing.js", path: "./mock-tests/mock-test-1/writing.js" });
  mockFiles.push({ name: "mock-1-speaking.js", path: "./mock-tests/mock-test-1/speaking.js" });
}

function camelCase(str) {
  return str
    .replace(/\.js$/, "")
    .replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase());
}

let importLines = [];

const listeningImports = listeningFiles.map(f => {
  const varName = camelCase(f.name);
  importLines.push(`import ${varName} from "${f.path}";`);
  return varName;
});

const readingImports = readingFiles.map(f => {
  const varName = camelCase(f.name);
  importLines.push(`import ${varName} from "${f.path}";`);
  return varName;
});

const writingImports = writingFiles.map(f => {
  const varName = camelCase(f.name);
  importLines.push(`import ${varName} from "${f.path}";`);
  return varName;
});

const speakingImports = speakingFiles.map(f => {
  const varName = camelCase(f.name);
  importLines.push(`import ${varName} from "${f.path}";`);
  return varName;
});

const mockImports = mockFiles.map(f => {
  const varName = camelCase(f.name);
  importLines.push(`import ${varName} from "${f.path}";`);
  return varName;
});

const output = `${importLines.join("\n")}

export const listeningExams = [
  ${listeningImports.join(",\n  ")}
];

export const readingExams = [
  ${readingImports.join(",\n  ")}
];

export const writingExams = [
  ${writingImports.join(",\n  ")}
];

export const speakingExams = [
  ${speakingImports.join(",\n  ")}
];

export const mockExams = [
  ${mockImports.join(",\n  ")}
];

const allExams = [
  ...listeningExams,
  ...readingExams,
  ...writingExams,
  ...speakingExams,
  ...mockExams
];

export default allExams;
`;

fs.writeFileSync(path.join(baseDir, "index.js"), output);
console.log("Successfully rebuilt src/data/exams/index.js with isolated mock-tests!");
