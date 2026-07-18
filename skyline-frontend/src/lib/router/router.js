import { writable } from 'svelte/store';

/**
 * Minimal client-side router. No external dependency, so there is nothing
 * to keep in sync with a routing library's API — just a store holding the
 * current path, plus a `navigate()` helper that updates history.
 */
export const currentPath = writable(
  typeof window !== 'undefined' ? window.location.pathname : '/'
);

export function navigate(path) {
  if (typeof window === 'undefined') return;
  if (window.location.pathname !== path) {
    window.history.pushState({}, '', path);
  }
  currentPath.set(path);
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
}

export function replace(path) {
  if (typeof window === 'undefined') return;
  window.history.replaceState({}, '', path);
  currentPath.set(path);
}

if (typeof window !== 'undefined') {
  window.addEventListener('popstate', () => {
    currentPath.set(window.location.pathname);
  });
}

/**
 * Matches a route pattern like "/portfolio/:slug" against an actual path.
 * Returns a params object on match, or null.
 */
export function matchRoute(pattern, actualPath) {
  const patternParts = pattern.split('/').filter(Boolean);
  const actualParts = actualPath.split('/').filter(Boolean);

  if (patternParts.length !== actualParts.length) return null;

  const params = {};
  for (let i = 0; i < patternParts.length; i++) {
    const p = patternParts[i];
    const a = actualParts[i];
    if (p.startsWith(':')) {
      params[p.slice(1)] = decodeURIComponent(a);
    } else if (p !== a) {
      return null;
    }
  }
  return params;
}
