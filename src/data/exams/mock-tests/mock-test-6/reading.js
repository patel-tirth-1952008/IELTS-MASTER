export default {
  id: "mock-6-reading",
  title: "Mock Test 6 - Reading (Academic Passages)",
  type: "reading",
  difficulty: "academic",
  durationMin: 60,
  questions: 40,
  passages: [
    {
      id: "m6-r-p1",
      title: "The Discovery of Antarctica",
      text: "Antarctica, the Earth's southernmost continent, remained unknown to Western explorers until the early 19th century. The first confirmed sighting occurred in 1820, independently reported by Russian, British, and American expeditions. The continent spans 14 million square kilometers and holds approximately 70 percent of the world's freshwater in its ice sheets.\n\nEarly Antarctic exploration was perilous. Ernest Shackleton's famous 1914 Endurance expedition saw his ship crushed by ice, yet all 28 crew members survived through extraordinary leadership and 20 months of hardship. The Antarctic Treaty of 1959, signed by 12 nations, designates the continent for peaceful scientific research only, prohibiting military activity and mineral extraction.",
      questions: [
        { id: "q1", kind: "tfng", text: "Antarctica was first sighted in 1820.", answer: "True", options: ["True", "False", "Not Given"], explanation: "First confirmed sighting." },
        { id: "q2", kind: "tfng", text: "The Antarctic Treaty was signed by 20 nations.", answer: "False", options: ["True", "False", "Not Given"], explanation: "Signed by 12 nations." },
        { id: "q3", kind: "tfng", text: "Shackleton planned to reach the geographic South Pole.", answer: "Not Given", options: ["True", "False", "Not Given"], explanation: "Specific goals not detailed." },
        { id: "q4", kind: "gap", text: "Antarctica spans ____ million square kilometers.", answer: "14", explanation: "14 million km²" },
        { id: "q5", kind: "gap", text: "The continent holds approximately ____ percent of the world's freshwater.", answer: "70", explanation: "70%" },
        { id: "q6", kind: "tfng", text: "All 28 crew members of the Endurance survived.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Stated explicitly." },
        { id: "q7", kind: "mcq", text: "What does the Antarctic Treaty prohibit?", options: ["Scientific research", "Tourism", "Military activity and mining", "Weather monitoring"], answer: "Military activity and mining" },
        { id: "q8", kind: "gap", text: "Shackleton's ship was called the ____", answer: "Endurance", explanation: "Endurance" },
        { id: "q9", kind: "tfng", text: "The Endurance expedition took place in 1914.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Stated explicitly." },
        { id: "q10", kind: "gap", text: "The Antarctic Treaty was signed in ____", answer: "1959", explanation: "1959" },
        { id: "q11", kind: "tfng", text: "The 1820 sightings came only from Russian expeditions.", answer: "False", options: ["True", "False", "Not Given"], explanation: "Also British and American." },
        { id: "q12", kind: "gap", text: "The crew survived ____ months of hardship.", answer: "20", explanation: "20 months" },
        { id: "q13", kind: "mcq", text: "What is the purpose designated by the Antarctic Treaty?", options: ["Commercial exploitation", "Military bases", "Peaceful scientific research", "Agricultural development"], answer: "Peaceful scientific research" }
      ]
    },
    {
      id: "m6-r-p2",
      title: "Microplastics in Marine Ecosystems",
      text: "Microplastics – tiny plastic fragments measuring less than 5 millimeters – have infiltrated marine ecosystems worldwide, from Arctic ice sheets to the deepest ocean trenches. These particles originate from larger plastic debris breaking down, synthetic clothing fibers released during washing, and personal care products containing microbeads.\n\nMarine organisms often mistake microplastics for food, leading to intestinal blockages, reduced nutrient absorption, and chemical contamination from absorbed pollutants. A 2022 study detected microplastics in human blood samples for the first time, raising serious concerns about chronic health impacts. Several countries have banned microbeads in cosmetics, while researchers develop biodegradable alternatives using algae-based polymers that break down safely within marine environments.",
      questions: [
        { id: "q14", kind: "tfng", text: "Microplastics measure less than 5 millimeters.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q15", kind: "tfng", text: "Microplastics have been found in the deepest ocean trenches.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q16", kind: "gap", text: "Microplastics come from larger plastic debris, synthetic clothing, and personal care ____", answer: "products" },
        { id: "q17", kind: "gap", text: "In 2022, microplastics were detected in human ____ samples.", answer: "blood" },
        { id: "q18", kind: "tfng", text: "All countries have banned microbeads in cosmetics.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q19", kind: "mcq", text: "What are biodegradable alternatives made from?", options: ["Metal composites", "Algae-based polymers", "Glass fibers", "Stone powders"], answer: "Algae-based polymers" },
        { id: "q20", kind: "gap", text: "Microplastics cause intestinal ____ in marine organisms.", answer: "blockages" },
        { id: "q21", kind: "tfng", text: "Microplastics only exist in tropical oceans.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q22", kind: "mcq", text: "What do marine organisms often mistake microplastics for?", options: ["Water", "Food", "Shelter", "Mates"], answer: "Food" },
        { id: "q23", kind: "gap", text: "Microplastics are released from synthetic clothing ____ during washing.", answer: "fibers" },
        { id: "q24", kind: "tfng", text: "Microplastics are a bigger threat than climate change.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q25", kind: "gap", text: "Microplastics have reached Arctic ice ____", answer: "sheets" },
        { id: "q26", kind: "mcq", text: "What was first detected in 2022?", options: ["New microplastic types", "Microplastics in human blood", "Microplastic recycling methods", "Microplastic colors"], answer: "Microplastics in human blood" }
      ]
    },
    {
      id: "m6-r-p3",
      title: "The Future of Autonomous Vehicles",
      text: "Autonomous vehicle technology promises to transform transportation networks, potentially reducing the 1.35 million annual road deaths worldwide. Current systems use combinations of cameras, radar, lidar sensors, and sophisticated machine learning algorithms to navigate complex environments. Industry leaders project that fully autonomous vehicles could constitute 25 percent of new car sales by 2035.\n\nHowever, significant obstacles remain. Legal frameworks must evolve to address liability questions when autonomous vehicles cause accidents. Ethical dilemmas, such as how vehicles should prioritize different lives in unavoidable collision scenarios, generate ongoing philosophical debates. Infrastructure requirements, including dedicated lanes and vehicle-to-infrastructure communication systems, demand substantial public investment that many governments are hesitant to commit.",
      questions: [
        { id: "q27", kind: "tfng", text: "Approximately 1.35 million road deaths occur annually.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q28", kind: "gap", text: "Autonomous vehicles use cameras, radar, and ____ sensors.", answer: "lidar" },
        { id: "q29", kind: "mcq", text: "By 2035, autonomous vehicles could constitute what percentage of new car sales?", options: ["15%", "25%", "50%", "75%"], answer: "25%" },
        { id: "q30", kind: "gap", text: "Legal frameworks must address ____ questions in accidents.", answer: "liability" },
        { id: "q31", kind: "tfng", text: "Autonomous vehicles have eliminated all traffic accidents.", answer: "False", options: ["True", "False", "Not Given"], explanation: "The passage discusses who is liable when autonomous vehicles cause accidents, so accidents still happen." },
        { id: "q32", kind: "gap", text: "Infrastructure includes vehicle-to-____ communication systems.", answer: "infrastructure" },
        { id: "q33", kind: "tfng", text: "Governments are eagerly investing in autonomous vehicle infrastructure.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q34", kind: "mcq", text: "What generates philosophical debates about autonomous vehicles?", options: ["Vehicle colors", "Ethical dilemmas in collision scenarios", "Driver preferences", "Fuel types"], answer: "Ethical dilemmas in collision scenarios" },
        { id: "q35", kind: "gap", text: "Systems use sophisticated machine ____ algorithms.", answer: "learning" },
        { id: "q36", kind: "tfng", text: "Autonomous vehicles rely only on cameras for navigation.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q37", kind: "gap", text: "Dedicated ____ are part of infrastructure requirements.", answer: "lanes" },
        { id: "q38", kind: "mcq", text: "What could autonomous vehicles potentially reduce?", options: ["Fuel efficiency", "Road deaths", "Car production", "Public transit"], answer: "Road deaths" },
        { id: "q39", kind: "tfng", text: "Legal frameworks for autonomous vehicles need to evolve.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q40", kind: "gap", text: "Autonomous vehicles promise to transform ____ networks.", answer: "transportation" }
      ]
    }
  ]
};