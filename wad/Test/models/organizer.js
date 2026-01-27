const mongoose = require("mongoose");

// Define the schema for the Organizer
const organizerSchema = mongoose.Schema({
  name: String,
  username: { type: String, unique: true },
  password: String,
  company: String,
  token: String, // Field to store the hashed session token [cite: 12]
});

// Export the model [cite: 13]
module.exports = mongoose.model("organizers", organizerSchema);
