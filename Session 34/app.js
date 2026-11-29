import { MongoClient } from "mongodb";

const url = "mongodb://localhost:27017/";

const client = new MongoClient(url);

async function connectDB() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");
    const db = client.db("session");
    const prodcutsCollection = db.collection("products");
    const singleResult = await prodcutsCollection.insertOne({
      name: "Smartphone",
      price: 25000,
      category: "Electronics",
      stock: 100,
    });
    console.log("document Inserted");

    console.log("collection selected");
  } catch (error) {
    console.log("Connection failed", error);
  } finally {
    await client.close();
    console.log("Mongodb connection closed");
  }
}
connectDB();
