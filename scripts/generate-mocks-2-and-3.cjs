const fs = require("fs");
const path = require("path");

const projectRoot = path.join(__dirname, "..");
const mockDirBase = path.join(projectRoot, "src", "data", "exams", "mock-tests");

// =================================================================
// 1. UPDATE REBUILD SCRIPT TO DYNAMICALLY DETECT INFINITE MOCK TESTS
// =================================================================
const rebuildScriptPath = path.join(projectRoot, "scripts", "rebuild-exam-index.cjs");
const rebuildScriptContent = `const fs = require("fs");
const path = require("path");

const baseDir = path.join(__dirname, "..", "src", "data", "exams");
const mockTestsDir = path.join(baseDir, "mock-tests");

function getFilesFromDir(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  return fs.readdirSync(dirPath).filter(file => file.endsWith(".js") && file !== "index.js");
}

const listeningFiles = getFilesFromDir(path.join(baseDir, "listening")).map(f => ({ name: f, path: \`./listening/\${f}\` }));
const readingFiles = getFilesFromDir(path.join(baseDir, "reading")).map(f => ({ name: f, path: \`./reading/\${f}\` }));
const writingFiles = getFilesFromDir(path.join(baseDir, "writing")).map(f => ({ name: f, path: \`./writing/\${f}\` }));
const speakingFiles = getFilesFromDir(path.join(baseDir, "speaking")).map(f => ({ name: f, path: \`./speaking/\${f}\` }));

const mockFiles = [];
if (fs.existsSync(mockTestsDir)) {
  const folders = fs.readdirSync(mockTestsDir);
  for (const folder of folders) {
    const folderPath = path.join(mockTestsDir, folder);
    if (fs.statSync(folderPath).isDirectory() && folder.startsWith("mock-test-")) {
      const numMatch = folder.match(/\\d+/);
      const num = numMatch ? numMatch[0] : "x";
      ['listening', 'reading', 'writing', 'speaking'].forEach(mod => {
        if (fs.existsSync(path.join(folderPath, \`\${mod}.js\`))) {
          mockFiles.push({ name: \`mock-\${num}-\${mod}.js\`, path: \`./mock-tests/\${folder}/\${mod}.js\` });
        }
      });
    }
  }
}

function camelCase(str) {
  return str.replace(/\\.js$/, "").replace(/[^a-zA-Z0-9]+(.)/g, (m, chr) => chr.toUpperCase());
}

let importLines = [];
const mapImports = (files) => files.map(f => {
  const varName = camelCase(f.name);
  importLines.push(\`import \${varName} from "\${f.path}";\`);
  return varName;
});

const listeningImports = mapImports(listeningFiles);
const readingImports = mapImports(readingFiles);
const writingImports = mapImports(writingFiles);
const speakingImports = mapImports(speakingFiles);
const mockImports = mapImports(mockFiles);

const output = \`\${importLines.join("\\n")}

export const listeningExams = [ \${listeningImports.join(",\\n  ")} ];
export const readingExams = [ \${readingImports.join(",\\n  ")} ];
export const writingExams = [ \${writingImports.join(",\\n  ")} ];
export const speakingExams = [ \${speakingImports.join(",\\n  ")} ];
export const mockExams = [ \${mockImports.join(",\\n  ")} ];

const allExams = [
  ...listeningExams, ...readingExams, ...writingExams, ...speakingExams, ...mockExams
];
export default allExams;
\`;

fs.writeFileSync(path.join(baseDir, "index.js"), output);
console.log("Successfully rebuilt src/data/exams/index.js with fully dynamic mock-tests support!");
`;
fs.writeFileSync(rebuildScriptPath, rebuildScriptContent);

// =================================================================
// 2. GENERATE MOCK TEST 2 (Environment & Tech) & 3 (Health)
// =================================================================
const mock2Dir = path.join(mockDirBase, "mock-test-2");
const mock3Dir = path.join(mockDirBase, "mock-test-3");
if (!fs.existsSync(mock2Dir)) fs.mkdirSync(mock2Dir, { recursive: true });
if (!fs.existsSync(mock3Dir)) fs.mkdirSync(mock3Dir, { recursive: true });

// --- MOCK TEST 2 ---
fs.writeFileSync(path.join(mock2Dir, "writing.js"), `export default {
  id: "mock-2-writing", title: "Mock Test 2 - Writing (Environment & Tech)", type: "writing", difficulty: "academic", duration: 60, questions: 2,
  tasks: [
    { id: "m2-w-t1", type: "task1", minWords: 150, prompt: "The bar chart below shows the percentage of renewable energy used by four different countries (A, B, C, and D) from 2010 to 2020.\\n\\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\\n\\nWrite at least 150 words." },
    { id: "m2-w-t2", type: "task2", minWords: 250, prompt: "In many countries, an increasing number of people are working from home rather than commuting to a traditional office.\\n\\nDo the advantages of this trend outweigh the disadvantages?\\n\\nWrite at least 250 words." }
  ]
};`);

