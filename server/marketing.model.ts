import { MongoClient } from 'mongodb';

const url = 'mongodb://localhost:27017';
const dbName = 'marketingDigital';
const collectionName = 'marketingServices';

const client = new MongoClient(url);

export default class MarketingModel {
  async getMarketingServices() {
    try {
      await client.connect();
      const db = client.db(dbName);
      const collection = db.collection(collectionName);
      const marketingServices = await collection.find({}).toArray();
      return marketingServices;
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      await client.close();
    }
  }
}
