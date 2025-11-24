/* eslint max-len: "off" */
import { Router } from 'express';
import { ObjectId } from 'mongodb';
import { db } from '../db/db.js';
import { parseQueryParams } from '../utils/validator.js';
import { cache, checkCache } from '../utils/server-cache.mjs';
import setHeader from '../utils/client-cache.mjs';

const crimeInfoRouter = Router();

/**
 * @swagger
 * /api/v1/crimes/stats:
 *   get:
 *     summary: Retrieve aggregated crime statistics
 *     description: >
 *       Returns aggregated crime statistics grouped by a specified field (e.g., city, year, category).
 *       Supports filtering using `condition`, and pagination via `limit` and `offset`.
 *
 *       Conditions must be **semicolon-separated** and follow the format:
 *       `field:value;field:value`
 *
 *       Example:
 *       `condition=year:2021;city:MONTREAL`
 *     tags:
 *       - Crimes
 *     parameters:
 *       - in: query
 *         name: operation
 *         schema:
 *           type: string
 *           enum: [count]
 *         required: true
 *         description: The aggregation operation to perform. Currently only 'count' is supported.
 *         example: count
 *
 *       - in: query
 *         name: groupByField
 *         schema:
 *           type: string
 *           enum: [category, year, neighbourhood, city, postal_code]
 *         required: true
 *         description: The field to group the statistics by.
 *         example: city
 *
 *       - in: query
 *         name: condition
 *         schema:
 *           type: string
 *         required: false
 *         description: >
 *           Optional filter expression where each condition is separated by semicolons (`;`).
 *           Format: `field:value;field:value`
 *
 *           Allowed fields: category, year, neighbourhood, city, postal_code.
 *
 *           Example: `year:2021;city:MONTREAL`
 *         example: "year:2021;city:MONTREAL"
 *
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: Pagination limit. Defaults to 250.
 *         example: 10
 *
 *       - in: query
 *         name: offset
 *         schema:
 *           type: integer
 *           minimum: 0
 *         description: Pagination offset. Defaults to 0.
 *         example: 20
 *
 *     responses:
 *       '200':
 *         description: A successful response containing grouped statistics.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                   description: Total groups found (ignoring pagination).
 *                   example: 12
 *                 offset:
 *                   type: integer
 *                   example: 0
 *                 limit:
 *                   type: integer
 *                   example: 250
 *                 stats:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         description: Grouped field value.
 *                         example: MONTREAL
 *                       count:
 *                         type: integer
 *                         description: Number of crimes in this group.
 *                         example: 50
 *
 *       '400':
 *         description: Invalid input parameters provided.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 code:
 *                   type: integer
 *                   example: 400
 *                 message:
 *                   type: string
 *                   enum: [Invalid operation, Invalid field]
 *                   example: Invalid field
 *
 *       '500':
 *         description: Internal Server Error.
 */
crimeInfoRouter.get('/stats', checkCache, async (req, res, next) => {
  const SEPARATOR = ';';
  const ALLOWED_OPERATIONS = ['count'];
  const ALLOWED_FIELDS = [
    'category',
    'year',
    'neighbourhood',
    'city',
    'postal_code',
  ];
  try {
    const operation = parseQueryParams(req.query.operation);
    const groupByField = parseQueryParams(decodeURI(req.query.groupByField));
    const conditionParams = parseQueryParams(decodeURI(req.query.condition));

    const conditionToMatch = (conditionParams || '').
      split(SEPARATOR).
      map(param => {
        const [field, value] = param.split(':').map(str => str.trim());
        return { field, value: isNaN(value) ? value : Number(value) };
      }).
      filter(({ field, value }) => value && ALLOWED_FIELDS.includes(field));

    const limit = req.query.limit ? parseInt(req.query.limit, 10) : 250;
    const offset = req.query.offset ? parseInt(req.query.offset, 10) : 0;

    if (!ALLOWED_OPERATIONS.includes(operation)) {
      return res.status(400).json({ code: 400, message: 'Invalid operation' });
    }

    if (!ALLOWED_FIELDS.includes(groupByField)) {
      return res.status(400).json({ code: 400, message: 'Invalid field' });
    }

    const stats = await db.aggregate(groupByField, operation, conditionToMatch, limit, offset);
    
    const response = {
      total: stats.total,
      offset: stats.offset,
      limit: stats.limit,
      stats: stats.data,
    };

    cache.set(req.cacheKey, response);
    setHeader(res, 31536000, response);
    res.json(response);
  } catch (e) {
    next(e);
  }
});

/**
 * @swagger
 * /api/v1/crimes/{id}:
 *   get:
 *     summary: Retrieve a single crime by ID
 *     description: Returns the crime document with the specified MongoDB ObjectId.
 *     tags:
 *       - Crimes
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The MongoDB ObjectId of the crime.
 *         example: 69127438434eedc5f16e9fd0
 *     responses:
 *       '200':
 *         description: Crime document found successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 crime:
 *                   type: object
 *                   description: The crime document.
 *       '400':
 *         description: Invalid ID format.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 code:
 *                   type: integer
 *                   example: 400
 *                 message:
 *                   type: string
 *                   example: Invalid ID format
 *       '404':
 *         description: Crime not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 code:
 *                   type: integer
 *                   example: 404
 *                 message:
 *                   type: string
 *                   example: Crime with id 650c5b2f3c4a2a1b6d5f8e3a not found
 */
