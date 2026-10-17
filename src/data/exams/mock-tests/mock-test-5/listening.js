export default {
  id: "mock-5-listening",
  title: "Mock Test 5 - Listening (Academic & Campus)",
  type: "listening",
  difficulty: "academic",
  durationMin: 30,
  questions: 40,
  audioUrl: "dynamic-tts",
  sections: [
    {
      id: "m5-l-s1",
      title: "Section 1 – Phone Service Registration",
      description: "Answer the questions below.",
      transcript: "Welcome to MobileConnect. I need a new plan. Your name? Rachel Martinez. The basic plan costs $25 per month. It includes 10 gigabytes of data. International calls cost 15 cents per minute. Your new phone number will be 0771 234 5698. The SIM activation takes 2 hours. For contract plans, the minimum commitment is 12 months. Early termination fee is $120. Add-on insurance costs $8 monthly. The nearest store is on King Street. Customer support email is help@mobileconnect.com.",
      questions: [
        { id: "q1", text: "Customer name: Rachel ____", answer: "Martinez", explanation: "Rachel Martinez." },
        { id: "q2", text: "Basic plan cost: $____ per month", answer: "25", explanation: "$25/month." },
        { id: "q3", text: "Data included: ____ gigabytes", answer: "10", explanation: "10 GB." },
        { id: "q4", text: "International calls: ____ cents per minute", answer: "15", explanation: "15 cents." },
        { id: "q5", text: "New phone number: 0771 234 ____", answer: "5698", explanation: "5698." },
        { id: "q6", text: "SIM activation takes:", options: ["30 minutes", "1 hour", "2 hours", "24 hours"], answer: "2 hours" },
        { id: "q7", text: "Minimum contract commitment: ____ months", answer: "12", explanation: "12 months." },
        { id: "q8", text: "Early termination fee: $____", answer: "120", explanation: "$120." },
        { id: "q9", text: "Add-on insurance cost: $____ monthly", answer: "8", explanation: "$8/month." },
        { id: "q10", text: "Nearest store location:", options: ["Queen Street", "King Street", "Prince Avenue", "Royal Road"], answer: "King Street" }
      ]
    },
    {
      id: "m5-l-s2",
      title: "Section 2 – Theater Season Announcement",
      description: "Answer the questions below.",
      transcript: "Welcome to Elmwood Theatre's new season. We've been operating since 1962. This season features 8 productions. The opening show is Hamlet, running from October 5th. Student tickets start at $18. The theater seats 450 people. Our popular musical this year is The Lion King. Season passes offer a 25 percent discount. Backstage tours happen every Thursday. The theater lobby displays original costume exhibits. Pre-show dinners are available at our restaurant. Parking at the venue costs $5 for the evening.",
      questions: [
        { id: "q11", text: "Theater operating since: ____", answer: "1962", explanation: "1962." },
        { id: "q12", text: "Number of productions this season: ____", answer: "8", explanation: "8 productions." },
        { id: "q13", text: "Opening show date: October ____", answer: "5", explanation: "October 5th." },
        { id: "q14", text: "Student tickets start at: $____", answer: "18", explanation: "$18." },
        { id: "q15", text: "Theater seating capacity: ____", answer: "450", explanation: "450 seats." },
        { id: "q16", text: "Popular musical this year:", options: ["Cats", "The Lion King", "Phantom", "Chicago"], answer: "The Lion King" },
        { id: "q17", text: "Season pass discount: ____ percent", answer: "25", explanation: "25%." },
        { id: "q18", text: "Backstage tours day:", options: ["Monday", "Wednesday", "Thursday", "Friday"], answer: "Thursday" },
        { id: "q19", text: "Lobby displays original ____ exhibits", answer: "costume", explanation: "Costume exhibits." },
        { id: "q20", text: "Evening parking cost: $____", answer: "5", explanation: "$5." }
      ]
    },
    {
      id: "m5-l-s3",
      title: "Section 3 – Research on Student Nutrition",
      description: "Answer the questions below.",
      transcript: "Our research investigates university student nutrition. We recruited 180 participants from 4 universities. The questionnaire had 45 questions covering eating habits. Our pilot study ran for 2 weeks. Main finding: 65 percent of students skip breakfast regularly. Fast food consumption averaged 3 times weekly. The biggest barrier to healthy eating was time constraints. We analyzed data using statistical regression. Our supervisor is Professor Rodriguez. The literature review covered 85 previous studies. The project budget is $2500. Final submission is scheduled for June 15th.",
      questions: [
        { id: "q21", text: "Number of participants: ____", answer: "180", explanation: "180 participants." },
        { id: "q22", text: "Participants from ____ universities", answer: "4", explanation: "4 universities." },
        { id: "q23", text: "Questionnaire had ____ questions", answer: "45", explanation: "45 questions." },
        { id: "q24", text: "Pilot study duration: ____ weeks", answer: "2", explanation: "2 weeks." },
        { id: "q25", text: "Percentage who skip breakfast: ____%", answer: "65", explanation: "65%." },
        { id: "q26", text: "Fast food consumption: ____ times weekly", answer: "3", explanation: "3 times/week." },
        { id: "q27", text: "Biggest barrier to healthy eating:", options: ["Cost", "Time constraints", "Knowledge", "Access"], answer: "Time constraints" },
        { id: "q28", text: "Supervisor: Professor ____", answer: "Rodriguez", explanation: "Professor Rodriguez." },
        { id: "q29", text: "Literature review covered ____ previous studies", answer: "85", explanation: "85 studies." },
        { id: "q30", text: "Project budget: $____", options: ["$1500", "$2000", "$2500", "$3000"], answer: "$2500" }
      ]
    },
    {
      id: "m5-l-s4",
      title: "Section 4 – Lecture: Space Exploration History",
      description: "Answer the questions below.",
      transcript: "Today's lecture covers space exploration history. The space age began with Sputnik 1 in 1957. Yuri Gagarin became the first human in space in 1961. The Apollo 11 mission landed on the moon in July 1969. The space shuttle program operated for 30 years. The International Space Station has been continuously occupied since 2000. Mars rover Curiosity landed in 2012. The James Webb telescope launched in 2021. Private space companies now dominate commercial launches. SpaceX has reduced launch costs by 90 percent. The planned Artemis mission aims to return humans to the moon by 2026. Space debris currently includes over 34000 tracked objects.",
      questions: [
        { id: "q31", text: "Sputnik 1 launched in: ____", answer: "1957", explanation: "1957." },
        { id: "q32", text: "First human in space: Yuri ____", answer: "Gagarin", explanation: "Yuri Gagarin." },
        { id: "q33", text: "Apollo 11 moon landing month and year: July ____", answer: "1969", explanation: "July 1969." },
        { id: "q34", text: "Space shuttle program operated for ____ years", answer: "30", explanation: "30 years." },
        { id: "q35", text: "ISS continuously occupied since: ____", answer: "2000", explanation: "2000." },
        { id: "q36", text: "Mars rover Curiosity landed in:", options: ["2010", "2012", "2014", "2016"], answer: "2012" },
        { id: "q37", text: "James Webb telescope launched in: ____", answer: "2021", explanation: "2021." },
        { id: "q38", text: "SpaceX reduced launch costs by ____ percent", answer: "90", explanation: "90%." },
        { id: "q39", text: "Artemis mission target year: ____", answer: "2026", explanation: "2026." },
        { id: "q40", text: "Space debris includes over ____ tracked objects", options: ["24000", "34000", "44000", "54000"], answer: "34000" }
      ]
    }
  ]
};