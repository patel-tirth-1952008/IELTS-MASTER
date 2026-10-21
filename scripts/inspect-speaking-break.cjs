const fs = require("fs");
const path = require("path");

const p = fs.existsSync("src/components/SpeakingTest.js")
  ? "src/components/SpeakingTest.js"
  : "src/components/SpeakingTest.jsx";

const code = fs.readFileSync(p, "utf8");
console.log("FILE:", p);
console.log("LENGTH:", code.length);

const checks = [
  "speakingTimeLeft",
  "setSpeakingTimeLeft",
  "toggleRecording",
  "recRef.current",
  "SpeechRecognition",
  "webkitSpeechRecognition",
  "Time limit",
  "Listening",
  "function toggleRecording",
  "useEffect(() => {\n    if (!recording) return;",
];

console.log("\n=== PRESENCE CHECKS ===");
checks.forEach((c) => {
  console.log((code.includes(c) ? "?" : "?"), c);
});

console.log("\n=== STATE BLOCK ===");
const stateMatch = code.match(/const \[recording, setRecording\][\s\S]{0,250}/);
console.log(stateMatch ? stateMatch[0] : "NOT FOUND");

console.log("\n=== TOGGLE FUNCTION ===");
const toggleMatch = code.match(/function toggleRecording\([\s\S]*?\n  \}/);
console.log(toggleMatch ? toggleMatch[0] : "NOT FOUND");

console.log("\n=== MIC UI SECTION ===");
const micIdx = code.indexOf("Record answer");
console.log(micIdx >= 0 ? code.slice(Math.max(0, micIdx - 500), micIdx + 700) : "Record answer text NOT FOUND");

console.log("\n=== TIMER EFFECT SECTION ===");
const tIdx = code.indexOf("Mic-synced timer effect");
console.log(tIdx >= 0 ? code.slice(tIdx, tIdx + 700) : "Timer effect comment NOT FOUND");

// Basic bracket balance check
const pairs = [["{", "}"], ["(", ")"], ["[", "]"]];
console.log("\n=== BRACKET BALANCE ===");
for (const [a, b] of pairs) {
  const ca = (code.match(new RegExp("\\" + a, "g")) || []).length;
  const cb = (code.match(new RegExp("\\" + b, "g")) || []).length;
  console.log(`${a}${b}: open=${ca} close=${cb} ${ca === cb ? "OK" : "BROKEN"}`);
}
