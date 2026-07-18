import { http } from './http.js';

/**
 * Backend routes (Fastify + MongoDB):
 *   GET   /api/settings
 *   PUT   /api/admin/settings   (auth required)
 */

export async function getSettings() {
  return http.get('/settings');
}

export async function updateSettings(patch) {
  return http.put('/admin/settings', patch, { auth: true });
}
