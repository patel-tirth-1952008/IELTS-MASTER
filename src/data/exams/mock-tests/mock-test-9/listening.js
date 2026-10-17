export default {
  id: "mock-9-listening",
  title: "Mock Test 9 - Listening (Academic & Campus)",
  type: "listening",
  difficulty: "academic",
  durationMin: 30,
  questions: 40,
  audioUrl: "dynamic-tts",
  sections: [
    {
      id: "m9-l-s1",
      title: "Section 1 – Driving School Enrollment",
      description: "Answer the questions below.",
      transcript: "Welcome to Ace Driving School. I want to learn to drive. Your name? Olivia Baker. Age? 19. Our standard package costs $599. It includes 20 driving lessons. Each lesson lasts 60 minutes. The theory test fee is $23. Your instructor will be Mr. Thompson. Lessons start on October 7th. We provide a dual-control vehicle for safety. The practical test booking costs $62. Our pass rate is 85 percent. Office is located on Birch Lane. We offer a refresher course for licensed drivers.",
      questions: [
        { id: "q1", text: "Student name: Olivia ____", answer: "Baker", explanation: "Olivia Baker." },
        { id: "q2", text: "Student age: ____", answer: "19", explanation: "19 years old." },
        { id: "q3", text: "Standard package cost: $____", answer: "599", explanation: "$599." },
        { id: "q4", text: "Number of lessons included: ____", answer: "20", explanation: "20 lessons." },
        { id: "q5", text: "Each lesson duration: ____ minutes", answer: "60", explanation: "60 minutes." },
        { id: "q6", text: "Theory test fee: $____", answer: "23", explanation: "$23." },
        { id: "q7", text: "Instructor: Mr. ____", answer: "Thompson", explanation: "Mr. Thompson." },
        { id: "q8", text: "Lessons start: October ____", answer: "7", explanation: "October 7th." },
        { id: "q9", text: "Practical test booking: $____", answer: "62", explanation: "$62." },
        { id: "q10", text: "School pass rate: ____ percent", options: ["75", "80", "85", "90"], answer: "85" }
      ]
    },
    {
      id: "m9-l-s2",
      title: "Section 2 – City Marathon Announcement",
      description: "Answer the questions below.",
      transcript: "Welcome runners to the 15th annual City Marathon. The race date is April 20th. Registration fee is $55 for adults. We expect over 8000 participants. The full marathon course is 42 kilometers. Start time is 7 AM sharp. Water stations are placed every 5 kilometers. The finish line is at Memorial Park. Prize money for first place is $5000. Medical support is available throughout the route. Parking is free at the Westside Lot. Post-race celebrations include live music. Early bird registration ends on February 28th.",
      questions: [
        { id: "q11", text: "Marathon in its ____ year", answer: "15", explanation: "15th annual." },
        { id: "q12", text: "Race date: April ____", answer: "20", explanation: "April 20th." },
        { id: "q13", text: "Adult registration fee: $____", answer: "55", explanation: "$55." },
        { id: "q14", text: "Expected participants: over ____", answer: "8000", explanation: "8000 participants." },
        { id: "q15", text: "Full marathon course: ____ kilometers", answer: "42", explanation: "42 km." },
        { id: "q16", text: "Start time: ____ AM", answer: "7", explanation: "7 AM." },
        { id: "q17", text: "Water stations every ____ kilometers", answer: "5", explanation: "Every 5 km." },
        { id: "q18", text: "Finish line location:", options: ["City Hall", "Memorial Park", "Main Stadium", "Central Square"], answer: "Memorial Park" },
        { id: "q19", text: "First place prize money: $____", answer: "5000", explanation: "$5000." },
        { id: "q20", text: "Early bird registration ends: February ____", answer: "28", explanation: "February 28th." }
      ]
    },
    {
      id: "m9-l-s3",
      title: "Section 3 – Discussion on Language Learning Methods",
      description: "Answer the questions below.",
      transcript: "Our language learning research compared 5 teaching methods. We studied 320 university students over 16 weeks. The communicative approach proved most effective. Students improved vocabulary by 45 percent. Grammar accuracy increased with structured drilling. The biggest challenge was pronunciation. We used audio recording for assessment. Peer learning sessions boosted confidence significantly. Daniel organized the control group testing. Our budget for materials was $1800. The project supervisor approved our methodology. Final paper due by July 22nd. The oral defense counts for 30 percent of our grade.",
      questions: [
        { id: "q21", text: "Teaching methods compared: ____", answer: "5", explanation: "5 methods." },
        { id: "q22", text: "Number of students studied: ____", answer: "320", explanation: "320 students." },
        { id: "q23", text: "Study duration: ____ weeks", answer: "16", explanation: "16 weeks." },
        { id: "q24", text: "Most effective method: ____ approach", answer: "communicative", explanation: "Communicative approach." },
        { id: "q25", text: "Vocabulary improvement: ____ percent", answer: "45", explanation: "45%." },
        { id: "q26", text: "Grammar accuracy increased with:", options: ["Reading", "Writing drills", "Structured drilling", "Translation"], answer: "Structured drilling" },
        { id: "q27", text: "Biggest challenge: ____", answer: "pronunciation", explanation: "Pronunciation." },
        { id: "q28", text: "Assessment used ____ recording", answer: "audio", explanation: "Audio recording." },
        { id: "q29", text: "Who organized control group testing?", answer: "Daniel", explanation: "Daniel." },
        { id: "q30", text: "Materials budget: $____", answer: "1800", explanation: "$1800." }
      ]
    },
    {
      id: "m9-l-s4",
      title: "Section 4 – Lecture: Artificial Intelligence Ethics",
      description: "Answer the questions below.",
      transcript: "Today's lecture examines AI ethics. The AI industry is projected to reach 1.5 trillion dollars by 2030. Current AI systems make decisions affecting billions of users daily. Algorithmic bias is a major concern, particularly in hiring systems. Facial recognition accuracy varies by 35 percent across demographics. The EU AI Act was passed in 2024. Autonomous vehicles raise liability questions during accidents. Deep fake technology threatens information integrity. AI governance frameworks exist in 60 countries. Transparency in AI decision-making is called explainability. Job displacement predictions range from 15 to 30 percent of current roles. Ethical AI development requires diverse teams. The ultimate goal is responsible innovation.",
      questions: [
        { id: "q31", text: "AI industry projection by 2030: $____ trillion", answer: "1.5", explanation: "$1.5 trillion." },
        { id: "q32", text: "Major concern: algorithmic ____", answer: "bias", explanation: "Algorithmic bias." },
        { id: "q33", text: "Bias is seen in ____ systems", answer: "hiring", explanation: "Hiring systems." },
        { id: "q34", text: "Facial recognition accuracy varies by ____ percent", answer: "35", explanation: "35%." },
        { id: "q35", text: "EU AI Act was passed in: ____", answer: "2024", explanation: "2024." },
        { id: "q36", text: "Technology threatening information integrity:", options: ["Blockchain", "Deep fake", "Virtual reality", "Cloud computing"], answer: "Deep fake" },
        { id: "q37", text: "AI governance frameworks exist in ____ countries", answer: "60", explanation: "60 countries." },
        { id: "q38", text: "Transparency in AI decisions is called: ____", answer: "explainability", explanation: "Explainability." },
        { id: "q39", text: "Job displacement predictions: ____ to 30 percent", answer: "15", explanation: "15-30%." },
        { id: "q40", text: "Ethical AI development requires:", options: ["More funding", "Diverse teams", "Government oversight", "Public voting"], answer: "Diverse teams" }
      ]
    }
  ]
};