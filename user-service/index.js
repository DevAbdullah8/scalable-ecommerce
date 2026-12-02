import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import userRoutes from "./routes/user.js";
dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

// middleware
app.use(express.json());

// routes
app.use("/api/users", userRoutes);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ User Service is Connected to MongoDB");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error(
      "🚫 Failed to connect to Database -> User Service",
      err
    );
  });
