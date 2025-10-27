export function parseQueryParams(query) {
  return query.toLowerCase().replace(/[^a-z0-9]/g, '');
}