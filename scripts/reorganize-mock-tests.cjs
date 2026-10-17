const fs = require("fs");
const path = require("path");

const baseDir = path.join(__dirname, "..", "src", "data", "exams");
const mockDir = path.join(baseDir, "mock-tests", "mock-test-1");

if (!fs.existsSync(mockDir)) {
  fs.mkdirSync(mockDir, { recursive: true });
}

const listeningContent = `export default {
  id: "mock-1-listening",
  title: "Mock Test 1 - Listening (Academic & Campus)",
  type: "listening",
  difficulty: "academic",
  duration: 30,
  questions: 40,
  sections: [
    {
      id: "m1-l-s1",
      section: 1,
      title: "Campus Housing Inquiry",
      audioUrl: "/audio/listening-test-1-section-1.mp3",
      questions: [
        { id: "q1", number: 1, type: "fill", question: "Maximum tenancy duration: ____ months", answer: "12" },
        { id: "q2", number: 2, type: "fill", question: "Deposit amount: $____", answer: "500" },
        { id: "q3", number: 3, type: "fill", question: "Preferred move-in month: ____", answer: "September" },
        { id: "q4", number: 4, type: "fill", question: "Contact phone number: 07700 ____", answer: "900123" },
        { id: "q5", number: 5, type: "fill", question: "Room preference: ____ view", answer: "garden" },
        { id: "q6", number: 6, type: "multiple-choice", question: "What utility is included in the rent?", options: ["Electricity", "Water & Heating", "Wi-Fi only", "None"], answer: "Water & Heating" },
        { id: "q7", number: 7, type: "multiple-choice", question: "Where is the laundry room located?", options: ["Basement", "Ground floor", "First floor", "Outside building"], answer: "Basement" },
        { id: "q8", number: 8, type: "fill", question: "Quiet hours start at: ____ PM", answer: "10" },
        { id: "q9", number: 9, type: "fill", question: "Parking permit annual cost: $____", answer: "150" },
        { id: "q10", number: 10, type: "multiple-choice", question: "How often are community areas cleaned?", options: ["Daily", "Twice a week", "Weekly", "Fortnightly"], answer: "Weekly" }
      ]
    },
    {
      id: "m1-l-s2",
      section: 2,
      title: "City Art Gallery Orientation",
      audioUrl: "/audio/listening-test-1-section-2.mp3",
      questions: [
        { id: "q11", number: 11, type: "fill", question: "The main exhibition gallery was reopened in ____", answer: "2018" },
        { id: "q12", number: 12, type: "fill", question: "Special collection tickets cost $____ for students", answer: "8" },
        { id: "q13", number: 13, type: "multiple-choice", question: "Which floor contains modern sculptures?", options: ["Ground Floor", "First Floor", "Second Floor", "Roof Garden"], answer: "Second Floor" },
        { id: "q14", number: 14, type: "fill", question: "Guided tours depart every ____ minutes", answer: "45" },
        { id: "q15", number: 15, type: "fill", question: "Photography is permitted without ____", answer: "flash" },
        { id: "q16", number: 16, type: "multiple-choice", question: "The café specializes in:", options: ["Organic local teas", "Artisanal pastries", "Vegan lunches", "Fair-trade coffees"], answer: "Artisanal pastries" },
        { id: "q17", number: 17, type: "fill", question: "Gift shop offers student discount of ____ percent", answer: "15" },
        { id: "q18", number: 18, type: "fill", question: "Annual membership fee: $____", answer: "60" },
        { id: "q19", number: 19, type: "multiple-choice", question: "The gallery closes late on which day?", options: ["Wednesday", "Thursday", "Friday", "Saturday"], answer: "Friday" },
        { id: "q20", number: 20, type: "fill", question: "Nearest metro station: ____ Street", answer: "Central" }
      ]
    },
    {
      id: "m1-l-s3",
      section: 3,
      title: "Academic Project on Renewable Energy Systems",
      audioUrl: "/audio/listening-test-1-section-3.mp3",
      questions: [
        { id: "q21", number: 21, type: "multiple-choice", question: "Why did the students choose solar energy for their research?", options: ["Low installation cost", "High availability of data", "Professor recommendation", "Personal interest"], answer: "High availability of data" },
        { id: "q22", number: 22, type: "fill", question: "The primary efficiency factor identified was panel ____", answer: "angle" },
        { id: "q23", number: 23, type: "fill", question: "Data collection period lasted for ____ weeks", answer: "6" },
        { id: "q24", number: 24, type: "fill", question: "Total sample size of buildings studied: ____", answer: "50" },
        { id: "q25", number: 25, type: "multiple-choice", question: "What main hurdle did the group face during fieldwork?", options: ["Equipment failure", "Unfavorable weather", "Access restrictions", "Budget limits"], answer: "Access restrictions" },
        { id: "q26", number: 26, type: "fill", question: "Software tool used for statistical modeling: ____", answer: "RStudio" },
        { id: "q27", number: 27, type: "multiple-choice", question: "The final presentation length is capped at ____ minutes", options: ["10", "15", "20", "25"], answer: "15" },
        { id: "q28", number: 28, type: "fill", question: "Submission deadline month: ____", answer: "November" },
        { id: "q29", number: 29, type: "fill", question: "Group member responsible for data visualization: ____", answer: "Sarah" },
        { id: "q30", number: 30, type: "multiple-choice", question: "Expected grade weighting for methodology section:", options: ["20%", "30%", "40%", "50%"], answer: "30%" }
      ]
    },
    {
      id: "m1-l-s4",
      section: 4,
      title: "Lecture: Marine Biodiversity Conservation",
      audioUrl: "/audio/listening-test-1-section-4.mp3",
      questions: [
        { id: "q31", number: 31, type: "fill", question: "Coral reefs support approximately ____ percent of ocean life", answer: "25" },
        { id: "q32", number: 32, type: "fill", question: "Main cause of coral bleaching is rising water ____", answer: "temperature" },
        { id: "q33", number: 33, type: "fill", question: "Ocean acidification reduces carbonate ions needed for shell ____", answer: "formation" },
        { id: "q34", number: 34, type: "fill", question: "Marine protected areas currently cover ____ percent of oceans", answer: "8" },
        { id: "q35", number: 35, type: "multiple-choice", question: "Which fishing method causes the highest sea floor damage?", options: ["Longline fishing", "Bottom trawling", "Gillnetting", "Spearfishing"], answer: "Bottom trawling" },
        { id: "q36", number: 36, type: "fill", question: "Mangrove forests sequester carbon up to ____ times faster than terrestrial forests", answer: "4" },
        { id: "q37", number: 37, type: "fill", question: "Key species monitoring relies heavily on satellite ____", answer: "tracking" },
        { id: "q38", number: 38, type: "multiple-choice", question: "What international treaty regulates marine plastic waste?", options: ["Kyoto Protocol", "Basel Convention", "MARPOL Annex V", "Paris Agreement"], answer: "MARPOL Annex V" },
        { id: "q39", number: 39, type: "fill", question: "Community-led conservation improves local fish biomass by ____ percent", answer: "30" },
        { id: "q40", number: 40, type: "fill", question: "Global target year for protecting 30% of oceans: ____", answer: "2030" }
      ]
    }
  ]
};
`;

