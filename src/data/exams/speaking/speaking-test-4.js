const speakingTest4 = {
  id: "speaking-test-4",
  type: "speaking",
  title: "Academic Speaking — Practice Test 4",
  description: "Part 1 (4-5 min) + Part 2 (3-4 min) + Part 3 (4-5 min). Complete IELTS Speaking simulation with examiner audio.",
  durationMin: 14,
  questions: 3,
  difficulty: "Hard",

  cueCards: [
    `PART 1: FAMILIAR TOPICS\n\nHobbies & Leisure:\n• What hobbies or free-time activities do you enjoy most?\n• Did you have different hobbies when you were a child?\n\nMusic:\n• What style of music do you listen to when you want to relax?\n• Have you ever learned to play a musical instrument?`,
    `PART 2: CUE CARD\n\nDescribe a historic building or monument you have visited.\n\nYou should say:\n• where this building or monument is located\n• when and why you visited it\n• what it looks like and what historical significance it has\n\nand explain what impressed you most during your visit.`,
    `PART 3: DISCUSSION TOPICS\n\nHistorical Preservation & Architecture:\n• Why is it important for a nation to preserve its historic architecture?\n• Should governments spend public funds on old buildings when housing is needed?\n• Do modern high-rise buildings lack cultural identity compared to older structures?`,
  ],

  parts: [
    {
      partNumber: 1,
      title: "PART 1: Hobbies & Music",
      instructions: "The examiner asks you about yourself, your home, work or studies and other familiar topics.",
      prompt: `Hobbies & Leisure:\n• What hobbies or free-time activities do you enjoy most?\n• Did you have different hobbies when you were a child?\n\nMusic:\n• What style of music do you listen to when you want to relax?\n• Have you ever learned to play a musical instrument?`,
    },
    {
      partNumber: 2,
      title: "PART 2: Historic Building",
      instructions: "You will have to talk about the topic for one to two minutes. You have one minute to think about what you are going to say. You can make some notes to help you if you wish.",
      cueCard: {
        title: "Describe a historic building or monument you have visited.",
        bulletPoints: [
          "where this building or monument is located",
          "when and why you visited it",
          "what it looks like and what historical significance it has",
        ],
        explanation: "and explain what impressed you most during your visit.",
      },
      prompt: `Describe a historic building or monument you have visited.\n\nYou should say:\n• where this building or monument is located\n• when and why you visited it\n• what it looks like and what historical significance it has\n\nand explain what impressed you most during your visit.`,
    },
    {
      partNumber: 3,
      title: "PART 3: Cultural Heritage & Public Funding",
      instructions: "The examiner will ask further questions connected to the topic in Part 2.",
      prompt: `Discussion Topics: Architectural Heritage\n\nPreservation:\n• Why is it important for a nation to preserve its historic architecture?\n• Should governments spend public funds on old buildings when housing is needed?\n\nModern vs Traditional:\n• Do modern high-rise buildings lack cultural identity compared to older structures?`,
    },
  ],
};

export default speakingTest4;