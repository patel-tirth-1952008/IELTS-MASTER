// Complete full-length IELTS Academic Listening Practice Test 4
// 4 Sections · 40 Questions · Synced Text-To-Speech (TTS) Transcripts

const listeningTest4 = {
  id: "listening-test-4",
  type: "listening",
  title: "Academic Listening – Practice Test 4",
  description: "4 sections · 40 questions · 30 minutes. Dynamic Text-to-Speech audio reader with synced timer.",
  durationMin: 30,
  questions: 40,
  difficulty: "Medium",
  audioUrl: "dynamic-tts",
  sections: [
    // SECTION 1: Social Dialogue (Questions 1 - 10)
    {
      id: "section-1",
      title: "Section 1: Renting a Car Abroad",
      description: "Answer the questions below by typing no more than TWO words and/or a number.",
      transcript: "Good morning, EuroDrive Car Rentals, this is James speaking. How can I help you? Hello James, I am travelling to Spain next month and I would like to rent a car for a road trip along the coast. Fantastic, Spain is beautiful for a coastal drive. What type of vehicle are you looking for? I would prefer a compact SUV, something fuel-efficient but spacious enough for two suitcases. We have the Toyota RAV4 Hybrid available, which is very popular with tourists. How long do you need the vehicle? I will need it for ten days, from the fifth to the fifteenth of August. Ten days, noted. Where would you like to pick up the car? I will be flying into Barcelona Airport, so picking it up at the airport terminal would be most convenient. We have a desk right in Terminal 2 arrivals. Now, regarding insurance, we offer basic coverage and our premium full protection plan. I would like the full protection plan so I do not have to worry about any excess charges. The full protection plan adds twelve euros per day but eliminates all liability. Is there a mileage limit? With the full protection plan, you get unlimited mileage, so you can drive as far as you like. What is the fuel policy? We operate a full-to-full policy, meaning you collect the car with a full tank and must return it full. Can I add my wife as an additional driver? Yes, an additional driver can be added for a one-time fee of twenty-five euros. Does the car come with a GPS navigation system? All our vehicles include a built-in satellite navigation system at no extra charge. What time do I need to return the car on the final day? The return deadline is six PM on the fifteenth of August. And finally, how much is the security deposit? We require a refundable deposit of five hundred euros, which will be held on your credit card and released within seven days of return.",
      questions: [
        { id: "l4q1", text: "The customer wants to rent a compact ______.", answer: "SUV", explanation: "The customer requests a compact SUV." },
        { id: "l4q2", text: "The car will be rented for ______ days.", answer: ["10", "ten"], explanation: "The rental period is ten days." },
        { id: "l4q3", text: "The car will be picked up at Barcelona ______.", answer: "Airport", explanation: "Pickup is at Barcelona Airport." },
        { id: "l4q4", text: "The rental desk is in Terminal ______.", answer: ["2", "two"], explanation: "The desk is in Terminal 2 arrivals." },
        { id: "l4q5", text: "The customer chooses the ______ protection plan.", answer: "full", explanation: "The full protection plan is selected." },
        { id: "l4q6", text: "The rental includes ______ mileage.", answer: "unlimited", explanation: "Full protection includes unlimited mileage." },
        { id: "l4q7", text: "The fuel policy is ______.", answer: "full-to-full", explanation: "The policy is full-to-full." },
        { id: "l4q8", text: "Adding an extra driver costs ______ euros.", answer: ["25", "twenty-five"], explanation: "The additional driver fee is twenty-five euros." },
        { id: "l4q9", text: "The car must be returned by ______ PM.", answer: ["6", "six"], explanation: "The return deadline is six PM." },
        { id: "l4q10", text: "The security deposit is ______ euros.", answer: ["500", "five hundred"], explanation: "The deposit is five hundred euros." },
      ],
    },
    // SECTION 2: Monologue (Questions 11 - 20)
    {
      id: "section-2",
      title: "Section 2: Community Health Centre Tour",
      description: "Answer the questions below by typing no more than THREE words and/or a number.",
      transcript: "Welcome to the Maplewood Community Health Centre. I am the centre manager, Linda Okafor, and I will be giving you a quick tour of our facilities. The Maplewood Centre first opened its doors in 2005 and has since become the primary healthcare hub for over fifteen thousand local residents. Our reception desk opens at eight AM every weekday, and we recommend arriving at least fifteen minutes before your scheduled appointment. To book an appointment with a general practitioner, you can either call our main line, use the NHS app on your phone, or simply walk in and speak to our reception team. Our dental clinic is located on the first floor and offers both routine check-ups and emergency dental procedures for registered patients. The in-house pharmacy is conveniently situated right next to the main entrance on the ground floor, so you can collect any prescribed medications immediately after your consultation. We also offer a comprehensive mental health and counselling service on the second floor, staffed by licensed therapists who specialize in anxiety, depression, and stress management. In case of a medical emergency outside of our operating hours, please call the national emergency number triple zero or visit the nearest hospital accident and emergency department. Our car park is located on level B1 of the underground garage and offers two hours of free parking for all registered patients. Every Wednesday morning, we run a walk-in vaccination clinic from nine AM to noon, offering flu shots, travel vaccines, and childhood immunizations without the need for a prior appointment. Finally, annual membership to our wellness programme, which includes gym access, yoga classes, and nutritional counselling, is available for a monthly fee of just fifteen pounds.",
      questions: [
        { id: "l4q11", text: "The health centre first opened in ______.", answer: "2005", explanation: "The Maplewood Centre opened in 2005." },
        { id: "l4q12", text: "The reception desk opens at ______ AM.", answer: ["8", "eight"], explanation: "Reception opens at eight AM." },
        { id: "l4q13", text: "Appointments can be booked using the ______ on your phone.", answer: ["NHS app", "NHS"], explanation: "The NHS app can be used for booking." },
        { id: "l4q14", text: "The dental clinic is on the ______ floor.", answer: "first", explanation: "The dental clinic is on the first floor." },
        { id: "l4q15", text: "The pharmacy is on the ______ floor.", answer: "ground", explanation: "The pharmacy is on the ground floor." },
        { id: "l4q16", text: "Counselling services are on the ______ floor.", answer: "second", explanation: "Mental health services are on the second floor." },
        { id: "l4q17", text: "The emergency number to call is ______.", answer: ["triple zero", "000"], explanation: "The emergency number is triple zero." },
        { id: "l4q18", text: "The car park is on level ______.", answer: "B1", explanation: "Parking is on level B1." },
        { id: "l4q19", text: "The walk-in vaccination clinic runs every ______.", answer: "Wednesday", explanation: "Vaccination clinics are every Wednesday." },
        { id: "l4q20", text: "The wellness programme costs ______ pounds per month.", answer: ["15", "fifteen"], explanation: "The monthly fee is fifteen pounds." },
      ],
    },
    // SECTION 3: Academic Discussion (Questions 21 - 30)
    {
      id: "section-3",
      title: "Section 3: Renewable Energy Research",
      description: "Answer the questions below using no more than TWO words and/or a number.",
      transcript: "Alright team, let us review the progress on our renewable energy research paper. So, our primary focus is on offshore wind turbine efficiency in the North Sea, correct? That is right. We chose Denmark as our case study country because it generates over fifty percent of its electricity from wind power. What efficiency rates have you found in the latest data? The newest generation of turbines achieves an efficiency rate of approximately sixty-two percent, which is a significant improvement over the forty-five percent we saw a decade ago. What is the main obstacle to wider adoption? The biggest challenge is energy storage. Wind is intermittent, so we need reliable battery systems to store surplus energy for calm days. What storage solution are we recommending? Our analysis shows that lithium-ion battery farms combined with green hydrogen production offer the most scalable long-term solution. Has the Danish government introduced any new policies to support this? Yes, last year they passed the Green Energy Acceleration Act, which provides tax incentives for companies investing in offshore wind infrastructure. How does the cost compare to fossil fuels? According to our calculations, offshore wind is now approximately thirty percent cheaper than coal-generated electricity over a twenty-year lifecycle. What stage is our prototype model at? We have completed the computer simulation phase and are now moving into physical scale model testing in the university's wind tunnel. Which journal are we targeting for publication? Professor Hansen recommends submitting to the International Journal of Sustainable Energy. And where will we present our preliminary findings? We have been accepted to present at the European Clean Energy Conference in Copenhagen next April.",
      questions: [
        { id: "l4q21", text: "The research focuses on offshore ______ turbine efficiency.", answer: "wind", explanation: "The project studies offshore wind turbines." },
        { id: "l4q22", text: "The case study country is ______.", answer: "Denmark", explanation: "Denmark is the chosen case study." },
        { id: "l4q23", text: "The newest turbines achieve an efficiency of ______ percent.", answer: ["62", "sixty-two"], explanation: "Efficiency is approximately sixty-two percent." },
        { id: "l4q24", text: "The biggest challenge to wider adoption is energy ______.", answer: "storage", explanation: "Energy storage is the main obstacle." },
        { id: "l4q25", text: "Green ______ production is recommended as a storage solution.", answer: "hydrogen", explanation: "Green hydrogen is the recommended solution." },
        { id: "l4q26", text: "The government provides ______ for clean energy investments.", answer: ["tax incentives", "incentives"], explanation: "Tax incentives are provided under the new act." },
        { id: "l4q27", text: "Offshore wind is ______ percent cheaper than coal.", answer: ["30", "thirty"], explanation: "Wind is thirty percent cheaper than coal." },
        { id: "l4q28", text: "The team has completed the computer ______ phase.", answer: "simulation", explanation: "The simulation phase is complete." },
        { id: "l4q29", text: "The paper will be submitted to the International Journal of ______ Energy.", answer: "Sustainable", explanation: "The target is the Journal of Sustainable Energy." },
        { id: "l4q30", text: "The conference will be held in ______.", answer: "Copenhagen", explanation: "The conference is in Copenhagen." },
      ],
    },
    // SECTION 4: Academic Lecture (Questions 31 - 40)
    {
      id: "section-4",
      title: "Section 4: The History of Vaccination",
      description: "Answer the questions below by typing ONE word and/or a number.",
      transcript: "Today we will trace the remarkable history of vaccination from its humble origins to its role as one of the greatest achievements in modern medicine. The concept of vaccination began with the devastating disease smallpox, which killed an estimated three hundred million people during the twentieth century alone. In 1796, an English physician named Edward Jenner made a groundbreaking discovery. He observed that milkmaids who had contracted a mild disease called cowpox seemed to be immune to the far deadlier smallpox. Jenner tested his theory by inoculating a young boy named James Phipps with material from a cowpox blister, and when the boy was later exposed to smallpox, he showed no symptoms of the disease. The word vaccine itself comes from the Latin word vacca, meaning cow, in honour of Jenner's use of cowpox. It took nearly two more centuries of global effort before the World Health Organization officially declared smallpox eradicated in 1980, making it the first and only human disease to be completely eliminated through vaccination. The WHO itself was founded in 1948 and has since coordinated vaccination campaigns across every continent. One of the greatest logistical challenges in global vaccination is maintaining the cold chain, which requires vaccines to be stored and transported at temperatures between two and eight degrees Celsius to remain effective. In recent decades, a revolutionary technique called mRNA technology has transformed vaccine development, enabling scientists to create effective vaccines in a matter of months rather than years, as demonstrated during the 2020 coronavirus pandemic. Despite these advances, the WHO estimates that approximately twenty percent of children worldwide still lack access to basic routine vaccinations, leaving them vulnerable to preventable diseases such as measles, polio, and diphtheria.",
      questions: [
        { id: "l4q31", text: "The first vaccine was developed to combat ______.", answer: "smallpox", explanation: "Smallpox was the target of the first vaccine." },
        { id: "l4q32", text: "The first vaccine was created by Edward ______.", answer: "Jenner", explanation: "Edward Jenner created the first vaccine." },
        { id: "l4q33", text: "Jenner conducted his first experiment in ______.", answer: "1796", explanation: "The experiment took place in 1796." },
        { id: "l4q34", text: "Jenner used material from a ______ blister.", answer: "cowpox", explanation: "Material from a cowpox blister was used." },
        { id: "l4q35", text: "The word vaccine comes from the Latin word for ______.", answer: "cow", explanation: "Vacca means cow in Latin." },
        { id: "l4q36", text: "Smallpox was officially declared eradicated in ______.", answer: "1980", explanation: "The WHO declared eradication in 1980." },
        { id: "l4q37", text: "The World Health Organization was founded in ______.", answer: "1948", explanation: "The WHO was founded in 1948." },
        { id: "l4q38", text: "Vaccines must be stored between ______ and eight degrees Celsius.", answer: ["2", "two"], explanation: "The cold chain requires two to eight degrees." },
        { id: "l4q39", text: "A revolutionary new vaccine technique uses ______ technology.", answer: "mRNA", explanation: "mRNA technology transformed vaccine development." },
        { id: "l4q40", text: "Approximately ______ percent of children lack basic vaccinations.", answer: ["20", "twenty"], explanation: "Twenty percent of children lack access." },
      ],
    },
  ],
};

export default listeningTest4;