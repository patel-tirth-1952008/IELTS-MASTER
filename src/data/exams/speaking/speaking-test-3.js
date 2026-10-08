const speakingTest3 = {
  id: "speaking-test-3",
  type: "speaking",
  title: "Academic Speaking — Practice Test 3",
  description: "Part 1 (4-5 min) + Part 2 (3-4 min) + Part 3 (4-5 min). Complete IELTS Speaking simulation with examiner audio.",
  durationMin: 14,
  questions: 3,
  difficulty: "Medium",

  cueCards: [
    `PART 1: FAMILIAR TOPICS\n\nHometown & Neighborhood:\n• Where is your hometown located, and what kind of place is it?\n• What do you like most about your neighborhood?\n• Has your hometown changed much in recent years?\n\nSmartphones & Communication:\n• How often do you use messaging apps to talk to friends?\n• Do you prefer making phone calls or sending text messages? [Why?]`,
    `PART 2: CUE CARD\n\nDescribe a memorable journey or trip you have taken.\n\nYou should say:\n• where you went and when\n• how you travelled there\n• what you did during the trip\n\nand explain why this journey was so memorable for you.`,
    `PART 3: DISCUSSION TOPICS\n\nTravel & Tourism Industry:\n• How has international travel changed over the past few decades?\n• What impact does heavy tourism have on local cultures and environments?\n• Do you think eco-tourism will become more popular in the future?`,
  ],

  parts: [
    {
      partNumber: 1,
      title: "PART 1: Hometown & Digital Communication",
      instructions: "The examiner asks you about yourself, your home, work or studies and other familiar topics.",
      prompt: `Hometown & Neighborhood:\n• Where is your hometown located, and what kind of place is it?\n• What do you like most about your neighborhood?\n• Has your hometown changed much in recent years?\n\nSmartphones & Communication:\n• How often do you use messaging apps to talk to friends?\n• Do you prefer making phone calls or sending text messages? [Why?]`,
    },
    {
      partNumber: 2,
      title: "PART 2: Memorable Journey",
      instructions: "You will have to talk about the topic for one to two minutes. You have one minute to think about what you are going to say. You can make some notes to help you if you wish.",
      cueCard: {
        title: "Describe a memorable journey or trip you have taken.",
        bulletPoints: [
          "where you went and when",
          "how you travelled there",
          "what you did during the trip",
        ],
        explanation: "and explain why this journey was so memorable for you.",
      },
      prompt: `Describe a memorable journey or trip you have taken.\n\nYou should say:\n• where you went and when\n• how you travelled there\n• what you did during the trip\n\nand explain why this journey was so memorable for you.`,
    },
    {
      partNumber: 3,
      title: "PART 3: Travel & Global Tourism",
      instructions: "The examiner will ask further questions connected to the topic in Part 2.",
      prompt: `Discussion Topics: Tourism & Global Mobility\n\nTourism Trends:\n• How has international travel changed over the past few decades?\n• What impact does heavy tourism have on local cultures and environments?\n• Do you think eco-tourism will become more popular in the future?`,
    },
  ],
};

export default speakingTest3;