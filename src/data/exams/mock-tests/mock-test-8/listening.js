export default {
  id: "mock-8-listening",
  title: "Mock Test 8 - Listening (Academic & Campus)",
  type: "listening",
  difficulty: "academic",
  durationMin: 30,
  questions: 40,
  audioUrl: "dynamic-tts",
  sections: [
    {
      id: "m8-l-s1",
      title: "Section 1 – Hotel Reservation",
      description: "Answer the questions below.",
      transcript: "Welcome to Grand Plaza Hotel. I'd like to book a room. Your name? Lucas Fernandez. Check-in date? November 18th. For how many nights? 4 nights. Room type? Deluxe double. The nightly rate is $135. Breakfast is included. Airport shuttle costs $25 one way. Your confirmation code is GP5544. We require a credit card deposit of $200. Cancellation is free up to 72 hours before. The hotel pool is on the Rooftop. Check-out time is 11 AM.",
      questions: [
        { id: "q1", text: "Guest name: Lucas ____", answer: "Fernandez", explanation: "Lucas Fernandez." },
        { id: "q2", text: "Check-in date: November ____", answer: "18", explanation: "November 18th." },
        { id: "q3", text: "Number of nights: ____", answer: "4", explanation: "4 nights." },
        { id: "q4", text: "Room type: Deluxe ____", answer: "double", explanation: "Deluxe double." },
        { id: "q5", text: "Nightly rate: $____", answer: "135", explanation: "$135/night." },
        { id: "q6", text: "What is included in the booking?", options: ["Lunch", "Breakfast", "Dinner", "All meals"], answer: "Breakfast" },
        { id: "q7", text: "Airport shuttle: $____ one way", answer: "25", explanation: "$25." },
        { id: "q8", text: "Confirmation code: ____", answer: "GP5544", explanation: "GP5544." },
        { id: "q9", text: "Deposit required: $____", answer: "200", explanation: "$200." },
        { id: "q10", text: "Hotel pool location:", options: ["Basement", "Ground floor", "Rooftop", "Garden"], answer: "Rooftop" }
      ]
    },
    {
      id: "m8-l-s2",
      title: "Section 2 – Science Festival Information",
      description: "Answer the questions below.",
      transcript: "Welcome to the Annual Science Festival, in its 12th year. This year features 85 interactive exhibits. The festival runs from August 10th to 17th. General admission is $14 for adults. Our highlight is the robotics competition. Workshops require pre-registration online. Food trucks are stationed near the main stage. Live demonstrations happen every hour. The planetarium shows are only on weekends. Family pass covers 2 adults and 3 children for $45. VIP tickets include backstage access. Download our app for the full schedule.",
      questions: [
        { id: "q11", text: "Festival in its ____ year", answer: "12", explanation: "12th year." },
        { id: "q12", text: "Number of interactive exhibits: ____", answer: "85", explanation: "85 exhibits." },
        { id: "q13", text: "Festival ends on August ____", answer: "17", explanation: "August 17th." },
        { id: "q14", text: "Adult admission: $____", answer: "14", explanation: "$14." },
        { id: "q15", text: "Highlight event: ____ competition", answer: "robotics", explanation: "Robotics competition." },
        { id: "q16", text: "Workshops require:", options: ["Walk-in sign up", "Pre-registration online", "Phone booking", "Paper form"], answer: "Pre-registration online" },
        { id: "q17", text: "Food trucks are stationed near:", options: ["Main entrance", "Exit gate", "Main stage", "Parking lot"], answer: "Main stage" },
        { id: "q18", text: "Planetarium shows only on: ____", answer: "weekends", explanation: "Weekends only." },
        { id: "q19", text: "Family pass covers 2 adults and ____ children", answer: "3", explanation: "3 children." },
        { id: "q20", text: "Family pass cost: $____", answer: "45", explanation: "$45." }
      ]
    },
    {
      id: "m8-l-s3",
      title: "Section 3 – Research on Workplace Productivity",
      description: "Answer the questions below.",
      transcript: "Our workplace productivity research involved 12 companies. Total participants were 580 employees. The study ran across 3 months. We measured productivity using task completion rates. Remote workers showed 18 percent higher output. The main productivity booster was flexible scheduling. Open office environments reduced focus by 32 percent. We interviewed managers from HR departments. Anna coordinated the data entry. Our research used both quantitative and qualitative methods. The report requires 10,000 words minimum. We present findings on April 14th. Our panel supervisor is Dr. Chen.",
      questions: [
        { id: "q21", text: "Number of companies studied: ____", answer: "12", explanation: "12 companies." },
        { id: "q22", text: "Total employee participants: ____", answer: "580", explanation: "580 employees." },
        { id: "q23", text: "Study duration: ____ months", answer: "3", explanation: "3 months." },
        { id: "q24", text: "Measured productivity using ____ completion rates", answer: "task", explanation: "Task completion rates." },
        { id: "q25", text: "Remote workers showed ____ percent higher output", answer: "18", explanation: "18% higher." },
        { id: "q26", text: "Main productivity booster:", options: ["Pay raise", "Flexible scheduling", "Better equipment", "Training"], answer: "Flexible scheduling" },
        { id: "q27", text: "Open offices reduced focus by ____ percent", answer: "32", explanation: "32%." },
        { id: "q28", text: "Interviewed managers from ____ departments", answer: "HR", explanation: "HR departments." },
        { id: "q29", text: "Who coordinated data entry?", answer: "Anna", explanation: "Anna." },
        { id: "q30", text: "Report minimum word count: ____", options: ["5000", "8000", "10000", "12000"], answer: "10000" }
      ]
    },
    {
      id: "m8-l-s4",
      title: "Section 4 – Lecture: Global Water Scarcity",
      description: "Answer the questions below.",
      transcript: "Today's lecture addresses global water scarcity. Only 2.5 percent of Earth's water is freshwater. Agriculture consumes 70 percent of freshwater globally. Approximately 2 billion people lack access to safe drinking water. Water scarcity affects 40 percent of the world's population. Desalination plants produce 95 million cubic meters daily. Household water conservation can reduce usage by 35 percent. Climate change intensifies drought conditions. Groundwater depletion rates are alarming in India. Smart irrigation systems reduce agricultural water use by 50 percent. The UN sustainable goal aims for universal clean water access by 2030. Rainwater harvesting is gaining popularity in urban areas.",
      questions: [
        { id: "q31", text: "Freshwater percentage of Earth's water: ____%", answer: "2.5", explanation: "2.5%." },
        { id: "q32", text: "Agriculture consumes ____ percent of freshwater", answer: "70", explanation: "70%." },
        { id: "q33", text: "People lacking safe drinking water: ____ billion", answer: "2", explanation: "2 billion." },
        { id: "q34", text: "Water scarcity affects ____ percent of population", answer: "40", explanation: "40%." },
        { id: "q35", text: "Desalination plants produce ____ million cubic meters daily", answer: "95", explanation: "95 million." },
        { id: "q36", text: "Household conservation can reduce usage by ____ percent", answer: "35", explanation: "35%." },
        { id: "q37", text: "Groundwater depletion is alarming in:", options: ["China", "India", "Brazil", "Egypt"], answer: "India" },
        { id: "q38", text: "Smart irrigation reduces water use by ____ percent", answer: "50", explanation: "50%." },
        { id: "q39", text: "UN clean water access target year: ____", answer: "2030", explanation: "2030." },
        { id: "q40", text: "Growing urban water solution: ____ harvesting", answer: "rainwater", explanation: "Rainwater harvesting." }
      ]
    }
  ]
};