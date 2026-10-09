const readingTest19 = {
  id: "reading-test-19",
  type: "reading",
  title: "Academic Reading — Practice Test 19",
  description: "3 passages · 40 questions · 60 minutes. Full-length IELTS Academic Reading simulation.",
  durationMin: 60,
  questions: 40,
  difficulty: "Medium",
  passages: [
    {
      id: "passage-1",
      title: "Passage 1 — Ancient Irrigation Systems",
      content: `Paragraph A
The emergence of complex agrarian societies in arid regions was historically contingent upon human mastery of hydraulic engineering. In low-rainfall river valleys such as the Tigris-Euphrates in Mesopotamia, the Nile in Egypt, and the Indus in South Asia, ancient civilizations constructed sophisticated canal networks to store, divert, and manage floodwaters. Archaeology shows that effective water management was not merely a technological achievement, but a foundational driver of centralized political governance and social stratification.

Paragraph B
In ancient Mesopotamia, where rainfall was insufficient for rain-fed agriculture, farmers engineered intricate gravity-fed canal systems fed by the Euphrates River. Silt deposition presented a constant maintenance challenge; river waters carried heavy loads of alluvial silt that quickly clogged canal channels. Communities organized large labor corvées to dredge silt annually. However, prolonged irrigation in hot climates led to secondary salinization: high evaporation rates pulled mineral salts up into surface soils, eventually rendering agricultural fields sterile and contributing to the decline of Sumerian city-states.

Paragraph C
Conversely, ancient Egyptian agriculture relied on a unique natural rhythm known as basin irrigation. Annual summer floods of the Nile River inundated low-lying floodplains, depositing nutrient-rich silt while naturally flushing out accumulated salts. Egyptian farmers constructed earthen dikes to trap floodwaters on agricultural plots for 40 to 60 days before draining water back into the river. This sustainable system maintained soil fertility for thousands of years without causing destructive soil salinization.

Paragraph D
In arid mountain environments like the Arabian Peninsula and Persia, ancient engineers created underground aqueduct systems known as qanats (or aflaj). Developed around 1000 BCE, a qanat consists of a gently sloping subterranean tunnel tapped into a mountain aquifer. Because the water flows underground, evaporative loss is nearly zero over long distances. Qanats required extraordinary surveying precision to maintain consistent gradients, supplying desert oases with continuous fresh water for centuries.`,
      questions: [
        { id: "r19q1", type: "truefalse", text: "Ancient water management systems contributed to political centralization.", answer: "TRUE", explanation: "Paragraph A states water management was a foundational driver of centralized political governance." },
        { id: "r19q2", type: "truefalse", text: "Mesopotamian canals were elevated using high-pressure steam pumps.", answer: "FALSE", explanation: "Paragraph B states Mesopotamia used gravity-fed canal systems long before steam power." },
        { id: "r19q3", type: "truefalse", text: "High evaporation rates in Mesopotamia led to soil salinization.", answer: "TRUE", explanation: "Paragraph B notes evaporation pulled mineral salts into surface soils." },
        { id: "r19q4", type: "truefalse", text: "Egyptian basin irrigation destroyed soil fertility within two decades.", answer: "FALSE", explanation: "Paragraph C states Egypt's basin irrigation maintained soil fertility for thousands of years." },
        { id: "r19q5", type: "truefalse", text: "Qanats carry water through exposed open-air concrete trenches.", answer: "FALSE", explanation: "Paragraph D states qanats are subterranean (underground) tunnels." },
        { id: "r19q6", type: "mcq", text: "Which paragraph discusses underground qanat technology in desert regions?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph D", explanation: "Paragraph D covers qanats/aflaj and underground mountain aquifers." },
        { id: "r19q7", type: "mcq", text: "Which paragraph contrasts sustainable Egyptian basin irrigation?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph C", explanation: "Paragraph C explains Egyptian basin irrigation and salt flushing." },
        { id: "r19q8", type: "mcq", text: "Which paragraph details Mesopotamian silt dredging and soil salinization?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph B", explanation: "Paragraph B details Euphrates gravity canals and salinization." },
        { id: "r19q9", type: "mcq", text: "Which paragraph introduces ancient hydraulic engineering and governance?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph A", explanation: "Paragraph A introduces water management and governance across civilizations." },
        { id: "r19q10", type: "shortanswer", text: "What sediment clogged Mesopotamian canal channels annually?", answer: "silt", explanation: "Paragraph B notes river waters carried heavy loads of alluvial silt." },
        { id: "r19q11", type: "shortanswer", text: "How many days did Egyptian farmers trap floodwaters in fields during basin irrigation?", answer: ["40 to 60", "40-60"], explanation: "Paragraph C specifies 40 to 60 days." },
        { id: "r19q12", type: "shortanswer", text: "What subterranean source provides fresh water to a qanat?", answer: ["aquifer", "mountain aquifer"], explanation: "Paragraph D specifies tapping into a mountain aquifer." },
        { id: "r19q13", type: "shortanswer", text: "Around what year BCE was qanat aqueduct technology developed?", answer: ["1000 BCE", "1000"], explanation: "Paragraph D mentions around 1000 BCE." }
      ]
    },
    {
      id: "passage-2",
      title: "Passage 2 — Synthetic Biology & Enzymes",
      content: `Paragraph A
Synthetic biology represents a monumental shift in bioengineering, moving beyond simple genetic modification toward designing and constructing novel biological components not found in nature. At the forefront of this biotechnology revolution is the computational design of artificial enzymes. Enzymes are biological catalysts composed of amino acid chains folded into intricate three-dimensional structures. By engineering synthetic enzymes from scratch, computational biochemists can accelerate chemical reactions that natural evolution never produced.

Paragraph B
Traditional enzyme engineering relied on directed evolution—a laboratory process imitating natural selection through iterative rounds of random mutagenesis and selection. However, computational enzyme design uses software platforms like Rosetta to model atom-level interactions within an enzyme's active site. Scientists calculate energy landscapes to design catalytic centers capable of stabilizing transition states for targeted chemical substrates, creating bespoke catalysts for industrial applications.

Paragraph C
A major breakthrough in artificial enzyme application involves plastic biorecycling. Polyethylene terephthalate (PET) is a ubiquitous synthetic polymer that persists in landfills for centuries. In 2016, researchers discovered a natural bacterium, Ideonella sakaiensis, capable of degrading PET using an enzyme named PETase. Bioengineers subsequently mutated PETase using computational modeling to create "FAST-PETase" (Functional, Active, Stable, and Tolerant PETase), an engineered variant capable of breaking down post-consumer plastic bottles into raw monomeric building blocks within hours at moderate temperatures.

Paragraph D
Beyond environmental remediation, synthetic enzymes hold immense potential for pharmaceutical manufacturing and bioenergy. Custom enzymes can synthesize complex drug molecules with 100% enantiomeric purity, eliminating toxic chemical byproducts common in conventional organic synthesis. Nevertheless, ethical and regulatory framework challenges persist. Critics emphasize the potential risk of uncontained synthetic organisms disrupting native ecosystems, calling for robust biological safety locks such as artificial nucleic acids (XNA) that prevent engineered organisms from surviving outside laboratory environments.`,
      questions: [
        { id: "r19q14", type: "mcq", text: "Synthetic biology differs from traditional genetic modification because it:", options: ["Relies exclusively on plants rather than bacteria", "Designs brand new biological components not found in natural evolution", "Uses natural sunlight instead of chemical energy", "Avoids using computer software completely"], answer: "Designs brand new biological components not found in natural evolution", explanation: "Paragraph A states synthetic biology constructs novel components not found in nature." },
        { id: "r19q15", type: "mcq", text: "How does computational enzyme software like Rosetta design catalysts?", options: ["By physically boiling proteins in test tubes", "By modeling atomic interactions to stabilize transition states", "By extracting enzymes from deep-sea squids", "By cross-breeding domestic livestock species"], answer: "By modeling atomic interactions to stabilize transition states", explanation: "Paragraph B explains computational platforms model atom-level interactions." },
        { id: "r19q16", type: "mcq", text: "What makes FAST-PETase superior to natural PETase?", options: ["It requires boiling water above 200°C to operate", "It breaks down PET plastics into monomers in hours at moderate temperatures", "It converts plastic directly into edible sugar", "It lasts for thousands of years without degrading"], answer: "It breaks down PET plastics into monomers in hours at moderate temperatures", explanation: "Paragraph C notes FAST-PETase breaks down plastic bottles within hours." },
        { id: "r19q17", type: "mcq", text: "Which bacterium discovered in 2016 is capable of breaking down PET plastic naturally?", options: ["Ideonella sakaiensis", "FAST-PETase", "Rosetta"], answer: "Ideonella sakaiensis", explanation: "Paragraph C names Ideonella sakaiensis as the natural bacterium." },
        { id: "r19q18", type: "mcq", text: "Which engineered enzyme variant rapidly degrades post-consumer PET bottles?", options: ["Ideonella sakaiensis", "FAST-PETase", "Rosetta"], answer: "FAST-PETase", explanation: "Paragraph C describes FAST-PETase as the engineered enzyme variant." },
        { id: "r19q19", type: "mcq", text: "Which software platform models atom-level interactions in enzyme active sites?", options: ["Ideonella sakaiensis", "FAST-PETase", "Rosetta"], answer: "Rosetta", explanation: "Paragraph B cites Rosetta as software modeling atomic interactions." },
        { id: "r19q20", type: "truefalse", text: "Traditional enzyme engineering relied on directed evolution with random mutagenesis.", answer: "TRUE", explanation: "Paragraph B confirms traditional methods used directed evolution." },
        { id: "r19q21", type: "truefalse", text: "FAST-PETase has completely eliminated all plastic waste across Europe.", answer: "NOT GIVEN", explanation: "The text discusses capabilities, but does not state it eliminated all European plastic." },
        { id: "r19q22", type: "truefalse", text: "Artificial nucleic acids (XNA) can serve as biological safety containment locks.", answer: "TRUE", explanation: "Paragraph D explicitly mentions XNA as safety locks." },
        { id: "r19q23", type: "shortanswer", text: "What chemical building blocks compose natural enzymes?", answer: "amino acids", explanation: "Paragraph A states enzymes are composed of amino acid chains." },
        { id: "r19q24", type: "shortanswer", text: "What type of common synthetic plastic polymer does FAST-PETase degrade?", answer: ["PET", "Polyethylene terephthalate"], explanation: "Paragraph C highlights PET plastic." },
        { id: "r19q25", type: "shortanswer", text: "What artificial nucleic acid technology acts as a safety containment lock for synthetic life?", answer: "XNA", explanation: "Paragraph D mentions artificial nucleic acids (XNA)." },
        { id: "r19q26", type: "shortanswer", text: "Where are synthetic organisms prevented from surviving by XNA safety locks?", answer: ["outside laboratory", "outside lab", "outside laboratory environments"], explanation: "Paragraph D notes safety locks prevent survival outside laboratory environments." }
      ]
    },
    {
      id: "passage-3",
      title: "Passage 3 — The Psychology of Expertise",
      content: `Paragraph A
What distinguishes world-class performers in chess, music, medicine, and athletics from average practitioners? For decades, popular wisdom attributed elite performance primarily to innate talent or inherited biological gifts. However, pioneering research by cognitive psychologist K. Anders Ericsson challenged this genetic determinism, establishing that elite expertise is predominantly built through a specific, structured regimen termed "deliberate practice".

Paragraph B
Deliberate practice is fundamentally distinct from repetitive routine work or mindless rehearsal. While typical practice involves repeating already mastered skills comfortably, deliberate practice requires pushing beyond one's current comfort zone under the guidance of a skilled mentor or coach. It involves setting precise, highly targeted performance goals, maintaining intense mental concentration, and receiving immediate, actionable feedback to correct specific technical deficiencies.

Paragraph C
Neurological studies back Ericsson's findings, showing that sustained deliberate practice induces structural neural plasticity. Intense, focused skill acquisition stimulates oligodendrocytes to produce myelin—an insulating lipid sheath that wraps around nerve fibers (axons). Increased myelination accelerates nerve impulse transmission speeds up to 100-fold. This neurostructural adaptation enables experts to execute complex cognitive and motor sequences with exceptional speed, precision, and minimal conscious effort.

Paragraph D
Furthermore, expert performers develop superior domain-specific mental representations. In classic experiments with chess grandmasters, Ericsson and colleagues observed that grandmasters could recall complex board positions from actual games after seeing them for just five seconds, whereas novice players could not. However, when chess pieces were placed randomly on the board, grandmasters performed no better than novices. This proved that expert memory is not a general biological gift, but rather an organized web of specialized domain representations built over thousands of hours of deliberate practice.`,
      questions: [
        { id: "r19q27", type: "truefalse", text: "K. Anders Ericsson believed innate genetic talent is the sole determinant of elite performance.", answer: "FALSE", explanation: "Paragraph A states Ericsson challenged genetic determinism." },
        { id: "r19q28", type: "truefalse", text: "Deliberate practice involves comfortably repeating tasks one has already mastered.", answer: "FALSE", explanation: "Paragraph B distinguishes deliberate practice from comfortable routine rehearsal." },
        { id: "r19q29", type: "truefalse", text: "Myelination increases nerve signal transmission speed along brain axons.", answer: "TRUE", explanation: "Paragraph C explains myelin wraps around nerve fibers and accelerates transmission speeds." },
        { id: "r19q30", type: "truefalse", text: "Chess grandmasters outperform novices when chess pieces are placed randomly on a board.", answer: "FALSE", explanation: "Paragraph D notes grandmasters performed no better than novices with random pieces." },
        { id: "r19q31", type: "truefalse", text: "Immediate feedback is an essential element of deliberate practice.", answer: "TRUE", explanation: "Paragraph B states deliberate practice requires receiving immediate feedback." },
        { id: "r19q32", type: "mcq", text: "Which paragraph introduces Anders Ericsson's challenge to talent determinism?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph A", explanation: "Paragraph A introduces Ericsson's research challenging innate talent myths." },
        { id: "r19q33", type: "mcq", text: "Which paragraph defines deliberate practice features versus routine work?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph B", explanation: "Paragraph B defines deliberate practice goals, mental focus, and feedback." },
        { id: "r19q34", type: "mcq", text: "Which paragraph explains neurological adaptations like myelination?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph C", explanation: "Paragraph C details neuroplasticity, myelin sheaths, and signal speeds." },
        { id: "r19q35", type: "mcq", text: "Which paragraph describes domain-specific mental representations in chess experiments?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph D", explanation: "Paragraph D describes chess experiments and domain-specific memory." },
        { id: "r19q36", type: "mcq", text: "What neurological substance insulates axons and speeds up neural transmission?", options: ["Dopamine", "Myelin", "Serotonin", "Hemoglobin"], answer: "Myelin", explanation: "Paragraph C describes myelin as an insulating lipid sheath." },
        { id: "r19q37", type: "mcq", text: "Why could chess grandmasters recall real game positions after 5 seconds?", options: ["They possessed photographic biological memory", "They had developed specialized mental representations through practice", "They cheated using hidden electronic devices", "Their eyes moved faster than normal players"], answer: "They had developed specialized mental representations through practice", explanation: "Paragraph D attributes grandmaster recall to domain representations." },
        { id: "r19q38", type: "shortanswer", text: "What psychologist pioneered research on deliberate practice?", answer: ["K. Anders Ericsson", "Ericsson", "Anders Ericsson"], explanation: "Paragraph A mentions cognitive psychologist K. Anders Ericsson." },
        { id: "r19q39", type: "shortanswer", text: "By how many fold does myelination accelerate nerve transmission speeds?", answer: ["100", "100-fold", "100 fold"], explanation: "Paragraph C specifies up to 100-fold." },
        { id: "r19q40", type: "shortanswer", text: "How long were chess grandmasters allowed to view actual game board setups in recall tests?", answer: ["5 seconds", "five seconds", "5 sec"], explanation: "Paragraph D specifies viewing board positions for just five seconds." }
      ]
    }
  ]
};

export default readingTest19;