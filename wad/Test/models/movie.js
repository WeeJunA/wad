const mongoose = require("mongoose");
const movieSchema = mongoose.Schema({
  title: String,
  duration: Number,
  // Foreign key reference to cinemas collection [cite: 204]
  cinema: { type: mongoose.Schema.Types.ObjectId, ref: "cinemas" },
});
module.exports = mongoose.model("movies", movieSchema);
