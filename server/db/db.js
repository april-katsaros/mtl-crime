import { MongoClient, ServerApiVersion } from 'mongodb';
import process from 'node:process';

process.loadEnvFile();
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
    async connect(dbName, collectionName) {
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

    async close() {
        if (instance.co)
        await instance.mongoClient.close();
        this.db = null;
        this.collection = null;
    }

    // TODO
    async createCollection(collectionName) {
        await db.createCollection(collectionName);
    }

    // TODO
    async setCollection(collectionName) {
        instance.collection = await db.collection(collectionName);
    }
    
    // TODO
    async dropCollection(collectionName) {
        await db.dropCollection(collectionName);
    }

    // TODO
    async insertOne(record) {
        return await instance.collection.insertOne(record)
    }

    // TODO
    async insertMany(records) {
        return await instance.collection.insertMany(records);
    }

    // TODO
    async updateOne() {
        
    }

    // TODO
    async updateMany() {

    }

    // TODO
    async deleteOne() {

    }
    
    // TODO
    async deleteMany() {

    }
    
    // TODO
    async findOne() {

    }
    
    // TODO
    async findMany() {

    }
}

export const db = new DB();