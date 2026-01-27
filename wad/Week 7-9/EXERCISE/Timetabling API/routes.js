const express = require("express");
const router = express.Router();
const db = require("./services/dbservice.js");
const crypto = require("crypto");

db.connect()
  .then(function (response) {
    console.log(response);
  })
  .catch(function (error) {
    console.log(error.message);
  });

router.use(
  express.urlencoded({
    extended: true,
  })
);

function authenticationCheck(req, res, next) {
  let token = req.query.token;
  if (!token) {
    res.status(401).json({ message: "No tokens are provided." });
  } else {
    db.checkToken(token)
      .then(function (response) {
        if (response) {
          res.locals.role = response.role;
          next();
        } else {
          res.status(401).json({ message: "Invalid token provided." });
        }
      })
      .catch(function (error) {
        res.status(500).json({ message: error.message });
      });
  }
}

router.post("/api/user/login", authenticationCheck);
router.post("/api/timetables", authenticationCheck);

// 1. Login User
router.post("/api/user/login", function (req, res) {
  let data = req.body;
  db.getUser(data.username, data.password).then(function (response) {
    if (!response) {
      res
        .status(401)
        .json({ message: "Login Unsuccessful. Please try again later." });
    } else {
      let strToHash = response.username + Date.now();
      let token = crypto.createHash("md5").update(strToHash).digest("hex");
      db.updateToken(response._id, token)
        .then(function (response) {
          res.status(200).json({
            message: "Login Successful",
            token: token,
          });
        })
        .catch(function (error) {
          res.status(500).json({ message: error.message });
        });
    }
  });
});

// 2. Add Timetable
router.post("/api/timetables", function (req, res) {
  let data = req.body;

  const role = res.locals.role;
  console.log("role: ", role);

  if (role != "admin") {
    res
      .status(403)
      .json({ message: "You are not allowed to perform this action." });
  } else {
    db.addTimetable(data.day, data.start, data.end, data.module, data.tutor)
      .then(function (response) {
        res.status(200).json({ message: response });
      })
      .catch(function (error) {
        res.status(500).json({ message: error.message });
      });
  }
});

module.exports = router;
