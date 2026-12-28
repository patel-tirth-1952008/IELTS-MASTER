export default {
  id: "mock-7-reading",
  title: "Mock Test 7 - Reading (Academic Passages)",
  type: "reading",
  difficulty: "academic",
  durationMin: 60,
  questions: 40,
  passages: [
    {
      id: "m7-r-p1",
      title: "The Legacy of the Library of Alexandria",
      text: "The Library of Alexandria, founded in the 3rd century BCE under Ptolemy I, stood as the ancient world's greatest center of learning. At its peak, the library reportedly housed over 400,000 scrolls containing works from across the Mediterranean, Mesopotamia, and the Indian subcontinent. Scholars received state funding to translate, copy, and compose new works, making Alexandria a magnet for intellectuals.\n\nThe library's gradual destruction occurred over several centuries, with contributing events including Julius Caesar's accidental fire in 48 BCE and subsequent political and religious conflicts. The loss of the library represents one of history's greatest cultural catastrophes, with countless irreplaceable works vanishing forever. Modern Alexandria houses the Bibliotheca Alexandrina, opened in 2002, as a symbolic revival of this ancient institution.",
      questions: [
        { id: "q1", kind: "tfng", text: "The Library of Alexandria was founded in the 3rd century BCE.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Stated explicitly." },
        { id: "q2", kind: "tfng", text: "The library contained 500,000 scrolls at its peak.", answer: "Not Given", options: ["True", "False", "Not Given"], explanation: "The passage says the library held over 400,000 scrolls. It does not give an exact figure." },
        { id: "q3", kind: "tfng", text: "Egyptian scholars outnumbered foreign scholars at the library.", answer: "Not Given", options: ["True", "False", "Not Given"], explanation: "Not discussed." },
        { id: "q4", kind: "gap", text: "The library was founded under ____ I.", answer: "Ptolemy", explanation: "Ptolemy I" },
        { id: "q5", kind: "gap", text: "The modern revival is called the Bibliotheca ____", answer: "Alexandrina", explanation: "Bibliotheca Alexandrina" },
        { id: "q6", kind: "tfng", text: "Scholars received state funding at the library.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Stated explicitly." },
        { id: "q7", kind: "mcq", text: "Which event contributed to the library's destruction?", options: ["Napoleon's invasion", "Caesar's accidental fire", "World War I", "The Black Death"], answer: "Caesar's accidental fire" },
        { id: "q8", kind: "gap", text: "The Bibliotheca Alexandrina opened in ____", answer: "2002", explanation: "2002" },
        { id: "q9", kind: "tfng", text: "The library destruction happened in a single catastrophic event.", answer: "False", options: ["True", "False", "Not Given"], explanation: "Occurred over several centuries." },
        { id: "q10", kind: "gap", text: "Caesar's fire occurred in ____ BCE.", answer: "48", explanation: "48 BCE" },
        { id: "q11", kind: "tfng", text: "Works came from the Mediterranean, Mesopotamia, and India.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Stated explicitly." },
        { id: "q12", kind: "gap", text: "Scholars translated, copied, and composed new ____", answer: "works", explanation: "new works" },
        { id: "q13", kind: "mcq", text: "What made Alexandria a magnet for intellectuals?", options: ["Religious diversity", "State funding for scholars", "Military protection", "Trade opportunities"], answer: "State funding for scholars" }
      ]
    },
    {
      id: "m7-r-p2",
      title: "Mindfulness Meditation and Mental Health",
      text: "Mindfulness meditation, rooted in ancient Buddhist traditions, has gained scientific recognition as an effective intervention for various mental health conditions. Clinical studies demonstrate that regular practice can reduce symptoms of anxiety and depression by approximately 30 percent, comparable to some pharmaceutical interventions without the associated side effects.\n\nNeuroimaging research has revealed that experienced meditators show increased gray matter density in brain regions associated with attention, emotional regulation, and self-awareness. The amygdala, responsible for stress responses, exhibits reduced activity in regular practitioners. Mindfulness-Based Stress Reduction (MBSR), an eight-week program developed by Jon Kabat-Zinn in 1979, has become a widely adopted protocol integrated into healthcare systems across more than 30 countries.",
      questions: [
        { id: "q14", kind: "tfng", text: "Mindfulness meditation originated in Buddhist traditions.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q15", kind: "tfng", text: "Meditation can reduce anxiety symptoms by about 30 percent.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q16", kind: "gap", text: "Experienced meditators show increased gray matter in regions for attention and ____ regulation.", answer: "emotional" },
        { id: "q17", kind: "gap", text: "The ____ shows reduced activity in regular practitioners.", answer: "amygdala" },
        { id: "q18", kind: "tfng", text: "Jon Kabat-Zinn developed MBSR in 1989.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q19", kind: "mcq", text: "How long is the MBSR program?", options: ["Four weeks", "Eight weeks", "Twelve weeks", "Six months"], answer: "Eight weeks" },
        { id: "q20", kind: "gap", text: "MBSR has been adopted in more than ____ countries.", answer: "30" },
        { id: "q21", kind: "tfng", text: "Meditation has fewer side effects than some medications.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q22", kind: "mcq", text: "What is reduced in regular meditation practitioners' brains?", options: ["Overall brain size", "Amygdala activity", "Memory function", "Visual processing"], answer: "Amygdala activity" },
        { id: "q23", kind: "gap", text: "MBSR was developed by Jon ____", answer: "Kabat-Zinn" },
        { id: "q24", kind: "tfng", text: "Mindfulness completely replaces all medications.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q25", kind: "gap", text: "The amygdala is responsible for stress ____", answer: "responses" },
        { id: "q26", kind: "mcq", text: "What type of research revealed meditation's brain effects?", options: ["Behavioral surveys", "Neuroimaging research", "Blood tests", "Hearing tests"], answer: "Neuroimaging research" }
      ]
    },
    {
      id: "m7-r-p3",
      title: "The Economics of Streaming Services",
      text: "The global streaming entertainment market, valued at over $500 billion in 2023, has fundamentally transformed media consumption patterns. Subscription-based platforms have displaced traditional cable television, with industry leaders investing billions annually in original content production. Netflix alone invested approximately $17 billion in content development in 2023.\n\nDespite rapid growth, the industry faces increasing challenges. Subscriber acquisition costs have risen as markets reach saturation, while content fatigue leads customers to cycle between services. The emergence of ad-supported tiers represents an attempt to capture price-sensitive consumers. Industry analysts predict consolidation ahead, with smaller platforms likely to merge or be acquired by larger competitors seeking scale advantages and bargaining power with content creators.",
      questions: [
        { id: "q27", kind: "tfng", text: "The streaming market was valued over $500 billion in 2023.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q28", kind: "gap", text: "Netflix invested approximately $____ billion in content in 2023.", answer: "17" },
        { id: "q29", kind: "mcq", text: "What has displaced traditional cable television?", options: ["Streaming subscription platforms", "Movie theaters", "Radio broadcasts", "Public libraries"], answer: "Streaming subscription platforms" },
        { id: "q30", kind: "gap", text: "Ad-supported tiers aim to capture price-____ consumers.", answer: "sensitive" },
        { id: "q31", kind: "tfng", text: "Subscriber acquisition costs have decreased recently.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q32", kind: "gap", text: "Content ____ leads customers to cycle between services.", answer: "fatigue" },
        { id: "q33", kind: "tfng", text: "Industry analysts predict consolidation in the future.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q34", kind: "mcq", text: "What advantages do larger platforms seek?", options: ["Government subsidies", "Scale advantages and bargaining power", "Smaller audiences", "Reduced content"], answer: "Scale advantages and bargaining power" },
        { id: "q35", kind: "gap", text: "Markets are reaching ____", answer: "saturation" },
        { id: "q36", kind: "tfng", text: "Streaming services are more profitable than cable TV.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q37", kind: "gap", text: "Smaller platforms will likely merge or be ____", answer: "acquired" },
        { id: "q38", kind: "mcq", text: "What represents the industry attempt to attract budget-conscious viewers?", options: ["Price increases", "Ad-supported tiers", "Exclusive sports", "Premium pricing"], answer: "Ad-supported tiers" },
        { id: "q39", kind: "tfng", text: "Original content production requires billions of dollars in investment.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q40", kind: "gap", text: "Streaming has transformed media ____ patterns.", answer: "consumption" }
      ]
    }
  ]
};