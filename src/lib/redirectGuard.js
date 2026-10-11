/**
 * Open Redirect Defense
 * Only allow redirects to known-safe paths within our own domain.
 */

const ALLOWED_HOSTS = [
  'ieltsmaster.com',
  'www.ieltsmaster.com',
  'localhost',
];

export function isSafeRedirect(url) {
  if (!url || typeof url !== 'string') return false;
  
  // Allow relative paths starting with / (but not //)
  if (url.startsWith('/') && !url.startsWith('//')) return true;
  
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    return ALLOWED_HOSTS.some(allowed => 
      host === allowed || host.endsWith('.' + allowed)
    );
  } catch {
    return false;
  }
}

export function safeRedirectUrl(url, fallback = '/') {
  return isSafeRedirect(url) ? url : fallback;
}
