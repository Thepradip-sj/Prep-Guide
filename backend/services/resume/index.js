import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import resumeRouter from "./routes/resume.route.js";




dotenv.config();


const app = express();
app.use(express.json());
const port = process.env.PORT || 6002;


app.use("/", resumeRouter);

app.get("/", (req, res) => {
    res.json({message: "Resume service is running"})
});

app.listen(port, () => {
  console.log(`Resume server is running on port ${port}`);
  connectDB();
});