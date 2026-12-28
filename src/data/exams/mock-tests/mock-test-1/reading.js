export default {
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
      text: "Ancient Roman aqueducts stand as monumental achievements of hydraulic engineering. Constructed over five centuries, these vast conduit networks supplied public baths, latrines, fountains, and private households with fresh running water. Gravity alone powered these channels, requiring precise gradient calculations – often as subtle as 1 meter drop per 1,000 meters of length.\n\nEngineers employed durable concrete known as opus caementicium, combined with arches that spanned wide valleys without sacrificing structural integrity. Maintenance was continuous; water commissioners (curatores aquarum) commanded teams of enslaved laborers and artisans to clear mineral encrustations and repair masonry cracks.",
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
      text: "For decades, neuroscientists believed the human brain's structural adaptability diminished sharp after adolescence – a theory encapsulated in the Critical Period Hypothesis. Recent functional magnetic resonance imaging (fMRI) investigations have overturned this dogma, showing that adult brains maintain high neuroplasticity during intensive second-language learning.\n\nWhen adults immerse themselves in novel linguistic structures, structural changes occur in gray matter density within the left inferior parietal cortex. Furthermore, white matter tracts connecting Broca's and Wernicke's areas demonstrate enhanced myelination. These findings prove that age is not an absolute barrier to acquiring high native-like fluency.",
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
      text: "Robotic harvesting equipment, autonomous tractors, and AI-driven drone surveillance are redefining modern agricultural economics. As labor shortages strain food supply chains worldwide, farms are accelerating investments in precision agriculture technology to maximize crop yields while trimming overhead costs.\n\nWhile initial capital expenditures remain prohibitive for smallholder farmers, cooperative leasing models and Agricultural Software-as-a-Service (AgSaaS) platforms are democratizing access. Economists project that widespread automation could reduce food production costs by up to 22% over the next decade, though policymakers must address potential workforce displacement in rural regions.",
      questions: [
        { id: "q27", kind: "tfng", text: "Labor shortages are accelerating farm automation investments.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q28", kind: "gap", text: "Initial capital expenditures are high for ____ farmers", answer: "smallholder" },
        { id: "q29", kind: "mcq", text: "What platform model allows smaller farms to access advanced tech?", options: ["Direct purchases", "AgSaaS and cooperative leasing", "Government loans", "Crowdfunding"], answer: "AgSaaS and cooperative leasing" },
        { id: "q30", kind: "gap", text: "Automation could reduce food production costs by up to ____ percent", answer: "22" },
        { id: "q31", kind: "tfng", text: "Agricultural automation will eliminate all farm jobs by 2030.", answer: "Not Given", options: ["True", "False", "Not Given"], explanation: "The passage does not predict what will happen to all farm jobs." },
        { id: "q32", kind: "gap", text: "The passage names AI-driven ____ surveillance as one of three new farming technologies", answer: "drone" },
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
