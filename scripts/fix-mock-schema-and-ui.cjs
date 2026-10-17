const fs = require("fs");
const path = require("path");

const projectRoot = path.join(__dirname, "..");

// ==========================================
// 1. FIX THE MOCK TEST LIST UI (Clickable Card)
// ==========================================
const mockListPagePath = path.join(projectRoot, "src", "app", "mock-test", "page.js");
const mockListPageContent = `import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import Breadcrumbs from "@/components/Breadcrumbs";
import { MOCK_TESTS } from "@/data/mockTests";

export const metadata = {
  title: "IELTS Mock Tests — Full Academic Simulations",
  description: "Complete full-length IELTS Academic mock tests with instant AI scoring for all four modules.",
};

export default function MockTestListPage() {
  return (
    <div className="min-h-screen bg-[#FCF9F2]">
      <main id="main" className="page-wrap flex gap-6 py-10">
        <Sidebar active="/mock-test" />

        <div className="min-w-0 flex-1">
          <Breadcrumbs trail={[{ label: "Mock Tests" }]} />
          <h1 className="type-h1 mt-2">Official IELTS Mock Tests</h1>
          <p className="type-lead mt-1 mb-8">
            Complete full-length Academic Exam Simulations with Groq AI scoring.
          </p>

          <div className="grid gap-4">
            {MOCK_TESTS.map((mock) => (
              <Link
                key={mock.id}
                href={\`/mock-test/\${mock.id}\`}
                className="block bg-white border border-amber-200/80 rounded-2xl p-6 hover:border-amber-400 hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full">
                    Full Simulation
                  </span>
                  <span className="text-sm font-medium text-slate-500">4 Modules</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">{mock.title}</h3>
                <p className="text-sm text-slate-600 mt-1">{mock.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
`;
fs.writeFileSync(mockListPagePath, mockListPageContent);
console.log("Fixed: Mock Test List UI is now a fully clickable card.");


