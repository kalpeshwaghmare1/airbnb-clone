const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    home: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Home",
        required: true,
    },
    checkIn: {
        type: Date,
        required: false, // Optional for now
    },
    checkOut: {
        type: Date,
        required: false, // Optional for now
    },
    firstName: { type: String, required: false }, // Optional capture
    lastName: { type: String, required: false },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model("Booking", bookingSchema);
