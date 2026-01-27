const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const axios = require("axios");
const PDFDocument = require("pdfkit");
const mongoose = require("mongoose");

// Import Models Directly
const User = require("./models/User");
const Itinerary = require("./models/Itinerary");
const Location = require("./models/Location");

// Connect to DB
mongoose
  .connect(process.env.DB_CONNECTION_STRING)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("DB Connection Error:", err));

// --- MIDDLEWARE: PROTECT ROUTES ---
function verifyToken(req, res, next) {
  const tokenHeader = req.headers["authorization"];
  if (!tokenHeader)
    return res.status(403).json({ message: "No token provided" });

  const token = tokenHeader.split(" ")[1];
  if (!token) return res.status(403).json({ message: "Token format invalid" });

  jwt.verify(token, process.env.JWT_SECRET || "secretkey", (err, decoded) => {
    if (err)
      return res.status(500).json({ message: "Failed to authenticate token" });
    req.userId = decoded.id;
    next();
  });
}

// ---------------- USER AUTH ----------------
router.post("/api/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const newUser = new User({ username, email, password });
    await newUser.save();
    res.status(201).json({ message: "User created" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/api/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username, password });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "1h" },
    );
    res.status(200).json({ token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------------- ITINERARIES ----------------

// GET All
router.get("/api/itineraries", async (req, res) => {
  try {
    const trips = await Itinerary.find().sort({ startDate: 1 });
    res.json(trips);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET One
router.get("/api/itineraries/:id", async (req, res) => {
  try {
    const trip = await Itinerary.findById(req.params.id).populate("locations");
    res.json(trip);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST Create
router.post("/api/itineraries", async (req, res) => {
  try {
    const newTrip = new Itinerary(req.body);
    await newTrip.save();
    res.json(newTrip);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT Update (Fixed Version)
router.put("/api/itineraries/:id", verifyToken, async (req, res) => {
  try {
    const { title, budget, notes } = req.body;
    const updatedTrip = await Itinerary.findByIdAndUpdate(
      req.params.id,
      { title, budget, notes },
      { new: true },
    );
    res.json(updatedTrip);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE
router.delete("/api/itineraries/:id", verifyToken, async (req, res) => {
  try {
    await Itinerary.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------------- LOCATIONS ----------------

// POST Add Location
router.post("/api/locations", async (req, res) => {
  try {
    const newLoc = new Location(req.body);
    const savedLoc = await newLoc.save();

    // Link to Trip
    await Itinerary.findByIdAndUpdate(req.body.itineraryId, {
      $push: { locations: savedLoc._id },
    });

    res.json(savedLoc);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT Update Location (With Hours & Notes)
router.put("/api/locations/:id", verifyToken, async (req, res) => {
  try {
    const { name, cost, operatingHours, notes } = req.body;
    const updatedLoc = await Location.findByIdAndUpdate(
      req.params.id,
      { name, cost, operatingHours, notes },
      { new: true },
    );
    res.json(updatedLoc);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE Location
router.delete("/api/locations/:id", verifyToken, async (req, res) => {
  try {
    await Location.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------------- PACKING LIST ----------------

router.post("/api/itineraries/:id/packing", verifyToken, async (req, res) => {
  try {
    const trip = await Itinerary.findById(req.params.id);
    trip.packingList.push({ text: req.body.text });
    await trip.save();
    res.json(trip);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put(
  "/api/itineraries/:id/packing/:itemId",
  verifyToken,
  async (req, res) => {
    try {
      const trip = await Itinerary.findById(req.params.id);
      const item = trip.packingList.id(req.params.itemId);
      item.isPacked = !item.isPacked;
      await trip.save();
      res.json(trip);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
);

router.delete(
  "/api/itineraries/:id/packing/:itemId",
  verifyToken,
  async (req, res) => {
    try {
      const trip = await Itinerary.findById(req.params.id);
      trip.packingList.pull(req.params.itemId);
      await trip.save();
      res.json(trip);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },
);

// ---------------- FEATURES ----------------

// GET Weather
router.get("/api/weather/:city", async (req, res) => {
  try {
    const city = req.params.city;
    const apiKey = process.env.WEATHER_API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
    const response = await axios.get(url);
    res.json({
      temp: response.data.main.temp,
      description: response.data.weather[0].description,
      icon: response.data.weather[0].icon,
      humidity: response.data.main.humidity,
    });
  } catch (err) {
    res.status(500).json({ message: "Error fetching weather" });
  }
});

// GET PDF Export
router.get("/api/itineraries/:id/pdf", async (req, res) => {
  try {
    const trip = await Itinerary.findById(req.params.id).populate("locations");
    if (!trip) return res.status(404).send("Trip not found");

    const doc = new PDFDocument();
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${trip.title}.pdf"`,
    );
    doc.pipe(res);

    doc.fontSize(25).text(trip.title, { align: "center" });
    doc.moveDown();
    doc
      .fontSize(12)
      .text(
        `Dates: ${new Date(trip.startDate).toDateString()} - ${new Date(trip.endDate).toDateString()}`,
      );
    doc.text(`Budget: $${trip.budget}`);
    if (trip.notes) doc.text(`Notes: ${trip.notes}`);
    doc.moveDown();

    doc.fontSize(18).text("Locations", { underline: true });
    trip.locations.forEach((loc, i) => {
      doc.fontSize(14).text(`${i + 1}. ${loc.name} ($${loc.cost})`);
      if (loc.operatingHours)
        doc.fontSize(10).text(`   Open: ${loc.operatingHours}`);
      doc.moveDown(0.5);
    });

    if (trip.packingList.length > 0) {
      doc.addPage();
      doc.fontSize(18).text("Packing List", { underline: true });
      trip.packingList.forEach((item) => {
        doc.fontSize(12).text(`[${item.isPacked ? "X" : " "}] ${item.text}`);
      });
    }

    doc.end();
  } catch (err) {
    res.status(500).send("Error generating PDF");
  }
});

module.exports = router;
