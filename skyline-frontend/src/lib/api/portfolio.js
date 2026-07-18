import { http } from './http.js';

/**
 * Backend routes:
 *   GET    /api/portfolio               (?category=City+Skylines)
 *   GET    /api/portfolio/:slug
 *   POST   /api/admin/portfolio         (auth required)
 *   PUT    /api/admin/portfolio/:id     (auth required)
 *   DELETE /api/admin/portfolio/:id     (auth required)
 */

export async function getPortfolioItems(category) {
  const query = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
  return http.get(`/portfolio${query}`);
}

export async function getFeaturedPortfolioItems() {
  const items = await getPortfolioItems();
  return items.filter((item) => item.featured);
}

export async function getPortfolioItem(slug) {
  try {
    return await http.get(`/portfolio/${encodeURIComponent(slug)}`);
  } catch (err) {
    if (err.status === 404) return null;
    throw err;
  }
}

export async function getPortfolioCategories() {
  const items = await getPortfolioItems();
  return ['All', ...new Set(items.map((item) => item.category))];
}

export async function createPortfolioItem(data) {
  return http.post('/admin/portfolio', data, { auth: true });
}

export async function updatePortfolioItem(id, patch) {
  return http.put(`/admin/portfolio/${id}`, patch, { auth: true });
}

export async function deletePortfolioItem(id) {
  return http.delete(`/admin/portfolio/${id}`, { auth: true });
}
