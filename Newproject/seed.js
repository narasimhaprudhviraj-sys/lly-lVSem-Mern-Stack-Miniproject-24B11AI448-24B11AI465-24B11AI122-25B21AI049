require("dotenv").config();

const { studentDB, facultyDB } = require("./config/db");

const StudentBus = require("./models/StudentBus");
const FacultyBus = require("./models/FacultyBus");

async function seed() {

    try {

        console.log("Seeding database...");

        await StudentBus.deleteMany();
        await FacultyBus.deleteMany();

        // Student buses
        await StudentBus.insertMany([
            {
                busNumber: "S101",
                route: "Hostel → Campus",
                driverName: "Ramesh",
                driverMobile: "9876543210",
       
                timing: "8:30 AM",
                totalSeats: 40,
                availableSeats: 20,
                color: "#3b82f6"
                
            },
            {
                busNumber: "S102",
                route: "City Center → Campus",
                driverName: "Suresh",
                driverMobile: "9876543210",
                timing: "9:00 AM",
                totalSeats: 40,
                availableSeats: 10,
                color: "#22c55e"
            },
            {
                busNumber: "S103",
                route: "Railway Station → Campus",
                driverName: "Mahesh",
                driverMobile: "9876543210",
                timing: "8:45 AM",
                totalSeats: 40,
                availableSeats: 0,
                color: "#ef4444"
            }
        ]);

        // Faculty buses
        await FacultyBus.insertMany([
            {
                busNumber: "F201",
                route: "Staff Quarters → Campus",
                driverName: "Kumar",
                driverMobile: "9876543210",
                timing: "9:30 AM",
                totalSeats: 20,
                availableSeats: 5,
                color: "#8b5cf6"
            },
            {
                busNumber: "F202",
                route: "City → Campus",
                driverName: "Prasad",
                driverMobile: "9876543210",
                timing: "9:15 AM",
                totalSeats: 20,
                availableSeats: 8,
                color: "#f59e0b"
            }
        ]);

        console.log("✅ Bus data inserted");

        process.exit();

    } catch (err) {

        console.error(err);
        process.exit(1);

    }

}

seed();