require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const userRoutes = require("./routes/userRoutes");
const itemRoutes = require("./routes/itemRoutes");
const rentalRoutes = require("./routes/rentalRoutes");

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(cors());
// Item images are currently sent as data URLs, so allow larger JSON request bodies.
app.use(express.json({ limit: "10mb" }));

app.get("/", (_req, res) => {
  res.status(200).json({ status: "ok", service: "KirayaHub API" });
});

app.use("/api/users", userRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/rentals", rentalRoutes);

async function startServer() {
  if (!process.env.MONGO_URI) {
    console.error("KirayaHub startup failed: MONGO_URI environment variable is missing.");
    process.exit(1);
  }

  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 15000,
      connectTimeoutMS: 10000
    });

    console.log("MongoDB Connected");
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`KirayaHub API listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("KirayaHub startup failed:", error.message);
    process.exit(1);
  }
}

startServer();