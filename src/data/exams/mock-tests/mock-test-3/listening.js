export default {
  id: "mock-3-listening",
  title: "Mock Test 3 - Listening (Academic & Campus)",
  type: "listening",
  difficulty: "academic",
  durationMin: 30,
  questions: 40,
  audioUrl: "dynamic-tts",
  sections: [
    {
      id: "m3-l-s1",
      title: "Section 1 – Travel Agency Booking",
      description: "Answer the questions below.",
      transcript: "Welcome to Globe Travels. I'd like to book a holiday. Where to? Barcelona, please. The flight departure date is July 12th. Total trip duration will be 10 days. The hotel we recommend is called Sunset Plaza. Standard room rate is $120 per night. Would you like travel insurance? Yes, that's $85 extra. Your booking reference number is BK4592. Airport transfer is included. The tour guide speaks English and Spanish. Final payment is due 30 days before departure. Our office phone number is 0161 445 9988.",
      questions: [
        { id: "q1", text: "Destination city: ____", answer: "Barcelona", explanation: "Barcelona." },
        { id: "q2", text: "Flight departure date: July ____", answer: "12", explanation: "July 12th." },
        { id: "q3", text: "Trip duration: ____ days", answer: "10", explanation: "10 days." },
        { id: "q4", text: "Hotel name: ____ Plaza", answer: "Sunset", explanation: "Sunset Plaza." },
        { id: "q5", text: "Standard room rate: $____ per night", answer: "120", explanation: "$120/night." },
        { id: "q6", text: "Travel insurance cost: $____", answer: "85", explanation: "$85." },
        { id: "q7", text: "Booking reference number: ____", answer: "BK4592", explanation: "BK4592." },
        { id: "q8", text: "What is included in the booking?", options: ["Meals", "Airport transfer", "Shopping tour", "Spa access"], answer: "Airport transfer" },
        { id: "q9", text: "Tour guide speaks English and ____", answer: "Spanish", explanation: "English and Spanish." },
        { id: "q10", text: "Final payment due: ____ days before departure", options: ["15", "21", "30", "45"], answer: "30" }
      ]
    },
    {
      id: "m3-l-s2",
      title: "Section 2 – Botanical Gardens Information",
      description: "Answer the questions below.",
      transcript: "Welcome to Kingston Botanical Gardens, founded in 1887. We span across 55 hectares of land. Adult admission costs $12. The tropical greenhouse was recently renovated in 2021. Our rose garden features over 400 varieties. Guided tours start at the Main Entrance. The gift shop is open until 5 PM daily. Our restaurant specializes in vegetarian cuisine. The children's playground is near the lake. Annual passes cost $75. The nearest bus stop is on Garden Road.",
      questions: [
        { id: "q11", text: "Gardens were founded in: ____", answer: "1887", explanation: "1887." },
        { id: "q12", text: "Total area: ____ hectares", answer: "55", explanation: "55 hectares." },
        { id: "q13", text: "Adult admission: $____", answer: "12", explanation: "$12." },
        { id: "q14", text: "Tropical greenhouse renovated in: ____", answer: "2021", explanation: "2021." },
        { id: "q15", text: "Rose garden features ____ varieties", answer: "400", explanation: "400 varieties." },
        { id: "q16", text: "Where do guided tours start?", options: ["Visitor Center", "Main Entrance", "Rose Garden", "Café"], answer: "Main Entrance" },
        { id: "q17", text: "Gift shop closes at: ____ PM", answer: "5", explanation: "5 PM." },
        { id: "q18", text: "Restaurant specializes in:", options: ["Local cuisine", "Vegetarian cuisine", "Seafood", "Desserts"], answer: "Vegetarian cuisine" },
        { id: "q19", text: "Children's playground is near the ____", answer: "lake", explanation: "Near the lake." },
        { id: "q20", text: "Annual passes cost: $____", answer: "75", explanation: "$75." }
      ]
    },
    {
      id: "m3-l-s3",
      title: "Section 3 – Thesis Discussion on Social Media Impact",
      description: "Answer the questions below.",
      transcript: "Let's review our thesis on social media. Our research question examines teenage mental health. We surveyed 450 participants aged 13-18. The platform with highest usage was Instagram. Daily screen time averaged 4.5 hours. Our main finding showed anxiety levels increased by 35 percent. We used mixed methods including interviews. The biggest limitation was self-reporting bias. Dr. Williams is our thesis supervisor. The ethics approval took 12 weeks to obtain. We need to add 20 more references. The defense is scheduled for May 8th.",
      questions: [
        { id: "q21", text: "Research examines teenage ____ health", answer: "mental", explanation: "Mental health." },
        { id: "q22", text: "Number of participants: ____", answer: "450", explanation: "450 participants." },
        { id: "q23", text: "Participants aged ____ to 18", answer: "13", explanation: "13-18 years." },
        { id: "q24", text: "Platform with highest usage:", options: ["Facebook", "Instagram", "TikTok", "Snapchat"], answer: "Instagram" },
        { id: "q25", text: "Daily screen time: ____ hours", answer: "4.5", explanation: "4.5 hours average." },
        { id: "q26", text: "Anxiety levels increased by ____ percent", answer: "35", explanation: "35%." },
        { id: "q27", text: "Biggest limitation was self-reporting ____", answer: "bias", explanation: "Self-reporting bias." },
        { id: "q28", text: "Thesis supervisor: Dr. ____", answer: "Williams", explanation: "Dr. Williams." },
        { id: "q29", text: "Ethics approval duration: ____ weeks", options: ["8", "10", "12", "16"], answer: "12" },
        { id: "q30", text: "Defense date: May ____", answer: "8", explanation: "May 8th." }
      ]
    },
    {
      id: "m3-l-s4",
      title: "Section 4 – Lecture: Climate Change and Agriculture",
      description: "Answer the questions below.",
      transcript: "Today we examine climate change's agricultural impact. Global crop yields have declined by 10 percent since 1980. The most affected crop is wheat. Rising temperatures reduce pollinator populations by nearly 40 percent in some regions. Drought-resistant crops require 30 percent less water. Precision agriculture uses GPS technology for efficiency. The main greenhouse gas from livestock is methane. Vertical farming can produce yields 20 times higher than traditional methods. Soil degradation affects 33 percent of global farmland. By 2050, food demand will increase by 60 percent. Sustainable solutions include crop rotation practices.",
      questions: [
        { id: "q31", text: "Global crop yields declined by ____ percent since 1980", answer: "10", explanation: "10%." },
        { id: "q32", text: "Most affected crop:", options: ["Rice", "Wheat", "Corn", "Soybeans"], answer: "Wheat" },
        { id: "q33", text: "Pollinator populations reduced by nearly ____ percent", answer: "40", explanation: "40%." },
        { id: "q34", text: "Drought-resistant crops require ____ percent less water", answer: "30", explanation: "30% less." },
        { id: "q35", text: "Precision agriculture uses ____ technology", answer: "GPS", explanation: "GPS." },
        { id: "q36", text: "Main greenhouse gas from livestock:", options: ["Carbon dioxide", "Methane", "Nitrous oxide", "Ozone"], answer: "Methane" },
        { id: "q37", text: "Vertical farming yields ____ times higher than traditional", answer: "20", explanation: "20 times." },
        { id: "q38", text: "Soil degradation affects ____ percent of farmland", answer: "33", explanation: "33%." },
        { id: "q39", text: "By 2050, food demand will increase by ____ percent", answer: "60", explanation: "60%." },
        { id: "q40", text: "Sustainable solution mentioned: crop ____", answer: "rotation", explanation: "Crop rotation." }
      ]
    }
  ]
};