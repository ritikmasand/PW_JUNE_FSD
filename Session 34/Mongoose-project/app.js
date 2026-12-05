import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

import userRoutes from "./routes/user.routes.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT;

// Middleware
app.use(express.json());

app.use("/api/users", userRoutes);

// connect to database

mongoose.connect(process.env.MONGO_URL).then(() => {
  console.log("DB connected");

  app.listen(PORT, () => {
    console.log("Server is running");
  });
});
