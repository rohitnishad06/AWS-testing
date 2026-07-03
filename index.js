import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();

const port = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("hello Rohit. this is ci/cd and aws");
});

app.get("/good", (req, res) => {
  res.send("every thing is fine");
});

app.listen(port, () => {
  console.log("server is running");
});
