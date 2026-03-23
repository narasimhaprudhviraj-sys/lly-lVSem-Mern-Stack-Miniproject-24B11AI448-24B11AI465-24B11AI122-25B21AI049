const mongoose = require("mongoose");
const { facultyDB } = require("../config/db");

const BusSchema = new mongoose.Schema({

    busNumber: String,

    driverName: String,

    driverMobile: String,

    totalSeats: Number,

    availableSeats: Number,

    route: String

});

module.exports = facultyDB.model("FacultyBus", BusSchema);