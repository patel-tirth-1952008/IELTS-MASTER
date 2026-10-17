export default {
  id: "mock-9-reading",
  title: "Mock Test 9 - Reading (Academic Passages)",
  type: "reading",
  difficulty: "academic",
  durationMin: 60,
  questions: 40,
  passages: [
    {
      id: "m9-r-p1",
      title: "The Mystery of Stonehenge",
      text: "Stonehenge, located on Salisbury Plain in Wiltshire, England, is one of the world's most famous prehistoric monuments. Built in several construction phases between 3000 BCE and 2000 BCE, this circular arrangement of massive standing stones continues to puzzle archaeologists. The largest sarsen stones weigh up to 25 tons, while the smaller bluestones were transported approximately 240 kilometers from the Preseli Hills in Wales.\n\nTheories about Stonehenge's purpose range from astronomical observatory to religious ceremonial site to ancient healing center. The monument's alignment with the summer and winter solstices suggests sophisticated astronomical knowledge among its Neolithic builders. Recent discoveries of large settlement sites nearby indicate that Stonehenge was part of a complex ritual landscape rather than an isolated monument.",
      questions: [
        { id: "q1", kind: "tfng", text: "Stonehenge is located in Scotland.", answer: "False", options: ["True", "False", "Not Given"], explanation: "Located in England." },
        { id: "q2", kind: "tfng", text: "The monument was built in a single construction phase.", answer: "False", options: ["True", "False", "Not Given"], explanation: "Built in several phases." },
        { id: "q3", kind: "tfng", text: "Stonehenge was built using slave labor.", answer: "Not Given", options: ["True", "False", "Not Given"], explanation: "Labor source not discussed." },
        { id: "q4", kind: "gap", text: "The largest sarsen stones weigh up to ____ tons.", answer: "25", explanation: "25 tons" },
        { id: "q5", kind: "gap", text: "Bluestones were transported from the ____ Hills in Wales.", answer: "Preseli", explanation: "Preseli Hills" },
        { id: "q6", kind: "tfng", text: "The monument aligns with summer and winter solstices.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Stated explicitly." },
        { id: "q7", kind: "mcq", text: "Where is Stonehenge located?", options: ["Yorkshire", "Salisbury Plain, Wiltshire", "Cornwall", "Kent"], answer: "Salisbury Plain, Wiltshire" },
        { id: "q8", kind: "gap", text: "Bluestones were transported approximately ____ kilometers.", answer: "240", explanation: "240 km" },
        { id: "q9", kind: "tfng", text: "Stonehenge may have been part of a complex ritual landscape.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Recent discoveries suggest this." },
        { id: "q10", kind: "gap", text: "Construction phases occurred between 3000 BCE and ____ BCE.", answer: "2000", explanation: "2000 BCE" },
        { id: "q11", kind: "tfng", text: "The builders had no astronomical knowledge.", answer: "False", options: ["True", "False", "Not Given"], explanation: "Alignment suggests they did." },
        { id: "q12", kind: "gap", text: "Theories suggest Stonehenge may have been a ____ center.", answer: "healing", explanation: "healing center" },
        { id: "q13", kind: "mcq", text: "What era were Stonehenge's builders from?", options: ["Roman", "Neolithic", "Medieval", "Bronze Age only"], answer: "Neolithic" }
      ]
    },
    {
      id: "m9-r-p2",
      title: "Gene Editing with CRISPR Technology",
      text: "CRISPR-Cas9 technology, discovered in 2012 by Jennifer Doudna and Emmanuelle Charpentier, has revolutionized genetic research by enabling precise modifications of DNA sequences in living organisms. This molecular tool, derived from bacterial immune systems, functions like molecular scissors, cutting DNA at specific locations where researchers can insert, delete, or modify genes.\n\nMedical applications include potential treatments for sickle cell disease, cystic fibrosis, and inherited forms of blindness. The first CRISPR-based therapy received regulatory approval in 2023 for sickle cell disease. However, the technology raises profound ethical questions, particularly regarding germline editing that would alter DNA passed to future generations. International scientific communities have called for a global moratorium on heritable genome editing until safety and ethical frameworks are established.",
      questions: [
        { id: "q14", kind: "tfng", text: "CRISPR-Cas9 was discovered in 2012.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q15", kind: "tfng", text: "CRISPR technology comes from fungal immune systems.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q16", kind: "gap", text: "CRISPR was discovered by Doudna and ____", answer: "Charpentier" },
        { id: "q17", kind: "gap", text: "CRISPR functions like molecular ____", answer: "scissors" },
        { id: "q18", kind: "tfng", text: "The first CRISPR therapy was approved in 2023 for sickle cell disease.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q19", kind: "mcq", text: "What diseases could potentially be treated with CRISPR?", options: ["Only cancer", "Sickle cell, cystic fibrosis, and inherited blindness", "Common cold", "Seasonal flu"], answer: "Sickle cell, cystic fibrosis, and inherited blindness" },
        { id: "q20", kind: "gap", text: "A global ____ has been called for on heritable genome editing.", answer: "moratorium" },
        { id: "q21", kind: "tfng", text: "Germline editing passes DNA changes to future generations.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q22", kind: "mcq", text: "What raises profound ethical questions?", options: ["Agricultural CRISPR use", "Germline editing", "Medical research funding", "Patent disputes"], answer: "Germline editing" },
        { id: "q23", kind: "gap", text: "CRISPR cuts DNA at ____ locations.", answer: "specific" },
        { id: "q24", kind: "tfng", text: "CRISPR is now the only genetic engineering technology available.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q25", kind: "gap", text: "Researchers can insert, delete, or modify ____", answer: "genes" },
        { id: "q26", kind: "mcq", text: "Where does CRISPR technology originate from?", options: ["Plant cells", "Bacterial immune systems", "Mammalian neurons", "Viral replication"], answer: "Bacterial immune systems" }
      ]
    },
    {
      id: "m9-r-p3",
      title: "The Impact of Social Media on Journalism",
      text: "Social media platforms have fundamentally disrupted traditional journalism, transforming both news production and consumption. Approximately 50 percent of adults globally now receive news primarily through social media feeds, bypassing traditional media gatekeepers. This shift has democratized information distribution but introduced significant challenges regarding accuracy and verification.\n\nThe speed of social media information sharing often outpaces fact-checking capabilities, enabling misinformation to spread rapidly. Studies indicate that false news stories spread six times faster than factual ones on major platforms. Journalism organizations have responded by establishing dedicated fact-checking teams and developing verification tools. Simultaneously, independent journalists leverage social media to build direct audiences, bypassing traditional publication structures and sometimes earning higher revenues through subscriber-supported platforms like Substack.",
      questions: [
        { id: "q27", kind: "tfng", text: "About 50 percent of adults globally get news through social media.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q28", kind: "gap", text: "False news stories spread ____ times faster than factual ones.", answer: "six" },
        { id: "q29", kind: "mcq", text: "What have journalism organizations established in response?", options: ["Protest groups", "Dedicated fact-checking teams", "Social media bans", "Government partnerships"], answer: "Dedicated fact-checking teams" },
        { id: "q30", kind: "gap", text: "Independent journalists use platforms like ____", answer: "Substack" },
        { id: "q31", kind: "tfng", text: "Social media has eliminated misinformation.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q32", kind: "gap", text: "Social media has democratized information ____", answer: "distribution" },
        { id: "q33", kind: "tfng", text: "Independent journalists can earn higher revenues on subscription platforms.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q34", kind: "mcq", text: "What challenge has been introduced?", options: ["Printing costs", "Accuracy and verification", "Interview scheduling", "Advertising restrictions"], answer: "Accuracy and verification" },
        { id: "q35", kind: "gap", text: "Information sharing speed outpaces ____ capabilities.", answer: "fact-checking" },
        { id: "q36", kind: "tfng", text: "Traditional newspapers have doubled their readership.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q37", kind: "gap", text: "Users bypass traditional media ____", answer: "gatekeepers" },
        { id: "q38", kind: "mcq", text: "How has social media transformed journalism?", options: ["It has made journalism obsolete", "Both news production and consumption", "Only advertising methods", "Office locations"], answer: "Both news production and consumption" },
        { id: "q39", kind: "tfng", text: "Journalism organizations develop verification tools.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q40", kind: "gap", text: "Journalists can build direct ____ through social media.", answer: "audiences" }
      ]
    }
  ]
};