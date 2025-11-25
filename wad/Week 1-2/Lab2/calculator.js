console.log("Starting Calculator App");
console.log(module);

module.exports = {
  description: "This is my calculator",
  add(a, b) {
    return a + b;
  },
  minus(a, b) {
    return a - b;
  },
  times(a, b) {
    return a * b;
  },
  divide(a, b) {
    return a / b;
  },
};
