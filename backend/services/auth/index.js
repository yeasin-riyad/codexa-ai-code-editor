import express from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
import router from './routes/auth.route.js';
dotenv.config();


const port = process.env.PORT || 8001;
const app = express();

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.use("/",router);


app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello from auth service" });
});
app.listen(port, async() => {
  console.log(`Auth service Started at ${port}`);
   await connectDb();
});