import { MongoClient } from "mongodb";
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const PORT = process.env.PORT;

const mongoDB = process.env.MONGO_URL;




// connect to DB

mongoose
  .connect(mongoDB)
  .then(() => {
    console.log("MongoDB connected sucessfully");
    app.listen(PORT, () => {
      console.log(`Server running at port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("MongoDB connection failed", err);
  });

// const client = new MongoClient(url);

// async function connectDB() {
//   try {
//     await client.connect();
//     console.log("Connected to MongoDB");
//     const db = client.db("session");
//     const prodcutsCollection = db.collection("products");
//     const singleResult = await prodcutsCollection.insertOne({
//       name: "Smartphone",
//       price: 25000,
//       category: "Electronics",
//       stock: 100,
//     });
//     console.log("document Inserted");

//     console.log("collection selected");
//   } catch (error) {
//     console.log("Connection failed", error);
//   } finally {
//     await client.close();
//     console.log("Mongodb connection closed");
//   }
// }
// connectDB();
