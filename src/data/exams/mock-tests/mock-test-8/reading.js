export default {
  id: "mock-8-reading",
  title: "Mock Test 8 - Reading (Academic Passages)",
  type: "reading",
  difficulty: "academic",
  durationMin: 60,
  questions: 40,
  passages: [
    {
      id: "m8-r-p1",
      title: "The Development of Modern Olympic Games",
      text: "The modern Olympic Games were revived by French educator Pierre de Coubertin in 1896, drawing inspiration from the ancient Greek athletic festivals held at Olympia from 776 BCE to 393 CE. The inaugural modern Games in Athens featured 241 athletes from 14 nations competing in 43 events across 9 sports.\n\nThe Olympics have grown dramatically, with the 2020 Tokyo Games (held in 2021 due to the pandemic) featuring over 11,000 athletes from 206 national Olympic committees. Women first competed in 1900, though gender parity in participation was only achieved at the 2024 Paris Games. The Olympic motto 'Citius, Altius, Fortius' meaning 'Faster, Higher, Stronger' was officially expanded in 2021 to include 'Communiter' meaning 'Together'.",
      questions: [
        { id: "q1", kind: "tfng", text: "The modern Olympic Games were revived in 1896.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Stated explicitly." },
        { id: "q2", kind: "tfng", text: "The inaugural Games featured athletes from 20 nations.", answer: "False", options: ["True", "False", "Not Given"], explanation: "14 nations participated." },
        { id: "q3", kind: "tfng", text: "The ancient Olympics had identical events to modern Olympics.", answer: "Not Given", options: ["True", "False", "Not Given"], explanation: "Comparison not made." },
        { id: "q4", kind: "gap", text: "The modern Games were revived by Pierre de ____", answer: "Coubertin", explanation: "Pierre de Coubertin" },
        { id: "q5", kind: "gap", text: "Ancient Games were held from 776 BCE to ____ CE.", answer: "393", explanation: "393 CE" },
        { id: "q6", kind: "tfng", text: "Women first competed in the Olympics in 1900.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Stated explicitly." },
        { id: "q7", kind: "mcq", text: "When was gender parity in participation achieved?", options: ["1900 Paris", "2008 Beijing", "2020 Tokyo", "2024 Paris"], answer: "2024 Paris" },
        { id: "q8", kind: "gap", text: "The 2020 Tokyo Games featured over ____ athletes.", answer: "11000", explanation: "11,000 athletes" },
        { id: "q9", kind: "tfng", text: "The 2020 Tokyo Games were held in 2021.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Due to pandemic." },
        { id: "q10", kind: "gap", text: "The new motto word 'Communiter' means ____", answer: "Together", explanation: "Together" },
        { id: "q11", kind: "tfng", text: "Pierre de Coubertin was British.", answer: "False", options: ["True", "False", "Not Given"], explanation: "He was French." },
        { id: "q12", kind: "gap", text: "The inaugural Games had ____ events across 9 sports.", answer: "43", explanation: "43 events" },
        { id: "q13", kind: "mcq", text: "What does the Olympic motto 'Citius, Altius, Fortius' mean?", options: ["Peace, Love, Unity", "Faster, Higher, Stronger", "Honor, Glory, Victory", "Mind, Body, Soul"], answer: "Faster, Higher, Stronger" }
      ]
    },
    {
      id: "m8-r-p2",
      title: "Bioluminescence in Deep Sea Creatures",
      text: "Bioluminescence, the biochemical production of light by living organisms, is remarkably common in the deep sea, where approximately 76 percent of species exhibit this ability. This evolutionary adaptation serves multiple purposes: attracting prey, deterring predators, finding mates, and camouflage through counter-illumination.\n\nThe chemical reaction producing bioluminescence typically involves a molecule called luciferin reacting with oxygen, catalyzed by the enzyme luciferase. Different species produce different wavelengths, though blue-green light predominates because it transmits most efficiently through seawater. Scientists have harnessed bioluminescent proteins for medical research, enabling visualization of cancer cells and neurological processes previously impossible to observe. The green fluorescent protein (GFP) from jellyfish earned its discoverers the 2008 Nobel Prize in Chemistry.",
      questions: [
        { id: "q14", kind: "tfng", text: "Approximately 76 percent of deep sea species exhibit bioluminescence.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q15", kind: "tfng", text: "Red light transmits most efficiently through seawater.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q16", kind: "gap", text: "The reaction involves luciferin reacting with ____", answer: "oxygen" },
        { id: "q17", kind: "gap", text: "The enzyme catalyzing the reaction is ____", answer: "luciferase" },
        { id: "q18", kind: "tfng", text: "Bioluminescence serves purposes including attracting mates.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q19", kind: "mcq", text: "Which type of light predominates in bioluminescent species?", options: ["Red light", "Yellow light", "Blue-green light", "Ultraviolet light"], answer: "Blue-green light" },
        { id: "q20", kind: "gap", text: "The GFP from jellyfish earned the ____ Nobel Prize in Chemistry.", answer: "2008" },
        { id: "q21", kind: "tfng", text: "Scientists use bioluminescent proteins to visualize cancer cells.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q22", kind: "mcq", text: "What does 'counter-illumination' allow organisms to achieve?", options: ["Attack enemies", "Camouflage", "Fast swimming", "Egg laying"], answer: "Camouflage" },
        { id: "q23", kind: "gap", text: "GFP stands for green ____ protein.", answer: "fluorescent" },
        { id: "q24", kind: "tfng", text: "Deep sea bioluminescent species outnumber land glowing species.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q25", kind: "gap", text: "Different species produce different ____ of light.", answer: "wavelengths" },
        { id: "q26", kind: "mcq", text: "What molecule reacts with oxygen in bioluminescence?", options: ["Chlorophyll", "Luciferin", "Hemoglobin", "Insulin"], answer: "Luciferin" }
      ]
    },
    {
      id: "m8-r-p3",
      title: "The Rise of Remote Work",
      text: "The COVID-19 pandemic accelerated remote work adoption by a decade, fundamentally restructuring the global labor market. Pre-pandemic, only 7 percent of American workers had access to flexible remote arrangements; by 2022, this figure had risen to 35 percent. Technology companies, financial services, and professional service firms have embraced hybrid models most enthusiastically.\n\nStudies reveal mixed results regarding productivity. While 85 percent of remote workers report equivalent or improved productivity, concerns persist about career development, mentorship opportunities, and workplace culture. Commercial real estate markets face unprecedented challenges, with office occupancy rates in major cities remaining at 50 percent of pre-pandemic levels. Urban planners are reconsidering city design, with proposals to convert underused office buildings into residential housing gaining momentum.",
      questions: [
        { id: "q27", kind: "tfng", text: "The pandemic accelerated remote work adoption by a decade.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q28", kind: "gap", text: "Pre-pandemic, only ____ percent of American workers had remote access.", answer: "7" },
        { id: "q29", kind: "mcq", text: "Which industries have embraced hybrid models most enthusiastically?", options: ["Manufacturing and mining", "Technology, finance, and professional services", "Agriculture", "Retail stores"], answer: "Technology, finance, and professional services" },
        { id: "q30", kind: "gap", text: "By 2022, ____ percent of American workers had remote arrangements.", answer: "35" },
        { id: "q31", kind: "tfng", text: "All workers report improved productivity with remote work.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q32", kind: "gap", text: "Office ____ rates in major cities remain at 50 percent of pre-pandemic levels.", answer: "occupancy" },
        { id: "q33", kind: "tfng", text: "Concerns persist about mentorship opportunities in remote work.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q34", kind: "mcq", text: "What are urban planners considering doing with underused office buildings?", options: ["Demolishing them", "Converting to residential housing", "Creating museums", "Building parks"], answer: "Converting to residential housing" },
        { id: "q35", kind: "gap", text: "____ percent of remote workers report equivalent or improved productivity.", answer: "85" },
        { id: "q36", kind: "tfng", text: "Remote work has caused housing prices to drop in all cities.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q37", kind: "gap", text: "Commercial real estate markets face unprecedented ____", answer: "challenges" },
        { id: "q38", kind: "mcq", text: "What has restructured due to the pandemic?", options: ["Global labor market", "Natural ecosystems", "Weather patterns", "Educational curricula"], answer: "Global labor market" },
        { id: "q39", kind: "tfng", text: "Workplace culture concerns are associated with remote work.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q40", kind: "gap", text: "Firms have embraced ____ models most enthusiastically.", answer: "hybrid" }
      ]
    }
  ]
};