const readingContent = `export default {
  id: "mock-1-reading",
  title: "Mock Test 1 - Reading (Academic Passages)",
  type: "reading",
  difficulty: "academic",
  duration: 60,
  questions: 40,
  passages: [
    {
      id: "m1-r-p1",
      passageNumber: 1,
      title: "The Architecture of Ancient Roman Aqueducts",
      content: "Ancient Roman aqueducts stand as monumental achievements of hydraulic engineering. Constructed over five centuries, these vast conduit networks supplied public baths, latrines, fountains, and private households with fresh running water. Gravity alone powered these channels, requiring precise gradient calculations—often as subtle as 1 meter drop per 1,000 meters of length.\\n\\nEngineers employed durable concrete known as opus caementicium, combined with arches that spanned wide valleys without sacrificing structural integrity. Maintenance was continuous; water commissioners (curatores aquarum) commanded teams of enslaved laborers and artisans to clear mineral encrustations and repair masonry cracks.",
      questions: [
        { id: "q1", number: 1, type: "tfng", question: "Roman aqueducts relied entirely on gravity to move water.", answer: "TRUE" },
        { id: "q2", number: 2, type: "tfng", question: "Aqueduct channels required a steep gradient of 10 meters per 100 meters.", answer: "FALSE" },
        { id: "q3", number: 3, type: "tfng", question: "Private households were the largest consumers of aqueduct water.", answer: "NOT GIVEN" },
        { id: "q4", number: 4, type: "fill", question: "The Roman concrete material was called opus ____", answer: "caementicium" },
        { id: "q5", number: 5, type: "fill", question: "Officials in charge of water infrastructure were known as curatores ____", answer: "aquarum" },
        { id: "q6", number: 6, type: "tfng", question: "Mineral encrustations were left untouched inside the channels.", answer: "FALSE" },
        { id: "q7", number: 7, type: "multiple-choice", question: "Which structural feature allowed aqueducts to cross deep valleys?", options: ["Subterranean tunnels", "Arched arcades", "High-pressure siphons", "Wooden catwalks"], answer: "Arched arcades" },
        { id: "q8", number: 8, type: "fill", question: "Aqueducts supplied water to public baths, fountains, and ____", answer: "latrines" },
        { id: "q9", number: 9, type: "tfng", question: "Aqueducts were built over a span of five centuries.", answer: "TRUE" },
        { id: "q10", number: 10, type: "fill", question: "The minimal gradient drop was often 1 meter per ____ meters.", answer: "1000" },
        { id: "q11", number: 11, type: "tfng", question: "Curatores aquarum were unpaid volunteers.", answer: "NOT GIVEN" },
        { id: "q12", number: 12, type: "fill", question: "Teams of laborers repaired masonry ____", answer: "cracks" },
        { id: "q13", number: 13, type: "multiple-choice", question: "What primary force moved water through Roman aqueducts?", options: ["Steam pumps", "Wind power", "Gravity", "Waterwheels"], answer: "Gravity" }
      ]
    },
    {
      id: "m1-r-p2",
      passageNumber: 2,
      title: "Neuroplasticity and Language Acquisition in Adults",
      content: "For decades, neuroscientists believed the human brain's structural adaptability diminished sharp after adolescence—a theory encapsulated in the Critical Period Hypothesis. Recent functional magnetic resonance imaging (fMRI) investigations have overturned this dogma, showing that adult brains maintain high neuroplasticity during intensive second-language learning.\\n\\nWhen adults immerse themselves in novel linguistic structures, structural changes occur in gray matter density within the left inferior parietal cortex. Furthermore, white matter tracts connecting Broca's and Wernicke's areas demonstrate enhanced myelination. These findings prove that age is not an absolute barrier to acquiring high native-like fluency.",
      questions: [
        { id: "q14", number: 14, type: "tfng", question: "The Critical Period Hypothesis suggested brain plasticity declines rapidly after adolescence.", answer: "TRUE" },
        { id: "q15", number: 15, type: "tfng", question: "fMRI scans revealed no brain changes in adult language learners.", answer: "FALSE" },
        { id: "q16", number: 16, type: "fill", question: "Gray matter density increases in the left inferior parietal ____", answer: "cortex" },
        { id: "q17", number: 17, type: "fill", question: "White matter tracts connect Wernicke's area with ____ area", answer: "Broca's" },
        { id: "q18", number: 18, type: "tfng", question: "Adults cannot achieve high fluency in a second language.", answer: "FALSE" },
        { id: "q19", number: 19, type: "multiple-choice", question: "Which brain imaging technology was used in the recent studies?", options: ["EEG", "PET scan", "fMRI", "X-Ray CT"], answer: "fMRI" },
        { id: "q20", number: 20, type: "fill", question: "Enhanced myelination occurs in white matter ____", answer: "tracts" },
        { id: "q21", number: 21, type: "tfng", question: "Linguistic immersion accelerates structural brain modifications.", answer: "TRUE" },
        { id: "q22", number: 22, type: "multiple-choice", question: "What was the traditional belief regarding adult neuroplasticity?", options: ["It increases with age", "It stops completely at age 5", "It diminishes sharply after adolescence", "It equals childhood plasticity"], answer: "It diminishes sharply after adolescence" },
        { id: "q23", number: 23, type: "fill", question: "The structural changes occur during intensive second-language ____", answer: "learning" },
        { id: "q24", number: 24, type: "tfng", question: "Broca's area is solely responsible for visual memory.", answer: "NOT GIVEN" },
        { id: "q25", number: 25, type: "fill", question: "Age is not an absolute ____ to language acquisition.", answer: "barrier" },
        { id: "q26", number: 26, type: "multiple-choice", question: "Which cortex region experiences increased gray matter density?", options: ["Right frontal cortex", "Left inferior parietal cortex", "Occipital cortex", "Cerebellum"], answer: "Left inferior parietal cortex" }
      ]
    },
    {
      id: "m1-r-p3",
      passageNumber: 3,
      title: "The Economics of Agricultural Automation",
      content: "Robotic harvesting equipment, autonomous tractors, and AI-driven drone surveillance are redefining modern agricultural economics. As labor shortages strain food supply chains worldwide, farms are accelerating investments in precision agriculture technology to maximize crop yields while trimming overhead costs.\\n\\nWhile initial capital expenditures remain prohibitive for smallholder farmers, cooperative leasing models and Agricultural Software-as-a-Service (AgSaaS) platforms are democratizing access. Economists project that widespread automation could reduce food production costs by up to 22% over the next decade, though policymakers must address potential workforce displacement in rural regions.",
      questions: [
        { id: "q27", number: 27, type: "tfng", question: "Labor shortages are accelerating farm automation investments.", answer: "TRUE" },
        { id: "q28", number: 28, type: "fill", question: "Initial capital expenditures are high for ____ farmers", answer: "smallholder" },
        { id: "q29", number: 29, type: "multiple-choice", question: "What platform model allows smaller farms to access advanced tech?", options: ["Direct purchases", "AgSaaS and cooperative leasing", "Government loans", "Crowdfunding"], answer: "AgSaaS and cooperative leasing" },
        { id: "q30", number: 30, type: "fill", question: "Automation could reduce food production costs by up to ____ percent", answer: "22" },
        { id: "q31", number: 31, type: "tfng", question: "Agricultural automation will eliminate all farm jobs by 2030.", answer: "FALSE" },
        { id: "q32", number: 32, type: "fill", question: "Drones are primarily used for AI-driven ____ surveillance", answer: "drone" },
        { id: "q33", number: 33, type: "tfng", question: "Precision agriculture helps maximize crop yields.", answer: "TRUE" },
        { id: "q34", number: 34, type: "multiple-choice", question: "What issue must policymakers address regarding agricultural automation?", options: ["High fuel costs", "Workforce displacement in rural areas", "Lack of broadband internet", "Water scarcity"], answer: "Workforce displacement in rural areas" },
        { id: "q35", number: 35, type: "fill", question: "Projections estimate cost reductions over the next ____", answer: "decade" },
        { id: "q36", number: 36, type: "tfng", question: "Autonomous tractors are cheaper to purchase than traditional tractors.", answer: "NOT GIVEN" },
        { id: "q37", number: 37, type: "fill", question: "AgSaaS stands for Agricultural Software-as-a-____", answer: "Service" },
        { id: "q38", number: 38, type: "multiple-choice", question: "What is the primary goal of precision agriculture?", options: ["Maximize yield while trimming costs", "Eliminate organic farming", "Increase land prices", "Export all produce"], answer: "Maximize yield while trimming costs" },
        { id: "q39", number: 39, type: "tfng", question: "Food supply chains have faced global strains due to labor shortages.", answer: "TRUE" },
        { id: "q40", number: 40, type: "fill", question: "Leasing models help democratize access to agricultural ____", answer: "technology" }
      ]
    }
  ]
};
`;

