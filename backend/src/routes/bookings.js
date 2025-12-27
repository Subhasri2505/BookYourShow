const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const { protect, admin } = require("../middleware/authMiddleware");

// @route   POST /api/bookings
// @desc    Create a new booking
// @access  Private
router.post("/", protect, async (req, res) => {
    try {
        const { movie, theater, showtime, seats, totalPrice } = req.body;

        const booking = new Booking({
            user: req.user._id,
            movie,
            theater,
            showtime,
            seats,
            totalPrice,
        });

        const createdBooking = await booking.save();
        res.status(201).json(createdBooking);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

// @route   GET /api/bookings
// @desc    Get all bookings (Admin) or User bookings
// @access  Private
router.get("/", protect, async (req, res) => {
    try {
        let bookings;
        if (req.user.role === "admin") {
            // Admin sees all bookings, populate user info
            bookings = await Booking.find()
                .populate("user", "name email")
                .populate("movie", "title")
                .populate("theater", "name");
        } else {
            // User sees their own bookings
            bookings = await Booking.find({ user: req.user._id })
                .populate("movie", "title")
                .populate("theater", "name");
        }
        res.json(bookings);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
