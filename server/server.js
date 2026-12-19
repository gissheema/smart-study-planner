import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import sessionRoutes from "./routes/sessionRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Database connection
connectDB();

// Test API
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Smart Study Planner API Running"
  });
});
// API routes
app.use("/api/auth", authRoutes);

app.use("/api/sessions", sessionRoutes);

// Server
const PORT = process.env.PORT || 9000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});