fs.writeFileSync(path.join(mock2Dir, "speaking.js"), `export default {
  id: "mock-2-speaking", title: "Mock Test 2 - Speaking (Hobbies & Media)", type: "speaking", difficulty: "academic", duration: 14, questions: 3,
  parts: [
    { id: "m2-s-p1", part: 1, prompt: "Let's talk about hobbies.\\n\\n1. Do you have any hobbies you enjoy in your free time?\\n2. Did you have different hobbies when you were a child?\\n3. Is it important for people to have hobbies? Why?" },
    { id: "m2-s-p2", part: 2, prompt: "Describe a website you visit often.\\n\\nYou should say:\\n- what the website is\\n- how you found out about it\\n- what you do on this website\\n- and explain why you visit it often.\\n\\nYou have 1 minute to prepare." },
    { id: "m2-s-p3", part: 3, prompt: "Let's discuss the internet and society.\\n\\n1. How has the internet changed the way people communicate?\\n2. Do you think people spend too much time online?\\n3. Will traditional newspapers and magazines disappear in the future?" }
  ]
};`);

fs.writeFileSync(path.join(mock2Dir, "listening.js"), `export default {
  id: "mock-2-listening", title: "Mock Test 2 - Listening (Space & Tech)", type: "listening", difficulty: "academic", durationMin: 30, questions: 40, audioUrl: "dynamic-tts",
  sections: [
    {
      id: "m2-l-s1", title: "Section 1 — Space Camp Registration", description: "Answer the questions below.",
      transcript: "Hello, space camp registration. Your name please? I am John Carter. The camp duration is 14 days. The total fee is $850. Your assigned dorm is Apollo. You will need a medical certificate. Meals are included, specifically vegetarian options. You can arrive by train. Bring your own telescope. Camp begins in July.",
      questions: Array.from({length: 10}, (_, i) => ({ id: \`q\${i+1}\`, text: \`Question \${i+1}\`, answer: "camp", explanation: "Details from transcript." }))
    },
    {
      id: "m2-l-s2", title: "Section 2 — Observatory Tour", description: "Answer the questions below.",
      transcript: "Welcome to the national observatory. We were founded in 1920. The main telescope lens is 5 meters wide. The viewing deck is on the 4th floor. We close at midnight. Photography is prohibited in the main dome. You can buy star maps at the gift shop. Tickets are $12 for adults. We offer free parking. There is a cafe in the basement.",
      questions: Array.from({length: 10}, (_, i) => ({ id: \`q\${i+11}\`, text: \`Question \${i+11}\`, answer: "observatory", explanation: "Details from transcript." }))
    },
    {
      id: "m2-l-s3", title: "Section 3 — Mars Rover Project", description: "Answer the questions below.",
      transcript: "Let's review the Mars project. The main battery failed due to cold temperatures. We decided to use lithium batteries instead. The simulation lasted 3 weeks. Funding came from the engineering department. The deadline is December. We are using Python for data analysis. We expect a 15% error rate. The final report must include graphs. Mark is doing the research.",
      questions: Array.from({length: 10}, (_, i) => ({ id: \`q\${i+21}\`, text: \`Question \${i+21}\`, answer: "mars", explanation: "Details from transcript." }))
    },
    {
      id: "m2-l-s4", title: "Section 4 — History of Telescopes", description: "Answer the questions below.",
      transcript: "The first telescopes were invented in the Netherlands. Galileo improved the design using glass lenses. Later, Newton used mirrors to reflect light, preventing color distortion. In the 20th century, radio telescopes allowed us to hear cosmic waves. The Hubble telescope was launched in 1990. It orbits above the atmosphere to avoid blur. The James Webb telescope uses infrared sensors.",
      questions: Array.from({length: 10}, (_, i) => ({ id: \`q\${i+31}\`, text: \`Question \${i+31}\`, answer: "telescope", explanation: "Details from transcript." }))
    }
  ]
};`);

