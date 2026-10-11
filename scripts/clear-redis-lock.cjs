const fs = require('fs');

async function clear() {
  // Try to load env from .env file manually
  const envContent = fs.readFileSync('.env', 'utf8');
  const url = envContent.match(/UPSTASH_REDIS_REST_URL="?([^"\n\s]+)"?/)[1];
  const token = envContent.match(/UPSTASH_REDIS_REST_TOKEN="?([^"\n\s]+)"?/)[1];
  const email = 'tirpatel007@gmail.com';

  console.log(`Clearing locks for ${email}...`);

  const keys = [`lockout:${email}`, `fails:${email}`];

  for (const key of keys) {
    const res = await fetch(`${url}/del/${key}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    console.log(`Key ${key} deleted:`, data);
  }
}

clear().catch(console.error);
