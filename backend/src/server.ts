import app from './app';
import mongoose from 'mongoose';
import logger from './utils/logger';

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/cloudvault_x';

async function startServer() {
  try {
    await mongoose.connect(MONGO_URI);
    logger.info('Connected to MongoDB database successfully.');

    app.listen(PORT, () => {
      logger.info(`CLOUDVAULT X Server listening on port ${PORT}`);
    });
  } catch (error) {
    logger.warn('Failed to connect to MongoDB directly. Starting server in standalone mock fallback mode...', { error });
    app.listen(PORT, () => {
      logger.info(`CLOUDVAULT X Server running on port ${PORT} (Standalone fallback mode active)`);
    });
  }
}

startServer();
