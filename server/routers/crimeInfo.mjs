import {  Router } from 'express';
import { db } from '../db/db.js';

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

export default crimeInfoRouter;