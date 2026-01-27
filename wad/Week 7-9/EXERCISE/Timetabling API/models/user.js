const mongoose = require("mongoose");

const usersSchema = mongoose.Schema({
  username: { type: String, unique: true },
  password: String,
  role: String,
});
