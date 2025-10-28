import { db } from '../db/db.js';
// https://www.npmjs.com/package/csvtojson
import csvtojson from 'convert-csv-to-json';

const collectionName = 'crimes';

try {
  await db.connect('cluster520web2025');
  // set collection once to be able to drop if if it's already populated
  await db.setCollection(collectionName);
  if (db.collection.countDocuments() !== 0) {
    // must drop it if it's populated to avoiding appending the same data multiple times
    await db.dropCollection();
  }
  // re-set collection
  // await db.setCollection(collectionName);
  // assuming script is being run with relative path to seed.js
  // from within server directory e.g. node utils/seed.js
  const crimes = csvtojson.fieldDelimiter(',').getJsonFromCsv('data/montreal_crime_data.csv');
  const num = await db.insertMany(crimes);
  console.log(`Inserted ${num} crime record(s)`);
} catch (e) {
  console.error(`Could not seed ${e}`);
} finally {
  if (db) {
    db.close();
  }
  process.exit();
<<<<<<< HEAD
}
=======
}
>>>>>>> 27324c741bf5780538d019e8bc1e55bd0a19709a
