// Full-length IELTS Academic Reading Practice Test 8
// Passage 1: The Hidden World of Deep Ocean Life (13 questions)
// Passage 2: The History and Future of Electric Vehicles (13 questions)
// Passage 3: The Science of Happiness (14 questions)
// Total: 40 questions · 60 minutes · Original Content

const readingTest8 = {
  id: "reading-test-8",
  type: "reading",
  title: "Academic Reading — Practice Test 8",
  description:
    "3 passages · 40 questions · 60 minutes. Complete Academic format: Deep-sea biology, EV industry evolution, and positive psychology.",
  durationMin: 60,
  questions: 40,
  difficulty: "Hard",
  passages: [
    // ============================================================
    // PASSAGE 1 — The Hidden World of Deep Ocean Life (Q1 - Q13)
    // ============================================================
    {
      id: "p1",
      title: "The Hidden World of Deep Ocean Life",
      text: `The deep sea, defined as ocean waters below 200 metres from the surface, constitutes the largest habitat on Earth, covering more than 65 percent of our planet's surface. Despite its enormous size, this vast underwater realm remains the least explored environment known to science. Astonishingly, humans have mapped the surface of Mars in greater detail than the depths of our own oceans. Less than 5 percent of the deep seafloor has been directly observed by human eyes or submersible cameras.

Life in the deep ocean faces extreme physical conditions that would prove instantly fatal to surface-dwelling organisms. At a depth of 4,000 metres, the pressure exceeds 400 times that of the atmosphere at sea level, equivalent to the weight of an elephant pressing on every square centimetre of skin. Temperatures hover just above freezing, typically between 2 and 4 degrees Celsius, and sunlight never penetrates below approximately 1,000 metres, leaving the vast majority of the ocean in perpetual darkness. These extreme conditions long led scientists to assume the deep sea was essentially lifeless.

This long-held belief was spectacularly overturned in 1977 when oceanographers aboard the submersible Alvin made one of the most significant biological discoveries of the twentieth century. Near the Galápagos Rift in the Pacific Ocean, they encountered thriving communities of previously unknown creatures clustered around hydrothermal vents, underwater geysers spewing superheated, mineral-rich water from the Earth's crust. Giant tube worms over two metres long, blind white crabs, and massive clam colonies flourished in this environment where surface sunlight played no role whatsoever.

These extraordinary ecosystems operate through a biological process called chemosynthesis, which is fundamentally different from the photosynthesis that supports all surface food chains. Instead of harnessing sunlight, specialized bacteria at the base of these food webs convert hydrogen sulphide and methane escaping from the vents into usable chemical energy. The giant tube worms host billions of these bacteria within their bodies in a symbiotic partnership, essentially growing their own food from toxic chemicals that would kill most other living creatures.

Many deep-sea creatures have evolved remarkable adaptations to survive in their challenging environment. Approximately 90 percent of deep-sea species produce their own light through a chemical process called bioluminescence. This light serves multiple purposes including attracting prey, deterring predators, finding mates, and communicating with other members of their species. The famous anglerfish, for instance, dangles a glowing lure in front of its enormous mouth to attract unsuspecting fish into striking range.

The pharmaceutical potential of deep-sea organisms represents one of the most promising frontiers in modern medicine. Already, compounds extracted from deep-sea sponges and corals have led to the development of several important cancer-fighting drugs, including Yondelis for treating soft tissue sarcoma. Scientists estimate that less than 1 percent of deep-sea biodiversity has been examined for medicinal properties, suggesting countless undiscovered compounds may hold cures for diseases currently plaguing humanity.

Despite its remoteness, the deep sea faces growing threats from human activity. Commercial deep-sea fishing, particularly bottom trawling, destroys ancient coral ecosystems that have taken thousands of years to form. Rising interest in deep-sea mining for valuable metals and rare earth elements threatens to devastate pristine seabed habitats before scientists even have the opportunity to study them. Climate change is causing ocean acidification and altering deep currents, with consequences that remain poorly understood. Marine biologists are urgently calling for international treaties to protect these fragile and poorly understood ecosystems before irreplaceable species vanish forever.`,

      questions: [
        // Q1-5 — Sentence Completion (ONE WORD ONLY)
        {
          id: "r8q1",
          kind: "sentence-completion",
          text: "Q1. The deep sea covers more than 65 percent of the Earth's ______.",
          hint: "ONE WORD ONLY",
          answer: ["surface"],
          explanation: "Paragraph 1 states it covers more than 65% of our planet's surface.",
        },
        {
          id: "r8q2",
          kind: "sentence-completion",
          text: "Q2. Sunlight does not reach below approximately ______ metres.",
          hint: "ONE WORD OR NUMBER",
          answer: ["1000", "1,000"],
          explanation: "Paragraph 2 states sunlight never penetrates below approximately 1,000 metres.",
        },
        {
          id: "r8q3",
          kind: "sentence-completion",
          text: "Q3. The 1977 discoveries were made from the submersible named ______.",
          hint: "ONE WORD ONLY",
          answer: ["Alvin"],
          explanation: "Paragraph 3 refers to the submersible Alvin.",
        },
        {
          id: "r8q4",
          kind: "sentence-completion",
          text: "Q4. Bacteria at deep-sea vents produce food through a process called ______.",
          hint: "ONE WORD ONLY",
          answer: ["chemosynthesis"],
          explanation: "Paragraph 4 describes chemosynthesis as the process.",
        },
        {
          id: "r8q5",
          kind: "sentence-completion",
          text: "Q5. Approximately 90 percent of deep-sea creatures use ______ to produce their own light.",
          hint: "ONE WORD ONLY",
          answer: ["bioluminescence"],
          explanation: "Paragraph 5 identifies bioluminescence as the light-producing process.",
        },

        // Q6-9 — True / False / Not Given
        {
          id: "r8q6",
          kind: "tfng",
          text: "Q6. Humans have explored over half of the deep seafloor directly.",
          answer: "False",
          options: ["True", "False", "Not Given"],
          explanation: "Paragraph 1 states less than 5 percent of the deep seafloor has been observed.",
        },
        {
          id: "r8q7",
          kind: "tfng",
          text: "Q7. Deep-sea temperatures regularly exceed 20 degrees Celsius.",
          answer: "False",
          options: ["True", "False", "Not Given"],
          explanation: "Paragraph 2 states temperatures are typically between 2 and 4 degrees Celsius.",
        },
        {
          id: "r8q8",
          kind: "tfng",
          text: "Q8. The giant tube worms around hydrothermal vents are longer than two metres.",
          answer: "True",
          options: ["True", "False", "Not Given"],
          explanation: "Paragraph 3 mentions giant tube worms over two metres long.",
        },
        {
          id: "r8q9",
          kind: "tfng",
          text: "Q9. Deep-sea mining is currently banned under international law.",
          answer: "Not Given",
          options: ["True", "False", "Not Given"],
          explanation: "The text mentions interest in deep-sea mining but does not state whether it is banned.",
        },

        // Q10-13 — Short Answer
        {
          id: "r8q10",
          kind: "short-answer",
          text: "Q10. How many times greater is pressure at 4,000 metres compared to sea level?",
          hint: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
          answer: ["400 times", "over 400 times"],
          explanation: "Paragraph 2 states pressure exceeds 400 times atmospheric pressure.",
        },
        {
          id: "r8q11",
          kind: "short-answer",
          text: "Q11. What gases do vent bacteria convert into chemical energy?",
          hint: "NO MORE THAN THREE WORDS",
          answer: ["hydrogen sulphide and methane", "hydrogen sulfide methane"],
          explanation: "Paragraph 4 names hydrogen sulphide and methane.",
        },
        {
          id: "r8q12",
          kind: "short-answer",
          text: "Q12. What is the name of the cancer-fighting drug derived from deep-sea organisms?",
          hint: "ONE WORD ONLY",
          answer: ["Yondelis"],
          explanation: "Paragraph 6 mentions Yondelis for soft tissue sarcoma.",
        },
        {
          id: "r8q13",
          kind: "short-answer",
          text: "Q13. What fishing method destroys ancient deep-sea coral ecosystems?",
          hint: "NO MORE THAN TWO WORDS",
          answer: ["bottom trawling", "trawling"],
          explanation: "Paragraph 7 states bottom trawling destroys ancient coral ecosystems.",
        },
      ],
    },

    // ============================================================
    // PASSAGE 2 — The History and Future of Electric Vehicles (Q14 - Q26)
    // ============================================================
    {
      id: "p2",
      title: "The History and Future of Electric Vehicles",
      paragraphs: [
        {
          label: "A",
          text: "Contrary to popular belief, electric vehicles are not a modern invention. The first practical electric car was built by Scottish inventor Robert Anderson sometime between 1832 and 1839, decades before the internal combustion engine was perfected. By the early 1900s, electric vehicles accounted for approximately one third of all cars on American roads, prized for their quiet operation and lack of exhaust fumes. However, the discovery of abundant cheap petroleum in Texas combined with Henry Ford's revolutionary mass production of the gasoline-powered Model T in 1908 effectively ended the first electric vehicle era within just two decades.",
        },
        {
          label: "B",
          text: "For most of the twentieth century, electric vehicles remained confined to niche applications such as milk delivery trucks and golf carts. The oil crisis of 1973, when petroleum prices quadrupled virtually overnight, briefly rekindled interest in electric alternatives, but the limited battery technology of the era made commercial success impossible. Early experimental vehicles could travel only 40 to 60 kilometres on a single charge and required overnight recharging, making them impractical for most consumers' daily needs.",
        },
        {
          label: "C",
          text: "The modern electric vehicle revolution truly began with the release of the Tesla Roadster in 2008, the first highway-legal electric car capable of travelling over 300 kilometres on a single battery charge. Founded by entrepreneur Elon Musk, Tesla demonstrated that electric vehicles could be fast, luxurious, and desirable rather than slow, utilitarian, and dull. The Roadster accelerated from zero to 100 kilometres per hour in under four seconds, outperforming many gasoline sports cars costing twice as much.",
        },
        {
          label: "D",
          text: "The critical breakthrough enabling modern electric vehicles was the development of lithium-ion battery technology, originally commercialized by Sony for portable electronics in 1991. Unlike earlier lead-acid or nickel-cadmium batteries, lithium-ion cells could store far more energy per kilogram of weight. Over the past decade, battery production costs have fallen by an astonishing 89 percent, dropping from approximately 1,200 US dollars per kilowatt-hour in 2010 to just 130 dollars per kilowatt-hour by 2023. This dramatic cost reduction has brought electric vehicle prices increasingly in line with conventional alternatives.",
        },
        {
          label: "E",
          text: "Global electric vehicle sales have grown explosively in recent years, rising from fewer than 20,000 vehicles sold in 2010 to over 14 million in 2023, representing roughly 18 percent of all new car sales worldwide. Norway leads the global transition, with electric vehicles accounting for more than 80 percent of new vehicle registrations in 2023. China has emerged as the undisputed global manufacturing powerhouse, producing nearly 60 percent of all electric vehicles sold worldwide and dominating the critical supply chain for battery materials.",
        },
        {
          label: "F",
          text: "Despite impressive progress, significant obstacles still hinder universal electric vehicle adoption. Public charging infrastructure remains inadequate in many regions, with rural and developing areas particularly underserved. Battery production depends heavily on scarce minerals including lithium, cobalt, and nickel, raising concerns about supply chain vulnerabilities and ethical mining practices. Furthermore, electric vehicles are only truly environmentally beneficial if the electricity used to charge them comes from renewable sources rather than coal or natural gas power plants.",
        },
        {
          label: "G",
          text: "Looking ahead, several emerging technologies promise to further transform transportation. Solid-state batteries, currently in late development stages, could potentially triple vehicle range while reducing charging times to just 10 minutes. Autonomous driving technology combined with electric powertrains may fundamentally reshape urban mobility through shared vehicle fleets, potentially eliminating the need for personal car ownership entirely in dense urban areas. The International Energy Agency projects that electric vehicles will account for over 60 percent of new car sales globally by 2030, marking one of the fastest industrial transitions in modern history.",
        },
      ],

      questions: [
        // Q14-18 — Paragraph Matching (A-G)
        {
          id: "r8q14",
          kind: "paragraph-match",
          text: "Q14. Future innovations that might remove the need for personal car ownership.",
          options: [
            { label: "A", text: "Early 1800s electric vehicle origins" },
            { label: "B", text: "20th century niche applications" },
            { label: "C", text: "Tesla Roadster and the modern EV revolution" },
            { label: "D", text: "Lithium-ion battery breakthrough" },
            { label: "E", text: "Explosive EV sales growth and global leaders" },
            { label: "F", text: "Current obstacles to EV adoption" },
            { label: "G", text: "Future technologies and projections" },
          ],
          answer: "G",
          explanation: "Paragraph G describes autonomous shared fleets potentially eliminating personal car ownership.",
        },
        {
          id: "r8q15",
          kind: "paragraph-match",
          text: "Q15. The impact of the 1973 oil crisis on electric vehicle interest.",
          options: [
            { label: "A", text: "Early 1800s electric vehicle origins" },
            { label: "B", text: "20th century niche applications" },
            { label: "C", text: "Tesla Roadster and the modern EV revolution" },
            { label: "D", text: "Lithium-ion battery breakthrough" },
            { label: "E", text: "Explosive EV sales growth and global leaders" },
            { label: "F", text: "Current obstacles to EV adoption" },
            { label: "G", text: "Future technologies and projections" },
          ],
          answer: "B",
          explanation: "Paragraph B discusses the 1973 oil crisis briefly rekindling EV interest.",
        },
        {
          id: "r8q16",
          kind: "paragraph-match",
          text: "Q16. Concerns about ethical sourcing of raw materials for batteries.",
          options: [
            { label: "A", text: "Early 1800s electric vehicle origins" },
            { label: "B", text: "20th century niche applications" },
            { label: "C", text: "Tesla Roadster and the modern EV revolution" },
            { label: "D", text: "Lithium-ion battery breakthrough" },
            { label: "E", text: "Explosive EV sales growth and global leaders" },
            { label: "F", text: "Current obstacles to EV adoption" },
            { label: "G", text: "Future technologies and projections" },
          ],
          answer: "F",
          explanation: "Paragraph F discusses ethical mining concerns for lithium, cobalt, and nickel.",
        },
        {
          id: "r8q17",
          kind: "paragraph-match",
          text: "Q17. A high-performance vehicle that showed EVs could outperform gasoline sports cars.",
          options: [
            { label: "A", text: "Early 1800s electric vehicle origins" },
            { label: "B", text: "20th century niche applications" },
            { label: "C", text: "Tesla Roadster and the modern EV revolution" },
            { label: "D", text: "Lithium-ion battery breakthrough" },
            { label: "E", text: "Explosive EV sales growth and global leaders" },
            { label: "F", text: "Current obstacles to EV adoption" },
            { label: "G", text: "Future technologies and projections" },
          ],
          answer: "C",
          explanation: "Paragraph C describes the Tesla Roadster outperforming gasoline sports cars.",
        },
        {
          id: "r8q18",
          kind: "paragraph-match",
          text: "Q18. The country with the highest percentage of electric vehicle sales.",
          options: [
            { label: "A", text: "Early 1800s electric vehicle origins" },
            { label: "B", text: "20th century niche applications" },
            { label: "C", text: "Tesla Roadster and the modern EV revolution" },
            { label: "D", text: "Lithium-ion battery breakthrough" },
            { label: "E", text: "Explosive EV sales growth and global leaders" },
            { label: "F", text: "Current obstacles to EV adoption" },
            { label: "G", text: "Future technologies and projections" },
          ],
          answer: "E",
          explanation: "Paragraph E identifies Norway as the leader with 80+ percent EV sales.",
        },

        // Q19-22 — Sentence Completion (NO MORE THAN TWO WORDS)
        {
          id: "r8q19",
          kind: "sentence-completion",
          text: "Q19. The first practical electric car was built by Scottish inventor Robert ______.",
          hint: "ONE WORD ONLY",
          answer: ["Anderson"],
          explanation: "Paragraph A credits Robert Anderson.",
        },
        {
          id: "r8q20",
          kind: "sentence-completion",
          text: "Q20. Lithium-ion batteries were first commercialized by ______ in 1991.",
          hint: "ONE WORD ONLY",
          answer: ["Sony"],
          explanation: "Paragraph D states Sony commercialized lithium-ion in 1991.",
        },
        {
          id: "r8q21",
          kind: "sentence-completion",
          text: "Q21. Battery production costs have fallen by ______ percent over the past decade.",
          hint: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
          answer: ["89 percent", "89%"],
          explanation: "Paragraph D mentions costs fell by 89 percent.",
        },
        {
          id: "r8q22",
          kind: "sentence-completion",
          text: "Q22. China produces nearly ______ percent of all electric vehicles sold worldwide.",
          hint: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
          answer: ["60 percent", "60%"],
          explanation: "Paragraph E states China produces nearly 60% of EVs.",
        },

        // Q23-26 — Short Answer
        {
          id: "r8q23",
          kind: "short-answer",
          text: "Q23. In what year was Henry Ford's Model T mass-produced?",
          hint: "ONE WORD OR NUMBER",
          answer: ["1908"],
          explanation: "Paragraph A states the Model T was produced in 1908.",
        },
        {
          id: "r8q24",
          kind: "short-answer",
          text: "Q24. How many seconds did the Tesla Roadster take to reach 100 km/h?",
          hint: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
          answer: ["under four seconds", "under 4 seconds", "4 seconds"],
          explanation: "Paragraph C states acceleration was under four seconds.",
        },
        {
          id: "r8q25",
          kind: "short-answer",
          text: "Q25. How many electric vehicles were sold globally in 2023?",
          hint: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
          answer: ["14 million", "over 14 million"],
          explanation: "Paragraph E states over 14 million EVs were sold in 2023.",
        },
        {
          id: "r8q26",
          kind: "short-answer",
          text: "Q26. By what year does the IEA project EVs to be 60% of new car sales?",
          hint: "ONE WORD OR NUMBER",
          answer: ["2030"],
          explanation: "Paragraph G mentions the 2030 projection.",
        },
      ],
    },

    // ============================================================
    // PASSAGE 3 — The Science of Happiness (Q27 - Q40)
    // ============================================================
    {
      id: "p3",
      title: "The Science of Happiness",
      text: `For most of human history, philosophers rather than scientists dominated discussions about happiness and the good life. From Aristotle's ancient concept of eudaimonia to Buddhist teachings on contentment, countless thinkers have proposed theories about what makes human beings genuinely fulfilled. Only in the late twentieth century did psychology begin treating happiness as a legitimate subject of rigorous scientific investigation, giving rise to the vibrant new field known as positive psychology.

The founding figure of positive psychology is American psychologist Martin Seligman, who formally launched the movement during his 1998 presidential address to the American Psychological Association. Seligman argued that psychology had become excessively focused on treating mental illness while largely ignoring the equally important question of what enables humans to flourish. He proposed shifting research attention toward identifying the conditions and practices that cultivate authentic well-being rather than merely eliminating suffering.

Through decades of empirical research, scientists have begun identifying the key components of lasting happiness. Perhaps surprisingly, external circumstances such as income, physical appearance, and climate account for only about 10 percent of individual happiness variation, according to influential research by psychologist Sonja Lyubomirsky. Genetic factors establish a baseline happiness level that influences approximately 50 percent of variation, while the remaining 40 percent depends on intentional thoughts, behaviours, and activities that individuals can consciously choose and practice.

One of the most robust findings in happiness research is the critical importance of strong social connections. The Harvard Study of Adult Development, which has tracked the lives of 724 men continuously since 1938, represents the longest study of human happiness ever conducted. Its director Robert Waldinger reports that quality of close relationships predicts life satisfaction and physical health more accurately than wealth, fame, social class, or genetic factors. Loneliness, by contrast, proves as damaging to physical health as smoking 15 cigarettes daily.

The counterintuitive relationship between money and happiness has fascinated economists for decades. Economist Daniel Kahneman and his colleague Angus Deaton published landmark research in 2010 analyzing data from nearly half a million Americans. Their findings revealed that emotional well-being does increase with income, but only up to approximately 75,000 US dollars annually. Beyond this threshold, additional income produces negligible gains in day-to-day happiness, though it continues to improve people's abstract evaluation of their lives.

Positive psychology research has validated several specific practices that reliably boost happiness. Daily gratitude journaling, where individuals write down three things they feel grateful for each evening, has been shown to increase life satisfaction significantly within just two weeks of regular practice. Random acts of kindness toward others produce measurable happiness increases in both the giver and recipient. Regular physical exercise releases endorphins and reduces cortisol levels, producing effects comparable to prescription antidepressant medications for mild to moderate depression.

The concept of 'flow' developed by Hungarian-American psychologist Mihaly Csikszentmihalyi offers another important pathway to happiness. Flow describes the deeply absorbing mental state experienced when individuals engage in challenging activities perfectly matched to their skill levels. During flow states, people lose awareness of time passing and feel intensely focused and fulfilled. Csikszentmihalyi's research suggests that happiness depends less on pleasant leisure activities and more on regular engagement in demanding activities that stretch our abilities.

Cross-cultural research reveals fascinating national differences in happiness levels. The annual World Happiness Report consistently ranks Nordic nations including Finland, Denmark, and Norway at the top of global happiness rankings. Researchers attribute this success to factors including universal healthcare, strong social safety nets, high levels of interpersonal trust, and generous parental leave policies. These findings suggest that government policies supporting equality and social support contribute significantly to population-wide well-being, extending beyond purely individual factors.

Despite these important insights, happiness researchers emphasize that the field is still young and much remains unknown. Critics note that most studies have been conducted in Western, educated, industrialized, rich, and democratic societies, which represent only about 12 percent of the world's population. Expanding happiness research globally to include diverse cultural perspectives represents one of the most important frontiers for this exciting young scientific discipline.`,

      wordBank: [
        { label: "A", text: "relationships" },
        { label: "B", text: "money" },
        { label: "C", text: "genetic" },
        { label: "D", text: "cultural" },
        { label: "E", text: "intentional" },
        { label: "F", text: "flow" },
        { label: "G", text: "gratitude" },
      ],

      questions: [
        // Q27-30 — Multiple Choice
        {
          id: "r8q27",
          kind: "mcq",
          text: "Q27. According to Martin Seligman, traditional psychology was overly focused on:",
          answer: "B",
          options: [
            { label: "A", text: "scientific experiments." },
            { label: "B", text: "treating mental illness." },
            { label: "C", text: "ancient philosophy." },
            { label: "D", text: "religious practices." },
          ],
          explanation: "Paragraph 2 states Seligman argued psychology was excessively focused on treating mental illness.",
        },
        {
          id: "r8q28",
          kind: "mcq",
          text: "Q28. According to Lyubomirsky's research, what percentage of happiness comes from external circumstances?",
          answer: "A",
          options: [
            { label: "A", text: "About 10 percent." },
            { label: "B", text: "About 40 percent." },
            { label: "C", text: "About 50 percent." },
            { label: "D", text: "About 90 percent." },
          ],
          explanation: "Paragraph 3 states external circumstances account for only about 10 percent.",
        },
        {
          id: "r8q29",
          kind: "mcq",
          text: "Q29. The Kahneman and Deaton study found that income increases happiness only up to:",
          answer: "C",
          options: [
            { label: "A", text: "25,000 US dollars annually." },
            { label: "B", text: "50,000 US dollars annually." },
            { label: "C", text: "75,000 US dollars annually." },
            { label: "D", text: "100,000 US dollars annually." },
          ],
          explanation: "Paragraph 5 states the threshold is approximately 75,000 US dollars annually.",
        },
        {
          id: "r8q30",
          kind: "mcq",
          text: "Q30. Which countries consistently rank highest in global happiness rankings?",
          answer: "D",
          options: [
            { label: "A", text: "Southern European countries." },
            { label: "B", text: "East Asian countries." },
            { label: "C", text: "South American countries." },
            { label: "D", text: "Nordic countries." },
          ],
          explanation: "Paragraph 8 identifies Nordic nations including Finland, Denmark, and Norway as top-ranked.",
        },

        // Q31-35 — Summary Completion with Word Bank
        {
          id: "r8q31",
          kind: "summary-wordbank",
          text: "Q31. Happiness summary: Approximately 50 percent of happiness variation is determined by ______ factors.",
          answer: "C",
          explanation: "Paragraph 3 states genetic factors influence 50% of variation (C: genetic).",
        },
        {
          id: "r8q32",
          kind: "summary-wordbank",
          text: "Q32. The Harvard Study found that quality close ______ predict life satisfaction best.",
          answer: "A",
          explanation: "Paragraph 4 emphasises close relationships (A: relationships).",
        },
        {
          id: "r8q33",
          kind: "summary-wordbank",
          text: "Q33. Beyond a threshold, additional ______ no longer produces daily happiness gains.",
          answer: "B",
          explanation: "Paragraph 5 shows money's limited impact beyond $75,000 (B: money).",
        },
        {
          id: "r8q34",
          kind: "summary-wordbank",
          text: "Q34. Csikszentmihalyi's concept of ______ describes deep absorption in challenging activities.",
          answer: "F",
          explanation: "Paragraph 7 defines flow (F: flow).",
        },
        {
          id: "r8q35",
          kind: "summary-wordbank",
          text: "Q35. Writing down things one is grateful for is a practice known as ______ journaling.",
          answer: "G",
          explanation: "Paragraph 6 refers to gratitude journaling (G: gratitude).",
        },

        // Q36-40 — Person Matching
        {
          id: "r8q36",
          kind: "person-match",
          text: "Q36. Formally founded the field of positive psychology in 1998.",
          options: [
            { label: "A", text: "Martin Seligman" },
            { label: "B", text: "Sonja Lyubomirsky" },
            { label: "C", text: "Robert Waldinger" },
            { label: "D", text: "Daniel Kahneman" },
            { label: "E", text: "Mihaly Csikszentmihalyi" },
          ],
          answer: "A",
          explanation: "Paragraph 2 credits Seligman with founding positive psychology.",
        },
        {
          id: "r8q37",
          kind: "person-match",
          text: "Q37. Found that intentional behaviours determine around 40 percent of happiness.",
          options: [
            { label: "A", text: "Martin Seligman" },
            { label: "B", text: "Sonja Lyubomirsky" },
            { label: "C", text: "Robert Waldinger" },
            { label: "D", text: "Daniel Kahneman" },
            { label: "E", text: "Mihaly Csikszentmihalyi" },
          ],
          answer: "B",
          explanation: "Paragraph 3 attributes the 40% intentional behaviour finding to Lyubomirsky.",
        },
        {
          id: "r8q38",
          kind: "person-match",
          text: "Q38. Directs the longest-running study of adult human happiness in history.",
          options: [
            { label: "A", text: "Martin Seligman" },
            { label: "B", text: "Sonja Lyubomirsky" },
            { label: "C", text: "Robert Waldinger" },
            { label: "D", text: "Daniel Kahneman" },
            { label: "E", text: "Mihaly Csikszentmihalyi" },
          ],
          answer: "C",
          explanation: "Paragraph 4 identifies Waldinger as the Harvard Study director.",
        },
        {
          id: "r8q39",
          kind: "person-match",
          text: "Q39. Demonstrated that income's effect on happiness plateaus beyond a specific annual threshold.",
          options: [
            { label: "A", text: "Martin Seligman" },
            { label: "B", text: "Sonja Lyubomirsky" },
            { label: "C", text: "Robert Waldinger" },
            { label: "D", text: "Daniel Kahneman" },
            { label: "E", text: "Mihaly Csikszentmihalyi" },
          ],
          answer: "D",
          explanation: "Paragraph 5 attributes the income-happiness study to Daniel Kahneman.",
        },
        {
          id: "r8q40",
          kind: "person-match",
          text: "Q40. Developed the psychological concept of 'flow' as a pathway to happiness.",
          options: [
            { label: "A", text: "Martin Seligman" },
            { label: "B", text: "Sonja Lyubomirsky" },
            { label: "C", text: "Robert Waldinger" },
            { label: "D", text: "Daniel Kahneman" },
            { label: "E", text: "Mihaly Csikszentmihalyi" },
          ],
          answer: "E",
          explanation: "Paragraph 7 credits Csikszentmihalyi with the flow concept.",
        },
      ],
    },
  ],
};

export default readingTest8;