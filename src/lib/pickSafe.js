/**
 * Mass Assignment Defense
 * Pick ONLY whitelisted fields from untrusted request bodies.
 * NEVER do: await prisma.user.update({ data: req.body })
 * ALWAYS do: await prisma.user.update({ data: pickSafe(req.body, [...]) })
 */

export function pickSafe(obj, allowedFields) {
  if (!obj || typeof obj !== 'object') return {};
  const safe = {};
  for (const field of allowedFields) {
    if (Object.prototype.hasOwnProperty.call(obj, field)) {
      safe[field] = obj[field];
    }
  }
  return safe;
}

// Whitelists per operation
export const USER_UPDATE_FIELDS = ['name', 'targetBand', 'examDate', 'avatar'];
export const USER_REGISTER_FIELDS = ['email', 'password', 'name'];
export const PROFILE_FIELDS = ['name', 'avatar', 'targetBand', 'examDate'];