const writingContent = `export default {
  id: "mock-1-writing",
  title: "Mock Test 1 - Writing (Migration & Technology)",
  type: "writing",
  difficulty: "academic",
  duration: 60,
  questions: 2,
  tasks: [
    {
      id: "m1-w-t1",
      type: "task1",
      minWords: 150,
      prompt: "The pie charts below show the main reasons for migration to and from the UK in 2021.\\n\\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\\n\\nWrite at least 150 words."
    },
    {
      id: "m1-w-t2",
      type: "task2",
      minWords: 250,
      prompt: "Some people believe that technological progress is the main reason for improved quality of life. Others argue that social factors such as education and healthcare are more important.\\n\\nDiscuss both views and give your own opinion.\\n\\nWrite at least 250 words."
    }
  ]
};
`;

const speakingContent = `export default {
  id: "mock-1-speaking",
  title: "Mock Test 1 - Speaking (Travel & Community)",
  type: "speaking",
  difficulty: "academic",
  duration: 14,
  questions: 3,
  parts: [
    {
      id: "m1-s-p1",
      part: 1,
      prompt: "Let's talk about travel and holidays.\\n\\n1. Do you prefer traveling alone or with a group?\\n2. What is the most beautiful place you have ever visited?\\n3. Do you prefer beach holidays or city breaks?\\n4. How has tourism changed in your country recently?"
    },
    {
      id: "m1-s-p2",
      part: 2,
      prompt: "Describe a memorable journey you have taken.\\n\\nYou should say:\\n- where you went\\n- how you travelled\\n- who you went with\\n- and explain why this journey was memorable for you.\\n\\nYou have 1 minute to prepare and should speak for 1-2 minutes."
    },
    {
      id: "m1-s-p3",
      part: 3,
      prompt: "Let's discuss travel and tourism in more depth.\\n\\n1. What are the advantages and disadvantages of international tourism?\\n2. How can governments promote sustainable tourism?\\n3. Do you think virtual reality will replace real travel in the future?\\n4. How does travel influence a person's worldview?"
    }
  ]
};
`;

