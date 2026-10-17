export default {
  id: "mock-6-listening",
  title: "Mock Test 6 - Listening (Academic & Campus)",
  type: "listening",
  difficulty: "academic",
  durationMin: 30,
  questions: 40,
  audioUrl: "dynamic-tts",
  sections: [
    {
      id: "m6-l-s1",
      title: "Section 1 – Course Enrollment Inquiry",
      description: "Answer the questions below.",
      transcript: "Hello, Adult Education Center. I want to enroll in a course. Your name please? Michael O'Brien. The pottery course costs $180. Classes run every Tuesday evening. The course lasts 10 weeks. Materials fee is an additional $45. The maximum class size is 15 students. Classes start on September 22nd. Your instructor will be Mrs. Harper. The studio is located in Room 203. For cancellations, we require 48 hours notice. Payment can be made by direct debit. The center phone is 0117 445 3321.",
      questions: [
        { id: "q1", text: "Student name: Michael ____", answer: "O'Brien", explanation: "Michael O'Brien." },
        { id: "q2", text: "Pottery course cost: $____", answer: "180", explanation: "$180." },
        { id: "q3", text: "Classes on which evening?", answer: "Tuesday", explanation: "Tuesday evenings." },
        { id: "q4", text: "Course duration: ____ weeks", answer: "10", explanation: "10 weeks." },
        { id: "q5", text: "Materials fee: $____", answer: "45", explanation: "$45." },
        { id: "q6", text: "Maximum class size:", options: ["10", "12", "15", "20"], answer: "15" },
        { id: "q7", text: "Course starts: September ____", answer: "22", explanation: "September 22nd." },
        { id: "q8", text: "Instructor: Mrs. ____", answer: "Harper", explanation: "Mrs. Harper." },
        { id: "q9", text: "Studio room number: ____", answer: "203", explanation: "Room 203." },
        { id: "q10", text: "Cancellation notice required: ____ hours", answer: "48", explanation: "48 hours." }
      ]
    },
    {
      id: "m6-l-s2",
      title: "Section 2 – Museum Audio Guide Introduction",
      description: "Answer the questions below.",
      transcript: "Welcome to the Natural History Museum, established in 1875. We house over 2 million specimens. The dinosaur exhibit is on the First Floor. Our newest attraction is the butterfly dome. Audio guides are available in 12 languages. The museum shop closes at 6 PM. School group bookings require 2 weeks advance notice. Our café serves hot meals and snacks. The planetarium show runs every 90 minutes. Interactive exhibits are mainly in the East Wing. Family tickets cost $35 for up to 5 people. Free entry days are the first Sunday of each month.",
      questions: [
        { id: "q11", text: "Museum established in: ____", answer: "1875", explanation: "1875." },
        { id: "q12", text: "Houses over ____ million specimens", answer: "2", explanation: "2 million." },
        { id: "q13", text: "Dinosaur exhibit located on:", options: ["Ground Floor", "First Floor", "Second Floor", "Basement"], answer: "First Floor" },
        { id: "q14", text: "Newest attraction: ____ dome", answer: "butterfly", explanation: "Butterfly dome." },
        { id: "q15", text: "Audio guides available in ____ languages", answer: "12", explanation: "12 languages." },
        { id: "q16", text: "Museum shop closes at: ____ PM", answer: "6", explanation: "6 PM." },
        { id: "q17", text: "School bookings need ____ weeks notice", answer: "2", explanation: "2 weeks." },
        { id: "q18", text: "Planetarium show runs every ____ minutes", answer: "90", explanation: "90 minutes." },
        { id: "q19", text: "Interactive exhibits are mainly in:", options: ["North Wing", "South Wing", "East Wing", "West Wing"], answer: "East Wing" },
        { id: "q20", text: "Family tickets cost $35 for up to ____ people", answer: "5", explanation: "5 people." }
      ]
    },
    {
      id: "m6-l-s3",
      title: "Section 3 – Discussion on Renewable Energy Study",
      description: "Answer the questions below.",
      transcript: "Our renewable energy study focuses on wind power. We measured turbine efficiency across 25 locations. Wind speeds averaged 7 meters per second. The best performing turbines generated 2.5 megawatts. Our research period covered 6 months of data. The main obstacle was equipment calibration. We collaborated with the Engineering department. James prepared the technical diagrams. Our literature review examined 50 academic papers. The project received funding of $8000. We need to submit by December 10th. Grading criteria weight technical analysis at 45 percent.",
      questions: [
        { id: "q21", text: "Study focuses on ____ power", answer: "wind", explanation: "Wind power." },
        { id: "q22", text: "Turbine efficiency measured across ____ locations", answer: "25", explanation: "25 locations." },
        { id: "q23", text: "Average wind speeds: ____ meters per second", answer: "7", explanation: "7 m/s." },
        { id: "q24", text: "Best turbines generated ____ megawatts", answer: "2.5", explanation: "2.5 MW." },
        { id: "q25", text: "Research period: ____ months", answer: "6", explanation: "6 months." },
        { id: "q26", text: "Main obstacle: equipment ____", answer: "calibration", explanation: "Equipment calibration." },
        { id: "q27", text: "Collaborated with which department?", options: ["Physics", "Engineering", "Mathematics", "Geography"], answer: "Engineering" },
        { id: "q28", text: "Who prepared technical diagrams?", answer: "James", explanation: "James." },
        { id: "q29", text: "Project funding: $____", answer: "8000", explanation: "$8000." },
        { id: "q30", text: "Technical analysis grade weight: ____%", options: ["35%", "40%", "45%", "50%"], answer: "45%" }
      ]
    },
    {
      id: "m6-l-s4",
      title: "Section 4 – Lecture: Human Brain Development",
      description: "Answer the questions below.",
      transcript: "Today's lecture covers human brain development. The human brain contains approximately 86 billion neurons. Brain development begins in week 3 of pregnancy. The brain reaches 80 percent of adult size by age 2. Synaptic pruning peaks during adolescence. The prefrontal cortex matures last, around age 25. Learning creates new neural pathways through neuroplasticity. Sleep is essential for memory consolidation. Studies show meditation can increase gray matter density. The brain uses 20 percent of total body energy. Chronic stress damages the hippocampus region. Regular exercise promotes BDNF protein production, which supports neural growth.",
      questions: [
        { id: "q31", text: "Brain contains approximately ____ billion neurons", answer: "86", explanation: "86 billion." },
        { id: "q32", text: "Brain development begins in week ____ of pregnancy", answer: "3", explanation: "Week 3." },
        { id: "q33", text: "Brain reaches ____ percent of adult size by age 2", answer: "80", explanation: "80%." },
        { id: "q34", text: "Synaptic pruning peaks during:", options: ["Infancy", "Childhood", "Adolescence", "Adulthood"], answer: "Adolescence" },
        { id: "q35", text: "Prefrontal cortex matures around age ____", answer: "25", explanation: "Age 25." },
        { id: "q36", text: "Learning creates new neural pathways through ____", answer: "neuroplasticity", explanation: "Neuroplasticity." },
        { id: "q37", text: "Sleep is essential for memory ____", answer: "consolidation", explanation: "Memory consolidation." },
        { id: "q38", text: "Brain uses ____ percent of total body energy", answer: "20", explanation: "20%." },
        { id: "q39", text: "Chronic stress damages which brain region?", options: ["Cerebellum", "Hippocampus", "Thalamus", "Cortex"], answer: "Hippocampus" },
        { id: "q40", text: "Exercise promotes ____ protein production", answer: "BDNF", explanation: "BDNF protein." }
      ]
    }
  ]
};