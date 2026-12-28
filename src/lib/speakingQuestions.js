/** The separate questions inside a speaking part. Part 2 is one cue card. */
export function questionsOf(part) {
  if (Number(part.part) === 2) return [part.prompt];
  const found = part.prompt.split("\n").map((l) => l.trim()).filter((l) => l.includes("?") || /^\d+[.)]\s/.test(l));
  return found.length ? found.map((q) => q.replace(/^\d+[.)]\s*/, "")) : [part.prompt];
}
