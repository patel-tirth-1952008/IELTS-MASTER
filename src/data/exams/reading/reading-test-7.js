// Full-length IELTS Academic Reading Practice Test 7
// Passage 1: The Secret Life of Fungi (13 questions)
// Passage 2: The Evolution of Public Libraries (13 questions)
// Passage 3: The Science of Human Memory (14 questions)
// Total: 40 questions · 60 minutes · Original Content

const readingTest7 = {
  id: "reading-test-7",
  type: "reading",
  title: "Academic Reading — Practice Test 7",
  description:
    "3 passages · 40 questions · 60 minutes. Complete Academic format: Mycorrhizal fungi networks, library evolution, and memory science.",
  durationMin: 60,
  questions: 40,
  difficulty: "Hard",
  passages: [
    // ============================================================
    // PASSAGE 1 — The Secret Life of Fungi (Q1 - Q13)
    // ============================================================
    {
      id: "p1",
      title: "The Secret Life of Fungi",
      text: `Beneath every forest floor lies an extraordinary network so vast and intricate that scientists have begun calling it the 'wood wide web'. This hidden underground system is composed of microscopic fungal threads called mycelium, which spread through the soil in filaments thinner than a single human hair. A single teaspoon of healthy forest soil can contain over seven miles of these fungal filaments interconnecting the roots of hundreds of trees and plants.

The relationship between trees and fungi, known as mycorrhizal symbiosis, dates back approximately 450 million years to when the first plants colonised land. Fossil evidence suggests that terrestrial plant life could never have evolved without this crucial fungal partnership. The fungi provide trees with essential water and nutrients, particularly phosphorus and nitrogen, which the fungal threads can extract from the soil far more efficiently than plant roots alone. In exchange, trees supply the fungi with sugars produced through photosynthesis, which the fungi cannot manufacture themselves.

Pioneering research in this field was conducted by Canadian ecologist Suzanne Simard, whose groundbreaking 1997 study published in the journal Nature demonstrated that trees actively share resources through these fungal networks. Using radioactive carbon isotopes as tracers, Simard proved that older, larger trees, which she termed 'mother trees', transfer carbon, nitrogen, and even defensive chemical signals to younger saplings struggling in the shaded understory. Remarkably, this transfer appears to be selective, with mother trees preferentially nourishing their own offspring over unrelated seedlings.

The implications of these discoveries have revolutionised our understanding of forest ecosystems. Rather than viewing forests as collections of individual trees competing fiercely for sunlight and resources, ecologists now recognise forests as cooperative communities in which members communicate and share with one another. When a tree is attacked by harmful insects, it can release warning chemicals through the mycorrhizal network, alerting neighbouring trees to activate their own chemical defences before the pest arrives.

Beyond ecological significance, fungi play critical roles in human industries and medicine. Penicillin, the world's first antibiotic, was discovered by Alexander Fleming in 1928 from the common Penicillium mould. Today, approximately 40 percent of all pharmaceutical drugs are derived from fungal compounds, including cholesterol-lowering statins and essential immunosuppressant medications used in organ transplantation. In the culinary world, yeasts have been fermenting bread, beer, and wine for over nine thousand years.

Despite their enormous importance, fungi remain understudied compared to plants and animals. Scientists estimate that only about 150,000 of the planet's five million fungal species have been formally described and catalogued. Climate change, deforestation, and intensive agricultural practices are now threatening these vital underground networks faster than researchers can document them. Preserving fungal biodiversity is increasingly recognised as being as critical to planetary health as protecting rainforests and coral reefs.`,

      questions: [
        // Q1-5 — Sentence Completion (ONE WORD ONLY)
        {
          id: "r7q1",
          kind: "sentence-completion",
          text: "Q1. The vast fungal underground network has been nicknamed the wood wide ______.",
          hint: "ONE WORD ONLY",
          answer: ["web"],
          explanation: "Paragraph 1 states scientists call it the 'wood wide web'.",
        },
        {
          id: "r7q2",
          kind: "sentence-completion",
          text: "Q2. The microscopic fungal threads spreading through soil are called ______.",
          hint: "ONE WORD ONLY",
          answer: ["mycelium"],
          explanation: "Paragraph 1 refers to microscopic fungal threads called mycelium.",
        },
        {
          id: "r7q3",
          kind: "sentence-completion",
          text: "Q3. In exchange for nutrients, trees provide fungi with ______ made via photosynthesis.",
          hint: "ONE WORD ONLY",
          answer: ["sugars"],
          explanation: "Paragraph 2 states trees supply fungi with sugars produced through photosynthesis.",
        },
        {
          id: "r7q4",
          kind: "sentence-completion",
          text: "Q4. Suzanne Simard used radioactive ______ isotopes to track resource transfers between trees.",
          hint: "ONE WORD ONLY",
          answer: ["carbon"],
          explanation: "Paragraph 3 mentions using radioactive carbon isotopes as tracers.",
        },
        {
          id: "r7q5",
          kind: "sentence-completion",
          text: "Q5. When attacked by pests, trees release warning ______ via the fungal network.",
          hint: "ONE WORD ONLY",
          answer: ["chemicals"],
          explanation: "Paragraph 4 describes trees releasing warning chemicals through the mycorrhizal network.",
        },

        // Q6-9 — True / False / Not Given
        {
          id: "r7q6",
          kind: "tfng",
          text: "Q6. Mycorrhizal symbiosis began only a few million years ago.",
          answer: "False",
          options: ["True", "False", "Not Given"],
          explanation: "Paragraph 2 states the relationship dates back approximately 450 million years.",
        },
        {
          id: "r7q7",
          kind: "tfng",
          text: "Q7. Mother trees distribute nutrients equally among all nearby young trees.",
          answer: "False",
          options: ["True", "False", "Not Given"],
          explanation: "Paragraph 3 states mother trees preferentially nourish their own offspring over unrelated seedlings.",
        },
        {
          id: "r7q8",
          kind: "tfng",
          text: "Q8. Suzanne Simard currently works at a research institute in Europe.",
          answer: "Not Given",
          options: ["True", "False", "Not Given"],
          explanation: "The text identifies Simard as Canadian but does not mention her current workplace.",
        },
        {
          id: "r7q9",
          kind: "tfng",
          text: "Q9. Most fungal species on Earth have been scientifically described.",
          answer: "False",
          options: ["True", "False", "Not Given"],
          explanation: "Paragraph 6 states only 150,000 of 5 million fungal species have been catalogued.",
        },

        // Q10-13 — Short Answer
        {
          id: "r7q10",
          kind: "short-answer",
          text: "Q10. How many miles of fungal filaments can one teaspoon of forest soil contain?",
          hint: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
          answer: ["seven miles", "7 miles", "over seven miles"],
          explanation: "Paragraph 1 states a teaspoon can contain over seven miles of fungal filaments.",
        },
        {
          id: "r7q11",
          kind: "short-answer",
          text: "Q11. Who discovered penicillin from Penicillium mould?",
          hint: "NO MORE THAN THREE WORDS",
          answer: ["Alexander Fleming", "Fleming"],
          explanation: "Paragraph 5 states penicillin was discovered by Alexander Fleming.",
        },
        {
          id: "r7q12",
          kind: "short-answer",
          text: "Q12. What percentage of pharmaceutical drugs are derived from fungal compounds?",
          hint: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
          answer: ["40 percent", "40%", "about 40%"],
          explanation: "Paragraph 5 states approximately 40 percent of pharmaceutical drugs come from fungi.",
        },
        {
          id: "r7q13",
          kind: "short-answer",
          text: "Q13. For how many years have yeasts been used in fermentation?",
          hint: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
          answer: ["nine thousand years", "9000 years", "over 9000 years"],
          explanation: "Paragraph 5 states yeasts have been fermenting for over nine thousand years.",
        },
      ],
    },

    // ============================================================
    // PASSAGE 2 — The Evolution of Public Libraries (Q14 - Q26)
    // ============================================================
    {
      id: "p2",
      title: "The Evolution of Public Libraries",
      paragraphs: [
        {
          label: "A",
          text: "The concept of organized book collections stretches back over four thousand years. The earliest known library was discovered in the ancient city of Ebla in modern-day Syria, dating from around 2500 BCE. This collection comprised over 1,800 clay tablets containing administrative records, trade agreements, and literary texts written in cuneiform script. However, these early archives were strictly private institutions, accessible only to royal officials, religious authorities, and elite scribes who possessed the rare ability to read and write.",
        },
        {
          label: "B",
          text: "The most legendary library of the ancient world was the Great Library of Alexandria, established in Egypt around 283 BCE under Ptolemy I Soter. At its peak, Alexandria reportedly housed between 400,000 and 700,000 papyrus scrolls, representing the accumulated knowledge of the Greek, Persian, Indian, and Egyptian worlds. The library employed hundreds of scholars who translated and copied texts from across the known world. Although its catastrophic destruction remains shrouded in historical mystery, the library's loss is remembered as one of humanity's greatest intellectual tragedies.",
        },
        {
          label: "C",
          text: "During the European Middle Ages, book preservation shifted almost entirely to monasteries, where monks laboriously copied religious manuscripts by hand in dedicated writing rooms called scriptoria. A single illuminated Bible could take over four years to complete and required the skins of more than 200 animals to produce the parchment. These medieval libraries were small, typically containing fewer than a hundred volumes, and books were literally chained to reading desks to prevent theft. Access remained restricted to clergy and visiting scholars.",
        },
        {
          label: "D",
          text: "The invention of the mechanical printing press by Johannes Gutenberg in Germany around 1440 fundamentally transformed book production and library accessibility. Before Gutenberg, producing a single book was a months-long handcraft; afterwards, printers could produce hundreds of identical copies in weeks. By 1500, European printers had produced an estimated 20 million printed books, dramatically reducing prices and expanding literacy beyond the clerical elite. However, truly public libraries open to ordinary citizens remained extremely rare throughout the Renaissance period.",
        },
        {
          label: "E",
          text: "The modern public library movement began in earnest during the nineteenth century, driven largely by social reformers who believed that universal access to books was essential for democracy and civic improvement. The United Kingdom passed the groundbreaking Public Libraries Act in 1850, authorizing local councils to establish free lending libraries funded through municipal taxes. The movement received a massive boost from Scottish-American industrialist Andrew Carnegie, who personally funded the construction of 2,509 public libraries across the English-speaking world between 1883 and 1929, investing the equivalent of several billion dollars in today's money.",
        },
        {
          label: "F",
          text: "The twentieth century witnessed the professionalization of library science as a formal academic discipline. Librarians developed sophisticated cataloguing systems, most notably the Dewey Decimal Classification created by Melvil Dewey in 1876, which organized knowledge into ten main divisions. Libraries expanded their services beyond book lending to include newspaper reading rooms, children's story hours, adult education classes, and community meeting spaces. By the mid-1900s, most major cities worldwide boasted comprehensive public library systems serving millions of readers annually.",
        },
        {
          label: "G",
          text: "In the twenty-first century, libraries face unprecedented challenges and transformations driven by digital technology. The rise of e-books, online databases, and search engines like Google has fundamentally altered how people access information. Rather than becoming obsolete as some predicted, modern libraries have successfully reinvented themselves as community hubs offering free Wi-Fi, computer training programs, maker spaces with 3D printers, and digital literacy workshops. Research consistently shows that libraries remain among the most trusted and valued public institutions, with over 1.4 billion library visits recorded in the United States alone each year.",
        },
      ],

      questions: [
        // Q14-18 — Paragraph Matching (A-G)
        {
          id: "r7q14",
          kind: "paragraph-match",
          text: "Q14. The role of a wealthy industrialist in funding library construction worldwide.",
          options: [
            { label: "A", text: "Ancient Ebla archives" },
            { label: "B", text: "Library of Alexandria" },
            { label: "C", text: "Medieval monastic libraries" },
            { label: "D", text: "Impact of the printing press" },
            { label: "E", text: "Nineteenth-century public library movement" },
            { label: "F", text: "Twentieth-century professionalization" },
            { label: "G", text: "Digital-age transformation" },
          ],
          answer: "E",
          explanation: "Paragraph E details Andrew Carnegie funding 2,509 libraries.",
        },
        {
          id: "r7q15",
          kind: "paragraph-match",
          text: "Q15. A description of how libraries have adapted to compete with modern internet services.",
          options: [
            { label: "A", text: "Ancient Ebla archives" },
            { label: "B", text: "Library of Alexandria" },
            { label: "C", text: "Medieval monastic libraries" },
            { label: "D", text: "Impact of the printing press" },
            { label: "E", text: "Nineteenth-century public library movement" },
            { label: "F", text: "Twentieth-century professionalization" },
            { label: "G", text: "Digital-age transformation" },
          ],
          answer: "G",
          explanation: "Paragraph G describes libraries reinventing themselves as community hubs with digital services.",
        },
        {
          id: "r7q16",
          kind: "paragraph-match",
          text: "Q16. Reference to a famous ancient library whose destruction remains unexplained.",
          options: [
            { label: "A", text: "Ancient Ebla archives" },
            { label: "B", text: "Library of Alexandria" },
            { label: "C", text: "Medieval monastic libraries" },
            { label: "D", text: "Impact of the printing press" },
            { label: "E", text: "Nineteenth-century public library movement" },
            { label: "F", text: "Twentieth-century professionalization" },
            { label: "G", text: "Digital-age transformation" },
          ],
          answer: "B",
          explanation: "Paragraph B discusses the Library of Alexandria and its mysterious destruction.",
        },
        {
          id: "r7q17",
          kind: "paragraph-match",
          text: "Q17. Examples of books being secured against theft in religious institutions.",
          options: [
            { label: "A", text: "Ancient Ebla archives" },
            { label: "B", text: "Library of Alexandria" },
            { label: "C", text: "Medieval monastic libraries" },
            { label: "D", text: "Impact of the printing press" },
            { label: "E", text: "Nineteenth-century public library movement" },
            { label: "F", text: "Twentieth-century professionalization" },
            { label: "G", text: "Digital-age transformation" },
          ],
          answer: "C",
          explanation: "Paragraph C mentions books chained to reading desks in monasteries.",
        },
        {
          id: "r7q18",
          kind: "paragraph-match",
          text: "Q18. The development of a formal classification system for organizing books.",
          options: [
            { label: "A", text: "Ancient Ebla archives" },
            { label: "B", text: "Library of Alexandria" },
            { label: "C", text: "Medieval monastic libraries" },
            { label: "D", text: "Impact of the printing press" },
            { label: "E", text: "Nineteenth-century public library movement" },
            { label: "F", text: "Twentieth-century professionalization" },
            { label: "G", text: "Digital-age transformation" },
          ],
          answer: "F",
          explanation: "Paragraph F describes the Dewey Decimal Classification created in 1876.",
        },

        // Q19-22 — Sentence Completion (NO MORE THAN TWO WORDS)
        {
          id: "r7q19",
          kind: "sentence-completion",
          text: "Q19. The earliest known library at Ebla contained over 1,800 ______.",
          hint: "NO MORE THAN TWO WORDS",
          answer: ["clay tablets"],
          explanation: "Paragraph A mentions 1,800 clay tablets at Ebla.",
        },
        {
          id: "r7q20",
          kind: "sentence-completion",
          text: "Q20. Medieval monks produced manuscripts in dedicated writing rooms called ______.",
          hint: "NO MORE THAN TWO WORDS",
          answer: ["scriptoria"],
          explanation: "Paragraph C refers to writing rooms called scriptoria.",
        },
        {
          id: "r7q21",
          kind: "sentence-completion",
          text: "Q21. The 1850 UK ______ Act authorized free local lending libraries.",
          hint: "NO MORE THAN TWO WORDS",
          answer: ["Public Libraries"],
          explanation: "Paragraph E references the Public Libraries Act of 1850.",
        },
        {
          id: "r7q22",
          kind: "sentence-completion",
          text: "Q22. Modern libraries now offer ______ workshops to help users navigate online tools.",
          hint: "NO MORE THAN TWO WORDS",
          answer: ["digital literacy"],
          explanation: "Paragraph G mentions digital literacy workshops.",
        },

        // Q23-26 — Short Answer
        {
          id: "r7q23",
          kind: "short-answer",
          text: "Q23. How many papyrus scrolls did Alexandria house at its peak?",
          hint: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
          answer: ["400,000 to 700,000", "400000 to 700000"],
          explanation: "Paragraph B states Alexandria housed between 400,000 and 700,000 scrolls.",
        },
        {
          id: "r7q24",
          kind: "short-answer",
          text: "Q24. How many animal skins were needed to produce parchment for one illuminated Bible?",
          hint: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
          answer: ["over 200", "200 animals", "more than 200"],
          explanation: "Paragraph C states Bible production required more than 200 animal skins.",
        },
        {
          id: "r7q25",
          kind: "short-answer",
          text: "Q25. By what year had European printers produced 20 million printed books?",
          hint: "ONE WORD OR NUMBER",
          answer: ["1500"],
          explanation: "Paragraph D states 20 million books were produced by 1500.",
        },
        {
          id: "r7q26",
          kind: "short-answer",
          text: "Q26. How many libraries did Andrew Carnegie fund worldwide?",
          hint: "NO MORE THAN THREE WORDS AND/OR A NUMBER",
          answer: ["2509", "2,509", "2509 libraries"],
          explanation: "Paragraph E states Carnegie funded 2,509 public libraries.",
        },
      ],
    },

    // ============================================================
    // PASSAGE 3 — The Science of Human Memory (Q27 - Q40)
    // ============================================================
    {
      id: "p3",
      title: "The Science of Human Memory",
      text: `Human memory is not a single unified system but rather a complex collection of distinct cognitive processes operating across multiple brain regions. For centuries, philosophers compared memory to a wax tablet upon which experiences were simply engraved. Modern neuroscience, however, reveals memory to be an active, reconstructive process that constantly shapes and reshapes our personal narratives, often with surprising inaccuracy.

The foundational model of modern memory research was proposed by American psychologists Richard Atkinson and Richard Shiffrin in 1968. Their multi-store model identified three distinct memory systems operating in sequence. Sensory memory holds raw perceptual information for mere milliseconds before it fades. Short-term memory, with a storage capacity of approximately seven items at any one time, maintains information for roughly thirty seconds unless actively rehearsed. Long-term memory, by contrast, can store virtually unlimited information for decades or even an entire lifetime.

Pioneering studies by British neuropsychologist Alan Baddeley significantly refined this model during the 1970s. Baddeley demonstrated that short-term memory is not a single storage unit but rather a complex working memory system containing multiple specialized components. These include the phonological loop, which processes verbal information through silent inner speech, and the visuospatial sketchpad, which handles visual and spatial data. His research explained why most adults can simultaneously remember a phone number while visualizing driving directions without the two tasks interfering with each other.

Long-term memory itself is subdivided into two major categories: declarative memory for conscious facts and events, and procedural memory for unconscious skills like riding a bicycle. Within declarative memory, Canadian psychologist Endel Tulving distinguished between episodic memory, which stores specific personal experiences tied to time and place, and semantic memory, which contains general factual knowledge about the world. Famously, severely amnesic patients may lose all episodic memories of their own lives while retaining complete semantic knowledge of language and world history.

Perhaps the most startling discovery in memory research is that human memories are highly unreliable and susceptible to distortion. American cognitive psychologist Elizabeth Loftus conducted groundbreaking experiments in the 1970s demonstrating that eyewitness testimony can be systematically altered by the wording of questions asked afterwards. In one famous study, participants who watched a car accident video reported significantly higher speeds when asked how fast the cars were going when they 'smashed' into each other, compared to those asked using the word 'contacted'. Loftus's research has had profound implications for criminal justice systems worldwide, leading to major reforms in how police interview witnesses.

Even more remarkably, Loftus demonstrated that entire false memories can be implanted in the human mind through suggestive questioning. In her 'Lost in the Mall' study, 25 percent of adult participants came to vividly 'remember' being lost in a shopping centre as a child, an event that had never actually occurred. These findings have fundamentally transformed how courts evaluate recovered memory testimony in abuse cases.

Modern neuroscience has identified the hippocampus, a seahorse-shaped structure deep in the brain, as the critical region for forming new long-term memories. The tragic case of patient Henry Molaison, known in scientific literature as H.M., provided invaluable insights after both his hippocampi were surgically removed in 1953 to treat severe epilepsy. Following the operation, H.M. could no longer form new episodic memories, though his procedural memory and childhood memories remained intact, proving that different memory types rely on distinct brain structures.

Promising recent research suggests that memory consolidation occurs primarily during sleep, particularly during the REM and deep sleep stages. Studies by neuroscientist Matthew Walker have shown that participants deprived of sleep demonstrate a 40 percent reduction in their ability to form new memories compared to well-rested controls. These findings underscore the critical importance of adequate sleep for learning, academic performance, and healthy cognitive aging throughout life.`,

      wordBank: [
        { label: "A", text: "unreliable" },
        { label: "B", text: "permanent" },
        { label: "C", text: "sensory" },
        { label: "D", text: "procedural" },
        { label: "E", text: "sleep" },
        { label: "F", text: "visual" },
        { label: "G", text: "verbal" },
      ],

      questions: [
        // Q27-30 — Multiple Choice
        {
          id: "r7q27",
          kind: "mcq",
          text: "Q27. What does modern neuroscience reveal about human memory?",
          answer: "C",
          options: [
            { label: "A", text: "It operates like a wax tablet recording experiences." },
            { label: "B", text: "It is a single unified cognitive system." },
            { label: "C", text: "It is an active, reconstructive process prone to inaccuracy." },
            { label: "D", text: "It becomes more accurate as time passes." },
          ],
          explanation: "Paragraph 1 states memory is an active reconstructive process that often has surprising inaccuracy.",
        },
        {
          id: "r7q28",
          kind: "mcq",
          text: "Q28. According to the Atkinson-Shiffrin model, short-term memory can hold approximately:",
          answer: "B",
          options: [
            { label: "A", text: "three items for 10 seconds." },
            { label: "B", text: "seven items for 30 seconds." },
            { label: "C", text: "twelve items for one minute." },
            { label: "D", text: "unlimited items indefinitely." },
          ],
          explanation: "Paragraph 2 states short-term memory holds about seven items for roughly thirty seconds.",
        },
        {
          id: "r7q29",
          kind: "mcq",
          text: "Q29. What did Elizabeth Loftus's 'smashed vs contacted' study demonstrate?",
          answer: "D",
          options: [
            { label: "A", text: "Eyewitnesses always provide accurate testimony." },
            { label: "B", text: "Memory improves with repeated questioning." },
            { label: "C", text: "Car crashes are easily remembered correctly." },
            { label: "D", text: "The wording of questions can alter witness recollections." },
          ],
          explanation: "Paragraph 5 shows that word choice ('smashed' vs 'contacted') altered witnesses' speed estimates.",
        },
        {
          id: "r7q30",
          kind: "mcq",
          text: "Q30. The case of Henry Molaison (H.M.) proved that:",
          answer: "A",
          options: [
            { label: "A", text: "different memory types depend on distinct brain structures." },
            { label: "B", text: "the hippocampus is unnecessary for memory formation." },
            { label: "C", text: "surgery always improves memory functioning." },
            { label: "D", text: "childhood memories are permanently lost after brain damage." },
          ],
          explanation: "Paragraph 7 shows H.M. retained procedural and childhood memories but could not form new ones.",
        },

        // Q31-35 — Summary Completion with Word Bank
        {
          id: "r7q31",
          kind: "summary-wordbank",
          text: "Q31. Memory summary: The phonological loop in working memory processes ______ information.",
          answer: "G",
          explanation: "Paragraph 3 states the phonological loop processes verbal information (G: verbal).",
        },
        {
          id: "r7q32",
          kind: "summary-wordbank",
          text: "Q32. The visuospatial sketchpad handles ______ and spatial data.",
          answer: "F",
          explanation: "Paragraph 3 says the sketchpad handles visual and spatial data (F: visual).",
        },
        {
          id: "r7q33",
          kind: "summary-wordbank",
          text: "Q33. Unconscious skills like cycling fall under ______ memory.",
          answer: "D",
          explanation: "Paragraph 4 refers to procedural memory for unconscious skills (D: procedural).",
        },
        {
          id: "r7q34",
          kind: "summary-wordbank",
          text: "Q34. Loftus's research proves that human memory is fundamentally ______.",
          answer: "A",
          explanation: "Paragraph 5 shows memory is highly unreliable (A: unreliable).",
        },
        {
          id: "r7q35",
          kind: "summary-wordbank",
          text: "Q35. Memory consolidation happens mainly during ______.",
          answer: "E",
          explanation: "Paragraph 8 states memory consolidation occurs during sleep (E: sleep).",
        },

        // Q36-40 — Person Matching
        {
          id: "r7q36",
          kind: "person-match",
          text: "Q36. Proposed the three-store model distinguishing sensory, short-term, and long-term memory.",
          options: [
            { label: "A", text: "Atkinson and Shiffrin" },
            { label: "B", text: "Alan Baddeley" },
            { label: "C", text: "Endel Tulving" },
            { label: "D", text: "Elizabeth Loftus" },
            { label: "E", text: "Matthew Walker" },
          ],
          answer: "A",
          explanation: "Paragraph 2 attributes the multi-store model to Atkinson and Shiffrin.",
        },
        {
          id: "r7q37",
          kind: "person-match",
          text: "Q37. Refined short-term memory into a working memory system with multiple components.",
          options: [
            { label: "A", text: "Atkinson and Shiffrin" },
            { label: "B", text: "Alan Baddeley" },
            { label: "C", text: "Endel Tulving" },
            { label: "D", text: "Elizabeth Loftus" },
            { label: "E", text: "Matthew Walker" },
          ],
          answer: "B",
          explanation: "Paragraph 3 credits Baddeley with the working memory model.",
        },
        {
          id: "r7q38",
          kind: "person-match",
          text: "Q38. Distinguished between episodic memory for personal events and semantic memory for facts.",
          options: [
            { label: "A", text: "Atkinson and Shiffrin" },
            { label: "B", text: "Alan Baddeley" },
            { label: "C", text: "Endel Tulving" },
            { label: "D", text: "Elizabeth Loftus" },
            { label: "E", text: "Matthew Walker" },
          ],
          answer: "C",
          explanation: "Paragraph 4 credits Tulving with the episodic/semantic distinction.",
        },
        {
          id: "r7q39",
          kind: "person-match",
          text: "Q39. Showed that completely fictional childhood memories could be successfully implanted.",
          options: [
            { label: "A", text: "Atkinson and Shiffrin" },
            { label: "B", text: "Alan Baddeley" },
            { label: "C", text: "Endel Tulving" },
            { label: "D", text: "Elizabeth Loftus" },
            { label: "E", text: "Matthew Walker" },
          ],
          answer: "D",
          explanation: "Paragraph 6 describes Loftus's 'Lost in the Mall' study implanting false memories.",
        },
        {
          id: "r7q40",
          kind: "person-match",
          text: "Q40. Demonstrated that sleep deprivation causes a 40 percent reduction in memory formation.",
          options: [
            { label: "A", text: "Atkinson and Shiffrin" },
            { label: "B", text: "Alan Baddeley" },
            { label: "C", text: "Endel Tulving" },
            { label: "D", text: "Elizabeth Loftus" },
            { label: "E", text: "Matthew Walker" },
          ],
          answer: "E",
          explanation: "Paragraph 8 attributes the sleep deprivation findings to Matthew Walker.",
        },
      ],
    },
  ],
};

export default readingTest7;