import express from "express";
import dotenv from "dotenv";
dotenv.config();
import proxy from "express-http-proxy";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import protect from "./middleware/auth.middleware.js";
import { getCurrentUser } from "./controllers/user.controller.js";
import proxyWithHeader from "./utils/proxyWithHeader.js";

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
app.use("/api/project",protect,proxyWithHeader(process.env.PROJECT_SERVICE,{
  proxyReqOptDecorator:(proxyReqOpts,req)=>{
    if(req.user){
      proxyReqOpts.headers[""]

    }
  }
}));
app.use("/api/me",protect,getCurrentUser);


app.get("/", (req, res) => {
  res.status(200).json({ message: "Hello from api Gateway" });
});
app.listen(port, () => {
  console.log(`Api Gateway Started at ${port}`);
});