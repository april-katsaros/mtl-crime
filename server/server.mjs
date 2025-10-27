import express from 'express';
import crimeInfoRouter from './routers/crimeInfo.mjs';
import { db } from './db/db.js';

const API_VERSION = '/v1';
await db.connect('cluster520web2025');
await db.setCollection('crimes');

const app = express();

app.use(express.static('public'));

app.use(`${API_VERSION}/crimes`, crimeInfoRouter);

app.use((req, res) => {
  res.status(404).json({code: 404, message: 'Not Found'});
});

app.use((err, req, res, next) => {
  console.error(err.message);
  console.error(err.stack);
  res.status(500).json({code: 500, message: err.message});
});

// TODO: DELETE THIS
app.listen(3000, () => console.log(`Server listening on port 3000`));

export default app;