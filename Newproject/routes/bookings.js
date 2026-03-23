const express = require("express");
const router = express.Router();

const Booking = require("../models/Booking");
const StudentBus = require("../models/StudentBus");
const FacultyBus = require("../models/FacultyBus");


// ✅ BOOK A BUS
router.post("/", async (req, res) => {

    try {

        const { busId, userId } = req.body;

        // 🔍 Find bus in both DBs
        let bus =
            await StudentBus.findById(busId) ||
            await FacultyBus.findById(busId);

        // ❌ Bus not found
        if (!bus) {
            return res.status(404).json({
                success: false,
                message: "Bus not found"
            });
        }

        // ❌ No seats available
        if (bus.availableSeats <= 0) {
            return res.json({
                success: false,
                full: true,
                message: "No seats available"
            });
        }

        // ✅ (Optional but recommended) Prevent duplicate booking
        const existingBooking = await Booking.findOne({
            userId,
            busId
        });

        if (existingBooking) {
            return res.json({
                success: false,
                message: "You already booked this bus"
            });
        }

        // ✅ Create booking
        const booking = new Booking({
            userId,
            busId
        });

        await booking.save();

        // ✅ Reduce seat count
        bus.availableSeats -= 1;
        await bus.save();

        res.json({
            success: true,
            message: "Bus booked successfully"
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: "Server error"
        });

    }

});

module.exports = router;