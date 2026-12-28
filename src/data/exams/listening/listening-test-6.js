// Complete full-length IELTS Academic Listening Practice Test 6
// 4 Sections · 40 Questions · Synced Text-To-Speech (TTS) Transcripts

const listeningTest6 = {
  id: "listening-test-6",
  type: "listening",
  title: "Academic Listening – Practice Test 6",
  description: "4 sections · 40 questions · 30 minutes. Dynamic Text-to-Speech audio reader with synced timer.",
  durationMin: 30,
  questions: 40,
  difficulty: "Medium",
  audioUrl: "dynamic-tts",
  sections: [
    // SECTION 1
    {
      id: "section-1",
      title: "Section 1: Opening a Bank Account",
      description: "Answer the questions below by typing no more than TWO words and/or a number.",
      transcript: "Good morning, Northfield Bank, how may I assist you today? Hello, I would like to open a new current account please. Of course, I can help with that. May I have your full name? My name is Sophia Nakamura. Thank you. And could you please confirm your nationality? I am Japanese, but I have been living in the UK for three years. Noted. What is your current occupation? I work as a graphic designer at a creative agency. And what is your monthly salary approximately? My monthly salary is around two thousand eight hundred pounds. Thank you. Which type of account would you like to open? I would like your Premier Current Account. Excellent choice. That account offers a free overdraft facility up to five hundred pounds. Will you be requesting a debit card? Yes, I need both a debit card and a chequebook. Noted. The debit card is normally delivered within five business days. What is your current residential address? I live at 42 Pine Street, Manchester, postcode M14 7HQ. And finally, we require two forms of identification. What can you provide? I have my passport and a recent utility bill from last month. Those are both acceptable. Your account will be fully active within twenty-four hours of document verification.",
      questions: [
        { id: "l6q1", text: "The customer's full name is Sophia ______.", answer: "Nakamura", explanation: "Her name is Sophia Nakamura." },
        { id: "l6q2", text: "The customer's nationality is ______.", answer: "Japanese", explanation: "She is Japanese." },
        { id: "l6q3", text: "The customer works as a ______ designer.", answer: "graphic", explanation: "She is a graphic designer." },
        { id: "l6q4", text: "Her monthly salary is £______.", answer: "2800", explanation: "She earns £2,800 per month." },
        { id: "l6q5", text: "She wants to open a ______ Current Account.", answer: "Premier", explanation: "She chose the Premier Current Account." },
        { id: "l6q6", text: "The account offers a free overdraft of £______.", answer: "500", explanation: "The overdraft limit is £500." },
        { id: "l6q7", text: "The debit card is delivered within ______ business days.", answer: ["5", "five"], explanation: "Cards arrive in five business days." },
        { id: "l6q8", text: "The customer lives on ______ Street.", answer: "Pine", explanation: "Her address is 42 Pine Street." },
        { id: "l6q9", text: "Her postcode is ______.", answer: "M14 7HQ", explanation: "Postcode is M14 7HQ." },
        { id: "l6q10", text: "She provided her passport and a ______ bill.", answer: "utility", explanation: "She presented a utility bill." },
      ],
    },
    // SECTION 2
    {
      id: "section-2",
      title: "Section 2: Community Theatre Workshop",
      description: "Answer the questions below by typing no more than THREE words and/or a number.",
      transcript: "Welcome to the Willow Creek Community Theatre, I am Margaret, the artistic director, and today I will introduce our upcoming summer workshop programme. Our theatre was founded in 1978 as a non-profit organization dedicated to bringing live performance to our rural community. Our summer workshop runs for six weeks starting on the twentieth of June and ending on the first of August. The workshop is open to participants aged between twelve and eighteen years old, and we welcome both beginners and those with previous acting experience. The total fee for the entire programme is just one hundred and fifty pounds, which is heavily subsidized by our local arts council. All sessions will be held in our main performance hall on Tuesday and Thursday evenings from six PM to nine PM. Our lead instructor is James Patterson, a professional actor with over twenty years of experience in both theatre and television. During the first three weeks, participants will focus on essential skills such as voice projection and physical movement. The final weeks will concentrate on rehearsing scenes from a Shakespeare play, specifically Romeo and Juliet. At the end of the workshop, participants will perform a public showcase for family and friends on the final Saturday. The showcase will take place in our outdoor amphitheatre, which can seat up to two hundred and fifty audience members. All participants will receive a certificate of completion and a professional headshot photograph. To register, please complete the application form available on our website, and the registration deadline is the first of May.",
      questions: [
        { id: "l6q11", text: "The theatre was founded in the year ______.", answer: "1978", explanation: "Willow Creek Theatre was founded in 1978." },
        { id: "l6q12", text: "The summer workshop runs for ______ weeks.", answer: ["6", "six"], explanation: "The workshop is six weeks long." },
        { id: "l6q13", text: "The workshop is open to participants aged ______ to 18.", answer: ["12", "twelve"], explanation: "The age range is 12 to 18." },
        { id: "l6q14", text: "The total programme fee is £______.", answer: "150", explanation: "The workshop costs £150." },
        { id: "l6q15", text: "Sessions run on Tuesday and ______ evenings.", answer: "Thursday", explanation: "Sessions are Tuesday and Thursday." },
        { id: "l6q16", text: "The lead instructor is James ______.", answer: "Patterson", explanation: "James Patterson leads the workshop." },
        { id: "l6q17", text: "The Shakespeare play being rehearsed is ______ and Juliet.", answer: "Romeo", explanation: "They will perform Romeo and Juliet." },
        { id: "l6q18", text: "The public showcase takes place in the outdoor ______.", answer: "amphitheatre", explanation: "The venue is the outdoor amphitheatre." },
        { id: "l6q19", text: "The amphitheatre can seat up to ______ audience members.", answer: ["250", "two hundred fifty"], explanation: "Capacity is 250 people." },
        { id: "l6q20", text: "The registration deadline is the first of ______.", answer: "May", explanation: "Registration closes on May 1st." },
      ],
    },
    // SECTION 3
    {
      id: "section-3",
      title: "Section 3: Environmental Science Project",
      description: "Answer the questions below using no more than TWO words and/or a number.",
      transcript: "Hi Professor Lee, we are here to discuss the progress on our environmental science research project. Great, which topic did you finally decide on? We decided to investigate the effect of air pollution on urban bird populations. That is excellent and highly relevant. Which city have you chosen as your study location? We selected London as our primary case study. What specific bird species are you focusing on? Our research targets three common urban species, specifically pigeons, sparrows, and starlings. How are you measuring air pollution levels? We are using the official data from the London Air Quality Network, which has sensors throughout the city. What time period will your study cover? We are analyzing data from the past ten years to identify long-term trends. Interesting approach. How are you counting the bird populations? We are using citizen science data collected through the eBird mobile application, which has thousands of volunteer contributors. What is your hypothesis? Our hypothesis is that bird populations will decline most sharply in areas with the highest nitrogen dioxide levels. What statistical method are you using? We are applying regression analysis to measure correlations between pollution and population changes. When is the research proposal due? Professor Chen needs the full proposal by the twenty-fifth of January. And when will we present our findings? The final presentation is scheduled for the twelfth of April at the Environmental Science Symposium.",
      questions: [
        { id: "l6q21", text: "The project investigates air pollution's effect on ______ bird populations.", answer: "urban", explanation: "The focus is urban bird populations." },
        { id: "l6q22", text: "The study location is ______.", answer: "London", explanation: "London is the chosen city." },
        { id: "l6q23", text: "The three bird species studied include pigeons, sparrows, and ______.", answer: "starlings", explanation: "Starlings are the third species." },
        { id: "l6q24", text: "Pollution data comes from the London ______ Network.", answer: ["Air Quality", "Quality"], explanation: "Data is from the Air Quality Network." },
        { id: "l6q25", text: "The study covers the past ______ years.", answer: ["10", "ten"], explanation: "Ten years of data is analyzed." },
        { id: "l6q26", text: "Bird counts come from the ______ mobile application.", answer: "eBird", explanation: "eBird provides citizen science data." },
        { id: "l6q27", text: "Populations will decline in areas with high ______ dioxide.", answer: "nitrogen", explanation: "Nitrogen dioxide is the key pollutant." },
        { id: "l6q28", text: "The statistical method used is ______ analysis.", answer: "regression", explanation: "Regression analysis is applied." },
        { id: "l6q29", text: "The research proposal is due on the twenty-fifth of ______.", answer: "January", explanation: "The deadline is January 25th." },
        { id: "l6q30", text: "The final presentation is at the Environmental Science ______.", answer: "Symposium", explanation: "The event is the Environmental Science Symposium." },
      ],
    },
    // SECTION 4
    {
      id: "section-4",
      title: "Section 4: The Science of Volcanoes",
      description: "Answer the questions below by typing ONE word and/or a number.",
      transcript: "Welcome to today's lecture on volcanology, the scientific study of volcanoes. A volcano is essentially an opening in the Earth's crust through which molten rock, ash, and gases escape from deep below the surface. The molten rock found beneath the Earth's surface is called magma, and once it erupts and reaches the surface, it is renamed lava. There are approximately fifteen hundred potentially active volcanoes in the world today, with most of them located along a horseshoe-shaped region in the Pacific Ocean known as the Ring of Fire. Volcanoes are classified into three main types based on their shape and eruption style. The first type is called a shield volcano, which has broad, gently sloping sides formed by fluid lava flows. Shield volcanoes are famously found in Hawaii, where Mauna Loa stands as the world's largest active volcano. The second type is the stratovolcano, which is characterized by its steep, cone-shaped profile and alternating layers of lava and ash. Mount Vesuvius in Italy is one of the most famous stratovolcanoes, having destroyed the ancient Roman city of Pompeii in the year 79 AD. The third type is the cinder cone, which is the simplest and smallest kind of volcano. The deadliest volcanic eruption in recorded history was that of Mount Tambora in Indonesia, which erupted in 1815 and caused the following year to be known as the Year Without a Summer. Modern volcanologists use sophisticated instruments called seismographs to detect underground tremors that often indicate an impending eruption. They also measure the release of a specific gas called sulphur, which increases significantly before most eruptions. Today, approximately five hundred million people worldwide live within the dangerous zone of an active volcano, making volcanic monitoring one of the most critical fields in modern geoscience.",
      questions: [
        { id: "l6q31", text: "Molten rock below the surface is called ______.", answer: "magma", explanation: "Magma is the term for underground molten rock." },
        { id: "l6q32", text: "Once it reaches the surface, molten rock is called ______.", answer: "lava", explanation: "Lava is the name for surface molten rock." },
        { id: "l6q33", text: "Most active volcanoes lie in the Ring of ______.", answer: "Fire", explanation: "The Pacific area is called the Ring of Fire." },
        { id: "l6q34", text: "The first volcano type with gentle slopes is called a ______ volcano.", answer: "shield", explanation: "Shield volcanoes have gentle slopes." },
        { id: "l6q35", text: "The largest active volcano, Mauna Loa, is in ______.", answer: "Hawaii", explanation: "Mauna Loa is in Hawaii." },
        { id: "l6q36", text: "Mount Vesuvius destroyed the Roman city of ______.", answer: "Pompeii", explanation: "Vesuvius destroyed Pompeii." },
        { id: "l6q37", text: "The simplest type of volcano is the ______ cone.", answer: "cinder", explanation: "Cinder cones are the simplest type." },
        { id: "l6q38", text: "The deadliest eruption was Mount Tambora in ______.", answer: "Indonesia", explanation: "Tambora is in Indonesia." },
        { id: "l6q39", text: "Underground tremors are detected using ______.", answer: "seismographs", explanation: "Seismographs detect underground tremors." },
        { id: "l6q40", text: "The gas monitored before eruptions is called ______.", answer: "sulphur", explanation: "Sulphur emissions indicate eruptions." },
      ],
    },
  ],
};

export default listeningTest6;