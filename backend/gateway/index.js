import express from "express";
import dotenv from "dotenv";
dotenv.config();
import proxy from "express-http-proxy";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";

const port = process.env.PORT || 8000;
const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
);
app.use(morgan("dev"));

app.use(cookieParser());

app.use("/api/auth",proxy(process.env.AUTH_SERVICE));


app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello from api Gateway" });
});
app.listen(port, () => {
  console.log(`Api Gateway Started at ${port}`);
});