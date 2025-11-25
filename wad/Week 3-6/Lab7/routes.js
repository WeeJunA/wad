const express = require("express");
const router = express.Router();
const db = require("./services/dbservice.js");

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

router.post("/api/organizers", function (req, res) {
  let data = req.body;
  db.addOrganizers(data.name, data.username, data.password, data.company)
    .then(function (response) {
      res.status(200).json({ message: response });
    })
    .catch(function (error) {
      res.status(500).json({ message: error.message });
    });
});

// demonstrate the res.send ability here to send response data to the client
router.get("/api/organizers", function (req, res) {
  db.getAllOrganizers()
    .then(function (response) {
      res.status(200).json(response);
    })
    .catch(function (error) {
      res.status(500).json({ message: error.message });
    });
});

router.get("/api/organizers/:id", function (req, res) {
  let id = req.params.id;
  db.getOrganizersById(id)
    .then(function (response) {
      res.status(200).json(response);
    })
    .catch(function (error) {
      res.status(500).json({ message: error.message });
    });
});

router.get("/api/organizers/search/:value", function (req, res) {
  let value = req.params.value;
  db.getOrganizers({ name: value })
    .then(function (response) {
      res.status(200).json(response);
    })
    .catch(function (error) {
      res.status(500).json({ message: error.message });
    });
});

router.put("/api/organizers/:id", function (req, res) {
  let id = req.params.id;
  let data = req.body;
  db.updateOrganizersById(id, { name: data.name })
    .then(function (response) {
      res.status(200).json({ message: response });
    })
    .catch(function (error) {
      res.status(500).json({ message: error.message });
    });
});
router.put("/api/organizers/name/:value", function (req, res) {
  let value = req.params.value;
  let data = req.body;
  db.updateOrganizers(
    { name: value },
    { name: data.name, description: data.description }
  )
    .then(function (response) {
      res.status(200).json({ message: response });
    })
    .catch(function (error) {
      res.status(500).json({ message: error.message });
    });
});

router.delete("/api/organizers/:id", function (req, res) {
  let id = req.params.id;
  db.deleteOrganizersById(id)
    .then(function (response) {
      res.status(200).json({ message: response });
    })
    .catch(function (error) {
      res.status(500).json({ message: error.message });
    });
});

router.delete("/api/organizers/name/:value", function (req, res) {
  let value = req.params.value;
  db.deleteOrganizers({ name: value })
    .then(function (response) {
      res.status(200).json({ message: response });
    })
    .catch(function (error) {
      res.status(500).json({ message: error.message });
    });
});
module.exports = router;
