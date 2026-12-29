import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
dotenv.config();


const port = process.env.PORT || 8002;
const app = express();




app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello from project service" });
});
app.listen(port, async() => {
  console.log(`Project service Started at ${port}`);
   await connectDb();
});