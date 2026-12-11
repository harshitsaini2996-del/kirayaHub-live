const express = require("express");
const mongoose = require("mongoose");
const Rental = require("../models/Rental");
const Item = require("../models/Item");

const router = express.Router();

// ===============================
// RENT ITEM
// ===============================
router.post("/add", async (req, res) => {
  try {
    const {
      userId,
      itemId,
      days,
      rentAmount,
      securityDeposit,
      totalAmount,
      agreementAccepted,
    } = req.body;

    if (!userId || !itemId || !days) {
      return res.status(400).json({
        message: "User, item and rental days are required",
      });
    }

    if (
      !mongoose.Types.ObjectId.isValid(userId) ||
      !mongoose.Types.ObjectId.isValid(itemId)
    ) {
      return res.status(400).json({
        message: "Invalid user or item ID",
      });
    }

    if (!agreementAccepted) {
      return res.status(400).json({
        message: "Agreement must be accepted",
      });
    }

    const item = await Item.findById(itemId);

    if (!item) {
      return res.status(404).json({
        message: "Item not found",
      });
    }

    if (!item.available) {
      return res.status(400).json({
        message: "Item is already rented",
      });
    }

    const safeDays = Number(days);
    const safeRent = Number(rentAmount);
    const safeDeposit = Number(securityDeposit || 0);
    const safeTotal = Number(totalAmount);

    if (
      safeDays < 1 ||
      safeRent < 0 ||
      safeDeposit < 0 ||
      safeTotal < 0
    ) {
      return res.status(400).json({
        message: "Invalid rental amount",
      });
    }

    const rental = await Rental.create({
      userId,
      itemId,
      days: safeDays,
      rentAmount: safeRent,
      securityDeposit: safeDeposit,
      totalAmount: safeTotal,
      agreementAccepted: true,
    });

    item.available = false;
    await item.save();

    res.status(201).json({
      message: "Item rented successfully",
      rental,
    });
  } catch (error) {
    console.error("RENTAL ERROR:", error);

    res.status(500).json({
      message: "Failed to rent item",
      error: error.message,
    });
  }
});

// ===============================
// ALL RENTALS - ADMIN
// ===============================
router.get("/", async (req, res) => {
  try {
    const rentals = await Rental.find()
      .populate("userId", "fullName email phone")
      .populate("itemId");

    res.json(rentals);
  } catch (error) {
    console.error("GET RENTALS ERROR:", error);

    res.status(500).json({
      message: "Failed to fetch rentals",
    });
  }
});

// ===============================
// RENTAL HISTORY OF ONE USER
// ===============================
router.get("/user/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    const rentals = await Rental.find({
      userId: userId,
    })
      .populate("itemId")
      .populate("userId", "fullName email phone")
      .sort({ createdAt: -1 });

    res.json(rentals);
  } catch (error) {
    console.error("USER RENTAL HISTORY ERROR:", error);

    res.status(500).json({
      message: "Failed to fetch rental history",
    });
  }
});

module.exports = router;