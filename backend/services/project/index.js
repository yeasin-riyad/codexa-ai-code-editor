import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import router from "./routes/project.routes.js";
dotenv.config();


const port = process.env.PORT || 8002;
const app = express();

// 1. Parse JSON and URL-encoded bodies BEFORE defining routes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



app.use("/",router);
app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello from project service" });
});
app.listen(port, async() => {
  console.log(`Project service Started at ${port}`);
   await connectDb();
});