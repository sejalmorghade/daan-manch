const app = require('./app');
const connectDB = require('./config/db');
const env = require('./config/environment');
const { ensureUploadDirs } = require('./utils/fileHelper');
const { startSchedulers } = require('./services/reminderService');

const startServer = async () => {
  try {
    ensureUploadDirs();
    await connectDB();
    startSchedulers();

    app.listen(env.port, () => {
      console.log(`Daan Manch backend running on port ${env.port} (${env.nodeEnv})`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
};

startServer();
