export default {
  id: "mock-4-listening",
  title: "Mock Test 4 - Listening (Academic & Campus)",
  type: "listening",
  difficulty: "academic",
  durationMin: 30,
  questions: 40,
  audioUrl: "dynamic-tts",
  sections: [
    {
      id: "m4-l-s1",
      title: "Section 1 – Bank Account Opening",
      description: "Answer the questions below.",
      transcript: "Hi, I'd like to open a bank account. Your name please? David Chen. Date of birth? March 14th, 1998. Which account type? Student savings. Minimum opening deposit is $50. The monthly maintenance fee is waived for students. Your debit card will arrive in 7 business days. For online banking, you'll receive a security token. The interest rate is 2.5 percent annually. Our main branch is on Victoria Street. Customer service is available 24 hours. Your account number will be 445-7823-99.",
      questions: [
        { id: "q1", text: "Customer's full name: David ____", answer: "Chen", explanation: "David Chen." },
        { id: "q2", text: "Date of birth: March 14th, ____", answer: "1998", explanation: "1998." },
        { id: "q3", text: "Account type: Student ____", answer: "savings", explanation: "Student savings." },
        { id: "q4", text: "Minimum opening deposit: $____", answer: "50", explanation: "$50." },
        { id: "q5", text: "Debit card arrives in: ____ business days", answer: "7", explanation: "7 days." },
        { id: "q6", text: "For online banking, customer receives:", options: ["Password only", "Security token", "PIN code", "Mobile app"], answer: "Security token" },
        { id: "q7", text: "Annual interest rate: ____ percent", answer: "2.5", explanation: "2.5%." },
        { id: "q8", text: "Main branch location: ____ Street", answer: "Victoria", explanation: "Victoria Street." },
        { id: "q9", text: "Customer service hours:", options: ["9 AM to 5 PM", "Business hours only", "24 hours", "Weekends only"], answer: "24 hours" },
        { id: "q10", text: "Account number: 445-7823-____", answer: "99", explanation: "99." }
      ]
    },
    {
      id: "m4-l-s2",
      title: "Section 2 – Local Farmers Market",
      description: "Answer the questions below.",
      transcript: "Welcome to Hillside Farmers Market, running since 2005. We have 65 vendors every weekend. The market operates Saturday from 8 AM to 2 PM. Our most popular stall sells organic honey. Free parking is available for 3 hours. Fresh bread deliveries arrive at 9 AM. The cooking demonstrations happen at 11 AM. All produce travels less than 50 miles. We accept both cash and card payments. The children's activity corner is behind the main tent. Reusable shopping bags are sold for $2.",
      questions: [
        { id: "q11", text: "Market running since: ____", answer: "2005", explanation: "2005." },
        { id: "q12", text: "Number of vendors: ____", answer: "65", explanation: "65 vendors." },
        { id: "q13", text: "Market opens at: ____ AM", answer: "8", explanation: "8 AM." },
        { id: "q14", text: "Most popular stall sells organic ____", answer: "honey", explanation: "Honey." },
        { id: "q15", text: "Free parking available for: ____ hours", answer: "3", explanation: "3 hours." },
        { id: "q16", text: "Fresh bread arrives at:", options: ["8 AM", "9 AM", "10 AM", "11 AM"], answer: "9 AM" },
        { id: "q17", text: "Cooking demonstrations at: ____ AM", answer: "11", explanation: "11 AM." },
        { id: "q18", text: "All produce travels less than ____ miles", answer: "50", explanation: "50 miles." },
        { id: "q19", text: "Children's activity corner is located:", options: ["Near entrance", "Behind main tent", "By parking", "Next to café"], answer: "Behind main tent" },
        { id: "q20", text: "Reusable bags cost: $____", answer: "2", explanation: "$2." }
      ]
    },
    {
      id: "m4-l-s3",
      title: "Section 3 – Group Project on Sustainable Fashion",
      description: "Answer the questions below.",
      transcript: "Our group project focuses on sustainable fashion. We surveyed 200 consumers about buying habits. The main motivator for sustainable purchases was environmental concern. Fast fashion produces 92 million tons of waste annually. Our case study examined 3 major brands. We conducted interviews over 5 weeks. Emma is responsible for creating infographics. The hardest part was finding reliable supply chain data. We used NVivo software for qualitative analysis. The report word count is capped at 8000 words. Our final presentation is on April 25th. We expect a grade weighting of 35 percent.",
      questions: [
        { id: "q21", text: "Consumers surveyed: ____", answer: "200", explanation: "200 consumers." },
        { id: "q22", text: "Main motivator for sustainable purchases:", options: ["Price", "Environmental concern", "Quality", "Brand image"], answer: "Environmental concern" },
        { id: "q23", text: "Fast fashion produces ____ million tons of waste annually", answer: "92", explanation: "92 million tons." },
        { id: "q24", text: "Case study examined ____ major brands", answer: "3", explanation: "3 brands." },
        { id: "q25", text: "Interview duration: ____ weeks", answer: "5", explanation: "5 weeks." },
        { id: "q26", text: "Who creates the infographics?", answer: "Emma", explanation: "Emma." },
        { id: "q27", text: "Hardest part was finding supply chain ____", answer: "data", explanation: "Supply chain data." },
        { id: "q28", text: "Software for qualitative analysis:", options: ["SPSS", "NVivo", "Excel", "Atlas.ti"], answer: "NVivo" },
        { id: "q29", text: "Report word count cap: ____ words", answer: "8000", explanation: "8000 words." },
        { id: "q30", text: "Final presentation date: April ____", answer: "25", explanation: "April 25th." }
      ]
    },
    {
      id: "m4-l-s4",
      title: "Section 4 – Lecture: Ancient Egyptian Civilization",
      description: "Answer the questions below.",
      transcript: "Today we explore Ancient Egyptian civilization, which lasted approximately 3000 years. The Nile River was essential for agriculture and transportation. Hieroglyphic writing contained over 700 symbols. The Great Pyramid of Giza was built around 2560 BCE. It took approximately 20 years to construct. Egyptian society was highly stratified with pharaohs at the top. Mummification process typically lasted 70 days. The famous Rosetta Stone was discovered in 1799. Egyptian medicine was remarkably advanced, including surgery practices. Religion centered around more than 2000 deities. The civilization declined after Roman conquest in 30 BCE.",
      questions: [
        { id: "q31", text: "Civilization lasted approximately ____ years", answer: "3000", explanation: "3000 years." },
        { id: "q32", text: "Essential river for agriculture: ____", answer: "Nile", explanation: "The Nile." },
        { id: "q33", text: "Hieroglyphic writing contained over ____ symbols", answer: "700", explanation: "700 symbols." },
        { id: "q34", text: "Great Pyramid of Giza built around ____ BCE", answer: "2560", explanation: "2560 BCE." },
        { id: "q35", text: "Construction took approximately ____ years", answer: "20", explanation: "20 years." },
        { id: "q36", text: "Mummification process lasted:", options: ["30 days", "50 days", "70 days", "90 days"], answer: "70 days" },
        { id: "q37", text: "Rosetta Stone discovered in: ____", answer: "1799", explanation: "1799." },
        { id: "q38", text: "Egyptian medicine included ____ practices", answer: "surgery", explanation: "Surgery." },
        { id: "q39", text: "Religion centered around more than ____ deities", answer: "2000", explanation: "2000 deities." },
        { id: "q40", text: "Civilization declined after Roman conquest in:", options: ["50 BCE", "30 BCE", "10 BCE", "10 CE"], answer: "30 BCE" }
      ]
    }
  ]
};