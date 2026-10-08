const writingTest5 = {
  id: "writing-test-5",
  type: "writing",
  title: "Academic Writing — Practice Test 5",
  description: "Task 1 (20 min · 150 words) + Task 2 (40 min · 250 words). Complete IELTS Academic Writing simulation.",
  durationMin: 60,
  questions: 2,
  difficulty: "Medium",
  minWords: 250,

  prompt: `TASK 1: Electricity Production Sources (2000 vs 2024)
TASK 2: Urban Air Pollution & Megacity Traffic`,

  taskType: "task2",

  tasks: [
    {
      taskNumber: 1,
      type: "task1",
      title: "Task 1: Pie Charts — Electricity Generation Sources",
      durationMin: 20,
      minWords: 150,
      prompt: `You should spend about 20 minutes on this task.

The two pie charts below compare the proportions of electricity generated from five energy sources in a European nation in 2000 and 2024.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant.

============================================================
ELECTRICITY GENERATION BY SOURCE (2000 vs 2024)

2000:
• Coal: 45%
• Natural Gas: 25%
• Nuclear: 18%
• Hydroelectric: 8%
• Wind & Solar: 4%

2024:
• Wind & Solar: 38%
• Natural Gas: 28%
• Nuclear: 16%
• Hydroelectric: 10%
• Coal: 8%
============================================================

Write at least 150 words.`,
    },
    {
      taskNumber: 2,
      type: "task2",
      title: "Task 2: Essay — Traffic Congestion & Urban Air Quality",
      durationMin: 40,
      minWords: 250,
      prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

In many major metropolitan cities around the world, severe traffic congestion and deteriorating air quality have become critical problems that affect the health and daily lives of millions of residents.

What are the primary causes of these problems, and what practical measures can governments and individuals take to address them?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.

Write at least 250 words.`,
    },
  ],
};

export default writingTest5;