// ==========================================
// 2. FIX MOCK LISTENING SCHEMA
// ==========================================
const listeningPath = path.join(projectRoot, "src", "data", "exams", "mock-tests", "mock-test-1", "listening.js");
const listeningContent = `export default {
  id: "mock-1-listening",
  title: "Mock Test 1 - Listening (Academic & Campus)",
  type: "listening",
  difficulty: "academic",
  durationMin: 30,
  questions: 40,
  audioUrl: "dynamic-tts",
  sections: [
    {
      id: "m1-l-s1",
      title: "Section 1 — Campus Housing Inquiry",
      description: "Answer the questions below.",
      transcript: "Hello, campus housing. How can I help? Hi, I'm looking to rent. The maximum tenancy duration is 12 months. That works. What about the deposit? The deposit amount is $500. Great, my preferred move-in month is September. Please note my contact phone number: 07700 900123. For the room preference, I'd love a garden view. By the way, what utility is included in the rent? Water & Heating are included. You'll find the laundry room located in the Basement. Please remember quiet hours start at 10 PM. If you have a car, the parking permit annual cost is $150. Finally, community areas are cleaned Weekly.",
      questions: [
        { id: "q1", text: "Maximum tenancy duration: ____ months", answer: "12", explanation: "12 months maximum." },
        { id: "q2", text: "Deposit amount: $____", answer: "500", explanation: "Deposit is $500." },
        { id: "q3", text: "Preferred move-in month: ____", answer: "September", explanation: "September move-in." },
        { id: "q4", text: "Contact phone number: 07700 ____", answer: "900123", explanation: "Number is 900123." },
        { id: "q5", text: "Room preference: ____ view", answer: "garden", explanation: "Prefers garden view." },
        { id: "q6", text: "What utility is included in the rent?", options: ["Electricity", "Water & Heating", "Wi-Fi only", "None"], answer: "Water & Heating" },
        { id: "q7", text: "Where is the laundry room located?", options: ["Basement", "Ground floor", "First floor", "Outside building"], answer: "Basement" },
        { id: "q8", text: "Quiet hours start at: ____ PM", answer: "10", explanation: "10 PM." },
        { id: "q9", text: "Parking permit annual cost: $____", answer: "150", explanation: "150 dollars." },
        { id: "q10", text: "How often are community areas cleaned?", options: ["Daily", "Twice a week", "Weekly", "Fortnightly"], answer: "Weekly" }
      ]
    },
    {
      id: "m1-l-s2",
      title: "Section 2 — City Art Gallery Orientation",
      description: "Answer the questions below.",
      transcript: "Welcome to the gallery! The main exhibition gallery was reopened in 2018. Special collection tickets cost $8 for students. If you're looking for our famous pieces, the Second Floor contains modern sculptures. Guided tours depart every 45 minutes. Photography is permitted without flash. Hungry? The café specializes in Artisanal pastries. Don't forget the gift shop offers a student discount of 15 percent. An annual membership fee is $60. We stay open late on Friday. The nearest metro station is Central Street.",
      questions: [
        { id: "q11", text: "The main exhibition gallery was reopened in ____", answer: "2018", explanation: "Reopened in 2018." },
        { id: "q12", text: "Special collection tickets cost $____ for students", answer: "8", explanation: "Costs 8." },
        { id: "q13", text: "Which floor contains modern sculptures?", options: ["Ground Floor", "First Floor", "Second Floor", "Roof Garden"], answer: "Second Floor" },
        { id: "q14", text: "Guided tours depart every ____ minutes", answer: "45", explanation: "Every 45 minutes." },
        { id: "q15", text: "Photography is permitted without ____", answer: "flash", explanation: "No flash allowed." },
        { id: "q16", text: "The café specializes in:", options: ["Organic local teas", "Artisanal pastries", "Vegan lunches", "Fair-trade coffees"], answer: "Artisanal pastries" },
        { id: "q17", text: "Gift shop offers student discount of ____ percent", answer: "15", explanation: "15 percent." },
        { id: "q18", text: "Annual membership fee: $____", answer: "60", explanation: "60 dollars." },
        { id: "q19", text: "The gallery closes late on which day?", options: ["Wednesday", "Thursday", "Friday", "Saturday"], answer: "Friday" },
        { id: "q20", text: "Nearest metro station: ____ Street", answer: "Central", explanation: "Central Street." }
      ]
    },
    {
      id: "m1-l-s3",
      title: "Section 3 — Academic Project on Renewable Energy Systems",
      description: "Answer the questions below.",
      transcript: "Let's discuss our project. Why did we choose solar? Mainly because of the High availability of data. The primary efficiency factor identified was panel angle. The data collection period lasted for 6 weeks, covering a total sample size of 50 buildings. The main hurdle we faced was Access restrictions. We used RStudio as our software tool for statistical modeling. Remember, the final presentation length is capped at 15 minutes, with a submission deadline in November. Sarah is the group member responsible for data visualization. Finally, the expected grade weighting for the methodology section is 30%.",
      questions: [
        { id: "q21", text: "Why did the students choose solar energy for their research?", options: ["Low installation cost", "High availability of data", "Professor recommendation", "Personal interest"], answer: "High availability of data" },
        { id: "q22", text: "The primary efficiency factor identified was panel ____", answer: "angle", explanation: "Angle." },
        { id: "q23", text: "Data collection period lasted for ____ weeks", answer: "6", explanation: "6 weeks." },
        { id: "q24", text: "Total sample size of buildings studied: ____", answer: "50", explanation: "50 buildings." },
        { id: "q25", text: "What main hurdle did the group face during fieldwork?", options: ["Equipment failure", "Unfavorable weather", "Access restrictions", "Budget limits"], answer: "Access restrictions" },
        { id: "q26", text: "Software tool used for statistical modeling: ____", answer: "RStudio", explanation: "RStudio." },
        { id: "q27", text: "The final presentation length is capped at ____ minutes", options: ["10", "15", "20", "25"], answer: "15" },
        { id: "q28", text: "Submission deadline month: ____", answer: "November", explanation: "November." },
        { id: "q29", text: "Group member responsible for data visualization: ____", answer: "Sarah", explanation: "Sarah." },
        { id: "q30", text: "Expected grade weighting for methodology section:", options: ["20%", "30%", "40%", "50%"], answer: "30%" }
      ]
    },
    {
      id: "m1-l-s4",
      title: "Section 4 — Lecture: Marine Biodiversity Conservation",
      description: "Answer the questions below.",
      transcript: "In today's lecture on marine conservation, we note that coral reefs support approximately 25 percent of ocean life. The main cause of coral bleaching is rising water temperature. Furthermore, ocean acidification reduces carbonate ions needed for shell formation. Currently, marine protected areas cover 8 percent of oceans. When evaluating fishing, Bottom trawling causes the highest sea floor damage. Mangrove forests are vital, as they sequester carbon up to 4 times faster than terrestrial forests. Key species monitoring relies heavily on satellite tracking. Globally, MARPOL Annex V is the international treaty that regulates marine plastic waste. Community-led conservation improves local fish biomass by 30 percent. Our global target year for protecting 30% of oceans is 2030.",
      questions: [
        { id: "q31", text: "Coral reefs support approximately ____ percent of ocean life", answer: "25", explanation: "25 percent." },
        { id: "q32", text: "Main cause of coral bleaching is rising water ____", answer: "temperature", explanation: "Temperature." },
        { id: "q33", text: "Ocean acidification reduces carbonate ions needed for shell ____", answer: "formation", explanation: "Formation." },
        { id: "q34", text: "Marine protected areas currently cover ____ percent of oceans", answer: "8", explanation: "8 percent." },
        { id: "q35", text: "Which fishing method causes the highest sea floor damage?", options: ["Longline fishing", "Bottom trawling", "Gillnetting", "Spearfishing"], answer: "Bottom trawling" },
        { id: "q36", text: "Mangrove forests sequester carbon up to ____ times faster than terrestrial forests", answer: "4", explanation: "4 times." },
        { id: "q37", text: "Key species monitoring relies heavily on satellite ____", answer: "tracking", explanation: "Tracking." },
        { id: "q38", text: "What international treaty regulates marine plastic waste?", options: ["Kyoto Protocol", "Basel Convention", "MARPOL Annex V", "Paris Agreement"], answer: "MARPOL Annex V" },
        { id: "q39", text: "Community-led conservation improves local fish biomass by ____ percent", answer: "30", explanation: "30 percent." },
        { id: "q40", text: "Global target year for protecting 30% of oceans: ____", answer: "2030", explanation: "2030." }
      ]
    }
  ]
};
`;
fs.writeFileSync(listeningPath, listeningContent);
console.log("Fixed: Mock Listening data schema (added transcripts, durationMin, mapped text field).");


