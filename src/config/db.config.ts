import mongoose from "mongoose";

const connectDB = async () => {
    const databaseUrl = process.env.DB_URL?.trim();
    if (!databaseUrl) {
        throw new Error("DB_URL is not configured");
    }

    await mongoose.connect(databaseUrl);
    console.log("Database connected successfully");
};

export default connectDB;