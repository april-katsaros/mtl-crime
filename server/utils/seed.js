import { db } from '../db/db.js';
// https://www.npmjs.com/package/csvtojson
import csvtojson from 'convert-csv-to-json';
import path from 'path';

const collectionName = 'crimes';

try {
  await db.connect('cluster520web2025');
  // set collection once to be able to drop if if it's already populated
  await db.setCollection(collectionName);
  if (db.collection.countDocuments() !== 0) {
    // must drop it if it's populated to avoiding appending the same data multiple times
    await db.dropCollection();
  }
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
