import { http } from './http.js';

/**
 * Backend routes:
 *   GET    /api/services
 *   GET    /api/services/:slug
 *   POST   /api/admin/services          (auth required)
 *   PUT    /api/admin/services/:id      (auth required)
 *   DELETE /api/admin/services/:id      (auth required)
 */

export async function getServices() {
  return http.get('/services');
}

export async function getService(slug) {
  try {
    return await http.get(`/services/${encodeURIComponent(slug)}`);
  } catch (err) {
    if (err.status === 404) return null;
    throw err;
  }
}

export async function createService(data) {
  return http.post('/admin/services', data, { auth: true });
}

export async function updateService(id, patch) {
  return http.put(`/admin/services/${id}`, patch, { auth: true });
}

export async function deleteService(id) {
  return http.delete(`/admin/services/${id}`, { auth: true });
}
