const writingTest3 = {
  id: "writing-test-3",
  type: "writing",
  title: "Academic Writing — Practice Test 3",
  description: "Task 1 (20 min · 150 words) + Task 2 (40 min · 250 words). Complete IELTS Academic Writing simulation.",
  durationMin: 60,
  questions: 2,
  difficulty: "Medium",
  minWords: 250,

  prompt: `TASK 1: Plastic Bottle Recycling Process
TASK 2: Decline in STEM University Enrollment`,

  taskType: "task1",

  tasks: [
    {
      taskNumber: 1,
      type: "task1",
      title: "Task 1: Diagram — Plastic Bottle Recycling Process",
      durationMin: 20,
      minWords: 150,
      prompt: `You should spend about 20 minutes on this task.

The diagram below illustrates the process of recycling plastic bottles into new synthetic fibre products.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant.

============================================================
STAGES OF THE PLASTIC RECYCLING PROCESS:
1. Collection: Used plastic bottles are deposited in recycling bins and gathered by trucks.
2. Sorting & Cleaning: Bottles are sorted by plastic type, washed to remove debris and labels.
3. Shredding: Clean bottles are fed into a machine to be shredded into small plastic flakes.
4. Melting & Extrusion: Flakes are heated to high temperatures and extruded into continuous plastic threads.
5. Spinning: Threads are wound onto spools and spun into recycled polyester yarn.
6. Manufacturing: Yarn is woven into new consumer goods such as jackets, fleece blankets, and bags.
============================================================

Write at least 150 words.`,
    },
    {
      taskNumber: 2,
      type: "task2",
      title: "Task 2: Essay — Falling Interest in STEM Subjects",
      durationMin: 40,
      minWords: 250,
      prompt: `You should spend about 40 minutes on this task.

Write about the following topic:

In many countries, fewer young people are choosing to study science, technology, engineering, and mathematics (STEM) subjects at university.

What are the main causes of this trend, and what effects might this have on society in the future?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.

Write at least 250 words.`,
    },
  ],
};

export default writingTest3;