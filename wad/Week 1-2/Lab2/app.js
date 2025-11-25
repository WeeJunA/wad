console.log("Starting Node JS Application");

console.log(
  "===================================================================="
);

const calculator = require("./calculator.js");
console.log("Calculator's Description: " + calculator.description);
console.log("Perform Add: " + calculator.add(10, 2));
console.log("Perform Minus: " + calculator.minus(10, 2));
console.log("Perform Times: " + calculator.times(10, 2));
console.log("Perform Divide: " + calculator.divide(10, 2));

console.log(
  "===================================================================="
);

const person = require("./person.js");
console.log("Person Description: " + person.desc);
person.setName("John");
person.setAge(20);
console.log("Person Name: " + person.getName());
console.log("Person Age: " + person.getAge());

console.log(
  "===================================================================="
);

const course = require("./courseController.js");
console.log("Course Controller Description: " + course.descr);
course.addCourse("English", 1);
course.addCourse("Maths", 2);
course.addCourse("Science", 3);
console.log("Index 1: " + course.courseIndex(1));
console.log("Total Course: " + course.totalCourse());
