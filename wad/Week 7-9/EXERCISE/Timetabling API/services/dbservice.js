const mongoose = require("mongoose");
const modules = require("../models/module.js");
const timetable = require("../models/timetable.js");
const tutor = require("../models/tutor.js");
const user = require("../models/user.js");

let db = {
  async connect() {
    try {
      await mongoose.connect("mongodb://127.0.0.1:27017/timetablingDB");
      return "Connected to Mongo DB";
    } catch (e) {
      console.log(e.message);
      throw new Error("Error connecting to Mongo DB");
    }
  },

  async addTimetable(day, start, end, module, tutor) {
    try {
      await timetable.create({
        day: day,
        start: start,
        end: end,
        module: module,
        tutor: tutor,
      });

      return `Timetable has been created.`;
    } catch (e) {
      console.log(e.message);
      throw new Error(`Timetable not created`);
    }
  },
  async getAllTimetable() {
    try {
      let results = await timetable
        .find()
        .populate("module", ["code", "name"], "tutor", ["name", "office"]);
      return results;
    } catch (e) {
      console.log(e.message);
      throw new Error("Error retrieving timetable");
    }
  },
};

module.exports = db;
