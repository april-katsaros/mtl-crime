import { MongoClient, ServerApiVersion } from 'mongodb';
import process from 'node:process';
import path from 'path';
import { parseQueryParams, toTitleCase } from '../utils/validator.js';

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

  /**
   * returns array of all records that match the condition
   * @param {Array[Object]} fields - array of objects with field name and value to match
   * @param {Array[string]} projectionFields - array of field names
   * @param {Array[Boolean] | Boolean} areFieldsIncluded - array of booleans or single boolean
   * specifying whether field is included in the response
   * @param {Array[Object]} fieldsToSort - array of objects with field name and sort order
   * { field: <field name>, asc: <true = ascending, false = descending> }
   * @param {Number} limit - maximum number of records to return
   * @param {Number} offset - number of records to skip
   * @returns  {Array[Object]} - array of all records 
   * that match the condition, 
   * sorted by specified fields
   */
  // https://www.mongodb.com/docs/manual/reference/collation/
  async findMany(
    fields, 
    projectionFields, areFieldsIncluded, 
    fieldsToSort = [], 
    limit = 250, offset = 0) {
    limit = Math.max(1, Math.min(Math.abs(limit), 250));
    offset = Math.max(Math.abs(offset), 0);

    const condition = this.buildConditions(fields);
    const projection = this.getProjection(projectionFields, areFieldsIncluded);
    const sort = this.buildSort(fieldsToSort);

    const totalCount = 10;
    const result = await instance.collection.
      find(condition).
      sort(sort).
      collation({ locale: 'en', strength: 1 }).
      project(projection).
      skip(offset).
      limit(limit).
      toArray();

    return {
      total: totalCount,
      offset: offset,
      limit: limit,
      data: result
    };
  }

  /**
   * returns array of all records with only requested fields
   * @param {Array[string]} fields - array of field names to be included or excluded
   * @param {Array[boolean] | boolean} isIncluded - array of booleans or single boolean 
   * to specify whether field is included or not
   * @param {Array[Object<string, boolean>]} fieldsToSort - array of objects 
   * with field name and sort order
   * @param {Number} limit - maximum number of records to return
   * @param {Number} offset - number of records to skip
   * @returns {Array[Object]}
   */
  // https://www.mongodb.com/docs/manual/reference/collation/
  async selectMany(fields, isIncluded, fieldsToSort = [], limit = 250, offset = 0) {
    limit = Math.max(1, Math.min(Math.abs(limit), 250));
    offset = Math.max(Math.abs(offset), 0);

    const projection = this.getProjection(fields, isIncluded);
    const sort = this.buildSort(fieldsToSort);

    const totalCount = await instance.collection.countDocuments();
    const result = await instance.collection.
      find().
      sort(sort).
      collation({ locale: 'en', strength: 1 }).
      project(projection).
      skip(offset).
      limit(limit).
      toArray();

    return {
      total: totalCount,
      offset: offset,
      limit: limit,
      data: result
    };
  }

  /**
   * helper method to build projection from array of fields
   * @param {Array[string]} fields - array of field names 
   * @param {Array[boolean] | boolean} isIncluded - array of booleans or single boolean 
   * to specify whether field is included or not 
   * @param {Number} limit - maximum number of records to return
   * @param {Number} offset - number of records to skip
   * @returns {Object} - projection 
   * 
   * @example
   * // Use Case 1: Global Inclusion
   * // fields: ['name', 'age'], isIncluded: true
   * // returns: { name: 1, age: 1 }
   *
   * @example
   * // Use Case 2: Per-Field Inclusion/Exclusion
   * // fields: ['name', 'age', 'status'], isIncluded: [true, false, true]
   * // returns: { name: 1, age: 0, status: 1 }
   * 
   * @example
   * // Use Case 3: Partial Inclusion/Exclusion
   * // fields: ['name', 'age', 'status'], isIncluded: [true]
   * // returns: { name: 1, age: 0, status: 0 }
   */
  getProjection(fields, isIncluded) {
    const projection = {};

    fields.forEach((field, index) => {
    // If isIncluded is an array, pick the corresponding value for this index
    // Otherwise, treat it as a single boolean for all fields
    /* eslint-disable-next-line max-len */
    // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator
      const includeFlag = Array.isArray(isIncluded)
        ? isIncluded[index]
        : isIncluded;

      projection[field] = includeFlag ? 1 : 0;
    });

    return projection;
  }

  /**
   * Selects fields and sorts by specified fields
   * Sorted by id in ascending order by default
   * Duplicate fields are removed, first fields take precedence
   * Truncates arr to 32 elements
   * @param {Array} fields - array of field names to be included or excluded
   * @param {Boolean} areFieldsIncluded  - true = include, false = exclude
   * @param {Array[Object]} fieldsToSort - object of fields to sort by
   * { field: <field name>, asc: <true = ascending, false = descending> }
   * @param {Number} limit - maximum number of records to return
   * @param {Number} offset - number of records to skip
   * @returns {Array}
   */
  //https://www.mongodb.com/docs/manual/reference/collation/
  async sortMany(fields, areFieldsIncluded, fieldsToSort, limit = 250, offset = 0) {
    limit = Math.max(1, Math.min(Math.abs(limit), 250));
    offset = Math.max(Math.abs(offset), 0);

    const projection = this.getProjection(fields, areFieldsIncluded);
    const mongoSafeSortFields = this.buildSort(fieldsToSort);

    const totalCount = await instance.collection.countDocuments();
    const result = await instance.collection.
      find().
      sort(mongoSafeSortFields).
      collation({ locale: 'en', strength: 1 }).
      project(projection).
      skip(offset).
      limit(limit).
      toArray();

    return {
      total: totalCount,
      offset: offset,
      limit: limit,
      data: result
    };
  }
  
  /**
   * Converts an array of objects to a mongo safe sort object
   * @param {Array[Object]} fieldsToSort - object of fields to sort by
   * { field: <field name>, asc: <true = ascending, false = descending> }
   * @returns {Object} - { <field>: <sort order> }
   */
  buildSort(fieldsToSort = []) {
    const uniqueSortFields = fieldsToSort.filter((curr, index, arr) => {
      /* Keeps the first occurrence of each field */
      /* Filters out duplicates */
      /* Find index, because it compares by condition on complex types */
      return index === arr.findIndex((item) => item.field === curr.field);
    }).filter((curr) => {
      /* Filters out _id field */
      return curr.field !== '_id';
    })
    ;
    uniqueSortFields.push({ field: '_id', asc: true });

    /* Truncates arr to 32 elements */
    if (uniqueSortFields.length > 32) {
      /* eslint-disable-next-line no-console */
      console.log('Truncating sort fields to 32');
      uniqueSortFields.length = 32;
    }

    /* Maps arr to arr of { <field>: <sort order> } */
    /* e.g. { name: 1 }  or { name: -1 } */
    const mongoFormatFields = uniqueSortFields.map((field) => {
      return { [field.field]: field.asc ? 1 : -1 };
    });

    /* eslint-disable-next-line max-len */
    /* Converts arr of { <field>: <sort order> } to { <field1>: <sort order>, <field2>: <sort order> ... } */
    /* eslint-disable-next-line max-len */
    /* Taken from : https://stackoverflow.com/questions/19874555/how-do-i-convert-array-of-objects-into-one-object-in-javascript */
    const mongoSafeSortFields = mongoFormatFields.reduce((fullObj, curr) => {
      return Object.assign(fullObj, curr);
    }, {});

    return mongoSafeSortFields;
  }
  buildCondition(fields = []) {
    const condition = fields.filter((curr, index, arr) => {
      return index === arr.findIndex((item) => item.field === curr.field);
    }).filter((curr) => {
      return curr.field !== '_id';
    });
    const mongoSafeCondition = condition.reduce((fullObj, curr) => {
      return Object.assign(fullObj, { [curr.field]: curr.value });
    }, {});
    return mongoSafeCondition;
  }
  
  buildConditions(fields = []) {
    //     {
    //     category: { $in: ["ANJOU", "value2"] },
    //      year: { $in: [2020]}
    //     }
    // [
    //   {category: ['ANJOU']},
    //   {year: [2020]}
    // ]
    if (fields.length === 0) return [];
    const conditions = {};
    for (const item of fields) {
      conditions[Object.keys(item)[0]] = {$in: Object.values(item)[0]};
    }
    console.log(conditions);
    return conditions;
  }

  /**
   * Performs an aggregate operation
   * @param {string} groupByField - field to group by 
   * @param {string} operation - operation to perform
   * min, max, avg, sum, count
   * @returns {Array[Object]} 
   */
  async aggregate(groupByField, operation, conditions = [], limit = 250, offset = 0) {
    operation = parseQueryParams(operation.toLowerCase().trim());
    groupByField = parseQueryParams(groupByField.toLowerCase().trim());
    limit = Math.max(1, Math.min(Math.abs(limit), 250));
    offset = Math.max(Math.abs(offset), 0);

    const sort = this.buildSort([{ field: groupByField, asc: true }]);
    const rawCondition = conditions.length ? this.buildCondition(conditions) : null;

    const acceptedOperations = ['count'];
    // I'll keep this structure just in case
    // What if our dataset supports these changes later?

    if (!acceptedOperations.includes(operation)) {
      throw new Error('Invalid operation');
    }
    const aggregateParam = [];
    let aggregateQuery;

    if (operation !== 'count') {
      aggregateQuery = {
        $group: {
          _id: `$${groupByField}`,
          [`${operation}${toTitleCase(groupByField)}`]: {
            [`$${operation}`]: '$incidents'
          }
        }
      };
    } else {
      aggregateQuery = {
        $group: {
          _id: `$${groupByField}`,
          [`${operation}${toTitleCase(groupByField)}`]: {
            $sum: 1
          }
        }
      };
    }
    
    const cleanCondtion = rawCondition ? { $match: rawCondition } : null;
    if (cleanCondtion) aggregateParam.push(cleanCondtion);
    aggregateParam.push(aggregateQuery);
    
    const totalPipeline = [];
    if (cleanCondtion) totalPipeline.push(cleanCondtion);
    totalPipeline.push(aggregateQuery);
    totalPipeline.push({ $count: 'total' });
    const collation = { collation: { locale: 'en', strength: 1 } };

    const totalResult = await instance.collection.aggregate(totalPipeline, collation).toArray();
    const total = totalResult[0] ? totalResult[0].total : 0;
    
    const result = await instance.collection.
      aggregate(aggregateParam, collation).
      sort(sort).
      skip(offset).
      limit(limit).
      toArray();

    return {
      total: total,
      offset: offset,
      limit: limit,
      data: result
    };
  }
}

export const db = new DB();
