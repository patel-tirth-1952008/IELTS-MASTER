const fs = require("fs");

const speaking = `export default {
  id: "speaking-test-20",
  title: "Speaking Test 20 - Travel & Community",
  type: "speaking",
  difficulty: "academic",
  duration: 14,
  questions: 3,
  parts: [
    {
      id: "s20-p1",
      part: 1,
      prompt: "Let's talk about travel and holidays.\\n\\n1. Do you prefer traveling alone or with a group?\\n2. What is the most beautiful place you have ever visited?\\n3. Do you prefer beach holidays or city breaks?\\n4. How has tourism changed in your country recently?"
    },
    {
      id: "s20-p2",
      part: 2,
      prompt: "Describe a memorable journey you have taken.\\n\\nYou should say:\\n- where you went\\n- how you travelled\\n- who you went with\\n- and explain why this journey was memorable for you.\\n\\nYou have 1 minute to prepare and should speak for 1-2 minutes."
    },
    {
      id: "s20-p3",
      part: 3,
      prompt: "Let's discuss travel and tourism in more depth.\\n\\n1. What are the advantages and disadvantages of international tourism?\\n2. How can governments promote sustainable tourism?\\n3. Do you think virtual reality will replace real travel in the future?\\n4. How does travel influence a person's worldview?"
    }
  ]
};
`;

const writing = `export default {
  id: "writing-test-20",
  title: "Writing Test 20 - Migration & Technology",
  type: "writing",
  difficulty: "academic",
  duration: 60,
  questions: 2,
  tasks: [
    {
      id: "w20-t1",
      type: "task1",
      minWords: 150,
      prompt: "The pie charts below show the main reasons for migration to and from the UK in 2021.\\n\\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant.\\n\\nWrite at least 150 words."
    },
    {
      id: "w20-t2",
      type: "task2",
      minWords: 250,
      prompt: "Some people believe that technological progress is the main reason for improved quality of life. Others argue that social factors such as education and healthcare are more important.\\n\\nDiscuss both views and give your own opinion.\\n\\nWrite at least 250 words."
    }
  ]
};
`;

fs.writeFileSync("src/data/exams/speaking/speaking-test-20.js", speaking);
fs.writeFileSync("src/data/exams/writing/writing-test-20.js", writing);
console.log("Successfully fixed speaking-test-20.js and writing-test-20.js!");
