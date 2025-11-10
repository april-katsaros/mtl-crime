import {  Router } from 'express';
import { ObjectId } from 'mongodb';
import { db } from '../db/db.js';
import { parseQueryParams } from '../utils/validator.js';

const crimeInfoRouter = Router();

crimeInfoRouter.get('/', async (req, res, next) => {
  const ALLOWED_FIELDS = ['_id', 'city', 'neighbourhood', 'latitude', 'longitude'];
  try {
    const sortParams = req.query.sort;
    let fieldsToSort = [];

    if (sortParams) {
      fieldsToSort = sortParams.split(',').map((param) => {
        const [field, order] = param.split(':').map((str) => str.trim());
        return { field, asc: order !== 'desc' };
      });
    }
    fieldsToSort = fieldsToSort.filter(param => ALLOWED_FIELDS.includes(param.field));

    const limit = req.query.limit ? parseInt(req.query.limit, 10) : 250;
    const offset = req.query.offset ? parseInt(req.query.offset, 10) : 0;

    const crimes = await db.selectMany(
      ['_id', 'city', 'neighbourhood', 'latitude', 'longitude'], true, 
      fieldsToSort, 
      limit, offset
    );
    res.json({
      total: crimes.total,
      offset: crimes.offset,
      limit: crimes.limit,
      crimes: crimes.data
    });
  } catch (e) {
    next(e);
  }
});

crimeInfoRouter.get('/:id', async (req, res, next) => {
  try {
    const id = parseQueryParams(req.params.id);

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ code: 400, message: 'Invalid ID format' });
    }

    const queryId = new ObjectId(id);
    const crime = await db.findOne('_id', queryId);

    if (!crime) {
      return res.status(404).json({ code: 404, message: `Crime with id ${id} not found` });
    }

    res.json({'crime': crime});
  } catch (e) {
    next(e);
  }
});

export default crimeInfoRouter;