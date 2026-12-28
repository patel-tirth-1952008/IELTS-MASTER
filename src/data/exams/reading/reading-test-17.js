const readingTest17 = {
  id: "reading-test-17",
  type: "reading",
  title: "Academic Reading – Practice Test 17",
  description: "3 passages · 40 questions · 60 minutes. Full-length IELTS Academic Reading simulation.",
  durationMin: 60,
  questions: 40,
  difficulty: "Medium",
  passages: [
    {
      id: "passage-1",
      title: "Passage 1: The Science and History of Silk",
      content: `Paragraph A
Silk cultivation, known scientifically as sericulture, possesses an origin story deeply intertwined with ancient Chinese heritage. According to legendary tradition, Empress Leizu (wife of the Yellow Emperor) discovered silk around 2700 BCE when a silkworm cocoon fell from a mulberry tree into her hot tea cup. The heat unravelled the delicate protein filament, revealing a soft, resilient fiber of extraordinary strength and luster. For millennia, the Chinese imperial court jealously guarded the secret of sericulture, enforcing capital punishment for anyone caught smuggling silkworms out of the realm.

Paragraph B
The source of luxury silk is the larva of the domestic silk moth, Bombyx mori. The life cycle begins when female moths lay hundreds of eggs, which hatch into voracious caterpillars. These larvae feed exclusively on the fresh leaves of the white mulberry tree (Morus alba). Over approximately 35 days, the silkworm quadruples in size and sheds its skin four times. Upon reaching maturity, the caterpillar spins a protective cocoon around itself by secreting a double strand of liquid protein composed of fibroin, bound together by a sticky gum known as sericin.

Paragraph C
Processing raw silk requires precision temperature control. The cocoons are harvested before the adult moth emerges, as the emerging moth would secrete enzymes that dissolve the continuous thread. To preserve thread continuity, cocoons are exposed to heat or steam, which eliminates the pupa inside. The cocoons are then submerged in hot water basins to soften the sericin gum. Skilled workers locate the end of the microscopic filaments and reel 4 to 8 strands together into a unified yarn suitable for weaving.

Paragraph D
The Silk Road facilitated unprecedented transcontinental commerce. Silk functioned not merely as a luxury textile for elites, but as a standardized imperial currency across Central Asia. Roman patricians squandered vast sums of gold on imported Chinese silks, leading Roman historian Pliny the Elder to bemoan the economic drain on the empire's treasury. Eventually, around 550 CE, Byzantine Emperor Justinian dispatched monks who successfully smuggled silkworm eggs out of China hidden inside hollow bamboo walking sticks, breaking the Chinese monopoly.`,
      questions: [
        { id: "r17q1", type: "truefalse", text: "Legend holds that Empress Leizu discovered silk when a cocoon dropped into hot tea.", answer: "TRUE", explanation: "Paragraph A confirms this legend." },
        { id: "r17q2", type: "truefalse", text: "Ancient Chinese laws imposed minor fines for smuggling silkworms.", answer: "FALSE", explanation: "Paragraph A states the punishment was capital punishment (death)." },
        { id: "r17q3", type: "truefalse", text: "Bombyx mori caterpillars can survive on maple leaves during drought periods.", answer: "FALSE", explanation: "Paragraph B states larvae feed exclusively on white mulberry leaves." },
        { id: "r17q4", type: "truefalse", text: "Sericin is the sticky gum that binds fibroin protein filaments together.", answer: "TRUE", explanation: "Paragraph B describes sericin as a sticky gum binding fibroin." },
        { id: "r17q5", type: "truefalse", text: "Moths are allowed to break through cocoons before processing in commercial silk harvesting.", answer: "FALSE", explanation: "Paragraph C states cocoons are harvested before the moth emerges." },
        { id: "r17q6", type: "mcq", text: "Which paragraph outlines the biological life cycle of the silkworm?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph B", explanation: "Paragraph B details caterpillar growth and cocoon spinning." },
        { id: "r17q7", type: "mcq", text: "Which paragraph describes the industrial extraction and reeling process?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph C", explanation: "Paragraph C explains heating, softening sericin, and reeling filaments." },
        { id: "r17q8", type: "mcq", text: "Which paragraph details the global trade impact and loss of the Chinese monopoly?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph D", explanation: "Paragraph D describes the Silk Road and Byzantine smuggling." },
        { id: "r17q9", type: "mcq", text: "Which paragraph accounts for the ancient origin legend and imperial protection?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph A", explanation: "Paragraph A presents Empress Leizu's legend and secrecy laws." },
        { id: "r17q10", type: "shortanswer", text: "How many times does a silkworm caterpillar shed its skin during growth?", answer: ["4", "four"], explanation: "Paragraph B states larvae shed skin four times." },
        { id: "r17q11", type: "shortanswer", text: "What enzyme-secreting stage inside the cocoon is eliminated by heat?", answer: "pupa", explanation: "Paragraph C notes heat eliminates the pupa inside." },
        { id: "r17q12", type: "shortanswer", text: "How many continuous strands are typically reeled together into a single yarn?", answer: ["4 to 8", "4-8"], explanation: "Paragraph C states workers reel 4 to 8 strands together." },
        { id: "r17q13", type: "shortanswer", text: "What hollow material was used by Byzantine monks to secret silkworm eggs out of China?", answer: "bamboo", explanation: "Paragraph D specifies hollow bamboo walking sticks." }
      ]
    },
    {
      id: "passage-2",
      title: "Passage 2: Deep-Sea Ecosystems & Vents",
      content: `Paragraph A
Until the late 1970s, marine biologists assumed deep-sea abyssal zones were biological deserts devoid of dense macrofauna due to total sunlight absence and crushing hydrostatic pressure. This scientific dogma was shattered in 1977 during an expedition by the submersible Alvin along the Galapagos Rift. Oceanographers discovered hydrothermal vents – geothermal fissures emitting superheated, mineral-rich fluids – surrounded by thriving biological communities of giant tube worms, blind crabs, and dense mussel beds.

Paragraph B
Unlike terrestrial and shallow ocean ecosystems reliant on solar radiation and photosynthesis, hydrothermal vent communities thrive via chemosynthesis. The foundational primary producers are chemolithoautotrophic bacteria that utilize chemical energy stored in hydrogen sulfide (H₂S) emitted from vents. These bacteria convert inorganic carbon dioxide into organic carbohydrates without daylight.

Paragraph C
A prime exemplar of biological symbiosis is the giant tube worm (Riftia pachyptila). Growing up to two meters in length, these organisms lack a mouth, gut, or digestive system entirely. Instead, they harbor billions of chemosynthetic bacteria in a specialized tissue called the trophosome. The tube worm's vibrant red plume absorbs dissolved oxygen, carbon dioxide, and hydrogen sulfide from vent effluents and transports them via unique hemoglobin molecules to the bacteria, which in turn nourish the host worm.

Paragraph D
Hydrothermal vent ecosystems are extremely dynamic and hazardous environments. Vent chimneys, known as black smokers, erupt fluids exceeding 400°C laden with copper and iron sulfides. When superheated fluid contacts freezing 2°C seawater, minerals precipitate instantly, building tall sulfide structures. Vent organisms must adapt to rapid thermal shifts and toxic heavy metal concentrations. Studies of vent extremophiles offer crucial insights into early life conditions on Earth and potential extraterrestrial life on icy moons like Europa and Enceladus.`,
      questions: [
        { id: "r17q14", type: "mcq", text: "Prior to 1977, marine scientists believed abyssal ocean floors were:", options: ["Full of giant squids and coral reefs", "Largely devoid of dense complex animal life", "Highly energetic volcanic zones with vegetation", "Warm shallow bodies of liquid methane"], answer: "Largely devoid of dense complex animal life", explanation: "Paragraph A states oceanographers assumed deep abyssal zones were biological deserts." },
        { id: "r17q15", type: "mcq", text: "What primary energy source fuels hydrothermal vent ecosystems?", options: ["Direct sunlight penetrating abyssal waters", "Chemical energy from hydrogen sulfide via chemosynthesis", "Thermal heat radiation absorbed by chlorophyll", "Decay of organic surface leaves"], answer: "Chemical energy from hydrogen sulfide via chemosynthesis", explanation: "Paragraph B explains vent food webs depend on chemosynthetic bacteria." },
        { id: "r17q16", type: "mcq", text: "How does the giant tube worm obtain nutrition?", options: ["Filtering plankton using tentacles", "Digesting small crustaceans inside its gut", "Relying on symbiotic bacteria housed in its trophosome", "Absorbing solar UV light"], answer: "Relying on symbiotic bacteria housed in its trophosome", explanation: "Paragraph C notes tube worms rely on internal bacteria in the trophosome." },
        { id: "r17q17", type: "mcq", text: "Which organisms synthesize organic carbohydrates using chemical energy at vents?", options: ["Chemosynthetic bacteria", "Riftia pachyptila", "Blind crabs", "Mussels"], answer: "Chemosynthetic bacteria", explanation: "Paragraph B states bacteria convert CO₂ into carbohydrates." },
        { id: "r17q18", type: "mcq", text: "Which structure possesses a specialized organ called a trophosome?", options: ["Giant tube worm", "Black smoker", "Chemosynthetic bacteria"], answer: "Giant tube worm", explanation: "Paragraph C describes Riftia pachyptila harboring bacteria in the trophosome." },
        { id: "r17q19", type: "mcq", text: "What are mineral chimneys formed by superheated geothermal fluids called?", options: ["Black smokers", "Trophosomes", "Riftia plumes"], answer: "Black smokers", explanation: "Paragraph D describes black smokers erupting fluids that precipitate into sulfide chimneys." },
        { id: "r17q20", type: "truefalse", text: "Hydrothermal fluids from black smokers can exceed 400°C.", answer: "TRUE", explanation: "Paragraph D states vent fluids erupt exceeding 400°C." },
        { id: "r17q21", type: "truefalse", text: "Submersible Alvin was destroyed during the 1977 Galapagos expedition.", answer: "NOT GIVEN", explanation: "The passage says Alvin found the vents. It does not say what happened to the submersible afterwards." },
        { id: "r17q22", type: "truefalse", text: "Vent extremophile research helps astrobiologists evaluate potential life on icy moons.", answer: "TRUE", explanation: "Paragraph D explicitly mentions insights into life on moons like Europa." },
        { id: "r17q23", type: "shortanswer", text: "What chemical compound in vent fluid fuels primary chemosynthesis?", answer: ["hydrogen sulfide", "H2S"], explanation: "Paragraph B highlights hydrogen sulfide." },
        { id: "r17q24", type: "shortanswer", text: "What specialized protein molecule carries gases to bacteria in tube worms?", answer: "hemoglobin", explanation: "Paragraph C notes transport via unique hemoglobin molecules." },
        { id: "r17q25", type: "shortanswer", text: "Name one metal sulfide emitted in large quantities by black smokers.", answer: ["copper", "iron"], explanation: "Paragraph D specifies copper and iron sulfides." },
        { id: "r17q26", type: "shortanswer", text: "What is the temperature of ambient seawater surrounding deep hydrothermal vents?", answer: ["2°C", "2 degrees", "2 degrees Celsius"], explanation: "Paragraph D mentions freezing 2°C seawater." }
      ]
    },
    {
      id: "passage-3",
      title: "Passage 3: Urban Microclimates & Heat Islands",
      content: `Paragraph A
Metropolitan regions systematically experience elevated ambient temperatures compared to surrounding rural hinterlands – a phenomenon known as the Urban Heat Island (UHI) effect. UHIs are generated by structural replacing of natural vegetation with impermeable, dense built materials such as concrete, asphalt, and brick. These artificial surfaces possess high thermal mass and low albedo (solar reflectivity), absorbing vast amounts of shortwave solar radiation during daytime and re-radiating longwave thermal energy at night.

Paragraph B
Anthropogenic heat emissions further compound UHI severity. Vehicle exhausts, industrial machinery, and HVAC (heating, ventilation, and air conditioning) heat rejection discharge substantial waste energy directly into urban canopy layers. In densely populated centers with narrow "urban canyons" – deep streets flanked by tall skyscrapers – trapped solar radiation fails to escape into the upper atmosphere, exacerbating nocturnal warming and diminishing natural wind ventilation.

Paragraph C
The ecological and public health consequences of unchecked urban heat islands are severe. Elevated urban temperatures accelerate smog formation by increasing ground-level ozone kinetics, deteriorating air quality. During heatwaves, UHIs significantly raise heat-related mortality among vulnerable demographics, particularly the elderly. Furthermore, heightened peak electricity demand for cooling infrastructure places immense strain on regional energy grids, increasing fossil fuel consumption and carbon emissions.

Paragraph D
Urban planners and environmental engineers are implementing multifaceted mitigation strategies. Increasing urban albedo via cool roofs – reflective elastomeric coatings or white membranes – can reflect up to 80% of incoming sunlight. Concurrently, green infrastructure, including extensive urban forestry, permeable pavements, and vegetated rooftops, provides evapotranspirative cooling. Studies indicate that urban trees can lower localized ambient air temperatures by 2°C to 5°C while absorbing stormwater runoff and sequestering carbon.`,
      questions: [
        { id: "r17q27", type: "truefalse", text: "Urban Heat Islands cause cities to be warmer than surrounding rural areas.", answer: "TRUE", explanation: "Paragraph A states metropolitan areas systematically experience elevated temperatures." },
        { id: "r17q28", type: "truefalse", text: "Asphalt surfaces have a very high albedo that reflects solar radiation back into space.", answer: "FALSE", explanation: "Paragraph A states built materials like asphalt have low albedo and absorb solar radiation." },
        { id: "r17q29", type: "truefalse", text: "HVAC systems contribute to urban heat by emitting waste energy into the local environment.", answer: "TRUE", explanation: "Paragraph B notes HVAC heat rejection discharges waste energy directly into urban layers." },
        { id: "r17q30", type: "truefalse", text: "Urban canyons increase wind speeds, which quickly cools downtown city centers.", answer: "FALSE", explanation: "Paragraph B states urban canyons trap solar radiation and diminish natural wind ventilation." },
        { id: "r17q31", type: "truefalse", text: "Cool roofs are designed to absorb thermal energy to heat buildings during winter.", answer: "FALSE", explanation: "Paragraph D states cool roofs are reflective and designed to reflect up to 80% of sunlight." },
        { id: "r17q32", type: "mcq", text: "Which paragraph describes material properties causing heat absorption?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph A", explanation: "Paragraph A explains low albedo, high thermal mass, and concrete/asphalt." },
        { id: "r17q33", type: "mcq", text: "Which paragraph details human activities and structural street design impacts?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph B", explanation: "Paragraph B details anthropogenic emissions, HVAC, vehicles, and urban canyons." },
        { id: "r17q34", type: "mcq", text: "Which paragraph covers health, air quality, and energy grid impacts?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph C", explanation: "Paragraph C discusses ozone formation, mortality, and peak electricity demand." },
        { id: "r17q35", type: "mcq", text: "Which paragraph presents solutions like cool roofs and green infrastructure?", options: ["Paragraph A", "Paragraph B", "Paragraph C", "Paragraph D"], answer: "Paragraph D", explanation: "Paragraph D outlines reflective roofs, urban forestry, and evapotranspirative cooling." },
        { id: "r17q36", type: "mcq", text: "How does elevated urban heat affect ground-level air quality?", options: ["Reduces smog formation by destroying volatile organic compounds", "Accelerates ozone chemical kinetics, increasing smog", "Increases rain volume which cleans atmospheric dust", "Prevents industrial exhaust from combining with oxygen"], answer: "Accelerates ozone chemical kinetics, increasing smog", explanation: "Paragraph C states high heat accelerates ground-level ozone kinetics." },
        { id: "r17q37", type: "mcq", text: "What localized temperature drop can urban tree canopy coverage achieve?", options: ["0.5°C to 1°C", "2°C to 5°C", "10°C to 12°C", "Over 15°C"], answer: "2°C to 5°C", explanation: "Paragraph D explicitly cites urban trees lowering ambient temperatures by 2°C to 5°C." },
        { id: "r17q38", type: "shortanswer", text: "What term describes the solar reflectivity of a surface?", answer: "albedo", explanation: "Paragraph A defines albedo as solar reflectivity." },
        { id: "r17q39", type: "shortanswer", text: "What term describes deep streets flanked by high-rise skyscrapers?", answer: "urban canyons", explanation: "Paragraph B introduces the concept of urban canyons." },
        { id: "r17q40", type: "shortanswer", text: "What percentage of sunlight can reflective cool roofs reflect?", answer: ["80%", "80 percent"], explanation: "Paragraph D states cool roofs reflect up to 80% of sunlight." }
      ]
    }
  ]
};

export default readingTest17;