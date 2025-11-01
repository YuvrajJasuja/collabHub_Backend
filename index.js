import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import connectRoutes from "./routes/connectRoutes.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use(cors());

// Test route
app.get("/", (req, res) => {
  res.send("Backend is working!");
});

// Connect route
app.use("/api/connect", connectRoutes);

// MongoDB + Server setup
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
