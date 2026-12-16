import express from "express";
import dotenv from "dotenv";
import proxy from "express-http-proxy";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import { isAuth } from "./middleware/isAuth.js";
import { getCurrentUser } from "./controllers/user.controller.js";
import { proxyWithHeaders } from "./utils/proxyWithHeaders.js";

dotenv.config();

const app = express();
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));

app.use(morgan("dev"));
app.use(cookieParser());
const port = process.env.PORT;

app.use("/auth", proxy(process.env.AUTH_SERVICE_URL));
app.use("/resume",isAuth,proxyWithHeaders(process.env.RESUME_SERVICE_URL));
app.get("/me", isAuth, getCurrentUser);

app.listen(port, () => {
  console.log(`Gateway server is running on port ${port}`);
});