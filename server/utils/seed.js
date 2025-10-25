import { db } from '../db/db.js';

// try {
//     await db.connect('cluster520web2025');
//     await db.setCollection(records);
//     const num = await db.createMany(records);
//     console.log(`Inserted ${num} quotes`);
// } catch (e) {
//     console.error(`Could not seed ${e}`);
// } finally {
//     if (db) {
//         db.close();
//     }
//     process.exit();
// }