// Client-safe names and links for saved tests (no exam data is imported).
const CAP = { reading: "Reading", listening: "Listening", writing: "Writing", speaking: "Speaking" };

export function describeExam(examType, examId) {
  const skill = String(examType ?? "").toLowerCase();
  const mock = String(examId ?? "").startsWith("mock-");
  let n = String(examId ?? "").match(/\d+/)?.[0];
  if (skill === "reading" && n === "19" && !mock) n = "5"; // renumbered in December 2026
  const name = CAP[skill] ?? "Practice";
  return {
    name: mock ? `Mini Mock ${n}: ${name}` : n ? `${name} Test ${n}` : name,
    href: !CAP[skill] || !n ? "/practice" : mock ? `/mock-test/mock-test-${n}/${skill}` : `/${skill}/test-${n}`,
  };
}
