const mongoose = require("mongoose");
const { studentDB } = require("../config/db");
const bcrypt = require("bcryptjs");

const UserSchema = new mongoose.Schema({

    username: {
        type: String,
        unique: true
    },

    passwordHash: {
        type: String
    },

    role: {
        type: String,
        enum: ["student","faculty"]
    }

});

// password compare function
UserSchema.methods.comparePassword = function(password) {
    return bcrypt.compare(password, this.passwordHash);
};

module.exports = studentDB.model("User", UserSchema);