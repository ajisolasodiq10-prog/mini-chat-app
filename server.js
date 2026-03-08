require("dotenv").config();

const express = require("express");
const path = require("path");
const connectDB = require("./config/db"); // your MongoDB connection
const messageRoutes = require("./routes/messageRoutes"); // your message routes
const { stat } = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Middleware to parse JSON
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// Register message routes
app.use("/api/messages", messageRoutes);

// Start server
app.listen(PORT, () => {
  console.log("Server running at http://localhost:3000");
});