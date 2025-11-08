import { db } from '../db/db.js';
// https://www.npmjs.com/package/csvtojson
import csvtojson from 'convert-csv-to-json';
import path from 'path';

const collectionName = 'crimes';

try {
  await db.connect('crimesdb');
  // drops collection if it exists and doesn't throw an error if it doesn't
  await db.dropCollection(collectionName);
  await db.setCollection(collectionName);
  // assuming script is being run with relative path to seed.js
  // from within server directory e.g. node utils/seed.js
  const csvPath = path.resolve(import.meta.dirname, '../data/montreal_crime_data.csv');
  const crimes = csvtojson.fieldDelimiter(',').getJsonFromCsv(csvPath);
  const num = await db.insertMany(crimes);
  /* eslint-disable-next-line no-console */
  console.log(`Inserted ${num} crime record(s)`);
} catch (e) {
  console.error(`Could not seed ${e}`);
} finally {
  if (db) {
    db.close();
  }
  process.exit();
}
