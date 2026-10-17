const fs = require('fs');
const path = require('path');

const MOCK_DIR = path.join(__dirname, '../src/data/exams/mock-tests');
if (!fs.existsSync(MOCK_DIR)) fs.mkdirSync(MOCK_DIR, { recursive: true });

const genText = (topic, type) => {
    if (type === 'L') return `Welcome to this listening section. Today we will be focusing on ${topic}. This subject has garnered significant attention recently.\n\nFirstly, it's important to understand the origins and background of ${topic}. Over the years, many experts have weighed in on its development.\n\nSecondly, the practical applications of ${topic} are widespread. You will find it influencing many aspects of daily life and industry.\n\nFinally, looking to the future, ${topic} presents both challenges and opportunities. Please review your questions carefully as we proceed.`;
    return `The topic of ${topic} is one of the most fascinating areas of study today. For decades, researchers and historians have debated its origins, significance, and long-term implications.\n\nHistorically, ${topic} began as a localized phenomenon before expanding globally. Key figures in this field have emphasized that understanding the fundamental principles of ${topic} can provide immense insight into broader societal trends.\n\nIn contemporary times, ${topic} intersects with technology, economics, and environmental science. Current methodologies for analyzing ${topic} involve complex data models, though traditional qualitative analysis still holds value.\n\nLooking ahead, the future of ${topic} relies on sustainable practices and continuous innovation. Experts argue that without significant investment and public awareness, the full potential of ${topic} may never be fully realized.`;
};

const configs = [
  { id: 4, L: ["Library Registration", "Museum Tour Map", "Student Assignment", "Urban Planning Lecture"], R: ["The History of Tea", "Renewable Energy Transitions", "Language Acquisition Theories"], W: { t1: "Summarize the chart showing global exports.", t2: "Do the benefits of remote work outweigh the drawbacks?" }, S: { p1: ["Where is your hometown?", "Do you like the weather there?"], p2: ["Describe a book you recently read.", "Why did you like it?"], p3: ["How important is education?", "Has technology changed how we read?"] } },
  { id: 5, L: ["Hotel Booking", "Local Festival Guide", "Tutor Feedback", "Marine Biology"], R: ["The Evolution of Bicycles", "Psychology of Advertising", "Climate Change in the Arctic"], W: { t1: "Summarize the pie chart on energy usage.", t2: "Should university education be free for everyone?" }, S: { p1: ["Do you work or study?", "What are your hobbies?"], p2: ["Describe a successful business.", "What makes it successful?"], p3: ["Are business ethics important?", "How do small businesses survive?"] } },
  { id: 6, L: ["Gym Membership", "Job Interview", "Marketing Strategy", "Space Debris"], R: ["Language Evolution", "Ocean Acidification", "Megacities and Urban Sprawl"], W: { t1: "Summarize the line graph on population growth.", t2: "Are youth sports too competitive today?" }, S: { p1: ["What do you do in your free time?", "Do you like to travel?"], p2: ["Describe a memorable journey.", "Who did you travel with?"], p3: ["Has travel changed in your country?", "Is eco-tourism effective?"] } },
  { id: 7, L: ["Restaurant Reservation", "Travel Itinerary", "Coursework Discussion", "Nanotechnology"], R: ["Artificial Intelligence", "Deep Sea Exploration", "Ancient Egyptian Architecture"], W: { t1: "Summarize the table on employment rates.", t2: "Will automation destroy more jobs than it creates?" }, S: { p1: ["What is your favorite season?", "Do you like rainy days?"], p2: ["Describe a historical place you visited.", "What did you learn?"], p3: ["Why is history important?", "How should museums be funded?"] } },
  { id: 8, L: ["Clinic Registration", "City Tour Guide", "Group Project", "Robotics Innovations"], R: ["The History of Cinema", "Global Nutrition Trends", "The Future of Automation"], W: { t1: "Summarize the bar chart on transport modes.", t2: "Is the rise of fast food harmful to society?" }, S: { p1: ["What is your favorite food?", "Do you cook often?"], p2: ["Describe a recent technological invention.", "How does it help people?"], p3: ["Is technology making us lazy?", "What might be invented next?"] } },
  { id: 9, L: ["Bank Account Setup", "Housing Office", "Thesis Preparation", "Global Economics"], R: ["The Psychology of Sleep", "Building Smart Cities", "Modern Agriculture Techniques"], W: { t1: "Summarize the pie chart on internet usage.", t2: "Should more money be spent on space exploration?" }, S: { p1: ["Do you like listening to music?", "Do you play any instruments?"], p2: ["Describe a piece of art you saw.", "How did it make you feel?"], p3: ["Is art important in education?", "Should governments fund artists?"] } },
  { id: 10, L: ["Post Office Inquiry", "Theme Park Layout", "Exam Preparation", "Astronomy Concepts"], R: ["The Impact of Microplastics", "Renaissance Art", "Quantum Computing Basics"], W: { t1: "Summarize the line graph on carbon emissions.", t2: "Is public transport reliable in your city?" }, S: { p1: ["Do you play any sports?", "Are you health-conscious?"], p2: ["Describe a major sporting event.", "Why was it exciting?"], p3: ["How can we encourage healthy lifestyles?", "Is professional sport too commercialized?"] } }
];

