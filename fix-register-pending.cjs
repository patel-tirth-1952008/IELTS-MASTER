const fs = require('fs');
const routePath = 'src/app/api/auth/register/route.js';
let c = fs.readFileSync(routePath, 'utf8');

// Regex matches const user = await prisma.user.findUnique... down to the if (user) { ... } return block
const regex = /const\s+user\s*=\s*await\s+prisma\.user\.findUnique\(\{[\s\S]*?if\s*\(user\)\s*\{[\s\S]*?return\s+jsonError\([\s\S]*?\);\s*\}/;

const replacement = `const existingUser = await prisma.user.findUnique({ where: { email } });

  if (existingUser) {
    if (existingUser.emailVerified) {
      return jsonError("An account with this email already exists. Please log in.", 400, {}, { code: "EMAIL_TAKEN" });
    }

    // User registered previously but has NOT verified their email yet.
    // Send a fresh verification code and transition seamlessly.
    const code = generateCode();
    await prisma.emailVerification.deleteMany({ where: { userId: existingUser.id } });
    await prisma.emailVerification.create({
      data: {
        userId: existingUser.id,
        codeHash: hashToken(code),
        expiresAt: new Date(Date.now() + CODE_TTL_MS),
      },
    });

    const delivery = await sendVerificationEmail(email, code, name || existingUser.name);

    return jsonOk(
      {
        requiresVerification: true,
        user: publicUser(existingUser),
        email,
        delivery: { delivered: delivery.delivered, provider: delivery.provider },
        message: \`We emailed a fresh 6-digit verification code to \${email}.\`,
      },
      200
    );
  }`;

if (regex.test(c)) {
  c = c.replace(regex, replacement);
  fs.writeFileSync(routePath, c, 'utf8');
  console.log('? Successfully updated src/app/api/auth/register/route.js to handle pending unverified accounts!');
} else {
  console.error('? Regex match failed. Let us inspect the file contents.');
}
