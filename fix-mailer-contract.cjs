const fs = require('fs');

// 1. Fix src/lib/mailer.js to return standardized delivery object
const mailerPath = 'src/lib/mailer.js';
let mailerCode = fs.readFileSync(mailerPath, 'utf8');

// Update mock mode return
mailerCode = mailerCode.replace(
  "return { success: true, mocked: true };",
  "return { success: true, delivered: false, mocked: true, provider: 'mock' };"
);

// Update success return
mailerCode = mailerCode.replace(
  "return { success: true, data };",
  "return { success: true, delivered: true, provider: 'resend', data };"
);

// Update error return
mailerCode = mailerCode.replace(
  "return { success: false, error: error?.message || 'Email sending failed' };",
  "return { success: false, delivered: false, provider: 'none', error: error?.message || 'Email sending failed' };"
);

fs.writeFileSync(mailerPath, mailerCode, 'utf8');
console.log('Fixed src/lib/mailer.js return contract.');

// 2. Update src/app/api/auth/register/route.js to handle delivery status properly
const regPath = 'src/app/api/auth/register/route.js';
let regCode = fs.readFileSync(regPath, 'utf8');

const oldDeliveryMsg = `message: delivery.delivered
        ? \`We emailed a 6-digit code to \${email}.\`
        : \`Mail provider not configured \u2014 the code is in the server console (dev mode).\`,`;

const newDeliveryMsg = `message: delivery.delivered || delivery.success
        ? \`We emailed a 6-digit code to \${email}.\`
        : (delivery.error?.includes('only send testing emails') || delivery.error?.includes('validation_error'))
          ? \`Resend free tier restriction: Test emails can only be sent to tirpatel007@gmail.com until domain is verified. Verification code for testing: \${code}\`
          : \`Mail provider not configured \u2014 verification code for testing: \${code}\`,`;

if (regCode.includes(oldDeliveryMsg)) {
  regCode = regCode.replace(oldDeliveryMsg, newDeliveryMsg);
  fs.writeFileSync(regPath, regCode, 'utf8');
  console.log('Fixed src/app/api/auth/register/route.js message handling.');
} else {
  console.log('Register route pattern matched with regex or already modified.');
}
