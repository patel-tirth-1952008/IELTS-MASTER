// Complete full-length IELTS Academic Listening Practice Test 5
// 4 Sections · 40 Questions · Synced Text-To-Speech (TTS) Transcripts

const listeningTest5 = {
  id: "listening-test-5",
  type: "listening",
  title: "Academic Listening – Practice Test 5",
  description: "4 sections · 40 questions · 30 minutes. Dynamic Text-to-Speech audio reader with synced timer.",
  durationMin: 30,
  questions: 40,
  difficulty: "Medium",
  audioUrl: "dynamic-tts",
  sections: [
    // SECTION 1
    {
      id: "section-1",
      title: "Section 1: Gym Membership Registration",
      description: "Answer the questions below by typing no more than TWO words and/or a number.",
      transcript: "Good afternoon, FitZone Gym, this is Rachel speaking. How can I help you? Hi Rachel, I would like to sign up for a gym membership. Wonderful, could I get your full name please? Yes, my name is Michael Thompson. Thank you, Michael. And what is your date of birth? I was born on the twelfth of April, 1995. Perfect. Which type of membership are you interested in? I am looking at the standard monthly plan. Our standard plan costs forty-five pounds per month and includes full access to all cardio and weight equipment. Does that include fitness classes? Group fitness classes are an optional extra of ten pounds per month. I would like to add those. Noted. Do you have any specific fitness goals? Yes, I want to focus on building muscle strength. Perfect. We will assign you a personal trainer named Jason for your free induction session. When would you like to start? I would like to begin on the first of November. Great, and which branch is most convenient for you? The Riverside branch is closest to my home. Excellent. Lastly, how did you hear about us? I saw your advertisement on Instagram. Thank you for that information. Your membership card will be ready for collection within three working days.",
      questions: [
        { id: "l5q1", text: "The customer's full name is Michael ______.", answer: "Thompson", explanation: "The customer states his name is Michael Thompson." },
        { id: "l5q2", text: "The customer was born in the month of ______.", answer: "April", explanation: "His date of birth is the twelfth of April, 1995." },
        { id: "l5q3", text: "The standard membership costs £______ per month.", answer: "45", explanation: "The standard plan costs forty-five pounds monthly." },
        { id: "l5q4", text: "Group fitness classes cost an extra £______ per month.", answer: ["10", "ten"], explanation: "Classes add ten pounds to the monthly fee." },
        { id: "l5q5", text: "The customer's fitness goal is to build muscle ______.", answer: "strength", explanation: "He wants to focus on muscle strength." },
        { id: "l5q6", text: "The assigned personal trainer is named ______.", answer: "Jason", explanation: "Jason will conduct the induction session." },
        { id: "l5q7", text: "The membership will begin on the first of ______.", answer: "November", explanation: "He wants to start on November 1st." },
        { id: "l5q8", text: "The chosen branch is the ______ branch.", answer: "Riverside", explanation: "The Riverside branch is closest to his home." },
        { id: "l5q9", text: "The customer heard about the gym on ______.", answer: "Instagram", explanation: "He saw their advertisement on Instagram." },
        { id: "l5q10", text: "The membership card will be ready in ______ working days.", answer: ["3", "three"], explanation: "Cards are ready in three working days." },
      ],
    },
    // SECTION 2
    {
      id: "section-2",
      title: "Section 2: Historic Castle Tour Introduction",
      description: "Answer the questions below by typing no more than THREE words and/or a number.",
      transcript: "Good morning everyone and welcome to Ashborne Castle. My name is Peter, and I will be your guide throughout today's tour. Ashborne Castle was originally constructed in the year 1215 by King Edmund the Second as a defensive stronghold against invading forces from the north. The castle has four main towers, but the tallest and most impressive is the North Tower, which rises to a height of sixty-eight metres above ground level. During the Civil War period, the castle served as a military hospital for wounded soldiers and could accommodate up to three hundred patients at any one time. One of our most popular attractions is the medieval great hall, where royal banquets were held and where you can still see the original oak dining table dating back to the fifteenth century. For safety reasons, visitors are not permitted to climb the spiral staircase in the East Tower, as the stone steps are extremely worn and uneven. However, you can access the Grand Observatory on the top floor using the modern lift installed last year. The castle grounds include a beautiful rose garden with over two hundred different varieties of roses, which bloom most spectacularly during the month of June. If you get hungry, our tea room is located in the former guard house and serves traditional cream tea and homemade scones. The gift shop at the main exit offers unique souvenirs including replica swords and historical books. Please note that photography is permitted everywhere except in the royal portrait gallery, where flash can damage the ancient paintings. Finally, our evening ghost tours are available every Friday night at eight PM for those brave enough to explore the castle after dark.",
      questions: [
        { id: "l5q11", text: "The castle was constructed in the year ______.", answer: "1215", explanation: "Ashborne Castle was built in 1215." },
        { id: "l5q12", text: "The tallest tower is called the ______.", answer: ["North Tower", "North"], explanation: "The North Tower is the tallest at 68 metres." },
        { id: "l5q13", text: "During the Civil War, the castle served as a ______.", answer: ["military hospital", "hospital"], explanation: "It functioned as a military hospital." },
        { id: "l5q14", text: "The medieval oak dining table dates to the ______ century.", answer: "fifteenth", explanation: "The table is from the fifteenth century." },
        { id: "l5q15", text: "Visitors cannot climb the ______ in the East Tower.", answer: ["spiral staircase", "staircase"], explanation: "The spiral staircase is off-limits." },
        { id: "l5q16", text: "The rose garden has over ______ varieties of roses.", answer: ["200", "two hundred"], explanation: "There are over two hundred varieties." },
        { id: "l5q17", text: "The tea room is located in the former ______.", answer: ["guard house", "guardhouse"], explanation: "The tea room is in the guard house." },
        { id: "l5q18", text: "Photography is not allowed in the royal ______ gallery.", answer: "portrait", explanation: "Flash can damage the portraits." },
        { id: "l5q19", text: "Ghost tours take place every ______ night.", answer: "Friday", explanation: "Ghost tours run on Friday nights." },
        { id: "l5q20", text: "The ghost tour begins at ______ PM.", answer: ["8", "eight"], explanation: "Ghost tours start at 8 PM." },
      ],
    },
    // SECTION 3
    {
      id: "section-3",
      title: "Section 3: Psychology Dissertation Meeting",
      description: "Answer the questions below using no more than TWO words and/or a number.",
      transcript: "Hi Dr. Williams, thanks for meeting with us today to discuss our dissertation progress. Of course, so where are you with your research? Our topic is the impact of social media usage on teenage self-esteem. That is a highly relevant area. Which age group are you focusing on? We are concentrating on adolescents between thirteen and seventeen years old. And how are you recruiting participants? We have partnered with two local secondary schools to distribute our questionnaire. Smart approach. What is your target sample size? We are aiming for four hundred completed responses. What statistical software will you use for data analysis? We plan to use SPSS for all our statistical analysis. Have you obtained ethical approval yet? Yes, the university ethics committee approved our study last week. Which theoretical framework are you basing your research on? We are using the Social Comparison Theory as our main framework. What is your biggest methodological concern? Our main worry is response bias, especially from participants who want to appear more positive than they really feel. How will you address this? We will include anonymous response options and reverse-worded questions to detect inconsistencies. When is your final submission deadline? The complete dissertation must be submitted by the fifteenth of May. Perfect. And remember, the oral viva examination will be scheduled for early June.",
      questions: [
        { id: "l5q21", text: "The dissertation topic focuses on social media and teenage ______.", answer: "self-esteem", explanation: "The topic is self-esteem in teens." },
        { id: "l5q22", text: "The age group studied is between 13 and ______ years old.", answer: ["17", "seventeen"], explanation: "The age range is 13 to 17." },
        { id: "l5q23", text: "Participants are being recruited through local ______.", answer: ["secondary schools", "schools"], explanation: "They partner with secondary schools." },
        { id: "l5q24", text: "The target sample size is ______ responses.", answer: ["400", "four hundred"], explanation: "They aim for four hundred responses." },
        { id: "l5q25", text: "Data analysis will be done using ______.", answer: "SPSS", explanation: "SPSS is the chosen software." },
        { id: "l5q26", text: "The theoretical framework is called Social ______ Theory.", answer: "Comparison", explanation: "Social Comparison Theory is the framework." },
        { id: "l5q27", text: "The main methodological concern is response ______.", answer: "bias", explanation: "Response bias is the main concern." },
        { id: "l5q28", text: "They will use ______ response options to reduce bias.", answer: "anonymous", explanation: "Anonymous responses help minimize bias." },
        { id: "l5q29", text: "The dissertation deadline is the fifteenth of ______.", answer: "May", explanation: "Submission is due May 15th." },
        { id: "l5q30", text: "The oral viva examination is scheduled for early ______.", answer: "June", explanation: "The viva is in early June." },
      ],
    },
    // SECTION 4
    {
      id: "section-4",
      title: "Section 4: The History of Human Flight",
      description: "Answer the questions below by typing ONE word and/or a number.",
      transcript: "Welcome everyone to today's lecture on the fascinating history of human flight. The dream of flying has captivated humanity for thousands of years, dating back to ancient Greek mythology and the famous tale of Icarus. One of the earliest serious attempts to design a flying machine came from the Italian Renaissance polymath Leonardo da Vinci, who sketched detailed plans for a device called the ornithopter in the late fifteenth century. However, practical flight remained impossible until 1783, when the Montgolfier brothers successfully launched the first hot air balloon in France, carrying passengers to an altitude of over nine hundred metres. The era of powered flight truly began on December seventeenth, 1903, when the Wright brothers Orville and Wilbur achieved the first controlled, sustained flight of a heavier-than-air aircraft at Kitty Hawk, North Carolina. Their historic flight lasted just twelve seconds and covered a mere thirty-seven metres. During the First World War, aircraft rapidly evolved from fragile reconnaissance tools into deadly combat machines, and by 1927, Charles Lindbergh became the first person to complete a solo nonstop flight across the Atlantic Ocean. The jet age began in 1939 with the first successful flight of the German Heinkel aircraft, which was powered by a turbojet engine instead of a traditional propeller. Commercial aviation expanded dramatically after World War Two, and in 1969, the massive Boeing 747, known as the jumbo jet, revolutionized long-distance travel by making it affordable for ordinary passengers. The same year witnessed humanity's greatest flight achievement when the Apollo mission landed astronauts on the surface of the Moon. In 1976, the supersonic Concorde entered commercial service and could cross the Atlantic in under four hours, though it was eventually retired due to high operating costs. Today, over four billion passengers travel by air each year, demonstrating how aviation has transformed from an impossible dream into an essential part of modern global connectivity.",
      questions: [
        { id: "l5q31", text: "The ancient myth of flying features the character ______.", answer: "Icarus", explanation: "Icarus is the famous Greek myth figure." },
        { id: "l5q32", text: "Leonardo da Vinci designed a flying device called the ______.", answer: "ornithopter", explanation: "He sketched the ornithopter." },
        { id: "l5q33", text: "The first hot air balloon was launched in ______.", answer: "1783", explanation: "The Montgolfier brothers launched it in 1783." },
        { id: "l5q34", text: "The Wright brothers' first flight took place at ______ Hawk.", answer: "Kitty", explanation: "Kitty Hawk, North Carolina was the location." },
        { id: "l5q35", text: "The first Wright brothers' flight lasted ______ seconds.", answer: ["12", "twelve"], explanation: "The flight lasted twelve seconds." },
        { id: "l5q36", text: "Charles Lindbergh crossed the ______ Ocean in 1927.", answer: "Atlantic", explanation: "He crossed the Atlantic solo nonstop." },
        { id: "l5q37", text: "The jet age began with the German ______ aircraft.", answer: "Heinkel", explanation: "The Heinkel was the first jet." },
        { id: "l5q38", text: "The Boeing 747 is nicknamed the ______ jet.", answer: "jumbo", explanation: "The 747 is called the jumbo jet." },
        { id: "l5q39", text: "The supersonic Concorde entered service in ______.", answer: "1976", explanation: "Concorde started service in 1976." },
        { id: "l5q40", text: "Over four ______ passengers travel by air annually.", answer: "billion", explanation: "Four billion passengers fly each year." },
      ],
    },
  ],
};

export default listeningTest5;