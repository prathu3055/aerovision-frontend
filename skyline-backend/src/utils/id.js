// Same id shape the frontend's mock DB was already generating
// (e.g. "svc-l3x9a1-4f9k2"), so nothing about the data looks different
// once it's coming from the real API.
export function makeId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
