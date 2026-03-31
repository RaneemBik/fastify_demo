const { MongoClient } = require('mongodb');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const DB_NAME = process.env.DB_NAME || 'school_demo';

async function databasePlugin(fastify) {
  const mongoClient = new MongoClient(MONGODB_URI);
  await mongoClient.connect();

  const db = mongoClient.db(DB_NAME);
  const usersCollection = db.collection('users');

  fastify.decorate('usersCollection', usersCollection);
  fastify.log.info(`Connected to MongoDB database: ${DB_NAME}`);

  fastify.addHook('onClose', async () => {
    await mongoClient.close();
  });
}

module.exports = databasePlugin;
