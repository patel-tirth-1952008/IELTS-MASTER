const speakingTest5 = {
  id: "speaking-test-5",
  type: "speaking",
  title: "Academic Speaking — Practice Test 5",
  description: "Part 1 (4-5 min) + Part 2 (3-4 min) + Part 3 (4-5 min). Complete IELTS Speaking simulation with examiner audio.",
  durationMin: 14,
  questions: 3,
  difficulty: "Hard",

  cueCards: [
    `PART 1: FAMILIAR TOPICS\n\nFood & Cooking:\n• Who does most of the cooking in your household?\n• Do you enjoy cooking healthy meals at home? [Why?]\n\nBooks & Reading:\n• Do you prefer reading physical books or e-books?\n• What kind of books did you enjoy reading when you were younger?`,
    `PART 2: CUE CARD\n\nDescribe an ambitious goal that you set for yourself and successfully achieved.\n\nYou should say:\n• what the goal was and when you set it\n• why this goal was challenging or difficult for you\n• what specific steps you took to achieve it\n\nand explain how you felt after you achieved this goal.`,
    `PART 3: DISCUSSION TOPICS\n\nAmbition, Success & Personal Goals:\n• Do you think young people today are more ambitious than previous generations?\n• How has society's definition of "success" changed over the last few decades?\n• Should schools focus more on competitive success or on collaborative teamwork?`,
  ],

  parts: [
    {
      partNumber: 1,
      title: "PART 1: Food & Books",
      instructions: "The examiner asks you about yourself, your home, work or studies and other familiar topics.",
      prompt: `Food & Cooking:\n• Who does most of the cooking in your household?\n• Do you enjoy cooking healthy meals at home? [Why?]\n\nBooks & Reading:\n• Do you prefer reading physical books or e-books?\n• What kind of books did you enjoy reading when you were younger?`,
    },
    {
      partNumber: 2,
      title: "PART 2: Ambitious Goal",
      instructions: "You will have to talk about the topic for one to two minutes. You have one minute to think about what you are going to say. You can make some notes to help you if you wish.",
      cueCard: {
        title: "Describe an ambitious goal that you set for yourself and successfully achieved.",
        bulletPoints: [
          "what the goal was and when you set it",
          "why this goal was challenging or difficult for you",
          "what specific steps you took to achieve it",
        ],
        explanation: "and explain how you felt after you achieved this goal.",
      },
      prompt: `Describe an ambitious goal that you set for yourself and successfully achieved.\n\nYou should say:\n• what the goal was and when you set it\n• why this goal was challenging or difficult for you\n• what specific steps you took to achieve it\n\nand explain how you felt after you achieved this goal.`,
    },
    {
      partNumber: 3,
      title: "PART 3: Ambition & Societal Definition of Success",
      instructions: "The examiner will ask further questions connected to the topic in Part 2.",
      prompt: `Discussion Topics: Ambition & Success\n\nIndividual Ambition:\n• Do you think young people today are more ambitious than previous generations?\n• How has society's definition of "success" changed over the last few decades?\n\nEducational Priorities:\n• Should schools focus more on competitive success or on collaborative teamwork?`,
    },
  ],
};

export default speakingTest5;