// Complete full-length IELTS Academic Listening Practice Test 8
// 4 Sections · 40 Questions · Synced Text-To-Speech (TTS) Transcripts

const listeningTest8 = {
  id: "listening-test-8",
  type: "listening",
  title: "Academic Listening – Practice Test 8",
  description: "4 sections · 40 questions · 30 minutes. Dynamic Text-to-Speech audio reader with synced timer.",
  durationMin: 30,
  questions: 40,
  difficulty: "Medium",
  audioUrl: "dynamic-tts",
  sections: [
    // SECTION 1
    {
      id: "section-1",
      title: "Section 1: Travel Agency Booking",
      description: "Answer the questions below by typing no more than TWO words and/or a number.",
      transcript: "Hello, Horizon Travel Agency, this is Ben speaking. How can I help you today? Hi Ben, I would like to book a holiday package to Thailand for my family. Wonderful, Thailand is a beautiful destination. How many people are travelling? There will be four of us in total, two adults and two children. And what are the ages of your children? They are eight and twelve years old. When would you like to travel? We are planning to go in the first two weeks of July. July is peak season, but we have availability. How many nights are you looking at? We want a fourteen-night stay. Which part of Thailand interests you most? We would prefer to stay in Phuket on the beach. Our best beach resort there is the Royal Palm Resort. What is the total cost? For your group, the full package including flights would be four thousand two hundred pounds. Does that include meals? Yes, the package includes a daily breakfast buffet and dinner, but lunch is not included. Which airline would we fly with? You would fly with Thai Airways via a short stopover in Bangkok. Is airport transfer included? Yes, private taxi transfer from Phuket Airport to the resort is included at no extra charge. Do you offer any excursion packages? We can arrange island hopping tours, elephant sanctuaries, and traditional cooking classes. We would be interested in the cooking class. Perfect. A deposit of twenty percent is required to secure your booking today.",
      questions: [
        { id: "l8q1", text: "The customer is booking a holiday to ______.", answer: "Thailand", explanation: "The destination is Thailand." },
        { id: "l8q2", text: "There will be ______ people travelling in total.", answer: ["4", "four"], explanation: "Four people are travelling." },
        { id: "l8q3", text: "The children are aged 8 and ______.", answer: ["12", "twelve"], explanation: "The children are 8 and 12." },
        { id: "l8q4", text: "They plan to travel in the first two weeks of ______.", answer: "July", explanation: "The travel month is July." },
        { id: "l8q5", text: "The stay will last ______ nights.", answer: ["14", "fourteen"], explanation: "The stay is 14 nights." },
        { id: "l8q6", text: "They want to stay in ______ on the beach.", answer: "Phuket", explanation: "Phuket is the chosen location." },
        { id: "l8q7", text: "The resort is called the ______ Resort.", answer: ["Royal Palm", "Royal Palm Resort"], explanation: "The resort is the Royal Palm." },
        { id: "l8q8", text: "The total package cost is £______.", answer: "4200", explanation: "The total is £4,200." },
        { id: "l8q9", text: "The flight includes a stopover in ______.", answer: "Bangkok", explanation: "The stopover is in Bangkok." },
        { id: "l8q10", text: "A deposit of ______ percent is required today.", answer: ["20", "twenty"], explanation: "A 20% deposit secures booking." },
      ],
    },
    // SECTION 2
    {
      id: "section-2",
      title: "Section 2: Public Library Services Introduction",
      description: "Answer the questions below by typing no more than THREE words and/or a number.",
      transcript: "Welcome to the Fairview Public Library. My name is Diana Patel, and I am the head librarian. I will walk you through all the wonderful services we offer our community. Fairview Library was established in 1952 as the first free public library in the district, and we have been serving local residents for over seventy years. Our main building is open from nine AM to eight PM Monday through Friday, with reduced hours on weekends. Library membership is completely free for all local residents, and all you need to register is a valid photo ID and proof of your current address. Our collection contains over two hundred and fifty thousand books, including fiction, non-fiction, and an extensive children's section on the ground floor. The maximum number of books you can borrow at any one time is fifteen, and the standard loan period is three weeks. In addition to physical books, we offer digital services including e-books, audiobooks, and streaming music through our free app. Our computer suite on the first floor provides thirty desktop computers with free internet access for up to two hours per day. We also host regular community events including a weekly reading club every Thursday evening and children's storytime sessions on Saturday mornings. Our newest service is the seed library, where members can borrow seeds for home gardening and return seeds from their harvest the following season. For students and researchers, we offer quiet study rooms on the second floor, which can be booked online in advance. Finally, we have a wonderful rooftop garden that is open to all visitors during the summer months, offering peaceful views of the city.",
      questions: [
        { id: "l8q11", text: "Fairview Library was established in ______.", answer: "1952", explanation: "The library was founded in 1952." },
        { id: "l8q12", text: "The library closes at ______ PM on weekdays.", answer: ["8", "eight"], explanation: "Closing time is 8 PM." },
        { id: "l8q13", text: "Members need valid photo ID and proof of ______.", answer: ["address", "current address"], explanation: "Proof of address is required." },
        { id: "l8q14", text: "The collection contains over ______ books.", answer: ["250000", "two hundred fifty thousand"], explanation: "There are 250,000+ books." },
        { id: "l8q15", text: "The maximum books allowed per loan is ______.", answer: ["15", "fifteen"], explanation: "The limit is 15 books." },
        { id: "l8q16", text: "The computer suite has ______ desktop computers.", answer: ["30", "thirty"], explanation: "There are 30 computers." },
        { id: "l8q17", text: "The reading club meets every ______ evening.", answer: "Thursday", explanation: "Reading club is Thursday evenings." },
        { id: "l8q18", text: "The newest service is called the ______ library.", answer: "seed", explanation: "It is the seed library." },
        { id: "l8q19", text: "Study rooms are located on the ______ floor.", answer: "second", explanation: "Study rooms are on the second floor." },
        { id: "l8q20", text: "The rooftop ______ opens during summer months.", answer: "garden", explanation: "The rooftop garden opens in summer." },
      ],
    },
    // SECTION 3
    {
      id: "section-3",
      title: "Section 3: Business Case Study Presentation",
      description: "Answer the questions below using no more than TWO words and/or a number.",
      transcript: "Alright everyone, let us go through the plan for our business case study presentation. So which company have we chosen to analyze? We selected Netflix as our primary case study company. Interesting choice. What is the main business challenge you are examining? We are investigating how Netflix has adapted to the growing competition from Disney Plus. That is highly relevant in today's market. What time period will your analysis cover? We are focusing on the past five years, from 2019 to 2024. What specific business strategy are you highlighting? We are examining their massive investment in original content production. How much has Netflix invested in original content? According to our research, Netflix invested over seventeen billion dollars in original programming last year alone. That is extraordinary. What geographical markets are you analyzing? We are focusing specifically on their expansion into the Asian market, particularly in Korea and India. What has been their most successful original production? The Korean series Squid Game became their most-watched show ever, with over sixteen hundred million viewing hours in its first month. Impressive data. Which financial metric will you emphasize? We will focus on subscriber growth rates and revenue per user. How many group members will present? There are four of us presenting, each covering a different section. How long is our presentation slot? We have been given exactly twenty minutes including questions. When is the presentation scheduled? Our presentation is on the twenty-eighth of March at ten AM.",
      questions: [
        { id: "l8q21", text: "The case study company is ______.", answer: "Netflix", explanation: "Netflix is the chosen company." },
        { id: "l8q22", text: "The main competitor being examined is ______ Plus.", answer: "Disney", explanation: "Disney Plus is the key competitor." },
        { id: "l8q23", text: "The analysis covers five years, from 2019 to ______.", answer: "2024", explanation: "The period ends in 2024." },
        { id: "l8q24", text: "The strategy highlighted is investment in ______ content.", answer: "original", explanation: "Original content is the focus." },
        { id: "l8q25", text: "Netflix invested over ______ billion dollars in original content.", answer: ["17", "seventeen"], explanation: "Investment was $17 billion." },
        { id: "l8q26", text: "The expansion focus is on the ______ market.", answer: "Asian", explanation: "The Asian market is the focus." },
        { id: "l8q27", text: "The most successful original production is ______ Game.", answer: "Squid", explanation: "Squid Game is the top show." },
        { id: "l8q28", text: "Squid Game reached 1,600 million viewing ______ in one month.", answer: "hours", explanation: "The metric is viewing hours." },
        { id: "l8q29", text: "The presentation group has ______ members.", answer: ["4", "four"], explanation: "There are four presenters." },
        { id: "l8q30", text: "The presentation lasts ______ minutes including questions.", answer: ["20", "twenty"], explanation: "The slot is 20 minutes." },
      ],
    },
    // SECTION 4
    {
      id: "section-4",
      title: "Section 4: The History of Chocolate",
      description: "Answer the questions below by typing ONE word and/or a number.",
      transcript: "Today's lecture will trace the remarkable journey of chocolate from an ancient sacred beverage to the beloved global confection we know today. Chocolate originates from the seeds of a tropical tree scientifically known as Theobroma cacao, which translates from Greek as food of the gods. The cacao tree is native to the rainforests of Central and South America, where it has been cultivated by indigenous peoples for over four thousand years. The ancient Mayan civilization was the first to cultivate cacao on a large scale, grinding the roasted seeds into a bitter drink that was consumed during important religious ceremonies. The Aztec emperor Montezuma was reportedly so devoted to this drink that he consumed up to fifty cups per day from golden goblets. European contact with chocolate began in 1519 when the Spanish explorer Hernan Cortes arrived in the Aztec capital and brought cacao beans back to Spain. The Spanish initially kept chocolate a secret for nearly a century, mixing it with cane sugar to create the first sweetened version of the beverage. Chocolate finally spread throughout Europe during the seventeenth century, becoming especially popular among the aristocracy in France and England. The modern era of chocolate began in 1828 when a Dutch chemist named Coenraad van Houten invented a hydraulic press that could separate cocoa butter from cocoa powder, making chocolate smoother and more affordable to produce. The first solid chocolate bar was created in 1847 by the British company Fry and Sons. The addition of milk to create milk chocolate was pioneered by Swiss manufacturer Daniel Peter in 1875, revolutionizing the chocolate industry forever. Today, the global chocolate market is worth over one hundred billion dollars annually, with the average person in Switzerland consuming an impressive nine kilograms of chocolate per year, the highest consumption rate in the world.",
      questions: [
        { id: "l8q31", text: "The cacao tree's scientific name translates as food of the ______.", answer: "gods", explanation: "Theobroma means food of the gods." },
        { id: "l8q32", text: "Cacao has been cultivated for over ______ thousand years.", answer: ["4", "four"], explanation: "Cultivation is 4,000+ years old." },
        { id: "l8q33", text: "The first civilization to cultivate cacao was the ______.", answer: ["Mayan", "Maya", "Mayans"], explanation: "The Maya were first." },
        { id: "l8q34", text: "The Aztec emperor was named ______.", answer: "Montezuma", explanation: "Emperor Montezuma loved chocolate." },
        { id: "l8q35", text: "Chocolate reached Europe through the explorer Hernan ______.", answer: "Cortes", explanation: "Cortes brought chocolate to Spain." },
        { id: "l8q36", text: "The Spanish mixed chocolate with ______ sugar.", answer: "cane", explanation: "Cane sugar sweetened the drink." },
        { id: "l8q37", text: "The hydraulic press was invented by a ______ chemist.", answer: "Dutch", explanation: "Van Houten was Dutch." },
        { id: "l8q38", text: "The first solid chocolate bar was made by the British company ______.", answer: "Fry", explanation: "Fry and Sons made the first bar." },
        { id: "l8q39", text: "Milk chocolate was pioneered by the Swiss manufacturer Daniel ______.", answer: "Peter", explanation: "Daniel Peter created milk chocolate." },
        { id: "l8q40", text: "The country with the highest chocolate consumption is ______.", answer: "Switzerland", explanation: "Switzerland consumes the most per capita." },
      ],
    },
  ],
};

export default listeningTest8;