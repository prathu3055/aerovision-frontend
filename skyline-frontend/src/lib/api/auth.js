import { http } from './http.js';

/**
 * Backend routes:
 *   POST /api/admin/login     -> { token, user }
 *   POST /api/admin/logout    -> { success: true }
 *   GET  /api/admin/me        -> { user }   (validates token)
 */

export async function login(email, password) {
  return http.post('/admin/login', { email, password });
}

export async function logout() {
  return http.post('/admin/logout', {});
}

export async function getCurrentUser() {
  const { user } = await http.get('/admin/me', { auth: true });
  return user;
}
