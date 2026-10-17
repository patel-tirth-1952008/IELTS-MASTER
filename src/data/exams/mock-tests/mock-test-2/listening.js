export default {
  id: "mock-2-listening",
  title: "Mock Test 2 - Listening (Academic & Campus)",
  type: "listening",
  difficulty: "academic",
  durationMin: 30,
  questions: 40,
  audioUrl: "dynamic-tts",
  sections: [
    {
      id: "m2-l-s1",
      title: "Section 1 – Gym Membership Registration",
      description: "Answer the questions below.",
      transcript: "Welcome to FitLife Gym. I'd like to join. Your full name please? It's Jennifer Thompson. The standard monthly fee is $45. We also offer an annual plan with a discount of 20 percent. Your membership start date will be October 15th. Please provide an emergency contact number: 0208 555 7823. Which class interests you most? I'd like Yoga classes. Our pool opens at 6 AM daily. The personal trainer session cost is $35 per hour. Lockers require a refundable deposit of $25. We're located on Maple Avenue. Finally, free parking is available for 2 hours.",
      questions: [
        { id: "q1", text: "Member's full name: Jennifer ____", answer: "Thompson", explanation: "Thompson." },
        { id: "q2", text: "Standard monthly fee: $____", answer: "45", explanation: "$45 per month." },
        { id: "q3", text: "Annual plan discount: ____ percent", answer: "20", explanation: "20 percent off." },
        { id: "q4", text: "Membership start date: October ____", answer: "15", explanation: "October 15th." },
        { id: "q5", text: "Emergency contact: 0208 555 ____", answer: "7823", explanation: "7823." },
        { id: "q6", text: "Which class is the member interested in?", options: ["Pilates", "Yoga", "Spinning", "Boxing"], answer: "Yoga" },
        { id: "q7", text: "Pool opens at: ____ AM", answer: "6", explanation: "6 AM daily." },
        { id: "q8", text: "Personal trainer session cost: $____ per hour", answer: "35", explanation: "$35/hour." },
        { id: "q9", text: "Locker refundable deposit: $____", answer: "25", explanation: "$25 deposit." },
        { id: "q10", text: "Free parking is available for how long?", options: ["1 hour", "2 hours", "3 hours", "All day"], answer: "2 hours" }
      ]
    },
    {
      id: "m2-l-s2",
      title: "Section 2 – Community Library Tour",
      description: "Answer the questions below.",
      transcript: "Welcome to Riverside Community Library, established in 1995. Our collection now contains over 80,000 books. The children's section is located on the Ground Floor. Study rooms can be booked for a maximum of 3 hours. We offer free Wi-Fi throughout the building. The most popular service is our e-book lending. Members can borrow up to 10 items at once. Late return fines are 50 cents per day. Our weekly storytime for kids happens on Saturday mornings. The library café serves fresh sandwiches. To join, bring proof of your home address.",
      questions: [
        { id: "q11", text: "Library established in: ____", answer: "1995", explanation: "1995." },
        { id: "q12", text: "Collection contains over ____ books", answer: "80000", explanation: "80,000 books." },
        { id: "q13", text: "Children's section is located on the:", options: ["Basement", "Ground Floor", "First Floor", "Second Floor"], answer: "Ground Floor" },
        { id: "q14", text: "Study rooms maximum booking: ____ hours", answer: "3", explanation: "3 hours max." },
        { id: "q15", text: "Most popular service: ____ lending", answer: "e-book", explanation: "E-book lending." },
        { id: "q16", text: "Maximum items that can be borrowed at once:", options: ["5", "8", "10", "15"], answer: "10" },
        { id: "q17", text: "Late return fines: ____ cents per day", answer: "50", explanation: "50 cents daily." },
        { id: "q18", text: "Weekly storytime day: ____", answer: "Saturday", explanation: "Saturday mornings." },
        { id: "q19", text: "What does the library café serve?", options: ["Hot meals", "Fresh sandwiches", "Pastries only", "Soups"], answer: "Fresh sandwiches" },
        { id: "q20", text: "To join, bring proof of your home ____", answer: "address", explanation: "Address proof." }
      ]
    },
    {
      id: "m2-l-s3",
      title: "Section 3 – Student Research on Urban Transportation",
      description: "Answer the questions below.",
      transcript: "For our transportation study, we surveyed 320 commuters across the city. The majority preferred buses due to Cost efficiency. Our main research question focused on peak-hour congestion. Data collection took place over 8 weeks using mobile apps. The biggest challenge was participant retention. We analyzed data using SPSS software. Our key finding showed average commute times increased by 25 percent since 2019. Mark will handle the literature review. The final report must be submitted by March 20th. Our supervisor recommended we include at least 5 case studies. The presentation accounts for 40% of our final grade.",
      questions: [
        { id: "q21", text: "Number of commuters surveyed: ____", answer: "320", explanation: "320 commuters." },
        { id: "q22", text: "Why did commuters prefer buses?", options: ["Comfort", "Cost efficiency", "Speed", "Reliability"], answer: "Cost efficiency" },
        { id: "q23", text: "Main research focus: peak-hour ____", answer: "congestion", explanation: "Congestion." },
        { id: "q24", text: "Data collection duration: ____ weeks", answer: "8", explanation: "8 weeks." },
        { id: "q25", text: "Biggest challenge faced: participant ____", answer: "retention", explanation: "Retention." },
        { id: "q26", text: "Software used for analysis:", options: ["SPSS", "Excel", "R", "Python"], answer: "SPSS" },
        { id: "q27", text: "Average commute times increased by ____ percent", answer: "25", explanation: "25% increase." },
        { id: "q28", text: "Who handles the literature review?", answer: "Mark", explanation: "Mark does lit review." },
        { id: "q29", text: "Final report submission date: March ____", answer: "20", explanation: "March 20th." },
        { id: "q30", text: "Presentation accounts for ____% of final grade", options: ["20%", "30%", "40%", "50%"], answer: "40%" }
      ]
    },
    {
      id: "m2-l-s4",
      title: "Section 4 – Lecture: The History of Antibiotics",
      description: "Answer the questions below.",
      transcript: "Today's lecture covers antibiotics' history. Penicillin was discovered in 1928 by Alexander Fleming. Mass production began during World War 2. Antibiotics work by targeting bacterial cell walls. The first synthetic antibiotic was Prontosil. Currently, antibiotic resistance kills approximately 700,000 people globally each year. Overuse in agriculture accounts for 70 percent of total antibiotic consumption. The WHO declared antimicrobial resistance a critical priority. New drug development typically takes 15 years from lab to market. Phage therapy is emerging as a promising alternative treatment. Scientists predict that by 2050, drug-resistant infections could cause 10 million deaths annually.",
      questions: [
        { id: "q31", text: "Penicillin was discovered in: ____", answer: "1928", explanation: "1928." },
        { id: "q32", text: "Who discovered penicillin? Alexander ____", answer: "Fleming", explanation: "Alexander Fleming." },
        { id: "q33", text: "Mass production began during World War ____", answer: "2", explanation: "WWII." },
        { id: "q34", text: "Antibiotics target bacterial cell ____", answer: "walls", explanation: "Cell walls." },
        { id: "q35", text: "First synthetic antibiotic was:", options: ["Streptomycin", "Prontosil", "Tetracycline", "Erythromycin"], answer: "Prontosil" },
        { id: "q36", text: "Antibiotic resistance kills approximately ____ people globally each year", answer: "700000", explanation: "700,000 people." },
        { id: "q37", text: "Agricultural use accounts for ____ percent of total consumption", answer: "70", explanation: "70%." },
        { id: "q38", text: "New drug development takes approximately: ", options: ["5 years", "10 years", "15 years", "20 years"], answer: "15 years" },
        { id: "q39", text: "Emerging alternative treatment: ____ therapy", answer: "phage", explanation: "Phage therapy." },
        { id: "q40", text: "By 2050, drug-resistant infections could cause ____ million deaths annually", answer: "10", explanation: "10 million." }
      ]
    }
  ]
};