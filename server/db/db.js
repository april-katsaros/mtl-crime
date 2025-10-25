import { MongoClient, ServerApiVersion } from 'mongodb';
import process from 'node:process';

process.loadEnvFile('../.env');
const dbUrl = process.env.ATLAS_URI;

let instance = null;

class DB {
    // returns new DB instance with null instance fields if not already created, returns old instance if it has been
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
            }
        });

        // connect mongoClient to database
        await instance.mongoClient.connect();
        instance.db = await instance.mongoClient.db(dbName);

        // ping to confirm successful connection
        await instance.mongoClient.db(dbName).command({ ping: 1 });
        console.log(`Successfully connected client ${instance.mongoClient} to MongoDB database ${dbName}!`);
    }

    // close current db connection
    async close() {
        await instance.mongoClient.close();
        this.db = null;
        this.collection = null;
        console.log(`Successfully disconnected client ${instance.mongoClient} from MongoDB database ${dbName}!`);
    }

    // create new collection
    async createCollection(collectionName) {
        await db.createCollection(collectionName);
    }

    // sets current collection in the db
    async setCollection(collectionName) {
        instance.collection = await instance.db.collection(collectionName);
    }
    
    // removes collection from the db
    async dropCollection(collectionName) {
        await db.dropCollection(collectionName);
    }

    // inserts specified record into the current collection
    async insertOne(record) {
        return await instance.collection.insertOne(record);
    }

    // inserts specified records into the current collection
    async insertMany(records) {
        return await instance.collection.insertMany(records);
    }

    // TODO
    async updateOne() {
        
    }

    // TODO
    async updateMany() {
    }

    // deletes specified record from the db
    async deleteOne(record) {
        return await instance.collection.deleteOne(record);
    }
    
    // deletes specified records from the db
    async deleteMany(records) {
        return await instance.collection.deleteMany(records);
    }
    
    // TODO
    async findOne() {

    }
    
    // TODO
    async findMany() {

    }
}

export const db = new DB();