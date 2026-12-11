const dns = require("dns");

dns.setServers([
  "8.8.8.8",
  "1.1.1.1"
]);
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const userRoutes = require("./routes/userRoutes");
const itemRoutes = require("./routes/itemRoutes");
const rentalRoutes = require("./routes/rentalRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/rentals", rentalRoutes);

const PORT = 5000;

async function startServer() {
  try {
    console.log("Connecting to MongoDB...");

   await mongoose.connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 10000,
  connectTimeoutMS: 10000
});

    console.log("MongoDB Connected");

    app.listen(5000, () => {
      console.log("Server running on http://localhost:5000");
    });

  } catch (error) {
    console.error("MongoDB Error:");
    console.error(error.message);
  }
}

startServer();