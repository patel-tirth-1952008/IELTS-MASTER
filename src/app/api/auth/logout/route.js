import { clearAuthCookie, revokeAllSessions } from "@/lib/auth";
import { withApiGuard, jsonOk } from "@/lib/apiGuard";

// { all: true } signs out every device.
async function handler(req, { body, user }) {
  if (body.all === true && user) await revokeAllSessions(user.id);
  await clearAuthCookie();
  return jsonOk({ message: "Signed out." });
}

export const POST = withApiGuard(handler, { name: "auth-me", withUser: true });