// ==========================================
// 3. FIX MOCK READING SCHEMA
// ==========================================
const readingPath = path.join(projectRoot, "src", "data", "exams", "mock-tests", "mock-test-1", "reading.js");
const readingContent = `export default {
  id: "mock-1-reading",
  title: "Mock Test 1 - Reading (Academic Passages)",
  type: "reading",
  difficulty: "academic",
  durationMin: 60,
  questions: 40,
  passages: [
    {
      id: "m1-r-p1",
      title: "The Architecture of Ancient Roman Aqueducts",
      text: "Ancient Roman aqueducts stand as monumental achievements of hydraulic engineering. Constructed over five centuries, these vast conduit networks supplied public baths, latrines, fountains, and private households with fresh running water. Gravity alone powered these channels, requiring precise gradient calculations—often as subtle as 1 meter drop per 1,000 meters of length.\\n\\nEngineers employed durable concrete known as opus caementicium, combined with arches that spanned wide valleys without sacrificing structural integrity. Maintenance was continuous; water commissioners (curatores aquarum) commanded teams of enslaved laborers and artisans to clear mineral encrustations and repair masonry cracks.",
      questions: [
        { id: "q1", kind: "tfng", text: "Roman aqueducts relied entirely on gravity to move water.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Gravity alone powered these channels." },
        { id: "q2", kind: "tfng", text: "Aqueduct channels required a steep gradient of 10 meters per 100 meters.", answer: "False", options: ["True", "False", "Not Given"], explanation: "It was a subtle drop of 1 meter per 1,000 meters." },
        { id: "q3", kind: "tfng", text: "Private households were the largest consumers of aqueduct water.", answer: "Not Given", options: ["True", "False", "Not Given"], explanation: "The text does not state who consumed the most water." },
        { id: "q4", kind: "gap", text: "The Roman concrete material was called opus ____", answer: "caementicium", explanation: "opus caementicium" },
        { id: "q5", kind: "gap", text: "Officials in charge of water infrastructure were known as curatores ____", answer: "aquarum", explanation: "curatores aquarum" },
        { id: "q6", kind: "tfng", text: "Mineral encrustations were left untouched inside the channels.", answer: "False", options: ["True", "False", "Not Given"], explanation: "Teams cleared mineral encrustations." },
        { id: "q7", kind: "mcq", text: "Which structural feature allowed aqueducts to cross deep valleys?", options: ["Subterranean tunnels", "Arched arcades", "High-pressure siphons", "Wooden catwalks"], answer: "Arched arcades" },
        { id: "q8", kind: "gap", text: "Aqueducts supplied water to public baths, fountains, and ____", answer: "latrines", explanation: "latrines" },
        { id: "q9", kind: "tfng", text: "Aqueducts were built over a span of five centuries.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Constructed over five centuries." },
        { id: "q10", kind: "gap", text: "The minimal gradient drop was often 1 meter per ____ meters.", answer: "1000", explanation: "1000" },
        { id: "q11", kind: "tfng", text: "Curatores aquarum were unpaid volunteers.", answer: "Not Given", options: ["True", "False", "Not Given"], explanation: "Pay is not mentioned." },
        { id: "q12", kind: "gap", text: "Teams of laborers repaired masonry ____", answer: "cracks", explanation: "cracks" },
        { id: "q13", kind: "mcq", text: "What primary force moved water through Roman aqueducts?", options: ["Steam pumps", "Wind power", "Gravity", "Waterwheels"], answer: "Gravity" }
      ]
    },
    {
      id: "m1-r-p2",
      title: "Neuroplasticity and Language Acquisition in Adults",
      text: "For decades, neuroscientists believed the human brain's structural adaptability diminished sharp after adolescence—a theory encapsulated in the Critical Period Hypothesis. Recent functional magnetic resonance imaging (fMRI) investigations have overturned this dogma, showing that adult brains maintain high neuroplasticity during intensive second-language learning.\\n\\nWhen adults immerse themselves in novel linguistic structures, structural changes occur in gray matter density within the left inferior parietal cortex. Furthermore, white matter tracts connecting Broca's and Wernicke's areas demonstrate enhanced myelination. These findings prove that age is not an absolute barrier to acquiring high native-like fluency.",
      questions: [
        { id: "q14", kind: "tfng", text: "The Critical Period Hypothesis suggested brain plasticity declines rapidly after adolescence.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q15", kind: "tfng", text: "fMRI scans revealed no brain changes in adult language learners.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q16", kind: "gap", text: "Gray matter density increases in the left inferior parietal ____", answer: "cortex" },
        { id: "q17", kind: "gap", text: "White matter tracts connect Wernicke's area with ____ area", answer: "Broca's" },
        { id: "q18", kind: "tfng", text: "Adults cannot achieve high fluency in a second language.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q19", kind: "mcq", text: "Which brain imaging technology was used in the recent studies?", options: ["EEG", "PET scan", "fMRI", "X-Ray CT"], answer: "fMRI" },
        { id: "q20", kind: "gap", text: "Enhanced myelination occurs in white matter ____", answer: "tracts" },
        { id: "q21", kind: "tfng", text: "Linguistic immersion accelerates structural brain modifications.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q22", kind: "mcq", text: "What was the traditional belief regarding adult neuroplasticity?", options: ["It increases with age", "It stops completely at age 5", "It diminishes sharply after adolescence", "It equals childhood plasticity"], answer: "It diminishes sharply after adolescence" },
        { id: "q23", kind: "gap", text: "The structural changes occur during intensive second-language ____", answer: "learning" },
        { id: "q24", kind: "tfng", text: "Broca's area is solely responsible for visual memory.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q25", kind: "gap", text: "Age is not an absolute ____ to language acquisition.", answer: "barrier" },
        { id: "q26", kind: "mcq", text: "Which cortex region experiences increased gray matter density?", options: ["Right frontal cortex", "Left inferior parietal cortex", "Occipital cortex", "Cerebellum"], answer: "Left inferior parietal cortex" }
      ]
    },
    {
      id: "m1-r-p3",
      title: "The Economics of Agricultural Automation",
      text: "Robotic harvesting equipment, autonomous tractors, and AI-driven drone surveillance are redefining modern agricultural economics. As labor shortages strain food supply chains worldwide, farms are accelerating investments in precision agriculture technology to maximize crop yields while trimming overhead costs.\\n\\nWhile initial capital expenditures remain prohibitive for smallholder farmers, cooperative leasing models and Agricultural Software-as-a-Service (AgSaaS) platforms are democratizing access. Economists project that widespread automation could reduce food production costs by up to 22% over the next decade, though policymakers must address potential workforce displacement in rural regions.",
      questions: [
        { id: "q27", kind: "tfng", text: "Labor shortages are accelerating farm automation investments.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q28", kind: "gap", text: "Initial capital expenditures are high for ____ farmers", answer: "smallholder" },
        { id: "q29", kind: "mcq", text: "What platform model allows smaller farms to access advanced tech?", options: ["Direct purchases", "AgSaaS and cooperative leasing", "Government loans", "Crowdfunding"], answer: "AgSaaS and cooperative leasing" },
        { id: "q30", kind: "gap", text: "Automation could reduce food production costs by up to ____ percent", answer: "22" },
        { id: "q31", kind: "tfng", text: "Agricultural automation will eliminate all farm jobs by 2030.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q32", kind: "gap", text: "Drones are primarily used for AI-driven ____ surveillance", answer: "drone" },
        { id: "q33", kind: "tfng", text: "Precision agriculture helps maximize crop yields.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q34", kind: "mcq", text: "What issue must policymakers address regarding agricultural automation?", options: ["High fuel costs", "Workforce displacement in rural areas", "Lack of broadband internet", "Water scarcity"], answer: "Workforce displacement in rural areas" },
        { id: "q35", kind: "gap", text: "Projections estimate cost reductions over the next ____", answer: "decade" },
        { id: "q36", kind: "tfng", text: "Autonomous tractors are cheaper to purchase than traditional tractors.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q37", kind: "gap", text: "AgSaaS stands for Agricultural Software-as-a-____", answer: "Service" },
        { id: "q38", kind: "mcq", text: "What is the primary goal of precision agriculture?", options: ["Maximize yield while trimming costs", "Eliminate organic farming", "Increase land prices", "Export all produce"], answer: "Maximize yield while trimming costs" },
        { id: "q39", kind: "tfng", text: "Food supply chains have faced global strains due to labor shortages.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q40", kind: "gap", text: "Leasing models help democratize access to agricultural ____", answer: "technology" }
      ]
    }
  ]
};
`;
fs.writeFileSync(readingPath, readingContent);
console.log("Fixed: Mock Reading data schema (content -> text, question -> text, type -> kind).");

console.log("All UI and Schema issues resolved!");
