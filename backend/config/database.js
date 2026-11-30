const { MongoClient } = require('mongodb');

let client;
let database;

async function connectDB() {
  try {
    if (database) {
      return database;
    }

    if (!process.env.MONGODB_URI) {
      throw new Error('MONGODB_URI is missing from .env file');
    }

    client = new MongoClient(process.env.MONGODB_URI);

    await client.connect();

    database = client.db(
      process.env.MONGODB_DB_NAME || 'cropsaathi'
    );

    await database.command({ ping: 1 });

    console.log('MongoDB Atlas Connected Successfully!');

    return database;

  } catch (error) {
    if (client) {
      await client.close().catch(() => {});
      client = null;
    }

    database = null;

    console.error('MongoDB Connection Failed:', error.message);

    throw error;
  }
}

function getDB() {
  if (!database) {
    throw new Error('MongoDB is not connected. Call connectDB() first.');
  }

  return database;
}

module.exports = {
  connectDB,
  getDB
};