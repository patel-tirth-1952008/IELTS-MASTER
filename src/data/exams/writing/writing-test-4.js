const writingTest4 = {
  id: "writing-test-4",
  type: "writing",
  title: "Academic Writing — Practice Test 4",
  description: "Task 1 (20 min · 150 words) + Task 2 (40 min · 250 words). Complete IELTS Academic Writing simulation.",
  durationMin: 60,
  questions: 2,
  difficulty: "Hard",
  minWords: 250,

  prompt: `TASK 1: Global Water Usage by Sector
TASK 2: Free University Education vs Paid Tuition Fees`,

  taskType: "task2",

  tasks: [
    {
      taskNumber: 1,
      type: "task1",
      title: "Task 1: Table — Water Consumption across World Regions",
      durationMin: 20,
      minWords: 150,
      prompt: `You should spend about 20 minutes on this task.

The table below shows the percentage of water used for Agriculture, Industry, and Domestic purposes in five different global regions.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant.

============================================================
GLOBAL WATER USAGE BY SECTOR (%)
Region          | Agriculture | Industry | Domestic
----------------|-------------|----------|----------
North America   | 39%         | 48%      | 13%
South America   | 71%         | 10%      | 19%
Europe          | 32%         | 53%      | 15%
East Asia       | 81%         | 11%      | 8%
Sub-Saharan Africa| 88%       | 5%       | 7%
============================================================

Write at least 150 words.`,
    },
    {
      taskNumber: 2,
      type: "task2",
      title: "Task 2: Essay — Higher Education Funding: Free vs Tuition Fees",
      durationMin: 40,
      minWords: 250,
      prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

Some people believe that university education should be completely free for all citizens and funded entirely by the government. Others argue that students should pay tuition fees because higher education is an individual investment that brings higher personal earnings.

Discuss both these views and give your own opinion.

Give reasons for your answer and include any relevant examples from your own knowledge or experience.

Write at least 250 words.`,
    },
  ],
};

export default writingTest4;