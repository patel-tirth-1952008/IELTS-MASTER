const writingTest1 = {
  id: "writing-test-1",
  type: "writing",
  title: "Academic Writing — Practice Test 1",
  description: "Task 1 (20 min · 150 words) + Task 2 (40 min · 250 words). Complete IELTS Academic Writing simulation.",
  durationMin: 60,
  questions: 2,
  difficulty: "Medium",
  minWords: 250,

  // Top-level prompt fallback
  prompt: `TASK 1:
You should spend about 20 minutes on this task.
The table below shows the percentage of household expenditure on four categories (Food & Drink, Housing, Transport, Healthcare) in three European countries in 2020.
Summarise the information by selecting and reporting the main features, and make comparisons where relevant.
Write at least 150 words.

TASK 2:
You should spend about 40 minutes on this task.
Write about the following topic:
Some people believe that environmental problems should be solved by international organisations, while others argue that individual actions are more effective.
Discuss both views and give your opinion.
Write at least 250 words.`,

  // Task 1 specific prompt fallback
  taskType: "task1",

  // Multi-task structure for tabbed UI
  tasks: [
    {
      taskNumber: 1,
      type: "task1",
      title: "Task 1: Table — Household Expenditure in 2020",
      durationMin: 20,
      minWords: 150,
      prompt: `You should spend about 20 minutes on this task.

The table below shows the percentage of household expenditure on four categories in three European countries in 2020.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant.

============================================================
HOUSEHOLD EXPENDITURE IN 2020 (% OF TOTAL INCOME)
Category          | Country A | Country B | Country C
------------------|-----------|-----------|-----------
Food & Drink      | 24%       | 18%       | 31%
Housing & Energy  | 32%       | 38%       | 22%
Transport         | 15%       | 19%       | 12%
Healthcare        | 8%        | 5%        | 14%
============================================================

Write at least 150 words.`,
    },
    {
      taskNumber: 2,
      type: "task2",
      title: "Task 2: Essay — Global vs Individual Environmental Responsibility",
      durationMin: 40,
      minWords: 250,
      prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Some people believe that environmental problems should be solved primarily by international organisations and national governments, while others argue that individual lifestyle choices are far more effective in combating environmental damage.

Discuss both these views and give your own opinion.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.

Write at least 250 words.`,
    },
  ],
};

export default writingTest1;