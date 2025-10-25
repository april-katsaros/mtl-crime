import { MongoClient } from 'mongodb';
import process from 'node:process';

process.loadEnvFile();
const dbUrl = process.env.ATLAS_URI;

let instance = null;

class DB {
    constructor() {
        if (!instance) {
            instance = this;
            this.mongoClient = null;
            this.db = null;
            this.collection = null;
        }
        return instance;
    }
}