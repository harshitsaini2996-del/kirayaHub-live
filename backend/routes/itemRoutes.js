const express = require("express");
const mongoose = require("mongoose");
const Item = require("../models/Item");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (error) {
    console.error("GET ITEMS ERROR:", error);
    res.status(500).json({ message: "Failed to fetch items" });
  }
});

router.post("/add", async (req, res) => {
  try {
    const {
      renterId, itemName, category, rentPerDay,
      securityDeposit, location, description, imageName, imageData
    } = req.body;

    if (!renterId || !mongoose.Types.ObjectId.isValid(renterId)) {
      return res.status(400).json({ message: "Valid renter ID is required" });
    }

    if (!itemName || !category || !rentPerDay || !location || !description) {
      return res.status(400).json({ message: "Please fill all required fields" });
    }

    const item = await Item.create({
      renterId,
      itemName: itemName.trim(),
      category,
      rentPerDay: Number(rentPerDay),
      securityDeposit: Number(securityDeposit || 0),
      location: location.trim(),
      description: description.trim(),
      imageName: imageName || "",
      imageData: imageData || ""
    });

    res.status(201).json({
      message: "Item added successfully",
      item
    });
  } catch (error) {
    console.error("ADD ITEM ERROR:", error);
    res.status(500).json({ message: "Failed to add item", error: error.message });
  }
});

module.exports = router;
