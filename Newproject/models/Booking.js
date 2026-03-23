const mongoose = require("mongoose");
const { studentDB } = require("../config/db");

const BookingSchema = new mongoose.Schema({

    userId: mongoose.Schema.Types.ObjectId,

    busId: mongoose.Schema.Types.ObjectId,

    role: String,

    bookedAt: { type: Date, default: Date.now }

});

module.exports = studentDB.model("Booking", BookingSchema);