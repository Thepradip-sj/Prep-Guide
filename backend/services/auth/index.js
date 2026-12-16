import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import router from "./routes/auth.route.js";
import cookieParser from "cookie-parser";


dotenv.config();


const app = express();
app.use(express.json());
const port = process.env.PORT;

app.use(cookieParser());

app.use("/",router);


app.get("/", (req, res) => {
    res.json({message: "Auth service is running"})
});

app.listen(port, () => {
  console.log(`Auth server is running on port ${port}`);
  connectDB();
});