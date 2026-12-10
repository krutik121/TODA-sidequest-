import mongoose from 'mongoose';
import { config } from './config.js';

/**
 * Establishes the MongoDB connection using Mongoose.
 */
export async function connectDatabase(): Promise<void> {
  await mongoose.connect(config.mongodbUri);
  console.log(`Connected to MongoDB at ${config.mongodbUri}`);
}

/**
 * Closes the MongoDB connection gracefully.
 */
export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
}
