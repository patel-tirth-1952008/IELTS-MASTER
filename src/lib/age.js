export const MIN_AGE = 18;

/**
 * Full years since a date of birth, or null when it is not a real past date.
 * Used once at sign-up. The date itself is never stored or logged.
 */
export function ageFrom(birth, now = new Date()) {
  const [day, month, year] = [birth?.day, birth?.month, birth?.year].map((v) => (/^\d{1,4}$/.test(String(v ?? "").trim()) ? Number(v) : NaN));
  if (!(year >= 1900)) return null;
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day || date > now) return null;
  const hadBirthday = now.getUTCMonth() > month - 1 || (now.getUTCMonth() === month - 1 && now.getUTCDate() >= day);
  return now.getUTCFullYear() - year - (hadBirthday ? 0 : 1);
}
