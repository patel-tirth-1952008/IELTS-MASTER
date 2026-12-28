// Complete full-length IELTS Academic Listening Practice Test 9
// 4 Sections · 40 Questions · Synced Text-To-Speech (TTS) Transcripts

const listeningTest9 = {
  id: "listening-test-9",
  type: "listening",
  title: "Academic Listening – Practice Test 9",
  description: "4 sections · 40 questions · 30 minutes. Dynamic Text-to-Speech audio reader with synced timer.",
  durationMin: 30,
  questions: 40,
  difficulty: "Medium",
  audioUrl: "dynamic-tts",
  sections: [
    // SECTION 1
    {
      id: "section-1",
      title: "Section 1: Apartment Rental Enquiry",
      description: "Answer the questions below by typing no more than TWO words and/or a number.",
      transcript: "Good morning, Urban Living Rentals, this is Oliver speaking. How can I help you? Hi Oliver, I am calling about the apartment advertised online. Which property specifically are you interested in? The two-bedroom flat on Mulberry Avenue. Of course, that is a lovely property. May I take your name please? My name is Jessica Walsh. Thank you Jessica. The monthly rent for that apartment is one thousand four hundred pounds. Does that include any utilities? The rent includes water and internet, but electricity and gas are paid separately. How much is the deposit required? We require a security deposit equivalent to six weeks' rent. When would the property be available? The current tenants are moving out on the thirtieth of this month, so you could move in from the first of next month. Is the apartment furnished? The flat is partially furnished, with white goods and a sofa included, but no bedroom furniture. How large is the apartment in total? The total floor area is approximately seventy-five square metres. Are pets allowed? Unfortunately, our landlord has a strict no pets policy. Is there any outdoor space? Yes, the apartment has a lovely small balcony overlooking the park. What is the minimum tenancy length? The minimum rental period is twelve months. How quickly could I view the property? We have viewing slots available this Saturday afternoon. Please bring a valid photo ID and three months of recent bank statements.",
      questions: [
        { id: "l9q1", text: "The apartment is on ______ Avenue.", answer: "Mulberry", explanation: "The address is Mulberry Avenue." },
        { id: "l9q2", text: "The customer's name is Jessica ______.", answer: "Walsh", explanation: "Her name is Jessica Walsh." },
        { id: "l9q3", text: "The monthly rent is £______.", answer: "1400", explanation: "Rent is £1,400 per month." },
        { id: "l9q4", text: "The rent includes water and ______.", answer: "internet", explanation: "Water and internet are included." },
        { id: "l9q5", text: "The deposit is equivalent to ______ weeks' rent.", answer: ["6", "six"], explanation: "Deposit equals six weeks' rent." },
        { id: "l9q6", text: "The apartment is ______ furnished.", answer: "partially", explanation: "It is partially furnished." },
        { id: "l9q7", text: "The total floor area is ______ square metres.", answer: ["75", "seventy-five"], explanation: "The flat is 75 sq metres." },
        { id: "l9q8", text: "The landlord has a strict no ______ policy.", answer: "pets", explanation: "No pets are allowed." },
        { id: "l9q9", text: "The balcony overlooks the ______.", answer: "park", explanation: "The balcony faces a park." },
        { id: "l9q10", text: "The minimum tenancy period is ______ months.", answer: ["12", "twelve"], explanation: "Minimum rental is 12 months." },
      ],
    },
    // SECTION 2
    {
      id: "section-2",
      title: "Section 2: National Park Information Session",
      description: "Answer the questions below by typing no more than THREE words and/or a number.",
      transcript: "Welcome everyone to Ridgewood National Park. My name is Hannah Robinson, and I am a senior park ranger. Today I will give you essential information for enjoying your visit safely. Ridgewood was officially designated as a national park in 1964 and covers an impressive area of over three hundred square kilometres of protected wilderness. Our park is open to visitors throughout the year, although certain high-altitude trails are closed during winter months due to heavy snowfall. The main visitor centre operates from eight AM to six PM daily, and I strongly recommend starting your trip there to collect a free detailed trail map. We have over one hundred and fifty kilometres of marked walking trails ranging from easy family routes to challenging multi-day hiking expeditions. The most popular attraction is Crystal Falls, which drops dramatically from a height of ninety metres and is accessible via a two-hour return hike. For wildlife enthusiasts, our park is home to a healthy population of black bears, deer, and over two hundred different bird species. Please remember that feeding any wild animal is strictly forbidden and can result in a two hundred pound fine. If you plan to go camping overnight, you must obtain a permit from the visitor centre, which costs just ten pounds per tent per night. We offer guided ranger walks every weekend departing from the main car park at ten AM, and these free tours typically last approximately three hours. Our park café serves hot drinks and sandwiches until five PM, and there are additional picnic areas with tables scattered throughout the lower trails. Finally, mobile phone signal is extremely limited within the park, so please download an offline map before your visit and inform someone of your planned route for safety reasons.",
      questions: [
        { id: "l9q11", text: "The park was officially designated in ______.", answer: "1964", explanation: "Ridgewood was designated in 1964." },
        { id: "l9q12", text: "The park covers over ______ square kilometres.", answer: ["300", "three hundred"], explanation: "The park is 300+ sq km." },
        { id: "l9q13", text: "The visitor centre closes at ______ PM.", answer: ["6", "six"], explanation: "Visitor centre closes at 6 PM." },
        { id: "l9q14", text: "The park has over ______ kilometres of walking trails.", answer: ["150", "one hundred fifty"], explanation: "There are 150+ km of trails." },
        { id: "l9q15", text: "The most popular attraction is ______ Falls.", answer: "Crystal", explanation: "Crystal Falls is the main attraction." },
        { id: "l9q16", text: "Crystal Falls drops from a height of ______ metres.", answer: ["90", "ninety"], explanation: "The falls are 90 metres." },
        { id: "l9q17", text: "The feeding fine is £______.", answer: ["200", "two hundred"], explanation: "The feeding fine is £200." },
        { id: "l9q18", text: "A camping permit costs £______ per tent per night.", answer: ["10", "ten"], explanation: "Permits cost £10 per tent." },
        { id: "l9q19", text: "Guided ranger walks last approximately ______ hours.", answer: ["3", "three"], explanation: "Ranger walks last 3 hours." },
        { id: "l9q20", text: "Visitors should download an offline ______ before visiting.", answer: "map", explanation: "Download an offline map." },
      ],
    },
    // SECTION 3
    {
      id: "section-3",
      title: "Section 3: Economics Research Discussion",
      description: "Answer the questions below using no more than TWO words and/or a number.",
      transcript: "Hello Professor Davies, we are here to discuss our joint economics research paper. Please come in. So what is your chosen topic? Our research focuses on the economic impact of remote working trends. Timely topic. Which country are you using as your main case study? We have chosen the United States as our primary focus. What time period are you analyzing? We are examining data from 2019 through 2024, covering before and after the pandemic. What percentage of American workers now work remotely? According to recent surveys, approximately thirty percent of workers now work from home at least part-time. That is a significant shift. What industries are you examining most closely? We are focusing specifically on the technology and financial services sectors. How are you measuring economic impact? We are analyzing productivity levels, real estate markets, and urban migration patterns. What data source are you using? We are using data from the Federal Reserve Bank's economic database. What is your most surprising finding? Many major cities have experienced declining commercial property values, with San Francisco office vacancy rates reaching twenty-five percent. Shocking statistics. What economic theory frames your analysis? We are applying the Agglomeration Economics theory to explain city economic changes. Who will you interview for primary research? We have scheduled interviews with three leading economists from Stanford University. When is the paper due for submission? The final paper must be submitted by the tenth of February. And where will we present the findings? Our presentation is scheduled for the Economic Policy Conference in Washington in April.",
      questions: [
        { id: "l9q21", text: "The research focuses on the economic impact of ______ working.", answer: "remote", explanation: "The topic is remote working." },
        { id: "l9q22", text: "The main case study country is the ______.", answer: ["United States", "US"], explanation: "The US is the focus." },
        { id: "l9q23", text: "Approximately ______ percent of workers now work remotely.", answer: ["30", "thirty"], explanation: "30% work remotely at least part-time." },
        { id: "l9q24", text: "The focus industries are technology and ______ services.", answer: "financial", explanation: "Financial services is a focus industry." },
        { id: "l9q25", text: "Data comes from the Federal Reserve Bank's ______ database.", answer: "economic", explanation: "The economic database is used." },
        { id: "l9q26", text: "San Francisco office vacancy rates reached ______ percent.", answer: ["25", "twenty-five"], explanation: "Vacancy rate is 25%." },
        { id: "l9q27", text: "The theory being applied is Agglomeration ______.", answer: "Economics", explanation: "Agglomeration Economics is the theory." },
        { id: "l9q28", text: "They will interview ______ leading economists from Stanford.", answer: ["3", "three"], explanation: "Three Stanford economists will be interviewed." },
        { id: "l9q29", text: "The paper deadline is the tenth of ______.", answer: "February", explanation: "The deadline is February 10th." },
        { id: "l9q30", text: "The conference will be held in ______.", answer: "Washington", explanation: "The Economic Policy Conference is in Washington." },
      ],
    },
    // SECTION 4
    {
      id: "section-4",
      title: "Section 4: The History of the Internet",
      description: "Answer the questions below by typing ONE word and/or a number.",
      transcript: "Today we will explore the extraordinary history of the internet, one of the most transformative technologies in human history. The origins of the modern internet can be traced back to a United States military project called ARPANET, which was launched in 1969 during the height of the Cold War. ARPANET was created to ensure reliable communication between military and research facilities even in the event of a nuclear attack. The first message ever transmitted over this early network was simply the word login, although the system crashed before all the letters could be sent. During the 1970s, scientists developed the fundamental communication rules that still govern internet traffic today, specifically the protocols known as TCP and IP. These protocols were primarily designed by two American researchers named Vint Cerf and Bob Kahn. The revolutionary concept of the World Wide Web was invented in 1989 by British computer scientist Tim Berners-Lee while working at CERN, the European nuclear research facility. His invention introduced the hyperlink, the clickable text that allows users to jump between related pages instantly. The first commercial web browser called Mosaic was released in 1993, making the internet accessible to ordinary users for the first time. The massive expansion of email transformed personal and business communication throughout the 1990s. In 1998, two Stanford University students named Larry Page and Sergey Brin launched a search engine called Google, which quickly dominated the market with its superior search algorithm. The social media revolution began in 2004 with the launch of Facebook, originally created exclusively for Harvard University students. The arrival of the smartphone, particularly Apple's iPhone in 2007, fundamentally changed how people access the internet, with mobile devices now accounting for over sixty percent of all global web traffic. Today, approximately five billion people worldwide have internet access, representing nearly two thirds of the entire human population, with that number growing by hundreds of thousands every single day.",
      questions: [
        { id: "l9q31", text: "The early military network was called ______.", answer: "ARPANET", explanation: "ARPANET was the predecessor." },
        { id: "l9q32", text: "ARPANET was launched in ______.", answer: "1969", explanation: "ARPANET launched in 1969." },
        { id: "l9q33", text: "The first message transmitted was the word ______.", answer: "login", explanation: "The word was login." },
        { id: "l9q34", text: "The two main communication protocols are TCP and ______.", answer: "IP", explanation: "TCP and IP are the protocols." },
        { id: "l9q35", text: "The World Wide Web was invented by Tim ______.", answer: "Berners-Lee", explanation: "Tim Berners-Lee invented the web." },
        { id: "l9q36", text: "The web was invented at ______ in Europe.", answer: "CERN", explanation: "The web originated at CERN." },
        { id: "l9q37", text: "The first commercial web browser was called ______.", answer: "Mosaic", explanation: "Mosaic was the first browser." },
        { id: "l9q38", text: "Google was founded by students at ______ University.", answer: "Stanford", explanation: "Google began at Stanford." },
        { id: "l9q39", text: "Facebook was originally created for ______ University students.", answer: "Harvard", explanation: "Facebook started at Harvard." },
        { id: "l9q40", text: "Mobile devices account for over ______ percent of web traffic.", answer: ["60", "sixty"], explanation: "Mobile is 60%+ of traffic." },
      ],
    },
  ],
};

export default listeningTest9;