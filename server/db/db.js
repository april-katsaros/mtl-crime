import { MongoClient } from 'mongodb';
import process from 'node:process';

process.loadEnvFile();
const dbUrl = process.env.ATLAS_URI;

let instance = null;

class DB {
    
}