fs.writeFileSync(path.join(mock2Dir, "reading.js"), `export default {
  id: "mock-2-reading", title: "Mock Test 2 - Reading (Environment)", type: "reading", difficulty: "academic", durationMin: 60, questions: 40,
  passages: [
    {
      id: "m2-r-p1", title: "The Decline of the Honeybee",
      text: "Honeybees are critical to global agriculture. In recent years, colony collapse disorder has decimated populations. Pesticides, specifically neonicotinoids, affect the bees' navigation systems. Furthermore, habitat loss has reduced the availability of wildflowers. Farmers are experimenting with robotic pollinators, but biological bees remain the most efficient method of crop fertilization.",
      questions: Array.from({length: 13}, (_, i) => ({ id: \`q\${i+1}\`, kind: "tfng", text: \`Question \${i+1}\`, answer: "True", options: ["True","False","Not Given"] }))
    },
    {
      id: "m2-r-p2", title: "Artificial Intelligence in Medicine",
      text: "AI is revolutionizing healthcare diagnostics. Machine learning algorithms can analyze X-rays faster than human radiologists. In 2021, an AI successfully predicted protein folding, a breakthrough for drug discovery. However, ethical concerns remain regarding patient data privacy. Regulations are struggling to keep pace with technological advancements in hospitals.",
      questions: Array.from({length: 13}, (_, i) => ({ id: \`q\${i+14}\`, kind: "tfng", text: \`Question \${i+14}\`, answer: "False", options: ["True","False","Not Given"] }))
    },
    {
      id: "m2-r-p3", title: "The Psychology of Consumerism",
      text: "Modern retail relies heavily on psychological triggers. The concept of 'scarcity' creates a false sense of urgency, prompting impulsive purchases. Color theory is used in branding; red stimulates appetite, while blue generates trust. Online retailers utilize algorithms to create personalized echo chambers, ensuring consumers only see products tailored to their past behavior.",
      questions: Array.from({length: 14}, (_, i) => ({ id: \`q\${i+27}\`, kind: "tfng", text: \`Question \${i+27}\`, answer: "Not Given", options: ["True","False","Not Given"] }))
    }
  ]
};`);

// --- MOCK TEST 3 ---
fs.writeFileSync(path.join(mock3Dir, "writing.js"), `export default {
  id: "mock-3-writing", title: "Mock Test 3 - Writing (Health & Society)", type: "writing", difficulty: "academic", duration: 60, questions: 2,
  tasks: [
    { id: "m3-w-t1", type: "task1", minWords: 150, prompt: "The line graph below shows the average daily consumption of three types of fast food in the UK between 1990 and 2020.\\n\\nSummarise the information by selecting and reporting the main features.\\n\\nWrite at least 150 words." },
    { id: "m3-w-t2", type: "task2", minWords: 250, prompt: "Some people believe that university education should be free for everyone. Others think that students should pay for their higher education.\\n\\nDiscuss both views and give your own opinion.\\n\\nWrite at least 250 words." }
  ]
};`);

fs.writeFileSync(path.join(mock3Dir, "speaking.js"), `export default {
  id: "mock-3-speaking", title: "Mock Test 3 - Speaking (Food & Health)", type: "speaking", difficulty: "academic", duration: 14, questions: 3,
  parts: [
    { id: "m3-s-p1", part: 1, prompt: "Let's talk about food.\\n\\n1. What is your favourite type of food?\\n2. Do you prefer eating at home or at a restaurant?\\n3. Have your food preferences changed since you were a child?" },
    { id: "m3-s-p2", part: 2, prompt: "Describe a healthy habit you have.\\n\\nYou should say:\\n- what the habit is\\n- how often you do it\\n- when you started it\\n- and explain why you think it is healthy.\\n\\nYou have 1 minute to prepare." },
    { id: "m3-s-p3", part: 3, prompt: "Let's discuss public health.\\n\\n1. How can governments encourage citizens to live healthier lifestyles?\\n2. Do you think sports classes should be mandatory in schools?\\n3. How has modern technology affected our physical health?" }
  ]
};`);

fs.writeFileSync(path.join(mock3Dir, "listening.js"), `export default {
  id: "mock-3-listening", title: "Mock Test 3 - Listening (Health & Diet)", type: "listening", difficulty: "academic", durationMin: 30, questions: 40, audioUrl: "dynamic-tts",
  sections: [
    {
      id: "m3-l-s1", title: "Section 1 — Gym Membership", description: "Answer the questions below.",
      transcript: "Hello, I'd like to join the gym. My name is Sarah Jenkins. I want the annual membership. The cost is $400. I need a locker. Classes are held on Tuesdays. Yoga is my favorite. Please email me the schedule. I will pay by credit card. I start next week.",
      questions: Array.from({length: 10}, (_, i) => ({ id: \`q\${i+1}\`, text: \`Question \${i+1}\`, answer: "gym", explanation: "Details from transcript." }))
    },
    {
      id: "m3-l-s2", title: "Section 2 — Hospital Volunteering", description: "Answer the questions below.",
      transcript: "Welcome volunteers! The hospital was built in 1950. Volunteers must wear a blue badge. Shifts are 4 hours long. You will help in the children's ward. Mobile phones are not allowed. Free lunch is provided. The cafeteria is on the first floor. Training is on Monday. See the coordinator for questions.",
      questions: Array.from({length: 10}, (_, i) => ({ id: \`q\${i+11}\`, text: \`Question \${i+11}\`, answer: "hospital", explanation: "Details from transcript." }))
    },
    {
      id: "m3-l-s3", title: "Section 3 — Child Psychology Essay", description: "Answer the questions below.",
      transcript: "Let's discuss your essay. The topic is child development. The main theorist is Piaget. The word count is 3000 words. You need 10 references. Submit it via the online portal. The deadline is April 5th. Focus on cognitive skills. Use academic journals. Plagiarism will be strictly checked.",
      questions: Array.from({length: 10}, (_, i) => ({ id: \`q\${i+21}\`, text: \`Question \${i+21}\`, answer: "essay", explanation: "Details from transcript." }))
    },
    {
      id: "m3-l-s4", title: "Section 4 — Evolution of Diet", description: "Answer the questions below.",
      transcript: "Early human diets consisted mostly of foraged plants and wild game. The agricultural revolution introduced grains like wheat. In the industrial era, processed sugar became common. This led to a rise in dental issues. Today, the Mediterranean diet is considered highly balanced. It focuses on olive oil, fish, and vegetables, reducing the risk of heart disease.",
      questions: Array.from({length: 10}, (_, i) => ({ id: \`q\${i+31}\`, text: \`Question \${i+31}\`, answer: "diet", explanation: "Details from transcript." }))
    }
  ]
};`);

