const speakingTest1 = {
  id: "speaking-test-1",
  type: "speaking",
  title: "Academic Speaking — Practice Test 1",
  description: "Part 1 (4-5 min) + Part 2 (3-4 min) + Part 3 (4-5 min). Complete IELTS Speaking simulation with examiner audio.",
  durationMin: 14,
  questions: 3,
  difficulty: "Easy",

  // Top-level string array fallback for cue cards
  cueCards: [
    `PART 1: INTRODUCTION & FAMILIAR TOPICS\n\nTopic: Work / Studies & Daily Routine\n• What do you currently do? Do you work or are you a student?\n• What is the most interesting part of your daily work or studies?\n• Do you prefer to do your main work in the morning or in the evening? [Why?]\n• Is there anything you would like to change about your daily schedule?`,
    `PART 2: CUE CARD\n\nDescribe a person who has had a strong positive influence on your education or career choices.\n\nYou should say:\n• who this person is and how you met them\n• what guidance or advice they gave you\n• what specific qualities you admire about them\n\nand explain why this person influenced your life so strongly.`,
    `PART 3: TWO-WAY DISCUSSION\n\nTopic: Mentorship, Education & Career Choices\n• What role do family members play in shaping a young person's career choice?\n• Is it better for students to follow their personal passion or to choose high-paying careers?\n• How has the advice given to job seekers changed compared to 20 years ago?`,
  ],

  // Detailed parts structure for full multi-part rendering
  parts: [
    {
      partNumber: 1,
      title: "PART 1: Familiar Topics",
      instructions: "The examiner asks you about yourself, your home, work or studies and other familiar topics.",
      prompt: `Films/Movies & Special Days\n\nFilms/Movies:\n• When was the last time you went to the cinema?\n• How popular are cinemas where you live? [Why?]\n• What sorts of films/movies do you enjoy most? [Why?]\n• Where do you prefer to watch films/movies, at the cinema or at home? [Why?]\n\nSpecial Days:\n• What are the most important festivals in your culture? [Why?]\n• How do people celebrate New Year in your culture? [Why?]\n• Which festival did you enjoy celebrating most when you were a child? [Why?]\n• Which festival in another country would you like to go to? [Why?]`,
    },
    {
      partNumber: 2,
      title: "PART 2: Cue Card",
      instructions: "You will have to talk about the topic for one to two minutes. You have one minute to think about what you are going to say. You can make some notes to help you if you wish.",
      cueCard: {
        title: "Describe a person who has had a strong positive influence on your education or career choices.",
        bulletPoints: [
          "who this person is and how you met them",
          "what guidance or advice they gave you",
          "what specific qualities you admire about them",
        ],
        explanation: "and explain why this person influenced your life so strongly.",
      },
      prompt: `Describe a person who has had a strong positive influence on your education or career choices.\n\nYou should say:\n• who this person is and how you met them\n• what guidance or advice they gave you\n• what specific qualities you admire about them\n\nand explain why this person influenced your life so strongly.`,
    },
    {
      partNumber: 3,
      title: "PART 3: Two-Way Discussion",
      instructions: "The examiner will ask further questions connected to the topic in Part 2.",
      prompt: `Discussion Topics: Role Models & Mentorship\n\nInfluence of Mentors:\n• What role do family members play in shaping a young person's career choice?\n• Is it better for students to follow their personal passion or choose high-paying careers?\n\nChanging Job Landscape:\n• How has career advice given to job seekers changed compared to 20 years ago?\n• Do you think schools adequately prepare students for the modern job market?`,
    },
  ],
};

export default speakingTest1;