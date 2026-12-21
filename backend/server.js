const mongoose = require("mongoose");
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const postRoutes = require("./routes/postRoutes");
const commentRoutes = require("./routes/commentRoutes");
const userRoutes = require("./routes/userRoutes");


// Load env variables
dotenv.config();

// Connect database
connectDB();

const app = express();

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
if (process.env.NODE_ENV !== "production") app.use(express.static("../frontend"));
app.use(express.json());

app.get("/api/health", (_req, res) => {
  const storage = process.env.STORAGE_MODE || "persistent";
  const ready = mongoose.connection.readyState === 1;
  res.set("Cache-Control", "no-store");
  if (!ready) return res.status(503).json({ status: "unavailable", storage });
  res.json({ status: "ok", storage });
});
// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.use("/api/auth", authRoutes);

app.use("/api/posts", postRoutes);

// Serve images
app.use("/uploads", express.static("uploads"));

app.use("/api/comments", commentRoutes);

app.use("/api/users", userRoutes);