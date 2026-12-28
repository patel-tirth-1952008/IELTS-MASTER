import { prisma } from "@/lib/prisma";
import { verifyPassword, clearAuthCookie, publicUser } from "@/lib/auth";
import { sanitizeName } from "@/lib/security";
import { mailConfigured } from "@/lib/mailer";
import { withApiGuard, jsonError, jsonOk } from "@/lib/apiGuard";

export const dynamic = "force-dynamic";

const passwordMatches = async (user, password) => {
  const row = await prisma.user.findUnique({ where: { id: user.id }, select: { password: true } });
  return verifyPassword(password, row?.password);
};

// GET: a copy of everything we hold about the signed-in person.
async function exportData(req, { user }) {
  const newest = { orderBy: { createdAt: "desc" } };
  const [submissions, signIns, messages] = await Promise.all([
    prisma.submission.findMany({ where: { userId: user.id }, ...newest }),
    prisma.loginAttempt.findMany({
      where: { OR: [{ userId: user.id }, { email: user.email }] },
      select: { email: true, ip: true, success: true, createdAt: true },
      ...newest,
    }),
    // Only a confirmed address proves that these messages are this person's.
    user.emailVerified ? prisma.contactMessage.findMany({ where: { email: user.email }, ...newest }) : [],
  ]);
  const { lastLoginAt, lastLoginIp } = user;
  return jsonOk({ exportedAt: new Date().toISOString(), account: { ...publicUser(user), lastLoginAt, lastLoginIp }, submissions, signIns, messages });
}

// PATCH: name, target band, and the two-step sign-in switch.
async function update(req, { user, body }) {
  const data = {};
  if (body.name !== undefined) {
    data.name = sanitizeName(body.name);
    if (!data.name) return jsonError("Please enter your name.", 400);
  }
  if (body.targetBand !== undefined) {
    data.targetBand = Number(body.targetBand);
    if (!(data.targetBand >= 4 && data.targetBand <= 9)) return jsonError("Choose a target band between 4 and 9.", 400);
  }
  if (body.twoFactorEnabled !== undefined) {
    if (!(await passwordMatches(user, body.password))) return jsonError("That password is incorrect.", 400);
    data.twoFactorEnabled = body.twoFactorEnabled === true;
    if (data.twoFactorEnabled && !mailConfigured()) {
      return jsonError("Two-step sign-in needs email, which is not available right now.", 503);
    }
  }
  if (!Object.keys(data).length) return jsonError("Nothing to update.", 400);
  const updated = await prisma.user.update({ where: { id: user.id }, data });
  return jsonOk({ user: publicUser(updated) });
}

// DELETE: really deletes. Submissions, scores and codes go with the account.
async function remove(req, { user, body }) {
  if (!(await passwordMatches(user, body.password))) return jsonError("That password is incorrect.", 400);
  await prisma.$transaction([
    prisma.loginAttempt.deleteMany({ where: { OR: [{ userId: user.id }, { email: user.email }] } }),
    prisma.analyticsEvent.deleteMany({ where: { userId: user.id } }),
    prisma.user.delete({ where: { id: user.id } }),
  ]);
  await clearAuthCookie();
  return jsonOk({ message: "Your account, answers, scores and sign-in records have been deleted." });
}

export const GET = withApiGuard(exportData, { name: "account", auth: true });
export const PATCH = withApiGuard(update, { name: "account", auth: true });
export const DELETE = withApiGuard(remove, { name: "account", auth: true });
