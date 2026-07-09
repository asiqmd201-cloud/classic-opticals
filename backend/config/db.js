import mongoose from "mongoose";

// Connects to MongoDB using the URI from environment variables.
// Fails fast with a clear error if the connection cannot be established,
// so misconfiguration is obvious immediately rather than surfacing later.
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
