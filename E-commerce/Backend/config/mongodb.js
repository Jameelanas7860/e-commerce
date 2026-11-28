import mongoose from "mongoose";

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  try {
    mongoose.connection.on("connected", () => {
      console.log("MongoDB is connected");
    });

    await mongoose.connect(process.env.MONGODB_URI);
  } catch (error) {
    console.log("MongoDB connection failed:", error.message);
    throw error;
  }
};

export default connectDB;
