import readingTest1 from "./reading/reading-test-1";
import readingTest2 from "./reading/reading-test-2";
import readingTest3 from "./reading/reading-test-3";
import readingTest4 from "./reading/reading-test-4";
import readingTest5 from "./reading/reading-test-5"; 
import readingTest6 from "./reading/reading-test-6";
import readingTest7 from "./reading/reading-test-7";
import readingTest8 from "./reading/reading-test-8";
import readingTest9 from "./reading/reading-test-9";
import readingTest10 from "./reading/reading-test-10";
import readingTest11 from "./reading/reading-test-11";
import readingTest12 from "./reading/reading-test-12";
import readingTest13 from "./reading/reading-test-13";

// Listening Tests
import listeningTest1 from "./listening/listening-test-1";
import listeningTest2 from "./listening/listening-test-2";
import listeningTest3 from "./listening/listening-test-3";
import listeningTest4 from "./listening/listening-test-4";
import listeningTest5 from "./listening/listening-test-5";
import listeningTest6 from "./listening/listening-test-6";
import listeningTest7 from "./listening/listening-test-7";
import listeningTest8 from "./listening/listening-test-8";
import listeningTest9 from "./listening/listening-test-9";

// Writing Tests (ADD THESE)
import writingTest1 from "./writing/writing-test-1";
import writingTest2 from "./writing/writing-test-2";
import writingTest3 from "./writing/writing-test-3";
import writingTest4 from "./writing/writing-test-4";
import writingTest5 from "./writing/writing-test-5";

// Speaking Tests (ADD THESE)
import speakingTest1 from "./speaking/speaking-test-1";
import speakingTest2 from "./speaking/speaking-test-2";
import speakingTest3 from "./speaking/speaking-test-3";
import speakingTest4 from "./speaking/speaking-test-4";
import speakingTest5 from "./speaking/speaking-test-5";


import writingTest6 from "./writing/writing-test-6";
import writingTest7 from "./writing/writing-test-7";
import writingTest8 from "./writing/writing-test-8";
import writingTest9 from "./writing/writing-test-9";
import writingTest10 from "./writing/writing-test-10";
import speakingTest6 from "./speaking/speaking-test-6";
import speakingTest7 from "./speaking/speaking-test-7";
import speakingTest8 from "./speaking/speaking-test-8";
import speakingTest9 from "./speaking/speaking-test-9";
import speakingTest10 from "./speaking/speaking-test-10";


import writingTest11 from "./writing/writing-test-11";
import writingTest12 from "./writing/writing-test-12";
import writingTest13 from "./writing/writing-test-13";
import writingTest14 from "./writing/writing-test-14";
import writingTest15 from "./writing/writing-test-15";
import speakingTest11 from "./speaking/speaking-test-11";
import speakingTest12 from "./speaking/speaking-test-12";
import speakingTest13 from "./speaking/speaking-test-13";
import speakingTest14 from "./speaking/speaking-test-14";
import speakingTest15 from "./speaking/speaking-test-15";


import writingTest16 from "./writing/writing-test-16";
import writingTest17 from "./writing/writing-test-17";
import writingTest18 from "./writing/writing-test-18";
import writingTest19 from "./writing/writing-test-19";
import writingTest20 from "./writing/writing-test-20";
import speakingTest16 from "./speaking/speaking-test-16";
import speakingTest17 from "./speaking/speaking-test-17";
import speakingTest18 from "./speaking/speaking-test-18";
import speakingTest19 from "./speaking/speaking-test-19";
import speakingTest20 from "./speaking/speaking-test-20";

export const allExams = [
  readingTest1,
  readingTest2,
  readingTest3,
  readingTest4,
  readingTest5, 
  readingTest6,
  readingTest7,
  readingTest8,
  readingTest9,
  readingTest10,
  readingTest11,
  readingTest12,
  readingTest13,
  listeningTest1,
  listeningTest2,
  listeningTest3,
  listeningTest4,
  listeningTest5,
  listeningTest6,
  listeningTest7,
  listeningTest8,
  listeningTest9,
  writingTest1,
  writingTest2,
  writingTest3,
  writingTest4,
  writingTest5,
  speakingTest1,
  speakingTest2,
  speakingTest3,
  speakingTest4,
  speakingTest5,
];

export function getExamById(id) {
  return allExams.find((e) => e.id === id) ?? null;
}

export function getExamsByType(type) {
  return allExams.filter((e) => e.type === type);
}