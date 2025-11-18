import NodeCache from 'node-cache';

// Memory cache tutorial
/*eslint-disable-next-line max-len */
// https://medium.com/@devharshgupta.com/building-and-implementing-in-memory-cache-in-node-js-using-express-for-optimized-performance-85c41d915a03

// Caching for 12 hours
export const cache = new NodeCache({ stdTTL: 43200, checkperiod: 43200 });

export const checkCache = (req, res, next) => {
  const key = generateCacheKey(req);

  const cachedData = cache.get(key);
  if (cachedData) {
    /*eslint-disable-next-line no-console */
    console.log(`Cache hit for key: ${key}`);
    return res.status(200).json(cachedData);
  }
  /*eslint-disable-next-line no-console */
  console.log(`Cache miss for key: ${key}`);
  req.cacheKey = key;

  next();
};

function generateCacheKey(req) {
  const SEPARATOR = ';';

  const path = req.route?.path || req.path;

  if (path === '/:id') {
    return `id|${req.params.id}`;
  }

  // Trimming and filtering by boolean to ensure 
  // that strings are valid
  if (path === '/stats') {
    const parsedCondition = parseParams(req.query.condition, SEPARATOR);

    return [
      'stats',
      req.query.operation || '',
      req.query.groupByField || '',
      parsedCondition,
      req.query.limit || '',
      req.query.offset || ''
    ].join('|');
  }

  if (path === '/') {
    const parsedSort = parseParams(req.query.sort, SEPARATOR);

    return [
      'list',
      parsedSort,
      req.query.limit || '',
      req.query.offset || ''
    ].join('|');
  }

  return `misc|${req.originalUrl}`;
}

function parseParams(params, separator) {
  if (typeof params === 'string') {
    return params.
      split(separator).
      map(str => str.trim()).
      filter(Boolean).
      sort().
      join(separator);
  }
  return '';
}