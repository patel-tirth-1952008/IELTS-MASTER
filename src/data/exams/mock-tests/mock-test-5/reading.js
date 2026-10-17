export default {
  id: "mock-5-reading",
  title: "Mock Test 5 - Reading (Academic Passages)",
  type: "reading",
  difficulty: "academic",
  durationMin: 60,
  questions: 40,
  passages: [
    {
      id: "m5-r-p1",
      title: "The Mystery of Easter Island's Moai Statues",
      text: "Easter Island, known locally as Rapa Nui, houses nearly 900 monumental stone statues called moai, carved by Polynesian settlers between 1400 and 1650 CE. These enigmatic figures, averaging 4 meters tall and weighing 14 tons, were quarried from a volcanic crater called Rano Raraku and transported across the island using methods that remain subjects of scholarly debate.\n\nRecent experiments have demonstrated that the moai could have been 'walked' upright using coordinated rope teams, consistent with Rapa Nui oral traditions. The civilization's apparent collapse by the 18th century was long attributed to deforestation and environmental mismanagement, though newer research suggests European contact, including introduced diseases and slavery, played a more significant role.",
      questions: [
        { id: "q1", kind: "tfng", text: "The moai statues were created by Polynesian settlers.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Stated explicitly." },
        { id: "q2", kind: "tfng", text: "The statues average 10 meters in height.", answer: "False", options: ["True", "False", "Not Given"], explanation: "They average 4 meters." },
        { id: "q3", kind: "tfng", text: "The moai depicted actual historical rulers.", answer: "Not Given", options: ["True", "False", "Not Given"], explanation: "Who they depict is not stated." },
        { id: "q4", kind: "gap", text: "The volcanic crater quarry is called Rano ____", answer: "Raraku", explanation: "Rano Raraku" },
        { id: "q5", kind: "gap", text: "Each statue weighs approximately ____ tons.", answer: "14", explanation: "14 tons" },
        { id: "q6", kind: "tfng", text: "Experiments show the moai could have been walked upright.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Stated explicitly." },
        { id: "q7", kind: "mcq", text: "What is Easter Island known as locally?", options: ["Hawaii", "Rapa Nui", "Tahiti", "Samoa"], answer: "Rapa Nui" },
        { id: "q8", kind: "gap", text: "The method consistent with oral traditions used ____ teams.", answer: "rope", explanation: "rope teams" },
        { id: "q9", kind: "tfng", text: "Nearly 900 moai statues exist on Easter Island.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Stated explicitly." },
        { id: "q10", kind: "gap", text: "The statues were carved between 1400 and ____ CE.", answer: "1650", explanation: "1650 CE" },
        { id: "q11", kind: "tfng", text: "Deforestation was the only cause of civilizational collapse.", answer: "False", options: ["True", "False", "Not Given"], explanation: "European contact also played a role." },
        { id: "q12", kind: "gap", text: "European contact introduced diseases and ____", answer: "slavery", explanation: "slavery" },
        { id: "q13", kind: "mcq", text: "What is now considered a major factor in Rapa Nui's collapse?", options: ["Volcanic eruptions", "European contact", "Tsunamis", "Famine"], answer: "European contact" }
      ]
    },
    {
      id: "m5-r-p2",
      title: "The Science of Habit Formation",
      text: "Habit formation is a neurological process rooted in the basal ganglia, a brain region responsible for automated behaviors. Research by MIT scientists has identified a three-stage habit loop: cue, routine, and reward. When this loop repeats consistently, neural pathways strengthen until behaviors become automatic, requiring minimal conscious effort.\n\nContrary to popular belief, forming a new habit does not take exactly 21 days. A comprehensive study published in the European Journal of Social Psychology found that habit formation ranges from 18 to 254 days, with an average of 66 days. The complexity of the behavior and individual psychological factors significantly influence this timeline. Breaking existing habits requires replacing the routine while maintaining the same cue and reward structure.",
      questions: [
        { id: "q14", kind: "tfng", text: "Habit formation is linked to the basal ganglia.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q15", kind: "tfng", text: "Habits always take exactly 21 days to form.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q16", kind: "gap", text: "The three-stage habit loop includes cue, routine, and ____", answer: "reward" },
        { id: "q17", kind: "gap", text: "Habit formation averages ____ days.", answer: "66" },
        { id: "q18", kind: "tfng", text: "The MIT research identified the habit loop stages.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q19", kind: "mcq", text: "What brain region is responsible for automated behaviors?", options: ["Hippocampus", "Basal ganglia", "Cerebellum", "Amygdala"], answer: "Basal ganglia" },
        { id: "q20", kind: "gap", text: "Habit formation ranges from 18 to ____ days.", answer: "254" },
        { id: "q21", kind: "tfng", text: "Automatic behaviors require intense conscious effort.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q22", kind: "mcq", text: "What should be maintained when breaking habits?", options: ["The entire habit", "Cue and reward structure", "Only the routine", "Nothing"], answer: "Cue and reward structure" },
        { id: "q23", kind: "gap", text: "Repeated loops strengthen ____ pathways.", answer: "neural" },
        { id: "q24", kind: "tfng", text: "Diet changes are the hardest habits to form.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q25", kind: "gap", text: "The research was published in the European Journal of Social ____", answer: "Psychology" },
        { id: "q26", kind: "mcq", text: "What influences the habit formation timeline?", options: ["Weather", "Behavior complexity and individual factors", "Family size", "Diet choices"], answer: "Behavior complexity and individual factors" }
      ]
    },
    {
      id: "m5-r-p3",
      title: "The Globalization of Food Systems",
      text: "Modern food systems have become increasingly globalized, with the average meal traveling 2,400 kilometers from farm to plate. This globalization has democratized access to diverse foods year-round but has also created significant vulnerabilities. The COVID-19 pandemic exposed how disruptions to global supply chains can trigger widespread food insecurity, with wheat prices rising 50 percent during the Russia-Ukraine conflict in 2022.\n\nAdvocates of food sovereignty argue for strengthening local production systems to enhance resilience. Urban agriculture, including vertical farms and community gardens, has gained momentum as cities seek to reduce dependence on distant supply chains. However, critics argue that completely localized food systems cannot efficiently feed urban populations exceeding one million residents.",
      questions: [
        { id: "q27", kind: "tfng", text: "The average meal travels 2,400 kilometers from farm to plate.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q28", kind: "gap", text: "The COVID-19 pandemic exposed global ____ chain vulnerabilities.", answer: "supply" },
        { id: "q29", kind: "mcq", text: "What rose by 50 percent during the Russia-Ukraine conflict?", options: ["Oil prices", "Wheat prices", "Rice prices", "Beef prices"], answer: "Wheat prices" },
        { id: "q30", kind: "gap", text: "Food ____ advocates argue for local production systems.", answer: "sovereignty" },
        { id: "q31", kind: "tfng", text: "Urban agriculture includes vertical farms.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q32", kind: "gap", text: "Critics argue localized food cannot feed cities over ____ million residents.", answer: "one" },
        { id: "q33", kind: "tfng", text: "Globalization has made year-round food access possible.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q34", kind: "mcq", text: "What type of agriculture is gaining momentum in cities?", options: ["Industrial livestock", "Urban agriculture", "Monoculture crops", "Deep-sea fishing"], answer: "Urban agriculture" },
        { id: "q35", kind: "gap", text: "Wheat prices rose during the Russia-Ukraine conflict in ____", answer: "2022" },
        { id: "q36", kind: "tfng", text: "Vertical farms produce more food than traditional farms.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q37", kind: "gap", text: "Community ____ are part of urban agriculture movements.", answer: "gardens" },
        { id: "q38", kind: "mcq", text: "What is the main concern about globalized food systems?", options: ["Lower food quality", "Supply chain vulnerabilities", "Higher prices only", "Cultural homogenization"], answer: "Supply chain vulnerabilities" },
        { id: "q39", kind: "tfng", text: "Food globalization has eliminated all nutritional problems.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q40", kind: "gap", text: "Local production enhances food system ____", answer: "resilience" }
      ]
    }
  ]
};