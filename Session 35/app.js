import express from "express";
import userRoutes from "./routes/userRoutes.js";
const app = express();
app.use(express.json());

app.use("/api/users", userRoutes); // Mounting a Router
app.listen(3000, () => {
  console.log("Server starting");
});

// app.get("/users", (req, res) => {
//   res.send("Fetching all users");
// });
// app.post("/posts", (req, res) => {
//   //   const category = req.query.category;
//   //   const author = req.query.author;
//   //   res.send(`category: ${category}, Author: ${author}`);
//   console.log(req.body);
//   res.send("User received successfully");
// });

// app.post("/users", (req, res) => {
//   res.send("Creating a new User");
// });
// app.put("/users/:id", (req, res) => {
//   res.send(`Updating user with ID ${req.params.id}`);
// });
// app.delete("/users/:id", (req, res) => {
//   res.send(`Deleting user with ID ${req.params.id}`);
// });
app.listen(3000, () => {
  console.log("Server started");
});

// {
//     "name": "Ritik",
//     "age":22
// }
// app.use(express.json())
// req.body
