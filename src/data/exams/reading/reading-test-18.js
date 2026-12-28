const readingTest18 = {
  id: "reading-test-18",
  type: "reading",
  title: "Academic Reading – Practice Test 18",
  description: "3 passages · 40 questions · 60 minutes. Full-length IELTS Academic Reading simulation.",
  durationMin: 60,
  questions: 40,
  difficulty: "Medium",
  passages: [
    {
      id: "passage-1",
      title: "Passage 1: Preservation of Ancient Manuscripts",
      content: `Paragraph A
Ancient historical texts preserved on organic substrates – such as papyrus, vellum (animal skin parchment), and early rag paper – present formidable conservation challenges. Throughout history, countless literary and historical treasures have degraded due to environmental stressors, including humidity fluctuations, microbial infestation, acid hydrolysis, and light-induced oxidation. Conservators in modern research libraries must balance preservation interventions with manuscript integrity, seeking non-destructive methods to stabilize fragile historical documents.

Paragraph B
Papyrus, manufactured from the pith of the Cyperus papyrus sedge plant in ancient Egypt, is vulnerable to moisture-induced rot and mechanical brittleness in dry climates. Vellum, while structurally robust, is extremely hygroscopic; changes in relative humidity cause collagen fibers to expand and contract unevenly, warping pages and flaking illuminated ink. Furthermore, iron gall ink – widely used from the Middle Ages through the 19th century – contains ferrous sulfate and tannic acid. Over time, free iron ions catalyze oxidative destruction of cellulose or collagen, causing the ink to burn holes directly through parchment pages.

Paragraph C
Modern manuscript conservation relies on non-invasive imaging technologies. Multispectral Imaging (MSI) captures photographs of documents across ultraviolet, visible, and infrared wavelengths. This technique renders faded or erased text visible without chemical treatment. In 2005, MSI revealed erased works by Archimedes hidden beneath medieval religious text in the famous Archimedes Palimpsest. Similarly, X-ray fluorescence (XRF) spectroscopy allows scientists to map trace metallic elements in historic inks, identifying chemical compositions without taking physical samples.

Paragraph D
Environmental control remains the baseline defense for archival storage. State-of-the-art archives maintain strictly regulated microclimates at 18°C temperature and 45% relative humidity, housed in acid-free boxes with anoxic (oxygen-deprived) nitrogen atmospheres to halt aerobic fungal growth and oxidative ink decay. Through combination of atmospheric control, physical stabilization, and digital preservation, conservators ensure historical records endure for future generations.`,
      questions: [
        { id: "r18q1", type: "truefalse", text: "Vellum is manufactured from papyrus plant pith.", answer: "FALSE", explanation: "Paragraph A notes vellum is made from animal skin parchment." },
        { id: "r18q2", type: "truefalse", text: "Relative humidity variations cause vellum pages to warp.", answer: "TRUE", explanation: "Paragraph B explains vellum expands and contracts with humidity changes, warping pages." },
        { id: "r18q3", type: "truefalse", text: "Iron gall ink contains tannic acid and ferrous sulfate.", answer: "TRUE", explanation: "Paragraph B explicitly states iron gall ink contains ferrous sulfate and tannic acid." },
        { id: "r18q4", type: "truefalse", text: "Multispectral imaging requires scraping tiny ink samples off manuscript pages.", answer: "FALSE", explanation: "Paragraph C states MSI captures photos across wavelengths without physical damage." },
        { id: "r18q5", type: "truefalse", text: "The Archimedes Palimpsest was discovered inside a sealed lead cylinder.", answer: "NOT GIVEN", explanation: "The text mentions the Archimedes Palimpsest was analyzed, but not where it was discovered." },
        { id: "r18q6", type: "mcq", text: "Which paragraph discusses biological and chemical degradation mechanisms?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph B", explanation: "Paragraph B details papyrus rot, vellum warping, and iron gall ink damage." },
        { id: "r18q7", type: "mcq", text: "Which paragraph introduces non-invasive imaging methods like MSI and XRF?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph C", explanation: "Paragraph C covers Multispectral Imaging and X-ray fluorescence spectroscopy." },
        { id: "r18q8", type: "mcq", text: "Which paragraph outlines optimal archival environmental conditions?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph D", explanation: "Paragraph D outlines 18°C temperature, 45% humidity, and nitrogen environments." },
        { id: "r18q9", type: "mcq", text: "Which paragraph provides a broad introduction to manuscript vulnerability?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph A", explanation: "Paragraph A introduces organic substrates and environmental decay." },
        { id: "r18q10", type: "shortanswer", text: "From what specific plant is papyrus manufactured?", answer: ["sedge", "Cyperus papyrus"], explanation: "Paragraph B mentions Cyperus papyrus sedge plant." },
        { id: "r18q11", type: "shortanswer", text: "Which historical mathematician's erased works were uncovered using MSI in 2005?", answer: "Archimedes", explanation: "Paragraph C explicitly mentions erased works by Archimedes." },
        { id: "r18q12", type: "shortanswer", text: "What is the recommended relative humidity percentage for archival manuscript storage?", answer: ["45%", "45 percent"], explanation: "Paragraph D specifies 45% relative humidity." },
        { id: "r18q13", type: "shortanswer", text: "What oxygen-deprived gas atmosphere is used in archival boxes to stop fungal growth?", answer: "nitrogen", explanation: "Paragraph D specifies anoxic nitrogen atmospheres." }
      ]
    },
    {
      id: "passage-2",
      title: "Passage 2: Tidal Power & Marine Energy",
      content: `Paragraph A
As global energy frameworks transition away from fossil fuels, marine hydrokinetic energy has emerged as a promising predictable renewable power source. Unlike solar and wind generation, which suffer from meteorological intermittency, tidal power is driven by celestial gravitational interactions between Earth, the Moon, and the Sun. Coastal tidal regimes follow precise astronomical cycles, allowing utility grid operators to predict generation capacity years in advance.

Paragraph B
Tidal energy conversion primarily utilizes two distinct technological approaches: tidal stream generators and tidal barrages. Tidal stream turbines function similarly to underwater wind turbines, capturing kinetic energy from fast-flowing tidal currents in coastal channels or straits. Conversely, tidal barrages are dam-like structures built across estuaries. They impound water during high tide and release it through low-head hydro turbines during low tide, generating potential energy differential power.

Paragraph C
Despite high energy density, commercial deployment of tidal power encounters major engineering challenges. Marine environments present severe corrosive conditions; salt water degrades mechanical components, while biofouling – the accumulation of barnacles and algae on turbine blades – reduces hydrofoil efficiency. Consequently, engineers utilize specialized titanium alloys, anti-fouling copper coatings, and advanced composite materials to extend submerged equipment lifespans.

Paragraph D
Environmental considerations also influence tidal installation design. Tidal barrages alter estuarine hydrology, modifying sediment transport dynamics and potentially disturbing mudflat ecosystems critical for migratory shorebirds. In contrast, free-stream tidal turbines possess lower ecological footprints, though researchers continue monitoring potential acoustic interference with marine mammal echolocation and risk of blade strikes to fish populations.`,
      questions: [
        { id: "r18q14", type: "mcq", text: "What primary advantage does tidal power hold over wind and solar power?", options: ["Cheaper manufacturing cost per turbine", "Complete predictability based on gravitational cycles", "Zero operational maintenance requirements", "Ability to operate far inland away from oceans"], answer: "Complete predictability based on gravitational cycles", explanation: "Paragraph A highlights tidal power is predictable years in advance." },
        { id: "r18q15", type: "mcq", text: "How do tidal stream generators operate?", options: ["Trapping warm surface water in large plastic tanks", "Capturing kinetic energy from ocean currents like underwater wind turbines", "Burning dissolved sea hydrogen using high voltage current", "Pumping deep sea water to land-based thermal generators"], answer: "Capturing kinetic energy from ocean currents like underwater wind turbines", explanation: "Paragraph B describes tidal stream turbines functioning like underwater wind turbines." },
        { id: "r18q16", type: "mcq", text: "What is biofouling in the context of marine turbines?", options: ["Chemical rusting of metal bolts due to high acidity", "Accumulation of marine organisms like barnacles on turbine blades", "Fuel oil leaks from hydraulic blade rotors", "Accumulation of floating plastic trash around marine dams"], answer: "Accumulation of marine organisms like barnacles on turbine blades", explanation: "Paragraph C defines biofouling as accumulation of barnacles and algae." },
        { id: "r18q17", type: "mcq", text: "Which device uses dam structures impounding water across river estuaries?", options: ["Tidal barrages", "Tidal stream turbines", "Both"], answer: "Tidal barrages", explanation: "Paragraph B describes tidal barrages as dam-like structures built across estuaries." },
        { id: "r18q18", type: "mcq", text: "Which devices operate under water similarly to wind turbines?", options: ["Tidal barrages", "Tidal stream turbines", "Both"], answer: "Tidal stream turbines", explanation: "Paragraph B specifies tidal stream turbines function like underwater wind turbines." },
        { id: "r18q19", type: "mcq", text: "Which tidal power technology is vulnerable to biofouling and saltwater corrosion?", options: ["Tidal barrages", "Tidal stream turbines", "Both"], answer: "Both", explanation: "Paragraph C discusses general marine energy deployment challenges." },
        { id: "r18q20", type: "truefalse", text: "Tidal barrages can alter sediment dynamics in coastal mudflats.", answer: "TRUE", explanation: "Paragraph D states barrages modify sediment transport and disturb mudflat ecosystems." },
        { id: "r18q21", type: "truefalse", text: "Anti-fouling copper coatings have been banned by international maritime environmental laws.", answer: "NOT GIVEN", explanation: "The text mentions anti-fouling copper coatings are used, but doesn't mention any bans." },
        { id: "r18q22", type: "truefalse", text: "Free-stream tidal turbines have zero potential impact on marine mammals.", answer: "FALSE", explanation: "Paragraph D notes researchers monitor potential acoustic interference with marine mammals." },
        { id: "r18q23", type: "shortanswer", text: "Besides Earth and the Moon, which celestial body's gravitational force drives tidal cycles?", answer: "Sun", explanation: "Paragraph A states interactions between Earth, Moon, and Sun." },
        { id: "r18q24", type: "shortanswer", text: "What metal alloy is used in marine turbines to resist saltwater corrosion?", answer: "titanium", explanation: "Paragraph C notes specialized titanium alloys." },
        { id: "r18q25", type: "shortanswer", text: "What term describes the buildup of barnacles and marine organisms on submerged blades?", answer: "biofouling", explanation: "Paragraph C defines biofouling." },
        { id: "r18q26", type: "shortanswer", text: "What type of coastal ecosystem critical for shorebirds can be damaged by tidal barrages?", answer: "mudflat", explanation: "Paragraph D mentions mudflat ecosystems." }
      ]
    },
    {
      id: "passage-3",
      title: "Passage 3: Behavioral Economics & Decisions",
      content: `Paragraph A
Classical economic theory operates on the foundational assumption of Homo economicus – an idealized human actor who evaluates choices with perfect rationality, maximizing personal utility based on exhaustive probability calculations. However, starting in the 1970s, cognitive psychologists Daniel Kahneman and Amos Tversky systematically exposed the limits of this model. Through empirical experiments, they demonstrated that human judgment relies heavily on cognitive heuristics: mental shortcuts that simplify complex decision-making, often producing predictable systematic errors known as cognitive biases.

Paragraph B
One foundational concept in behavioral economics is Prospect Theory, which describes how individuals make choices involving risk. Kahneman and Tversky revealed an asymmetric evaluation of gains and losses: people suffer more psychological pain from losing a given sum of money than they experience pleasure from gaining an identical amount. This phenomenon, termed loss aversion, explains why investors hold depreciating stocks too long to avoid realizing losses or why consumers irrationally overvalue items they already own (the endowment effect).

Paragraph C
Another influential heuristic is the Availability Heuristic, wherein individuals estimate the likelihood of an event based on how readily examples come to mind. Events that receive high media exposure – such as plane crashes or shark attacks – are perceived as far more probable than statistically frequent but less vivid dangers like cardiovascular disease. Similarly, the Anchoring Effect demonstrates that initial numerical reference points disproportionately sway subsequent estimations, even when the anchor value is completely arbitrary.

Paragraph D
Understanding behavioral heuristics has transformed public policy through "nudge theory", popularized by Richard Thaler and Cass Sunstein. Nudge theory advocates designing choice architecture – the framework in which decisions are presented – to gently guide people toward beneficial choices without restricting freedom of choice. For instance, changing default choices for organ donation or employee retirement savings from opt-in to opt-out dramatically increases participation rates, harnessing human inertia to achieve optimal social outcomes.`,
      questions: [
        { id: "r18q27", type: "truefalse", text: "Classical economics assumes human beings make decisions with perfect rationality.", answer: "TRUE", explanation: "Paragraph A notes classical theory assumes Homo economicus evaluates choices with perfect rationality." },
        { id: "r18q28", type: "truefalse", text: "Kahneman and Tversky argued that cognitive heuristics always produce accurate mathematical outcomes.", answer: "FALSE", explanation: "Paragraph A states heuristics often produce systematic errors known as cognitive biases." },
        { id: "r18q29", type: "truefalse", text: "Loss aversion indicates people feel equal psychological weight for equal financial gains and losses.", answer: "FALSE", explanation: "Paragraph B explains individuals suffer more pain from losing money than pleasure from gaining an equal amount." },
        { id: "r18q30", type: "truefalse", text: "The Availability Heuristic causes people to overrate risk for vivid, easily recalled events.", answer: "TRUE", explanation: "Paragraph C states vivid events are perceived as far more probable due to easy recall." },
        { id: "r18q31", type: "truefalse", text: "Nudge theory forces citizens into mandated health choices through financial penalties.", answer: "FALSE", explanation: "Paragraph D emphasizes nudge theory guides people without restricting freedom of choice." },
        { id: "r18q32", type: "mcq", text: "Which paragraph introduces the theoretical rift between classical and behavioral economics?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph A", explanation: "Paragraph A contrasts Homo economicus with Kahneman and Tversky's heuristic model." },
        { id: "r18q33", type: "mcq", text: "Which paragraph details Prospect Theory and loss aversion?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph B", explanation: "Paragraph B explains Prospect Theory, loss aversion, and endowment effects." },
        { id: "r18q34", type: "mcq", text: "Which paragraph explains availability heuristics and numerical anchoring?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph C", explanation: "Paragraph C details the Availability Heuristic and Anchoring Effect." },
        { id: "r18q35", type: "mcq", text: "Which paragraph discusses policy applications of choice architecture (nudge theory)?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph D", explanation: "Paragraph D details choice architecture, Thaler, Sunstein, and opt-out defaults." },
        { id: "r18q36", type: "mcq", text: "What happens when retirement programs switch from opt-in to opt-out defaults?", options: ["Employee participation drops sharply", "Employee participation increases significantly", "Administrative costs double instantly", "Employees cancel retirement savings completely"], answer: "Employee participation increases significantly", explanation: "Paragraph D states changing defaults to opt-out dramatically increases participation rates." },
        { id: "r18q37", type: "mcq", text: "The Anchoring Effect occurs when:", options: ["People ignore initial numbers completely", "An initial numerical value heavily sways subsequent estimates", "Decisions are made based strictly on peer recommendations", "Risk is calculated using supercomputers"], answer: "An initial numerical value heavily sways subsequent estimates", explanation: "Paragraph C specifies initial reference points sway subsequent estimations." },
        { id: "r18q38", type: "shortanswer", text: "What term describes mental shortcuts used to simplify complex decisions?", answer: "heuristics", explanation: "Paragraph A defines cognitive heuristics." },
        { id: "r18q39", type: "shortanswer", text: "Who popularized nudge theory alongside Cass Sunstein?", answer: ["Richard Thaler", "Thaler"], explanation: "Paragraph D mentions Richard Thaler." },
        { id: "r18q40", type: "shortanswer", text: "What is the framework in which decisions are presented to people called?", answer: "choice architecture", explanation: "Paragraph D introduces choice architecture." }
      ]
    }
  ]
};

export default readingTest18;