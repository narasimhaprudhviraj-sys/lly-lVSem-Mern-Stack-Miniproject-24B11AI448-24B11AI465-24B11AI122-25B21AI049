const mongoose = require("mongoose");
const { studentDB } = require("../config/db");

const StudentBusSchema = new mongoose.Schema({

    busNumber:String,
    route:String,
    driverName:String,
    locations:[String],
    driverMobile: String,   

    timing: String, 
    totalSeats:Number,
    availableSeats:Number,

    status:{
        type:String,
        default:"active"
    }

});

module.exports =
studentDB.model("StudentBus",StudentBusSchema);