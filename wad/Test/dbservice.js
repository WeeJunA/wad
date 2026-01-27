const cinema = require("./models/cinema");
const movie = require("./models/movie");
const organizer = require("./models/organizer");

async function getAllCinemas() {
  return await cinema.find(); // For the dropdown list
}

async function addMovie(title, duration, cinemaId) {
  try {
    await movie.create({
      title: title,
      duration: duration,
      cinema: cinemaId, // Linking via ObjectId [cite: 216]
    });
    return `Movie: ${title} added successfully.`;
  } catch (e) {
    throw new Error("Error adding movie.");
  }
}

async function getAllMovies() {
  // Populate replaces cinema ID with name and location [cite: 246, 249]
  return await movie.find().populate("cinema", ["name", "location"]);
}

// Reuse Lab 8 token check logic
async function checkToken(token) {
  return await organizer.findOne({ token: token });
}

module.exports = { getAllCinemas, addMovie, getAllMovies, checkToken };
