import { db } from '../db/db.js';
import csvtojson from 'convert-csv-to-json';

try {
    // assuming script is being run with relative path to seed.js from within server directory e.g. node utils/seed.js
    const crimes = csvtojson.fieldDelimiter(',').getJsonFromCsv('data/montreal_crime_data.csv');
    await db.connect('cluster520web2025');
    await db.setCollection('crimes');
    const num = await db.insertMany(crimes);
    console.log(`Inserted ${num} crime record(s)`);
} catch (e) {
    console.error(`Could not seed ${e}`);
} finally {
    if (db) {
        db.close();
    }
    process.exit();
}