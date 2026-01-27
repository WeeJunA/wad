const mongoose = require("mongoose");

const itinerarySchema = new mongoose.Schema({
  title: { type: String, required: true },
  budget: { type: Number, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  notes: { type: String, default: "" }, // ✅ Notes

  // ✅ Packing List
  packingList: [
    {
      text: String,
      isPacked: { type: Boolean, default: false },
    },
  ],

  locations: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Location",
    },
  ],
});

module.exports = mongoose.model("Itinerary", itinerarySchema);
