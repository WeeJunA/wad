const mongoose = require("mongoose");

const locationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  cost: { type: Number, default: 0 },

  // ✅ New Fields
  operatingHours: { type: String, default: "9 AM - 5 PM" },
  notes: { type: String, default: "" },

  itineraryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Itinerary",
    required: true,
  },
});

module.exports = mongoose.model("Location", locationSchema);
