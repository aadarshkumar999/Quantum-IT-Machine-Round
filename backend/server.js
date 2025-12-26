import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const PORT = process.env.PORT

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

  app.get("/", (req, res) => {
  res.send("API is running successfully");
});

app.use("/api/auth", authRoutes);

app.listen(PORT, () => console.log(`Server running on port`, {PORT}));
