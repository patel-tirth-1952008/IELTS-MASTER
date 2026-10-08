const speakingTest2 = {
  id: "speaking-test-2",
  type: "speaking",
  title: "Academic Speaking — Practice Test 2",
  description: "Part 1 (4-5 min) + Part 2 (3-4 min) + Part 3 (4-5 min). Complete IELTS Speaking simulation with examiner audio.",
  durationMin: 14,
  questions: 3,
  difficulty: "Medium",

  cueCards: [
    `PART 1: FAMILIAR TOPICS\n\nFilms/Movies:\n• When was the last time you went to the cinema?\n• How popular are cinemas where you live? [Why?]\n• What sorts of films/movies do you enjoy most? [Why?]\n• Where do you prefer to watch films/movies, at the cinema or at home? [Why?]\n\nSpecial Days:\n• What are the most important festivals in your culture? [Why?]\n• How do people celebrate New Year in your culture? [Why?]\n• Which festival did you enjoy celebrating most when you were a child? [Why?]\n• Which festival in another country would you like to go to? [Why?]`,
    `PART 2: CUE CARD\n\nDescribe a shopping centre/mall that you have visited or that you know about.\n\nYou should say:\n• where the shopping centre/mall is\n• how people travel to the shopping centre/mall\n• what kinds of shops it has\n\nand explain whether you think it is a good place to go shopping.`,
    `PART 3: DISCUSSION TOPICS\n\nShops and Shopping:\n\nDifferent types of shop:\n• Where do people in your country buy food?\n• Is it better to buy clothes in small shops?\n• What are the advantages of internet shopping?\n\nCustomer service in shops:\n• What is good customer service?\n• Why do some shops provide better customer service than other shops?\n• How important is customer service to the success of a shop?\n\nShopping and society:\n• Why is shopping such a popular activity?\n• What are the advantages to society of a highly developed shopping centre?\n• Is society becoming increasingly materialistic?`,
  ],

  parts: [
    {
      partNumber: 1,
      title: "PART 1: Films/Movies & Special days",
      instructions: "The examiner asks you about yourself, your home, work or studies and other familiar topics.",
      prompt: `Films/Movies:\n• When was the last time you went to the cinema?\n• How popular are cinemas where you live? [Why?]\n• What sorts of films/movies do you enjoy most? [Why?]\n• Where do you prefer to watch films/movies, at the cinema or at home? [Why?]\n\nSpecial Days:\n• What are the most important festivals in your culture? [Why?]\n• How do people celebrate New Year in your culture? [Why?]\n• Which festival did you enjoy celebrating most when you were a child? [Why?]\n• Which festival in another country would you like to go to? [Why?]`,
    },
    {
      partNumber: 2,
      title: "PART 2: Shopping Centre/Mall",
      instructions: "You will have to talk about the topic for one to two minutes. You have one minute to think about what you are going to say. You can make some notes to help you if you wish.",
      cueCard: {
        title: "Describe a shopping centre/mall that you have visited or that you know about.",
        bulletPoints: [
          "where the shopping centre/mall is",
          "how people travel to the shopping centre/mall",
          "what kinds of shops it has",
        ],
        explanation: "and explain whether you think it is a good place to go shopping.",
      },
      prompt: `Describe a shopping centre/mall that you have visited or that you know about.\n\nYou should say:\n• where the shopping centre/mall is\n• how people travel to the shopping centre/mall\n• what kinds of shops it has\n\nand explain whether you think it is a good place to go shopping.`,
    },
    {
      partNumber: 3,
      title: "PART 3: Shops and Shopping",
      instructions: "The examiner will ask further questions connected to the topic in Part 2.",
      prompt: `Discussion Topics: Shops and Shopping\n\nDifferent types of shop:\n• Where do people in your country buy food?\n• Is it better to buy clothes in small shops?\n• What are the advantages of internet shopping?\n\nCustomer service in shops:\n• What is good customer service?\n• Why do some shops provide better customer service than other shops?\n• How important is customer service to the success of a shop?\n\nShopping and society:\n• Why is shopping such a popular activity?\n• What are the advantages to society of a highly developed shopping centre?\n• Is society becoming increasingly materialistic?`,
    },
  ],
};

export default speakingTest2;