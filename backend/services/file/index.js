import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
dotenv.config();
import fileRoutes from "./routes/file.routes.js";



const port = process.env.PORT || 8003;
const app = express();

// 1. Parse JSON and URL-encoded bodies BEFORE defining routes
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/", fileRoutes);

app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello from project service" });
});
app.listen(port, async() => {
  console.log(`File service Started at ${port}`);
   await connectDb();
});