// Complete full-length IELTS Academic Listening Practice Test 7
// 4 Sections · 40 Questions · Synced Text-To-Speech (TTS) Transcripts

const listeningTest7 = {
  id: "listening-test-7",
  type: "listening",
  title: "Academic Listening – Practice Test 7",
  description: "4 sections · 40 questions · 30 minutes. Dynamic Text-to-Speech audio reader with synced timer.",
  durationMin: 30,
  questions: 40,
  difficulty: "Medium",
  audioUrl: "dynamic-tts",
  sections: [
    // SECTION 1
    {
      id: "section-1",
      title: "Section 1: Booking a Dentist Appointment",
      description: "Answer the questions below by typing no more than TWO words and/or a number.",
      transcript: "Good afternoon, Bright Smile Dental Clinic, this is Linda. How may I help you? Hello Linda, I would like to book an appointment with the dentist please. Of course, is this your first time with us? Yes, I am a new patient. Welcome. Could I have your full name please? My name is Daniel Fernandez. Thank you, Daniel. And could I have your telephone number? My mobile is zero seven eight nine two four six five eight three one. What is the reason for your visit? I have been experiencing severe toothache in my upper left molar for the past week. I understand. Our next available appointment with Dr. Khan is on Wednesday at ten thirty AM. That works for me. The initial consultation will cost sixty-five pounds, which includes a basic examination and X-ray. Does your clinic accept dental insurance? Yes, we accept most major insurance providers including BUPA and AXA. I have BUPA cover. Perfect, please bring your membership card to the appointment. Where exactly is your clinic located? We are at 25 Harbour Road, just opposite the central library. Is there parking available? Yes, we have free patient parking available at the rear of the building. One final question, what should I bring with me? Please bring a form of photo identification and a list of any medications you are currently taking.",
      questions: [
        { id: "l7q1", text: "The patient's full name is Daniel ______.", answer: "Fernandez", explanation: "His name is Daniel Fernandez." },
        { id: "l7q2", text: "The patient has had toothache for the past ______.", answer: "week", explanation: "He has had pain for a week." },
        { id: "l7q3", text: "The affected tooth is the upper left ______.", answer: "molar", explanation: "The pain is in his upper left molar." },
        { id: "l7q4", text: "The appointment is with Dr. ______.", answer: "Khan", explanation: "Dr. Khan will see him." },
        { id: "l7q5", text: "The appointment is on ______ at 10:30 AM.", answer: "Wednesday", explanation: "The appointment is Wednesday morning." },
        { id: "l7q6", text: "The initial consultation costs £______.", answer: "65", explanation: "The consultation fee is £65." },
        { id: "l7q7", text: "The patient has dental insurance with ______.", answer: "BUPA", explanation: "He has BUPA insurance." },
        { id: "l7q8", text: "The clinic is at 25 ______ Road.", answer: "Harbour", explanation: "The address is 25 Harbour Road." },
        { id: "l7q9", text: "The clinic is opposite the central ______.", answer: "library", explanation: "It is opposite the library." },
        { id: "l7q10", text: "Parking is free at the ______ of the building.", answer: "rear", explanation: "Parking is at the rear." },
      ],
    },
    // SECTION 2
    {
      id: "section-2",
      title: "Section 2: Volunteer Programme Introduction",
      description: "Answer the questions below by typing no more than THREE words and/or a number.",
      transcript: "Good morning everyone, and thank you for your interest in joining our Helping Hands Volunteer Programme. My name is Carmen Ortiz, and I am the volunteer coordinator here at the Riverside Charity Foundation. Our organization was established in 1995 and has grown to become one of the leading community charities in the region, supporting over five thousand families each year. Our volunteer programme is open to anyone aged sixteen or above, and no previous experience is required. We offer four main volunteer roles depending on your interests and skills. The first role is in our food distribution centre, where you will help pack and deliver meals to vulnerable elderly residents across the city. The second role involves tutoring disadvantaged children in subjects such as mathematics and English after school. The third option is working in our charity shop on Oxford Street, assisting customers and sorting donated clothing. The fourth and newest role involves providing basic computer training to senior citizens who want to learn essential digital skills. All new volunteers are required to attend a comprehensive two-day orientation session before beginning their duties. The minimum commitment we ask for is just four hours per week for a period of at least six months. Volunteers who complete one hundred hours of service receive a special gold recognition pin at our annual awards ceremony. We also provide a free monthly bus pass to volunteers who travel more than ten miles to reach our centres. If you require any references for future employment, we are happy to provide written confirmation of your volunteer hours. To apply, please submit your application through our online portal, and the next intake begins on the first of September.",
      questions: [
        { id: "l7q11", text: "The organization was established in the year ______.", answer: "1995", explanation: "Riverside Charity was founded in 1995." },
        { id: "l7q12", text: "The charity supports over ______ families each year.", answer: ["5000", "five thousand"], explanation: "Over 5,000 families are helped yearly." },
        { id: "l7q13", text: "Volunteers must be aged ______ or above.", answer: ["16", "sixteen"], explanation: "The minimum age is 16." },
        { id: "l7q14", text: "The first role involves packing meals for ______ residents.", answer: ["elderly", "vulnerable elderly"], explanation: "Food is for elderly residents." },
        { id: "l7q15", text: "The charity shop is located on ______ Street.", answer: "Oxford", explanation: "The shop is on Oxford Street." },
        { id: "l7q16", text: "The newest role involves teaching basic ______ training.", answer: "computer", explanation: "The new role teaches computer skills." },
        { id: "l7q17", text: "New volunteers must complete a ______ orientation session.", answer: "two-day", explanation: "Orientation lasts two days." },
        { id: "l7q18", text: "The minimum commitment is ______ hours per week.", answer: ["4", "four"], explanation: "The minimum is four hours weekly." },
        { id: "l7q19", text: "Volunteers completing 100 hours receive a gold ______ pin.", answer: "recognition", explanation: "The pin is for recognition." },
        { id: "l7q20", text: "A free monthly ______ pass is offered to distant volunteers.", answer: "bus", explanation: "They provide a free bus pass." },
      ],
    },
    // SECTION 3
    {
      id: "section-3",
      title: "Section 3: Architecture Thesis Discussion",
      description: "Answer the questions below using no more than TWO words and/or a number.",
      transcript: "Hi Dr. Mitchell, we are here for our weekly thesis consultation. Great, please come in. How is the project developing? Our thesis explores sustainable building design in tropical climates. Excellent focus area. Which specific country are you examining? We selected Singapore as our primary case study. Why Singapore in particular? Because Singapore is a world leader in integrating vertical gardens into high-rise buildings. What iconic building are you analyzing as your main example? Our main case study is the Parkroyal Collection Pickering hotel, which features over fifteen thousand square metres of greenery. That is impressive. How are you measuring environmental benefits? We are measuring the reduction in indoor temperature compared to conventional buildings. What tool are you using for thermal analysis? We are using software called EnergyPlus to simulate energy consumption. Have you conducted any site visits? Yes, we spent two weeks in Singapore last month interviewing architects and building managers. Who was your most valuable interview subject? We interviewed the lead architect from WOHA studio, which designed many of the city's green buildings. What is your biggest finding so far? Green buildings reduce cooling energy use by up to thirty-five percent. Impressive statistic. When is your draft thesis due? The complete draft must be submitted by the eighteenth of March. And when will the defense take place? The oral defense is scheduled for the second week of May.",
      questions: [
        { id: "l7q21", text: "The thesis focuses on sustainable design in ______ climates.", answer: "tropical", explanation: "The topic is tropical climate buildings." },
        { id: "l7q22", text: "The case study country is ______.", answer: "Singapore", explanation: "Singapore is the focus." },
        { id: "l7q23", text: "The main case study is the ______ hotel.", answer: ["Parkroyal", "Parkroyal Collection"], explanation: "The Parkroyal is the main example." },
        { id: "l7q24", text: "The hotel features over 15,000 square metres of ______.", answer: "greenery", explanation: "The building has extensive greenery." },
        { id: "l7q25", text: "The thermal analysis software is called ______.", answer: "EnergyPlus", explanation: "EnergyPlus is used for simulations." },
        { id: "l7q26", text: "The site visit lasted ______ weeks.", answer: ["2", "two"], explanation: "They spent two weeks on site." },
        { id: "l7q27", text: "The architect interviewed was from ______ studio.", answer: "WOHA", explanation: "WOHA studio was interviewed." },
        { id: "l7q28", text: "Green buildings reduce cooling energy by up to ______ percent.", answer: ["35", "thirty-five"], explanation: "Energy savings reach 35%." },
        { id: "l7q29", text: "The thesis draft is due the eighteenth of ______.", answer: "March", explanation: "The deadline is March 18th." },
        { id: "l7q30", text: "The oral defense is in the second week of ______.", answer: "May", explanation: "Defense is in early May." },
      ],
    },
    // SECTION 4
    {
      id: "section-4",
      title: "Section 4: Introduction to Honey Bees",
      description: "Answer the questions below by typing ONE word and/or a number.",
      transcript: "Welcome to today's lecture on honey bees, one of the most important pollinator species on our planet. Honey bees are social insects that have existed on Earth for approximately one hundred million years, evolving side by side with flowering plants. A single healthy bee colony can contain up to sixty thousand individual bees, all working together in a highly organized social structure. The colony is led by a single queen bee, whose primary role is to lay eggs. A productive queen can lay up to two thousand eggs in a single day during peak summer season. The vast majority of bees in a colony are female workers, who perform all the essential tasks including foraging for nectar, building honeycomb, and defending the hive. Male bees, known as drones, exist solely for the purpose of mating with new queens and are expelled from the hive before winter arrives. Honey bees communicate with each other through a remarkable behaviour called the waggle dance, which was first scientifically described by Austrian biologist Karl von Frisch in 1927. Through this dance, foraging bees can precisely communicate the distance and direction of food sources to other members of the colony. To produce just one kilogram of honey, bees must collectively visit approximately four million individual flowers and travel the equivalent of two orbits around the Earth. Bees are essential to global agriculture because they pollinate approximately seventy-five percent of the world's leading food crops. However, honey bee populations have been declining dramatically in recent decades, primarily due to a mysterious phenomenon called Colony Collapse Disorder. The main suspected causes include widespread pesticide use, particularly a chemical group called neonicotinoids, as well as parasitic mites and habitat loss. Scientists estimate that without bees, global food production would collapse within just four years, highlighting their irreplaceable ecological importance.",
      questions: [
        { id: "l7q31", text: "Honey bees have existed for approximately 100 million ______.", answer: "years", explanation: "Bees are 100 million years old." },
        { id: "l7q32", text: "A single colony can contain up to ______ bees.", answer: ["60000", "sixty thousand"], explanation: "Colonies reach 60,000 bees." },
        { id: "l7q33", text: "The colony is led by a single ______ bee.", answer: "queen", explanation: "A queen leads the colony." },
        { id: "l7q34", text: "A queen can lay up to ______ thousand eggs per day.", answer: ["2", "two"], explanation: "She lays up to 2,000 eggs daily." },
        { id: "l7q35", text: "Male bees are called ______.", answer: "drones", explanation: "Males are known as drones." },
        { id: "l7q36", text: "Bees communicate through the ______ dance.", answer: "waggle", explanation: "The waggle dance is the communication method." },
        { id: "l7q37", text: "The waggle dance was described by Karl von ______.", answer: "Frisch", explanation: "Karl von Frisch described the dance." },
        { id: "l7q38", text: "Bees pollinate about 75% of the world's leading food ______.", answer: "crops", explanation: "Bees pollinate 75% of crops." },
        { id: "l7q39", text: "Colony Collapse Disorder is linked to pesticides called ______.", answer: "neonicotinoids", explanation: "Neonicotinoids are the main suspected pesticide." },
        { id: "l7q40", text: "Without bees, food production would collapse in ______ years.", answer: ["4", "four"], explanation: "Collapse would occur within four years." },
      ],
    },
  ],
};

export default listeningTest7;