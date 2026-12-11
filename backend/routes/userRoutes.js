const express = require("express");
const User = require("../models/User");

const router = express.Router();

// =========================
// SIGNUP
// =========================
router.post("/signup", async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      password,
      role,
      aadhaarPhotoName
    } = req.body;

    if (
      !fullName ||
      !email ||
      !phone ||
      !password ||
      !role
    ) {
      return res.status(400).json({
        message: "All required fields are missing"
      });
    }

    const existingEmail = await User.findOne({
      email: email.toLowerCase()
    });

    if (existingEmail) {
      return res.status(400).json({
        message: "Email already registered"
      });
    }

    const existingPhone = await User.findOne({
      phone: phone
    });

    if (existingPhone) {
      return res.status(400).json({
        message: "Phone number already registered"
      });
    }

    const user = new User({
      fullName,
      email: email.toLowerCase(),
      phone,
      password,
      role,
      aadhaarPhotoName: aadhaarPhotoName || ""
    });

    await user.save();

    res.status(201).json({
      message: "Account created successfully",
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });

  } catch (error) {
    console.error("SIGNUP ERROR:", error);

    res.status(500).json({
      message: "Signup failed",
      error: error.message
    });
  }
});


// =========================
// LOGIN
// =========================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase()
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    if (user.password !== password) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const token = "kirayahub-" + user._id;

    res.status(200).json({
      message: "Login successful",
      token: token,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });

  } catch (error) {
    console.error("LOGIN ERROR:", error);

    res.status(500).json({
      message: "Login failed",
      error: error.message
    });
  }
});


module.exports = router;