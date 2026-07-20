/**
 * Thin fetch wrapper around the Fastify backend.
 *
 * - Every call goes to `/api/...`, which Vite proxies to the backend in dev
 *   (see vite.config.js) and which should be reverse-proxied the same way
 *   in production.
 * - Attaches `Authorization: Bearer <token>` for admin-only endpoints,
 *   reading the token from the same localStorage session the auth store
 *   already writes to.
 * - Normalizes errors into `Error` objects with `.message`, `.code` and
 *   `.status`, matching what the UI (e.g. Login.svelte's `err.message`)
 *   already expects.
 */

const STORAGE_KEY = 'skyline_admin_session';

function getToken() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw)?.token ?? null : null;
  } catch {
    return null;
  }
}

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = {};
  let payload;

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }

  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  let res;
  try {
    const base = import.meta.env.VITE_API_URL || '';
res = await fetch(`${base}/api${path}`, { method, headers, body: payload });
  } catch (err) {
    const networkError = new Error('Unable to reach the server. Please check your connection and try again.');
    networkError.code = 'NETWORK_ERROR';
    throw networkError;
  }

  let data = null;
  const text = await res.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!res.ok) {
    const message = data?.message || data?.error || `Request failed with status ${res.status}`;
    const error = new Error(message);
    error.code = data?.error;
    error.status = res.status;
    throw error;
  }

  return data;
}

export const http = {
  get: (path, opts) => request(path, { ...opts, method: 'GET' }),
  post: (path, body, opts) => request(path, { ...opts, method: 'POST', body }),
  put: (path, body, opts) => request(path, { ...opts, method: 'PUT', body }),
  delete: (path, opts) => request(path, { ...opts, method: 'DELETE' })
};