fs.writeFileSync(path.join(mockDir, "listening.js"), listeningContent);
fs.writeFileSync(path.join(mockDir, "reading.js"), readingContent);
fs.writeFileSync(path.join(mockDir, "writing.js"), writingContent);
fs.writeFileSync(path.join(mockDir, "speaking.js"), speakingContent);

// Clean up test-20 files from regular folders
const oldFiles = [
  path.join(baseDir, "listening", "listening-test-20.js"),
  path.join(baseDir, "reading", "reading-test-20.js"),
  path.join(baseDir, "writing", "writing-test-20.js"),
  path.join(baseDir, "speaking", "speaking-test-20.js"),
];

oldFiles.forEach(f => {
  if (fs.existsSync(f)) {
    fs.unlinkSync(f);
  }
});

// Update mockTests.js
const mockTestsJs = `export const MOCK_TESTS = [
  {
    id: "mock-test-1",
    title: "Official IELTS Mock Test 1",
    description: "Complete full-length Academic Exam Simulation (New Original Content)",
    listeningId: "mock-1-listening",
    readingId: "mock-1-reading",
    writingId: "mock-1-writing",
    speakingId: "mock-1-speaking",
  }
];
`;
fs.writeFileSync(path.join(__dirname, "..", "src", "data", "mockTests.js"), mockTestsJs);

console.log("Mock tests successfully placed in src/data/exams/mock-tests/mock-test-1/");
