const fs = require('fs');

// Create zero-dependency JWT utility using native Node.js crypto module
const jwtCode = `import crypto from "crypto";

const getSecret = () => process.env.JWT_SECRET || "fallback_jwt_secret_must_be_at_least_32_chars_long";

function base64UrlEncode(str) {
  return Buffer.from(str)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\\+/g, "-")
    .replace(/\\//g, "_");
}

function base64UrlDecode(str) {
  let base64 = str.replace(/-/g, "+").replace(/_/g, "/");
  while (base64.length % 4) base64 += "=";
  return Buffer.from(base64, "base64").toString("utf8");
}

export async function signJWT(payload, expiresInSeconds = 7 * 24 * 60 * 60) {
  const header = { alg: "HS256", typ: "JWT" };
  const exp = Math.floor(Date.now() / 1000) + expiresInSeconds;
  const fullPayload = { ...payload, exp, iat: Math.floor(Date.now() / 1000) };

  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(fullPayload));

  const signature = crypto
    .createHmac("sha256", getSecret())
    .update(\`\${encodedHeader}.\${encodedPayload}\`)
    .digest("base64")
    .replace(/=/g, "")
    .replace(/\\+/g, "-")
    .replace(/\\//g, "_");

  return \`\${encodedHeader}.\${encodedPayload}.\${signature}\`;
}

export async function verifyJWT(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;

  const [encodedHeader, encodedPayload, signature] = parts;

  const expectedSig = crypto
    .createHmac("sha256", getSecret())
    .update(\`\${encodedHeader}.\${encodedPayload}\`)
    .digest("base64")
    .replace(/=/g, "")
    .replace(/\\+/g, "-")
    .replace(/\\//g, "_");

  if (signature !== expectedSig) return null;

  try {
    const payload = JSON.parse(base64UrlDecode(encodedPayload));
    if (payload.exp && Math.floor(Date.now() / 1000) > payload.exp) return null;
    return payload;
  } catch (e) {
    return null;
  }
}
`;

fs.writeFileSync('src/lib/jwt.js', jwtCode, 'utf8');
console.log(' ✅ Replaced src/lib/jwt.js with native Node crypto JWT implementation');

