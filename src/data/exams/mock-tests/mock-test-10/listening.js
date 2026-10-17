export default {
  id: "mock-10-listening",
  title: "Mock Test 10 - Listening (Academic & Campus)",
  type: "listening",
  difficulty: "academic",
  durationMin: 30,
  questions: 40,
  audioUrl: "dynamic-tts",
  sections: [
    {
      id: "m10-l-s1",
      title: "Section 1 – Restaurant Event Booking",
      description: "Answer the questions below.",
      transcript: "Hello, Riverside Restaurant. I'd like to book an event. Your name? Mr. Patterson. What type of event? A birthday dinner. For how many guests? 25 people. The private dining room costs $300 to rent. The set menu is $45 per person. Dietary requirements? Three vegetarian meals needed. Event date? December 14th. Start time? 7 PM. We require a deposit of $500. Decoration is included in the room fee. A music system is available upon request. Cancellation policy is 7 days notice.",
      questions: [
        { id: "q1", text: "Booker's name: Mr. ____", answer: "Patterson", explanation: "Mr. Patterson." },
        { id: "q2", text: "Event type: ____ dinner", answer: "birthday", explanation: "Birthday dinner." },
        { id: "q3", text: "Number of guests: ____", answer: "25", explanation: "25 people." },
        { id: "q4", text: "Private room rental: $____", answer: "300", explanation: "$300." },
        { id: "q5", text: "Set menu per person: $____", answer: "45", explanation: "$45/person." },
        { id: "q6", text: "Number of vegetarian meals needed: ____", answer: "3", explanation: "3 meals." },
        { id: "q7", text: "Event date: December ____", answer: "14", explanation: "December 14th." },
        { id: "q8", text: "Start time: ____ PM", answer: "7", explanation: "7 PM." },
        { id: "q9", text: "Deposit required: $____", answer: "500", explanation: "$500." },
        { id: "q10", text: "Cancellation notice required: ____ days", options: ["3", "5", "7", "14"], answer: "7" }
      ]
    },
    {
      id: "m10-l-s2",
      title: "Section 2 – Summer Camp Information",
      description: "Answer the questions below.",
      transcript: "Welcome to Pinewood Summer Camp, operating for 40 years. We accept children aged 8 to 16. The camp runs for 2 weeks each session. Cost per child is $850 all-inclusive. We offer 20 different activities. Our most popular activity is horseback riding. Camp counselors have a ratio of 1 to 8 campers. Medical staff is available 24 hours. Visiting day is the second Sunday. Transportation from the city costs an extra $40. Camp opens on June 25th. Registration closes May 1st.",
      questions: [
        { id: "q11", text: "Camp operating for ____ years", answer: "40", explanation: "40 years." },
        { id: "q12", text: "Children accepted aged 8 to ____", answer: "16", explanation: "Up to 16." },
        { id: "q13", text: "Camp duration per session: ____ weeks", answer: "2", explanation: "2 weeks." },
        { id: "q14", text: "Cost per child: $____", answer: "850", explanation: "$850." },
        { id: "q15", text: "Number of activities offered: ____", answer: "20", explanation: "20 activities." },
        { id: "q16", text: "Most popular activity:", options: ["Swimming", "Horseback riding", "Archery", "Climbing"], answer: "Horseback riding" },
        { id: "q17", text: "Counselor to camper ratio: 1 to ____", answer: "8", explanation: "1:8 ratio." },
        { id: "q18", text: "Visiting day: second ____", answer: "Sunday", explanation: "Second Sunday." },
        { id: "q19", text: "Transportation cost: $____", answer: "40", explanation: "$40." },
        { id: "q20", text: "Registration closes: May ____", answer: "1", explanation: "May 1st." }
      ]
    },
    {
      id: "m10-l-s3",
      title: "Section 3 – Research on Elderly Care",
      description: "Answer the questions below.",
      transcript: "Our research examines elderly care services. We surveyed 400 participants aged 65 and above. Study locations covered 7 nursing homes. The main concern raised was loneliness. Social activities improved wellbeing by 55 percent. Physical therapy sessions occurred 3 times weekly. Memory care programs showed significant benefits. The biggest challenge was staff shortages. Our research methodology included observational studies. Rebecca conducted the family interviews. The literature review covered 120 studies. Our research grant totaled $12000. Dr. Johnson leads our research team. Submission deadline is August 30th.",
      questions: [
        { id: "q21", text: "Number of participants: ____", answer: "400", explanation: "400 participants." },
        { id: "q22", text: "Participants aged ____ and above", answer: "65", explanation: "65+." },
        { id: "q23", text: "Nursing homes studied: ____", answer: "7", explanation: "7 nursing homes." },
        { id: "q24", text: "Main concern raised: ____", answer: "loneliness", explanation: "Loneliness." },
        { id: "q25", text: "Social activities improved wellbeing by ____ percent", answer: "55", explanation: "55%." },
        { id: "q26", text: "Physical therapy sessions: ____ times weekly", answer: "3", explanation: "3 times/week." },
        { id: "q27", text: "Biggest challenge:", options: ["Funding", "Staff shortages", "Equipment", "Space"], answer: "Staff shortages" },
        { id: "q28", text: "Methodology included ____ studies", answer: "observational", explanation: "Observational studies." },
        { id: "q29", text: "Who conducted family interviews?", answer: "Rebecca", explanation: "Rebecca." },
        { id: "q30", text: "Research grant total: $____", options: ["$8000", "$10000", "$12000", "$15000"], answer: "$12000" }
      ]
    },
    {
      id: "m10-l-s4",
      title: "Section 4 – Lecture: Evolution of Human Language",
      description: "Answer the questions below.",
      transcript: "Today's lecture explores human language evolution. Language emerged approximately 100,000 years ago. There are currently 7000 spoken languages worldwide. However, 40 percent face extinction this century. The FOXP2 gene is linked to speech ability. Children acquire language naturally before age 5. Bilingual brains show enhanced cognitive flexibility. The most spoken language globally is Mandarin Chinese. Written language developed around 5000 years ago in Mesopotamia. Sign languages have complete grammatical structures. Language shapes thought processes, known as linguistic relativity. Digital communication is creating new linguistic patterns. Preservation efforts aim to document endangered languages before loss.",
      questions: [
        { id: "q31", text: "Language emerged approximately ____ years ago", answer: "100000", explanation: "100,000 years ago." },
        { id: "q32", text: "Current number of spoken languages: ____", answer: "7000", explanation: "7000 languages." },
        { id: "q33", text: "Percentage facing extinction: ____%", answer: "40", explanation: "40%." },
        { id: "q34", text: "Gene linked to speech: ____", answer: "FOXP2", explanation: "FOXP2 gene." },
        { id: "q35", text: "Children acquire language before age ____", answer: "5", explanation: "Age 5." },
        { id: "q36", text: "Most spoken language globally:", options: ["English", "Spanish", "Mandarin Chinese", "Hindi"], answer: "Mandarin Chinese" },
        { id: "q37", text: "Written language developed ____ years ago", answer: "5000", explanation: "5000 years ago." },
        { id: "q38", text: "Written language originated in: ____", answer: "Mesopotamia", explanation: "Mesopotamia." },
        { id: "q39", text: "Language shapes thought: ____ relativity", answer: "linguistic", explanation: "Linguistic relativity." },
        { id: "q40", text: "Bilingual brains show enhanced:", options: ["Memory", "Cognitive flexibility", "Creativity", "Problem solving"], answer: "Cognitive flexibility" }
      ]
    }
  ]
};