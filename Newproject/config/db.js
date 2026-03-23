const mongoose = require("mongoose");

const studentDB = mongoose.createConnection(process.env.STUDENT_DB_URI);

studentDB.on("connected", () => {
    console.log("✅ Student MongoDB connected");
});

const facultyDB = mongoose.createConnection(process.env.FACULTY_DB_URI);

facultyDB.on("connected", () => {
    console.log("✅ Faculty MongoDB connected");
});

module.exports = { studentDB, facultyDB };