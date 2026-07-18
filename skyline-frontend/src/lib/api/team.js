import { http } from './http.js';

/**
 * Backend routes:
 *   GET    /api/team
 *   POST   /api/admin/team          (auth required)
 *   PUT    /api/admin/team/:id      (auth required)
 *   DELETE /api/admin/team/:id      (auth required)
 */

export async function getTeamMembers() {
  return http.get('/team');
}

export async function createTeamMember(data) {
  return http.post('/admin/team', data, { auth: true });
}

export async function updateTeamMember(id, patch) {
  return http.put(`/admin/team/${id}`, patch, { auth: true });
}

export async function deleteTeamMember(id) {
  return http.delete(`/admin/team/${id}`, { auth: true });
}
