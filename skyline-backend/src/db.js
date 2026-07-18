import { MongoClient } from 'mongodb';
import { config } from './config.js';

let client;
let db;

export async function connectDb() {
  if (db) return db;
  client = new MongoClient(config.mongoUri);
  await client.connect();
  db = client.db(config.mongoDb);

  // Helpful indexes — safe to run every boot (no-ops if they already exist).
  await Promise.all([
    db.collection('services').createIndex({ slug: 1 }, { unique: true }),
    db.collection('portfolioItems').createIndex({ slug: 1 }, { unique: true }),
    db.collection('portfolioItems').createIndex({ category: 1 }),
    db.collection('users').createIndex({ email: 1 }, { unique: true }),
    db.collection('messages').createIndex({ createdAt: -1 })
  ]);

  return db;
}

export async function closeDb() {
  if (client) await client.close();
}