crimeInfoRouter.get('/:id', checkCache, async (req, res, next) => {
  try {
    const id = parseQueryParams(req.params.id);

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ code: 400, message: 'Invalid ID format' });
    }

    const queryId = new ObjectId(id);
    const crime = await db.findOne('_id', queryId);


    if (!crime) {
      return res.
        status(404).
        json({ code: 404, message: `Crime with id ${id} not found` });
    }

    const response = {
      crime: crime,
    };

    cache.set(req.cacheKey, response);
    setHeader(res, 31536000, response);
    res.json(response);
  } catch (e) {
    next(e);
  }
});

/**
 * @swagger
 * /api/v1/crimes:
 *   get:
 *     summary: Retrieve a list of crimes
 *     description: Returns a paginated list of crimes with optional sorting.
 *     tags:
 *       - Crimes
 *     parameters:
 *       - in: query
 *         name: sort
 *         schema:
 *           type: string
 *         description: >
 *           Semicolon-separated list of fields to sort by, with optional order.
 *           
 *           Format: `field:asc|desc`
 *           
 *           Multiple fields: `field1:asc;field2:desc`
 *           
 *           Allowed fields: `_id`, `city`, `neighbourhood`, `latitude`, `longitude`.
 *         example: "city:asc;neighbourhood:desc"
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: "Maximum number of results to return (pagination limit). Defaults to 250."
 *         example: 50
 *       - in: query
 *         name: offset
 *         schema:
 *           type: integer
 *           minimum: 0
 *         description: "Number of results to skip (pagination offset). Defaults to 0."
 *         example: 0
 *     responses:
 *       '200':
 *         description: A successful response containing paginated crime data.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 total:
 *                   type: integer
 *                   description: "Total number of crime records."
 *                   example: 500
 *                 offset:
 *                   type: integer
 *                   description: "Offset used for pagination."
 *                   example: 0
 *                 limit:
 *                   type: integer
 *                   description: "Limit used for pagination."
 *                   example: 50
 *                 crimes:
 *                   type: array
 *                   description: "Array of crime documents."
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         description: "The MongoDB ObjectId of the crime."
 *                         example: "650c5b2f3c4a2a1b6d5f8e3a"
 *                       city:
 *                         type: string
 *                         description: "The city where the crime occurred."
 *                         example: "MONTREAL"
 *                       neighbourhood:
 *                         type: string
 *                         description: "The neighbourhood where the crime occurred."
 *                         example: "LASSALLE"
 *                       latitude:
 *                         type: number
 *                         format: float
 *                         description: "Latitude of the crime location."
 *                         example: 45.504
 *                       longitude:
 *                         type: number
 *                         format: float
 *                         description: "Longitude of the crime location."
 *                         example: -73.585
 *       '500':
 *         description: Internal server error.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 code:
 *                   type: integer
 *                   example: 500
 *                 message:
 *                   type: string
 *                   example: "Internal Server Error"
 */
crimeInfoRouter.get('/', checkCache, async (req, res, next) => {
  const SEPARATOR = ';';
  const ALLOWED_FIELDS = ['_id', 'city', 'neighbourhood', 'latitude', 'longitude'];
  try {
    const sortParams = parseQueryParams(req.query.sort);
    let fieldsToSort = [];

    if (sortParams) {
      fieldsToSort = sortParams.split(SEPARATOR).map((param) => {
        const [field, order] = param.split(':').map((str) => str.trim());
        return { field, asc: order !== 'desc' };
      });
    }

    fieldsToSort = fieldsToSort.filter(param => ALLOWED_FIELDS.includes(param.field));

    const limit = req.query.limit ? parseInt(req.query.limit, 10) : 250;
    const offset = req.query.offset ? parseInt(req.query.offset, 10) : 0;

    const crimes = await db.selectMany(
      ['_id', 'category', 'date', 'year', 'city', 'neighbourhood', 'postal_code', 'latitude', 'longitude'], true, 
      fieldsToSort, 
      limit, offset
    );

    const response = {
      total: crimes.total,
      offset: crimes.offset,
      limit: crimes.limit,
      crimes: crimes.data
    };
    
    cache.set(req.cacheKey, response);
    setHeader(res, 31536000, response);
    res.json(response);

  } catch (e) {
    next(e);
  }
});

/**
 * @swagger
 * /api/v1/crimes/neighbourhood/{neighbourhood}:
 *   get:
 *     summary: Retrieve a list of crimes by neighbourhood
 *     description: Returns the crime documents within the specified MongoDB neighbourhood.
 *     tags:
 *       - Crimes
 *     parameters:
 *       - in: path
 *         name: neighbourhood
 *         required: true
 *         schema:
 *           type: string
 *         description: The MongoDB neighbourhood.
 *         example: Anjou
 *     responses:
 *       '200':
 *         description: Crime documents found successfully.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 crimes:
 *                   type: object
 *                   description: The crime document.
 *       '404':
 *         description: Crime not found.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 code:
 *                   type: integer
 *                   example: 404
 *                 message:
 *                   type: string
 *                   example: Crime in neighbourhood Anjou not found
 */
crimeInfoRouter.get('/neighbourhood/:neighbourhood', checkCache, async (req, res, next) => {
  try {
    
    const neighbourhood = decodeURI(req.params.neighbourhood);
    const crimes = await db.findMany(
      'neighbourhood', neighbourhood
    );

    const response = {
      crimes: crimes.data
    };
    
    if (response.crimes.length === 0) {
      return res.
        status(404).
        json({ code: 404, message: `Crime in neighbourhood ${neighbourhood} not found` });
    }

    cache.set(req.cacheKey, response);
    res.json(response);

  } catch (e) {
    next(e);
  }
});

export default crimeInfoRouter;