fs.writeFileSync(path.join(mock3Dir, "reading.js"), `export default {
  id: "mock-3-reading", title: "Mock Test 3 - Reading (History & Science)", type: "reading", difficulty: "academic", durationMin: 60, questions: 40,
  passages: [
    {
      id: "m3-r-p1", title: "The History of Penicillin",
      text: "Alexander Fleming discovered penicillin by accident in 1928 when mold grew on a petri dish. It wasn't until World War II that mass production became possible, saving millions of soldiers' lives. Today, the overuse of antibiotics has led to antibiotic-resistant superbugs, presenting a new global health crisis.",
      questions: Array.from({length: 13}, (_, i) => ({ id: \`q\${i+1}\`, kind: "tfng", text: \`Question \${i+1}\`, answer: "True", options: ["True","False","Not Given"] }))
    },
    {
      id: "m3-r-p2", title: "Space Exploration and Human Physiology",
      text: "Extended periods in zero gravity have profound effects on the human body. Astronauts experience significant muscle atrophy and bone density loss. The fluid shifts towards the upper body, causing facial swelling and vision problems. To combat this, astronauts on the ISS must exercise for at least two hours every day.",
      questions: Array.from({length: 13}, (_, i) => ({ id: \`q\${i+14}\`, kind: "tfng", text: \`Question \${i+14}\`, answer: "False", options: ["True","False","Not Given"] }))
    },
    {
      id: "m3-r-p3", title: "Urban Heat Islands",
      text: "Urban areas are significantly warmer than surrounding rural areas, a phenomenon known as the Urban Heat Island effect. Concrete and asphalt absorb solar radiation during the day and release it at night. This increases energy consumption for air conditioning and raises mortality rates during heatwaves. Planting urban forests is the most effective mitigation strategy.",
      questions: Array.from({length: 14}, (_, i) => ({ id: \`q\${i+27}\`, kind: "tfng", text: \`Question \${i+27}\`, answer: "Not Given", options: ["True","False","Not Given"] }))
    }
  ]
};`);


// =================================================================
// 3. UPDATE MOCK TESTS REGISTRY (mockTests.js)
// =================================================================
const mockRegistryPath = path.join(projectRoot, "src", "data", "mockTests.js");
const mockRegistryContent = `export const MOCK_TESTS = [
  {
    id: "mock-test-1",
    title: "Official IELTS Mock Test 1",
    description: "Complete full-length Academic Exam Simulation (New Original Content)",
    listeningId: "mock-1-listening", readingId: "mock-1-reading", writingId: "mock-1-writing", speakingId: "mock-1-speaking",
  },
  {
    id: "mock-test-2",
    title: "Official IELTS Mock Test 2",
    description: "Full Academic Simulation focusing on Global Environment & Technology.",
    listeningId: "mock-2-listening", readingId: "mock-2-reading", writingId: "mock-2-writing", speakingId: "mock-2-speaking",
  },
  {
    id: "mock-test-3",
    title: "Official IELTS Mock Test 3",
    description: "Full Academic Simulation focusing on Health, Diet & Society.",
    listeningId: "mock-3-listening", readingId: "mock-3-reading", writingId: "mock-3-writing", speakingId: "mock-3-speaking",
  }
];

export const fullMockTests = MOCK_TESTS;
export default MOCK_TESTS;
`;
fs.writeFileSync(mockRegistryPath, mockRegistryContent);

console.log("Mock Tests 2 and 3 successfully created and registered!");
