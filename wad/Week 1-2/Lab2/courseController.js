console.log("Starting Course Controller Module");

let courses = [];

module.exports = {
  descr: "This is the Course Controller Module",

  addCourse(newCourse, newCode) {
    newC = [newCourse, newCode];
    courses.push(newC);
  },

  courseIndex(index) {
    return courses[index];
  },

  totalCourse() {
    return courses.length;
  },
};
