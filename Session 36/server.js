import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import morgan from "morgan";
import fs from "fs";
const app = express();

if (!fs.existsSync("./logs")) {
  fs.mkdirSync("./logs");
}
const accessLogStream = fs.createWriteStream("./logs/acess.log", {
  flags: "a",
});
app.use(
  morgan("combined", {
    stream: accessLogStream,
  }),
);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  message: "Too many requests",

  skip: (req) => {
    return req.ip !== "328.3424.423432";
  },
});

const loggingMiddleware = (req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  console.log("IP Address", req.ip);

  next();
};

app.use(loggingMiddleware);

app.get("/users", (req, res) => {
  console.log("Users API called");

  res.json({
    message: "Users fetched successfully",
  });
});

app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.status(200).json(students);
});

app.listen(3000, () => {
  console.log("server started");
});

app.use(
  cors({
    origin: "https://mywebsite.com",
  }),
);

app.use(limiter);
// Step 1: Global Middleware
// app.use(express.json());

// app.use((req, res, next) => {
//   console.log("Request", req.method, req.url);
//   next();
// });

// // Step 2: Authentication Middleware

// const authMiddleware = (req, res, next) => {
//   const token = req.headers.authorization;
//   if (!token) {
//     return res.status(401).json({
//       message: "Token missing",
//     });
//   }
//   next();
// };

// // Step 3: Controller
// const getUsers = (req, res) => {
//   res.status(200).json({
//     success: true,
//     users: ["Rahul", "Aman", "Nandini"],
//   });
// };

// // Step 4: Route

// app.get("/users", authMiddleware, getUsers);

// app.get("/", (req, res, next) => {
//   res.json({
//     success: true,
//   });
// //   next();
// });
// // step 5:Server
// app.listen(3000, () => {
//   console.log("Server started");
// });

// app.use((req, res, next) => {
//   console.log("Middleware executed");
// //   next();
// });

// app.get("/", (req, res) => {
//   res.send("Home Page");
// });

// app.listen(3000, ()=>{
//     console.log("Server started");

// });
