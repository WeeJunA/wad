const router = require("express").Router();
const calculator = require("../Lab2/calculator.js");

router.get("/", function (req, res) {
  res.send("Hello World!");
});

router.get("/users", function (req, res) {
  res.send({
    name: "Thomas",
    age: 20,
    hobby: "Badminton",
  });
});

router.get("/hello", function (req, res) {
  res.sendFile(__dirname + "/views/hello.html");
});

router.get("/calculator/:operation/:num1/:num2", function (req, res) {
  let operation = req.params.operation;
  let num1 = parseInt(req.params.num1);
  let num2 = parseInt(req.params.num2);
  let result = calculator[operation](num1, num2);

  res.send({
    Operation: operation,
    Number1: num1,
    Number2: num2,
    Result: result,
  });
});

module.exports = router;
