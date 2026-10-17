export default {
  id: "mock-4-reading",
  title: "Mock Test 4 - Reading (Academic Passages)",
  type: "reading",
  difficulty: "academic",
  durationMin: 60,
  questions: 40,
  passages: [
    {
      id: "m4-r-p1",
      title: "The Great Barrier Reef and Climate Change",
      text: "The Great Barrier Reef, stretching over 2,300 kilometers along Australia's northeastern coast, is the world's largest coral reef system and home to approximately 1,500 fish species. However, rising ocean temperatures caused by climate change have triggered devastating mass coral bleaching events in 2016, 2017, 2020, and 2022.\n\nCoral bleaching occurs when thermally stressed corals expel symbiotic algae called zooxanthellae, which provide them with both color and nutrition. Without these algae, corals can starve within weeks. Scientists estimate that approximately 50 percent of the reef's shallow-water corals have been lost since 1995. Conservation efforts include coral breeding programs and the development of heat-resistant coral varieties through assisted evolution.",
      questions: [
        { id: "q1", kind: "tfng", text: "The Great Barrier Reef is the world's largest coral reef system.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Stated explicitly." },
        { id: "q2", kind: "tfng", text: "The reef extends 1,500 kilometers along the coast.", answer: "False", options: ["True", "False", "Not Given"], explanation: "It stretches 2,300 km." },
        { id: "q3", kind: "tfng", text: "Tourism revenue has declined due to bleaching events.", answer: "Not Given", options: ["True", "False", "Not Given"], explanation: "Tourism revenue not mentioned." },
        { id: "q4", kind: "gap", text: "Corals expel symbiotic algae called ____", answer: "zooxanthellae", explanation: "zooxanthellae" },
        { id: "q5", kind: "gap", text: "The reef is home to approximately ____ fish species.", answer: "1500", explanation: "1,500 species" },
        { id: "q6", kind: "tfng", text: "Mass bleaching events occurred in 2018 and 2019.", answer: "False", options: ["True", "False", "Not Given"], explanation: "Occurred in 2016, 2017, 2020, 2022." },
        { id: "q7", kind: "mcq", text: "What provides corals with color and nutrition?", options: ["Plankton", "Zooxanthellae algae", "Sea sponges", "Mineral deposits"], answer: "Zooxanthellae algae" },
        { id: "q8", kind: "gap", text: "Scientists develop heat-resistant coral varieties through assisted ____", answer: "evolution", explanation: "assisted evolution" },
        { id: "q9", kind: "tfng", text: "About 50 percent of shallow-water corals have been lost since 1995.", answer: "True", options: ["True", "False", "Not Given"], explanation: "Stated explicitly." },
        { id: "q10", kind: "gap", text: "The reef stretches over ____ kilometers.", answer: "2300", explanation: "2,300 km" },
        { id: "q11", kind: "tfng", text: "Bleached corals can survive indefinitely without algae.", answer: "False", options: ["True", "False", "Not Given"], explanation: "Can starve within weeks." },
        { id: "q12", kind: "gap", text: "Conservation includes coral ____ programs.", answer: "breeding", explanation: "coral breeding" },
        { id: "q13", kind: "mcq", text: "What causes coral bleaching?", options: ["Pollution only", "Overfishing", "Thermal stress", "Boat traffic"], answer: "Thermal stress" }
      ]
    },
    {
      id: "m4-r-p2",
      title: "The Evolution of Written Communication",
      text: "Written communication has undergone remarkable transformations throughout human history, from cuneiform tablets to digital messages. The earliest writing systems emerged independently in Mesopotamia around 3200 BCE, with Egyptian hieroglyphics following shortly after. These complex pictographic systems required years of specialized training, making literacy an elite skill reserved for scribes and priests.\n\nThe invention of the alphabet by Phoenician traders around 1050 BCE democratized writing by reducing symbols to approximately 22 characters representing sounds rather than concepts. The printing press, developed by Johannes Gutenberg in 1440, further revolutionized communication by enabling mass production of texts. Today, digital technology produces more written content daily than existed in all previous centuries combined.",
      questions: [
        { id: "q14", kind: "tfng", text: "The earliest writing systems emerged around 3200 BCE in Mesopotamia.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q15", kind: "tfng", text: "Egyptian hieroglyphics preceded Mesopotamian writing.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q16", kind: "gap", text: "The alphabet was invented by ____ traders.", answer: "Phoenician" },
        { id: "q17", kind: "gap", text: "The Phoenician alphabet had approximately ____ characters.", answer: "22" },
        { id: "q18", kind: "tfng", text: "Early writing was an elite skill.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q19", kind: "mcq", text: "Who developed the printing press in 1440?", options: ["Isaac Newton", "Johannes Gutenberg", "Leonardo da Vinci", "William Caxton"], answer: "Johannes Gutenberg" },
        { id: "q20", kind: "gap", text: "The printing press enabled mass production of ____", answer: "texts" },
        { id: "q21", kind: "tfng", text: "Pictographic systems required years of specialized training.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q22", kind: "mcq", text: "What represented a key innovation of the Phoenician alphabet?", options: ["Pictures of objects", "Sounds rather than concepts", "Royal symbols", "Mathematical equations"], answer: "Sounds rather than concepts" },
        { id: "q23", kind: "gap", text: "The alphabet appeared around ____ BCE.", answer: "1050" },
        { id: "q24", kind: "tfng", text: "Modern digital content exceeds the quality of ancient writings.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q25", kind: "gap", text: "Early literacy was reserved for scribes and ____", answer: "priests" },
        { id: "q26", kind: "mcq", text: "What is one key consequence of digital technology?", options: ["Less written content", "More daily written content than all previous centuries", "End of literacy", "Decline of language variety"], answer: "More daily written content than all previous centuries" }
      ]
    },
    {
      id: "m4-r-p3",
      title: "Renewable Energy Transition in Developing Nations",
      text: "Developing nations face a unique opportunity in the global energy transition, able to leapfrog fossil fuel infrastructure and adopt renewable technologies directly. Solar photovoltaic systems have proven particularly suitable, with installation costs decreasing by 85 percent over the past decade. Countries like Kenya have implemented successful rural electrification programs using solar microgrids, bringing electricity to previously unconnected communities.\n\nHowever, challenges remain substantial. Financing mechanisms, grid infrastructure, and technical expertise often lag behind technological availability. International climate finance commitments, including the pledged $100 billion annual fund from developed nations, have fallen short of promises. Despite these obstacles, developing nations installed 68 gigawatts of renewable capacity in 2023, representing significant progress toward sustainable development goals.",
      questions: [
        { id: "q27", kind: "tfng", text: "Developing nations can leapfrog fossil fuel infrastructure.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q28", kind: "gap", text: "Solar installation costs decreased by ____ percent in a decade.", answer: "85" },
        { id: "q29", kind: "mcq", text: "What type of system has Kenya implemented successfully?", options: ["Nuclear plants", "Solar microgrids", "Wind farms", "Hydroelectric dams"], answer: "Solar microgrids" },
        { id: "q30", kind: "gap", text: "The pledged climate finance fund was $____ billion annually.", answer: "100" },
        { id: "q31", kind: "tfng", text: "International climate finance has met all promises.", answer: "False", options: ["True", "False", "Not Given"] },
        { id: "q32", kind: "gap", text: "Developing nations installed ____ gigawatts of renewable capacity in 2023.", answer: "68" },
        { id: "q33", kind: "tfng", text: "Rural electrification programs have helped unconnected communities.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q34", kind: "mcq", text: "Which technology has proven particularly suitable for developing nations?", options: ["Nuclear fusion", "Solar photovoltaic systems", "Tidal power", "Geothermal plants"], answer: "Solar photovoltaic systems" },
        { id: "q35", kind: "gap", text: "Technical ____ often lags behind technological availability.", answer: "expertise" },
        { id: "q36", kind: "tfng", text: "Nuclear power is the primary renewable source in developing nations.", answer: "Not Given", options: ["True", "False", "Not Given"] },
        { id: "q37", kind: "gap", text: "Challenges include financing, grid infrastructure, and technical ____", answer: "expertise" },
        { id: "q38", kind: "mcq", text: "What goal is renewable adoption contributing toward?", options: ["Military expansion", "Sustainable development goals", "Space exploration", "Tourism growth"], answer: "Sustainable development goals" },
        { id: "q39", kind: "tfng", text: "Kenya has successfully brought electricity to rural communities.", answer: "True", options: ["True", "False", "Not Given"] },
        { id: "q40", kind: "gap", text: "Solar ____ systems have become more affordable.", answer: "photovoltaic" }
      ]
    }
  ]
};