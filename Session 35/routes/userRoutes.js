import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.send("Fetching all users");
});

router.post("/", (req, res) => {
  res.send("Creating a new User");
});

export default router;
