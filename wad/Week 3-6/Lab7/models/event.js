const mongoose = require("mongoose");

const eventSchema = mongoose.Schema({
  name: String,
  username: { type: String, unique: true },
  password: String,
  company: String,
});

module.exports = mongoose.model("organizer", eventSchema);
