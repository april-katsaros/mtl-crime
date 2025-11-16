export function parseQueryParams(query) {
  if (!query) return '';

  return query.
    toLowerCase().
    replace(/[^a-z0-9_:; \p{L}]/gu, ''); 
}

// function taken from
// https://www.geeksforgeeks.org/javascript/convert-string-to-title-case-in-javascript/
export function toTitleCase(s) {
  return s.toLowerCase().
    split(' ').
    map(word => word.charAt(0).toUpperCase() + word.slice(1)).
    join(' ');
}