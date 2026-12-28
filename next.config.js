/** @type {import('next').NextConfig} */
const GOOGLE = "https://*.google.com https://*.googlesyndication.com https://*.doubleclick.net https://*.googletagmanager.com https://*.google-analytics.com https://*.googleadservices.com https://*.adtrafficquality.google";
const dev = process.env.NODE_ENV !== "production";

const csp = [
  "default-src 'self'",
  // Next and Google both add inline scripts, so 'unsafe-inline' has to stay.
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""} ${GOOGLE}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  `connect-src 'self' ${GOOGLE} https://*.analytics.google.com`,
  `frame-src 'self' ${GOOGLE}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(dev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const headers = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(self), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
];

const SKILLS = "reading|listening|writing|speaking";
const byQuery = ["exam", "id"].flatMap((key) => [
  { has: `mock-(?<n>\\d+)-.*`, to: "/mock-test/mock-test-:n/:skill" },
  { has: `[a-z-]*?(?<n>\\d+)`, to: "/:skill/test-:n" },
].map(({ has, to }) => ({
  source: `/practice/:skill(${SKILLS})`,
  has: [{ type: "query", key, value: has }],
  destination: to,
  permanent: true,
})));

module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true }, // next/image is not used; this closes its endpoint
  headers: async () => [
    { source: "/:path*", headers },
    { source: "/:file(favicon.ico|icon.svg|og.jpg|apple-touch-icon.png|icon-192.png|icon-512.png)", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
  ],
  // Addresses from before December 2026.
  redirects: async () => [
    // Reading Test 19 was renumbered to 5.
    { source: "/practice/reading", has: [{ type: "query", key: "exam", value: "[a-z-]*19" }], destination: "/reading/test-5", permanent: true },
    ...byQuery,
    { source: `/practice/:skill(${SKILLS})`, destination: "/:skill", permanent: true },
    { source: "/leaderboard", destination: "/dashboard", permanent: false },
    { source: "/thank-you", destination: "/", permanent: false },
  ],
};
