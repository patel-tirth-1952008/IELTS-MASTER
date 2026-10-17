export default {
  id: "mock-1-listening",
  title: "Mock Test 1 - Listening (Academic & Campus)",
  type: "listening",
  difficulty: "academic",
  durationMin: 30,
  questions: 40,
  audioUrl: "dynamic-tts",
  sections: [
    {
      id: "m1-l-s1",
      title: "Section 1 � Campus Housing Inquiry",
      description: "Answer the questions below.",
      transcript: "Hello, campus housing. How can I help? Hi, I'm looking to rent. The maximum tenancy duration is 12 months. That works. What about the deposit? The deposit amount is $500. Great, my preferred move-in month is September. Please note my contact phone number: 07700 900123. For the room preference, I'd love a garden view. By the way, what utility is included in the rent? Water & Heating are included. You'll find the laundry room located in the Basement. Please remember quiet hours start at 10 PM. If you have a car, the parking permit annual cost is $150. Finally, community areas are cleaned Weekly.",
      questions: [
        { id: "q1", text: "Maximum tenancy duration: ____ months", answer: "12", explanation: "12 months maximum." },
        { id: "q2", text: "Deposit amount: $____", answer: "500", explanation: "Deposit is $500." },
        { id: "q3", text: "Preferred move-in month: ____", answer: "September", explanation: "September move-in." },
        { id: "q4", text: "Contact phone number: 07700 ____", answer: "900123", explanation: "Number is 900123." },
        { id: "q5", text: "Room preference: ____ view", answer: "garden", explanation: "Prefers garden view." },
        { id: "q6", text: "What utility is included in the rent?", options: ["Electricity", "Water & Heating", "Wi-Fi only", "None"], answer: "Water & Heating" },
        { id: "q7", text: "Where is the laundry room located?", options: ["Basement", "Ground floor", "First floor", "Outside building"], answer: "Basement" },
        { id: "q8", text: "Quiet hours start at: ____ PM", answer: "10", explanation: "10 PM." },
        { id: "q9", text: "Parking permit annual cost: $____", answer: "150", explanation: "150 dollars." },
        { id: "q10", text: "How often are community areas cleaned?", options: ["Daily", "Twice a week", "Weekly", "Fortnightly"], answer: "Weekly" }
      ]
    },
    {
      id: "m1-l-s2",
      title: "Section 2 � City Art Gallery Orientation",
      description: "Answer the questions below.",
      transcript: "Welcome to the gallery! The main exhibition gallery was reopened in 2018. Special collection tickets cost $8 for students. If you're looking for our famous pieces, the Second Floor contains modern sculptures. Guided tours depart every 45 minutes. Photography is permitted without flash. Hungry? The caf� specializes in Artisanal pastries. Don't forget the gift shop offers a student discount of 15 percent. An annual membership fee is $60. We stay open late on Friday. The nearest metro station is Central Street.",
      questions: [
        { id: "q11", text: "The main exhibition gallery was reopened in ____", answer: "2018", explanation: "Reopened in 2018." },
        { id: "q12", text: "Special collection tickets cost $____ for students", answer: "8", explanation: "Costs 8." },
        { id: "q13", text: "Which floor contains modern sculptures?", options: ["Ground Floor", "First Floor", "Second Floor", "Roof Garden"], answer: "Second Floor" },
        { id: "q14", text: "Guided tours depart every ____ minutes", answer: "45", explanation: "Every 45 minutes." },
        { id: "q15", text: "Photography is permitted without ____", answer: "flash", explanation: "No flash allowed." },
        { id: "q16", text: "The caf� specializes in:", options: ["Organic local teas", "Artisanal pastries", "Vegan lunches", "Fair-trade coffees"], answer: "Artisanal pastries" },
        { id: "q17", text: "Gift shop offers student discount of ____ percent", answer: "15", explanation: "15 percent." },
        { id: "q18", text: "Annual membership fee: $____", answer: "60", explanation: "60 dollars." },
        { id: "q19", text: "The gallery closes late on which day?", options: ["Wednesday", "Thursday", "Friday", "Saturday"], answer: "Friday" },
        { id: "q20", text: "Nearest metro station: ____ Street", answer: "Central", explanation: "Central Street." }
      ]
    },
    {
      id: "m1-l-s3",
      title: "Section 3 � Academic Project on Renewable Energy Systems",
      description: "Answer the questions below.",
      transcript: "Let's discuss our project. Why did we choose solar? Mainly because of the High availability of data. The primary efficiency factor identified was panel angle. The data collection period lasted for 6 weeks, covering a total sample size of 50 buildings. The main hurdle we faced was Access restrictions. We used RStudio as our software tool for statistical modeling. Remember, the final presentation length is capped at 15 minutes, with a submission deadline in November. Sarah is the group member responsible for data visualization. Finally, the expected grade weighting for the methodology section is 30%.",
      questions: [
        { id: "q21", text: "Why did the students choose solar energy for their research?", options: ["Low installation cost", "High availability of data", "Professor recommendation", "Personal interest"], answer: "High availability of data" },
        { id: "q22", text: "The primary efficiency factor identified was panel ____", answer: "angle", explanation: "Angle." },
        { id: "q23", text: "Data collection period lasted for ____ weeks", answer: "6", explanation: "6 weeks." },
        { id: "q24", text: "Total sample size of buildings studied: ____", answer: "50", explanation: "50 buildings." },
        { id: "q25", text: "What main hurdle did the group face during fieldwork?", options: ["Equipment failure", "Unfavorable weather", "Access restrictions", "Budget limits"], answer: "Access restrictions" },
        { id: "q26", text: "Software tool used for statistical modeling: ____", answer: "RStudio", explanation: "RStudio." },
        { id: "q27", text: "The final presentation length is capped at ____ minutes", options: ["10", "15", "20", "25"], answer: "15" },
        { id: "q28", text: "Submission deadline month: ____", answer: "November", explanation: "November." },
        { id: "q29", text: "Group member responsible for data visualization: ____", answer: "Sarah", explanation: "Sarah." },
        { id: "q30", text: "Expected grade weighting for methodology section:", options: ["20%", "30%", "40%", "50%"], answer: "30%" }
      ]
    },
    {
      id: "m1-l-s4",
      title: "Section 4 � Lecture: Marine Biodiversity Conservation",
      description: "Answer the questions below.",
      transcript: "In today's lecture on marine conservation, we note that coral reefs support approximately 25 percent of ocean life. The main cause of coral bleaching is rising water temperature. Furthermore, ocean acidification reduces carbonate ions needed for shell formation. Currently, marine protected areas cover 8 percent of oceans. When evaluating fishing, Bottom trawling causes the highest sea floor damage. Mangrove forests are vital, as they sequester carbon up to 4 times faster than terrestrial forests. Key species monitoring relies heavily on satellite tracking. Globally, MARPOL Annex V is the international treaty that regulates marine plastic waste. Community-led conservation improves local fish biomass by 30 percent. Our global target year for protecting 30% of oceans is 2030.",
      questions: [
        { id: "q31", text: "Coral reefs support approximately ____ percent of ocean life", answer: "25", explanation: "25 percent." },
        { id: "q32", text: "Main cause of coral bleaching is rising water ____", answer: "temperature", explanation: "Temperature." },
        { id: "q33", text: "Ocean acidification reduces carbonate ions needed for shell ____", answer: "formation", explanation: "Formation." },
        { id: "q34", text: "Marine protected areas currently cover ____ percent of oceans", answer: "8", explanation: "8 percent." },
        { id: "q35", text: "Which fishing method causes the highest sea floor damage?", options: ["Longline fishing", "Bottom trawling", "Gillnetting", "Spearfishing"], answer: "Bottom trawling" },
        { id: "q36", text: "Mangrove forests sequester carbon up to ____ times faster than terrestrial forests", answer: "4", explanation: "4 times." },
        { id: "q37", text: "Key species monitoring relies heavily on satellite ____", answer: "tracking", explanation: "Tracking." },
        { id: "q38", text: "What international treaty regulates marine plastic waste?", options: ["Kyoto Protocol", "Basel Convention", "MARPOL Annex V", "Paris Agreement"], answer: "MARPOL Annex V" },
        { id: "q39", text: "Community-led conservation improves local fish biomass by ____ percent", answer: "30", explanation: "30 percent." },
        { id: "q40", text: "Global target year for protecting 30% of oceans: ____", answer: "2030", explanation: "2030." }
      ]
    }
  ]
};
