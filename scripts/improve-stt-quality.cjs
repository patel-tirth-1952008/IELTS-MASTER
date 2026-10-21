const fs = require("fs");

const file = "src/components/SpeakingTest.js";
let code = fs.readFileSync(file, "utf8");

// 1) Better transcript cleanup helper (insert after stopSpeech function)
const helper = `
function cleanTranscript(text) {
  return String(text || "")
    .replace(/[\\u0000-\\u001F]/g, " ")
    .replace(/\\s+/g, " ")
    .replace(/\\s+([,.!?])/g, "$1")
    .replace(/([,.!?])(?=\\S)/g, "$1 ")
    .replace(/\\b(\\w+)(?:\\s+\\1){2,}\\b/gi, "$1 $1") // keep max 2 intentional repeats, collapse 3+
    .trim();
}

function joinTranscriptParts(parts) {
  return cleanTranscript(parts.filter(Boolean).join(" "));
}
`;

if (!code.includes("function cleanTranscript")) {
  code = code.replace(
    /function stopSpeech\\(\\) \\{[\\s\\S]*?\\n\\}/,
    (m) => m + "\\n\\n" + helper
  );
}

// 2) Improve getUserMedia constraints block if present
code = code.replace(
  /getUserMedia\\(\\{\\s*audio:\\s*\\{([\\s\\S]*?)\\}\\s*\\}\\)/,
  `getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          channelCount: 1,
          sampleRate: 48000,
        },
      })`
);

// fallback simpler audio:true
code = code.replace(
  /getUserMedia\\(\\{\\s*audio:\\s*true\\s*\\}\\)/,
  `getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          channelCount: 1,
        },
      })`
);

// 3) Improve SpeechRecognition config
code = code.replace(
  /rec\\.continuous = true;\\s*rec\\.interimResults = true;\\s*rec\\.lang = "en-GB";\\s*rec\\.maxAlternatives = 1;/,
  `rec.continuous = true;
    rec.interimResults = true;
    // en-US generally gives stronger free STT quality for most accents; still fine for IELTS practice
    rec.lang = (typeof navigator !== "undefined" && navigator.language && navigator.language.toLowerCase().startsWith("en"))
      ? (navigator.language || "en-US")
      : "en-US";
    rec.maxAlternatives = 1;`
);

// 4) Replace onresult with higher-quality merge logic
const newOnResult = `rec.onresult = (event) => {
      let interim = "";
      let finalPiece = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const alt = event.results[i][0];
        const transcript = alt?.transcript || "";
        // Ignore very low-confidence scraps when confidence is provided
        if (typeof alt.confidence === "number" && alt.confidence > 0 && alt.confidence < 0.15) {
          continue;
        }
        if (event.results[i].isFinal) finalPiece += transcript + " ";
        else interim += transcript;
      }

      if (finalPiece) {
        finalChunkRef.current = joinTranscriptParts([finalChunkRef.current, finalPiece]);
      }

      const live = joinTranscriptParts([
        baseTextRef.current,
        finalChunkRef.current,
        interim,
      ]);

      const key = answerKeyRef.current;
      setTexts((prev) => ({ ...prev, [key]: live }));
    };`;

if (code.includes("rec.onresult =")) {
  code = code.replace(/rec\\.onresult = \\([\\s\\S]*?\\};/, newOnResult);
}

// 5) Smoother onend restart (avoid cutting speech; short delay)
code = code.replace(
  /rec\\.onend = \\(\\) => \\{[\\s\\S]*?\\};/,
  `rec.onend = () => {
      setRecording(false);
      if (!shouldListenRef.current || !recRef.current) return;
      // Small delay prevents dropped words / double-start glitches when Chrome auto-stops
      setTimeout(() => {
        if (!shouldListenRef.current || !recRef.current) return;
        try {
          recRef.current.start();
          setRecording(true);
          setMicStatus("listening");
        } catch (e) {
          // already started
        }
      }, 280);
    };`
);

// 6) When starting STT session, snapshot cleaned base text
code = code.replace(
  /baseTextRef\\.current = \\(texts\\[answerKeyRef\\.current\\] \\|\\| ""\\)\\.trim\\(\\);/,
  `baseTextRef.current = cleanTranscript(texts[answerKeyRef.current] || "");`
);

// 7) On stop, commit cleaned transcript once
if (!code.includes("finalChunkRef.current = cleanTranscript") && code.includes("function stopRecordingAndTimer")) {
  code = code.replace(
    /function stopRecordingAndTimer\\(silent\\) \\{/,
    `function stopRecordingAndTimer(silent) {
    // Commit cleaned final text so interim scraps don't linger oddly
    try {
      const key = answerKeyRef.current;
      const committed = joinTranscriptParts([baseTextRef.current, finalChunkRef.current]);
      if (committed) {
        setTexts((prev) => ({
          ...prev,
          [key]: cleanTranscript((committed || prev[key] || "")),
        }));
      }
    } catch (e) {}`
  );
}

fs.writeFileSync(file, code, "utf8");
console.log("? STT quality improvements applied to SpeakingTest.js");

// sanity checks
const checks = [
  ["cleanTranscript", code.includes("function cleanTranscript")],
  ["autoGainControl", code.includes("autoGainControl")],
  ["joinTranscriptParts", code.includes("joinTranscriptParts")],
  ["onend delay", code.includes("setTimeout(() => {") && code.includes("280")],
];
checks.forEach(([n, ok]) => console.log((ok ? "?" : "?") + " " + n));
