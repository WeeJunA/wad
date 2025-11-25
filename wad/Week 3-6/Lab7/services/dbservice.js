const mongoose = require("mongoose");
const event = require("../models/event.js");

let db = {
  async connect() {
    try {
      await mongoose.connect("mongodb://127.0.0.1:27017/eventManagementDB");
      return "Connected to Mongo DB";
    } catch (e) {
      console.log(e.message);
      throw new Error("Error connecting to Mongo DB");
    }
  },
  async addOrganizers(name, username, password, company) {
    try {
      await event.create({
        name: name,
        username: username,
        password: password,
        company: company,
      });
      // return "Event name: "+name+" has been added";
      return `Event name: ${name} has been added`;
    } catch (e) {
      console.log(e.message);
      throw new Error(`Event name: ${name} was not added.`);
    }
  },
  async getAllOrganizers() {
    try {
      let results = await event.find();
      return results;
    } catch (e) {
      console.log(e.message);
      throw new Error("Error retrieving events");
    }
  },
  async getOrganizersById(id) {
    try {
      let result = await event.findById(id);
      return result;
    } catch (e) {
      console.log(e.message);
      throw new Error("Error retrieving event");
    }
  },
  async getOrganizers(conditions) {
    try {
      let results = await event.find(conditions);
      return results;
    } catch (e) {
      console.log(e.message);
      throw new Error("Error retrieving events");
    }
  },
  async updateOrganizersById(id, updates) {
    try {
      let result = await event.findByIdAndUpdate(id, updates);
      if (!result) return "Unable to find record to update.";
      else return "Record is updated!";
    } catch (e) {
      console.log(e.message);
      throw new Error("Error updating event");
    }
  },
  async updateOrganizers(conditions, updates) {
    try {
      let result = await event.findOneAndUpdate(conditions, updates);
      if (!result) return "Unable to find record to update.";
      else return "Record is updated!";
    } catch (e) {
      console.log(e.message);
      throw new Error("Error updating event");
    }
  },
  async deleteOrganizersById(id) {
    try {
      let result = await event.findByIdAndDelete(id);
      if (!result) return "Unable to find a record to delete.";
      else return "Record is deleted!";
    } catch (e) {
      console.log(e.message);
      throw new Error("Error deleting event");
    }
  },
  async deleteOrganizers(conditions) {
    try {
      let result = await event.findOneAndDelete(conditions);
      if (!result) return "Unable to find a record to delete.";
      else return "Record is deleted!";
    } catch (e) {
      console.log(e.message);
      throw new Error("Error deleting event");
    }
  },
};

module.exports = db;
