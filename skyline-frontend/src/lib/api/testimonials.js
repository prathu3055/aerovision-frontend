import { http } from './http.js';

/**
 * Backend routes:
 *   GET    /api/testimonials
 *   POST   /api/admin/testimonials       (auth required)
 *   PUT    /api/admin/testimonials/:id   (auth required)
 *   DELETE /api/admin/testimonials/:id   (auth required)
 */

export async function getTestimonials() {
  return http.get('/testimonials');
}

export async function createTestimonial(data) {
  return http.post('/admin/testimonials', data, { auth: true });
}

export async function updateTestimonial(id, patch) {
  return http.put(`/admin/testimonials/${id}`, patch, { auth: true });
}

export async function deleteTestimonial(id) {
  return http.delete(`/admin/testimonials/${id}`, { auth: true });
}
