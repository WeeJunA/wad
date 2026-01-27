const express = require("express");
const app = express();
const routes = require("./routes");

app.use(express.json()); // Essential for POST requests [cite: 429]
app.use("/", routes);
app.use(express.static("views"));

app.listen(3000, () => console.log("Server running on port 3000"));
