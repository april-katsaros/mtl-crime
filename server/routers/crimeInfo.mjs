import {  Router } from 'express';
import { ObjectId } from 'mongodb';
import { db } from '../db/db.js';
import { parseQueryParams } from '../utils/validator.js';

const crimeInfoRouter = Router();

// TODO: Implement pagination, 
// cuz no way we're sending 15k records to the client
crimeInfoRouter.get('/', async (req, res, next) => {
  try {
    const crimes = await db.selectMany(
      ['_id', 'city', 'neighbourhood', 'latitude', 'longitude'],
      true
    );
    res.json({'crimes': crimes});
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

crimeInfoRouter.get('/map/year', async (req, res, next) => {
  try {
    const year = decodeURI(req.query.year);
    const crimes = await db.findMany('year', year);

    if (!crimes || !crimes.length > 0) {
      return res.status(404).json({ code: 404, message: `Crimes in year ${year} not found` });
    }

    res.json({'crimes': crimes});
  } catch (e) {
    next(e);
  }
});

export default crimeInfoRouter;