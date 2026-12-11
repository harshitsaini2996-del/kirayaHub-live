const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    renterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    itemName: { type: String, required: true, trim: true },
    category: { type: String, required: true },
    rentPerDay: { type: Number, required: true, min: 1 },
    securityDeposit: { type: Number, default: 0, min: 0 },
    location: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    imageName: { type: String, default: "" },
    imageData: { type: String, default: "" },
    available: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Item", itemSchema);
