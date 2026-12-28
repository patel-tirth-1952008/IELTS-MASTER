// Raw score out of 40 -> band. The IELTS partners publish typical conversions;
// each real test varies by a mark or two, so these are estimates.
const LISTENING = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [1, 2]];
const READING = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [1, 2]];

export function bandFromRaw(kind, correct, total) {
  if (!total || correct <= 0) return 0;
  const raw = Math.round((correct / total) * 40);
  const row = (kind === "listening" ? LISTENING : READING).find(([min]) => raw >= min);
  return row ? row[1] : 2;
}

/** Overall band: mean of the skills, rounded to the nearest half (x.25 and x.75 go up). */
export function overallBand(bands) {
  const valid = bands.filter((b) => typeof b === "number" && b >= 0);
  if (!valid.length) return null;
  return Math.floor((valid.reduce((a, b) => a + b, 0) / valid.length) * 2 + 0.5) / 2;
}
