import { http } from './http.js';

/**
 * Backend routes:
 *   POST   /api/contact                    (public — submits the contact form)
 *   GET    /api/admin/messages             (auth required)
 *   PUT    /api/admin/messages/:id         (auth required — update status)
 *   DELETE /api/admin/messages/:id         (auth required)
 */

export async function submitMessage(data) {
  return http.post('/contact', data);
}

export async function getMessages() {
  return http.get('/admin/messages', { auth: true });
}

export async function updateMessageStatus(id, status) {
  return http.put(`/admin/messages/${id}`, { status }, { auth: true });
}

export async function deleteMessage(id) {
  return http.delete(`/admin/messages/${id}`, { auth: true });
}
