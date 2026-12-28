// The visitor's cookie choice. Google Analytics and AdSense stay off until the
// answer is "all" (see components/GoogleTags.js).
export const CONSENT_COOKIE = "ielts_consent";
const VERSION = 2; // raised when the wording changes, so everyone is asked again
const YEAR = 60 * 60 * 24 * 365;

export function readConsent() {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`));
  if (!match) return null;
  const [version, level] = decodeURIComponent(match[1]).split(":");
  return Number(version) === VERSION && ["all", "essential"].includes(level) ? level : null;
}

export function writeConsent(level) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${VERSION}:${level}; path=/; max-age=${YEAR}; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent("consent:change", { detail: level }));
}

export const openCookieSettings = () => window.dispatchEvent(new Event("consent:open"));
