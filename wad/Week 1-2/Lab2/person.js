console.log("Starting person module");

let name = "";
let age = 0;

module.exports = {
  desc: "This is the person details",

  setName(newName) {
    name = newName;
  },
  setAge(newAge) {
    age = newAge;
  },
  getName() {
    return name;
  },
  getAge() {
    return age;
  },
};
