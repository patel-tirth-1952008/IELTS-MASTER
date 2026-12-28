// Complete full-length IELTS Academic Listening Practice Test 3
// 4 Sections · 40 Questions · Synced Text-To-Speech (TTS) Transcripts

const listeningTest3 = {
  id: "listening-test-3",
  type: "listening",
  title: "Academic Listening – Practice Test 3",
  description: "4 sections · 40 questions · 30 minutes. Dynamic Text-to-Speech audio reader with synced timer.",
  durationMin: 30,
  questions: 40,
  difficulty: "Medium",
  audioUrl: "dynamic-tts",
  sections: [
    // SECTION 1: Social Dialogue (Questions 1 - 10)
    {
      id: "section-1",
      title: "Section 1: Enrolling in a Cooking Course",
      description: "Answer the questions below by typing no more than TWO words and/or a number.",
      transcript: "Hello, welcome to the Savour Academy of Culinary Arts. How can I help you today? Hi there, I am interested in enrolling in one of your cooking courses. I saw your advertisement online. Of course, I would love to help. Which course caught your eye? I am looking at the Mediterranean Cuisine Masterclass. Excellent choice, that is one of our most popular programmes. When does the next intake start? The next session begins on the third of September and runs for eight consecutive weeks. Eight weeks, that sounds manageable. What skill level is it aimed at? The masterclass is designed for intermediate cooks, so you should already be comfortable with basic knife skills and sauce preparation. That is fine, I have been cooking at home for about three years. How much is the course fee? The total fee is six hundred and seventy-five pounds, which includes all ingredients, a recipe booklet, and a professional apron. Does that mean I do not need to bring any ingredients myself? Correct, all fresh ingredients are sourced and prepared by our kitchen team before each class. How many students are in each class? We keep our classes small, with a maximum of twelve students per session to ensure personal attention from the chef. That is great. Will I receive any kind of certificate upon completion? Yes, you will receive a certified diploma from the Savour Academy recognized by the National Culinary Association. One last thing, I have a severe nut allergy. Is that something you can accommodate? Absolutely. Just fill out our dietary requirements form during registration, and our head chef will prepare nut-free alternatives for every dish.",
      questions: [
        { id: "l3q1", text: "The student wants to enroll in the ______ Cuisine Masterclass.", answer: "Mediterranean", explanation: "The student selects the Mediterranean Cuisine Masterclass." },
        { id: "l3q2", text: "The next session begins in the month of ______.", answer: "September", explanation: "The course starts on the third of September." },
        { id: "l3q3", text: "The course runs for ______ consecutive weeks.", answer: ["8", "eight"], explanation: "The course duration is eight weeks." },
        { id: "l3q4", text: "The masterclass is designed for ______ cooks.", answer: "intermediate", explanation: "The course targets intermediate-level cooks." },
        { id: "l3q5", text: "The total course fee is £______.", answer: "675", explanation: "The fee is six hundred and seventy-five pounds." },
        { id: "l3q6", text: "Students do not need to bring their own ______.", answer: "ingredients", explanation: "All ingredients are provided by the kitchen team." },
        { id: "l3q7", text: "Each class has a maximum of ______ students.", answer: ["12", "twelve"], explanation: "Classes are limited to twelve students." },
        { id: "l3q8", text: "Graduates receive a certified ______ from the academy.", answer: "diploma", explanation: "Students receive a certified diploma upon completion." },
        { id: "l3q9", text: "The certificate is recognized by the National ______.", answer: ["Culinary Association", "Culinary"], explanation: "The National Culinary Association recognizes the diploma." },
        { id: "l3q10", text: "The student has a severe ______ allergy.", answer: "nut", explanation: "The student mentions a severe nut allergy." },
      ],
    },
    // SECTION 2: Monologue (Questions 11 - 20)
    {
      id: "section-2",
      title: "Section 2: City Museum Audio Tour Guide",
      description: "Answer the questions below by typing no more than THREE words and/or a number.",
      transcript: "Welcome to the Thornton Metropolitan Museum of Art and History. I am your audio guide narrator, and I will be walking you through our most important exhibits today. The Thornton Museum was founded in 1887 by the industrialist Sir Edward Thornton, who donated his entire private art collection to the city. Our most famous exhibit is the Golden Falcon Statue, a three-thousand-year-old Egyptian artefact displayed in the main atrium on the ground floor. Audio guides like this one are available in twelve languages and can be rented at the front desk for a small fee of three pounds per device. Please note that flash photography is strictly prohibited inside all gallery rooms to protect the delicate pigments in our paintings, but non-flash photography is permitted in the sculpture garden. If you need a break, our rooftop café called The Canvas offers panoramic views of the city skyline and serves freshly brewed coffee and light meals until four PM. The gift shop is located on the lower ground floor and stocks a wide range of exhibition catalogues, prints, and handcrafted jewellery. Annual membership costs just forty pounds and gives you unlimited free entry plus a ten percent discount in the gift shop and café. The entire museum is wheelchair accessible, with lifts available on every floor and complimentary wheelchairs available at the entrance. Finally, please be aware that the museum is closed every Tuesday for maintenance and conservation work, so plan your visits accordingly.",
      questions: [
        { id: "l3q11", text: "The museum was founded in the year ______.", answer: "1887", explanation: "The museum was founded in 1887." },
        { id: "l3q12", text: "The museum was founded by Sir Edward ______.", answer: "Thornton", explanation: "Sir Edward Thornton founded the museum." },
        { id: "l3q13", text: "The most famous exhibit is the Golden ______ Statue.", answer: "Falcon", explanation: "The Golden Falcon Statue is the most famous exhibit." },
        { id: "l3q14", text: "Audio guides can be rented for ______ pounds.", answer: ["3", "three"], explanation: "Audio guides cost three pounds." },
        { id: "l3q15", text: "______ photography is strictly prohibited inside galleries.", answer: "Flash", explanation: "Flash photography is banned to protect paintings." },
        { id: "l3q16", text: "The rooftop café is called ______.", answer: ["The Canvas", "Canvas"], explanation: "The café is named The Canvas." },
        { id: "l3q17", text: "The gift shop is on the ______ floor.", answer: ["lower ground", "lower"], explanation: "The gift shop is on the lower ground floor." },
        { id: "l3q18", text: "Annual membership costs ______ pounds.", answer: ["40", "forty"], explanation: "Membership costs forty pounds per year." },
        { id: "l3q19", text: "______ wheelchairs are available at the entrance.", answer: "Complimentary", explanation: "Complimentary wheelchairs are provided at the entrance." },
        { id: "l3q20", text: "The museum is closed every ______.", answer: "Tuesday", explanation: "The museum closes every Tuesday for maintenance." },
      ],
    },
    // SECTION 3: Academic Discussion (Questions 21 - 30)
    {
      id: "section-3",
      title: "Section 3: Marine Biology Field Study",
      description: "Answer the questions below using no more than TWO words and/or a number.",
      transcript: "So, have you all read the field study guidelines from Dr. Patel? Yes, we are going to be conducting our marine biology survey at Coral Bay in Queensland, Australia. I am so excited. I have never done fieldwork in a tropical reef before. What species are we focusing on? Dr. Patel wants us to monitor the population density of clownfish and their symbiotic relationship with sea anemones. That is a classic marine ecology topic. What equipment will we need? We will need waterproof transect tapes, underwater slates for recording observations, and GoPro cameras for video documentation. What about diving depth? Most of our survey sites are between five and twelve metres deep, so an advanced open water certification is required. How will we collect the actual data? We will use the point-intercept method along fifty-metre transect lines and record species counts every two metres. That sounds systematic. What tool are we using to log the data digitally? Dr. Patel has set up a shared database on the Reef Life Survey platform, so we can upload our findings in real time using tablets on the boat. Are there any weather concerns we should know about? The fieldwork is scheduled for November, which is the start of cyclone season, so we need to have flexible backup dates. How many people are on our research team? There will be six of us in total, including Dr. Patel and his teaching assistant. Which journal is Dr. Patel hoping to publish our findings in? He is targeting the Journal of Marine Ecology and Conservation. And who is funding this entire expedition? The Australian Marine Research Council has provided a grant of thirty-five thousand dollars to cover all travel and equipment costs.",
      questions: [
        { id: "l3q21", text: "The field study will take place in ______, Australia.", answer: ["Queensland", "Coral Bay"], explanation: "The survey location is Coral Bay, Queensland." },
        { id: "l3q22", text: "The team will monitor the population of ______.", answer: "clownfish", explanation: "The focus species is clownfish." },
        { id: "l3q23", text: "Video documentation will be done using ______ cameras.", answer: "GoPro", explanation: "GoPro cameras will be used for video." },
        { id: "l3q24", text: "The deepest survey sites are ______ metres.", answer: ["12", "twelve"], explanation: "Survey sites reach twelve metres deep." },
        { id: "l3q25", text: "Data will be collected using the ______ method.", answer: "point-intercept", explanation: "The point-intercept method will be used." },
        { id: "l3q26", text: "Digital data will be uploaded to the ______ platform.", answer: ["Reef Life Survey", "Reef Life"], explanation: "Data goes to the Reef Life Survey platform." },
        { id: "l3q27", text: "November marks the start of ______ season.", answer: "cyclone", explanation: "November is the start of cyclone season." },
        { id: "l3q28", text: "The research team consists of ______ people.", answer: ["6", "six"], explanation: "There are six team members in total." },
        { id: "l3q29", text: "Findings will be submitted to the Journal of Marine ______ and Conservation.", answer: "Ecology", explanation: "The target journal is Marine Ecology and Conservation." },
        { id: "l3q30", text: "The research grant is worth ______ thousand dollars.", answer: ["35", "thirty-five"], explanation: "The grant is thirty-five thousand dollars." },
      ],
    },
    // SECTION 4: Academic Lecture (Questions 31 - 40)
    {
      id: "section-4",
      title: "Section 4: The Science of Sleep and Dreams",
      description: "Answer the questions below by typing ONE word and/or a number.",
      transcript: "Good morning, everyone. Today we will be examining the neuroscience of sleep and the phenomenon of dreaming. Sleep is not a single uniform state but rather a cycle composed of four distinct stages that repeat approximately every ninety minutes throughout the night. The first three stages are classified as non-REM sleep, progressing from light drowsiness to deep restorative sleep. The fourth stage is known as REM sleep, which stands for Rapid Eye Movement, and it is during this phase that the most vivid and memorable dreams occur. During deep non-REM sleep, the brain releases a crucial substance called growth hormone, which promotes tissue repair and immune system strengthening. The average adult requires between seven and nine hours of sleep per night, yet studies show that nearly one third of the global population regularly sleeps fewer than six hours. The most influential early theory of dream interpretation was proposed by Sigmund Freud in his 1900 book, The Interpretation of Dreams, in which he argued that dreams represent unconscious desires and repressed emotions. Modern neuroscience has identified that the prefrontal cortex, the brain region responsible for logical reasoning, becomes significantly less active during REM sleep, which explains why dreams often feel bizarre and illogical. One of the most common sleep disorders is insomnia, which affects approximately ten percent of adults chronically and is characterized by persistent difficulty falling or staying asleep. The most effective non-pharmacological treatment for insomnia is cognitive behavioural therapy, or CBT, which helps patients restructure negative thought patterns associated with sleep. Our circadian rhythm, the biological clock that governs sleep-wake cycles, is primarily influenced by exposure to natural sunlight, which is why shift workers and frequent travellers often experience severe sleep disruption. Finally, research from NASA has shown that a strategic nap lasting exactly twenty-six minutes can improve alertness by fifty-four percent and cognitive performance by thirty-four percent, making short naps a powerful tool for maintaining productivity.",
      questions: [
        { id: "l3q31", text: "The sleep cycle consists of ______ distinct stages.", answer: ["4", "four"], explanation: "Sleep has four distinct stages." },
        { id: "l3q32", text: "REM stands for Rapid Eye ______.", answer: "Movement", explanation: "REM means Rapid Eye Movement." },
        { id: "l3q33", text: "During deep sleep the brain releases ______ hormone.", answer: "growth", explanation: "Growth hormone is released during deep non-REM sleep." },
        { id: "l3q34", text: "Adults need between ______ and nine hours of sleep.", answer: ["7", "seven"], explanation: "The recommended range is seven to nine hours." },
        { id: "l3q35", text: "The most influential early dream theory was proposed by ______.", answer: "Freud", explanation: "Sigmund Freud proposed the theory in 1900." },
        { id: "l3q36", text: "The ______ becomes less active during REM sleep.", answer: ["prefrontal cortex", "cortex"], explanation: "The prefrontal cortex is less active during REM." },
        { id: "l3q37", text: "The most common sleep disorder is ______.", answer: "insomnia", explanation: "Insomnia is the most common sleep disorder." },
        { id: "l3q38", text: "The most effective treatment for insomnia is ______ therapy.", answer: ["cognitive behavioural", "CBT"], explanation: "Cognitive behavioural therapy is the top treatment." },
        { id: "l3q39", text: "The circadian rhythm is primarily influenced by natural ______.", answer: "sunlight", explanation: "Sunlight is the main circadian rhythm influencer." },
        { id: "l3q40", text: "NASA found that a ______-minute nap improves alertness.", answer: ["26", "twenty-six"], explanation: "A twenty-six-minute nap boosts alertness significantly." },
      ],
    },
  ],
};

export default listeningTest3;