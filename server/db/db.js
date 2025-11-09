import { MongoClient, ServerApiVersion } from 'mongodb';
import process from 'node:process';
import path from 'path';

// https://www.sonarsource.com/blog/dirname-node-js-es-modules/
const envPath = path.resolve(import.meta.dirname, '../../.env');
if (process.env.NODE_ENV !== 'test') {
  process.loadEnvFile(envPath);
}
const dbUrl = process.env.ATLAS_URI;

let instance = null;

class DB {
  // returns new DB instance with null instance fields if not already created,
  // returns old instance if it has been
  constructor() {
    if (!instance) {
      instance = this;
      this.mongoClient = null;
      this.db = null;
      this.collection = null;
    }
    return instance;
  }

  // early returns if DB instance connection already exists, creates a new connection if it doesn't
  async connect(dbName) {
    if (instance.db) {
      return;
    }
    // initialize mongoClient
    this.mongoClient = new MongoClient(dbUrl, {
      serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
      },
    });

    // connect mongoClient to database
    await instance.mongoClient.connect();
    instance.db = await instance.mongoClient.db(dbName);

    // ping to confirm successful connection
    await instance.mongoClient.db(dbName).command({ ping: 1 });
    /* eslint-disable-next-line no-console */
    console.log(
      `Successfully connected client ${instance.mongoClient} to MongoDB database ${dbName}!`
    );
  }

  // close current db connection
  async close() {
    await instance.mongoClient.close();
    this.db = null;
    this.collection = null;
    /* eslint-disable-next-line no-console */
    console.log(
      `Successfully disconnected client ${instance.mongoClient} from MongoDB database ${dbName}!`
    );
  }

  // create new collection
  async createCollection(collectionName) {
    await db.createCollection(collectionName);
  }

  // sets current collection in the db
  async setCollection(collectionName) {
    instance.collection = await instance.db.collection(collectionName);
  }

  // https://stackoverflow.com/questions/52759516/typeerror-cannot-read-property-drop-of-undefined
  // drops current collection from the db
  async dropCollection(collectionName) {
    await instance.db.dropCollection(collectionName);
  }

  // inserts specified record into the current collection
  async insertOne(record) {
    return await instance.collection.insertOne(record);
  }

  // inserts specified records into the current collection
  async insertMany(records) {
    return await instance.collection.insertMany(records);
  }

  // deletes specified record from the db
  async deleteOne(record) {
    return await instance.collection.deleteOne(record);
  }

  // deletes specified records from the db
  async deleteMany(records) {
    return await instance.collection.deleteMany(records);
  }

  // returns single record that matches the condition
  async findOne(field, value) {
    const condition = {};
    condition[field] = value;
    return await instance.collection.findOne(condition);
  }

  // returns array of all records that match the condition
  async findMany(field, value) {
    const condition = {};
    condition[field] = value;
    return await instance.collection.find(condition);
  }

  // returns array of all records with only requested fields
  async selectMany(fields, isIncluded) {
    const projection = this.getProjection(fields, isIncluded);
    return await instance.collection.find().project(projection).toArray();
  }

  // helper method to build projection from array of fields
  getProjection(fields, isIncluded) {
    const projection = {};
    fields.map((field) => {
      /* eslint-disable-next-line max-len */
      // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator
      projection[field] = isIncluded ? 1 : 0;
    });
    return projection;
  }
  /* MongoDB sorting rules*/
  // { $sort: { <field1>: <sort order>, <field2>: <sort order> ... } }
  // 1 = ascending, -1 = descending
  // sort on maximum of 32 keys
  // sorting on the same keys will cause errors
  // sort by id ascending by default

  //TODO: Ensure id is not specified as param
  //TODO: Remove duplicate params, keep the first one
  //TODO: Ensure that there are no more than 32 params
}

export const db = new DB();
