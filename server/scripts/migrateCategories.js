import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Category from '../models/Category.js';

dotenv.config();

const migrateCategories = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    // Read raw transaction documents (bypass Mongoose schema casting)
    const transactions = await mongoose.connection
      .collection('transactions')
      .find({})
      .toArray();

    let migrated = 0;
    let skipped = 0;

    for (const transaction of transactions) {
      if (mongoose.Types.ObjectId.isValid(transaction.category) &&
          transaction.category instanceof mongoose.Types.ObjectId) {
        skipped++;
        continue;
      }

      const category = await Category.findOne({
        user: transaction.user,
        name: transaction.category,
        type: transaction.type
      });

      if (!category) {
        console.log('Category not found:', transaction.category);
        skipped++;
        continue;
      }

      await mongoose.connection.collection('transactions').updateOne(
        { _id: transaction._id },
        { $set: { category: category._id } }
      );

      migrated++;
    }

    console.log('Migration completed');
    console.log('Migrated:', migrated);
    console.log('Skipped:', skipped);

  } catch (error) {
    console.error('Migration failed:', error.message);
  } finally {
    await mongoose.disconnect();
  }
};

migrateCategories();