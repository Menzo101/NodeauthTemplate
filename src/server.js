import dotenv from "dotenv";
import cors from "cors";


// Load environment variables
dotenv.config();

import cookieParser from "cookie-parser";

import express from "express";
import mongoose from "mongoose";

// import the routes
import authRoutes from "./routers/authRouters.js";

const app = express();

// database connection;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

connectDB();

// middlewares
app.use(express.json());
app.use(cookieParser());
app.use(cors())

app.use("/api/v1/auth", authRoutes);
app.listen(5000, () => {
  console.log("server is running on port 5000");
});

