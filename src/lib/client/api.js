// Browser calls to our own API: JSON in, JSON out, one kind of error.
export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data ?? {};
    this.code = data?.code ?? null;
  }
}

const TIMEOUT_MS = 65_000; // a sleeping server can need most of a minute

async function apiFetch(path, method, body) {
  let res;
  try {
    res = await fetch(path, {
      method,
      credentials: "same-origin",
      cache: "no-store",
      signal: AbortSignal.timeout ? AbortSignal.timeout(TIMEOUT_MS) : undefined,
      headers: body === undefined ? {} : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError("We could not reach the server. Check your connection and try again.", 0);
  }
  const data = await res.json().catch(() => null);
  if (!res.ok || !data || data.success === false) {
    throw new ApiError(data?.error ?? "Something went wrong. Please try again.", res.status, data);
  }
  return data;
}

export const apiGet = (path) => apiFetch(path, "GET");
export const apiPost = (path, body = {}) => apiFetch(path, "POST", body);
export const apiPatch = (path, body) => apiFetch(path, "PATCH", body);
export const apiDelete = (path, body = {}) => apiFetch(path, "DELETE", body);
