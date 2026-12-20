import express from "express";
// import jwt from "jsonwebtoken";
// import dotenv from "dotenv";
// import cookieParser from "cookie-parser";
import session from "express-session";
import passport from "./passport-config.js";

// dotenv.config();
const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Session configuration

app.use(
  session({
    secret: "my-secret-key",
    resave: false,
    saveUninitialized: false,
  }),
);

// initialize passport
app.use(passport.initialize());
app.use(passport.session());
// dummy user for demonstration

// const user = {
//   id: 101,
//   email: "ritik@gmail.com",
//   password: "123456",
// };
// Login API
// app.post("/login", (req, res) => {
//   const { email, password } = req.body;

//   // check user creds

//   if (email !== user.email || password !== user.password) {
//     return res.status(401).json({
//       message: "Invalid email or password",
//     });
//   }
//   app.use(cookieParser());
//   // Generate JWT token
//   const token = jwt.sign(
//     { userID: user.id, email: user.email },
//     process.env.JWT_SECRET,
//     { expiresIn: "15m" },
//   );
//   res.cookie("token", token);
//   res.json({
//     message: "Login successful",
//     token,
//   });
// });
// authentication Middleware

app.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/dashboard",
    failureRedirect: "/login",
  }),
);
app.get("/dashboard", (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).send("Please login first");
  }
  res.send(`Welcome ${req.user.username}`);
});
app.get("/login", (req,res)=>{
    res.status(401).send("Login Failed...")
})
// const authenticateToken = (req, res, next) => {
//   const authHeader = req.headers.authorization;
//   // contains : Bearer ryrywyeuyryweu89474
//   if (!authHeader) {
//     return res.status(401).json({
//       message: "Token not provided",
//     });
//   }
//   const token = authHeader.split(" ")[1]; // extracting token from bearer token
//   // authorization: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySUQiOjEwMS_mSvHHgWjUo14h6XvFtoc
//   jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
//     if (err) {
//       return res.status(403).json({
//         message: "Invalid or expired token",
//       });
//     }
//     req.user = decoded;
//     next();
//   });
// };

// app.get("/profile", authenticateToken, (req, res) => {
//   res.json({
//     message: "Welcome to your Profile",
//     user: req.user,
//   });
// });

app.listen(3000, () => {
  console.log("server running on 3000");
});
