// Complete full-length IELTS Academic Listening Practice Test 2
// 4 Sections · 40 Questions · Synced Text-To-Speech (TTS) Transcripts

const listeningTest2 = {
  id: "listening-test-2",
  type: "listening",
  title: "Academic Listening – Practice Test 2",
  description: "4 sections · 40 questions · 30 minutes. Dynamic Text-to-Speech audio reader with synced timer.",
  durationMin: 30,
  questions: 40,
  difficulty: "Medium",
  audioUrl: "dynamic-tts",
  sections: [
    // SECTION 1: Social Dialogue (Questions 1 - 10)
    {
      id: "section-1",
      title: "Section 1: Conference Venue Booking",
      description: "Answer the questions below by typing no more than TWO words and/or a number.",
      transcript: "Good afternoon, Riverside Events Centre, this is Maria speaking. How may I assist you? Hi Maria, I am calling to enquire about booking a venue for our annual technology summit. Wonderful, I would be happy to help. Could I start by getting the name of your event? Yes, it is called the FutureTech Innovation Summit. Great name. And on which date are you planning to hold the summit? We are looking at the fifteenth of March next year. The fifteenth of March, let me check availability. Yes, that date is open. How many attendees are you expecting? We anticipate around two hundred and fifty guests. Two hundred and fifty. In that case, I would recommend our Grand Ballroom on the second floor, which can seat up to three hundred people comfortably. That sounds perfect. Now, regarding catering, do you have a preference? We would like a full buffet lunch with vegetarian and vegan options included. Noted, full buffet with plant-based alternatives. What about audiovisual equipment? We will need a large projector screen, three wireless microphones, and a live streaming setup. We can provide all of that. Our AV package is included in the premium tier. Speaking of cost, what is your maximum budget for the venue hire? Our committee has approved a budget of four thousand five hundred pounds for the venue. That falls within our premium package range. Could I have a contact number for the lead organizer? Certainly, my mobile number is zero seven seven four two eight one nine three six five. Thank you. One more thing, is there on-site parking available for our guests? Yes, we have an underground car park with space for one hundred and twenty vehicles, and it is free for all event attendees. Excellent. Finally, we would like the main hall decorated with a modern minimalist theme using blue and silver colour accents. I will pass that to our decoration team. Let me send you a full quotation by Friday.",
      questions: [
        { id: "l2q1", text: "The event is called the ______ Innovation Summit.", answer: "FutureTech", explanation: "The caller names the event the FutureTech Innovation Summit." },
        { id: "l2q2", text: "The summit is planned for the month of ______.", answer: "March", explanation: "The date discussed is the fifteenth of March." },
        { id: "l2q3", text: "Approximately ______ guests are expected to attend.", answer: "250", explanation: "The organizer anticipates two hundred and fifty guests." },
        { id: "l2q4", text: "The recommended room is the ______.", answer: ["Grand Ballroom", "ballroom"], explanation: "Maria recommends the Grand Ballroom on the second floor." },
        { id: "l2q5", text: "The preferred catering style is a full ______.", answer: "buffet", explanation: "The organizer requests a full buffet lunch." },
        { id: "l2q6", text: "The organizers need ______ wireless microphones.", answer: ["3", "three"], explanation: "Three wireless microphones are requested." },
        { id: "l2q7", text: "The maximum venue budget is £______.", answer: "4500", explanation: "The approved budget is four thousand five hundred pounds." },
        { id: "l2q8", text: "The quotation will be sent by ______.", answer: "Friday", explanation: "Maria promises to send the quotation by Friday." },
        { id: "l2q9", text: "The car park is located ______.", answer: "underground", explanation: "The car park is described as underground." },
        { id: "l2q10", text: "The requested decoration theme is modern ______.", answer: "minimalist", explanation: "The organizer wants a modern minimalist theme." },
      ],
    },
    // SECTION 2: Monologue (Questions 11 - 20)
    {
      id: "section-2",
      title: "Section 2: University Library Orientation",
      description: "Answer the questions below by typing no more than THREE words and/or a number.",
      transcript: "Welcome to the Whitfield University Library. My name is Dr. Sarah Chen, and I will be giving you a brief orientation of our facilities. The Whitfield Library was originally built in 1962 and has since been expanded three times to accommodate our growing collection. Our standard opening hours during term time are seven AM to eleven PM, seven days a week. The ground floor houses our main lending collection with over eighty thousand textbooks. If you are looking for academic journals and periodicals, you will need to go up to the third floor, where our entire journal archive is stored both in print and digital formats. The standard loan period for undergraduate students is twenty-one days, but postgraduate researchers can borrow materials for up to forty-two days. Please be aware that late returns incur a fine of fifty pence per day per item. For those who need absolute silence, our designated quiet study zone is located on the fourth floor, where talking and phone use are strictly prohibited. Wi-Fi is available throughout the building. To connect, use your student ID number as the username and your date of birth in the format DDMMYYYY as the password. Printing and photocopying services are available on every floor at a cost of ten pence per black-and-white page and thirty pence per colour page. When you are finished with your books, you can return them using the self-service drop boxes located at the main entrance, which are accessible twenty-four hours a day. Finally, our most treasured possession is the Hargrove Special Collection on the fifth floor, which contains rare manuscripts dating back to the sixteenth century and can only be viewed by appointment.",
      questions: [
        { id: "l2q11", text: "The library was originally built in the year ______.", answer: "1962", explanation: "Dr. Chen states the library was built in 1962." },
        { id: "l2q12", text: "During term time, the library opens at ______ AM.", answer: ["7", "seven"], explanation: "Opening hours begin at seven AM." },
        { id: "l2q13", text: "Academic journals are stored on the ______ floor.", answer: "third", explanation: "Journals are located on the third floor." },
        { id: "l2q14", text: "Undergraduates can borrow books for ______ days.", answer: ["21", "twenty-one"], explanation: "The standard loan period is twenty-one days." },
        { id: "l2q15", text: "The late return fine is ______ pence per day.", answer: ["50", "fifty"], explanation: "Late returns cost fifty pence per day per item." },
        { id: "l2q16", text: "The quiet study zone is on the ______ floor.", answer: "fourth", explanation: "The quiet zone is on the fourth floor." },
        { id: "l2q17", text: "The Wi-Fi password is your ______ in DDMMYYYY format.", answer: ["date of birth", "birth date"], explanation: "Students use their date of birth as the password." },
        { id: "l2q18", text: "Black-and-white printing costs ______ pence per page.", answer: ["10", "ten"], explanation: "Black-and-white printing is ten pence per page." },
        { id: "l2q19", text: "Books can be returned using the ______ at the main entrance.", answer: ["drop boxes", "self-service drop boxes"], explanation: "Self-service drop boxes are available at the entrance." },
        { id: "l2q20", text: "The rare manuscripts date back to the ______ century.", answer: "sixteenth", explanation: "The Hargrove Collection dates to the sixteenth century." },
      ],
    },
    // SECTION 3: Academic Discussion (Questions 21 - 30)
    {
      id: "section-3",
      title: "Section 3: Urban Planning Project",
      description: "Answer the questions below using no more than TWO words and/or a number.",
      transcript: "Right, let us get started on our urban planning group project. Have you all reviewed the brief from Professor Williams? Yes, we need to propose a sustainable transport solution for the city of Bristol. Exactly. I have been analysing the traffic data from the city council's open data portal. What did you find? The biggest problem is congestion in the city centre during morning rush hour, specifically between seven thirty and nine AM. That matches what I observed during my field visit last week. So what solution are we proposing? I think we should recommend a network of dedicated electric bus lanes connecting the suburbs to the city centre. That is ambitious. How would we fund it? The city council has a green transport grant of twelve million pounds available for pilot projects. That should cover the initial infrastructure. What is our project timeline? Professor Williams wants the final proposal submitted by the twentieth of February. That gives us about six weeks. Which software are you using for the traffic simulations? I am using SUMO, which stands for Simulation of Urban Mobility. It is open-source and handles large-scale networks very well. How will we gather community opinions? I suggest we create an online survey and distribute it through local neighbourhood Facebook groups. Good idea. We should aim for at least five hundred responses. And when is the oral presentation to the panel? The presentation is scheduled for the fifth of March in Lecture Theatre B.",
      questions: [
        { id: "l2q21", text: "The project focuses on sustainable transport in the city of ______.", answer: "Bristol", explanation: "The group is studying transport in Bristol." },
        { id: "l2q22", text: "Traffic data was obtained from the ______ open data portal.", answer: ["city council", "council"], explanation: "Data came from the city council's portal." },
        { id: "l2q23", text: "Congestion is worst during ______ rush hour.", answer: "morning", explanation: "The worst congestion occurs during morning rush hour." },
        { id: "l2q24", text: "The proposed solution involves dedicated ______ lanes.", answer: ["electric bus", "bus"], explanation: "The team proposes electric bus lanes." },
        { id: "l2q25", text: "The green transport grant is worth ______ million pounds.", answer: ["12", "twelve"], explanation: "The grant is twelve million pounds." },
        { id: "l2q26", text: "The final proposal is due by the twentieth of ______.", answer: "February", explanation: "The deadline is the twentieth of February." },
        { id: "l2q27", text: "The traffic simulation software being used is called ______.", answer: "SUMO", explanation: "The student uses SUMO for simulations." },
        { id: "l2q28", text: "The team aims to collect at least ______ survey responses.", answer: ["500", "five hundred"], explanation: "The target is five hundred responses." },
        { id: "l2q29", text: "The survey will be distributed through local ______ groups.", answer: "Facebook", explanation: "The survey will go through Facebook groups." },
        { id: "l2q30", text: "The oral presentation is scheduled for the fifth of ______.", answer: "March", explanation: "The presentation date is the fifth of March." },
      ],
    },
    // SECTION 4: Academic Lecture (Questions 31 - 40)
    {
      id: "section-4",
      title: "Section 4: The Evolution of Writing Systems",
      description: "Answer the questions below by typing ONE word and/or a number.",
      transcript: "Today we will explore the fascinating evolution of human writing systems from their earliest origins to the digital age. The earliest known form of writing is called cuneiform, which was developed by the ancient Sumerians in Mesopotamia around 3400 BC. Cuneiform was created by pressing a wedge-shaped reed stylus into soft clay tablets, which were then dried in the sun. These early texts were primarily used for recording commercial transactions and grain inventories. Around the same period, the ancient Egyptians developed hieroglyphics, a system that used pictorial symbols carved into stone monuments and written on papyrus scrolls. Unlike cuneiform, hieroglyphics could be read from left to right, right to left, or top to bottom, depending on the direction the symbols faced. The next major breakthrough came around 1050 BC when the Phoenicians created the first true alphabet. Their system consisted of just twenty-two consonant letters and no vowels, yet it became the ancestor of nearly all modern alphabets including Greek, Latin, and Arabic. The invention of the printing press by Johannes Gutenberg in the fifteenth century revolutionized the spread of written knowledge across Europe. Before Gutenberg, books were copied by hand, making them extremely rare and expensive. In the modern era, the Unicode standard was established in 1991 to ensure that every writing system on Earth could be represented digitally on computers and smartphones. Today, Unicode supports over one hundred and fifty thousand characters from more than one hundred and sixty different scripts. Despite this progress, linguists estimate that approximately half of the world's seven thousand spoken languages have no written form at all and are at serious risk of disappearing within the next century.",
      questions: [
        { id: "l2q31", text: "The earliest known writing system is called ______.", answer: "cuneiform", explanation: "The lecturer identifies cuneiform as the earliest writing." },
        { id: "l2q32", text: "Cuneiform was developed by the ancient ______.", answer: "Sumerians", explanation: "The Sumerians in Mesopotamia developed cuneiform." },
        { id: "l2q33", text: "Cuneiform was pressed into soft ______ tablets.", answer: "clay", explanation: "Cuneiform was written on clay tablets." },
        { id: "l2q34", text: "Hieroglyphics were written on ______ scrolls.", answer: "papyrus", explanation: "Egyptians wrote hieroglyphics on papyrus scrolls." },
        { id: "l2q35", text: "The first true alphabet was created by the ______.", answer: "Phoenicians", explanation: "The Phoenicians created the first alphabet." },
        { id: "l2q36", text: "The Phoenician alphabet had ______ consonant letters.", answer: ["22", "twenty-two"], explanation: "The Phoenician alphabet had twenty-two letters." },
        { id: "l2q37", text: "The printing press was invented by Johannes ______.", answer: "Gutenberg", explanation: "Johannes Gutenberg invented the printing press." },
        { id: "l2q38", text: "The printing press was invented in the ______ century.", answer: "fifteenth", explanation: "Gutenberg's invention was in the fifteenth century." },
        { id: "l2q39", text: "The Unicode standard was established in ______.", answer: "1991", explanation: "Unicode was established in 1991." },
        { id: "l2q40", text: "Approximately ______ of the world's languages have no written form.", answer: "half", explanation: "Linguists estimate half of all languages lack writing." },
      ],
    },
  ],
};

export default listeningTest2;