const fs = require('fs');
const path = require('path');

const filePath = path.join(process.cwd(), 'src', 'lib', 'auth.js');
let code = fs.readFileSync(filePath, 'utf8');

// Ensure NextResponse is imported
if (!code.includes('import { NextResponse } from "next/server";')) {
  code = `import { NextResponse } from "next/server";\n` + code;
}

// Add requireAuth function if missing
if (!code.includes('export async function requireAuth')) {
  const requireAuthFunc = `
/**
 * Helper guard function for API routes. Returns authenticated user, or 401 NextResponse.
 */
export async function requireAuth(req) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return user;
}
`;
  code += requireAuthFunc;
}

fs.writeFileSync(filePath, code, 'utf8');
console.log('✅ Successfully added requireAuth export to src/lib/auth.js');
