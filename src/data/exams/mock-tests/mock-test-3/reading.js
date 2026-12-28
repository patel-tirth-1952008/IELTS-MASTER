export default {
  id: "mock-3-reading",
  title: "Mock Test 3 - Reading (Academic Passages)",
  type: "reading",
  difficulty: "academic",
  durationMin: 60,
  questions: 40,
  passages: [
    {
      id: "m3-r-p1",
      title: "The History of Vaccination",
      text: "Vaccination represents one of medicine's most transformative achievements, saving an estimated 3 million lives annually. The practice originated with Edward Jenner in 1796, who observed that milkmaids exposed to cowpox were immune to smallpox. His experimental inoculation of a young boy with cowpox material successfully protected against subsequent smallpox exposure.\n\nThroughout the 19th and 20th centuries, scientists developed vaccines against diphtheria, tetanus, polio, and measles. The World Health Organization declared smallpox eradicated in 1980 after a global vaccination campaign. Modern mRNA vaccine technology, deployed rapidly during the COVID-19 pandemic, represents a revolutionary approach using genetic instructions rather than weakened pathogens.",
      questions: [
        { id: "q1", kind: "tfng", text: "Vaccination saves approximately 3 million lives each year.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Stated explicitly." },
        { id: "q2", kind: "tfng", text: "Edward Jenner used smallpox material in his original experiment.", answer: "False", options: ["True", "False", "Not Given"], explanation: "He used cowpox material." },
        { id: "q3", kind: "tfng", text: "Jenner faced criticism for his experimental methods.", answer: "Not Given", options: ["True", "False", "Not Given"], explanation: "Criticism not mentioned." },
        { id: "q4", kind: "gap", text: "Edward Jenner developed vaccination in the year ____", answer: "1796", explanation: "1796" },
        { id: "q5", kind: "gap", text: "WHO declared smallpox eradicated in ____", answer: "1980", explanation: "1980" },
        { id: "q6", kind: "tfng", text: "Milkmaids exposed to cowpox were immune to smallpox.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Stated in passage." },
        { id: "q7", kind: "mcq", text: "Which technology was deployed during the COVID-19 pandemic?", options: ["DNA vaccines", "mRNA vaccines", "Protein-only vaccines", "Herbal remedies"], answer: "mRNA vaccines" },
        { id: "q8", kind: "gap", text: "mRNA vaccines use genetic ____ rather than weakened pathogens.", answer: "instructions", explanation: "genetic instructions" },
        { id: "q9", kind: "tfng", text: "Scientists developed vaccines against polio in the 19th century.", answer: "Not Given", options: ["True", "False", "Not Given"], explanation: "Polio timing unclear." },
        { id: "q10", kind: "gap", text: "Jenner inoculated a young ____ with cowpox material.", answer: "boy", explanation: "young boy" },
        { id: "q11", kind: "tfng", text: "The WHO led the global smallpox eradication campaign.", answer: "Not Given", options: ["True", "False", "Not Given"], explanation: "The passage says the WHO declared the disease eradicated. It does not say who led the campaign." },
        { id: "q12", kind: "gap", text: "Vaccines were developed against diphtheria, tetanus, polio, and ____", answer: "measles", explanation: "measles" },
        { id: "q13", kind: "mcq", text: "What animal disease provided the original vaccine source?", options: ["Horsepox", "Cowpox", "Pigpox", "Sheeppox"], answer: "Cowpox" }
      ]
    },
    {
      id: "m3-r-p2",
      title: "Urbanization and Environmental Sustainability",
      text: "By 2050, approximately 68 percent of the world's population will reside in urban areas, placing unprecedented strain on infrastructure, resources, and ecosystems. Modern urban planning increasingly incorporates green building standards, renewable energy integration, and sustainable transportation networks to mitigate environmental impact.\n\nCities like Copenhagen have committed to carbon neutrality by 2025, achieved through district heating systems, extensive cycling infrastructure, and offshore wind farms. Urban forestry programs have proven particularly effective; a mature tree can absorb up to 22 kilograms of carbon dioxide annually while reducing surrounding temperatures by 2-8 degrees Celsius through evapotranspiration. However, achieving sustainable urbanization requires substantial public investment and political commitment.",
      questions: [
        { id: "q14", kind: "tfng", text: "By 2050, around 68 percent of people will live in urban areas.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q15", kind: "tfng", text: "Copenhagen aims for carbon neutrality by 2030.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q16", kind: "gap", text: "A mature tree can absorb up to ____ kilograms of CO2 annually.", answer: "22" },
        { id: "q17", kind: "gap", text: "Trees reduce temperatures through ____", answer: "evapotranspiration" },
        { id: "q18", kind: "tfng", text: "Copenhagen uses offshore wind farms as part of its strategy.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q19", kind: "mcq", text: "What temperature reduction can trees provide?", options: ["1-3 degrees Celsius", "2-8 degrees Celsius", "10-15 degrees Celsius", "No measurable effect"], answer: "2-8 degrees Celsius" },
        { id: "q20", kind: "gap", text: "Sustainable urbanization requires public investment and political ____", answer: "commitment" },
        { id: "q21", kind: "tfng", text: "Copenhagen's success is directly transferable to all cities.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q22", kind: "mcq", text: "What percentage of people will live in urban areas by 2050?", options: ["50%", "58%", "68%", "78%"], answer: "68%" },
        { id: "q23", kind: "gap", text: "Modern planning incorporates green ____ standards.", answer: "building" },
        { id: "q24", kind: "tfng", text: "District heating is used in Copenhagen's sustainability strategy.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q25", kind: "gap", text: "Urban ____ programs have proven particularly effective.", answer: "forestry" },
        { id: "q26", kind: "mcq", text: "Which transportation infrastructure does Copenhagen emphasize?", options: ["Monorails", "Cycling infrastructure", "Highway expansion", "Air taxis"], answer: "Cycling infrastructure" }
      ]
    },
    {
      id: "m3-r-p3",
      title: "The Psychology of Consumer Behavior",
      text: "Consumer behavior is governed by complex psychological factors far beyond rational decision-making. Behavioral economists have identified cognitive biases including anchoring, scarcity perception, and social proof that systematically influence purchasing decisions. Retailers strategically exploit these biases through pricing architecture, limited-time offers, and prominently displayed customer reviews.\n\nNeuromarketing research using fMRI scans reveals that purchase decisions often occur in the brain's emotional centers before conscious reasoning engages. Brand loyalty, researchers found, correlates with dopamine release patterns similar to those observed in personal relationships. The rise of e-commerce has created additional behavioral triggers, including infinite scrolling and personalized recommendations, which exploit the brain's reward prediction systems.",
      questions: [
        { id: "q27", kind: "tfng", text: "Consumer behavior is primarily rational.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q28", kind: "gap", text: "Three cognitive biases include anchoring, scarcity perception, and social ____", answer: "proof" },
        { id: "q29", kind: "mcq", text: "What technology is used in neuromarketing research?", options: ["EEG", "fMRI", "X-ray", "Ultrasound"], answer: "fMRI" },
        { id: "q30", kind: "gap", text: "Brand loyalty correlates with ____ release patterns.", answer: "dopamine" },
        { id: "q31", kind: "tfng", text: "Purchase decisions always begin with conscious reasoning.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q32", kind: "gap", text: "E-commerce features include infinite scrolling and personalized ____", answer: "recommendations" },
        { id: "q33", kind: "tfng", text: "Behavioral economists study cognitive biases.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q34", kind: "mcq", text: "Where do purchase decisions often occur first?", options: ["Logical reasoning center", "Brain's emotional centers", "Memory banks", "Visual cortex"], answer: "Brain's emotional centers" },
        { id: "q35", kind: "gap", text: "Retailers exploit biases through pricing ____", answer: "architecture" },
        { id: "q36", kind: "tfng", text: "All consumers are equally susceptible to behavioral triggers.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q37", kind: "gap", text: "E-commerce triggers exploit the brain's reward ____ systems.", answer: "prediction" },
        { id: "q38", kind: "mcq", text: "What creates brand loyalty according to the research?", options: ["Low prices", "Dopamine release patterns", "Legal contracts", "Advertising frequency"], answer: "Dopamine release patterns" },
        { id: "q39", kind: "tfng", text: "Limited-time offers exploit scarcity perception.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q40", kind: "gap", text: "Customer ____ are prominently displayed to exploit social proof.", answer: "reviews" }
      ]
    }
  ]
};