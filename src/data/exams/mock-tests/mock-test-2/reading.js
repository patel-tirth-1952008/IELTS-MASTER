export default {
  id: "mock-2-reading",
  title: "Mock Test 2 - Reading (Academic Passages)",
  type: "reading",
  difficulty: "academic",
  durationMin: 60,
  questions: 40,
  passages: [
    {
      id: "m2-r-p1",
      title: "The Rediscovery of Ancient Silk Road Trade Routes",
      text: "The Silk Road, a vast network of interconnected trade routes, flourished between 130 BCE and the mid-15th century, linking China with the Mediterranean world. Despite its name, silk was only one of many commodities exchanged; spices, precious metals, textiles, and even religious ideas traveled along these dusty paths.\n\nRecent archaeological expeditions using satellite imagery have identified previously unknown caravanserais – fortified roadside inns that provided shelter for merchants and their animals. These structures, typically spaced one day's travel apart, often included elaborate water storage systems. The decline of the Silk Road began following the fragmentation of the Mongol Empire and the rise of maritime trade routes in the 15th century.",
      questions: [
        { id: "q1", kind: "tfng", text: "The Silk Road operated continuously for over 1,500 years.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Flourished from 130 BCE to mid-15th century." },
        { id: "q2", kind: "tfng", text: "Silk was the only commodity traded on the Silk Road.", answer: "False", options: ["True", "False", "Not Given"], explanation: "Many commodities were exchanged." },
        { id: "q3", kind: "tfng", text: "Religious ideas were the most profitable export.", answer: "Not Given", options: ["True", "False", "Not Given"], explanation: "Profitability of ideas not mentioned." },
        { id: "q4", kind: "gap", text: "Fortified roadside inns are known as ____", answer: "caravanserais", explanation: "caravanserais" },
        { id: "q5", kind: "gap", text: "Archaeologists use ____ imagery to identify ancient structures.", answer: "satellite", explanation: "satellite imagery" },
        { id: "q6", kind: "tfng", text: "Caravanserais were typically spaced one day's travel apart.", answer: "True", options: ["True", "False", "Not Given"], explanation: "One day's travel apart." },
        { id: "q7", kind: "mcq", text: "What contributed to the decline of the Silk Road?", options: ["Natural disasters", "Rise of maritime trade routes", "Religious conflicts", "Climate change"], answer: "Rise of maritime trade routes" },
        { id: "q8", kind: "gap", text: "Caravanserais included elaborate water ____ systems.", answer: "storage", explanation: "water storage systems" },
        { id: "q9", kind: "tfng", text: "The Silk Road linked China with the Mediterranean world.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Explicitly stated." },
        { id: "q10", kind: "gap", text: "The Silk Road began around ____ BCE", answer: "130", explanation: "130 BCE" },
        { id: "q11", kind: "tfng", text: "Mongol merchants invented the caravanserai system.", answer: "Not Given", options: ["True", "False", "Not Given"], explanation: "Origin not specified." },
        { id: "q12", kind: "gap", text: "Decline began following fragmentation of the ____ Empire.", answer: "Mongol", explanation: "Mongol Empire" },
        { id: "q13", kind: "mcq", text: "What century saw the beginning of the Silk Road's decline?", options: ["13th", "14th", "15th", "16th"], answer: "15th" }
      ]
    },
    {
      id: "m2-r-p2",
      title: "The Science of Sleep and Memory Consolidation",
      text: "Sleep is far more than a passive state of rest; it is an active neurological process essential for memory consolidation and learning. During the different sleep stages, the brain reorganizes and strengthens neural connections formed during waking hours. Non-rapid eye movement (NREM) sleep is particularly crucial for declarative memory – facts and events – while rapid eye movement (REM) sleep supports procedural memory and emotional processing.\n\nResearchers at major universities have demonstrated through EEG monitoring that specific brain wave patterns, called sleep spindles, correlate directly with memory retention performance. Chronic sleep deprivation reduces hippocampal activity by approximately 40 percent, severely impairing the formation of new memories.",
      questions: [
        { id: "q14", kind: "tfng", text: "Sleep is primarily a passive state of rest.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q15", kind: "tfng", text: "NREM sleep supports declarative memory.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q16", kind: "gap", text: "REM sleep supports procedural memory and ____ processing.", answer: "emotional" },
        { id: "q17", kind: "gap", text: "Specific brain wave patterns are called sleep ____", answer: "spindles" },
        { id: "q18", kind: "tfng", text: "Sleep spindles have no connection to memory retention.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q19", kind: "mcq", text: "Which technology monitors brain wave patterns during sleep?", options: ["MRI", "CT scan", "EEG", "Ultrasound"], answer: "EEG" },
        { id: "q20", kind: "gap", text: "Sleep deprivation reduces hippocampal activity by about ____ percent.", answer: "40" },
        { id: "q21", kind: "tfng", text: "Sleep spindles correlate with memory retention performance.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q22", kind: "mcq", text: "Which type of memory does NREM sleep primarily consolidate?", options: ["Procedural memory", "Declarative memory", "Muscle memory", "Sensory memory"], answer: "Declarative memory" },
        { id: "q23", kind: "gap", text: "The brain reorganizes neural ____ during sleep.", answer: "connections" },
        { id: "q24", kind: "tfng", text: "Caffeine is the most effective way to replace lost sleep.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q25", kind: "gap", text: "Declarative memory involves facts and ____", answer: "events" },
        { id: "q26", kind: "mcq", text: "What is the effect of chronic sleep deprivation?", options: ["Enhanced memory", "Impaired memory formation", "Faster learning", "Better focus"], answer: "Impaired memory formation" }
      ]
    },
    {
      id: "m2-r-p3",
      title: "The Rise of Circular Economy Models",
      text: "The traditional linear economy – based on 'take, make, dispose' – is being challenged by the circular economy, which aims to eliminate waste through continuous resource circulation. In this model, products are designed for durability, reuse, remanufacturing, and recycling. Companies adopting circular practices report significant cost reductions and new revenue streams from previously discarded materials.\n\nEuropean Union legislation has pioneered mandatory circular design requirements, with product passports tracking material composition throughout the lifecycle. Studies estimate that transitioning to a circular economy could generate 700,000 new jobs across Europe by 2030. However, consumer behavior remains a significant barrier, as throwaway culture persists in many developed markets.",
      questions: [
        { id: "q27", kind: "tfng", text: "The circular economy aims to eliminate waste.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q28", kind: "gap", text: "The traditional linear economy is based on take, make, and ____", answer: "dispose" },
        { id: "q29", kind: "mcq", text: "What are products designed for in a circular economy?", options: ["Short lifespan", "Durability, reuse, and recycling", "Export only", "Luxury markets"], answer: "Durability, reuse, and recycling" },
        { id: "q30", kind: "gap", text: "Transitioning could generate ____ new jobs across Europe by 2030.", answer: "700000" },
        { id: "q31", kind: "tfng", text: "The circular economy only benefits large corporations.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q32", kind: "gap", text: "Product ____ track material composition throughout lifecycle.", answer: "passports" },
        { id: "q33", kind: "tfng", text: "EU legislation has pioneered mandatory circular design requirements.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q34", kind: "mcq", text: "What is a significant barrier to circular economy adoption?", options: ["High taxes", "Consumer throwaway culture", "Lack of raw materials", "Government opposition"], answer: "Consumer throwaway culture" },
        { id: "q35", kind: "gap", text: "Companies report new ____ streams from discarded materials.", answer: "revenue" },
        { id: "q36", kind: "tfng", text: "Developed markets have fully abandoned throwaway culture.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q37", kind: "gap", text: "The circular economy encourages continuous resource ____", answer: "circulation" },
        { id: "q38", kind: "mcq", text: "What region has pioneered circular design legislation?", options: ["North America", "European Union", "East Asia", "Latin America"], answer: "European Union" },
        { id: "q39", kind: "tfng", text: "Companies adopting circular practices report cost reductions.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q40", kind: "gap", text: "The traditional economy is called the ____ economy.", answer: "linear" }
      ]
    }
  ]
};