import { db } from '../db/db.js';

try {
// assuming script is being run with absolute path to seed from server e.g. node utils/seed.js
    const crimes = csvtojson.fieldDelimiter(',').getJsonFromCsv('data/montreal_crime_data.csv');
    await db.connect('cluster520web2025');
    await db.setCollection(records);
    const num = await db.createMany(records);
    console.log(`Inserted ${num} crime record(s)`);
} catch (e) {
    console.error(`Could not seed ${e}`);
} finally {
    if (db) {
        db.close();
    }
    process.exit();
}