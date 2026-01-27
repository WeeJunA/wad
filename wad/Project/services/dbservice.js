const mongoose = require("mongoose");
const User = require("../models/User");
const Itinerary = require("../models/Itinerary");
const Location = require("../models/Location");

// ------------------------------------
// 1. DATABASE CONNECTION
// ------------------------------------
async function connect() {
  try {
    // We use the connection string from your .env file
    await mongoose.connect(process.env.DB_CONNECTION_STRING);
    console.log("✅ Connected to MongoDB (Mongoose)");
    return true;
  } catch (err) {
    console.error("❌ Database Connection Error:", err.message);
    throw err;
  }
}

// ------------------------------------
// 2. USER AUTHENTICATION
// ------------------------------------
async function registerUser(username, email, password) {
  try {
    // Create a new user
    const newUser = new User({
      username: username,
      email: email,
      password: password, // In a real app, you should hash this!
    });
    const savedUser = await newUser.save();
    return savedUser;
  } catch (err) {
    // Check for duplicate username/email error (Code 11000)
    if (err.code === 11000) {
      throw new Error("Username or Email already exists.");
    }
    throw err;
  }
}

async function loginUser(username, password) {
  try {
    // Find user by username and password
    const user = await User.findOne({ username: username, password: password });
    return user; // Returns the user object if found, or null if not
  } catch (err) {
    throw err;
  }
}

// ------------------------------------
// 3. ITINERARY FUNCTIONS (Trips)
// ------------------------------------
async function getAllItineraries(sortBy) {
  try {
    // Default sort: Start Date (Ascending)
    let sortOption = { startDate: 1 };

    if (sortBy === "budget") {
      sortOption = { budget: -1 }; // Highest budget first
    }

    const trips = await Itinerary.find().sort(sortOption);
    return trips;
  } catch (err) {
    throw err;
  }
}

async function getItineraryById(id) {
  try {
    // .populate('locations') swaps the ID numbers for the actual Location data
    const trip = await Itinerary.findById(id).populate("locations");
    return trip;
  } catch (err) {
    throw new Error("Trip not found or Invalid ID");
  }
}

async function addItinerary(title, startDate, endDate, budget) {
  try {
    const newTrip = new Itinerary({
      title: title,
      startDate: startDate,
      endDate: endDate,
      budget: budget,
    });
    const savedTrip = await newTrip.save();
    return savedTrip;
  } catch (err) {
    throw err;
  }
}

// ✅ UPDATED: Robust Update Function (Handles Notes)
async function updateItinerary(id, title, budget, notes) {
  try {
    // This handles cases where data might be passed as an object or separate args
    let updateData = {};

    if (typeof title === "object") {
      updateData = title;
    } else {
      updateData = {
        title: title,
        budget: budget,
        notes: notes,
      };
    }

    const updatedTrip = await Itinerary.findByIdAndUpdate(
      id,
      updateData,
      { new: true }, // Returns the updated document
    );
    return updatedTrip;
  } catch (err) {
    throw err;
  }
}

async function deleteItinerary(id) {
  try {
    // 1. Delete the Trip
    const deletedTrip = await Itinerary.findByIdAndDelete(id);

    // 2. (Optional Clean-up) Delete all locations associated with this trip
    if (deletedTrip) {
      await Location.deleteMany({ itineraryId: id });
    }

    return "Trip deleted successfully";
  } catch (err) {
    throw err;
  }
}

// ------------------------------------
// 4. LOCATION FUNCTIONS
// ------------------------------------
async function searchLocations(keyword) {
  try {
    // Use Regex for "Fuzzy Search" (Case-insensitive)
    const regex = new RegExp(keyword, "i");
    const results = await Location.find({
      $or: [{ name: regex }, { city: regex }],
    });
    return results;
  } catch (err) {
    throw err;
  }
}

async function addLocation(name, city, cost, itineraryId) {
  try {
    // 1. Create the Location
    const newLoc = new Location({
      name: name,
      city: city,
      cost: cost,
      itineraryId: itineraryId,
    });
    const savedLoc = await newLoc.save();

    // 2. Link it to the Itinerary
    await Itinerary.findByIdAndUpdate(itineraryId, {
      $push: { locations: savedLoc._id },
    });

    return savedLoc;
  } catch (err) {
    throw err;
  }
}

// ✅ UPDATED: Handles Operating Hours & Notes
async function updateLocation(id, name, cost, operatingHours, notes) {
  try {
    const updatedLoc = await Location.findByIdAndUpdate(
      id,
      {
        name: name,
        cost: cost,
        operatingHours: operatingHours,
        notes: notes,
      },
      { new: true },
    );
    return updatedLoc;
  } catch (err) {
    throw err;
  }
}

async function deleteLocation(id) {
  try {
    // 1. Delete the Location
    const deletedLoc = await Location.findByIdAndDelete(id);

    // 2. Remove the ID from the Itinerary's list
    if (deletedLoc) {
      await Itinerary.findByIdAndUpdate(deletedLoc.itineraryId, {
        $pull: { locations: id },
      });
    }

    return "Location deleted";
  } catch (err) {
    throw err;
  }
}

// ------------------------------------
// EXPORT EVERYTHING
// ------------------------------------
module.exports = {
  connect,
  registerUser,
  loginUser,
  getAllItineraries,
  getItineraryById,
  addItinerary,
  updateItinerary,
  deleteItinerary,
  searchLocations,
  addLocation,
  updateLocation,
  deleteLocation,
};
