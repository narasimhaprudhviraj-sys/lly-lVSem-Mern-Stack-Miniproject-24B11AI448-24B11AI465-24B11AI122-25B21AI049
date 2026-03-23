const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");

const User = require("../models/User");

router.post("/login", async (req, res) => {

    try {

        const { username, password } = req.body;

        console.log("Login request received");
        console.log("Username entered:", username);
        console.log("Password entered:", password);

        const user = await User.findOne({ username });

        console.log("User from database:", user);

        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const valid = await user.comparePassword(password);

        console.log("Password match result:", valid);

        if (!valid) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            token,
            role: user.role
        });

    } catch (err) {

        console.log(err);
        res.status(500).json({ message: "Server error" });

    }

});

module.exports = router;