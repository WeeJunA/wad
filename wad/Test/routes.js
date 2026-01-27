const express = require("express");
const router = express.Router();
const db = require("./dbservice");

// Middleware to protect routes [cite: 106, 110]
function authenticationCheck(req, res, next) {
  let token = req.query.token;
  if (!token) {
    return res.status(401).json({ message: "No tokens provided." });
  }
  db.checkToken(token).then((response) => {
    if (response) {
      res.locals.organizerId = response._id;
      next();
    } else {
      res.status(401).json({ message: "Invalid token." });
    }
  });
}

router.get("/api/cinemas", (req, res) => {
  db.getAllCinemas().then((data) => res.json(data));
});

router.post("/api/movies", authenticationCheck, (req, res) => {
  let data = req.body;
  db.addMovie(data.title, data.duration, data.cinemaId)
    .then((msg) => res.status(200).json({ message: msg }))
    .catch((err) => res.status(500).json({ message: err.message }));
});

module.exports = router;