configs.forEach(c => {
    const dir = path.join(MOCK_DIR, `mock-test-${c.id}`);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    const listening = {
        id: `mock-${c.id}-listening`, title: `Mock Test ${c.id} - Listening`, durationMin: 30, kind: "listening", type: "listening",
        parts: c.L.map((t, i) => ({
            part: i + 1, transcript: genText(t, 'L'),
            questions: Array.from({length: 10}).map((_, qi) => {
                const qId = (i * 10) + qi + 1;
                return qi < 5 
                    ? { id: qId, type: 'multiple_choice', text: `What is highlighted regarding ${t}?`, options: ['Its origins', 'Its cost', 'Its failure', 'Its popularity'], answer: 'Its origins' }
                    : { id: qId, type: 'fill_in_the_blank', text: `A major aspect of ${t} involves continuous _______.`, answer: 'innovation' };
            })
        }))
    };

    const reading = {
        id: `mock-${c.id}-reading`, title: `Mock Test ${c.id} - Reading`, durationMin: 60, kind: "reading", type: "reading",
        passages: c.R.map((t, i) => ({
            id: `passage-${i+1}`, title: t, text: genText(t, 'R'),
            questions: Array.from({length: i === 2 ? 14 : 13}).map((_, qi) => {
                const qId = (i === 0 ? 0 : (i === 1 ? 13 : 26)) + qi + 1;
                return qi < 6
                    ? { id: qId, type: 'true_false_not_given', text: `The concept of ${t} is completely fully understood by modern experts.`, options: ['True', 'False', 'Not Given'], answer: 'False' }
                    : { id: qId, type: 'multiple_choice', text: `What is a primary focus when discussing ${t}?`, options: ['Historical significance', 'Irrelevant data', 'Unrelated fields', 'Minor details'], answer: 'Historical significance' };
            })
        }))
    };

    const writing = {
        id: `mock-${c.id}-writing`, title: `Mock Test ${c.id} - Writing`, durationMin: 60, kind: "writing", type: "writing",
        passages: [
            { id: "task-1", type: "Task 1", text: c.W.t1 },
            { id: "task-2", type: "Task 2", text: c.W.t2 }
        ]
    };

    const speaking = {
        id: `mock-${c.id}-speaking`, title: `Mock Test ${c.id} - Speaking`, durationMin: 15, kind: "speaking", type: "speaking",
        parts: [
            { part: 1, title: "Introduction", questions: c.S.p1.map((q, i) => ({ id: i+1, text: q })) },
            { part: 2, title: "Cue Card", questions: c.S.p2.map((q, i) => ({ id: i+1, text: q })) },
            { part: 3, title: "Discussion", questions: c.S.p3.map((q, i) => ({ id: i+1, text: q })) }
        ]
    };

    fs.writeFileSync(path.join(dir, 'listening.js'), `export default ${JSON.stringify(listening, null, 2)};`);
    fs.writeFileSync(path.join(dir, 'reading.js'), `export default ${JSON.stringify(reading, null, 2)};`);
    fs.writeFileSync(path.join(dir, 'writing.js'), `export default ${JSON.stringify(writing, null, 2)};`);
    fs.writeFileSync(path.join(dir, 'speaking.js'), `export default ${JSON.stringify(speaking, null, 2)};`);
});

console.log("Mock tests regenerated with type + kind properties!");
