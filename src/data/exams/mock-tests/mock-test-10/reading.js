export default {
  id: "mock-10-reading",
  title: "Mock Test 10 - Reading (Academic Passages)",
  type: "reading",
  difficulty: "academic",
  durationMin: 60,
  questions: 40,
  passages: [
    {
      id: "m10-r-p1",
      title: "The Industrial Revolution's Transformation of Society",
      text: "The Industrial Revolution, beginning in Britain around 1760, fundamentally transformed human society through mechanization, mass production, and urbanization. Steam power, pioneered by James Watt's improved engine design in 1769, enabled factories to operate independently of water sources and dramatically increased production capacity. Textile manufacturing led this transformation, with innovations like the spinning jenny and power loom revolutionizing cloth production.\n\nSocial consequences were profound and often brutal. Rural populations migrated to industrial cities in massive numbers, creating overcrowded slums with inadequate sanitation. Child labor was widespread, with children as young as 6 working 14-hour shifts in dangerous conditions. The Factory Acts, beginning with legislation in 1833, gradually introduced workplace regulations and limited child labor, representing early steps toward modern labor rights.",
      questions: [
        { id: "q1", kind: "tfng", text: "The Industrial Revolution began in Britain around 1760.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Stated explicitly." },
        { id: "q2", kind: "tfng", text: "James Watt invented the first steam engine.", answer: "False", options: ["True", "False", "Not Given"], explanation: "He improved the design." },
        { id: "q3", kind: "tfng", text: "The Industrial Revolution began in France.", answer: "False", options: ["True", "False", "Not Given"], explanation: "Began in Britain." },
        { id: "q4", kind: "gap", text: "James Watt improved the steam engine design in ____", answer: "1769", explanation: "1769" },
        { id: "q5", kind: "gap", text: "Children as young as ____ worked 14-hour shifts.", answer: "6", explanation: "Age 6" },
        { id: "q6", kind: "tfng", text: "Steam power freed factories from water source dependency.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Stated explicitly." },
        { id: "q7", kind: "mcq", text: "Which industry led the Industrial Revolution's transformation?", options: ["Steel manufacturing", "Textile manufacturing", "Coal mining", "Shipbuilding"], answer: "Textile manufacturing" },
        { id: "q8", kind: "gap", text: "The Factory Acts began with legislation in ____", answer: "1833", explanation: "1833" },
        { id: "q9", kind: "tfng", text: "Industrial cities had excellent sanitation systems.", answer: "False", options: ["True", "False", "Not Given"], explanation: "Had inadequate sanitation." },
        { id: "q10", kind: "gap", text: "The spinning jenny revolutionized ____ production.", answer: "cloth", explanation: "cloth production" },
        { id: "q11", kind: "tfng", text: "The Industrial Revolution created modern labor rights immediately.", answer: "False", options: ["True", "False", "Not Given"], explanation: "Represented early steps toward them." },
        { id: "q12", kind: "gap", text: "Rural populations migrated to industrial ____", answer: "cities", explanation: "cities" },
        { id: "q13", kind: "mcq", text: "What enabled factories to operate independently of water sources?", options: ["Electricity", "Steam power", "Wind power", "Hand labor"], answer: "Steam power" }
      ]
    },
    {
      id: "m10-r-p2",
      title: "The Threat of Antibiotic Resistance",
      text: "Antibiotic resistance represents one of the most serious global health threats of the 21st century, with an estimated 1.27 million deaths directly attributable to resistant bacteria in 2019. The misuse and overuse of antibiotics in both human medicine and agriculture have accelerated the evolution of resistant bacterial strains, rendering previously treatable infections potentially lethal.\n\nAgricultural use accounts for approximately 70 percent of global antibiotic consumption, primarily for growth promotion and disease prevention in livestock. The World Health Organization has identified 12 priority pathogens requiring urgent new treatments. However, pharmaceutical companies have reduced antibiotic development investment because these drugs offer poor commercial returns compared to medications for chronic conditions. Alternative strategies including bacteriophage therapy, antimicrobial peptides, and vaccines against bacterial infections are being actively researched.",
      questions: [
        { id: "q14", kind: "tfng", text: "Resistant bacteria caused 1.27 million deaths in 2019.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q15", kind: "tfng", text: "Agriculture accounts for 50 percent of global antibiotic consumption.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q16", kind: "gap", text: "WHO identified ____ priority pathogens requiring urgent treatments.", answer: "12" },
        { id: "q17", kind: "gap", text: "Agricultural use accounts for approximately ____ percent of global antibiotic consumption.", answer: "70" },
        { id: "q18", kind: "tfng", text: "Antibiotic development offers poor commercial returns.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q19", kind: "mcq", text: "What is one alternative strategy being researched?", options: ["Herbal medicines only", "Bacteriophage therapy", "Prayer healing", "Traditional surgery"], answer: "Bacteriophage therapy" },
        { id: "q20", kind: "gap", text: "Antibiotics in livestock are used for growth promotion and disease ____", answer: "prevention" },
        { id: "q21", kind: "tfng", text: "Pharmaceutical companies have increased antibiotic development.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q22", kind: "mcq", text: "Why have companies reduced antibiotic development?", options: ["Government bans", "Poor commercial returns", "Scientific impossibility", "Religious opposition"], answer: "Poor commercial returns" },
        { id: "q23", kind: "gap", text: "Antimicrobial ____ are being actively researched.", answer: "peptides" },
        { id: "q24", kind: "tfng", text: "All resistant infections are now treatable.", answer: "False", options: ["True", "False", "Not Given"], explanation: "The passage describes infections that existing drugs can no longer treat." },
        { id: "q25", kind: "gap", text: "Misuse and overuse of antibiotics accelerate ____ of resistant strains.", answer: "evolution" },
        { id: "q26", kind: "mcq", text: "What is antibiotic resistance considered?", options: ["A minor concern", "One of the most serious global health threats", "A beneficial development", "A natural phenomenon only"], answer: "One of the most serious global health threats" }
      ]
    },
    {
      id: "m10-r-p3",
      title: "The Rise of Cryptocurrency and Blockchain Technology",
      text: "Cryptocurrency and blockchain technology have emerged as transformative forces in global finance since Bitcoin's launch in 2009. Blockchain, the underlying technology, is a distributed digital ledger that records transactions across multiple computers, making it extremely difficult to alter historical records. This decentralized approach eliminates the need for intermediaries like traditional banks for certain transactions.\n\nThe cryptocurrency market reached a peak valuation of $3 trillion in November 2021 before significant corrections exposed vulnerabilities. Energy consumption remains a major concern; Bitcoin's annual electricity usage exceeds that of entire countries like Argentina. Beyond currencies, blockchain applications include supply chain tracking, digital identity verification, and smart contracts that execute automatically when conditions are met. Governments worldwide are developing central bank digital currencies (CBDCs), with China's digital yuan already in widespread testing.",
      questions: [
        { id: "q27", kind: "tfng", text: "Bitcoin was launched in 2009.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q28", kind: "gap", text: "Blockchain is a distributed digital ____", answer: "ledger" },
        { id: "q29", kind: "mcq", text: "What was the cryptocurrency market's peak valuation in November 2021?", options: ["$1 trillion", "$2 trillion", "$3 trillion", "$5 trillion"], answer: "$3 trillion" },
        { id: "q30", kind: "gap", text: "Bitcoin's annual electricity usage exceeds that of countries like ____", answer: "Argentina" },
        { id: "q31", kind: "tfng", text: "Smart contracts execute automatically when conditions are met.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q32", kind: "gap", text: "Governments are developing central bank ____ currencies.", answer: "digital" },
        { id: "q33", kind: "tfng", text: "China's digital yuan is in widespread testing.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q34", kind: "mcq", text: "What is a major concern about cryptocurrency?", options: ["Low adoption", "Energy consumption", "Too few transactions", "Simple technology"], answer: "Energy consumption" },
        { id: "q35", kind: "gap", text: "Blockchain applications include supply chain ____", answer: "tracking" },
        { id: "q36", kind: "tfng", text: "Bitcoin has replaced all traditional currencies.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q37", kind: "gap", text: "The decentralized approach eliminates the need for ____", answer: "intermediaries" },
        { id: "q38", kind: "mcq", text: "What does blockchain record?", options: ["Only user names", "Transactions across multiple computers", "Weather patterns", "Music files"], answer: "Transactions across multiple computers" },
        { id: "q39", kind: "tfng", text: "Blockchain makes historical records easy to alter.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q40", kind: "gap", text: "CBDCs stands for central bank digital ____", answer: "currencies" }
      ]
    }
  ]
};