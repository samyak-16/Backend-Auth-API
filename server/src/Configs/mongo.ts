import mongoose from 'mongoose';
import { env } from './env.js';

const mongodb = async (): Promise<void> => {
  try {
    const mongoUrl = env.mongoUrl;
    if (!mongoUrl) {
      throw new Error('❌ MONGO_URL is missing in .env file');
    }

    await mongoose.connect(mongoUrl, { dbName: 'localAuth' });
    console.log('✅ Success connecting to MongoDB');
  } catch (error) {
    if (error instanceof Error) {
      console.log('❌ Connecting to MongoDB failed:', error.message);
    } else {
      console.log('❌ Unknown error while connecting to mongoDB:', error);
    }
    process.exit(1);
  }
};

export { mongodb };
