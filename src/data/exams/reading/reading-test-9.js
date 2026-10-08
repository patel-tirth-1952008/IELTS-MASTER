// Full-length IELTS Academic Reading Practice Test 9
// Passage 1: The Art of Perfumery (13 questions)
// Passage 2: The Rise of Urban Vertical Farming (13 questions)
// Passage 3: The Psychology of Procrastination (14 questions)
// Total: 40 questions · 60 minutes · Original Content

const readingTest9 = {
  id: "reading-test-9",
  type: "reading",
  title: "Academic Reading — Practice Test 9",
  description:
    "3 passages · 40 questions · 60 minutes. Complete Academic format: Perfumery history, vertical farming innovations, and procrastination psychology.",
  durationMin: 60,
  questions: 40,
  difficulty: "Hard",
  passages: [
    // ============================================================
    // PASSAGE 1 — The Art of Perfumery (Q1 - Q13)
    // ============================================================
    {
      id: "p1",
      title: "The Art of Perfumery",
      text: `The practice of creating pleasant scents is one of humanity's oldest art forms, dating back more than four thousand years. The word perfume itself derives from the Latin phrase per fumum, meaning 'through smoke', referring to the ancient religious practice of burning fragrant woods and resins to please the gods. Archaeological evidence suggests that the earliest known perfume-making facility was discovered in Cyprus, dating from approximately 2000 BCE, where researchers found extensive equipment for extracting fragrant oils from local plants and flowers.

The ancient Egyptians elevated perfumery to a sophisticated science and ceremonial art. Egyptian priests prepared complex scented preparations using ingredients including myrrh, frankincense, cinnamon, and lotus flowers, which were used in religious rituals, mummification processes, and daily cosmetic application. Queen Cleopatra was legendary for her extravagant use of perfumes, reportedly scenting the sails of her royal barge so heavily with rose essence that her approach could be detected from miles away. Egyptian perfumes were so highly valued that they were traded throughout the ancient Mediterranean world.

The techniques of modern perfumery were largely developed by Islamic scholars during the medieval period. The Persian polymath Avicenna, who lived from 980 to 1037 CE, invented the process of steam distillation around the year 1000, which allowed for the efficient extraction of pure essential oils from flower petals. This revolutionary technique produced the first true liquid perfumes dissolved in alcohol rather than the earlier oil-based or solid preparations. Avicenna's methods remain fundamental to perfume production today, more than a thousand years after their invention.

Modern perfumes are complex compositions typically containing between 20 and 100 different aromatic ingredients carefully blended by trained professionals known as 'noses' or master perfumers. Becoming a certified master perfumer requires exceptional natural ability combined with at least 10 years of specialized training. These rare experts must be capable of identifying and recalling thousands of individual scent compounds from memory. There are currently fewer than 500 recognized master perfumers worldwide, with the majority working for prestigious French fragrance houses in the historic perfume capital of Grasse.

Every modern perfume is constructed as a three-part architectural composition featuring top notes, heart notes, and base notes. Top notes are the lightest, most volatile compounds that provide the initial burst of fragrance when first applied but evaporate within 15 minutes. Heart notes, also called middle notes, emerge after the top notes fade and form the main character of the perfume, lasting several hours. Base notes consist of heavy, long-lasting ingredients such as sandalwood, musk, and vanilla that can persist on the skin for an entire day or longer.

The global perfume industry generates approximately 50 billion US dollars in annual sales, with France remaining the undisputed world leader in luxury fragrance production. The most expensive commercial perfume ever created, Clive Christian's No. 1 Imperial Majesty, retailed for 215,000 dollars per bottle, featuring extremely rare ingredients including a 50-year-old blend of jasmine, Tahitian vanilla, and bergamot. However, growing environmental concerns are forcing the industry to transition from traditional animal-derived ingredients and endangered plant materials toward sustainable synthetic alternatives created in laboratory settings.`,

      questions: [
        // Q1-5 — Sentence Completion
        {
          id: "r9q1",
          kind: "sentence-completion",
          text: "Q1. The word perfume comes from Latin meaning 'through ______'.",
          hint: "ONE WORD ONLY",
          answer: ["smoke"],
          explanation: "Paragraph 1 states per fumum means 'through smoke'.",
        },
        {
          id: "r9q2",
          kind: "sentence-completion",
          text: "Q2. The oldest known perfume facility was discovered in ______.",
          hint: "ONE WORD ONLY",
          answer: ["Cyprus"],
          explanation: "Paragraph 1 mentions the Cyprus discovery.",
        },
        {
          id: "r9q3",
          kind: "sentence-completion",
          text: "Q3. Cleopatra reportedly scented the ______ of her royal barge with rose essence.",
          hint: "ONE WORD ONLY",
          answer: ["sails"],
          explanation: "Paragraph 2 mentions scented sails.",
        },
        {
          id: "r9q4",
          kind: "sentence-completion",
          text: "Q4. The Persian polymath ______ invented steam distillation around 1000 CE.",
          hint: "ONE WORD ONLY",
          answer: ["Avicenna"],
          explanation: "Paragraph 3 credits Avicenna with the invention.",
        },
        {
          id: "r9q5",
          kind: "sentence-completion",
          text: "Q5. Master perfumers are often called ______.",
          hint: "ONE WORD ONLY",
          answer: ["noses"],
          explanation: "Paragraph 4 refers to master perfumers as 'noses'.",
        },

        // Q6-9 — True / False / Not Given
        {
          id: "r9q6",
          kind: "tfng",
          text: "Q6. Perfume-making began only a few hundred years ago.",
          answer: "False",
          options: ["True", "False", "Not Given"],
          explanation: "Paragraph 1 states perfume-making dates back more than 4,000 years.",
        },
        {
          id: "r9q7",
          kind: "tfng",
          text: "Q7. Egyptian perfumes were traded internationally in the ancient world.",
          answer: "True",
          options: ["True", "False", "Not Given"],
          explanation: "Paragraph 2 states Egyptian perfumes were traded throughout the Mediterranean.",
        },
        {
          id: "r9q8",
          kind: "tfng",
          text: "Q8. There are more than 1,000 master perfumers in the world today.",
          answer: "False",
          options: ["True", "False", "Not Given"],
          explanation: "Paragraph 4 states fewer than 500 master perfumers exist worldwide.",
        },
        {
          id: "r9q9",
          kind: "tfng",
          text: "Q9. The perfume industry is phasing out all animal-tested products by 2030.",
          answer: "Not Given",
          options: ["True", "False", "Not Given"],
          explanation: "The text mentions moving away from animal-derived ingredients but gives no specific date.",
        },

        // Q10-13 — Short Answer
        {
          id: "r9q10",
          kind: "short-answer",
          text: "Q10. How many years of training does becoming a master perfumer require?",
          hint: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
          answer: ["10 years", "at least 10 years", "ten years"],
          explanation: "Paragraph 4 states at least 10 years of training.",
        },
        {
          id: "r9q11",
          kind: "short-answer",
          text: "Q11. In which French city is the historic perfume capital located?",
          hint: "ONE WORD ONLY",
          answer: ["Grasse"],
          explanation: "Paragraph 4 identifies Grasse as the perfume capital.",
        },
        {
          id: "r9q12",
          kind: "short-answer",
          text: "Q12. Within how many minutes do perfume top notes typically evaporate?",
          hint: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
          answer: ["15 minutes", "within 15 minutes", "fifteen minutes"],
          explanation: "Paragraph 5 mentions top notes evaporate within 15 minutes.",
        },
        {
          id: "r9q13",
          kind: "short-answer",
          text: "Q13. What was the retail price of Clive Christian's most expensive perfume?",
          hint: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
          answer: ["215,000 dollars", "$215,000", "215000 dollars"],
          explanation: "Paragraph 6 states the price was 215,000 dollars per bottle.",
        },
      ],
    },

    // ============================================================
    // PASSAGE 2 — The Rise of Urban Vertical Farming (Q14 - Q26)
    // ============================================================
    {
      id: "p2",
      title: "The Rise of Urban Vertical Farming",
      paragraphs: [
        {
          label: "A",
          text: "As the global population approaches 10 billion by the year 2050, feeding humanity sustainably has emerged as one of the greatest challenges of the twenty-first century. Conventional agriculture already occupies approximately 40 percent of all habitable land on Earth and consumes roughly 70 percent of all freshwater withdrawals. Expanding traditional farming to meet rising food demand would require clearing vast additional areas of forest and wetland, accelerating biodiversity loss and climate change. Vertical farming offers a radical alternative that could help resolve this looming crisis.",
        },
        {
          label: "B",
          text: "The modern concept of vertical farming was first proposed in 1999 by American ecologist Dickson Despommier and his students at Columbia University in New York. Their original vision involved purpose-built skyscrapers growing food crops on dozens of stacked indoor levels within urban centres. Although full-scale vertical skyscraper farms have not yet materialized, the fundamental principles have been successfully implemented in warehouses, shipping containers, and converted industrial buildings across major cities worldwide.",
        },
        {
          label: "C",
          text: "Modern vertical farms rely on three key technological innovations. The first is hydroponics, a soil-free growing method where plant roots are suspended directly in nutrient-enriched water solutions. The second is aeroponics, an even more advanced technique where roots hang in open air and are periodically misted with nutrient sprays, reducing water consumption by up to 98 percent compared to conventional farming. The third essential technology is LED lighting, specifically engineered to produce only the red and blue wavelengths of light that plants actually use for photosynthesis, dramatically reducing energy requirements.",
        },
        {
          label: "D",
          text: "The environmental benefits of vertical farming are compelling and well-documented. These indoor facilities use approximately 95 percent less water than traditional field agriculture while producing yields up to 350 times greater per square metre. Vertical farms require no pesticides because their sealed environments prevent pest infestations, resulting in genuinely organic produce. Furthermore, by locating farms directly within cities, vertical operations eliminate the long-distance transportation that generates substantial carbon emissions and causes significant food spoilage before products reach consumers.",
        },
        {
          label: "E",
          text: "Despite these advantages, vertical farming faces significant commercial challenges. The enormous initial capital investment required to construct and equip these high-tech facilities makes them expensive to establish, with large commercial vertical farms costing between 10 and 100 million US dollars to build. Electricity bills for powering extensive LED lighting arrays and climate control systems represent an ongoing financial burden that can consume up to 40 percent of operating budgets. Consequently, most current vertical farms focus narrowly on high-value crops such as leafy greens, herbs, and strawberries, while staple crops like wheat, rice, and corn remain economically impractical.",
        },
        {
          label: "F",
          text: "Japan has emerged as the undisputed world leader in commercial vertical farming adoption, driven partly by severe shortages of flat arable farmland and partly by consumer willingness to pay premium prices for pesticide-free produce. The Spread Techno Farm in Kyoto Prefecture produces over 30,000 heads of lettuce every single day in a fully automated facility operated by just a handful of human workers. Singapore has similarly embraced vertical farming out of necessity, as the tiny island nation currently imports more than 90 percent of its food and seeks to achieve 30 percent domestic food production by the year 2030.",
        },
        {
          label: "G",
          text: "Looking toward the future, researchers are exploring exciting new frontiers for vertical farming applications. Experimental projects aim to develop vertical farms specifically designed for extreme environments including Arctic research stations, desert cities, and even eventual Mars colonies. Advances in artificial intelligence and robotics are rapidly automating planting, monitoring, and harvesting operations, further reducing labour costs. Although vertical farming will likely never completely replace traditional agriculture, it may play an increasingly vital role in building resilient urban food systems capable of withstanding climate disruptions and supply chain vulnerabilities.",
        },
      ],

      questions: [
        // Q14-18 — Paragraph Matching
        {
          id: "r9q14",
          kind: "paragraph-match",
          text: "Q14. A country that developed vertical farming due to limited farmland.",
          options: [
            { label: "A", text: "Global food challenge" },
            { label: "B", text: "Origin of vertical farming" },
            { label: "C", text: "Key growing technologies" },
            { label: "D", text: "Environmental benefits" },
            { label: "E", text: "Commercial challenges" },
            { label: "F", text: "Japan and Singapore examples" },
            { label: "G", text: "Future applications" },
          ],
          answer: "F",
          explanation: "Paragraph F discusses Japan's leadership and Singapore's necessity-driven adoption.",
        },
        {
          id: "r9q15",
          kind: "paragraph-match",
          text: "Q15. Reference to extreme environment applications like Mars colonies.",
          options: [
            { label: "A", text: "Global food challenge" },
            { label: "B", text: "Origin of vertical farming" },
            { label: "C", text: "Key growing technologies" },
            { label: "D", text: "Environmental benefits" },
            { label: "E", text: "Commercial challenges" },
            { label: "F", text: "Japan and Singapore examples" },
            { label: "G", text: "Future applications" },
          ],
          answer: "G",
          explanation: "Paragraph G mentions Mars colonies and extreme environment projects.",
        },
        {
          id: "r9q16",
          kind: "paragraph-match",
          text: "Q16. The academic who first proposed the modern vertical farming concept.",
          options: [
            { label: "A", text: "Global food challenge" },
            { label: "B", text: "Origin of vertical farming" },
            { label: "C", text: "Key growing technologies" },
            { label: "D", text: "Environmental benefits" },
            { label: "E", text: "Commercial challenges" },
            { label: "F", text: "Japan and Singapore examples" },
            { label: "G", text: "Future applications" },
          ],
          answer: "B",
          explanation: "Paragraph B credits Dickson Despommier at Columbia University.",
        },
        {
          id: "r9q17",
          kind: "paragraph-match",
          text: "Q17. The high operational costs that limit crop varieties grown in vertical farms.",
          options: [
            { label: "A", text: "Global food challenge" },
            { label: "B", text: "Origin of vertical farming" },
            { label: "C", text: "Key growing technologies" },
            { label: "D", text: "Environmental benefits" },
            { label: "E", text: "Commercial challenges" },
            { label: "F", text: "Japan and Singapore examples" },
            { label: "G", text: "Future applications" },
          ],
          answer: "E",
          explanation: "Paragraph E discusses high costs limiting production to high-value crops.",
        },
        {
          id: "r9q18",
          kind: "paragraph-match",
          text: "Q18. Statistics on how much land and water are used by conventional farming.",
          options: [
            { label: "A", text: "Global food challenge" },
            { label: "B", text: "Origin of vertical farming" },
            { label: "C", text: "Key growing technologies" },
            { label: "D", text: "Environmental benefits" },
            { label: "E", text: "Commercial challenges" },
            { label: "F", text: "Japan and Singapore examples" },
            { label: "G", text: "Future applications" },
          ],
          answer: "A",
          explanation: "Paragraph A gives statistics on 40% land use and 70% water withdrawals.",
        },

        // Q19-22 — Sentence Completion
        {
          id: "r9q19",
          kind: "sentence-completion",
          text: "Q19. The soil-free technique using nutrient water is known as ______.",
          hint: "ONE WORD ONLY",
          answer: ["hydroponics"],
          explanation: "Paragraph C defines hydroponics as the soil-free growing method.",
        },
        {
          id: "r9q20",
          kind: "sentence-completion",
          text: "Q20. ______ can reduce water consumption by up to 98 percent.",
          hint: "ONE WORD ONLY",
          answer: ["Aeroponics"],
          explanation: "Paragraph C states aeroponics reduces water use by 98%.",
        },
        {
          id: "r9q21",
          kind: "sentence-completion",
          text: "Q21. LED lights used in vertical farming produce only red and ______ wavelengths.",
          hint: "ONE WORD ONLY",
          answer: ["blue"],
          explanation: "Paragraph C mentions red and blue wavelengths.",
        },
        {
          id: "r9q22",
          kind: "sentence-completion",
          text: "Q22. The Spread Techno Farm in Japan produces lettuce heads using an automated ______.",
          hint: "ONE WORD ONLY",
          answer: ["facility"],
          explanation: "Paragraph F describes a fully automated facility.",
        },

        // Q23-26 — Short Answer
        {
          id: "r9q23",
          kind: "short-answer",
          text: "Q23. How much water (percentage) do vertical farms save compared to traditional agriculture?",
          hint: "NO MORE THAN TWO WORDS AND/OR A NUMBER",
          answer: ["95 percent", "95%"],
          explanation: "Paragraph D states 95% less water usage.",
        },
        {
          id: "r9q24",
          kind: "short-answer",
          text: "Q24. By how many times can vertical farm yields exceed conventional yields per square metre?",
          hint: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
          answer: ["350 times", "up to 350 times"],
          explanation: "Paragraph D mentions yields up to 350 times greater.",
        },
        {
          id: "r9q25",
          kind: "short-answer",
          text: "Q25. How many lettuce heads does the Spread Techno Farm produce daily?",
          hint: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
          answer: ["30,000", "over 30000", "over 30,000"],
          explanation: "Paragraph F states over 30,000 heads of lettuce per day.",
        },
        {
          id: "r9q26",
          kind: "short-answer",
          text: "Q26. By which year does Singapore aim to achieve 30 percent domestic food production?",
          hint: "ONE WORD OR NUMBER",
          answer: ["2030"],
          explanation: "Paragraph F mentions the 2030 target.",
        },
      ],
    },

    // ============================================================
    // PASSAGE 3 — The Psychology of Procrastination (Q27 - Q40)
    // ============================================================
    {
      id: "p3",
      title: "The Psychology of Procrastination",
      text: `Nearly every person on the planet has experienced the frustrating cycle of knowing exactly what they need to accomplish, yet repeatedly postponing the task in favour of less important or more pleasurable activities. This universal human behaviour, scientifically known as procrastination, has fascinated researchers for decades. Despite its common perception as mere laziness or poor time management, modern psychological research reveals procrastination to be a complex emotional phenomenon with deep roots in human neuroscience and personality.

Pioneering research by Canadian psychologist Timothy Pychyl at Carleton University has fundamentally reshaped scientific understanding of procrastination. Pychyl argues that procrastination is primarily an emotional regulation problem rather than a time management failure. When individuals face tasks that provoke negative feelings such as boredom, anxiety, frustration, or self-doubt, they instinctively seek immediate relief by engaging in alternative activities. This escape behaviour provides short-term emotional comfort while creating long-term costs that worsen the underlying anxiety.

Neuroscience research has identified the specific brain mechanisms underlying this behaviour. The limbic system, our ancient emotional brain region, constantly pushes us toward immediate pleasure and away from immediate discomfort. The prefrontal cortex, our evolutionarily newer rational brain region, understands the importance of long-term goals and future consequences. When these two systems conflict, as happens whenever we face an unpleasant but important task, the primitive limbic system often wins, overriding our rational intentions and driving us toward distraction and avoidance.

American psychologist Piers Steel developed the influential 'Temporal Motivation Theory' which mathematically models procrastination behaviour. According to Steel's equation, motivation to complete any task depends on four variables: expectancy (how likely success feels), value (how rewarding completion seems), impulsiveness (one's susceptibility to immediate temptations), and delay (how distant the deadline appears). Tasks with low expectancy, low value, high impulsiveness, and distant deadlines are overwhelmingly likely to be procrastinated indefinitely until crisis conditions emerge.

Chronic procrastination has significant negative consequences extending far beyond missed deadlines. A groundbreaking long-term study by psychologist Fuschia Sirois tracking over 10,000 participants found that habitual procrastinators suffer from substantially higher rates of cardiovascular disease, hypertension, and chronic stress compared to non-procrastinators. The mechanism appears to involve chronic cortisol elevation caused by persistent avoidance of unpleasant tasks and the resulting last-minute panic. Academically, procrastination correlates strongly with lower university grades and higher dropout rates.

Interestingly, perfectionism frequently underlies severe procrastination behaviours, representing a counterintuitive link that has surprised many researchers. Individuals with perfectionist tendencies often postpone starting tasks because they fear they cannot complete them to their impossibly high personal standards. By delaying indefinitely, perfectionists protect their fragile self-image, since any eventual poor performance can be attributed to lack of time rather than lack of ability. This psychological defence mechanism, however, ultimately produces worse outcomes than simply attempting imperfect work from the start.

Modern research has validated several effective strategies for overcoming procrastination tendencies. The 'two-minute rule' developed by productivity expert David Allen suggests that any task requiring less than two minutes should be completed immediately rather than postponed. The 'Pomodoro Technique' invented by Francesco Cirillo in the late 1980s involves working in focused 25-minute intervals separated by short five-minute breaks, making large tasks feel psychologically manageable. Research has also demonstrated that writing down specific implementation plans, such as deciding exactly when and where you will complete a task, more than doubles follow-through rates.

Self-compassion has emerged as perhaps the most powerful antidote to chronic procrastination. Research by psychologist Kristin Neff shows that individuals who treat themselves with kindness after procrastination episodes, rather than engaging in harsh self-criticism, are significantly less likely to procrastinate on future tasks. Self-criticism paradoxically increases procrastination by amplifying the negative emotions that initially trigger avoidance behaviour. Learning to acknowledge mistakes without judgment breaks the destructive cycle of guilt, shame, and further avoidance.

Despite extensive research progress, procrastination remains an area of active investigation. Scientists continue exploring genetic contributions, developmental origins in childhood, and digital-age factors such as smartphone notifications and social media that may be worsening procrastination tendencies among younger generations. Understanding this universal human challenge represents an important frontier for psychology, education, and public health in the twenty-first century.`,

      wordBank: [
        { label: "A", text: "limbic" },
        { label: "B", text: "emotional" },
        { label: "C", text: "self-compassion" },
        { label: "D", text: "perfectionism" },
        { label: "E", text: "cortisol" },
        { label: "F", text: "deadlines" },
        { label: "G", text: "rational" },
      ],

      questions: [
        // Q27-30 — Multiple Choice
        {
          id: "r9q27",
          kind: "mcq",
          text: "Q27. According to Pychyl, procrastination is primarily a problem of:",
          answer: "C",
          options: [
            { label: "A", text: "poor time management skills." },
            { label: "B", text: "lack of intelligence." },
            { label: "C", text: "emotional regulation." },
            { label: "D", text: "insufficient motivation." },
          ],
          explanation: "Paragraph 2 states Pychyl argues procrastination is an emotional regulation problem.",
        },
        {
          id: "r9q28",
          kind: "mcq",
          text: "Q28. Which brain region typically wins conflicts over whether to procrastinate?",
          answer: "A",
          options: [
            { label: "A", text: "The ancient limbic system." },
            { label: "B", text: "The rational prefrontal cortex." },
            { label: "C", text: "The visual cortex." },
            { label: "D", text: "The cerebellum." },
          ],
          explanation: "Paragraph 3 states the primitive limbic system often wins over rational intentions.",
        },
        {
          id: "r9q29",
          kind: "mcq",
          text: "Q29. According to Piers Steel's Temporal Motivation Theory, which factor increases procrastination?",
          answer: "D",
          options: [
            { label: "A", text: "High task value." },
            { label: "B", text: "Immediate deadlines." },
            { label: "C", text: "High success expectancy." },
            { label: "D", text: "High impulsiveness." },
          ],
          explanation: "Paragraph 4 identifies high impulsiveness as a factor increasing procrastination.",
        },
        {
          id: "r9q30",
          kind: "mcq",
          text: "Q30. Why do perfectionists tend to procrastinate severely?",
          answer: "B",
          options: [
            { label: "A", text: "They lack the necessary skills." },
            { label: "B", text: "They fear not meeting their own impossibly high standards." },
            { label: "C", text: "They enjoy working under extreme pressure." },
            { label: "D", text: "They have more distractions available." },
          ],
          explanation: "Paragraph 6 states perfectionists postpone tasks they fear they cannot complete to their standards.",
        },

        // Q31-35 — Summary Completion with Word Bank
        {
          id: "r9q31",
          kind: "summary-wordbank",
          text: "Q31. Procrastination summary: Pychyl views procrastination as primarily an ______ regulation problem.",
          answer: "B",
          explanation: "Pychyl calls it an emotional regulation problem (B: emotional).",
        },
        {
          id: "r9q32",
          kind: "summary-wordbank",
          text: "Q32. During conflict, the ______ system typically overrides rational thought.",
          answer: "A",
          explanation: "Paragraph 3 states the limbic system wins (A: limbic).",
        },
        {
          id: "r9q33",
          kind: "summary-wordbank",
          text: "Q33. Chronic procrastination increases ______ levels, leading to health problems.",
          answer: "E",
          explanation: "Paragraph 5 states procrastination elevates cortisol (E: cortisol).",
        },
        {
          id: "r9q34",
          kind: "summary-wordbank",
          text: "Q34. Severe procrastination is often rooted in ______, where high personal standards cause avoidance.",
          answer: "D",
          explanation: "Paragraph 6 links perfectionism to procrastination (D: perfectionism).",
        },
        {
          id: "r9q35",
          kind: "summary-wordbank",
          text: "Q35. ______ has emerged as the most powerful antidote to chronic procrastination.",
          answer: "C",
          explanation: "Paragraph 8 names self-compassion as the antidote (C: self-compassion).",
        },

        // Q36-40 — Person Matching
        {
          id: "r9q36",
          kind: "person-match",
          text: "Q36. Argued that procrastination is fundamentally about emotional regulation.",
          options: [
            { label: "A", text: "Timothy Pychyl" },
            { label: "B", text: "Piers Steel" },
            { label: "C", text: "Fuschia Sirois" },
            { label: "D", text: "David Allen" },
            { label: "E", text: "Francesco Cirillo" },
            { label: "F", text: "Kristin Neff" },
          ],
          answer: "A",
          explanation: "Paragraph 2 credits Pychyl with the emotional regulation theory.",
        },
        {
          id: "r9q37",
          kind: "person-match",
          text: "Q37. Developed a mathematical equation for predicting procrastination behaviour.",
          options: [
            { label: "A", text: "Timothy Pychyl" },
            { label: "B", text: "Piers Steel" },
            { label: "C", text: "Fuschia Sirois" },
            { label: "D", text: "David Allen" },
            { label: "E", text: "Francesco Cirillo" },
            { label: "F", text: "Kristin Neff" },
          ],
          answer: "B",
          explanation: "Paragraph 4 credits Piers Steel with the Temporal Motivation Theory.",
        },
        {
          id: "r9q38",
          kind: "person-match",
          text: "Q38. Tracked over 10,000 participants to link procrastination with cardiovascular disease.",
          options: [
            { label: "A", text: "Timothy Pychyl" },
            { label: "B", text: "Piers Steel" },
            { label: "C", text: "Fuschia Sirois" },
            { label: "D", text: "David Allen" },
            { label: "E", text: "Francesco Cirillo" },
            { label: "F", text: "Kristin Neff" },
          ],
          answer: "C",
          explanation: "Paragraph 5 credits Fuschia Sirois with the health research.",
        },
        {
          id: "r9q39",
          kind: "person-match",
          text: "Q39. Developed a technique involving 25-minute focused work intervals.",
          options: [
            { label: "A", text: "Timothy Pychyl" },
            { label: "B", text: "Piers Steel" },
            { label: "C", text: "Fuschia Sirois" },
            { label: "D", text: "David Allen" },
            { label: "E", text: "Francesco Cirillo" },
            { label: "F", text: "Kristin Neff" },
          ],
          answer: "E",
          explanation: "Paragraph 7 credits Cirillo with the Pomodoro Technique.",
        },
        {
          id: "r9q40",
          kind: "person-match",
          text: "Q40. Demonstrated that kindness toward oneself reduces future procrastination.",
          options: [
            { label: "A", text: "Timothy Pychyl" },
            { label: "B", text: "Piers Steel" },
            { label: "C", text: "Fuschia Sirois" },
            { label: "D", text: "David Allen" },
            { label: "E", text: "Francesco Cirillo" },
            { label: "F", text: "Kristin Neff" },
          ],
          answer: "F",
          explanation: "Paragraph 8 credits Kristin Neff with the self-compassion research.",
        },
      ],
    },
  ],
};

export default readingTest9;