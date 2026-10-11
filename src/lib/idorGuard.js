/**
 * IDOR (Insecure Direct Object Reference) Defense
 * ALWAYS verify the resource belongs to the authenticated user
 * before returning, updating, or deleting it.
 */

import { prisma } from './prisma';

export async function assertOwnership({ resourceType, resourceId, userId }) {
  if (!resourceId || !userId) return false;
  
  const resource = await prisma[resourceType].findUnique({
    where: { id: resourceId },
    select: { userId: true },
  });
  
  return resource?.userId === userId;
}

/**
 * Example usage in an API route:
 *   const ok = await assertOwnership({ 
 *     resourceType: 'testResult', 
 *     resourceId: params.id, 
 *     userId: user.id 
 *   });
 *   if (!ok) return NextResponse.json({error:'Not found'}, {status:404});
 */
