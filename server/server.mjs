import express from 'express';
import compression from 'compression';
import crimeInfoRouter from './routers/crimeInfo.mjs';
import { db } from './db/db.js';

const API_VERSION = '/api/v1';
if (process.env.NODE_ENV !== 'test' ) {
  await db.connect('cluster520web2025');
  await db.setCollection('crimes');
}

const app = express();

app.use(compression());

app.use(express.static('../client/dist'));

app.use(`${API_VERSION}/crimes`, crimeInfoRouter);

app.use((req, res) => {
  res.status(404).json({code: 404, message: 'Not Found'});
});

/* eslint-disable-next-line no-unused-vars */
app.use((err, req, res, next) => {
  console.error(err.message);
  console.error(err.stack);
  res.status(500).json({code: 500, message: err.message});
});

export default app;