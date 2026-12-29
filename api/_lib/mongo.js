import { MongoClient } from 'mongodb';

const DEFAULT_DB_NAME = 'portfolio';

export const isMongoConfigured = () => Boolean(process.env.MONGODB_URI);

const getClientPromise = () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not configured.');
  }

  if (!globalThis._portfolioMongoClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8000,
    });
    globalThis._portfolioMongoClientPromise = client
      .connect()
      .catch((error) => {
        // Clear cached promise so subsequent requests can retry
        globalThis._portfolioMongoClientPromise = undefined;
        throw error;
      });
  }

  return globalThis._portfolioMongoClientPromise;
};

export const getPortfolioCollection = async () => {
  const client = await getClientPromise();
  const dbName = (process.env.MONGODB_DB_NAME || DEFAULT_DB_NAME).trim();
  return client.db(dbName).collection('portfolio');
};
