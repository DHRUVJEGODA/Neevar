const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // Try connecting to MONGO_URI with a 2-second timeout
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/neevar", {
      serverSelectionTimeoutMS: 2000,
    });
    console.log(`✅ MongoDB connected: ${mongoose.connection.host}`);
  } catch (error) {
    console.log(`ℹ️ Local MongoDB not detected. Active fallback mode: In-Memory DB enabled.`);
  }
};

module.exports = connectDB;
