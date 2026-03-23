const express = require("express");
const router = express.Router();

const StudentBus = require("../models/StudentBus");
const FacultyBus = require("../models/FacultyBus");


// ✅ GET ALL BUSES (ROLE + SEARCH + COMBINED ACCESS)
router.get("/", async (req, res) => {

    try {

        const { role, q } = req.query;

        if (!role) {
            return res.status(400).json({
                success: false,
                message: "Role is required (student or faculty)"
            });
        }

        // ✅ Search filter
        let query = {};

        if (q) {
            query = {
                $or: [
                    { busNumber: { $regex: q, $options: "i" } },
                    { route: { $regex: q, $options: "i" } },
                    { driverName: { $regex: q, $options: "i" } }
                ]
            };
        }

        let buses = [];

        if (role === "student") {

            // 🎓 Student → ONLY student buses
            const studentBuses = await StudentBus.find(query);

            buses = studentBuses.map(b => ({
                ...b._doc,
                type: "student"
            }));

        } 
        else if (role === "faculty") {

            // 👨‍🏫 Faculty → BOTH student + faculty buses
            const studentBuses = await StudentBus.find(query);
            const facultyBuses = await FacultyBus.find(query);

            buses = [
                ...studentBuses.map(b => ({
                    ...b._doc,
                    type: "student"
                })),
                ...facultyBuses.map(b => ({
                    ...b._doc,
                    type: "faculty"
                }))
            ];

        } 
        else {

            return res.status(400).json({
                success: false,
                message: "Invalid role"
            });

        }

        res.json({
            success: true,
            buses
        });

    } catch (err) {

        console.error("Error fetching buses:", err);

        res.status(500).json({
            success: false,
            message: "Server error"
        });

    }

});


// ✅ GET SINGLE BUS (FOR DETAILS PAGE)
router.get("/:id", async (req, res) => {

    try {

        const id = req.params.id;

        let bus =
            await StudentBus.findById(id) ||
            await FacultyBus.findById(id);

        if (!bus) {
            return res.status(404).json({
                success: false,
                message: "Bus not found"
            });
        }

        res.json({
            success: true,
            bus
        });

    } catch (err) {

        console.error("Error fetching bus by ID:", err);

        res.status(500).json({
            success: false,
            message: "Server error"
        });

    }

});

module.exports = router;