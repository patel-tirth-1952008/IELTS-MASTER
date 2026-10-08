const writingTest2 = {
  id: "writing-test-2",
  type: "writing",
  title: "Academic Writing — Practice Test 2",
  description: "Task 1 (20 min · 150 words) + Task 2 (40 min · 250 words). Complete IELTS Academic Writing simulation.",
  durationMin: 60,
  questions: 2,
  difficulty: "Hard",
  minWords: 250,

  prompt: `TASK 1:
The bar chart below shows the annual number of rentals and sales (in various formats) of films from a store between 2002 and 2011.
Summarise the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.

TASK 2:
Some people get into debt by buying things they don't need and can't afford.
What are the reasons for this behaviour? What action can be taken to prevent people from having this problem?
Write at least 250 words.`,

  taskType: "task2",

  tasks: [
    {
      taskNumber: 1,
      type: "task1",
      title: "Task 1: Bar Chart — Film Rentals & Sales (2002–2011)",
      durationMin: 20,
      minWords: 150,
      prompt: `You should spend about 20 minutes on this task.

The chart below shows the annual number of rentals and sales (in various formats) of films from a particular store between 2002 and 2011.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant.

============================================================
FILM MEDIA FORMAT TRENDS (2002–2011)
• Rentals: Started at ~190,000 in 2002 → Declined steadily to ~55,000 by 2011.
• VHS Sales: ~80,000 in 2002 → Decreased rapidly, vanishing completely by 2006.
• DVD Sales: ~45,000 in 2002 → Rose sharply to peak at ~210,000 in 2007 → Declined to ~180,000 by 2011.
• Blu-ray Sales: Introduced in 2007 at near 0 → Grew steadily to ~12,000 by 2011.
============================================================

Write at least 150 words.`,
    },
    {
      taskNumber: 2,
      type: "task2",
      title: "Task 2: Essay — Personal Debt & Consumerism",
      durationMin: 40,
      minWords: 250,
      prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Some people get into debt by buying things they don't need and can't afford.

What are the reasons for this behaviour?

What action can be taken to prevent people from having this problem?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.

Write at least 250 words.`,
    },
  ],
};

export default writingTest2;