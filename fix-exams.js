const fs = require('fs');
const path = require('path');

const base = process.cwd();
const writePath = path.join(base, 'src', 'data', 'exams', 'writing');
const speakPath = path.join(base, 'src', 'data', 'exams', 'speaking');
const dataPath = path.join(base, 'src', 'data');

[writePath, speakPath, dataPath].forEach(p => fs.mkdirSync(p, { recursive: true }));

// 1. Rewrite sampleExams.js (Removes the legacy exams so it defaults to your new multi-part tests)
const sampleExamsCode = import { allExams } from "./exams/index";

export const EXAM_TYPES = ["reading", "writing", "listening", "speaking"];

export const BAND_LABELS = {
  reading: "Reading",
  writing: "Writing",
  listening: "Listening",
  speaking: "Speaking",
};

export const sampleExams = [
  ...allExams,
];

export function getExamById(id) {
  return sampleExams.find((e) => e.id === id) ?? null;
}

export function getExamsByType(type) {
  return sampleExams.filter((e) => e.type === type);
}
;
fs.writeFileSync(path.join(dataPath, 'sampleExams.js'), sampleExamsCode);

// 2. Build 5 Multi-part Writing Tests
const wTopics = [
  { t1: "The table below shows the global energy consumption by source (coal, oil, gas, renewables) in 1990 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.", t2: "With the rapid advancement of Artificial Intelligence, many jobs are at risk of being automated. To what extent do you think the benefits of AI outweigh the drawbacks regarding employment?" },
  { t1: "The bar chart shows the number of film rentals in three different formats (VHS, DVD, Streaming) from 2000 to 2020. Summarise the information by selecting and reporting the main features.", t2: "Levels of consumer debt have increased significantly in recent years. What are the causes of this, and what solutions can you suggest?" },
  { t1: "The diagram below illustrates the process of plastic recycling. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.", t2: "In many countries, there is a decline in the number of students choosing to study science, technology, engineering, and mathematics (STEM) subjects at university. What are the reasons for this trend, and what can be done to encourage more students to choose these subjects?" },
  { t1: "The table details the average daily water usage per household in five different cities in 2022. Summarise the information by selecting and reporting the main features.", t2: "Some people believe that university education should be free for everyone, while others think that students should pay for their higher education. Discuss both views and give your own opinion." },
  { t1: "The pie charts compare the sources of electricity production in a particular country in 2010 and 2020. Summarise the information by selecting and reporting the main features.", t2: "Urban traffic and pollution are major problems in cities worldwide. What are the main causes of these issues, and what measures can be taken to solve them?" }
];

for(let i=0; i<5; i++) {
  const code = export default {
  id: "writing-test-\",
  type: "writing",
  title: "Writing Practice Test \",
  description: "Full Writing Test \: Task 1 (150 words) and Task 2 (250 words).",
  durationMin: 60,
  questions: 2,
  difficulty: "Medium",
  tasks: [
    {
      id: "w\-t1",
      type: "task1",
      minWords: 150,
      prompt: \,
      sampleAnswer: "Sample answer for Task 1..."
    },
    {
      id: "w\-t2",
      type: "task2",
      minWords: 250,
      prompt: \,
      sampleAnswer: "Sample answer for Task 2..."
    }
  ]
};
;
  fs.writeFileSync(path.join(writePath, writing-test-\.js), code);
}

// 3. Build 5 Multi-part Speaking Tests
const sTopics = [
  { p1: "Let's talk about your work or studies.\n1. Do you work or are you a student?\n2. What do you like most about your job/course?\n3. Do you prefer working/studying alone or with others?", p2: "Describe a popular influencer or social media personality you follow.\n\nYou should say:\n- who they are\n- what kind of content they create\n- why they are popular\n\nand explain why you like following them.", p3: "Let's discuss mentorship and influence.\n1. How do public figures influence younger generations?\n2. Is the impact of social media influencers generally positive or negative?" },
  { p1: "Let's talk about films and festivals.\n1. Do you enjoy watching films?\n2. Have you ever been to a local festival?\n3. What is the most famous festival in your country?", p2: "Describe a shopping mall you have visited.\n\nYou should say:\n- where it is\n- what it looks like\n- what kinds of shops are there\n\nand explain how you felt about this mall.", p3: "Let's discuss shops and society.\n1. How has online shopping changed traditional retail?\n2. Do you think small independent shops will survive in the future?" },
  { p1: "Let's talk about your hometown and communications.\n1. Tell me about your hometown.\n2. How do people usually communicate with friends in your town?\n3. Do you prefer text messages or phone calls?", p2: "Describe a memorable journey you have made.\n\nYou should say:\n- where you went\n- how you travelled\n- why you made the journey\n\nand explain what made it memorable.", p3: "Let's discuss tourism and travel.\n1. What are the benefits of tourism for a country?\n2. How can tourism negatively impact local environments?" },
  { p1: "Let's talk about hobbies and music.\n1. What do you like to do in your free time?\n2. What kind of music do you listen to?\n3. Did you learn to play a musical instrument as a child?", p2: "Describe a historic building you have visited.\n\nYou should say:\n- where it is\n- what it looks like\n- what it is used for now\n\nand explain what you learned from visiting it.", p3: "Let's discuss heritage and preservation.\n1. Why is it important to preserve historical buildings?\n2. Should the government or private sector fund the maintenance of heritage sites?" },
  { p1: "Let's talk about food and books.\n1. What is your favourite food?\n2. Do you enjoy reading books in your free time?\n3. Which do you prefer: eating at home or eating out?", p2: "Describe an ambitious goal you have for the future.\n\nYou should say:\n- what the goal is\n- why you want to achieve it\n- what steps you need to take\n\nand explain how you will feel when you achieve it.", p3: "Let's discuss ambition and success.\n1. Is ambition always a positive trait?\n2. How do people define success differently today compared to the past?" }
];

for(let i=0; i<5; i++) {
  const code = export default {
  id: "speaking-test-\",
  type: "speaking",
  title: "Speaking Practice Test \",
  description: "Full Speaking Test \: Part 1, Part 2 (Cue Card), and Part 3.",
  durationMin: 14,
  questions: 3,
  difficulty: "Medium",
  parts: [
    {
      id: "s\-p1",
      part: 1,
      prompt: \
    },
    {
      id: "s\-p2",
      part: 2,
      prompt: \
    },
    {
      id: "s\-p3",
      part: 3,
      prompt: \
    }
  ]
};
;
  fs.writeFileSync(path.join(speakPath, speaking-test-\.js), code);
}

console.log('SUCCESS: All 10 exams built perfectly and sampleExams.js is fixed!');
